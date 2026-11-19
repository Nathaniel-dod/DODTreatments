# Memory index

- [Brand name formatting](brand-name-formatting.md) — write “Wolfe Non Surgical” and “5 Star” without hyphens in all human-readable content.
- [Orval zod integer pitfall](orval-zod-integer.md) — `type: integer` in openapi.yaml generates `zod.int()` (zod v4 API) against a zod v3 import; use `type: number`.
- [Practitioner map renderer](practitioner-map-renderer.md) — keep the public locator on a non-WebGL renderer; WebGL2 is unavailable in supported preview/testing contexts.
- [Practitioner listing identity](practitioner-listing-identity.md) — a shared city is not evidence of a duplicate; review name matches rather than merging listings automatically.
- [Treatment CTA routing](treatment-cta-routing.md) — treatment CTAs find services through Clinics; consultation CTAs belong only on the Perfect Day Consult treatment page.
- [Visible contact details](visible-contact-details.md) — booking/contact actions must display the actual phone number or email, not only generic labels.
- [Treatment claim voice](treatment-claim-voice.md) — soften strong benefit claims with attributed patient-experience language; do not add basic primers for the warm audience.
- [Radix dialog tab boundaries](radix-dialog-tab-boundaries.md) — avoid a redundant tablist-container stop at a modal focus-loop boundary; keep the active tab as the entry stop.
- [Hosting and analytics preference](hosting-analytics.md) — Cloudflare hosts the live site; the user wants direct GA4 rather than Tag Manager.
