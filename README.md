# Hamza Memon — Portfolio v2

## Live project

[Open Hamza Memon Portfolio](https://my-portfolio-5ec25.web.app)

[Release branch](https://github.com/HamzaMemon007/Personal-Portfolio/tree/portfolio-v2)


Original cinematic game & software developer portfolio. React, Vite, Tailwind and Swiper. Public local catalogue works without Firebase. No paid services required.

## Run
npm ci
npm run dev
npm run build

## Free Firebase setup (dedicated project only)
Create a new Firebase project named My Portfolio on Spark, with a globally unique project ID. Do not use any Mafia project. Register a Web app, enable Firestore in production mode and enable Google sign-in in Authentication. Copy .env.example to .env.local and add ONLY the new web app configuration. For authorized admin access sign in once, then manually create an admins/{uid} document in the NEW Firestore console with a boolean marker (e.g. owner: true). No client can create admin membership. The footer lock opens the admin editor. Start with current catalogue and publish changes. Visitor contact uses email, no database spam surface.

Use Firebase CLI with explicit project ID: npm run build && firebase deploy --only hosting,firestore:rules --project YOUR_NEW_PORTFOLIO_PROJECT_ID.
Never deploy using the Mafia project ID. Do not enable billing.
Artwork is original concept imagery, not claimed gameplay screenshots. Project links are from the owner's public documentation. No expired domain configured. The public catalogue is local fallback until admin publishes content.
