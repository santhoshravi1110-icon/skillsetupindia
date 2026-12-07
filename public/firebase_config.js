/* ============================================================
   firebase_config.js — SkillSetupIndia Firebase v9 (compat) Setup
   Provides: auth, db (Firestore), rtdb (Realtime DB), storage
   Import this before any Firebase usage via <script src="firebase_config.js">
   ============================================================ */

// Firebase project: skillsetupindia
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBU0tMcJCPx3I6JseFD_bXDohnTApoL72s",
  authDomain: "skillsetupindia.firebaseapp.com",
  databaseURL: "https://skillsetupindia-default-rtdb.firebaseio.com",
  projectId: "skillsetupindia",
  storageBucket: "skillsetupindia.firebasestorage.app",
  messagingSenderId: "7924252251",
  appId: "1:7924252251:web:bd3f43b4157ec81178097e"
};

// ── Safety: only initialize once ──────────────────────────────
if (typeof firebase !== 'undefined') {
  if (!firebase.apps.length) {
    firebase.initializeApp(FIREBASE_CONFIG);
  }
}

// ── Shorthand references ───────────────────────────────────────
var _auth    = (typeof firebase !== 'undefined' && firebase.auth) ? firebase.auth() : null;
var _db      = (typeof firebase !== 'undefined' && firebase.firestore) ? firebase.firestore() : null;
var _storage = (typeof firebase !== 'undefined' && firebase.storage) ? firebase.storage() : null;
var _rtdb    = (typeof firebase !== 'undefined' && typeof firebase.database === 'function') ? firebase.database() : null;

// Safe getter for Realtime Database
function getRTDB() {
  if (_rtdb) return _rtdb;
  try {
    if (typeof firebase !== 'undefined' && typeof firebase.database === 'function') {
      _rtdb = firebase.database();
    }
  } catch (err) {
    console.warn('Realtime Database init:', err.message);
  }
  return _rtdb;
}

// ── Realtime Database Helpers ───────────────────────────────────

/**
 * Write/update data in Realtime Database at a specific path
 * @param {string} path - e.g., 'live_presence/uid123' or 'portal_analytics/institution'
 * @param {object|string|number} data
 */
async function rtdbSet(path, data) {
  const db = getRTDB();
  if (!db) return { error: 'Realtime Database not initialized' };
  try {
    await db.ref(path).set(data);
    return { success: true };
  } catch (e) {
    console.error('rtdbSet error:', e);
    return { error: e.message };
  }
}

/**
 * Read data once from Realtime Database at a specific path
 * @param {string} path
 */
async function rtdbGet(path) {
  const db = getRTDB();
  if (!db) return null;
  try {
    const snap = await db.ref(path).once('value');
    return snap.exists() ? snap.val() : null;
  } catch (e) {
    console.error('rtdbGet error:', e);
    return null;
  }
}

/**
 * Listen for live realtime updates at a specific path
 * @param {string} path
 * @param {function} callback - callback(val)
 * @returns {function} unsubscribe function
 */
function rtdbListen(path, callback) {
  const db = getRTDB();
  if (!db) return () => {};
  const ref = db.ref(path);
  const listener = ref.on('value', snap => {
    callback(snap.exists() ? snap.val() : null);
  });
  return () => ref.off('value', listener);
}

// ── Firestore Role-Specific Collection Helpers ──────────────────

/**
 * Collection Names mapped according to role/login flow:
 * - 'users': Master user index & auth meta
 * - 'student_profiles': Student academic & skill assessment records
 * - 'academician_profiles': Faculty AISHE, PDF credential docs & research
 * - 'industry_profiles': Recruiter CIN/PAN data, hiring posts & profile
 * - 'institution_profiles': University admin, AISHE nodal governance records
 * - 'auth_directory': Quick lookup map of (email -> role, uid, displayName)
 * - 'institutions': AISHE National Directory
 * - 'companies': MCA Corporate Directory
 */

/**
 * Save user into master users collection AND their dedicated role collection
 */
async function fsSaveUserWithRole(uid, role, profileData) {
  if (!_db) return { error: 'Firestore not initialized' };
  try {
    const timestamp = firebase.firestore.FieldValue.serverTimestamp();
    const baseData = { ...profileData, uid, role, updatedAt: timestamp };

    // 1. Master users/{uid}
    await _db.collection('users').doc(uid).set(baseData, { merge: true });

    // 2. Role-specific collection
    const roleColMap = {
      'Student': 'student_profiles',
      'Academician': 'academician_profiles',
      'Industry': 'industry_profiles',
      'Institution Admin': 'institution_profiles'
    };
    const colName = roleColMap[role] || 'users';
    await _db.collection(colName).doc(uid).set(baseData, { merge: true });

    // 3. Central auth_directory entry (email lookup map)
    if (profileData.email) {
      const emailKey = profileData.email.toLowerCase().replace(/[^a-z0-9]/g, '_');
      await _db.collection('auth_directory').doc(emailKey).set({
        uid,
        email: profileData.email,
        role: role,
        name: profileData.name || '',
        institutionName: profileData.institutionName || '',
        companyName: profileData.companyName || '',
        aisheCode: profileData.aisheCode || '',
        registeredAt: timestamp
      }, { merge: true });
    }

    return { success: true };
  } catch (e) {
    console.error('fsSaveUserWithRole error:', e);
    return { error: e.message };
  }
}

/**
 * Get user profile from their role collection or master collection
 */
async function fsGetUserProfile(uid, role) {
  if (!_db) return null;
  try {
    const roleColMap = {
      'Student': 'student_profiles',
      'Academician': 'academician_profiles',
      'Industry': 'industry_profiles',
      'Institution Admin': 'institution_profiles'
    };
    const colName = (role && roleColMap[role]) ? roleColMap[role] : 'users';
    const snap = await _db.collection(colName).doc(uid).get();
    if (snap.exists) return { uid: snap.id, ...snap.data() };
    
    // Fallback to master users collection
    const masterSnap = await _db.collection('users').doc(uid).get();
    return masterSnap.exists ? { uid: masterSnap.id, ...masterSnap.data() } : null;
  } catch (e) {
    console.error('fsGetUserProfile error:', e);
    return null;
  }
}

/**
 * Save a user profile to Firestore users/{uid}
 * @param {string} uid - Firebase Auth UID
 * @param {object} profileData - User data object
 */
async function fsSetUser(uid, profileData) {
  return fsSaveUserWithRole(uid, profileData.role || 'Student', profileData);
}

/**
 * Get a user profile from Firestore users/{uid}
 */
async function fsGetUser(uid) {
  return fsGetUserProfile(uid);
}

/**
 * Save/update a company record to Firestore companies/{cinOrPan}
 */
async function fsSetCompany(key, data) {
  if (!_db) return { error: 'Firestore not initialized' };
  try {
    const docId = key.replace(/[^a-zA-Z0-9]/g, '_').toUpperCase();
    await _db.collection('companies').doc(docId).set(data, { merge: true });
    return { success: true };
  } catch (e) {
    return { error: e.message };
  }
}

/**
 * Get a company by CIN / PAN / TIN from Firestore
 */
async function fsGetCompany(key) {
  if (!_db) return null;
  try {
    const q = key.replace(/[^a-zA-Z0-9]/g, '_').toUpperCase();
    const snap = await _db.collection('companies').doc(q).get();
    if (snap.exists) return snap.data();
    // fallback: search by field
    const qs = await _db.collection('companies')
      .where('cin', '==', key.toUpperCase()).limit(1).get();
    if (!qs.empty) return qs.docs[0].data();
    const qs2 = await _db.collection('companies')
      .where('pan', '==', key.toUpperCase()).limit(1).get();
    if (!qs2.empty) return qs2.docs[0].data();
    return null;
  } catch (e) {
    return null;
  }
}

/**
 * Get an institution from Firestore by AISHE code
 */
async function fsGetInstitution(aisheCode) {
  if (!_db) return null;
  try {
    const snap = await _db.collection('institutions')
      .doc(aisheCode.toUpperCase()).get();
    return snap.exists ? snap.data() : null;
  } catch (e) {
    return null;
  }
}

/**
 * Register Aadhaar hash in Firestore (for duplicate detection)
 * Stores SHA-256 hash only — never the actual Aadhaar number
 */
async function fsCheckAndRegisterAadhaar(aadhaarNumber, uid) {
  if (!_db) return { duplicate: false };
  try {
    const hash = await sha256(aadhaarNumber.replace(/\D/g, ''));
    const ref = _db.collection('aadhaar_index').doc(hash);
    const snap = await ref.get();
    if (snap.exists) {
      return { duplicate: true, registeredAt: snap.data().createdAt };
    }
    await ref.set({ uid, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
    return { duplicate: false };
  } catch (e) {
    console.error('Aadhaar check error:', e);
    return { duplicate: false }; // fail open to not block legit users
  }
}

/**
 * SHA-256 hash using Web Crypto API (runs in browser)
 */
async function sha256(message) {
  const msgBuf = new TextEncoder().encode(message);
  const hashBuf = await crypto.subtle.digest('SHA-256', msgBuf);
  const hashArr = Array.from(new Uint8Array(hashBuf));
  return hashArr.map(b => b.toString(16).padStart(2, '0')).join('');
}

// ── Storage helpers ────────────────────────────────────────────

/**
 * Upload a PDF file to Firebase Storage and return its public URL
 * @param {File} file - The PDF File object
 * @param {string} uid - User UID (used in path)
 * @param {string} folder - e.g. 'academician-docs'
 */
async function fsUploadPDF(file, uid, folder) {
  if (!_storage) return { url: null, error: 'Storage not initialized' };
  try {
    const ext = file.name.split('.').pop();
    const path = `${folder}/${uid}_${Date.now()}.${ext}`;
    const ref = _storage.ref(path);
    const snapshot = await ref.put(file);
    const url = await snapshot.ref.getDownloadURL();
    return { url, path };
  } catch (e) {
    console.error('fsUploadPDF error:', e);
    return { url: null, error: e.message };
  }
}

// ── Auth helpers ───────────────────────────────────────────────

/**
 * Register a new user with email + password
 * Returns { user, error }
 */
async function fsRegister(email, password) {
  if (!_auth) return { user: null, error: 'Auth not initialized' };
  try {
    const cred = await _auth.createUserWithEmailAndPassword(email, password);
    return { user: cred.user, error: null };
  } catch (e) {
    return { user: null, error: e.message };
  }
}

/**
 * Sign in with email + password
 * Returns { user, error }
 */
async function fsLogin(email, password) {
  if (!_auth) return { user: null, error: 'Auth not initialized' };
  try {
    const cred = await _auth.signInWithEmailAndPassword(email, password);
    return { user: cred.user, error: null };
  } catch (e) {
    return { user: null, error: e.message };
  }
}

/**
 * Sign out current user
 */
async function fsLogout() {
  if (_auth) await _auth.signOut().catch(() => {});
  localStorage.removeItem('ss_session');
}

/**
 * Get current Firebase Auth user synchronously (may be null if not loaded yet)
 */
function fsCurrentUser() {
  return (_auth && _auth.currentUser) ? _auth.currentUser : null;
}

// ── Expose globally ────────────────────────────────────────────
window._auth    = _auth;
window._db      = _db;
window._storage = _storage;
window._rtdb    = _rtdb;
window.getRTDB  = getRTDB;

window.rtdbSet                 = rtdbSet;
window.rtdbGet                 = rtdbGet;
window.rtdbListen              = rtdbListen;

window.fsSaveUserWithRole      = fsSaveUserWithRole;
window.fsGetUserProfile        = fsGetUserProfile;
window.fsSetUser               = fsSetUser;
window.fsGetUser               = fsGetUser;
window.fsSetCompany            = fsSetCompany;
window.fsGetCompany            = fsGetCompany;
window.fsGetInstitution        = fsGetInstitution;
window.fsCheckAndRegisterAadhaar = fsCheckAndRegisterAadhaar;
window.fsUploadPDF             = fsUploadPDF;
window.fsRegister              = fsRegister;
window.fsLogin                 = fsLogin;
window.fsLogout                = fsLogout;
window.fsCurrentUser           = fsCurrentUser;
window.sha256                  = sha256;
