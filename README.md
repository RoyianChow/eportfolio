# Royian Chowdhury — Portfolio

Personal portfolio and studio site built with the Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, next-themes (light/dark), and Lucide icons. The contact form delivers email through Resend.

## Sections

- Hero (delivery model + stats)
- Builder Manifesto
- Betopia Group / Enterprise partnership
- Solutions (what I deliver)
- Operating System (process)
- Projects
- About (skills & experience)
- Testimonials
- Contact (Resend-powered form) + resume download

## Getting Started

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Environment

Copy `.env.example` to `.env.local` and fill in the values:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Required for the contact form to send email |
| `RESEND_FROM_EMAIL` | Optional verified sender address |
| `CONTACT_TO_EMAIL` | Optional inbox for inquiries |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO metadata/sitemap |

## Customize

- Content (profile, projects, skills, experience, testimonials): `src/data/portfolio.ts`
- Main page: `src/app/page.tsx`
- Global styles & theme: `src/app/globals.css`

## Deploy

Push to GitHub and import into Vercel. Set the environment variables above in the Vercel project settings.

## License

MIT
