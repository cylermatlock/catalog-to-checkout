ALTER TABLE public.quote_requests
  ADD COLUMN IF NOT EXISTS city text,
  ADD COLUMN IF NOT EXISTS state text,
  ADD COLUMN IF NOT EXISTS zip text;

DROP POLICY IF EXISTS "Anyone can submit a valid quote request" ON public.quote_requests;

CREATE POLICY "Anyone can submit a valid quote request"
ON public.quote_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (
  (length(btrim(name)) >= 1 AND length(btrim(name)) <= 200)
  AND (length(btrim(email)) >= 3 AND length(btrim(email)) <= 320)
  AND (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'::text)
  AND (length(btrim(phone)) >= 3 AND length(btrim(phone)) <= 50)
  AND ((company IS NULL) OR (length(company) <= 200))
  AND ((address IS NULL) OR (length(address) <= 1000))
  AND ((city IS NULL) OR (length(btrim(city)) <= 120))
  AND ((state IS NULL) OR (length(btrim(state)) <= 60))
  AND ((zip IS NULL) OR (length(btrim(zip)) <= 20))
  AND ((notes IS NULL) OR (length(notes) <= 5000))
  AND (jsonb_typeof(items) = 'array'::text)
  AND (jsonb_array_length(items) >= 1)
  AND (jsonb_array_length(items) <= 500)
);

COMMENT ON COLUMN public.quote_requests.city IS 'City from the quote request shipping address';
COMMENT ON COLUMN public.quote_requests.state IS 'State or province from the quote request shipping address';
COMMENT ON COLUMN public.quote_requests.zip IS 'ZIP or postal code from the quote request shipping address';