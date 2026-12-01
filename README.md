# MOOL React website

MOOL is a standalone React and TypeScript site built with Vite. Its default build is the Coming Soon page.

```powershell
npm ci
npm run dev
npm run build
```

Open the URL printed by Vite. Deploy the contents of `dist` to a static host to put the Coming Soon page online.

For the full editorial site, run `npm run dev:editorial` or build with `npm run build:editorial` and deploy `dist-editorial` when the publication is ready. Both versions use the same transparent MOOL PNG at `src/media/mool-logo.png`.

Edit `src/content.ts` to update articles, editorial sections, policy pages and publication links. Article and policy copy currently contains samples.
