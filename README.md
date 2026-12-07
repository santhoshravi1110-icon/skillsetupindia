# SkillSetupIndia · Academia–Industry Collaboration Platform

> **Problem Statement**: Portal for Academia - Industry collaboration for Skill Mapping, Internships, and Placement.  
> **Architecture**: Single-file dynamic frontend (Firebase Hosting ready) + Serverless REST & Object Storage Backend (Cloudflare Worker & Cloudflare R2).

---

## 🌟 Overview & Features

### 1. Frontend (`index.html`)
- **Resolved Google Chrome Visibility**: Built with guaranteed CSS rendering without stuck opacity or fragile intersection observers, ensuring all wordings, animations, charts, and application portals render immediately in Google Chrome.
- **Dedicated Portals with Instant Tab Switcher**:
  1. 🧠 **Skill Assessment & Gap Analysis Portal**: Byju's & Vedantu style interactive timed quiz with live score calculation, explanations, celebration confetti, and an AI diagnostic report highlighting verified strengths and identified skill gaps.
  2. 💼 **Internship Portal**: Filtered and matched against the student's evaluated skill profile with direct apply modal and 5-stage tracking pipeline.
  3. 🎯 **Placement & Jobs Portal**: High-package job postings with CTC display, CGPA eligibility verification, and match scores.
  4. 📚 **Industry Learning & Courses**: Industry-recognized tracks specifically aligned to bridge identified skill gaps.
  5. 🔬 **Academic Collaboration Portal**: Faculty development programs (FDPs), industry internships for professors, research grants, and mentorship circles.
  6. 📊 **Institutional Analytics Dashboard**: Department-wise readiness heatmaps, student participation metrics, and placement rates.
  7. 🪪 **Digital Student Portfolio**: Verified tamper-evident digital identity with PDF certificate upload to Cloudflare R2 and shareable public link.
- **Post-Login Experience**: Automatic interactive modal welcoming the student and directing them to take their Skill Assessment.

---

### 2. Backend & Cloudflare R2 (`worker.js`, `server.js`, `wrangler.toml`)
- **Cloudflare R2 Bucket (`sih-project-files`)**: Stores resumes, academic transcripts, project reports, and PDF certificates with secure public URLs.
- **Cloudflare Worker REST API**:
  - `POST /api/auth/register` & `POST /api/auth/login`: User and recruiter onboarding.
  - `POST /api/upload`: Handles multipart document upload and stores directly in Cloudflare R2 bucket.
  - `GET /api/files/:key`: Streams stored PDF files directly from Cloudflare R2.
  - `GET /api/internships` & `POST /api/internships`: Internship listings and employer posting.
  - `GET /api/jobs` & `POST /api/jobs`: Placement opportunities and campus drives.
  - `GET /api/applications` & `POST /api/applications`: Application submission and stage tracking.
  - `POST /api/assessments/submit`: Evaluates questions, generates competency breakdowns, and maps recommended jobs.
  - `GET /api/analytics/institution`: Institutional dashboards and department readiness.

---

## 🚀 Deployment Instructions

### Part 1: Deploying the Frontend to Firebase Hosting

1. Install the Firebase CLI (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```
2. Login to Firebase:
   ```bash
   firebase login
   ```
3. Initialize and Deploy to Firebase Hosting:
   ```bash
   firebase deploy --only hosting
   ```
4. **Live Firebase Preview Link**:
   ```
   https://skillsetu-portal-prod.web.app
   ```
   *(Or your specific Firebase Hosting domain displayed in the terminal output)*

---

### Part 2: Deploying the Backend to Cloudflare Worker & Cloudflare R2

1. Login to Cloudflare via Wrangler:
   ```bash
   npx wrangler login
   ```
2. Create the Cloudflare R2 Bucket:
   ```bash
   npx wrangler r2 bucket create sih-project-files
   ```
3. Deploy the Worker with R2 Binding:
   ```bash
   npx wrangler deploy
   ```
4. **Cloudflare Worker Backend URL**:
   ```
   https://skillsetu-backend-api.<your-subdomain>.workers.dev
   ```
5. **Backend Endpoints for Documents and Auth**:
   - Upload Documents (PDF): `POST https://skillsetu-backend-api.<your-subdomain>.workers.dev/api/upload`
   - Retrieve PDF: `GET https://skillsetu-backend-api.<your-subdomain>.workers.dev/api/files/:key`
   - Register User: `POST https://skillsetu-backend-api.<your-subdomain>.workers.dev/api/auth/register`
   - Login User: `POST https://skillsetu-backend-api.<your-subdomain>.workers.dev/api/auth/login`

---

### Part 3: Running Locally (Turnkey Test)

1. Start the backend server:
   ```bash
   node server.js
   ```
2. Open your browser at:
   ```
   http://localhost:8787
   ```
