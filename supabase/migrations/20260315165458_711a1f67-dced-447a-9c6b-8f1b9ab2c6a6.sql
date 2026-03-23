
-- Create enum for reservation status
CREATE TYPE public.reservation_status AS ENUM (
  'pending', 'approved', 'declined', 'paid_deposit', 'booked', 'completed', 'cancelled'
);

-- Create enum for dry/wet use
CREATE TYPE public.use_type AS ENUM ('dry', 'wet', 'both');

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- RENTALS TABLE
CREATE TABLE public.rentals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  item_name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  image_gallery TEXT[] DEFAULT '{}',
  dimensions TEXT,
  setup_space_required TEXT,
  dry_or_wet_use use_type NOT NULL DEFAULT 'dry',
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  deposit_amount NUMERIC(10,2) NOT NULL DEFAULT 0,
  availability_status TEXT NOT NULL DEFAULT 'available',
  tags TEXT[] DEFAULT '{}',
  age_range TEXT,
  power_requirements TEXT,
  notes TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.rentals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Rentals are viewable by everyone" ON public.rentals FOR SELECT USING (true);

CREATE TRIGGER update_rentals_updated_at BEFORE UPDATE ON public.rentals
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- CUSTOMERS TABLE
CREATE TABLE public.customers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Customers can insert themselves" ON public.customers FOR INSERT WITH CHECK (true);
CREATE POLICY "Customers viewable by all" ON public.customers FOR SELECT USING (true);

CREATE TRIGGER update_customers_updated_at BEFORE UPDATE ON public.customers
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- RESERVATIONS TABLE
CREATE TABLE public.reservations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  rental_id UUID NOT NULL REFERENCES public.rentals(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  event_date DATE NOT NULL,
  event_start_time TIME,
  event_end_time TIME,
  event_address TEXT,
  event_type TEXT,
  guest_count INTEGER,
  status reservation_status NOT NULL DEFAULT 'pending',
  deposit_paid BOOLEAN NOT NULL DEFAULT false,
  total_estimate NUMERIC(10,2) DEFAULT 0,
  deposit_amount NUMERIC(10,2) DEFAULT 0,
  add_ons JSONB DEFAULT '[]',
  delivery_notes TEXT,
  stripe_payment_id TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can create reservations" ON public.reservations FOR INSERT WITH CHECK (true);
CREATE POLICY "Reservations viewable for availability" ON public.reservations FOR SELECT USING (true);

CREATE TRIGGER update_reservations_updated_at BEFORE UPDATE ON public.reservations
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_reservations_rental_date ON public.reservations (rental_id, event_date);
CREATE INDEX idx_reservations_status ON public.reservations (status);

-- BLOCKED DATES TABLE
CREATE TABLE public.blocked_dates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  rental_id UUID REFERENCES public.rentals(id) ON DELETE CASCADE,
  blocked_date DATE NOT NULL,
  reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.blocked_dates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Blocked dates viewable by everyone" ON public.blocked_dates FOR SELECT USING (true);

-- ADD-ONS TABLE
CREATE TABLE public.add_ons (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.add_ons ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Add-ons viewable by everyone" ON public.add_ons FOR SELECT USING (true);

-- SERVICE AREAS TABLE
CREATE TABLE public.service_areas (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  city_name TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'TX',
  delivery_fee NUMERIC(10,2) DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.service_areas ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service areas viewable by everyone" ON public.service_areas FOR SELECT USING (true);

-- OWNER NOTIFICATIONS TABLE
CREATE TABLE public.owner_notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  reservation_id UUID REFERENCES public.reservations(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  message TEXT,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.owner_notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Notifications insertable by anyone" ON public.owner_notifications FOR INSERT WITH CHECK (true);
CREATE POLICY "Notifications viewable by authenticated" ON public.owner_notifications FOR SELECT USING (true);
