# SkillSetupIndia · Academia–Industry Collaboration Platform

Full-stack portal connecting **Students**, **Academicians**, **Industry**, and **Institutions** for skill mapping, internships, placements, and academic collaborations.

## Project Structure

- `server.js` — Express backend API + SQLite database (`skillsetu.db`)
- `data_engine.js` — AISHE institution & corporate company directory
- `generate_questions.js` — 1,000-question multi-domain assessment generator
- `public/` — Static frontend pages (`index.html`, `student.html`, `academician.html`, `industry.html`, `admin.html`, `assessment.html`, `internships.html`, `placements.html`, `profile.html`, `shared.js`, `supabase_config.js`, `data_engine.js`)

## Run Locally

```bash
npm install
npm start
```

Open `http://localhost:3000` in your browser.

## Deploy to Vercel

1. Push the contents of this folder to a GitHub repository (e.g., `skillsetupindia`).
2. Import that repository in Vercel (`https://vercel.com/new`) with Framework Preset set to **Express** (or **Other** with default settings) and root directory `./`.
3. Optionally set the `JWT_SECRET` environment variable in Vercel Project Settings.
4. Click **Deploy**.

> **Note on Vercel Serverless Storage:** On Vercel, SQLite (`skillsetu.db`) and uploaded files run in `/tmp`, which resets across serverless cold starts/redeployments. For permanent production data storage, connect an external database (e.g., Turso/Postgres/Supabase) or deploy on a persistent Node host (e.g., Render or Railway).
