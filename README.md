# Community health platform

A health-oriented community web app, built in parallel by several developers during the hackathon. Each person owns one section: **home**, **aiuto**, **storie**, **notizie**, **prevenzione**.

Before writing code, read **`DESIGN.md`** (how everything looks) and **`AGENTS.md`** (rules for developers and AI assistants).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS, shadcn/ui, lucide-react
- Supabase: authentication (email/password plus magic link or one-time code), Postgres with Row Level Security on every table, EU region
- react-hook-form + zod (same schemas on client and server)
- Deployed on Vercel

## Setup

You need Node.js 20 or newer and access to the team's Supabase project (ask the shell owner), or your own Supabase project created in an **EU region**.

1. **Clone**
   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```
2. **Install**
   ```bash
   npm install
   ```
3. **Add your environment file**
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and fill in the values from Supabase (Project Settings, then API). Never commit `.env.local` or paste keys into code, chat or screenshots.
4. **Run**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.

### Supabase settings (done once per project, by the shell owner)

- Authentication, Providers: enable Email (password) and magic link / one-time code.
- Authentication, URL configuration: set the site URL and add `http://localhost:3000/**` and the Vercel URL to the redirect list.
- Apply the database schema from `supabase/migrations/` using the Supabase CLI (`npx supabase link`, then `npx supabase db push`). Do not edit the schema in the dashboard.

### Useful commands

```bash
npm run dev        # start the dev server
npm run build      # production build (must pass before you open a PR)
npm run lint       # lint
npx tsc --noEmit   # type check
```

## Hackathon rules

These are the working rules for the event. Edit this list if the organizers set different ones.

1. **Stay in your lane.** Work only inside your own section folder under `app/(app)/`. The shell, authentication, database schema of existing tables and shared components change only through a reviewed pull request.
2. **Design is fixed.** Use the tokens and shared components in `DESIGN.md`. No hard-coded colors or sizes, no extra UI libraries.
3. **Italian UI.** All visible text is in Italian, from `messages/it.json` or your section's own copy file.
4. **Row Level Security on every table.** A new table is not merged without RLS and policies.
5. **No real data.** Use invented people, addresses and health details everywhere: seeds, demos, screenshots.
6. **No secrets in git.** Only `.env.example` is committed.
7. **Branches and pull requests.** One branch per task named `<section>/<description>`. Nobody pushes to `main`. Open small pull requests and have one other person review before merging.
8. **Keep `main` working.** `npm run build` must pass before you merge. If you break `main`, fix it first.
9. **Sync often.** Pull and rebase from `main` at least before each pull request and before merging.
10. **Safety first.** The app is not a medical or emergency service. It never gives medical advice, and urgent situations point to 112 (see `AGENTS.md`).
11. **Ask early.** If you need something outside your section, message the owner instead of working around it.

## Project structure

```
app/(auth)/accedi, registrati     login and sign-up
app/(app)/                        shared shell + one folder per section
  home/  aiuto/  storie/  notizie/  prevenzione/
components/ui/                    shadcn components
components/shared/                app shell, page header, cards, alert banner, badges, empty states, emergency button
lib/                              Supabase clients, auth helpers, shared zod schemas and types
messages/it.json                  shared Italian UI text
supabase/migrations/              database schema
```

## Deployment

The `main` branch deploys to Vercel. Add the same variables from `.env.example` in Vercel (Project Settings, Environment Variables). `SUPABASE_SERVICE_ROLE_KEY` must be set as a server-only variable.
