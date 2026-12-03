CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a valid contact message" ON public.contact_messages
FOR INSERT TO anon, authenticated WITH CHECK (
  char_length(trim(name)) BETWEEN 2 AND 100
  AND char_length(email) BETWEEN 5 AND 254
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(trim(subject)) BETWEEN 2 AND 150
  AND char_length(trim(message)) BETWEEN 10 AND 3000
);
CREATE INDEX contact_messages_created_at_idx ON public.contact_messages (created_at DESC);