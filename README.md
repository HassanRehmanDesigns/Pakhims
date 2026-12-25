# PakHims Marketing Website

Responsive marketing website for a healthcare information management platform, built with Next.js, React, TypeScript, and Tailwind CSS.

## Stack

Next.js 16 / React 19 / TypeScript / Tailwind CSS 4 / Framer Motion / GSAP / Lenis / Lucide React

## Pages

- Homepage with product and module showcases.
- Features and pricing pages.
- Privacy policy and terms pages.
- Demo-request form UI.

## Local Development

```sh
npm ci --ignore-scripts
npm run dev
```

Open http://localhost:3000.

```sh
npm run build
npm start
```

## Public Source Edition

This copy intentionally omits original dashboard screenshots and video. Some screenshots contain patient names and record identifiers. Neutral placeholders replace their references. Inline patient labels use generic demo identities. Original logos and the frontend layout are retained. The visual result therefore differs from the original private project.

Demo submissions are disabled by default. To enable submissions in an authorized deployment, configure the server-only `PAKHIMS_DEMO_API_URL` variable using `.env.example`. Never place credentials in a `NEXT_PUBLIC_` variable. This is a marketing frontend, not the healthcare platform backend.

Unreviewed obfuscated startup and PostCSS code were removed from this copy. Local environment files, package-manager credentials, build outputs, and dependencies are excluded from Git.

No reuse license is granted for PakHims branding or source.
