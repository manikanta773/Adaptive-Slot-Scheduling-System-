# Adaptive Slot Scheduling System

A web-based platform for conflict-free scheduling of campus infrastructure and
institutional events, using adaptive priority-based resource allocation and
role-based approvals. Built as a III B.Tech mini project (Batch-11),
Dept. of Data Science and Cybersecurity, MLRIT.

**Design:** [Figma](https://www.figma.com/design/yDApI1QkqlQ2l0uu0zXURc/Adaptive-slot-scheduling-system)

## Problem

Manual scheduling of campus venues and events causes double-bookings,
wasted staff time, and no central system for student enrollment or
certificate issuance.

## Overview

The system provides four role-based portals, each with its own dashboard:

- **Admin** — manage slots, resources, faculty, club leads, students; view
  analytics and audit logs
- **Faculty** — approve/reject scheduling requests, resolve conflicts,
  manage events, issue certificates, view reports
- **Club Lead** — request slots/events, manage participants and payments,
  track event details
- **Student** — browse and register for events, track registrations,
  download certificates, manage profile

## Algorithm

1. Club lead submits a slot/event request
2. System validates the request, orders it (FCFS), and assigns priority
3. Faculty checks availability and resolves any conflicts
4. Faculty approves or rejects the request
5. On approval → event is published; students enroll and pay
6. Certificates are issued automatically after event completion
7. System updates records and sends notifications

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Routing:** React Router
- **UI:** shadcn/ui (Radix UI primitives), Tailwind CSS, Material UI icons/components
- **Forms & data:** React Hook Form, date-fns, Recharts (analytics)
- **Other:** Framer Motion (`motion`), DnD Kit (`react-dnd`), Sonner (toasts)
- **Backend:** Node.js, Express
- **Database:** SQLite, via Node's built-in `node:sqlite` module (requires
  Node 22.5+ — no native compilation or separate database install needed)

## Architecture

The app is a full-stack client/server system:

- The **frontend** (React + Vite) never holds application data itself — it
  calls a REST API for everything (events, slot bookings, participants,
  resources, students, faculty, club leads).
- The **backend** (Express, in `server/`) exposes that REST API and is the
  only thing that touches the database.
- The **database** (SQLite, a single file at `server/asss.db`) persists all
  data across restarts — creating an event, approving a request, or
  registering a participant is saved permanently, not just kept in memory.

```
Browser (React)  →  REST API (Express, server/)  →  SQLite (server/asss.db)
```

On first run, the backend automatically creates the database file and
schema, and seeds it with the same sample data the project shipped with —
so the app looks identical to before, except changes now actually persist.

## Running the project

This project has two parts that both need to be running: the **backend**
(port 4000) and the **frontend** (port 5173). Use two terminal windows.

**Terminal 1 — backend:**
```bash
cd server
npm install
npm start
```
You should see `ASSS backend running on http://localhost:4000`.

**Terminal 2 — frontend (from the project root):**
```bash
npm install
npm run dev
```
Open the printed `http://localhost:5173/` link.

The frontend talks to the backend at `http://localhost:4000/api` by
default. To point it elsewhere (e.g. after deploying the backend), copy
`.env.example` to `.env` and set `VITE_API_URL`.

Build the frontend for production:

```bash
npm run build
```

## Project structure

```
src/
├── app/
│   ├── components/     # Shared UI components
│   ├── layouts/         # Root + per-role layouts (Admin/Faculty/ClubLead/Student)
│   ├── pages/
│   │   ├── admin/       # Dashboard, Analytics, Slots, Resources, Audit Logs, Settings
│   │   ├── faculty/     # Dashboard, Approvals, Scheduling, Events, Reports, Certificates
│   │   ├── club-lead/   # Dashboard, Scheduling, Events, Participants, Payments
│   │   └── student/     # Home, Events, Registrations, Certificates, Profile
│   ├── contexts/        # App-wide React contexts (auth/role state, API-backed data)
│   ├── data/            # Type definitions + original seed values
│   ├── lib/             # api.ts (REST client) + other helpers
│   └── routes.ts        # Route definitions per role
├── styles/              # Tailwind, theme, calendar, fonts
└── main.tsx

server/
├── index.js             # Express app + all REST routes
├── db.js                 # SQLite schema + first-run seed data
├── package.json
└── asss.db                # created automatically on first run (not in git)
```

## Deploying

- **Frontend:** deploy to [Vercel](https://vercel.com) — import the repo,
  framework auto-detects as Vite, set the `VITE_API_URL` environment
  variable to your deployed backend's URL.
- **Backend:** deploy to a service that runs a persistent Node process
  (e.g. [Render](https://render.com) free tier) — SQLite needs a real
  filesystem, so serverless platforms like Vercel Functions won't keep the
  database file between requests. Set the start command to
  `npm --prefix server start` (or deploy the `server/` folder as its own
  service) and note the URL it gives you to use as `VITE_API_URL`.

## Team

- Dammangari Anjali (23R21A6777)
- Nagula Rachana (23R21A67A6)
- N Manikanta (23R21A67A4)

Under the guidance of **Ms. N. Baby Rani**, Assistant Professor,
Dept. of Data Science, MLRIT.

## Credits

- UI components: [shadcn/ui](https://ui.shadcn.com/) — [MIT License](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md)
- Photos: [Unsplash](https://unsplash.com) — [Unsplash License](https://unsplash.com/license)
