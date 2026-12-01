DROP POLICY IF EXISTS "Read own or shared tvet-resources" ON storage.objects;
CREATE POLICY "Read own or admin tvet-resources" ON storage.objects
FOR SELECT TO authenticated
USING (
  bucket_id = 'tvet-resources'
  AND (
    (select auth.uid())::text = (storage.foldername(name))[1]
    OR owner_id = (select auth.uid())::text
    OR public.has_role((select auth.uid()), 'admin'::public.app_role)
  )
);