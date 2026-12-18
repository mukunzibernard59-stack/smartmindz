# Project rules
- Public article listings, detail pages, and sitemap generation share the publication predicate in `src/lib/publicContent.ts` so unfinished articles cannot leak through a different entry point.
- Public library availability is derived from accessible resources without fetching their content; empty curriculum branches are deleted on owner request, so admins create modules when uploading.
- Static route output must not contain a branded loading splash or off-screen crawler-only text; no-JavaScript fallback content belongs in `noscript`.
- Hybrid assistant retrieval uses the shared context-aware question classifier; answer selections and conversational follow-ups stay with chat history so quiz replies cannot become unrelated encyclopedia lookups.
- Disposable registration domains are checked by the signup helper and the existing server-side profile-creation trigger; keep the client JSON and database blocklist synchronized so bypassing the form cannot create a blocked account.
- Generated route metadata and runtime Helmet tags share ownership so navigation replaces canonical and robots tags rather than leaving stale document metadata.
- Study-guide worked examples use one shared data source for runtime pages and static fallbacks so students receive the same explanations.