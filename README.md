# Delora — Smart Student Affairs Platform

Delora is a web platform that digitizes **Sanksos** (*Sanksi Sosial* / social sanction) and **Jamkar** (*Jam Karya* / work hours) management at **Institut Teknologi Del (IT Del)**. Developed by **Team Sahala** for **STACK 2026 by GDGoC ITB** (*Case 1: Smarter Campus and Learning*).

- **Live Demo (Prototype):** https://josenapitupulu.github.io/delora/
- **Repository:** https://github.com/JoseNapitupulu/delora

## Current Prototype Status (Semifinal Stage)

The current build is a **Next.js 16** static-exported frontend prototype (`output: 'export'` for GitHub Pages at `/delora/`) using **React 19**, **TypeScript**, and **Tailwind CSS 4**.
- **Implemented in Prototype:** Login screen (simulated role selection) + 16 role screens (6 Student, 4 Supervisor, 6 Kemahasiswaan), activity catalog, direct assignment, rule-based class-timetable conflict detection with alternative session switching, photo evidence submission (in-browser memory), two-step review workflow, and CSV recap export.
- **Simulated / Planned:** All records, accounts, and evidence photos are **synthetic demo data** stored in browser memory (resetting on page reload). Persistent backend integration with **Supabase** (PostgreSQL, Auth, Storage, and Row Level Security) is planned for the post-semifinal / Final Day build phase.

## Run Locally

**Prerequisite:** Node.js 22 or later.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build the static export (output in `out/`):
   ```bash
   npm run build
   ```
4. Type-check the codebase:
   ```bash
   npm run lint
   ```

## Demo Access

On the login screen, enter any non-empty credentials and select one of the three roles (**Student / Mahasiswa**, **Supervisor / Pembimbing**, or **Kemahasiswaan**) to explore each role's workflow with synthetic seed data.

## Third-Party Resources

- **Next.js 16**, **React 19**, **Tailwind CSS 4**, **motion** (MIT License)
- **TypeScript** (Apache-2.0 License)
- **lucide-react** (ISC License)
- **Supabase** (Planned backend; Supabase Terms of Service)

## Material AI Assistance Disclosure

In accordance with STACK 2026 competition rules:
- **Google AI Studio (Gemini model):** Used to generate initial UI component scaffolding and synthetic seed data for the frontend prototype. The team defined the workflow, roles, data model, and conflict-detection rules, then reviewed, tested, and integrated the code.
- **Claude (Anthropic):** Used to brainstorm the proposal structure, refine English phrasing, and review the technical design. All content was verified against the team's own survey, interview, and design work.
- **AI Image Generation:** Used only to generate sample evidence photos and the campus login background as synthetic demo assets, never as research evidence.
