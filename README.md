<div align="center">

<h3 align="center">
<a href="https://pakhims.com/"><img src="./public/img/pak-hims-logo.png" width="200" alt="PakHims"></a><br>
<img src="./docs/project-title.svg" width="720" alt="Hospital Management System">
</h3>

### Connected care. Organized operations.

PakHims brings appointments, patient records, clinical workflows, billing, and hospital administration together in a centralized dashboard.

<p>
<a href="https://pakhims.com/"><img src="./docs/visit-platform.svg" width="156" height="40" alt="Explore PakHims"></a> <a href="https://app.pakhims.com/login"><img src="./docs/dashboard-login.svg" width="168" height="40" alt="Dashboard login"></a>
</p>

</div>

---

## About PakHims

PakHims is a hospital management system designed to bring day-to-day clinical and administrative work into one connected platform. Users explore the system through its public website and sign in to a separate application to access the hospital dashboard.

The platform covers outpatient and inpatient workflows, appointments, patient information, diagnostics, financial operations, and staff administration.

## Hospital Management Modules

<table width="100%">
<thead><tr><th align="left" width="240">Module</th><th align="left" width="1000">Purpose</th></tr></thead>
<tbody>
<tr><td><strong>Appointments</strong></td><td>Manage patient scheduling and appointment workflows.</td></tr>
<tr><td><strong>Patient Records</strong></td><td>Organize patient information and access patient history.</td></tr>
<tr><td><strong>OPD</strong></td><td>Coordinate outpatient visits and consultation workflows.</td></tr>
<tr><td><strong>IPD</strong></td><td>Support inpatient admissions and hospital-stay workflows.</td></tr>
<tr><td><strong>Billing &amp; Accounts</strong></td><td>Manage billing and hospital financial operations.</td></tr>
<tr><td><strong>Laboratory</strong></td><td>Coordinate diagnostic and laboratory workflows.</td></tr>
<tr><td><strong>Blood Bank</strong></td><td>Support blood-bank operations within the hospital system.</td></tr>
<tr><td><strong>Staff &amp; Administration</strong></td><td>Organize employee information and administrative activities.</td></tr>
<tr><td><strong>Insurance</strong></td><td>Support insurance-related operational workflows.</td></tr>
</tbody>
</table>

## How the Platform Connects

<table width="100%">
<tr>
<td width="400" align="center"><strong>01 / Explore</strong><br>Discover the platform, modules, and plans.</td>
<td width="400" align="center"><strong>02 / Sign in</strong><br>Access the separate hospital application.</td>
<td width="400" align="center"><strong>03 / Manage</strong><br>Work through the centralized dashboard.</td>
</tr>
</table>

## This Repository

This repository contains the **public-facing PakHims frontend**, including the homepage, module showcases, features, pricing, policy pages, and demo-request interface.

The authenticated hospital dashboard and its backend are maintained separately and are **not included** in this repository.

Original dashboard screenshots and video are omitted from this public source edition. Neutral placeholders and generic demo patient labels are used in their place. The layout and interaction code are retained, so the local preview differs from the original site where those media assets appeared.

## Frontend Technology

<p>
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nextjs/nextjs-original.svg" width="36" height="36" alt="Next.js"> &nbsp;
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg" width="36" height="36" alt="React"> &nbsp;
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/typescript/typescript-original.svg" width="36" height="36" alt="TypeScript"> &nbsp;
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/tailwindcss/tailwindcss-original.svg" width="36" height="36" alt="Tailwind CSS">
</p>

**Next.js 16 / React 19 / TypeScript / Tailwind CSS 4 / Framer Motion / GSAP / Lenis / Lucide React**

These technologies describe the published frontend. This repository does not document the private dashboard's backend stack.

## Run Locally

Use Node.js 20.9 or later and npm.

```sh
npm ci --ignore-scripts
npm run dev
```

Open **http://localhost:3000**.

### Production Build

```sh
npm run build
npm start
```

### Code Checks

```sh
npm run lint
```

Lint completes with warnings for existing code, including image optimization and unused imports.

## Demo Requests

Demo submissions are disabled by default in this public copy. The endpoint returns a clear disabled response until an authorized deployment configures its server-side integration.

To configure a deployment, copy `.env.example` to `.env.local` and set `PAKHIMS_DEMO_API_URL` to the authorized submission endpoint. Keep credentials and environment files out of Git. Server-only secrets must not use the `NEXT_PUBLIC_` prefix.

## Project Structure

```text
pakhims/
|-- src/
|   |-- app/                 # Public pages and demo API route
|   |-- components/
|       |-- layout/          # Header and footer
|       |-- sections/        # Product and module showcases
|       |-- ui/              # Shared interface components
|-- public/                  # Logos and neutral placeholder assets
|-- docs/                    # README button assets
|-- .env.example             # Empty integration configuration
|-- package.json
|-- README.md
```

## Ownership

PakHims branding and source belong to their respective owners. No reuse license is granted by this repository. Public code access does not grant access to the hospital application or its data.

---

<p align="center">
<a href="https://pakhims.com/"><strong>Explore PakHims</strong></a> / <a href="https://app.pakhims.com/login">Open dashboard login</a>
</p>
