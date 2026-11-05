# Ntangi Technologies — Website

The Ntangi Technologies marketing and lead-generation site. Built with Next.js (App Router), TypeScript and Tailwind CSS v4.

## Stack

- **Framework:** Next.js 16 (App Router, React 19)
- **Styling:** Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- **Fonts:** Space Grotesk (display) + Inter (body), via `next/font`
- **Forms:** react-hook-form + zod validation
- **Email delivery:** [Resend](https://resend.com) (optional — see below)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/                    Routes (App Router)
    services/[slug]/      Individual solution pages
    work/[slug]/          Case studies
    api/contact/          Contact form endpoint
    api/start-project/    Project intake form endpoint
  components/
    ui/                   Design-system primitives (Button, Badge, Field, ...)
    layout/               Navbar, Footer
    sections/             Page sections (hero, CTA, process, ...)
    forms/                Contact and project-intake forms
  lib/
    data/                 Services, industries, process steps, case studies
    site-config.ts        Company name, contact details, nav labels
    validation.ts         Zod schemas shared by forms and API routes
    email.ts              Server-side email delivery helper
public/brand/             Logo assets
```

## Configuring form email delivery

Form submissions are validated on the server either way. To actually receive
them by email, set these environment variables in your hosting provider
(e.g. Vercel → Project → Settings → Environment Variables):

| Variable            | Required | Description                                              |
| -------------------- | -------- | ---------------------------------------------------------- |
| `RESEND_API_KEY`     | Yes      | API key from [resend.com](https://resend.com).             |
| `CONTACT_TO_EMAIL`   | No       | Where notifications are sent. Defaults to the sales email in `site-config.ts`. |
| `CONTACT_FROM_EMAIL` | No       | Verified sender address. Defaults to a placeholder — set this once your sending domain is verified with Resend. |

Without `RESEND_API_KEY`, submissions are still validated and logged
server-side (visible in your deployment logs) but no email is sent — the
site will not appear broken to visitors, but you won't be notified. Set the
key before launch.

## Lead delivery

"Start a Project" submissions (`src/lib/leads.ts`) are posted to a Make.com
webhook, which writes a row to the Ntangi Website Leads Google Sheet and
emails sales@ntangitech.com. If that call fails or `MAKE_LEADS_WEBHOOK_URL`
isn't reachable, delivery falls back to the Resend notification email above,
so a submission is never silently lost.

The Make scenario's Google Sheets module and email template map these exact
payload keys — do not rename them without updating the scenario:

```
form, name, company, phone, email, need, budget, timeline,
description, subject, service, location, farmSize
```

`service`, `location` and `farmSize` are new fields added for FarmMap leads
(Service dropdown, District/Location, Farm or licence size). They map to
Google Sheet columns M, N and O ("Service", "Location", "Farm/Licence Size
(ha)") — already added to the sheet. If the Make scenario's own modules
haven't been updated to read these new fields, update its Google Sheets and
email-template mappings in the Make.com UI to include them.

## Editing content

Most copy lives in typed data files rather than scattered across JSX:

- `src/lib/data/services.ts` — every solution/service page
- `src/lib/data/industries.ts` — the industries page
- `src/lib/data/process.ts` — the 5-step process shown on Home and About
- `src/lib/data/build-examples.ts` — the "What We Can Build" showcase
- `src/lib/data/projects.ts` — case studies for `/work`. **Empty by
  default** — only add real, verified projects here (see comment in file).
- `src/lib/site-config.ts` — company name, email, phone, WhatsApp link

## Deployment

Designed for [Vercel](https://vercel.com):

1. Import this repository into Vercel.
2. Set the environment variables above.
3. Update `siteConfig.url` in `src/lib/site-config.ts` to the production domain.

## Scripts

```bash
npm run dev     # local dev server
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # eslint
```
