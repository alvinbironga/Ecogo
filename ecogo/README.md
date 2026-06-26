# Ecogo Power Technology — website

A production-ready marketing and catalogue website for Ecogo Power Technology, built so the
product catalogue can be fully managed from Supabase — no code changes or redeploys required
for day-to-day price, stock or catalogue updates.

## Tech stack

- **React 19 + TypeScript + Vite** — client-rendered SPA
- **Tailwind CSS v4** — utility-first styling, brand tokens in `src/index.css`
- **TanStack Query** — data fetching/caching against Supabase
- **React Router** — client-side routing
- **Supabase** — Postgres database, Row Level Security, Storage, (Auth available for later)
- **Netlify** — static hosting + CI/CD

## Why this architecture makes the catalogue "live"

This is a plain client-rendered single-page app, deliberately *not* a statically-generated site.
The React app calls Supabase directly from the visitor's browser every time a page loads. That
means:

- Edit a price or stock count in Supabase's table editor → it's live on the next page load.
- Add a new product row → it appears in the catalogue automatically.
- Set `is_active = false` on a product → it disappears from the site, without deleting it.

No rebuild, no redeploy, no code change. The only time a redeploy is needed is when the *code*
changes (new page, new component, design tweak) — see "Deployment" below.

## Project structure

```
src/
  pages/             Home, About, Products, ProductDetail, Services, Contact, NotFound
  components/
    layout/           Header, Footer, WhatsAppButton, Layout
    ui/                Button, Badge — small design-system primitives
    products/          ProductCard, ProductGrid, ProductFilters, ProductGallery, EnquiryForm
    home/              Hero, FeaturedProducts, WhyChooseUs, Sustainability, Cta
  features/            Empty stubs (cart/, auth/, dealer-portal/) — see "Future scalability"
  lib/
    supabase.ts         Typed Supabase client
    queries.ts           React Query hooks: useCategories, useProducts, useProduct, useCreateEnquiry
  types/                TypeScript types mirroring the database schema
  utils/format.ts       Currency formatting, WhatsApp link builder
supabase/
  migrations/            Versioned SQL — every schema change made during this build, in order
public/images/products/ Initial catalogue photos (see "Product images" below)
```

## Getting started locally

```bash
npm install
npm run dev
```

This repo includes a working `.env` with the live Supabase project's URL and anon key (safe to
expose client-side — see "Security model" below), so `npm run dev` works immediately. If you ever
need to point it at a different Supabase project, copy `.env.example` to `.env` and fill in your
own values.

## Database schema (Supabase project: `ecogo`)

Five tables, all created via the migrations in `supabase/migrations/` (run in order, oldest
first):

| Table | Purpose |
|---|---|
| `categories` | Product categories (Security Cameras, Solar Flood Lights, etc.) |
| `products` | The catalogue. `features` and `specifications` are JSON columns — add/remove keys per product without a schema change. |
| `product_images` | One row per image; supports multiple photos per product, ordering, and a primary flag. |
| `enquiries` | Leads from the contact form and per-product "Enquire" form. |

**Deliberately not in the schema**: wholesale price / cost price. Those stay in your internal
spreadsheet — the public website schema only ever stores the customer-facing retail `price`.

### Security model (Row Level Security)

- `categories`, active `products`, and their `product_images` — public **read-only**.
- `enquiries` — public can **insert** (submit the form), nobody public can read enquiries back.
- Nothing public can insert/update/delete products, images or categories. Catalogue edits happen
  by logging into the Supabase dashboard directly (Table Editor), which uses your own account
  permissions, not the public anon key.

The anon key in `.env` is meant to be public — it only grants what these RLS policies allow. Real
protection comes from RLS, not from hiding the key.

### Day-to-day catalogue management

In the Supabase dashboard → Table Editor:

- **Change a price or stock count** → edit the cell in `products`, save.
- **Mark something out of stock** → set `availability_status` to `out_of_stock` (or just lower
  `stock_quantity` to 0 if you want the badge to update from the quantity instead).
- **Remove a product without losing its history** → set `is_active` to `false`.
- **Add a brand-new product** → insert a new row in `products`, then add at least one row in
  `product_images` pointing at its photo.
- **Feature a product on the homepage** → set `is_featured` to `true`.
- **Reorder products or categories** → edit `display_order`.

### Product images

Storage is already wired up for this: a public `product-images` bucket exists in the Supabase
project, ready for new photos. **To add a photo for a new or existing product**: upload it in
Supabase Storage → `product-images`, copy its public URL, and paste that URL into a row in
`product_images`.

One caveat about the **initial 22 catalogue photos** (extracted from `Ecogo_product_details.xlsx`):
the sandbox this project was built in had restricted network access and could not reach the
Supabase Storage API directly, so these starter photos are bundled as static files in
`public/images/products/` and referenced by a relative path, rather than living in Supabase
Storage. They work correctly today, but unlike *future* photos you add, swapping one of these 22
out means either replacing the file in the repo (a small code change) or moving it into Supabase
Storage and updating its `product_images.image_url` to the new Storage URL — at which point it
behaves like any other dynamically-managed image. Recommended next step either way: replace these
supplier-sourced photos with proper product photography before a heavy marketing push — several
still carry faint supplier branding/text despite cropping.

## Deployment (Netlify)

`netlify.toml` is already configured: build command `npm run build`, publish directory `dist`,
SPA redirect so client-side routes work on refresh.

To go live:
1. Push this repo to GitHub (see the next section).
2. In Netlify: **Add new site → Import an existing project**, connect the GitHub repo.
3. Add the environment variables from `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and
   `VITE_WHATSAPP_NUMBER` if you want WhatsApp links to use a different number) in
   **Site settings → Environment variables**.
4. Deploy. Every push to `main` redeploys automatically from then on.
5. Attach a custom domain whenever you're ready, under **Domain settings** — no project changes needed.

## Pushing to GitHub

This folder is already a git repository with a real commit history. To publish it:

```bash
git remote add origin https://github.com/<your-username>/ecogo.git
git branch -M main
git push -u origin main
```

(Create the empty `ecogo` repository on GitHub first, without a README/license, so the push isn't
rejected for unrelated histories.)

## Known gaps / honest limitations

- **No live network test from the build environment.** This sandbox could not reach
  `*.supabase.co`, so while the schema, RLS policies and seed data were verified directly via SQL
  queries (and the React build compiles cleanly against the real schema/types), the live
  Supabase-to-browser data fetching was not exercised end-to-end here. Run `npm run dev` and check
  the Products page first thing after cloning.
- **Contact details are placeholders.** Phone number, email and the Google Maps pin (currently
  centred on Nairobi generally) in `Footer.tsx` and `Contact.tsx` need updating to your real
  details.
- **`enquiries` INSERT policy is intentionally permissive** (anyone can submit the form) — this is
  by design for a public lead form, but Supabase's linter will flag it; that's expected.

## Future scalability

The `src/features/` folder has empty `cart/`, `auth/`, and `dealer-portal/` stubs so these can be
built additively:

- **Customer accounts / Auth** — Supabase Auth is already part of the project; add a `profiles`
  table linked to `auth.users`.
- **Shopping cart & payments** — given the Kenyan market, M-Pesa (via a provider like IntaSend or
  Pesapal) is a more relevant first integration than card payments.
- **Dealer / distributor dashboard** — a `role` column on a future `profiles` table plus
  role-aware RLS policies would gate a `/dealer` area.
- **Blog / news** — a `posts` table follows the same pattern as `products`.
- **Battery sizing calculator, product comparison** — pure front-end features against the
  existing `products`/`specifications` data, no schema change needed.
