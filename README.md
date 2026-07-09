# ODIN LEGACY CUP 2026

Cinematic Viking-themed student pickleball tournament website for **ODIN LEGACY CUP 2026 – Giải Pickleball Sinh viên HOLA Tour**.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Supabase Auth-ready helpers
- Vercel deploy target

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Create a Supabase project.

4. Open Supabase SQL Editor and run:

```text
supabase/schema.sql
```

5. Then run:

```text
supabase/seed.sql
```

6. Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Do not expose `SUPABASE_SERVICE_ROLE_KEY` in client code.

7. Deploy to Vercel and add the same environment variables in Project Settings.

## Phase 1 Scope

- Public ODIN visual system.
- Home, schedule, matches, results, bracket, participants, venue.
- Division filters powered by mock data.
- Admin shell placeholders.
- Supabase schema and seed files.

Full admin CRUD, Realtime score updates, and database-backed public pages are prepared for later phases.

