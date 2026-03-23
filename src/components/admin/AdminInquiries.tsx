import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Mail, Phone, RefreshCw } from "lucide-react";
import { toast } from "sonner";

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  source: string;
  created_at: string;
}

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchInquiries = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("contact_inquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      toast.error("Failed to load inquiries.");
      console.error(error);
    } else {
      setInquiries(data || []);
    }
    setLoading(false);
  };

  useEffect(() => { fetchInquiries(); }, []);

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("contact_inquiries").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete.");
    } else {
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      toast.success("Inquiry deleted.");
    }
  };

  if (loading) return <p className="text-muted-foreground text-center py-8">Loading inquiries...</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-foreground">
          Contact Inquiries ({inquiries.length})
        </h2>
        <Button variant="outline" size="sm" onClick={fetchInquiries}>
          <RefreshCw className="h-4 w-4 mr-1.5" /> Refresh
        </Button>
      </div>

      {inquiries.length === 0 ? (
        <Card><CardContent className="py-8 text-center text-muted-foreground">No inquiries yet.</CardContent></Card>
      ) : (
        <div className="grid gap-4">
          {inquiries.map((inq) => (
            <Card key={inq.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base font-semibold">{inq.name}</CardTitle>
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" />{inq.email}</span>
                      {inq.phone && <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{inq.phone}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {inq.source === "homepage" ? "Homepage" : "Contact Page"}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(inq.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-foreground whitespace-pre-wrap">{inq.message}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {new Date(inq.created_at).toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminInquiries;
