---
name: Hosting and analytics preference
description: User-confirmed production hosting and preferred analytics setup.
---

The user says this website is hosted in Cloudflare and wants direct GA4.

**Why:** The user explicitly asked to remember Cloudflare hosting and chose direct GA4 to avoid Tag Manager setup.

**How to apply:** Treat local edits as awaiting the normal Cloudflare deployment, not as live production changes. Do not reintroduce Tag Manager without the user's request.

Keep required site assets in Git, not just in the workspace upload folder.

**Why:** A preview build succeeded while the Cloudflare Git checkout lacked an uploaded navigation image and could not build.

**How to apply:** Check new assets are tracked and verify deployment fixes against a clean Git export without workspace uploads.
