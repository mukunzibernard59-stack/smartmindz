CREATE TABLE public.disposable_email_domains (domain text PRIMARY KEY);
GRANT SELECT ON public.disposable_email_domains TO anon, authenticated;
GRANT ALL ON public.disposable_email_domains TO service_role;
ALTER TABLE public.disposable_email_domains ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read registration domain blocklist" ON public.disposable_email_domains FOR SELECT TO anon, authenticated USING (true);
INSERT INTO public.disposable_email_domains (domain) VALUES
('10minutemail.com'), ('10minutemail.net'), ('20minutemail.com'), ('courriel.fr.nf'), ('dispostable.com'), ('dropmail.me'), ('email-fake.com'), ('emailfake.com'), ('emailondeck.com'), ('fakeinbox.com'), ('fakemail.net'), ('getairmail.com'), ('getnada.com'), ('grr.la'), ('guerrillamail.biz'), ('guerrillamail.com'), ('guerrillamail.de'), ('guerrillamail.info'), ('guerrillamail.net'), ('guerrillamail.org'), ('guerrillamailblock.com'), ('inboxkitten.com'), ('jetable.fr.nf'), ('mail.gw'), ('mail.tm'), ('mailcatch.com'), ('maildrop.cc'), ('mailinator.com'), ('mailinator.net'), ('mailinator.org'), ('mailinator2.com'), ('mailnesia.com'), ('mailnull.com'), ('mintemail.com'), ('minuteinbox.com'), ('mohmal.com'), ('moncourrier.fr.nf'), ('monemail.fr.nf'), ('monmail.fr.nf'), ('mytrashmail.com'), ('nada.email'), ('sharklasers.com'), ('spam4.me'), ('spambog.com'), ('spambog.de'), ('spambog.ru'), ('temp-mail.org'), ('tempail.com'), ('tempinbox.com'), ('tempmailo.com'), ('throwawaymail.com'), ('trashmail.at'), ('trashmail.com'), ('trashmail.io'), ('trashmail.me'), ('trashmail.net'), ('trashmail.org'), ('yopmail.com'), ('yopmail.fr'), ('yopmail.net');
COMMENT ON TABLE public.disposable_email_domains IS 'Known disposable registration domains; curated from https://github.com/disposable-email-domains/disposable-email-domains (CC0), 2026-12-04. Existing accounts are unaffected.';
CREATE OR REPLACE FUNCTION public.is_disposable_registration_email(email_address text)
RETURNS boolean LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.disposable_email_domains d
    WHERE lower(rtrim(split_part(btrim(coalesce(email_address, '')), '@', 2), '.')) = d.domain
       OR right(lower(rtrim(split_part(btrim(coalesce(email_address, '')), '@', 2), '.')), length(d.domain) + 1) = '.' || d.domain
  );
$$;
REVOKE ALL ON FUNCTION public.is_disposable_registration_email(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_disposable_registration_email(text) TO anon, authenticated, service_role;
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $function$
BEGIN
  IF public.is_disposable_registration_email(NEW.email) THEN
    RAISE EXCEPTION 'Disposable email addresses are not allowed. Please use a regular email address.' USING ERRCODE = '23514';
  END IF;
  INSERT INTO public.profiles (user_id, full_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'https://api.dicebear.com/7.x/avataaars/svg?seed=' || NEW.id::text
  );
  RETURN NEW;
END;
$function$;