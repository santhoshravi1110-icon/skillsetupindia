/*  server.js – SkillSetupIndia Local Express + SQLite Backend
    ─────────────────────────────────────────────────────
    Serves BOTH the frontend (static HTML/JS/CSS) and the API.
    Database: SQLite file → ./skillsetu.db (zero-install)
    Auth: bcrypt + JWT
    File uploads: ./uploads/ (Academician PDFs, Resumes, Certs, Avatars)
*/

import express from 'express';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import os from 'os';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import Database from 'better-sqlite3';
import { mkdirSync } from 'fs';
import { AISHE_DIRECTORY, COMPANY_DIRECTORY } from './public/data_engine.js';
import { generate1000Questions } from './generate_questions.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isVercel = Boolean(process.env.VERCEL);

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '50mb' }));

/* ────────────── SQLite Database & Schemas ────────────── */
const dataDir = process.env.DATA_DIR || (isVercel ? os.tmpdir() : __dirname);
mkdirSync(dataDir, { recursive: true });
const dbPath = path.join(dataDir, 'skillsetu.db');
const db = new Database(dbPath);
if (!isVercel) db.pragma('journal_mode = WAL');

db.exec(`
CREATE TABLE IF NOT EXISTS profiles (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL,
  name TEXT,
  mobile TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS student_profiles (
  id TEXT PRIMARY KEY,
  name TEXT, email TEXT, mobile TEXT,
  aishe_code TEXT, institution_name TEXT,
  department TEXT DEFAULT 'CSE',
  aadhaar_last4 TEXT,
  cgpa REAL DEFAULT 8.2,
  assessment_completed INTEGER DEFAULT 0,
  assessment_score INTEGER DEFAULT 0,
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS academician_profiles (
  id TEXT PRIMARY KEY,
  name TEXT, email TEXT, mobile TEXT,
  aishe_code TEXT, institution_name TEXT,
  aadhaar_last4 TEXT,
  id_card_pdf_url TEXT,
  verification_status TEXT DEFAULT 'pending',
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS industry_profiles (
  id TEXT PRIMARY KEY,
  company_name TEXT, cin_pan_tin TEXT,
  email TEXT, website TEXT,
  banner_url TEXT, avatar_url TEXT,
  bio TEXT, aspirations TEXT,
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS institution_profiles (
  id TEXT PRIMARY KEY,
  institution_name TEXT, aishe_code TEXT,
  email TEXT,
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS aadhaar_registry (
  aadhaar_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  role TEXT
);

CREATE TABLE IF NOT EXISTS institutions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  aishe_code TEXT NOT NULL UNIQUE,
  name TEXT, type TEXT, state TEXT, district TEXT,
  official_email TEXT, nodal_phone TEXT, website TEXT
);

CREATE TABLE IF NOT EXISTS companies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cin TEXT NOT NULL UNIQUE,
  pan TEXT, tin TEXT, company_name TEXT,
  website TEXT, contact_email TEXT, contact_phone TEXT,
  sector TEXT, registered_office TEXT,
  added_by TEXT
);

CREATE TABLE IF NOT EXISTS assessment_questions (
  id INTEGER PRIMARY KEY,
  domain TEXT NOT NULL,
  type TEXT NOT NULL,
  question TEXT NOT NULL,
  code_snippet TEXT,
  options TEXT NOT NULL,
  correct_idx INTEGER NOT NULL,
  difficulty TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS assessment_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL,
  user_name TEXT,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL DEFAULT 50,
  percentage REAL NOT NULL,
  domain_breakdown TEXT NOT NULL,
  submitted_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS job_postings (
  id TEXT PRIMARY KEY,
  industry_uid TEXT,
  company_name TEXT,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  domain TEXT,
  stipend_salary TEXT,
  location TEXT,
  eligibility TEXT,
  skills TEXT,
  description TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS applications (
  id TEXT PRIMARY KEY,
  job_id TEXT,
  job_title TEXT,
  industry_uid TEXT,
  student_uid TEXT,
  student_name TEXT,
  student_email TEXT,
  cgpa REAL,
  resume_url TEXT,
  match_score INTEGER DEFAULT 85,
  status TEXT DEFAULT 'Submitted',
  applied_at TEXT DEFAULT (datetime('now'))
);

-- Faculty-facing opportunities: industry posts immersion/mentorship; institutions post FDP/research.
CREATE TABLE IF NOT EXISTS collaboration_postings (
  id TEXT PRIMARY KEY,
  owner_uid TEXT NOT NULL,
  owner_role TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  title TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('immersion', 'mentorship', 'fdp', 'sponsored_research')),
  domain TEXT,
  compensation TEXT,
  location TEXT,
  eligibility TEXT,
  skills TEXT,
  description TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS collaboration_applications (
  id TEXT PRIMARY KEY,
  posting_id TEXT NOT NULL,
  owner_uid TEXT NOT NULL,
  applicant_uid TEXT NOT NULL,
  applicant_name TEXT NOT NULL,
  applicant_email TEXT NOT NULL,
  applicant_aishe_code TEXT,
  document_url TEXT,
  status TEXT DEFAULT 'Submitted',
  applied_at TEXT DEFAULT (datetime('now')),
  UNIQUE(posting_id, applicant_uid)
);

CREATE TABLE IF NOT EXISTS certificates (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  issuer TEXT,
  issue_date TEXT,
  doc_url TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS user_profiles_extended (
  user_id TEXT PRIMARY KEY,
  banner_url TEXT,
  avatar_url TEXT,
  bio TEXT,
  aspirations TEXT,
  updated_at TEXT DEFAULT (datetime('now'))
);
`);

// Dynamic column migrations if table already existed
const studentCols = db.prepare("PRAGMA table_info(student_profiles)").all().map(c => c.name);
if (!studentCols.includes('department')) db.exec("ALTER TABLE student_profiles ADD COLUMN department TEXT DEFAULT 'CSE'");
if (!studentCols.includes('cgpa')) db.exec("ALTER TABLE student_profiles ADD COLUMN cgpa REAL DEFAULT 8.2");
if (!studentCols.includes('assessment_completed')) db.exec("ALTER TABLE student_profiles ADD COLUMN assessment_completed INTEGER DEFAULT 0");
if (!studentCols.includes('assessment_score')) db.exec("ALTER TABLE student_profiles ADD COLUMN assessment_score INTEGER DEFAULT 0");

const indCols = db.prepare("PRAGMA table_info(industry_profiles)").all().map(c => c.name);
if (!indCols.includes('banner_url')) db.exec("ALTER TABLE industry_profiles ADD COLUMN banner_url TEXT");
if (!indCols.includes('avatar_url')) db.exec("ALTER TABLE industry_profiles ADD COLUMN avatar_url TEXT");
if (!indCols.includes('bio')) db.exec("ALTER TABLE industry_profiles ADD COLUMN bio TEXT");
if (!indCols.includes('aspirations')) db.exec("ALTER TABLE industry_profiles ADD COLUMN aspirations TEXT");

/* ────────────── Auto-Seed Initial Data ────────────── */
function seedInitialData() {
  const instCount = db.prepare('SELECT COUNT(*) as c FROM institutions').get().c;
  if (instCount === 0 && Array.isArray(AISHE_DIRECTORY) && AISHE_DIRECTORY.length > 0) {
    const insertInst = db.prepare(`
      INSERT INTO institutions (aishe_code, name, type, state, district, official_email, nodal_phone, website)
      VALUES (@aisheCode, @name, @type, @state, @district, @officialEmail, @nodalPhone, @website)
      ON CONFLICT(aishe_code) DO NOTHING
    `);
    const txn = db.transaction((rows) => {
      for (const r of rows) {
        insertInst.run({
          aisheCode: (r.aisheCode || '').toUpperCase(),
          name: r.name || '',
          type: r.type || '',
          state: r.state || '',
          district: r.district || '',
          officialEmail: r.officialEmail || '',
          nodalPhone: r.nodalPhone || '',
          website: r.website || ''
        });
      }
    });
    txn(AISHE_DIRECTORY);
    console.log(`✅ Auto-seeded ${AISHE_DIRECTORY.length} AISHE Institutions into SQLite database.`);
  }

  const compCount = db.prepare('SELECT COUNT(*) as c FROM companies').get().c;
  if (compCount === 0 && Array.isArray(COMPANY_DIRECTORY) && COMPANY_DIRECTORY.length > 0) {
    const insertComp = db.prepare(`
      INSERT INTO companies (cin, pan, tin, company_name, website, contact_email, contact_phone, sector, registered_office, added_by)
      VALUES (@cin, @pan, @tin, @companyName, @website, @contactEmail, @contactPhone, @sector, @registeredOffice, 'system')
      ON CONFLICT(cin) DO NOTHING
    `);
    const txn = db.transaction((rows) => {
      for (const r of rows) {
        insertComp.run({
          cin: (r.cin || '').toUpperCase(),
          pan: (r.pan || '').toUpperCase(),
          tin: (r.tin || '').toUpperCase(),
          companyName: r.companyName || '',
          website: r.website || '',
          contactEmail: r.contactEmail || '',
          contactPhone: r.contactPhone || '',
          sector: r.sector || '',
          registeredOffice: r.registeredOffice || ''
        });
      }
    });
    txn(COMPANY_DIRECTORY);
    console.log(`✅ Auto-seeded ${COMPANY_DIRECTORY.length} MCA / Corporate Companies into SQLite database.`);
  }

  // Auto-seed 1000 Assessment Questions
  const qCount = db.prepare('SELECT COUNT(*) as c FROM assessment_questions').get().c;
  if (qCount < 1000) {
    db.prepare('DELETE FROM assessment_questions').run();
    const questions = generate1000Questions();
    const insertQ = db.prepare(`
      INSERT INTO assessment_questions (id, domain, type, question, code_snippet, options, correct_idx, difficulty)
      VALUES (@id, @domain, @type, @question, @code_snippet, @options, @correct_idx, @difficulty)
    `);
    const txn = db.transaction((items) => {
      for (const item of items) insertQ.run(item);
    });
    txn(questions);
    console.log(`✅ Auto-seeded ${questions.length} Questions across 8 domains into assessment_questions table.`);
  }

  // Seed default demo postings if empty
  const postCount = db.prepare('SELECT COUNT(*) as c FROM job_postings').get().c;
  if (postCount === 0) {
    const defaultPostings = [
      { id: 'POST-INT-101', industry_uid: 'ind_demo', company_name: 'Tata Consultancy Services', title: 'Full Stack Cloud Developer Intern', type: 'internship', domain: 'Web', stipend_salary: '₹25,000 / mo', location: 'Bengaluru / Hybrid', eligibility: 'CGPA ≥ 7.0', skills: JSON.stringify(['Node.js', 'React', 'Cloud Native']), description: '6-month immersive internship building scalable microservices.' },
      { id: 'POST-INT-102', industry_uid: 'ind_demo', company_name: 'Infosys Innovation Labs', title: 'AI & Data Engineering Intern', type: 'internship', domain: 'AI', stipend_salary: '₹30,000 / mo', location: 'Hyderabad', eligibility: 'CGPA ≥ 7.5', skills: JSON.stringify(['Python', 'PyTorch', 'SQL']), description: 'Work on production Transformer models and feature pipelines.' },
      { id: 'POST-JOB-201', industry_uid: 'ind_demo', company_name: 'Tata Consultancy Services', title: 'Graduate Software Engineer (Digital)', type: 'job', domain: 'Web', stipend_salary: '9.0 LPA', location: 'Pan India', eligibility: 'CGPA ≥ 7.5', skills: JSON.stringify(['Java', 'Python', 'Cloud Native']), description: 'Full-time campus placement for graduating engineers.' },
      { id: 'POST-JOB-202', industry_uid: 'ind_demo', company_name: 'SecureBharat Labs', title: 'Cloud & Cyber Security Engineer', type: 'job', domain: 'Cyber', stipend_salary: '12.0 LPA', location: 'Hyderabad', eligibility: 'CGPA ≥ 7.5', skills: JSON.stringify(['Cyber Security', 'AWS', 'Linux']), description: 'Core infrastructure security and DevSecOps engineering.' }
    ];
    const insertP = db.prepare(`
      INSERT INTO job_postings (id, industry_uid, company_name, title, type, domain, stipend_salary, location, eligibility, skills, description)
      VALUES (@id, @industry_uid, @company_name, @title, @type, @domain, @stipend_salary, @location, @eligibility, @skills, @description)
    `);
    defaultPostings.forEach(p => insertP.run(p));
    console.log('✅ Auto-seeded initial job and internship postings.');
  }

  // Seed sample institution student records if needed
  const studCount = db.prepare('SELECT COUNT(*) as c FROM student_profiles').get().c;
  if (studCount < 3) {
    const sampleStudents = [
      { id: 'std_demo_1', name: 'Aarav Sharma', email: 'aarav.sharma@college.edu', mobile: '9876543210', aishe_code: 'U-0500', institution_name: 'Indian Institute of Technology Delhi', department: 'CSE', cgpa: 8.8, assessment_completed: 1, assessment_score: 44 },
      { id: 'std_demo_2', name: 'Priya Patel', email: 'priya.patel@college.edu', mobile: '9876543211', aishe_code: 'U-0500', institution_name: 'Indian Institute of Technology Delhi', department: 'IT', cgpa: 8.2, assessment_completed: 1, assessment_score: 39 },
      { id: 'std_demo_3', name: 'Rohan Verma', email: 'rohan.verma@college.edu', mobile: '9876543212', aishe_code: 'U-0500', institution_name: 'Indian Institute of Technology Delhi', department: 'ECE', cgpa: 7.6, assessment_completed: 0, assessment_score: 0 }
    ];
    const insertStud = db.prepare(`
      INSERT INTO student_profiles (id, name, email, mobile, aishe_code, institution_name, department, cgpa, assessment_completed, assessment_score)
      VALUES (@id, @name, @email, @mobile, @aishe_code, @institution_name, @department, @cgpa, @assessment_completed, @assessment_score)
      ON CONFLICT(id) DO NOTHING
    `);
    sampleStudents.forEach(s => insertStud.run(s));
  }
}
seedInitialData();

/* ────────────── JWT Auth ────────────── */
const JWT_SECRET = process.env.JWT_SECRET || 'skillsetu-local-dev-secret';
const signToken = (p) => jwt.sign(p, JWT_SECRET, { expiresIn: '7d' });
const verifyToken = (req, res, next) => {
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ error: 'Missing token' });
  try { req.user = jwt.verify(h.split(' ')[1], JWT_SECRET); next(); }
  catch { res.status(401).json({ error: 'Invalid token' }); }
};

/* ────────────── Auth Routes (All Portals) ────────────── */

// Register (Student, Academician, Industry, Institution Admin)
app.post('/api/auth/register', async (req, res) => {
  const { email, password, role = 'Student', metadata = {} } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'email & password required' });
  const cleanEmail = email.trim().toLowerCase();

  // Enforce 1 account per Aadhaar before creating any user record
  const rawAadhaar = String(metadata.aadhaar || '').replace(/\D/g, '');
  let aadhaarHash = null;
  let aadhaarLast4 = null;
  if ((role === 'Student' || role === 'Academician') && rawAadhaar) {
    if (rawAadhaar.length !== 12) {
      return res.status(400).json({ error: 'Aadhaar number must be exactly 12 digits' });
    }
    aadhaarHash = crypto.createHash('sha256').update(rawAadhaar).digest('hex');
    aadhaarLast4 = rawAadhaar.slice(-4);
    const existingAadhaar = db.prepare('SELECT user_id FROM aadhaar_registry WHERE aadhaar_hash = ?').get(aadhaarHash);
    if (existingAadhaar) {
      return res.status(409).json({ error: 'An account already exists with this Aadhaar. Only 1 account per Aadhaar allowed.' });
    }
  }

  // A student or academician may join only through an institution already in the local AISHE registry.
  if (role === 'Student' || role === 'Academician') {
    const aishe = String(metadata.aisheCode || '').trim().toUpperCase();
    const institution = aishe && db.prepare('SELECT aishe_code, name FROM institutions WHERE UPPER(aishe_code) = ?').get(aishe);
    if (!institution) return res.status(400).json({ error: 'This institution is not registered. Ask the institution administrator to register its AISHE code first.' });
    metadata.aisheCode = institution.aishe_code;
    metadata.institutionName = institution.name;
  }

  const hash = await bcrypt.hash(password, 10);
  const uid = 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
  try {
    const registerTxn = db.transaction(() => {
      db.prepare(`INSERT INTO profiles (id, email, password_hash, role, name, mobile)
                  VALUES (?, ?, ?, ?, ?, ?)`)
        .run(uid, cleanEmail, hash, role, metadata.name || '', metadata.mobile || '');

      if (role === 'Student') {
        db.prepare(`INSERT INTO student_profiles (id, name, email, mobile, aishe_code, institution_name, department, aadhaar_last4, cgpa, assessment_completed, assessment_score)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0)`)
          .run(uid, metadata.name || '', cleanEmail, metadata.mobile || '', metadata.aisheCode || null, metadata.institutionName || '', metadata.department || 'CSE', aadhaarLast4, metadata.cgpa ? parseFloat(metadata.cgpa) : 8.0);
      } else if (role === 'Industry') {
        db.prepare(`INSERT INTO industry_profiles (id, company_name, cin_pan_tin, email, website)
                    VALUES (?, ?, ?, ?, ?)`)
          .run(uid, metadata.companyName || metadata.name || '', metadata.cinPanTin || '', cleanEmail, metadata.website || '');
      } else if (role === 'Academician') {
        db.prepare(`INSERT INTO academician_profiles (id, name, email, mobile, aishe_code, institution_name, aadhaar_last4, id_card_pdf_url)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
          .run(uid, metadata.name || '', cleanEmail, metadata.mobile || '', metadata.aisheCode || null, metadata.institutionName || '', aadhaarLast4, metadata.idCardPdfUrl || null);
      } else if (role === 'Institution Admin') {
        const instAishe = String(metadata.aisheCode || '').trim().toUpperCase() || null;
        const instName = metadata.institutionName || metadata.name || '';
        db.prepare(`INSERT INTO institution_profiles (id, institution_name, aishe_code, email)
                    VALUES (?, ?, ?, ?)`)
          .run(uid, instName, instAishe, cleanEmail);
        if (instAishe) {
          db.prepare(`INSERT INTO institutions (aishe_code, name, official_email)
                      VALUES (?, ?, ?) ON CONFLICT(aishe_code) DO NOTHING`)
            .run(instAishe, instName, cleanEmail);
        }
      }

      if (aadhaarHash) {
        db.prepare('INSERT INTO aadhaar_registry (aadhaar_hash, user_id, role) VALUES (?, ?, ?)')
          .run(aadhaarHash, uid, role);
      }
    });

    registerTxn();

    const token = signToken({ id: uid, email: cleanEmail, role });
    res.json({ user: { id: uid, email: cleanEmail, user_metadata: metadata }, session: { access_token: token }, error: null });
  } catch (e) {
    if (e.message.includes('UNIQUE')) {
      res.status(409).json({ error: 'An account with this email already exists' });
    } else {
      res.status(500).json({ error: e.message });
    }
  }
});

// Login (Strict Role Sensitivity Enforced)
app.post('/api/auth/login', async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  const cleanEmail = email.trim().toLowerCase();
  const row = db.prepare('SELECT * FROM profiles WHERE LOWER(TRIM(email)) = ?').get(cleanEmail);
  if (!row) return res.status(401).json({ error: 'Invalid credentials. No registered account found with this email.' });
  
  // Enforce strict role matching if role is passed from the login form
  if (role && row.role.toLowerCase() !== role.toLowerCase()) {
    return res.status(403).json({
      error: `Access Denied: This account is registered as a "${row.role}". You cannot sign in under the "${role}" portal.`
    });
  }

  const match = await bcrypt.compare(password, row.password_hash);
  if (!match) return res.status(401).json({ error: 'Invalid credentials. Incorrect password.' });
  
  // Fetch role-specific details
  let roleData = {};
  if (row.role === 'Student') {
    roleData = db.prepare('SELECT * FROM student_profiles WHERE id = ?').get(row.id) || {};
  } else if (row.role === 'Industry') {
    roleData = db.prepare('SELECT * FROM industry_profiles WHERE id = ?').get(row.id) || {};
  } else if (row.role === 'Academician') {
    roleData = db.prepare('SELECT * FROM academician_profiles WHERE id = ?').get(row.id) || {};
  } else if (row.role === 'Institution Admin') {
    roleData = db.prepare('SELECT * FROM institution_profiles WHERE id = ?').get(row.id) || {};
  }
  const extData = db.prepare('SELECT avatar_url FROM user_profiles_extended WHERE user_id = ?').get(row.id) || {};

  const token = signToken({ id: row.id, email: row.email, role: row.role });
  res.json({
    user: {
      id: row.id,
      email: row.email,
      user_metadata: {
        name: row.name,
        role: row.role,
        mobile: row.mobile,
        aisheCode: roleData.aishe_code || '',
        institutionName: roleData.institution_name || '',
        companyName: roleData.company_name || '',
        idCardPdfUrl: roleData.id_card_pdf_url || '',
        verificationStatus: roleData.verification_status || '',
        avatarUrl: extData.avatar_url || '',
        assessmentCompleted: roleData.assessment_completed === 1
      }
    },
    session: { access_token: token },
    error: null
  });
});

// Logout
app.post('/api/auth/logout', (req, res) => res.json({ ok: true }));

// Get current session
app.get('/api/auth/session', verifyToken, (req, res) => {
  const row = db.prepare('SELECT id, email, role, name, mobile FROM profiles WHERE id = ?').get(req.user.id);
  if (!row) return res.json({ user: null });
  let roleData = {};
  if (row.role === 'Student') roleData = db.prepare('SELECT * FROM student_profiles WHERE id = ?').get(row.id) || {};
  else if (row.role === 'Industry') roleData = db.prepare('SELECT * FROM industry_profiles WHERE id = ?').get(row.id) || {};
  else if (row.role === 'Academician') roleData = db.prepare('SELECT * FROM academician_profiles WHERE id = ?').get(row.id) || {};
  else if (row.role === 'Institution Admin') roleData = db.prepare('SELECT * FROM institution_profiles WHERE id = ?').get(row.id) || {};
  res.json({
    user: {
      id: row.id,
      email: row.email,
      user_metadata: {
        name: row.name,
        role: row.role,
        mobile: row.mobile,
        aisheCode: roleData.aishe_code || '',
        institutionName: roleData.institution_name || '',
        companyName: roleData.company_name || '',
        assessmentCompleted: roleData.assessment_completed === 1
      }
    }
  });
});

/* ────────────── Profile & Aadhaar Verification APIs ────────────── */

// Save or update role-specific user profile (used by supabase_config.js sbSaveUserWithRole)
app.post('/api/profiles/save', (req, res) => {
  const b = req.body || {};
  const uid = b.uid || b.id;
  const role = b.role;
  if (!uid || !role) return res.status(400).json({ error: 'uid and role are required' });

  const aadhaarDigits = String(b.aadhaar || '').replace(/\D/g, '');
  const aadhaarLast4 = b.aadhaarLast4 || (aadhaarDigits.length >= 4 ? aadhaarDigits.slice(-4) : null);

  try {
    if (b.name || b.mobile) {
      db.prepare(`UPDATE profiles SET name = COALESCE(?, name), mobile = COALESCE(?, mobile), updated_at = datetime('now') WHERE id = ?`)
        .run(b.name || null, b.mobile || null, uid);
    }

    if (role === 'Student') {
      db.prepare(`
        INSERT INTO student_profiles (id, name, email, mobile, aishe_code, institution_name, department, aadhaar_last4, cgpa, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
        ON CONFLICT(id) DO UPDATE SET
          name = COALESCE(NULLIF(excluded.name, ''), student_profiles.name),
          email = COALESCE(NULLIF(excluded.email, ''), student_profiles.email),
          mobile = COALESCE(NULLIF(excluded.mobile, ''), student_profiles.mobile),
          aishe_code = COALESCE(NULLIF(excluded.aishe_code, ''), student_profiles.aishe_code),
          institution_name = COALESCE(NULLIF(excluded.institution_name, ''), student_profiles.institution_name),
          department = COALESCE(NULLIF(excluded.department, ''), student_profiles.department),
          aadhaar_last4 = COALESCE(excluded.aadhaar_last4, student_profiles.aadhaar_last4),
          updated_at = datetime('now')
      `).run(uid, b.name || '', b.email || '', b.mobile || '', b.aisheCode || null, b.institutionName || '', b.department || 'CSE', aadhaarLast4, b.cgpa ? parseFloat(b.cgpa) : 8.0);
    } else if (role === 'Academician') {
      db.prepare(`
        INSERT INTO academician_profiles (id, name, email, mobile, aishe_code, institution_name, aadhaar_last4, id_card_pdf_url, verification_status, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
        ON CONFLICT(id) DO UPDATE SET
          name = COALESCE(NULLIF(excluded.name, ''), academician_profiles.name),
          email = COALESCE(NULLIF(excluded.email, ''), academician_profiles.email),
          mobile = COALESCE(NULLIF(excluded.mobile, ''), academician_profiles.mobile),
          aishe_code = COALESCE(NULLIF(excluded.aishe_code, ''), academician_profiles.aishe_code),
          institution_name = COALESCE(NULLIF(excluded.institution_name, ''), academician_profiles.institution_name),
          aadhaar_last4 = COALESCE(excluded.aadhaar_last4, academician_profiles.aadhaar_last4),
          id_card_pdf_url = COALESCE(NULLIF(excluded.id_card_pdf_url, ''), academician_profiles.id_card_pdf_url),
          verification_status = COALESCE(NULLIF(excluded.verification_status, ''), academician_profiles.verification_status),
          updated_at = datetime('now')
      `).run(uid, b.name || '', b.email || '', b.mobile || '', b.aisheCode || null, b.institutionName || '', aadhaarLast4, b.idCardPdfUrl || null, b.verificationStatus || 'pending');
    } else if (role === 'Industry') {
      db.prepare(`
        INSERT INTO industry_profiles (id, company_name, cin_pan_tin, email, website, updated_at)
        VALUES (?, ?, ?, ?, ?, datetime('now'))
        ON CONFLICT(id) DO UPDATE SET
          company_name = COALESCE(NULLIF(excluded.company_name, ''), industry_profiles.company_name),
          cin_pan_tin = COALESCE(NULLIF(excluded.cin_pan_tin, ''), industry_profiles.cin_pan_tin),
          email = COALESCE(NULLIF(excluded.email, ''), industry_profiles.email),
          website = COALESCE(NULLIF(excluded.website, ''), industry_profiles.website),
          updated_at = datetime('now')
      `).run(uid, b.companyName || b.name || '', b.cinPanTin || '', b.email || '', b.website || '');
    } else if (role === 'Institution Admin') {
      db.prepare(`
        INSERT INTO institution_profiles (id, institution_name, aishe_code, email, updated_at)
        VALUES (?, ?, ?, ?, datetime('now'))
        ON CONFLICT(id) DO UPDATE SET
          institution_name = COALESCE(NULLIF(excluded.institution_name, ''), institution_profiles.institution_name),
          aishe_code = COALESCE(NULLIF(excluded.aishe_code, ''), institution_profiles.aishe_code),
          email = COALESCE(NULLIF(excluded.email, ''), institution_profiles.email),
          updated_at = datetime('now')
      `).run(uid, b.institutionName || b.name || '', b.aisheCode || null, b.email || '');
    }

    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get user profile by UID (and optional role)
app.get('/api/profiles/:uid', (req, res) => {
  const uid = req.params.uid;
  const base = db.prepare('SELECT id, email, role, name, mobile, created_at, updated_at FROM profiles WHERE id = ?').get(uid);
  const role = req.query.role || base?.role;
  let roleData = {};
  if (role === 'Student') roleData = db.prepare('SELECT * FROM student_profiles WHERE id = ?').get(uid) || {};
  else if (role === 'Academician') roleData = db.prepare('SELECT * FROM academician_profiles WHERE id = ?').get(uid) || {};
  else if (role === 'Industry') roleData = db.prepare('SELECT * FROM industry_profiles WHERE id = ?').get(uid) || {};
  else if (role === 'Institution Admin') roleData = db.prepare('SELECT * FROM institution_profiles WHERE id = ?').get(uid) || {};

  if (!base && !roleData.id) return res.status(404).json(null);
  res.json({ ...(base || {}), ...roleData });
});

// Check & optionally register Aadhaar hash (1 account per Aadhaar)
app.post('/api/aadhaar/check', (req, res) => {
  const { aadhaarNumber, uid, role, dryRun } = req.body || {};
  const digits = String(aadhaarNumber || '').replace(/\D/g, '');
  if (digits.length !== 12) return res.status(400).json({ error: 'Aadhaar number must be 12 digits', duplicate: false });

  const hash = crypto.createHash('sha256').update(digits).digest('hex');
  const existing = db.prepare('SELECT user_id, role FROM aadhaar_registry WHERE aadhaar_hash = ?').get(hash);
  if (existing && existing.user_id !== uid) {
    return res.json({ duplicate: true, existingRole: existing.role });
  }

  if (!dryRun && uid && !existing) {
    db.prepare('INSERT INTO aadhaar_registry (aadhaar_hash, user_id, role) VALUES (?, ?, ?) ON CONFLICT(aadhaar_hash) DO NOTHING')
      .run(hash, uid, role || null);
    const last4 = digits.slice(-4);
    if (role === 'Academician') {
      db.prepare('UPDATE academician_profiles SET aadhaar_last4 = ? WHERE id = ?').run(last4, uid);
    } else if (role === 'Student') {
      db.prepare('UPDATE student_profiles SET aadhaar_last4 = ? WHERE id = ?').run(last4, uid);
    }
  }

  res.json({ duplicate: false });
});

/* ────────────── Assessment Engine (1000 Question Bank & 50-Randomized Selector) ────────────── */

// Get 50 randomized questions equally distributed across 8 domains (including Aptitude)
app.get('/api/assessment/random-50', (req, res) => {
  try {
    const domains = [
      'Quantitative & Logical Aptitude',
      'DSA & Algorithms',
      'Web Development & Cloud',
      'AI & Machine Learning',
      'Cyber Security & Networks',
      'Database & SQL Systems',
      'C++ & Systems Programming',
      'Java & Enterprise Architecture'
    ];

    let selectedQuestions = [];
    const counts = [7, 6, 6, 6, 6, 6, 7, 6]; // Sum = 50

    domains.forEach((dom, idx) => {
      const needed = counts[idx];
      const rows = db.prepare(`
        SELECT id, domain, type, question, code_snippet, options, difficulty 
        FROM assessment_questions 
        WHERE domain = ? 
        ORDER BY RANDOM() 
        LIMIT ?
      `).all(dom, needed);
      
      rows.forEach(r => {
        try { r.options = JSON.parse(r.options); } catch (e) {}
      });
      selectedQuestions = selectedQuestions.concat(rows);
    });

    // Shuffle questions randomly
    selectedQuestions.sort(() => Math.random() - 0.5);

    res.json({
      success: true,
      total: selectedQuestions.length,
      questions: selectedQuestions
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Check if student has already completed assessment
app.get('/api/assessment/status/:uid', (req, res) => {
  const attempt = db.prepare('SELECT * FROM assessment_attempts WHERE user_id = ?').get(req.params.uid);
  const student = db.prepare('SELECT assessment_completed, assessment_score FROM student_profiles WHERE id = ?').get(req.params.uid);
  
  if (attempt) {
    let breakdown = {};
    try { breakdown = JSON.parse(attempt.domain_breakdown); } catch (e) {}
    return res.json({
      completed: true,
      score: attempt.score,
      total: attempt.total,
      percentage: attempt.percentage,
      domain_breakdown: breakdown,
      submitted_at: attempt.submitted_at
    });
  }
  
  if (student && student.assessment_completed === 1) {
    return res.json({
      completed: true,
      score: student.assessment_score,
      total: 50,
      percentage: (student.assessment_score / 50) * 100,
      domain_breakdown: {}
    });
  }

  res.json({ completed: false });
});

// Submit Assessment (Evaluated out of 50 + Domain Skill Gap Calculation + Single Attempt)
app.post('/api/assessment/submit', (req, res) => {
  const { userId, userName, answers, autoSubmit } = req.body;
  if (!userId || !answers || typeof answers !== 'object') {
    return res.status(400).json({ error: 'userId and answers required' });
  }

  // Verify single attempt rule
  const existing = db.prepare('SELECT id FROM assessment_attempts WHERE user_id = ?').get(userId);
  if (existing) {
    return res.status(400).json({ error: 'Assessment has already been submitted. Retakes are not permitted.' });
  }

  try {
    const qIds = Object.keys(answers).map(Number).filter(Number.isFinite);
    if (qIds.length === 0 && !autoSubmit) {
      return res.status(400).json({ error: 'No answers provided' });
    }

    const qRows = qIds.length > 0
      ? db.prepare(`SELECT id, domain, correct_idx FROM assessment_questions WHERE id IN (${qIds.map(() => '?').join(',')})`).all(...qIds)
      : [];

    const correctMap = {};
    const domainScores = {};
    const domainTotals = {};

    qRows.forEach(q => {
      correctMap[q.id] = { correct: q.correct_idx, domain: q.domain };
      if (!domainScores[q.domain]) { domainScores[q.domain] = 0; domainTotals[q.domain] = 0; }
      domainTotals[q.domain]++;
    });

    let totalScore = 0;
    for (const [qid, ansIdx] of Object.entries(answers)) {
      const qInfo = correctMap[Number(qid)];
      if (qInfo && Number(ansIdx) === qInfo.correct) {
        totalScore++;
        domainScores[qInfo.domain]++;
      }
    }

    const domainBreakdown = {};
    for (const d of Object.keys(domainTotals)) {
      const correct = domainScores[d] || 0;
      const total = domainTotals[d] || 1;
      const scorePct = Math.round((correct / total) * 100);
      domainBreakdown[d] = {
        correct,
        total,
        scorePct,
        skillGap: Math.max(0, 100 - scorePct)
      };
    }

    const attemptId = 'att_' + Date.now();
    const pct = Number(((totalScore / 50) * 100).toFixed(1));

    db.prepare(`
      INSERT INTO assessment_attempts (id, user_id, user_name, score, total, percentage, domain_breakdown)
      VALUES (?, ?, ?, ?, 50, ?, ?)
    `).run(attemptId, userId, userName || 'Student', totalScore, pct, JSON.stringify(domainBreakdown));

    // Update student profile record
    db.prepare(`
      UPDATE student_profiles 
      SET assessment_completed = 1, assessment_score = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(totalScore, userId);

    res.json({
      success: true,
      score: totalScore,
      total: 50,
      percentage: pct,
      domain_breakdown: domainBreakdown
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

/* ────────────── Postings (Jobs & Internships) & Candidate Applications ────────────── */

// Get all postings (filtered optionally by type, domain, industryUid, or search query)
app.get('/api/postings', (req, res) => {
  const { type, domain, q, industryUid } = req.query;
  let sql = 'SELECT * FROM job_postings WHERE 1=1';
  const params = [];

  if (type) { sql += ' AND type = ?'; params.push(type); }
  if (industryUid && industryUid !== 'all') { sql += ' AND industry_uid = ?'; params.push(industryUid); }
  if (domain && domain !== 'all') { sql += ' AND domain LIKE ?'; params.push(`%${domain}%`); }
  if (q) { sql += ' AND (title LIKE ? OR company_name LIKE ? OR description LIKE ?)'; params.push(`%${q}%`, `%${q}%`, `%${q}%`); }

  sql += ' ORDER BY created_at DESC';
  const rows = db.prepare(sql).all(...params);
  rows.forEach(r => {
    try { r.skills = JSON.parse(r.skills); } catch (e) { r.skills = []; }
  });
  res.json(rows);
});

// Industry creates job / internship posting
app.post('/api/postings/create', (req, res) => {
  const { industryUid, companyName, title, type, domain, stipendSalary, location, eligibility, skills, description } = req.body;
  if (!title || !type) return res.status(400).json({ error: 'Title and type required' });

  const id = 'POST-' + (type === 'internship' ? 'INT-' : 'JOB-') + crypto.randomUUID().slice(0, 8).toUpperCase();
  const skillsJson = JSON.stringify(Array.isArray(skills) ? skills : (skills ? skills.split(',').map(s=>s.trim()).filter(Boolean) : []));

  db.prepare(`
    INSERT INTO job_postings (id, industry_uid, company_name, title, type, domain, stipend_salary, location, eligibility, skills, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, industryUid || 'system', companyName || 'Verified Corporate Partner', title, type, domain || 'General', stipendSalary || 'Negotiable', location || 'Pan India', eligibility || 'CGPA ≥ 7.0', skillsJson, description || '');

  res.json({ success: true, id });
});

// Submit Application (Student applies to Internship/Job with uploaded document)
app.post('/api/applications/apply', (req, res) => {
  const { jobId, jobTitle, studentUid, studentName, studentEmail, cgpa, resumeUrl } = req.body;
  if (!jobId || !studentUid || !studentEmail) return res.status(400).json({ error: 'Missing application details' });

  const posting = db.prepare('SELECT id, title, industry_uid FROM job_postings WHERE id = ?').get(jobId);
  if (!posting) return res.status(404).json({ error: 'Posting not found' });

  const student = db.prepare('SELECT id FROM student_profiles WHERE id = ?').get(studentUid);
  if (!student) return res.status(403).json({ error: 'Only a registered student account can submit this application' });

  // Compute real assessment match score
  let matchScore = 85;
  const attempt = db.prepare('SELECT score FROM assessment_attempts WHERE user_id = ?').get(studentUid);
  if (attempt) {
    matchScore = Math.min(99, Math.max(65, Math.round((attempt.score / 50) * 100)));
  }

  const duplicate = db.prepare('SELECT id FROM applications WHERE job_id = ? AND student_uid = ?').get(jobId, studentUid);
  if (duplicate) return res.status(409).json({ error: 'You have already applied to this opportunity', applicationId: duplicate.id });
  const id = 'APP-' + crypto.randomUUID();
  db.prepare(`
    INSERT INTO applications (id, job_id, job_title, industry_uid, student_uid, student_name, student_email, cgpa, resume_url, match_score, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Submitted')
  `).run(id, jobId, posting.title || jobTitle || 'Position', posting.industry_uid, studentUid, studentName || 'Applicant', studentEmail, parseFloat(cgpa) || 8.0, resumeUrl || null, matchScore);

  res.json({ success: true, applicationId: id, matchScore });
});

// Get applications for a specific Industry's Candidate Pipeline
app.get('/api/applications/industry/:uid', (req, res) => {
  const indUid = req.params.uid;
  let rows;
  if (indUid === 'all' || indUid === 'ind_demo') {
    rows = db.prepare('SELECT * FROM applications ORDER BY applied_at DESC').all();
  } else {
    // Keep every recruiter's pipeline isolated to its own postings.
    rows = db.prepare('SELECT * FROM applications WHERE industry_uid = ? ORDER BY applied_at DESC').all(indUid);
  }
  res.json(rows);
});

// Get applications submitted by a Student
app.get('/api/applications/student/:uid', (req, res) => {
  const rows = db.prepare('SELECT * FROM applications WHERE student_uid = ? ORDER BY applied_at DESC').all(req.params.uid);
  res.json(rows);
});

// Update Application Status (Industry selects / shortlists / rejects candidate)
const ALLOWED_APP_STATUSES = new Set(['Submitted', 'Under Review', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected']);
app.post('/api/applications/update-status', (req, res) => {
  const { applicationId, status } = req.body || {};
  if (!applicationId || !ALLOWED_APP_STATUSES.has(status)) {
    return res.status(400).json({ error: 'Valid applicationId and status are required' });
  }
  const info = db.prepare('UPDATE applications SET status = ? WHERE id = ?').run(status, applicationId);
  if (info.changes === 0) return res.status(404).json({ error: 'Application not found' });
  res.json({ success: true });
});

/* Faculty collaboration opportunities and applications */
const COLLAB_TYPES = new Set(['immersion', 'mentorship', 'fdp', 'sponsored_research']);
app.get('/api/collaborations', (req, res) => {
  const { ownerUid, type } = req.query;
  let sql = 'SELECT * FROM collaboration_postings WHERE 1=1';
  const params = [];
  if (ownerUid) { sql += ' AND owner_uid = ?'; params.push(ownerUid); }
  if (type) { sql += ' AND type = ?'; params.push(type); }
  sql += ' ORDER BY created_at DESC';
  const rows = db.prepare(sql).all(...params);
  rows.forEach(row => { try { row.skills = JSON.parse(row.skills || '[]'); } catch { row.skills = []; } });
  res.json(rows);
});

app.post('/api/collaborations/create', (req, res) => {
  const { ownerUid, ownerRole, ownerName, title, type, domain, compensation, location, eligibility, skills, description } = req.body;
  if (!ownerUid || !ownerRole || !title || !COLLAB_TYPES.has(type)) return res.status(400).json({ error: 'Valid owner, title, and collaboration type are required' });
  const permitted = (ownerRole === 'Industry' && ['immersion', 'mentorship'].includes(type)) || (ownerRole === 'Institution Admin' && ['fdp', 'sponsored_research'].includes(type));
  if (!permitted) return res.status(403).json({ error: 'This portal cannot post the selected collaboration type' });
  const id = 'COL-' + crypto.randomUUID();
  db.prepare(`INSERT INTO collaboration_postings (id, owner_uid, owner_role, owner_name, title, type, domain, compensation, location, eligibility, skills, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, ownerUid, ownerRole, ownerName || 'Verified Partner', title, type, domain || 'General', compensation || 'As per programme', location || 'Hybrid', eligibility || 'Eligible faculty members', JSON.stringify(Array.isArray(skills) ? skills : String(skills || '').split(',').map(x => x.trim()).filter(Boolean)), description || '');
  res.json({ success: true, id });
});

app.post('/api/collaborations/apply', (req, res) => {
  const { postingId, applicantUid, applicantName, applicantEmail, documentUrl } = req.body;
  if (!postingId || !applicantUid || !applicantEmail) return res.status(400).json({ error: 'Application details are required' });
  const posting = db.prepare('SELECT * FROM collaboration_postings WHERE id = ?').get(postingId);
  if (!posting) return res.status(404).json({ error: 'Collaboration opportunity not found' });
  const academician = db.prepare('SELECT aishe_code FROM academician_profiles WHERE id = ?').get(applicantUid);
  if (!academician) return res.status(403).json({ error: 'Only a registered academician can apply' });
  const id = 'CAPP-' + crypto.randomUUID();
  try {
    db.prepare(`INSERT INTO collaboration_applications (id, posting_id, owner_uid, applicant_uid, applicant_name, applicant_email, applicant_aishe_code, document_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(id, postingId, posting.owner_uid, applicantUid, applicantName || 'Academician', applicantEmail, academician.aishe_code || null, documentUrl || null);
  } catch (error) {
    if (String(error.message).includes('UNIQUE')) return res.status(409).json({ error: 'You have already applied to this opportunity' });
    throw error;
  }
  res.json({ success: true, applicationId: id });
});

app.get('/api/collaborations/owner/:uid/applications', (req, res) => {
  const rows = db.prepare(`SELECT a.*, p.title, p.type FROM collaboration_applications a JOIN collaboration_postings p ON p.id = a.posting_id WHERE a.owner_uid = ? ORDER BY a.applied_at DESC`).all(req.params.uid);
  res.json(rows);
});

app.get('/api/collaborations/applicant/:uid', (req, res) => {
  const rows = db.prepare(`SELECT a.*, p.title, p.type, p.owner_name FROM collaboration_applications a JOIN collaboration_postings p ON p.id = a.posting_id WHERE a.applicant_uid = ? ORDER BY a.applied_at DESC`).all(req.params.uid);
  res.json(rows);
});

app.post('/api/collaborations/update-status', (req, res) => {
  const { applicationId, status } = req.body || {};
  if (!applicationId || !['Submitted', 'Shortlisted', 'Approved', 'Rejected'].includes(status)) {
    return res.status(400).json({ error: 'Valid applicationId and status are required' });
  }
  const info = db.prepare('UPDATE collaboration_applications SET status = ? WHERE id = ?').run(status, applicationId);
  if (info.changes === 0) return res.status(404).json({ error: 'Collaboration application not found' });
  res.json({ success: true });
});

/* ────────────── Custom Profile & Certificates ────────────── */

// Get extended profile (custom banner, avatar, bio, aspirations, certificates)
app.get('/api/profile/custom/:uid', (req, res) => {
  const uid = req.params.uid;
  const ext = db.prepare('SELECT * FROM user_profiles_extended WHERE user_id = ?').get(uid) || {};
  const certs = db.prepare('SELECT * FROM certificates WHERE user_id = ? ORDER BY created_at DESC').all(uid);
  res.json({ ...ext, certificates: certs });
});

// Save custom profile bio, aspirations, banner, avatar
app.post('/api/profile/custom/save', (req, res) => {
  const { userId, bannerUrl, avatarUrl, bio, aspirations, name, mobile } = req.body;
  if (!userId) return res.status(400).json({ error: 'userId required' });

  db.prepare(`
    INSERT INTO user_profiles_extended (user_id, banner_url, avatar_url, bio, aspirations, updated_at)
    VALUES (?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(user_id) DO UPDATE SET
      banner_url = COALESCE(excluded.banner_url, user_profiles_extended.banner_url),
      avatar_url = COALESCE(excluded.avatar_url, user_profiles_extended.avatar_url),
      bio = excluded.bio,
      aspirations = excluded.aspirations,
      updated_at = excluded.updated_at
  `).run(userId, bannerUrl || null, avatarUrl || null, bio || '', aspirations || '');

  if (name || mobile) {
    db.prepare('UPDATE profiles SET name = COALESCE(?, name), mobile = COALESCE(?, mobile) WHERE id = ?').run(name || null, mobile || null, userId);
  }

  res.json({ success: true });
});

// Add certificate
app.post('/api/certificates/add', (req, res) => {
  const { userId, title, issuer, issueDate, docUrl } = req.body;
  if (!userId || !title) return res.status(400).json({ error: 'Title required' });

  const id = 'cert_' + Date.now();
  db.prepare(`
    INSERT INTO certificates (id, user_id, title, issuer, issue_date, doc_url)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, userId, title, issuer || 'Certified Authority', issueDate || new Date().toISOString().slice(0, 10), docUrl || null);

  res.json({ success: true, id });
});

// Delete certificate
app.delete('/api/certificates/:id', (req, res) => {
  db.prepare('DELETE FROM certificates WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

/* ────────────── Institutional Portal Analytics & Student Database ────────────── */

app.get('/api/institution/analytics/:aishe', (req, res) => {
  const aishe = req.params.aishe.toUpperCase();
  
  // Get only students enrolled in this institution (strict RBAC isolation)
  const students = db.prepare('SELECT id, name, email, mobile, aishe_code, institution_name, department, cgpa, assessment_completed, assessment_score, updated_at FROM student_profiles WHERE UPPER(aishe_code) = ? ORDER BY updated_at DESC').all(aishe);

  // Calculate department stats
  const deptStats = {};
  let completedTotal = 0;
  students.forEach(s => {
    const dept = s.department || 'CSE';
    if (!deptStats[dept]) deptStats[dept] = { total: 0, completedAssessment: 0, avgScore: 0, totalScore: 0 };
    deptStats[dept].total++;
    if (s.assessment_completed === 1) {
      completedTotal++;
      deptStats[dept].completedAssessment++;
      deptStats[dept].totalScore += (s.assessment_score || 0);
    }
  });

  for (const d of Object.keys(deptStats)) {
    const item = deptStats[d];
    item.avgScore = item.completedAssessment > 0 ? (item.totalScore / item.completedAssessment).toFixed(1) : 0;
    item.placementRatePct = Math.round((item.completedAssessment / (item.total || 1)) * 100);
  }

  // Get application count for students in this institution
  const appCount = db.prepare('SELECT COUNT(*) as c FROM applications a JOIN student_profiles s ON s.id = a.student_uid WHERE UPPER(s.aishe_code) = ?').get(aishe).c;
  const readinessRatePct = students.length > 0 ? Number(((completedTotal / students.length) * 100).toFixed(1)) : 0;

  res.json({
    institutionAishe: aishe,
    totalStudents: students.length,
    readinessRatePct,
    applicationsCount: appCount,
    departmentBreakdown: deptStats,
    students
  });
});

/* ────────────── File Upload (Academician IDs, Resumes, Certs, Avatars) ────────────── */
const uploadDir = path.join(dataDir, 'uploads');
mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}_${file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`)
});
const upload = multer({ storage, limits: { fileSize: 15 * 1024 * 1024 } });

app.post('/api/uploads', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const url = `/uploads/${req.file.filename}`;
  res.json({ url, path: req.file.filename, filename: req.file.filename });
});
app.use('/uploads', express.static(uploadDir));

/* ────────────── AISHE & Company Directories ────────────── */
app.get('/api/institutions', (req, res) => {
  const rows = db.prepare('SELECT * FROM institutions ORDER BY aishe_code').all();
  res.json(rows);
});

app.get('/api/institutions/search', (req, res) => {
  const q = (req.query.q || '').trim().toUpperCase();
  if (q.length < 2) return res.json([]);
  const pattern = `%${q}%`;
  const rows = db.prepare(`
    SELECT * FROM institutions 
    WHERE UPPER(aishe_code) LIKE ? OR UPPER(name) LIKE ? OR UPPER(state) LIKE ? OR UPPER(district) LIKE ?
    LIMIT 20
  `).all(pattern, pattern, pattern, pattern);
  res.json(rows);
});

app.get('/api/institutions/:code', (req, res) => {
  const code = (req.params.code || '').trim().toUpperCase();
  if (!code) return res.json(null);
  const row = db.prepare('SELECT * FROM institutions WHERE UPPER(aishe_code) = ?').get(code);
  res.json(row || null);
});

app.get('/api/companies', (req, res) => {
  const rows = db.prepare('SELECT * FROM companies ORDER BY cin').all();
  res.json(rows);
});

app.get('/api/companies/lookup', (req, res) => {
  const q = (req.query.q || '').trim().toUpperCase().replace(/[\s-]/g, '');
  if (!q) return res.json(null);
  const row = db.prepare(`
    SELECT * FROM companies 
    WHERE UPPER(REPLACE(cin, ' ', '')) = ? 
       OR UPPER(REPLACE(pan, ' ', '')) = ? 
       OR UPPER(REPLACE(tin, ' ', '')) = ?
       OR UPPER(company_name) LIKE ?
  `).get(q, q, q, `%${q}%`);
  res.json(row || null);
});

/* ────────────── Database Explorer API (Web GUI) ────────────── */
const ALLOWED_TABLES = [
  'profiles', 'student_profiles', 'academician_profiles', 
  'industry_profiles', 'institution_profiles', 'aadhaar_registry', 
  'institutions', 'companies', 'assessment_questions',
  'assessment_attempts', 'job_postings', 'applications',
  'collaboration_postings', 'collaboration_applications',
  'certificates', 'user_profiles_extended'
];

app.get('/api/db/tables', (req, res) => {
  const meta = ALLOWED_TABLES.map(table => {
    const count = db.prepare(`SELECT COUNT(*) as c FROM ${table}`).get().c;
    return { name: table, count };
  });
  res.json(meta);
});

app.get('/api/db/query', (req, res) => {
  const table = req.query.table || 'profiles';
  if (!ALLOWED_TABLES.includes(table)) {
    return res.status(400).json({ error: 'Invalid table name' });
  }
  const rows = db.prepare(`SELECT * FROM ${table} LIMIT 500`).all();
  res.json(rows);
});

/* ────────────── Health & Stats ────────────── */
app.get('/api/health', (req, res) => {
  const instCount = db.prepare('SELECT COUNT(*) as c FROM institutions').get().c;
  const compCount = db.prepare('SELECT COUNT(*) as c FROM companies').get().c;
  const userCount = db.prepare('SELECT COUNT(*) as c FROM profiles').get().c;
  const qCount = db.prepare('SELECT COUNT(*) as c FROM assessment_questions').get().c;
  const postCount = db.prepare('SELECT COUNT(*) as c FROM job_postings').get().c;
  const appCount = db.prepare('SELECT COUNT(*) as c FROM applications').get().c;

  res.json({
    status: 'ok',
    database: 'skillsetu.db',
    institutions: instCount,
    companies: compCount,
    users: userCount,
    questions: qCount,
    postings: postCount,
    applications: appCount
  });
});

/* ────────────── Static frontend ────────────── */
app.use(express.static(path.join(__dirname, 'public')));

/* ────────────── Start ────────────── */
const PORT = process.env.PORT || 3000;
if (!isVercel) {
  app.listen(PORT, () => {
    console.log('');
    console.log('========================================================');
    console.log('  🚀 SkillSetupIndia Full-Stack Interconnected Local Server');
    console.log(`  🖥️  Frontend:   http://localhost:${PORT}`);
    console.log(`  📡  Backend:    http://localhost:${PORT}/api/health`);
    console.log(`  📝  Questions:  1000 Question Bank (Domain Distributed)`);
    console.log(`  💾  Database:   ./skillsetu.db (SQLite)`);
    console.log(`  📂  Uploads:    ./uploads/`);
    console.log('========================================================');
    console.log('');
  });
}

export default app;
