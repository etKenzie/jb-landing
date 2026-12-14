# Juragan Beku landing

Marketing site for Juragan Beku, a frozen food distributor. It follows the same Next.js shape as `ms-landing`: a floating header, a sectioned homepage, and a contact form.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Where to edit

- Brand, phone, email, hours, and cities: `src/lib/site.ts`
- Catalog items: `src/lib/catalog.ts`
- Homepage sections: `src/components/sections/home`
- Contact email delivery: copy `.env.example` to `.env.local` and set `RESEND_API_KEY` plus `CONTACT_TO_EMAIL`

Without those env vars the form still accepts a message and returns success. It does not send email until Resend is configured.
# jb-landing
