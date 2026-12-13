/* ============================================================
   supabase_config.js — SkillSetupIndia LOCAL API Client
   Rewired to call the Express backend at localhost:3000
   Provides the SAME global functions the frontend already uses:
     sbRegister, sbLogin, sbLogout, sbCurrentUser,
     sbSaveUserWithRole, sbGetUserProfile,
     sbCheckAndRegisterAadhaar, sbUploadPDF,
     sbGetInstitution, sbGetCompany, sha256
   ============================================================ */

const API_BASE = window.location.origin; // e.g. http://localhost:3000

// Helper: stored JWT token
function _getToken() { return localStorage.getItem('ss_token') || ''; }
function _setToken(t) { localStorage.setItem('ss_token', t); }
function _clearToken() { localStorage.removeItem('ss_token'); }

// Helper: fetch wrapper with auth header
async function _apiFetch(path, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  const token = _getToken();
  if (token) headers['Authorization'] = 'Bearer ' + token;
  const res = await fetch(API_BASE + path, { ...opts, headers });
  return res.json();
}

// ── SHA-256 Hashing for Aadhaar DPDP Privacy ──────────────────
async function sha256(message) {
  const msgBuf = new TextEncoder().encode(message);
  const hashBuf = await crypto.subtle.digest('SHA-256', msgBuf);
  const hashArr = Array.from(new Uint8Array(hashBuf));
  return hashArr.map(b => b.toString(16).padStart(2, '0')).join('');
}

// ── Auth Helpers ───────────────────────────────────────────────

/**
 * Register user — calls POST /api/auth/register
 */
async function sbRegister(email, password, metadata = {}) {
  try {
    const data = await _apiFetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, role: metadata.role || 'Student', metadata })
    });
    if (data.error) return { user: null, error: data.error };
    if (data.session && data.session.access_token) _setToken(data.session.access_token);
    return { user: data.user, session: data.session, error: null };
  } catch (e) {
    return { user: null, error: e.message };
  }
}

/**
 * Login user — calls POST /api/auth/login with role sensitivity
 */
async function sbLogin(email, password, role) {
  try {
    const data = await _apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role })
    });
    if (data.error) return { user: null, error: data.error };
    if (data.session && data.session.access_token) _setToken(data.session.access_token);
    return { user: data.user, session: data.session, error: null };
  } catch (e) {
    return { user: null, error: e.message };
  }
}

/**
 * Logout current user
 */
async function sbLogout() {
  try { await _apiFetch('/api/auth/logout', { method: 'POST' }); } catch {}
  _clearToken();
  localStorage.removeItem('ss_session');
}

/**
 * Get current session user — calls GET /api/auth/session
 */
async function sbCurrentUser() {
  const token = _getToken();
  if (!token) return null;
  try {
    const data = await _apiFetch('/api/auth/session');
    return data.user || null;
  } catch {
    return null;
  }
}

/**
 * Request password reset demo OTP — calls POST /api/auth/forgot-password
 */
async function sbRequestPasswordReset(email) {
  try {
    const data = await _apiFetch('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
    if (data.error) return { ok: false, error: data.error };
    return data;
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

/**
 * Reset password with OTP — calls POST /api/auth/reset-password
 */
async function sbResetPassword(email, otp, newPassword) {
  try {
    const data = await _apiFetch('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email, otp, newPassword })
    });
    if (data.error) return { ok: false, error: data.error };
    return data;
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

// ── Database Helpers ───────────────────────────────────────────

/**
 * Save user profile — calls POST /api/profiles/save
 */
async function sbSaveUserWithRole(uid, role, profileData) {
  try {
    const data = await _apiFetch('/api/profiles/save', {
      method: 'POST',
      body: JSON.stringify({ ...profileData, uid, role })
    });
    if (data.error) return { error: data.error };
    return { success: true };
  } catch (e) {
    console.error('sbSaveUserWithRole error:', e);
    return { error: e.message };
  }
}

/**
 * Get user profile — calls GET /api/profiles/:uid?role=...
 */
async function sbGetUserProfile(uid, role) {
  try {
    const data = await _apiFetch(`/api/profiles/${uid}?role=${encodeURIComponent(role)}`);
    return data || null;
  } catch {
    return null;
  }
}

/**
 * Check and register Aadhaar — calls POST /api/aadhaar/check
 */
async function sbCheckAndRegisterAadhaar(aadhaarNumber, uid, role) {
  try {
    const data = await _apiFetch('/api/aadhaar/check', {
      method: 'POST',
      body: JSON.stringify({ aadhaarNumber, uid, role })
    });
    return { duplicate: data.duplicate || false };
  } catch {
    return { duplicate: false };
  }
}

// ── Storage Helpers ─────────────────────────────────────────────

/**
 * Upload PDF — calls POST /api/uploads (multipart/form-data)
 */
async function sbUploadPDF(file, uid, bucket = 'academician-docs') {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('uid', uid);
    formData.append('bucket', bucket);

    const token = _getToken();
    const headers = {};
    if (token) headers['Authorization'] = 'Bearer ' + token;

    const res = await fetch(API_BASE + '/api/uploads', {
      method: 'POST',
      headers,
      body: formData   // don't set Content-Type — browser adds boundary
    });
    const data = await res.json();
    if (data.error) return { url: null, error: data.error };
    return { url: data.url, path: data.path };
  } catch (e) {
    return { url: null, error: e.message };
  }
}

/**
 * AISHE Lookup — calls GET /api/institutions/:code
 */
async function sbGetInstitution(aisheCode) {
  try {
    const data = await _apiFetch(`/api/institutions/${encodeURIComponent(aisheCode.toUpperCase())}`);
    return data || null;
  } catch {
    return null;
  }
}

/**
 * Company Lookup — calls GET /api/companies/lookup?q=...
 */
async function sbGetCompany(query) {
  try {
    const data = await _apiFetch(`/api/companies/lookup?q=${encodeURIComponent(query.trim())}`);
    return data || null;
  } catch {
    return null;
  }
}

// ── Connection Test Helper ─────────────────────────────────────
async function testLocalBackend() {
  try {
    const res = await fetch(API_BASE + '/api/health');
    const data = await res.json();
    console.log('✅ Local backend connected:', data);
    return data;
  } catch (e) {
    console.error('❌ Backend not reachable:', e.message);
    return null;
  }
}

// ── Expose Globally ────────────────────────────────────────────
window.API_BASE = API_BASE;
window.sbRegister = sbRegister;
window.sbLogin = sbLogin;
window.sbLogout = sbLogout;
window.sbCurrentUser = sbCurrentUser;
window.sbRequestPasswordReset = sbRequestPasswordReset;
window.sbResetPassword = sbResetPassword;
window.sbSaveUserWithRole = sbSaveUserWithRole;
window.sbGetUserProfile = sbGetUserProfile;
window.sbCheckAndRegisterAadhaar = sbCheckAndRegisterAadhaar;
window.sbUploadPDF = sbUploadPDF;
window.sbGetInstitution = sbGetInstitution;
window.sbGetCompany = sbGetCompany;
window.sha256 = sha256;
window.testLocalBackend = testLocalBackend;

// ── Backward compat: _sb stub so old code doesn't crash ────────
// The frontend checks `if (_sb)` in several places; this stub
// always evaluates to truthy so those blocks execute.
window._sb = { _local: true };
