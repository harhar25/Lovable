import { useState, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useRentals } from "@/data/rentals";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, CalendarCheck, Info } from "lucide-react";

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const Availability = () => {
  const [searchParams] = useSearchParams();
  const preselectedItem = searchParams.get("item") || "";
  const [selectedItem, setSelectedItem] = useState(preselectedItem);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { data: rentals } = useRentals();

  // Fetch reservations for current month
  const monthStart = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, "0")}-01`;
  const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
  const monthEnd = `${nextMonth.getFullYear()}-${String(nextMonth.getMonth() + 1).padStart(2, "0")}-01`;

  const { data: reservations } = useQuery({
    queryKey: ["month-reservations", monthStart, monthEnd, selectedItem],
    queryFn: async () => {
      let query = supabase
        .from("reservations")
        .select("rental_id, event_date, status")
        .in("status", ["pending", "approved", "paid_deposit", "booked"])
        .gte("event_date", monthStart)
        .lt("event_date", monthEnd);
      if (selectedItem) query = query.eq("rental_id", selectedItem);
      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    },
  });

  const bookedDates = useMemo(() => {
    const map: Record<string, string[]> = {};
    (reservations || []).forEach((r) => {
      if (!map[r.event_date]) map[r.event_date] = [];
      map[r.event_date].push(r.rental_id);
    });
    return map;
  }, [reservations]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentMonth);

  const getDateStatus = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const key = date.toISOString().split("T")[0];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) return "past";
    const booked = bookedDates[key] || [];
    if (selectedItem && booked.includes(selectedItem)) return "unavailable";
    if (booked.length > 0) return "limited";
    return "available";
  };

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  const nextMonth2 = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <CalendarCheck className="h-10 w-10 text-primary mx-auto mb-4" />
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-3">Availability Calendar</h1>
            <p className="text-muted-foreground text-lg">Check availability for your event date.</p>
          </div>

          <div className="mb-8">
            <label className="text-sm font-medium text-foreground mb-2 block">Filter by rental item:</label>
            <select value={selectedItem} onChange={(e) => setSelectedItem(e.target.value)} className="w-full max-w-sm bg-card border border-border rounded-xl px-4 py-2.5 text-sm text-foreground">
              <option value="">All Items</option>
              {(rentals || []).map((item) => <option key={item.id} value={item.id}>{item.item_name}</option>)}
            </select>
          </div>

          <div className="bg-card rounded-2xl shadow-card p-4 md:p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <button onClick={prevMonth} className="p-2 hover:bg-muted rounded-lg transition-colors"><ChevronLeft className="h-5 w-5" /></button>
              <h2 className="font-display text-xl font-bold text-foreground">{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</h2>
              <button onClick={nextMonth2} className="p-2 hover:bg-muted rounded-lg transition-colors"><ChevronRight className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-7 gap-1 md:gap-2">
              {dayNames.map((day) => <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">{day}</div>)}
              {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const status = getDateStatus(day);
                return (
                  <div key={day} className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    status === "past" ? "text-muted-foreground/30" :
                    status === "unavailable" ? "bg-unavailable/10 text-unavailable border border-unavailable/20" :
                    status === "limited" ? "bg-limited/10 text-limited border border-limited/20" :
                    "bg-available/5 text-foreground hover:bg-available/10 cursor-pointer border border-transparent"
                  }`}>{day}</div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm"><div className="w-4 h-4 rounded bg-available/20 border border-available/30" /><span className="text-muted-foreground">Available</span></div>
            <div className="flex items-center gap-2 text-sm"><div className="w-4 h-4 rounded bg-limited/20 border border-limited/30" /><span className="text-muted-foreground">Limited</span></div>
            <div className="flex items-center gap-2 text-sm"><div className="w-4 h-4 rounded bg-unavailable/20 border border-unavailable/30" /><span className="text-muted-foreground">Unavailable</span></div>
          </div>

          <div className="bg-muted/50 rounded-xl p-4 flex items-start gap-3 mb-8">
            <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">This calendar shows general availability. Submit a booking request to secure your date.</p>
          </div>

          <div className="text-center">
            <Button variant="cta" size="xl" asChild><Link to="/book">Request a Booking</Link></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Availability;
