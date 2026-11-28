# SugamPath — Vercel-ready accessibility platform

A modern web conversion of the supplied Python/Streamlit prototype. It retains the original product direction: community barrier reporting, accessibility map, AI-assisted image screening, walking-route lookup, report follow-up and admin operations.

## Architecture
- Next.js App Router + TypeScript
- Supabase Auth, PostgreSQL and Storage
- Leaflet + OpenStreetMap
- Gemini Vision (optional; API key stays server-side)
- Vercel deployment

## User portal
- Sign up / sign in
- Community dashboard and recent reports
- Interactive map of submitted accessibility barriers
- Submit a report with coordinates and optional photo
- AI-assisted street-image screening
- Walking route distance/time alternatives

## Admin portal
- Protected `/admin` routes
- Overview, report moderation and insights
- Status updates enforced by Supabase Row Level Security
- New accounts always receive the `user` role. The owner manually promotes a trusted account to `admin`.

## Local setup
1. Install Node.js 20.9 or newer.
2. Create a project at https://supabase.com.
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY` (optional)
6. Install and run:
   ```bash
   npm install
   npm run dev
   ```
7. Open http://localhost:3000.

## Create the first admin
1. Sign up using the admin email you control.
2. Run in Supabase SQL Editor, replacing the email:
   ```sql
   update public.profiles set role='admin'
   where id=(select id from auth.users where email='YOUR_ADMIN_EMAIL');
   ```
3. Sign out and back in, then open `/admin`.

Do not place a Supabase service-role key in browser code or commit it to GitHub. This app uses the public anon key with RLS.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel as a Next.js project.
3. Add the same environment variables in Vercel → Project Settings → Environment Variables.
4. Deploy; Vercel detects Next.js automatically.
5. In Supabase → Authentication → URL Configuration, set the Site URL to the deployed domain and add your local and production redirect URLs.
6. Test signup, sign-in, report submission, photo upload, AI scanner and admin status updates.

## Existing SQLite data
The old `sugampath.db` is not copied into the Vercel deployment: local SQLite is not durable/shared in Vercel serverless functions. Use `scripts/export_sqlite.py` from the old project folder to create a CSV, review demo rows, then import into Supabase. The new schema retains the original report concepts and adds `user_id` and `image_url`. Old local `image_path` values need the actual images uploaded to the Supabase `report-photos` bucket first.

## Honest limitations
- Nominatim and OSRM public endpoints are prototype services and can rate-limit. Check their usage policies before high-volume use.
- The route lookup returns walking-route alternatives only where the selected routing service supports them. It is not a wheelchair-accessibility guarantee and does not model every curb, slope, surface or temporary obstruction.
- Gemini image screening is preliminary and can be wrong; human verification is required.
- This does not issue a certified accessibility score.
- Before public launch, add rate limiting, moderation/abuse controls, privacy and retention rules, and operational monitoring.
