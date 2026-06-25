# VSP Maintenance Portal

Full-stack internship project for **Vizag Steel Plant (RINL)** — maintenance proposal & work order management with doodle-style animations.

## Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS, Framer Motion, GSAP
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Auth:** JWT with role-based access (EIC, HOD, COMMITTEE, ADMIN)

## Features (from VSP PDF)

1. **Put-up Proposal for HOD** — EIC enters proposal details (dept, notesheet, classifications, category, award history, proposed period/value/agency, previous 3 years data, justification)
2. **HOD Clearance** — HOD reviews and clears/rejects proposals
3. **Committee Approval** — Committee finalizes and generates recommendation report
4. **Generation of Work Orders** — Against exp ref no
5. **List of Work Orders** — View all generated work orders

## Quick Start

### 1. Configure MongoDB

Copy the example env file and add your MongoDB connection string:

```bash
cd backend
cp .env.example .env
# Edit .env and set MONGODB_URI to your MongoDB Atlas URL
```

### 2. Install & seed

```bash
npm run setup
```

### 3. Run both servers

```bash
npm run dev
```

Open http://localhost:3000

## Environment Variables

**Backend** (`backend/.env`):

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string (Atlas or local) |
| `JWT_SECRET` | Secret key for JWT tokens |
| `PORT` | API port (default: 5000) |
| `FRONTEND_URL` | Frontend URL for CORS (production) |

**Frontend** (`frontend/.env.local`):

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Backend API URL (default: `http://localhost:5000/api`) |

## Demo Logins (password: `vsp123`)

| Role      | Email               |
|-----------|---------------------|
| EIC       | eic@vsp.com         |
| HOD       | hod@vsp.com         |
| Committee | committee@vsp.com   |
| Admin     | admin@vsp.com       |

## Workflow Demo

1. Login as **EIC** → Maintenance → Put-up Proposal → Submit to HOD
2. Login as **HOD** → HOD Clearance → Clear proposal
3. Login as **Committee** → Committee Approval → Approve (generates exp ref no)
4. Login as **EIC** → Generate Work Order → View in List of Work Orders

## Project Structure

```
VSP1/
├── frontend/     # Next.js app
├── backend/      # Express API + MongoDB
└── package.json  # Root scripts
```

## Deploy

- **Backend:** Deploy to Render/Railway/Fly.io — set `MONGODB_URI`, `JWT_SECRET`, `FRONTEND_URL`
- **Frontend:** Deploy to Vercel — set `NEXT_PUBLIC_API_URL` to your deployed backend URL
- Run `npm run seed` once after first deploy to create demo users
