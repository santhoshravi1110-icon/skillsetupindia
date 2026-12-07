/* ============================================================
   shared.js — SkillSetupIndia Common: Supabase, Session Guard, Nav
   Included by every portal page
   ============================================================ */

/* ---- 1. SUPABASE CLIENT ---- */
const SUPABASE_URL  = 'https://pphipsxyafgpsblvwttj.supabase.co';
const SUPABASE_ANON = 'sb_publishable_VLkhIWj3vG5iZXn4BfAqDg_vDjUmIHC';

const _sb = (typeof supabase !== 'undefined')
  ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON)
  : null;

/* ---- 2. SESSION HELPERS ---- */
function getSession() {
  try { return JSON.parse(localStorage.getItem('ss_session') || 'null'); } catch { return null; }
}
function setSession(data) {
  localStorage.setItem('ss_session', JSON.stringify(data));
}
function clearSession() {
  localStorage.removeItem('ss_session');
}

/* ---- 3. ROLE GUARD (call on every protected page) ---- */
// allowedRoles: array of allowed role strings, e.g. ['Student']
// redirectTo: where to send unauthorized users (default: index.html)
function requireRole(allowedRoles, redirectTo = 'index.html') {
  const s = getSession();
  if (!s) { window.location.href = redirectTo; return null; }
  if (allowedRoles.length > 0 && !allowedRoles.includes(s.role)) {
    window.location.href = getPortalForRole(s.role);
    return null;
  }
  return s;
}

function getPortalForRole(role) {
  const map = {
    'Student': 'student.html',
    'Industry': 'industry.html',
    'Academician': 'academician.html',
    'Institution Admin': 'admin.html'
  };
  return map[role] || 'index.html';
}

/* ---- 4. SHARED NAV RENDERER ---- */
// Call renderNav(containerId, activeItem) on each page
// activeItem: string matching a nav label
function renderNav(containerId, activeItem = '') {
  const s = getSession();
  if (!s) return;

  const roleNavItems = {
    'Student': [
      { label: 'Dashboard',    href: 'student.html',     icon: 'fa-gauge' },
      { label: 'Assessment',   href: 'assessment.html',  icon: 'fa-clipboard-question' },
      { label: 'Internships',  href: 'internships.html', icon: 'fa-briefcase' },
      { label: 'Placements',   href: 'placements.html',  icon: 'fa-building' },
      { label: 'Profile',      href: 'profile.html',     icon: 'fa-user-circle' },
    ],
    'Industry': [
      { label: 'Dashboard',    href: 'industry.html',    icon: 'fa-gauge' },
      { label: 'Post Job',     href: 'industry.html#post-job',    icon: 'fa-plus-circle' },
      { label: 'Post Internship', href: 'industry.html#post-internship', icon: 'fa-plus-circle' },
      { label: 'Candidates',   href: 'industry.html#candidates',  icon: 'fa-users' },
      { label: 'Profile',      href: 'profile.html',     icon: 'fa-user-circle' },
    ],
    'Academician': [
      { label: 'Dashboard',    href: 'academician.html', icon: 'fa-gauge' },
      { label: 'FDP Programs', href: 'academician.html#fdp', icon: 'fa-chalkboard-user' },
      { label: 'Research',     href: 'academician.html#research', icon: 'fa-flask' },
      { label: 'Mentorship',   href: 'academician.html#mentorship', icon: 'fa-handshake' },
      { label: 'Profile',      href: 'profile.html',     icon: 'fa-user-circle' },
    ],
    'Institution Admin': [
      { label: 'Dashboard',    href: 'admin.html',       icon: 'fa-gauge' },
      { label: 'Students',     href: 'admin.html#students', icon: 'fa-users' },
      { label: 'Placements',   href: 'admin.html#placements', icon: 'fa-chart-bar' },
      { label: 'Analytics',    href: 'admin.html#analytics', icon: 'fa-chart-pie' },
      { label: 'Profile',      href: 'profile.html',     icon: 'fa-user-circle' },
    ]
  };

  const items = roleNavItems[s.role] || [];
  const displayName = (s.name || s.companyName || s.institutionName || 'User').trim();
  const initials = displayName.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'U';

  const el = document.getElementById(containerId);
  if (!el) return;

  el.innerHTML = `
    <nav class="portal-nav">
      <div class="pnav-brand">
        <a href="index.html" class="pnav-logo">
          <span class="chakra-mini">⊕</span>
          <span>Skill<b>SetupIndia</b></span>
        </a>
        <span class="role-badge">${escapeHtml(s.role)}</span>
      </div>
      <ul class="pnav-links">
        ${items.map(it => `
          <li>
            <a href="${it.href}" class="pnav-link ${activeItem === it.label ? 'active' : ''}">
              <i class="fa-solid ${it.icon}"></i>
              <span>${it.label}</span>
            </a>
          </li>
        `).join('')}
      </ul>
      <div class="pnav-footer">
        <div class="pnav-user">
          <div class="pnav-avatar" id="navAvatarEl">${escapeHtml(initials)}</div>
          <div>
            <div class="pnav-name">${escapeHtml(displayName.split(/\s+/)[0])}</div>
            <div class="pnav-role">${escapeHtml(s.role)}</div>
          </div>
        </div>
        <button class="pnav-logout" onclick="logout()" title="Logout">
          <i class="fa-solid fa-right-from-bracket"></i>
        </button>
      </div>
    </nav>
  `;

  // Load saved avatar for the current user if any
  const savedAvatar = localStorage.getItem(`ss_avatar_${s.uid}`) || s.avatarUrl || '';
  const avatarEl = document.getElementById('navAvatarEl');
  if (savedAvatar && avatarEl) {
    avatarEl.style.background = `url("${savedAvatar}") center/cover`;
    avatarEl.textContent = '';
  }
}

/* ---- 5. PORTAL NAV CSS (injected once) ---- */
function injectNavCSS() {
  if (document.getElementById('shared-nav-css')) return;
  const style = document.createElement('style');
  style.id = 'shared-nav-css';
  style.textContent = `
    :root {
      --saffron:#FF9933; --saffron-700:#d97b16; --saffron-50:#fff1de;
      --green:#138808;   --green-700:#0f6f06;   --green-50:#e9f5e9;
      --navy:#06038D;    --navy-deep:#070722;
      --ink:#141430;     --muted:#5b5f73;        --line:#e7e4da;
      --paper:#ffffff;   --paper-2:#faf8f2;
      --red:#d64545;     --amber:#d97706;
      --r-lg:18px; --r-md:12px;
      --shadow:0 1px 2px rgba(20,20,48,.05),0 10px 30px -18px rgba(20,20,48,.25);
      --fd:'Baloo 2',sans-serif; --fb:'Mukta',sans-serif;
      --nav-w:240px;
    }
    .portal-layout { display:flex; min-height:100vh; }
    .portal-nav {
      width:var(--nav-w); background:var(--navy-deep); color:#fff;
      display:flex; flex-direction:column; position:fixed; top:0; left:0;
      height:100vh; z-index:100; overflow-y:auto;
    }
    .pnav-brand { padding:22px 20px 16px; border-bottom:1px solid rgba(255,255,255,.08); }
    .pnav-logo { display:flex; align-items:center; gap:10px; font:700 1.2rem var(--fd); color:#fff; text-decoration:none; }
    .pnav-logo b { color:var(--saffron); }
    .chakra-mini { font-size:1.5rem; color:var(--saffron); }
    .role-badge {
      display:inline-block; margin-top:8px; padding:2px 10px;
      border-radius:999px; font-size:.72rem; font-weight:700;
      background:rgba(255,153,51,.15); color:var(--saffron); border:1px solid rgba(255,153,51,.3);
    }
    .pnav-links { list-style:none; padding:12px 0; flex:1; }
    .pnav-link {
      display:flex; align-items:center; gap:12px; padding:11px 20px;
      color:rgba(255,255,255,.65); font:500 .95rem var(--fb); text-decoration:none;
      border-left:3px solid transparent; transition:.18s;
    }
    .pnav-link:hover { color:#fff; background:rgba(255,255,255,.05); }
    .pnav-link.active { color:#fff; border-left-color:var(--saffron); background:rgba(255,153,51,.1); }
    .pnav-link i { width:18px; text-align:center; }
    .pnav-footer { padding:16px 20px; border-top:1px solid rgba(255,255,255,.08); display:flex; align-items:center; gap:10px; }
    .pnav-user { display:flex; align-items:center; gap:10px; flex:1; min-width:0; }
    .pnav-avatar {
      width:38px; height:38px; border-radius:50%; background:var(--saffron);
      color:var(--navy-deep); font:700 .85rem var(--fd); display:grid; place-items:center;
      flex:none; overflow:hidden;
    }
    .pnav-name { font:600 .9rem var(--fd); color:#fff; }
    .pnav-role { font-size:.72rem; color:rgba(255,255,255,.45); }
    .pnav-logout {
      background:rgba(255,255,255,.07); border:none; color:rgba(255,255,255,.5);
      width:34px; height:34px; border-radius:8px; cursor:pointer;
      display:grid; place-items:center; transition:.18s; flex:none;
    }
    .pnav-logout:hover { background:rgba(214,69,69,.2); color:var(--red); }
    .portal-main { margin-left:var(--nav-w); flex:1; background:var(--paper-2); min-height:100vh; }
    .portal-header {
      background:#fff; border-bottom:1px solid var(--line); padding:20px 32px;
      display:flex; align-items:center; justify-content:space-between; position:sticky; top:0; z-index:50;
    }
    .portal-header h1 { font:700 1.4rem var(--fd); color:var(--ink); }
    .portal-header .sub { color:var(--muted); font-size:.9rem; }
    .portal-body { padding:28px 32px; }
    @media(max-width:768px) {
      .portal-nav { transform:translateX(-100%); transition:.3s; }
      .portal-nav.open { transform:translateX(0); }
      .portal-main { margin-left:0; }
      .portal-body { padding:16px; }
    }
    /* Shared card/grid styles */
    .stat-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:18px; margin-bottom:28px; }
    .stat-card {
      background:#fff; border:1px solid var(--line); border-radius:var(--r-lg);
      padding:22px; box-shadow:var(--shadow);
    }
    .stat-card .st-icon { width:44px; height:44px; border-radius:12px; display:grid; place-items:center; font-size:1.2rem; margin-bottom:14px; }
    .st-saffron { background:var(--saffron-50); color:var(--saffron-700); }
    .st-green { background:var(--green-50); color:var(--green-700); }
    .st-navy { background:#e8e9f7; color:var(--navy); }
    .st-red { background:#fdeaea; color:var(--red); }
    .stat-card .st-val { font:700 1.9rem var(--fd); color:var(--ink); }
    .stat-card .st-lab { font-size:.83rem; color:var(--muted); margin-top:2px; }
    .card-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:20px; }
    .portal-card {
      background:#fff; border:1px solid var(--line); border-radius:var(--r-lg);
      padding:24px; box-shadow:var(--shadow); transition:.2s;
    }
    .portal-card:hover { box-shadow:0 8px 28px -8px rgba(20,20,48,.18); transform:translateY(-2px); }
    .portal-card h3 { font:700 1.05rem var(--fd); margin-bottom:6px; }
    .portal-card .meta { font-size:.83rem; color:var(--muted); margin-bottom:12px; }
    .section-title { font:700 1.15rem var(--fd); color:var(--ink); margin-bottom:16px; padding-bottom:10px; border-bottom:1px solid var(--line); }
    .form-group { margin-bottom:18px; }
    .form-group label { display:block; font:600 .88rem var(--fb); color:var(--ink); margin-bottom:7px; }
    .form-group input, .form-group select, .form-group textarea {
      width:100%; padding:11px 14px; border:1.5px solid var(--line); border-radius:var(--r-md);
      font:400 .95rem var(--fb); color:var(--ink); background:#fff; transition:.18s; outline:none;
    }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
      border-color:var(--saffron); box-shadow:0 0 0 3px rgba(255,153,51,.12);
    }
    .form-group textarea { resize:vertical; min-height:100px; }
    .btn { display:inline-flex; align-items:center; gap:10px; font:600 .95rem var(--fb); padding:12px 24px; border-radius:999px; border:2px solid transparent; transition:.22s; cursor:pointer; text-decoration:none; }
    .btn-primary { background:var(--saffron); color:#33200a; }
    .btn-primary:hover { background:var(--saffron-700); transform:translateY(-2px); }
    .btn-green { background:var(--green); color:#fff; }
    .btn-green:hover { background:var(--green-700); transform:translateY(-2px); }
    .btn-navy { background:var(--navy); color:#fff; }
    .btn-navy:hover { background:var(--navy-deep); }
    .btn-ghost { border-color:var(--line); color:var(--ink); background:#fff; }
    .btn-ghost:hover { border-color:var(--saffron); background:var(--saffron-50); }
    .btn-danger { background:var(--red); color:#fff; }
    .btn-sm { padding:7px 16px; font-size:.85rem; }
    .btn-block { width:100%; justify-content:center; }
    .badge { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:999px; font-size:.73rem; font-weight:700; }
    .badge-green { background:var(--green-50); color:var(--green-700); }
    .badge-saffron { background:var(--saffron-50); color:var(--saffron-700); }
    .badge-navy { background:#e8e9f7; color:var(--navy); }
    .badge-red { background:#fdeaea; color:var(--red); }
    .badge-amber { background:#fdf3e2; color:var(--amber); }
    .chip-row { display:flex; flex-wrap:wrap; gap:7px; margin-top:8px; }
    .chip { padding:3px 11px; border-radius:999px; font-size:.75rem; font-weight:600; background:var(--paper-2); border:1px solid var(--line); }
    .toast-container { position:fixed; bottom:24px; right:24px; z-index:9999; display:flex; flex-direction:column; gap:10px; }
    .toast {
      display:flex; align-items:center; gap:12px; background:#fff;
      border:1px solid var(--line); border-radius:var(--r-md); padding:13px 18px;
      box-shadow:0 8px 28px -6px rgba(20,20,48,.18); font:500 .93rem var(--fb);
      animation:slideIn .28s ease; max-width:340px;
    }
    .toast.out { animation:slideOut .28s ease forwards; }
    .toast .fa-circle-check { color:var(--green); }
    .toast .fa-triangle-exclamation { color:var(--amber); }
    .toast .fa-circle-info { color:var(--navy); }
    @keyframes slideIn { from { opacity:0; transform:translateX(30px); } to { opacity:1; transform:translateX(0); } }
    @keyframes slideOut { to { opacity:0; transform:translateX(30px); } }
    .empty-state { text-align:center; padding:52px 24px; color:var(--muted); }
    .empty-state i { font-size:2.5rem; margin-bottom:12px; opacity:.4; }
    .empty-state p { font-size:1rem; }
    .table-wrap { overflow-x:auto; }
    table { width:100%; border-collapse:collapse; font-size:.9rem; }
    th { text-align:left; padding:10px 14px; font:700 .8rem var(--fb); color:var(--muted); text-transform:uppercase; letter-spacing:.08em; border-bottom:2px solid var(--line); }
    td { padding:12px 14px; border-bottom:1px solid var(--line); color:var(--ink); }
    tr:hover td { background:var(--paper-2); }
    .modal-overlay {
      position:fixed; inset:0; background:rgba(20,20,48,.55); z-index:500;
      display:none; align-items:center; justify-content:center; padding:20px;
      backdrop-filter:blur(3px);
    }
    .modal-overlay.open { display:flex; }
    .modal-box {
      background:#fff; border-radius:var(--r-lg); padding:32px; max-width:560px;
      width:100%; max-height:90vh; overflow-y:auto; box-shadow:0 24px 60px -10px rgba(20,20,48,.35);
      animation:mIn .25s ease;
    }
    @keyframes mIn { from { opacity:0; transform:scale(.97) translateY(12px); } }
    .modal-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
    .modal-header h2 { font:700 1.25rem var(--fd); }
    .modal-close { background:none; border:none; cursor:pointer; font-size:1.1rem; color:var(--muted); padding:4px 8px; border-radius:8px; }
    .modal-close:hover { background:var(--paper-2); }
  `;
  document.head.appendChild(style);
}

/* ---- 6. TOAST ---- */
function showToast(msg, type = 'ok') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { ok: 'fa-circle-check', warn: 'fa-triangle-exclamation', info: 'fa-circle-info' };
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<i class="fa-solid ${icons[type] || icons.ok}"></i><span>${msg}</span>`;
  container.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 3400);
}

/* ---- 7. LOGOUT ---- */
async function logout() {
  const s = getSession();
  try {
    if (typeof sbLogout === 'function') {
      await sbLogout();
    } else if (typeof fsLogout === 'function') {
      await fsLogout();
    } else if (typeof _sb !== 'undefined' && _sb && _sb.auth) {
      await _sb.auth.signOut();
    }
  } catch (e) {}
  localStorage.removeItem('ss_token');
  localStorage.removeItem('ss_avatar');
  if (s && s.uid) localStorage.removeItem(`ss_avatar_${s.uid}`);
  clearSession();
  window.location.href = 'index.html';
}

/* ---- 8. DATE/TIME & HTML HELPERS ---- */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
function _parseUtcDate(d) {
  if (!d) return new Date();
  if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(d.trim())) {
    return new Date(d.trim().replace(' ', 'T') + 'Z');
  }
  return new Date(d);
}
function fmtDate(d) {
  return _parseUtcDate(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}
function timeAgo(d) {
  const diff = Math.max(0, Date.now() - _parseUtcDate(d).getTime());
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

/* ---- 9. MODAL HELPERS ---- */
function openModal(id) { const m = document.getElementById(id); if (m) m.classList.add('open'); }
function closeModal(id) { const m = document.getElementById(id); if (m) m.classList.remove('open'); }

// Auto-init on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => { injectNavCSS(); });
