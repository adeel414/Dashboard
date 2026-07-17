// app.js — bootstraps layout and renders per-page content.
// Analog to Blade @include('layouts.app'); each renderX below = one @include.
import { NAV, DASHBOARD } from '../../data/mock-data.js';
import { renderSidebar, wireSidebar } from './sidebar.js';
import { renderHeader, wireHeader } from './header.js';
import { renderFooter } from './footer.js';
import { renderDashboard, wireDashboard } from './dashboard.js';
import { renderGenericPage, wirePage, PAGE_TITLES } from './pages.js';
import { attachDynamic } from './dynamic.js';

const params = new URLSearchParams(location.search);
const page = params.get('page') || 'dashboard';

// Human-friendly title + breadcrumb for the current page
const isHome = page === 'dashboard' || page === 'ecommerce';
const title = isHome ? 'E-commerce' : (PAGE_TITLES[page] || 'Dashboard');
const crumb = isHome ? 'Home / Overview' : `Home / ${title}`;
document.title = `Adeel — ${title}`;

// Mount layout
document.getElementById('site-sidebar').innerHTML = renderSidebar(NAV, page);
document.getElementById('site-header').innerHTML = renderHeader(DASHBOARD.notifications, { title, crumb });
document.getElementById('site-footer').innerHTML = renderFooter();

// Mount page content
const pageEl = document.getElementById('page');
let chartsRef = null;
if (isHome) {
  pageEl.innerHTML = renderDashboard(DASHBOARD);
  chartsRef = wireDashboard(DASHBOARD);
} else {
  pageEl.innerHTML = renderGenericPage(page, DASHBOARD);
  wirePage(page);
}

wireSidebar();
wireHeader();

// Lucide icons
if (window.lucide) window.lucide.createIcons();

// Live/dynamic behavior (dashboard only)
if (chartsRef) attachDynamic({ chartsRef });

// Hide splash once everything is painted
requestAnimationFrame(() => {
  setTimeout(() => document.getElementById('app-splash')?.classList.add('hide'), 250);
});
