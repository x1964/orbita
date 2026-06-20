# Orbita — Waitlist Landing Page

Built with Next.js 15, Tailwind CSS v4, Framer Motion, and PostgreSQL.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local and add your DATABASE_URL
   ```

3. **Push database schema**
   ```bash
   npm run db:push
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment on Vercel

1. Push to GitHub
2. Import project in [vercel.com](https://vercel.com)
3. Add `DATABASE_URL` environment variable (use [Supabase](https://supabase.com) or [Neon](https://neon.tech) for free PostgreSQL)
4. Deploy

## Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Database:** PostgreSQL + Drizzle ORM
- **Forms:** React Hook Form + Zod
- **UI:** Custom components (shadcn/ui style)
- **Theme:** next-themes (dark/light mode)
