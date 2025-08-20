Reusable Next.js starter template

- App Router, TypeScript, Tailwind CSS v4
- shadcn/ui primitives pre-wired in `src/components/ui`
- Dark mode via `next-themes` with a toggle in the header
- Common pages: About, Contact, Privacy, Terms, 404
- SEO basics: sitemap and robots

Project settings
- Edit `src/config/site.ts` to set name, description, links, and nav.
- Optionally set `NEXT_PUBLIC_SITE_URL` in `.env.local` for sitemap/robots.

Getting started
```bash
npm install
npm run dev
```

Folders
- `src/app` — routes and layout
- `src/components` — site components
- `src/components/ui` — shadcn/ui primitives
- `src/lib` — utilities
