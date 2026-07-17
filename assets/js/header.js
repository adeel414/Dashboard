// header.js — top bar with breadcrumb title, global search, theme, notifications, profile.
export function renderHeader(notifications = [], ctx = {}) {
  const title = ctx.title || 'Dashboard';
  const crumb = ctx.crumb || 'Home';
  return `
    <div class="header-inner">
      <button id="sidebarToggle" class="icon-btn d-lg-none" aria-label="Toggle menu">
        <i data-lucide="menu"></i>
      </button>
      <div class="d-none d-md-block me-2">
        <h1 class="header-title">${title}</h1>
        <div class="header-crumbs">${crumb}</div>
      </div>

      <label class="search-pill ms-md-3" role="search">
        <i data-lucide="search" style="width:16px;height:16px"></i>
        <input id="globalSearch" type="search" placeholder="Search anything..." aria-label="Search" />
        <kbd class="d-none d-lg-inline">⌘K</kbd>
      </label>

      <div class="ms-auto d-flex align-items-center gap-1">
        <button class="icon-btn" id="langToggle" aria-label="Language" title="Language"><span style="font-size:18px">🇬🇧</span></button>
        <button class="icon-btn" id="themeToggle" aria-label="Toggle theme" title="Toggle theme"><i data-lucide="sun-moon"></i></button>

        <div class="dropdown">
          <button class="icon-btn" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-label="Notifications">
            <i data-lucide="bell"></i><span class="dot"></span>
          </button>
          <div class="dropdown-menu dropdown-menu-end notif-menu">
            <div class="notif-head">
              <span class="fw-bold small">Notifications</span>
              <span class="chip chip-flat">${notifications.length} new</span>
            </div>
            ${notifications.map(n => `
              <div class="notif-item">
                <div class="stat-ic"><i data-lucide="${n.icon || 'bell'}"></i></div>
                <div class="flex-1"><div class="small fw-semibold">${n.title}</div><div class="text-muted" style="font-size:.72rem">${n.time}</div></div>
              </div>
            `).join('')}
            <a href="?page=notifications" class="d-block text-center small py-2 text-primary text-decoration-none fw-semibold">See all notifications</a>
          </div>
        </div>

        <div class="dropdown">
          <button class="profile-btn ms-1" data-bs-toggle="dropdown" aria-label="Profile">
            <span class="avatar" style="background-image:linear-gradient(135deg,#4f46e5,#a855f7)"></span>
            <span class="profile-meta d-none d-sm-block"><b class="d-block">Adeel Captain</b><span>Administrator</span></span>
            <i data-lucide="chevron-down" style="width:15px;height:15px" class="text-muted d-none d-sm-block"></i>
          </button>
          <ul class="dropdown-menu dropdown-menu-end">
            <li><h6 class="dropdown-header">Signed in as <b>Adeel</b></h6></li>
            <li><a class="dropdown-item" href="?page=account"><i data-lucide="user" style="width:15px;height:15px"></i> Profile</a></li>
            <li><a class="dropdown-item" href="?page=account"><i data-lucide="settings" style="width:15px;height:15px"></i> Settings</a></li>
            <li><a class="dropdown-item" href="?page=notifications"><i data-lucide="bell" style="width:15px;height:15px"></i> Notifications</a></li>
            <li><hr class="dropdown-divider"/></li>
            <li><a class="dropdown-item text-danger" href="?page=landing"><i data-lucide="log-out" style="width:15px;height:15px"></i> Log out</a></li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

export function wireHeader() {
  // Persisted theme
  const saved = localStorage.getItem('adeel-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    const next = cur === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('adeel-theme', next);
  });

  document.getElementById('langToggle')?.addEventListener('click', (e) => {
    const flags = ['🇬🇧','🇺🇸','🇵🇰','🇩🇪','🇫🇷','🇸🇦'];
    const cur = e.currentTarget.querySelector('span');
    const i = flags.indexOf(cur.textContent);
    cur.textContent = flags[(i + 1) % flags.length];
  });

  const search = document.getElementById('globalSearch');
  if (search) {
    // ⌘K / Ctrl+K focus
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        search.focus();
      }
    });
    search.addEventListener('input', () => {
      const q = search.value.toLowerCase();
      document.querySelectorAll('[data-searchable]').forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }
}
