import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, RefreshCw, DollarSign } from "lucide-react";
import { toast } from "sonner";
import { categories } from "@/data/rentals";

interface RentalItem {
  id: string;
  item_name: string;
  category: string;
  description: string | null;
  price: number;
  deposit_amount: number;
  dimensions: string | null;
  setup_space_required: string | null;
  dry_or_wet_use: "dry" | "wet" | "both";
  age_range: string | null;
  power_requirements: string | null;
  is_active: boolean;
  availability_status: string;
}

const itemCategories = categories.filter((c) => c !== "All");

const AdminInventory = () => {
  const [items, setItems] = useState<RentalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<RentalItem | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("rentals")
      .select("id, item_name, category, description, price, deposit_amount, dimensions, setup_space_required, dry_or_wet_use, age_range, power_requirements, is_active, availability_status")
      .order("created_at");
    if (error) {
      toast.error("Failed to load inventory.");
    } else {
      setItems((data || []) as RentalItem[]);
    }
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const openNew = () => { setEditItem(null); setDialogOpen(true); };
  const openEdit = (item: RentalItem) => { setEditItem(item); setDialogOpen(true); };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const fd = new FormData(e.target as HTMLFormElement);

    const payload = {
      item_name: fd.get("item_name") as string,
      category: fd.get("category") as string,
      description: (fd.get("description") as string) || null,
      price: parseFloat(fd.get("price") as string) || 0,
      deposit_amount: parseFloat(fd.get("deposit_amount") as string) || 0,
      dimensions: (fd.get("dimensions") as string) || null,
      setup_space_required: (fd.get("setup_space_required") as string) || null,
      dry_or_wet_use: (fd.get("dry_or_wet_use") as "dry" | "wet" | "both") || "dry",
      age_range: (fd.get("age_range") as string) || null,
      power_requirements: (fd.get("power_requirements") as string) || null,
      is_active: fd.get("is_active") === "on",
    };

    try {
      if (editItem) {
        const { error } = await supabase.from("rentals").update(payload).eq("id", editItem.id);
        if (error) throw error;
        toast.success("Item updated.");
      } else {
        const { error } = await supabase.from("rentals").insert(payload);
        if (error) throw error;
        toast.success("Item created.");
      }
      setDialogOpen(false);
      fetchItems();
    } catch (error: any) {
      toast.error(error.message || "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    const { error } = await supabase.from("rentals").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete.");
    } else {
      setItems((prev) => prev.filter((i) => i.id !== id));
      toast.success("Item deleted.");
    }
  };

  const toggleActive = async (id: string, current: boolean) => {
    const { error } = await supabase.from("rentals").update({ is_active: !current }).eq("id", id);
    if (error) {
      toast.error("Failed to update.");
    } else {
      setItems((prev) => prev.map((i) => i.id === id ? { ...i, is_active: !current } : i));
    }
  };

  if (loading) return <p className="text-muted-foreground text-center py-8">Loading inventory...</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-foreground">
          Inventory ({items.length})
        </h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchItems}>
            <RefreshCw className="h-4 w-4 mr-1.5" /> Refresh
          </Button>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" onClick={openNew}>
                <Plus className="h-4 w-4 mr-1.5" /> Add Item
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="font-display">{editItem ? "Edit Item" : "Add New Item"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <Label htmlFor="item_name">Name *</Label>
                  <Input id="item_name" name="item_name" defaultValue={editItem?.item_name || ""} required />
                </div>
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <select name="category" defaultValue={editItem?.category || itemCategories[0]} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    {itemCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" defaultValue={editItem?.description || ""} rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price">Price ($) *</Label>
                    <Input id="price" name="price" type="number" step="0.01" min="0" defaultValue={editItem?.price || 0} required />
                  </div>
                  <div>
                    <Label htmlFor="deposit_amount">Deposit ($)</Label>
                    <Input id="deposit_amount" name="deposit_amount" type="number" step="0.01" min="0" defaultValue={editItem?.deposit_amount || 0} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dimensions">Dimensions</Label>
                    <Input id="dimensions" name="dimensions" placeholder="15L x 15W x 13H" defaultValue={editItem?.dimensions || ""} />
                  </div>
                  <div>
                    <Label htmlFor="setup_space_required">Setup Space</Label>
                    <Input id="setup_space_required" name="setup_space_required" placeholder="20L x 20W" defaultValue={editItem?.setup_space_required || ""} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dry_or_wet_use">Use Type</Label>
                    <select name="dry_or_wet_use" defaultValue={editItem?.dry_or_wet_use || "dry"} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="dry">Dry</option>
                      <option value="wet">Wet</option>
                      <option value="both">Both</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="age_range">Age Range</Label>
                    <Input id="age_range" name="age_range" placeholder="3–12 years" defaultValue={editItem?.age_range || ""} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="power_requirements">Power Requirements</Label>
                  <Input id="power_requirements" name="power_requirements" placeholder="1x 110V outlet" defaultValue={editItem?.power_requirements || ""} />
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" name="is_active" id="is_active" defaultChecked={editItem?.is_active ?? true} className="h-4 w-4" />
                  <Label htmlFor="is_active">Active (visible to customers)</Label>
                </div>
                <Button type="submit" className="w-full" disabled={saving}>
                  {saving ? "Saving..." : editItem ? "Update Item" : "Create Item"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {items.length === 0 ? (
        <Card><CardContent className="py-8 text-center text-muted-foreground">No items in inventory.</CardContent></Card>
      ) : (
        <div className="grid gap-3">
          {items.map((item) => (
            <Card key={item.id} className={!item.is_active ? "opacity-60" : ""}>
              <CardContent className="py-4 flex items-center justify-between flex-wrap gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-foreground">{item.item_name}</h3>
                    <Badge variant="outline" className="text-xs">{item.category}</Badge>
                    {!item.is_active && <Badge variant="secondary" className="text-xs">Inactive</Badge>}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-0.5"><DollarSign className="h-3.5 w-3.5" />{Number(item.price).toFixed(2)}</span>
                    <span>Deposit: ${Number(item.deposit_amount).toFixed(2)}</span>
                    <span className="capitalize">{item.dry_or_wet_use}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={item.is_active} onCheckedChange={() => toggleActive(item.id, item.is_active)} />
                  <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => openEdit(item)}>
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(item.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminInventory;
