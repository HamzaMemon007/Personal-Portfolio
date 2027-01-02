# Hamza Memon — Portfolio v6

## Live project

[Open Hamza Memon Portfolio](https://my-portfolio-5ec25.web.app)

[Release branch](https://github.com/HamzaMemon007/Personal-Portfolio/tree/portfolio-v2)


Original cinematic game & software developer portfolio. React, Vite, Tailwind and Swiper. Public local catalogue works without Firebase. No paid services required.

## Run
npm ci
npm run dev
npm run build
npm run check:build

## Free Firebase setup (dedicated project only)
Create a new Firebase project named My Portfolio on Spark, with a globally unique project ID. Do not use any Mafia project. Register a Web app, enable Firestore in production mode and enable Google sign-in in Authentication. Copy .env.example to .env.local and add ONLY the new web app configuration. For authorized admin access sign in once, then manually create an admins/{uid} document in the NEW Firestore console with a boolean marker (e.g. owner: true). No client can create admin membership. The footer lock opens the admin editor. Manage case studies, skills, career timeline, CV links, inquiries and visitor counts via /admin. Content edits are published explicitly. Contact inquiries use verified Google sign-in, private Firestore inbox records and a ten-minute per-account rate limit. Optional anonymous analytics requires enabling Anonymous authentication in this dedicated project; analytics are opt-in.

Use Firebase CLI with explicit project ID: npm run build && firebase deploy --only hosting,firestore:rules --project YOUR_NEW_PORTFOLIO_PROJECT_ID.
Never deploy using the Mafia project ID. Do not enable billing.
Artwork is original concept imagery, not claimed gameplay screenshots. Project links are from the owner's public documentation. No expired domain configured. The public catalogue is local fallback until admin publishes content.

## V6 developer brand
The build generates semantic HTML case studies, Urdu portfolio, release notes and a nine-URL sitemap, while the React homepage retains its Firebase-managed live content. Static project pages refresh from the published public catalogue during automated builds, falling back to source defaults if Firebase is unavailable. Existing stable project slugs are retained. Admin edits appear on the React homepage immediately; static SEO snapshots refresh on a deployment. The footer and Ctrl/Cmd+K search provide navigation. The Mafia puzzle is a separate portfolio-only mini-demo. Admin backups contain public content only; successful publishes create private revision history. PDF overrides are available through the live React CV button (bundled PDF remains the static fallback).

GitHub Actions uses a repository-ID-restricted Google workload identity provider and a dedicated Hosting-only service account. Main branch pushes run tests and deploy Hosting. Firestore rule changes are deployed explicitly to the portfolio project, not automatically. Daily uptime checks perform public HTTP requests only. No credentials or billing changes are stored in source.
