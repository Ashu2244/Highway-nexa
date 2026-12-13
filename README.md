# Highway Nexa — Marketing Website

Professional multi-product website for **Highway Nexa**.

## Products

- **Highway Incident Management** — AID & camera management (`/highway-incident-management`)
- **Nexa Inspect** — Road defect survey reports (`/vision`)
- **Nexa Count** — ATCC from DVR video (`/traffic-analyzer`)

## Pages

- `/` — Company home
- `/about` — Field + software story
- `/contact` — Contact form
- `/download` — Nexa Count Windows download
- `/docs` · `/features` — Nexa Count docs

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy on Vercel (recommended)

1. Go to [https://vercel.com](https://vercel.com) → Sign up with **GitHub**
2. **Add New…** → **Project** → Import `Ashu2244/Aspizo-website`
3. Framework: **Next.js** (auto-detected)
4. Build command: `npm run build` (default)
5. Click **Deploy**

Live URL example: `https://aspizo-website.vercel.app`  
Rename project in Vercel → **Settings → General → Project Name** → `highway-nexa`  
Then URL: `https://highway-nexa.vercel.app`

Optional: add custom domain under **Settings → Domains**.

## Upload Desktop App Installer

1. Place release installer on GitHub Releases
2. Update `downloadUrl`, `fileName`, SHA256, and version in `src/lib/data.ts`

## Tech Stack

- Next.js (App Router)
- Tailwind CSS
- Lucide React icons
- Plus Jakarta Sans
