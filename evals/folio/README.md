# Folio

Invoicing for freelancers and tiny studios. Create an invoice, send it, get paid.

- Web app (Next.js + Postgres). ~2,300 monthly active accounts, 410 paying ($9/mo).
- Team: one founder (design + frontend) and one part-time backend contractor.
- Most users are solo designers, developers and photographers who send 2-10 invoices a month.

## Run

    pnpm install && pnpm dev

## Layout

- `src/routes.ts` - every page in the app
- `src/models.ts` - data model
- `src/settings/schema.ts` - all user-facing settings
- `docs/feedback.md` - raw user feedback from the last 3 months
- `docs/usage-notes.md` - numbers pulled from the database last week
- `CHANGELOG.md` - what shipped
