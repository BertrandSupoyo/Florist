# Christa Florist

An Indonesian-language florist storefront for Manado. The site uses Next.js, TypeScript, Tailwind CSS, Lucide, and Zustand.

## Local development

Requires Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run lint`, `npm run typecheck`, and `npm run build` to validate the project.

## Store data

- Edit the sample catalog in `src/data/catalog.ts` and replace the illustrative photos in `public/images/` with product photos.
- Set the shop phone, WhatsApp destination, and location in `src/config/shop.ts`.
- Customers build a cart in their browser and review and send the prepared order in WhatsApp. The shop confirms availability, delivery, and payment there.

The database, media uploads, admin dashboard, and hosting are later phases of the brief.

## GitHub Pages preview

Run `npm run build:pages` to export the storefront to `out/` for the `/Florist/` URL. Publish the contents of `out/` to the root of the `gh-pages` branch with an empty `.nojekyll` file. GitHub Pages uses that branch as its publishing source.
