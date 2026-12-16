# Developer implementation notes

1. Use projects.json as a seed, not a drop-in production dataset. All entries default to publish=false because final sign-off and original media are required. Limited assignments use a separate data file.
2. Use slug as unique ID. Render card title, summary, industry, service tags, gallery and optional caseStudy link from one canonical project record. Only published IDs may appear in work_desk.json filters; calculate folder counts from those IDs.
3. Group LÜMTOR and BODYGUARD with ExaltRide in the client count, even if they have individual project pages. Separate logo-only and UGC assignment galleries from ongoing clients. Never put hold-scope or optional exclusions in public data.
4. Keep internal notes, approval tracker, draft JSON, reports and source files outside the app's public/ directory. Public content should be transformed to a clean record after founder/client approval, excluding internal notes and sensitive metadata.
5. Resolve null heroAsset/logoAsset and empty gallery arrays with approved actual media; hide empty media and metrics, never render placeholder results. For screenshots use cropped, anonymised and approved assets. No fake likes or dashboard numbers.
6. Responsive images: preserve source aspect ratio, provide AVIF/WebP derivatives for website and original logos as SVG/transparent PNG. Videos: compressed MP4, poster, captions/transcript, click-to-play with sound off by default. Include alt text, keyboard access and reduced-motion support.
7. Connect selected-case-study cards, client logos and work-desk folders to real routes; remove dead links. Check desktop/mobile loading states for founder, creatives and carousels. Use existing navigation and redirect changed URLs.
8. Test form delivery, consent, analytics events, SEO metadata, OG images, sitemap and canonical tags. Keep only verified business claims.

Source site reviewed: https://stelora-by-rohan-new.vercel.app/ (14 Dec 2026; public HTML was available, dynamic galleries were shown as loading in retrieved text). No repository access or live changes made.
