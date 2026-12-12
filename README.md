# TCET Green Club Website

Official website for **TCET Green Club** (Thakur College of Engineering and Technology, Kandivali East, Mumbai).  
Tagline: **Grow · Protect · Sustain**

Built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, and **Recharts**, driven entirely by local JSON files in `/data/` so no backend is required.

---

## Folder Structure

```text
tcet-green-club/
├── data/
│   ├── campus-map.json      # Illustrated campus map hotspot pins & info cards
│   ├── challenges.json      # Weekly Green Challenges demo items & badges
│   ├── events.json          # Upcoming & past drives (with countdown dates)
│   ├── initiatives.json     # Flagship club initiatives & modal briefs
│   ├── projects.json        # Student engineering showcase entries
│   └── stats.json           # Impact metrics, annual goal & monthly chart data (PLACEHOLDERS)
├── public/
│   └── images/              # Club photography & circular emblem (swap photos here)
├── src/
│   ├── app/
│   │   ├── globals.css      # Exact CSS variable colour palette & paper grain texture
│   │   ├── layout.tsx       # Fraunces + DM Sans Google Fonts & metadata
│   │   └── page.tsx         # Main landing page assembling all sections
│   ├── components/          # Modular section & UI components
│   └── types/club.ts        # TypeScript interfaces for JSON data
├── package.json
├── tailwind.config.ts
└── README.md
```

---

## Setup & Running Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To verify a production build:

```bash
npm run build
npm run start
```

---

## How to Update Content Without Touching Code

### 1. Edit Events (`/data/events.json`)
Add or update an event object:
- Set `"status"` to `"upcoming"` (shows a live countdown and **Register** form) or `"past"`.
- Keep `"date"` in ISO 8601 format with IST offset (e.g. `"2027-01-16T08:30:00+05:30"`).
- Point `"image"` to any file inside `public/images/` (e.g. `"/images/beach-cleanup.png"`).

### 2. Replace Placeholder Stats (`/data/stats.json`)
> **Important:** All figures currently in `/data/stats.json` are clearly marked **PLACEHOLDER** sample numbers.
- Update `headlineMetrics[].value`, `annualGoal.current`, and `monthlyImpact` with verified club audit numbers.
- Once real numbers are entered, set `"isPlaceholder": false` to hide the placeholder notice banner.

### 3. Add Student Projects (`/data/projects.json`)
Append a new object with `id`, `title`, `category`, `status`, `team`, `semester`, `problem`, `solution`, and `results`.

### 4. Swap Club Photos (`/public/images/`)
Current photos included from the club photo pack:
- `public/images/tree-plantation.png`
- `public/images/beach-cleanup.png`
- `public/images/nirmalya-drive.png`
- `public/images/nature-cleanup.png`
- `public/images/tcet-green-club-logo.png`

To replace any image, drop a new image with the same filename into `public/images/`, or update the `"image"` path in `/data/events.json` and `/data/initiatives.json`.

### 5. Update Contact Email & WhatsApp Number
Edit `CLUB_WHATSAPP_NUMBER`, `CLUB_WHATSAPP_DISPLAY`, and `CLUB_CONTACT_EMAIL` inside `src/lib/whatsapp.ts` (currently `+91 9892357900` and `devanshekunde89@gmail.com`). Social URLs live in `src/components/Footer.tsx`.

### 6. Host-Only Excel Log (`host-data/tcet-green-club-records.xlsx`)
- Student volunteer sign-ups, event registrations, and Weekly Green Challenges completions/resets are appended server-side to `host-data/tcet-green-club-records.xlsx` across three sheets (`Weekly_Green_Challenges`, `Volunteer_Signups`, `Event_Registrations`).
- `host-data/` lives outside `public/` and is listed in `.gitignore`. `GET /api/records` always returns `403 Forbidden`, so website visitors cannot read or download the Excel file—only the host on the server machine can open it directly.
- *Hosting note:* Local/VPS Node.js hosting (`npm run start` / `npm run dev`) persists rows directly to disk; serverless platforms like Vercel use ephemeral filesystems and would need an external database or Google Sheet if deployed there.
