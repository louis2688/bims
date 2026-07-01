# BIMS — Patient & Attorney Portal (Demo)

A working prototype built for the BIMS "Senior Full-Stack Web Developer –
Patient Portal & Attorney Portal" job post. It demonstrates the requested
product shape end-to-end: a marketing/landing page, role-based sign-in,
a Patient Portal, an Attorney Portal, and a Staff Admin dashboard.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. On the login screen, click any of the three
demo role buttons (Patient / Attorney / Staff Admin) — no real credentials
needed — or sign in manually with:

| Role     | Email               | Password  |
|----------|----------------------|-----------|
| Patient  | patient@demo.dev     | demo1234  |
| Attorney | attorney@demo.dev    | demo1234  |
| Admin    | admin@demo.dev       | demo1234  |

## What's implemented

- **Landing page** — explains the two-portal product and the security posture.
- **Patient Portal** — case-stage tracker, document list with mock
  upload/view/download, care team panel, next appointment.
- **Attorney Portal** — expandable caseload across multiple clients/matters,
  per-case document access.
- **Admin dashboard** — user/role table and an audit log (views, downloads,
  access grants, failed logins) — the pattern a real system would build on
  for HIPAA-style accountability.
- **Role-based routing** — each portal checks the signed-in role and redirects
  to `/login` if it doesn't match.

## What this demo intentionally does NOT do (and how I'd build it for real)

This is a front-end prototype to demonstrate UX, information architecture,
and product thinking quickly. It uses `localStorage` for the demo session and
in-memory mock data — there's no backend, no database, and no real file
storage. For the actual BIMS engagement I'd propose:

- **Auth**: NextAuth.js or a managed identity provider (Auth0/Cognito) with
  MFA, short-lived sessions, and server-verified role/permission checks on
  every request (not just client-side redirects).
- **Data layer**: PostgreSQL with row-level access scoped by patient/matter,
  accessed through a typed API layer (tRPC or REST) — the same pattern used
  for scoped record access in KYC/fintech systems.
- **Documents**: S3 (or GCS) with server-side encryption, virus scanning on
  upload, and short-lived signed URLs for download instead of static links.
- **Compliance**: full audit logging (who viewed/downloaded what, when),
  a signed BAA with the hosting provider, and infrastructure that meets
  HIPAA technical safeguards.
- **Admin**: real user provisioning/deprovisioning, granular role
  assignment per matter, and exportable audit reports.

## Stack

Next.js 16 (App Router), TypeScript, Tailwind CSS v4, lucide-react icons.
