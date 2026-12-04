# Project rules
- Public article listings, detail pages, and sitemap generation share the publication predicate in `src/lib/publicContent.ts` so unfinished articles cannot leak through a different entry point.
- Public library availability is derived from accessible resources without fetching their content; empty curriculum branches are deleted on owner request, so admins create modules when uploading.
- Static route output must not contain a branded loading splash or off-screen crawler-only text; no-JavaScript fallback content belongs in `noscript`.
- Hybrid assistant retrieval uses the shared context-aware question classifier; answer selections and conversational follow-ups stay with chat history so quiz replies cannot become unrelated encyclopedia lookups.