# HarEvent Internal – Influencer Referral & Commission Management

A React + TypeScript + Vite frontend starter based on **HarEvent Frontend Requirements & Technical Documentation (14 Dec 2026)**.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` when the backend is ready.
5. Run `npm run dev`.

## Included screens
- Dashboard and analytics overview
- Influencer management and profile detail
- Referral links and referral tracking
- Referred vendors and vendor income
- Commission rules and commission records
- Payout management
- Reports, internal users, profile and settings

## Important scope note
The source document defines this as a **standalone internal employee portal**. Influencer self-service login is optional and outside the initial scope pending management approval. The app therefore provides internal staff management screens, not a separate influencer-facing login/dashboard.

## Backend integration
The UI currently uses clearly identified sample/demo data so the interface can be previewed before APIs are available. `src/services/api.ts` contains the Axios client and API method placeholders based on Section 16 of the requirements. No endpoint is assumed to be implemented. Confirm request/response schemas, roles, statuses, pagination, and proposed endpoints with the backend developer before enabling live integration.

Financial amounts, referral attribution, commission calculations, eligibility and authorization must be supplied/validated by the backend. The frontend only displays returned values. Updating a payout to Paid must not trigger a payment.

## Proposed stack
React, TypeScript, Vite, Tailwind CSS, React Router, Axios, TanStack Query (to be added when API integration begins), React Hook Form/Zod (to be added for production forms), Recharts, Lucide React.
