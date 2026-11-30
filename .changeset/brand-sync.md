---
"@omnidotdev/template-tanstack-start": minor
---

The logo, favicons, and app icons now come from the Omni product catalog. Set `productId` in the app config and run `bun brand:sync` to pull the product's kit into `public/brand/`; the header and 404 page show the synced mark, and the favicon links and web manifest point at it. The hand-kept icons in `public/img/` and the placeholder `icons:generate` script are gone.
