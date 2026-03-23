import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";

export interface RentalItem {
  id: string;
  item_name: string;
  category: string;
  description: string | null;
  image_gallery: string[];
  dimensions: string | null;
  setup_space_required: string | null;
  dry_or_wet_use: "dry" | "wet" | "both";
  price: number;
  deposit_amount: number;
  availability_status: string;
  tags: string[];
  age_range: string | null;
  power_requirements: string | null;
  notes: string | null;
  is_active: boolean;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  is_active: boolean;
}

export interface ServiceAreaItem {
  id: string;
  city_name: string;
  state: string;
  delivery_fee: number | null;
  is_active: boolean;
}

export interface Reservation {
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
  add_ons: unknown;
  delivery_notes: string | null;
  created_at: string;
}

// Placeholder images for items without uploaded images
import bounceHouse1 from "@/assets/bounce-house-1.jpg";
import bounceHouse2 from "@/assets/bounce-house-2.jpg";
import blueyBounceHouse from "@/assets/bluey-bounce-house.jpg";
import waterSlide1 from "@/assets/water-slide-1.jpg";
import waterSlide2 from "@/assets/water-slide-2.jpg";
import comboJumper1 from "@/assets/combo-jumper-1.jpg";
import tablesChairs from "@/assets/tables-chairs.jpg";
import giantGames from "@/assets/giant-games.jpg";

const categoryImageMap: Record<string, string> = {
  "Bounce Houses": bounceHouse1,
  "Water Slides": waterSlide1,
  "Combo Jumpers": comboJumper1,
  "Tables & Chairs": tablesChairs,
  "Canopies": tablesChairs,
  "Accessories": giantGames,
};

export const allProductImages = {
  bounceHouse1, bounceHouse2, blueyBounceHouse,
  waterSlide1, waterSlide2, comboJumper1,
  tablesChairs, giantGames,
};

export function getItemImage(item: RentalItem): string {
  if (item.image_gallery && item.image_gallery.length > 0 && item.image_gallery[0]) {
    return item.image_gallery[0];
  }
  return categoryImageMap[item.category] || bounceHouse1;
}

export function useRentals() {
  return useQuery({
    queryKey: ["rentals"],
    queryFn: async (): Promise<RentalItem[]> => {
      const { data, error } = await supabase
        .from("rentals")
        .select("*")
        .eq("is_active", true)
        .order("created_at");
      if (error) throw error;
      return (data || []) as RentalItem[];
    },
  });
}

export function useRentalById(id: string | undefined) {
  return useQuery({
    queryKey: ["rental", id],
    queryFn: async (): Promise<RentalItem | null> => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("rentals")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as RentalItem;
    },
    enabled: !!id,
  });
}

export function useAddOns() {
  return useQuery({
    queryKey: ["add_ons"],
    queryFn: async (): Promise<AddOn[]> => {
      const { data, error } = await supabase
        .from("add_ons")
        .select("*")
        .eq("is_active", true)
        .order("name");
      if (error) throw error;
      return (data || []) as AddOn[];
    },
  });
}

export function useServiceAreas() {
  return useQuery({
    queryKey: ["service_areas"],
    queryFn: async (): Promise<ServiceAreaItem[]> => {
      const { data, error } = await supabase
        .from("service_areas")
        .select("*")
        .eq("is_active", true)
        .order("city_name");
      if (error) throw error;
      return (data || []) as ServiceAreaItem[];
    },
  });
}

export function useReservationsForDate(rentalId: string | null, date: string | null) {
  return useQuery({
    queryKey: ["reservations", rentalId, date],
    queryFn: async (): Promise<Reservation[]> => {
      let query = supabase
        .from("reservations")
        .select("*")
        .in("status", ["pending", "approved", "paid_deposit", "booked"]);
      if (rentalId) query = query.eq("rental_id", rentalId);
      if (date) query = query.eq("event_date", date);
      const { data, error } = await query;
      if (error) throw error;
      return (data || []) as Reservation[];
    },
    enabled: !!(rentalId || date),
  });
}

export async function createReservation(reservation: {
  rental_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  event_date: string;
  event_start_time?: string;
  event_end_time?: string;
  event_address?: string;
  event_type?: string;
  guest_count?: number;
  total_estimate?: number;
  deposit_amount?: number;
  add_ons?: unknown;
  delivery_notes?: string;
}) {
  // First create or find customer
  const { data: customer, error: custError } = await supabase
    .from("customers")
    .insert({
      full_name: reservation.customer_name,
      email: reservation.customer_email,
      phone: reservation.customer_phone,
    })
    .select()
    .single();
  if (custError) throw custError;

  // Create reservation
  const { data, error } = await supabase
    .from("reservations")
    .insert({
      rental_id: reservation.rental_id,
      customer_name: reservation.customer_name,
      customer_email: reservation.customer_email,
      customer_phone: reservation.customer_phone,
      event_date: reservation.event_date,
      event_start_time: reservation.event_start_time,
      event_end_time: reservation.event_end_time,
      event_address: reservation.event_address,
      event_type: reservation.event_type,
      guest_count: reservation.guest_count,
      total_estimate: reservation.total_estimate,
      deposit_amount: reservation.deposit_amount,
      add_ons: reservation.add_ons as any,
      delivery_notes: reservation.delivery_notes,
      status: "pending" as any,
    })
    .select()
    .single();
  if (error) throw error;

  // Create owner notification
  await supabase.from("owner_notifications").insert({
    reservation_id: data.id,
    type: "new_request",
    message: `New rental request from ${reservation.customer_name} for ${reservation.event_date}`,
  });

  return data;
}

export const categories = [
  "All",
  "Bounce Houses",
  "Water Slides",
  "Combo Jumpers",
  "Canopies",
  "Tables & Chairs",
  "Accessories",
];

export const faqItems = [
  { question: "How much is the deposit?", answer: "Deposits vary by rental item and typically range from $25 to $75. The deposit is applied toward your total rental cost and secures your date." },
  { question: "Is the deposit refundable?", answer: "Deposits are refundable if cancellation is made at least 72 hours before your event date. Cancellations within 72 hours forfeit the deposit amount." },
  { question: "How far in advance should I book?", answer: "We recommend booking at least 2 weeks in advance, especially during peak season (April–September). Popular items book up fast during weekends!" },
  { question: "What happens if my selected jumper is unavailable?", answer: "We'll suggest similar alternatives that are available for your date. You can also check availability for all items using our calendar tool." },
  { question: "Do you deliver and set up?", answer: "Yes! Delivery, setup, and takedown are included in your rental price within our standard service area. Additional delivery fees may apply for locations outside our primary area." },
  { question: "Do you clean and sanitize equipment?", answer: "Absolutely! Every rental item is thoroughly cleaned and sanitized before and after each use. Your family's safety is our top priority." },
  { question: "What if weather is bad?", answer: "If severe weather is forecasted, we'll work with you to reschedule at no additional charge. Light rain typically doesn't affect inflatable use, but safety always comes first." },
  { question: "What power is required?", answer: "Most inflatables require one standard 110V household outlet within 50 feet. Water slides also need a garden hose connection. We offer generator rentals if power isn't available." },
  { question: "Do you rent for schools, churches, and large events?", answer: "Yes! We love serving schools, churches, community events, and corporate gatherings. Contact us for special multi-item package pricing." },
];
