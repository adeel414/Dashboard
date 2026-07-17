// sidebar.js — Pure JS dropdown (Bootstrap collapse issues fixed)

function pageOfHref(href) {
  const m = String(href || '').match(/[?&]page=([^&]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}

export function renderSidebar(nav, currentPage = 'dashboard') {
  const groups = nav.map(g => `
    <div class="nav-group-label">${g.group}</div>
    <ul class="side-nav">
      ${g.items.map(it => renderItem(it, currentPage)).join('')}
    </ul>
  `).join('');

  return `
    <div class="brand">
      <div class="brand-mark">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c4-10 12-10 16 0"/><circle cx="12" cy="8" r="3"/></svg>
      </div>
      <div class="brand-text">Adeel</div>
      <button id="sidebarClose" class="icon-btn d-lg-none ms-auto" aria-label="Close menu"><i data-lucide="x"></i></button>
    </div>

    <nav class="side-scroll">
      ${groups}
    </nav>

    <div class="sidebar-foot">
      <a href="?page=starter" class="side-link"><i data-lucide="arrow-right-left"></i><span>Migration</span></a>
      <div class="upgrade-mini">
        <div class="upgrade-mini-title">Go Pro</div>
        <p>Unlock advanced analytics &amp; reports.</p>
        <a href="?page=landing" class="btn-mini">Upgrade</a>
      </div>
    </div>
  `;
}

function renderItem(it, currentPage) {
  const hasChildren = it.children && it.children.length;
  const collapseId = `sub-${it.id}`;
  const badge = it.badge ? `<span class="pill-new">${it.badge}</span>` : '';

  if (hasChildren) {
    const childPages = it.children.map(c => c.page || pageOfHref(c.href));
    const childActive = childPages.includes(currentPage);
    const parentActive = currentPage === it.id || childActive;
    const expanded = parentActive;

    return `
      <li>
        <a href="#" class="side-link has-children ${parentActive ? 'active' : ''}" data-toggle="dropdown" data-id="${collapseId}">
          <i data-lucide="${it.icon}"></i>
          <span>${it.label}</span>
          ${badge}
          <i data-lucide="chevron-right" class="chev"></i>
        </a>
        <ul class="sub-nav ${expanded ? 'show' : 'hidden'}" id="${collapseId}" style="display:${expanded ? 'block' : 'none'};">
          ${it.children.map(c => {
            const cp = c.page || pageOfHref(c.href);
            const isActive = cp === currentPage;
            return `<li><a href="${c.href}" class="${isActive ? 'active' : ''}">
                      <span class="sub-dot"></span>${c.label}</a></li>`;
          }).join('')}
        </ul>
      </li>`;
  }

  const isActive = currentPage === it.id;
  return `
    <li>
      <a class="side-link ${isActive ? 'active' : ''}" href="${it.href}">
        <i data-lucide="${it.icon}"></i>
        <span>${it.label}</span>
        ${badge}
      </a>
    </li>`;
}

export function wireSidebar() {
  // Pure JS Dropdown Toggle
  document.querySelectorAll('.side-link.has-children').forEach(parent => {
    parent.addEventListener('click', function(e) {
      e.preventDefault();
      const subNav = this.parentElement.querySelector('.sub-nav');
      const chev = this.querySelector('.chev');
      
      const isOpen = subNav.style.display === 'block';
      
      // Close all other dropdowns
      document.querySelectorAll('.sub-nav').forEach(nav => {
        nav.style.display = 'none';
        nav.parentElement.querySelector('.chev').style.transform = '';
      });

      if (!isOpen) {
        subNav.style.display = 'block';
        if (chev) chev.style.transform = 'rotate(90deg)';
      }
    });
  });

  // Mobile sidebar
  const sidebar = document.getElementById('site-sidebar');
  const closeSidebar = () => {
    sidebar.classList.remove('is-open');
    document.querySelector('.sidebar-backdrop')?.classList.remove('is-open');
    document.body.classList.remove('sidebar-locked');
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('#sidebarToggle')) {
      sidebar.classList.toggle('is-open');
      document.querySelector('.sidebar-backdrop')?.classList.toggle('is-open');
      document.body.classList.toggle('sidebar-locked');
    }
    if (e.target.closest('#sidebarClose') || e.target.classList.contains('sidebar-backdrop')) {
      closeSidebar();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSidebar();
  });

  if (!document.querySelector('.sidebar-backdrop')) {
    const bd = document.createElement('div');
    bd.className = 'sidebar-backdrop';
    document.body.appendChild(bd);
  }
}