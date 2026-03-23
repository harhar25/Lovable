import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RefreshCw, Calendar, MapPin, Users, DollarSign } from "lucide-react";
import { toast } from "sonner";

interface Reservation {
  id: string;
  rental_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  event_date: string;
  event_start_time: string | null;
  event_end_time: string | null;
  event_address: string | null;
  event_type: string | null;
  guest_count: number | null;
  status: string;
  deposit_paid: boolean;
  total_estimate: number | null;
  deposit_amount: number | null;
  delivery_notes: string | null;
  created_at: string;
}

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  approved: "bg-blue-100 text-blue-800 border-blue-200",
  declined: "bg-red-100 text-red-800 border-red-200",
  paid_deposit: "bg-green-100 text-green-800 border-green-200",
  booked: "bg-emerald-100 text-emerald-800 border-emerald-200",
  completed: "bg-gray-100 text-gray-800 border-gray-200",
  cancelled: "bg-red-50 text-red-600 border-red-100",
};

const statuses = ["pending", "approved", "declined", "paid_deposit", "booked", "completed", "cancelled"];

const AdminBookings = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [rentalNames, setRentalNames] = useState<Record<string, string>>({});

  const fetchData = async () => {
    setLoading(true);
    const [resResult, rentalResult] = await Promise.all([
      supabase.from("reservations").select("*").order("event_date", { ascending: false }),
      supabase.from("rentals").select("id, item_name"),
    ]);

    if (resResult.error) {
      toast.error("Failed to load bookings.");
    } else {
      setReservations(resResult.data || []);
    }

    if (rentalResult.data) {
      const map: Record<string, string> = {};
      rentalResult.data.forEach((r) => { map[r.id] = r.item_name; });
      setRentalNames(map);
    }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from("reservations")
      .update({ status: newStatus as any })
      .eq("id", id);
    if (error) {
      toast.error("Failed to update status.");
    } else {
      setReservations((prev) => prev.map((r) => r.id === id ? { ...r, status: newStatus } : r));
      toast.success(`Booking ${newStatus}.`);
    }
  };

  if (loading) return <p className="text-muted-foreground text-center py-8">Loading bookings...</p>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-foreground">
          Bookings ({reservations.length})
        </h2>
        <Button variant="outline" size="sm" onClick={fetchData}>
          <RefreshCw className="h-4 w-4 mr-1.5" /> Refresh
        </Button>
      </div>

      {reservations.length === 0 ? (
        <Card><CardContent className="py-8 text-center text-muted-foreground">No bookings yet.</CardContent></Card>
      ) : (
        <div className="grid gap-4">
          {reservations.map((res) => (
            <Card key={res.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="text-base font-semibold">{res.customer_name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{res.customer_email} · {res.customer_phone}</p>
                    <p className="text-sm font-medium text-primary mt-1">
                      {rentalNames[res.rental_id] || "Unknown Item"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={statusColors[res.status] || ""}>{res.status}</Badge>
                    <Select value={res.status} onValueChange={(v) => updateStatus(res.id, v)}>
                      <SelectTrigger className="w-[130px] h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statuses.map((s) => (
                          <SelectItem key={s} value={s} className="text-xs capitalize">{s.replace("_", " ")}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(res.event_date + "T00:00:00").toLocaleDateString()}
                  </div>
                  {res.event_address && (
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      <span className="truncate">{res.event_address}</span>
                    </div>
                  )}
                  {res.guest_count && (
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Users className="h-3.5 w-3.5" />
                      {res.guest_count} guests
                    </div>
                  )}
                  {res.total_estimate != null && (
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <DollarSign className="h-3.5 w-3.5" />
                      ${Number(res.total_estimate).toFixed(2)}
                    </div>
                  )}
                </div>
                {res.delivery_notes && (
                  <p className="text-xs text-muted-foreground mt-2 italic">Notes: {res.delivery_notes}</p>
                )}
                <p className="text-xs text-muted-foreground mt-2">
                  Created: {new Date(res.created_at).toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
