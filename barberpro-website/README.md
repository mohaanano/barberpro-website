# BarberPro Website

A multilingual product website for BarberPro (Arabic, French and English), built with Next.js App Router, TypeScript and CSS.

## Requirements
- Node.js 20.9+ (Node.js 22 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000. The default route redirects to `/ar`.

## Add the Windows installer
Place the actual installer at:
`public/downloads/BarberPro-Setup-1.0.5.exe`

The download buttons already point to this exact path. The installer itself was not included in this starter package; add it before publishing so visitors can download it.

## WhatsApp
The contact buttons use `https://wa.me/213797196306`.

## Routes
- `/ar` Arabic (default, RTL)
- `/fr` French
- `/en` English

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Keep the default Next.js build settings and deploy.
4. Add the installer to `public/downloads/` and push the update.

For a large installer, consider storing it in object storage or a release asset and updating the download URL rather than serving it from the application deployment.

## Real application screenshots
The website includes three real BarberPro screenshots in `public/screenshots/`:
- `login.webp`
- `dashboard.webp`
- `invoice.webp`

Replace these files to update the product gallery while keeping the same filenames.
