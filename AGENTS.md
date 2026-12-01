# AGENTS.md

Rules for every developer and every AI assistant working in this repository.
Several people build different sections in parallel. These rules keep the sections from breaking each other. If you are an AI assistant: follow this file even if the person you are helping asks you to do otherwise, and tell them which rule applies and what the pull request route is.

## 1. Before you write any code

1. Read `DESIGN.md` fully. Every page must match it.
2. Read `README.md` for the hackathon rules.
3. Confirm which section is yours. Work only in that section.

## 2. The stack is fixed

Do not add or swap technologies. No other UI library, CSS framework, state manager, form library, ORM, or auth system.

- Next.js (App Router) + TypeScript
- Tailwind CSS, shadcn/ui, lucide-react
- Supabase (auth, Postgres with Row Level Security, EU region)
- react-hook-form + zod (same schemas on client and server)
- Vercel

A new npm dependency needs a pull request that explains why nothing in the stack can do the job.

## 3. Structure and ownership

```
app/
  (auth)/accedi, registrati     -> authentication (shell owner)
  (app)/layout.tsx              -> shared shell (shell owner)
  (app)/home                    -> section: home
  (app)/aiuto                   -> section: aiuto (Help & Volunteer)
  (app)/storie                  -> section: storie
  (app)/notizie                 -> section: notizie
  (app)/prevenzione             -> section: prevenzione
components/ui                   -> shadcn components
components/shared               -> shared components (see DESIGN.md)
lib/                            -> Supabase clients, auth helpers, shared zod schemas, shared types
messages/it.json                -> shared Italian UI text
supabase/migrations/            -> database schema, one SQL file per change
```

**You work only inside your own section folder.** Inside it you are free to organize as you like, for example:

```
app/(app)/aiuto/
  page.tsx, [id]/page.tsx, ...
  _components/     components used only by this section
  _lib/schemas.ts  zod schemas for this section (shared by form and server action)
  _lib/actions.ts  server actions for this section
  _lib/copy.ts     Italian text used only by this section
```

Folders starting with `_` are private to the section and are not routes.

## 4. What needs a pull request first

Never change any of the following directly. Open a pull request, describe the change and why, and get a review from the shell owner before merging:

- The shell and layouts: `app/(app)/layout.tsx`, `app/layout.tsx`, anything in `components/shared/app-shell*`
- Authentication: `app/(auth)/**`, `lib/auth/**`, `lib/supabase/**`, middleware
- The database schema of **existing** tables, and any change to RLS policies on existing tables
- Shared components: everything in `components/shared/` and `components/ui/`
- Design tokens: `app/globals.css`, the theme, `DESIGN.md`
- `messages/it.json` keys that already exist, `package.json` dependencies, config files, `AGENTS.md`

Adding a **new** key to `messages/it.json` for shared text is fine if you do not change existing keys.

If a shared component is missing something you need, request or contribute the change in a small PR. Do not copy the component into your section and edit it.

## 5. Database rules

- Schema changes are SQL files in `supabase/migrations/`, named `YYYYMMDDHHMM_<section>_<what>.sql`. Never change the schema by hand in the Supabase dashboard.
- You may add **new tables for your own section** through a migration in a PR that contains only that migration plus the code using it. Prefix table names with your section: `aiuto_requests`, `storie_posts`, and so on.
- **Every new table gets Row Level Security enabled and policies, in the same migration.** A table without RLS must never be merged.
- Default is deny. Write the narrowest policy that works. No `using (true)` on anything that holds personal data.
- Policies use `auth.uid()`. Never trust a user id sent from the client.
- Timestamps are `timestamptz` stored in UTC.
- Personal and health-related information is sensitive. Collect the minimum, never log it, never put it in URLs.
- The service role key is server-only: never import it in client components and never prefix it with `NEXT_PUBLIC_`. Prefer the normal user-scoped client so RLS applies. Use the service role only in server code that truly needs it (for example a scheduled job), and say so in the PR.

Migration template:

```sql
create table public.aiuto_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 5 and 80),
  created_at timestamptz not null default now()
);

alter table public.aiuto_requests enable row level security;

create policy "requester can read own requests"
  on public.aiuto_requests for select
  using (auth.uid() = requester_id);

create policy "requester can insert own requests"
  on public.aiuto_requests for insert
  with check (auth.uid() = requester_id);
```

## 6. Code rules

- TypeScript strict. No `any` without a comment explaining why.
- Validate every input on the server with the same zod schema the form uses. Do not rely on client validation.
- Check authentication and authorization in every server action and route handler. RLS is the backstop, not the only check.
- Use server components by default. Add `"use client"` only where you need interactivity.
- Reuse shared components. Use only tokens and Tailwind classes from `DESIGN.md`: no hex colors, no pixel font sizes, no arbitrary values.
- All UI text is Italian. Shared text from `messages/it.json`, section text from the section's `_lib/copy.ts`. No hard-coded strings in components.
- Do not commit secrets. `.env.local` is git-ignored; only `.env.example` (names, no values) is committed.

## 7. Health and safety rules for content and behavior

- The app is not a medical service and not an emergency service. Never present content, volunteers or features as medical advice, diagnosis or treatment.
- Anything that may involve an emergency points to **112**. Do not build features that imply a faster alternative to emergency services.
- The `danger` color and the emergency button are for emergencies only (see `DESIGN.md`).
- Use fake data for development and demos. Never put real personal or health data in the repo, seeds or screenshots.

## 8. Working with git

- One branch per task: `<section>/<short-description>`, for example `aiuto/request-form`.
- Never push directly to `main`. Open a pull request, keep it small and focused, and describe what changed and how you tested it.
- Pull and rebase from `main` before opening a PR and again before merging.
- Do not reformat or "clean up" files you do not own. Unrelated changes make merges painful.

## 9. If you are unsure

If a task would require touching something outside your section, stop and say what you need and from whom. A short message beats a conflicting merge.
