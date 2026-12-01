# Plant Flavour Lab

A living HTML reference for exploring how edible plant parts change flavour under different processing methods — crushing, drying, roasting, boiling, freezing, water/milk/oil/alcohol infusions, fermentation, and cures.

Built from a ChatGPT brief with these tweaks:

- Interactive HTML tables with **frozen header row** and **frozen Plant / Part / Safety columns**
- Grouped by plant part (roots, bulbs, stems, leaves, flowers, fruits, peels, seeds)
- Raw column shows a **sensory baseline** (e.g. bitter 5/10 · salty 3/10 · green/herbal)
- Visible **colour scales** for flavour intensity and process direction
- South Africa–available plants (including spekboom, amaranth/morogo, marula, amadumbe)
- Adventurous edible parts for flavouring; toxic parts listed as exclusions (potato leaf, rhubarb leaf, apple seed)
- Bitterness **monkey**: raw celery leaf = 5/10
- Confidence tags and local **tasting notes**

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3847](http://localhost:3847).

If client interactivity fails in a restricted environment (search/notes not responding), use the production server instead:

```bash
npm run build
npm run start
```

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui primitives.

## Security notes

- No auth, APIs, or secrets — tasting notes stay in browser `localStorage` only.
- Notes are length-limited and schema-validated before save/load.
- Production responses set CSP, `X-Frame-Options`, `nosniff`, and related headers.
- Keep dependencies updated (`npm audit`); the `shadcn` CLI is not a runtime dependency.
