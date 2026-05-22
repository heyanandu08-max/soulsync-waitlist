# SoulSync — Landing (prototype)

This repository contains a mobile-first, cinematic waitlist landing page prototype built with Next.js, TypeScript, Tailwind CSS and Framer Motion. It focuses on a warm, comforting, premium emotional-tech aesthetic.

Quick start

1. Install dependencies

```powershell
cd "C:\Users\Lenovo\Desktop\SoulSyns"
npm install
```

2. Start dev server

```powershell
npm run dev
# Open the Local URL printed in the terminal (e.g. http://localhost:3002)
```

Notes
- The waitlist is stored locally using `localStorage` for demonstration only. Submissions dispatch a `soulsync:joined` event which updates the live stats on the page.
- Place the provided logo image at `public/soulsync-logo.png` to use the actual branding (fallback SVG is used if missing).

Next steps
- Add a backend to persist waitlist entries and validate emails.
- Add analytics, accessibility audits, and performance tuning for production.
