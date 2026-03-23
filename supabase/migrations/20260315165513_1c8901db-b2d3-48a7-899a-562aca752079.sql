
-- Tighten INSERT policies to require non-empty required fields

-- Customers: require name, email, phone
DROP POLICY "Customers can insert themselves" ON public.customers;
CREATE POLICY "Customers can insert with valid data" ON public.customers
  FOR INSERT WITH CHECK (
    full_name IS NOT NULL AND length(trim(full_name)) > 0
    AND email IS NOT NULL AND length(trim(email)) > 0
    AND phone IS NOT NULL AND length(trim(phone)) > 0
  );

-- Reservations: require key fields
DROP POLICY "Anyone can create reservations" ON public.reservations;
CREATE POLICY "Anyone can create reservations with valid data" ON public.reservations
  FOR INSERT WITH CHECK (
    rental_id IS NOT NULL
    AND customer_name IS NOT NULL AND length(trim(customer_name)) > 0
    AND customer_email IS NOT NULL AND length(trim(customer_email)) > 0
    AND customer_phone IS NOT NULL AND length(trim(customer_phone)) > 0
    AND event_date IS NOT NULL
    AND status = 'pending'
  );

-- Notifications: require reservation reference
DROP POLICY "Notifications insertable by anyone" ON public.owner_notifications;
CREATE POLICY "Notifications insertable with reservation" ON public.owner_notifications
  FOR INSERT WITH CHECK (
    reservation_id IS NOT NULL
    AND type IS NOT NULL AND length(trim(type)) > 0
  );
