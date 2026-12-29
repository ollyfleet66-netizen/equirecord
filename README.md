# EquiRecord

A mobile-first horse record product. The initial release focuses on owner-created horse profiles, manual document and photo uploads, and a chronological record timeline. Professional integrations, buyer sharing and ownership transfer are planned for later phases.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Supabase (planned database, authentication and private file storage)
- Vercel (deployment target)

## Local development
1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add the Supabase project URL and anon key when Supabase is configured.
4. Run `npm run dev` and open `http://localhost:3000`.

## Product principles
- A horse profile is independent of an owner account to support a future controlled transfer.
- Uploaded records are labelled as owner-supplied unless independently verified.
- Private documents must be stored behind authenticated access; never expose service-role credentials in the browser.
- The app must not imply that an empty record means an event never happened.

## Current status
The initial UI and project scaffold are in place. Authentication, database schema, secure uploads, billing and transfer workflows are not yet implemented.
