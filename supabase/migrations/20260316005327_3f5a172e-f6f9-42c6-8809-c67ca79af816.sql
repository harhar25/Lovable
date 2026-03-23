
DROP POLICY IF EXISTS "Notifications insertable with reservation" ON public.owner_notifications;

CREATE POLICY "Notifications insertable"
  ON public.owner_notifications
  FOR INSERT
  TO public
  WITH CHECK (
    type IS NOT NULL AND length(trim(type)) > 0
  );
