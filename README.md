# Cheatsheet by walterhydra

An academic practical code directory built with Next.js (App Router), TypeScript, Tailwind CSS, Prisma ORM, and PostgreSQL. Students can browse subjects, inspect syntax-highlighted code with line numbers, and copy complete practicals in one click without logging in, while administrators manage all subjects and practicals through a protected dashboard.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + Inter & JetBrains Mono
- **Icons:** Lucide React
- **Database & ORM:** PostgreSQL + Prisma ORM
- **Syntax Highlighting:** PrismJS (Python, C, C++, Java, JavaScript, TypeScript, SQL, Bash, Go, Rust, HTML, CSS, JSON, PHP, Ruby)
- **Authentication:** HMAC-SHA256 signed `HttpOnly` session cookies with timing-safe credential verification
- **Validation:** Zod

## Project Structure

- `prisma/schema.prisma` — `Subject` and `Practical` models with unique constraints and cascading deletes
- `prisma/seed.ts` — Seeds the initial subjects (`CI`, `WN`, `FOA`, `CNS`, `DSML`) and sample practicals
- `src/app/page.tsx` — Homepage with hero section and searchable Subjects Directory
- `src/app/subjects/[code]/page.tsx` — Dynamic subject details page with ordered practicals and expandable code viewer
- `src/app/admin/login/page.tsx` — Admin authentication page
- `src/app/admin/page.tsx` — Protected admin dashboard for managing subjects and practicals
- `src/app/api/**` — Public read APIs and server-authorized admin CRUD endpoints

## Local Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` and fill in your PostgreSQL connection string, admin credentials, and signing secret:

   ```bash
   cp .env.example .env
   ```

   Required variables:
   - `DATABASE_URL` — PostgreSQL connection string
   - `ADMIN_USERNAME` — Admin login username (defaults to `admin`)
   - `ADMIN_PASSWORD` — Strong password for admin login
   - `AUTH_SECRET` — Random secret string (at least 32 characters) for signing session cookies

3. **Push the Prisma schema and seed initial data:**

   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```

4. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Create a new project on Vercel and connect a managed PostgreSQL database (such as Neon, Supabase, or Vercel Postgres).
3. Add the environment variables (`DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `AUTH_SECRET`) in **Vercel Project Settings → Environment Variables**.
4. `package.json` includes `"postinstall": "prisma generate"`, so Vercel automatically generates the Prisma Client during deployment.
5. After the first deployment (or from your local terminal pointing at the production `DATABASE_URL`), push the schema and seed initial subjects:

   ```bash
   npx prisma db push
   npm run db:seed
   ```

## Notes

- Sample practicals are included for demonstration only. Sign in at `/admin` to add, edit, or delete subjects and replace sample code with your own practicals.
