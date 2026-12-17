# Unbreakabull Rescue Allies
Three-page Next.js App Router starter: Home, Adopt, Donate. Node.js 22+ required.

## Local development
```sh
npm install
npm run dev
```
Open http://localhost:3000. Run `npm run build` and `npm run typecheck` before deploying.

## Content
Edit `lib/site.ts` for verified contact, application, donation, wishlist and volunteer links. Empty links are visibly marked as coming soon. Replace the illustrated placeholder in `public/` with approved rescue photography. Copy is draft; verify all claims and adoption procedures. No payments are collected by this app. System fonts are used for now; add licensed Poppins and DM Sans assets if desired.

## Optional Supabase
Create a Supabase project, run `supabase/schema.sql` once in SQL Editor, and copy `.env.example` to `.env.local`. Fill in the project URL and public anon key (never a service-role key). Add dog rows through the Supabase Table Editor; set available=true to publish. Public visitors can only read available dogs; no public writes or custom admin dashboard are included. The site works without credentials. Add the same environment variables in Vercel when deploying.

## GitHub
Create an empty repository, then from this folder:
```sh
git init
git add .
git commit -m "Initial nonprofit website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/unbreakabull-rescue.git
git push -u origin main
```
Invite collaborators in repository Settings > Collaborators. Commit the generated package-lock.json after npm install. Import the repository in Vercel, select Next.js, and deploy. No live accounts are connected by this starter.
