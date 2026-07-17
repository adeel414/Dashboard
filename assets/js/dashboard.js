// dashboard.js — composes all dashboard widgets (analog to chained @includes).
import { renderMap } from './map/world-map.js';

export function renderDashboard(d) {
  return `
    <!-- Top KPI row -->
    <div class="row g-3 mb-3">
      ${d.kpi_cards.map((k, i) => `<div class="col-6 col-lg-3">${renderKpi(k, i)}</div>`).join('')}
    </div>

    <!-- Upgrade Banner (Full-Width at the top, below KPIs) -->
    <div class="row g-3 mb-3">
      <div class="col-12">
        ${renderPromo()}
      </div>
    </div>

    <!-- Main Content Layout (Dual Column Stack to prevent empty spaces) -->
    <div class="row g-3">
      <!-- Left Column (Wide Widgets) -->
      <div class="col-12 col-lg-8 d-flex flex-column gap-3">
        ${renderRevenue(d.revenue)}
        ${renderProducts(d.products)}
        ${renderClients(d.clients_map)}
      </div>

      <!-- Right Column (Narrow Widgets) -->
      <div class="col-12 col-lg-4 d-flex flex-column gap-3">
        ${renderGreeting(d)}
        ${renderStatCard('Monthly Earnings', 'Total profit gained', d.monthly_earnings, 'mEarnChart', 'line')}
        ${renderStatCard('Visitor Value', 'Avg. income per site visit', d.visitor_value, 'vValChart', 'bar')}
        ${renderMarketShare(d.market_share)}
        ${renderStorage(d.storage)}
        ${renderActivities(d.activities)}
      </div>
    </div>
  `;
}

function sectionHead(title, sub) {
  return `<div class="section-head">
    <div><h3 class="section-title">${title}</h3>${sub ? `<p class="section-sub">${sub}</p>` : ''}</div>
    <button class="kebab" aria-label="More"><i data-lucide="more-horizontal"></i></button>
  </div>`;
}

function chip(delta, trend) {
  const cls = trend === 'up' ? 'chip-up' : trend === 'down' ? 'chip-down' : 'chip-flat';
  const ic = trend === 'up' ? '▲' : trend === 'down' ? '▼' : '•';
  return `<span class="chip ${cls}">${ic} ${delta}</span>`;
}

function renderKpi(k, i) {
  return `
    <div class="card-minimal kpi">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span class="kpi-lbl">${k.label}</span>
        <span class="kpi-icon-minimal text-muted"><i data-lucide="${k.icon}" style="width:16px;height:16px"></i></span>
      </div>
      <div class="d-flex align-items-baseline gap-2">
        <span class="kpi-val">${k.value}</span>
        ${chip(k.delta, k.trend)}
      </div>
    </div>`;
}
function shade(hex) {
  // darken a hex color slightly for gradient
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (n >> 16) - 30), g = Math.max(0, ((n >> 8) & 255) - 30), b = Math.max(0, (n & 255) - 30);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

function renderGreeting(d) {
  return `
    <div class="card-soft card-pad h-100">
      <div class="greet-date">${d.date_label}</div>
      <div class="greet-title">${d.greeting} 👋</div>
      <div class="text-muted small mb-2">Here's what's happening with your store today.</div>
      ${d.stats.slice(0, 3).map(s => `
        <div class="stat-row">
          <div class="stat-ic"><i data-lucide="${s.icon}"></i></div>
          <div class="flex-1"><span class="stat-val">${s.value}</span> <span class="stat-lbl">${s.label}</span></div>
          ${s.delta ? chip(s.delta, s.trend) : ''}
        </div>
      `).join('')}
      <hr class="my-3"/>
      <div class="d-flex justify-content-between align-items-center">
        <div class="small text-muted">You have <strong class="text-dark">${d.orders_count}</strong> orders today</div>
        <a href="?page=orders" class="small text-primary text-decoration-none fw-semibold">All orders →</a>
      </div>
      <div class="orders-list mt-2">
        ${d.orders.slice(0, 3).map(o => `
          <div class="order-row" data-searchable>
            <div class="order-thumb d-grid" style="place-items:center;font-size:20px">${o.thumb}</div>
            <div class="flex-1 min-w-0"><p class="order-name text-truncate">${o.name}</p><div class="order-price">$${o.price.toLocaleString()}</div></div>
            <a href="?page=orders" class="kebab" aria-label="Order actions"><i data-lucide="chevron-right"></i></a>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderStatCard(title, sub, s, canvasId, kind) {
  return `
    <div class="card-soft card-pad stat-card">
      ${sectionHead(title, sub)}
      <div class="d-flex align-items-end justify-content-between gap-3">
        <div>
          <div class="kpi-value">${s.value}</div>
          <div class="mt-1">${chip(s.delta, s.trend)} <span class="small text-muted ms-1">${s.label}</span></div>
        </div>
        <div style="flex:1;max-width:180px;height:56px"><canvas id="${canvasId}" data-kind="${kind}" data-spark='${JSON.stringify(s.spark)}'></canvas></div>
      </div>
    </div>
  `;
}

function renderPromo() {
  return `
    <div class="promo-horizontal">
      <div class="promo-left">
        <span class="promo-badge-minimal">Go Pro</span>
        <div class="promo-text-wrap">
          <h4 class="promo-title-minimal">Unlock the full power of Adeel Admin</h4>
          <p class="promo-desc-minimal">Access advanced campaign builders, predictive analytics, automated marketing tools, and deep user insights.</p>
        </div>
      </div>
      <div class="promo-right">
        <button class="promo-btn-horizontal" onclick="alert('Upgrade flow (demo)')">Upgrade Now →</button>
      </div>
    </div>
  `;
}

function renderRevenue(r) {
  return `
    <div class="card-soft card-pad">
      <div class="section-head">
        <div>
          <h3 class="section-title">Revenue Generated</h3>
          <p class="section-sub">Amount of revenue this month compared to last year</p>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span class="chip chip-up">▲ ${r.delta}</span>
          <select class="form-select form-select-sm" style="width:auto">
            <option>Last month</option><option>This month</option><option>Last quarter</option>
          </select>
        </div>
      </div>
      <div style="height:300px"><canvas id="revenueChart"
        data-labels='${JSON.stringify(r.labels)}'
        data-this='${JSON.stringify(r.this_year)}'
        data-last='${JSON.stringify(r.last_year)}'></canvas></div>
    </div>
  `;
}

function renderProducts(products) {
  const shown = products.slice(0, 7);
  return `
    <div class="card-soft card-pad" data-search-scope>
      <div class="section-head">
        <div><h3 class="section-title">Top products</h3><p class="section-sub">Detailed information about the products</p></div>
        <div class="d-flex gap-2">
          <label class="search-pill" style="max-width:200px;padding:.45rem .8rem">
            <i data-lucide="search" style="width:14px;height:14px"></i>
            <input id="productSearch" type="search" placeholder="Search" data-search-input />
          </label>
          <button class="kebab"><i data-lucide="more-horizontal"></i></button>
        </div>
      </div>
      <div class="table-responsive">
        <table class="table align-middle">
          <thead><tr><th style="width:36px"><input class="form-check-input" type="checkbox"/></th><th>Product</th><th>Category</th><th>Vendors</th><th>Margin</th><th>Sold</th></tr></thead>
          <tbody id="productsBody">
            ${shown.map(p => `
              <tr data-searchable>
                <td><input class="form-check-input" type="checkbox"/></td>
                <td><div class="prod-cell"><span class="prod-emoji">${p.thumb}</span><span class="fw-semibold">${p.name}</span></div></td>
                <td><span class="chip chip-muted">${p.category}</span></td>
                <td>${avatarStack(p.vendors)}</td>
                <td class="fw-semibold">$${p.margin.toLocaleString()}</td>
                <td>${p.sold.toLocaleString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      <div class="d-flex justify-content-between align-items-center small text-muted mt-2">
        <div>Showing <strong>1-${shown.length}</strong> of ${products.length} items</div>
        <nav><ul class="pagination pagination-sm mb-0">
          <li class="page-item"><a class="page-link" href="#">‹</a></li>
          <li class="page-item active"><a class="page-link" href="#">1</a></li>
          <li class="page-item"><a class="page-link" href="#">2</a></li>
          <li class="page-item"><a class="page-link" href="#">›</a></li>
        </ul></nav>
      </div>
    </div>
  `;
}

function avatarStack(n) {
  const colors = ['#f59e0b', '#4f46e5', '#16a34a', '#a855f7', '#ef4444', '#0ea5e9'];
  const shown = Math.min(n, 4);
  let html = '<div class="avatar-stack">';
  for (let i = 0; i < shown; i++) html += `<span class="a" style="background:${colors[i % colors.length]}"></span>`;
  if (n > shown) html += `<span class="a more">+${n - shown}</span>`;
  return html + '</div>';
}

function renderMarketShare(ms) {
  return `
    <div class="card-soft card-pad h-100">
      ${sectionHead('Market Share', 'Amount of revenue in one month')}
      <div class="donut-wrap d-flex justify-content-center my-2" style="height:180px">
        <canvas id="marketChart" data-slices='${JSON.stringify(ms.slices)}'></canvas>
        <div class="donut-center"><b>${ms.total}</b><span>Total</span></div>
      </div>
      <div class="mt-2">
        ${ms.slices.map(s => `
          <div class="market-legend">
            <div><span class="dot" style="background:${s.color}"></span>${s.label}</div>
            <div class="d-flex align-items-center gap-2"><span class="fw-semibold">${s.value}%</span>${chip(s.delta, s.trend)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderClients(clients) {
  return `
    <div class="card-soft card-pad">
      ${sectionHead('Most clients', 'Our client numbers based on their primary location')}
      <div id="worldMap" aria-label="World map of clients"></div>
      <div class="mt-3 clients-chart-wrap" style="height:200px"><canvas id="clientsBar" data-clients='${JSON.stringify(clients)}'></canvas></div>
    </div>
  `;
}

function renderStorage(items) {
  const total = items.reduce((s, i) => s + i.value, 0);
  return `
    <div class="card-soft card-pad">
      ${sectionHead('Storage Usage', 'Product categories occupying warehouse space')}
      <div class="storage-bar">
        ${items.map(i => `<span style="width:${(i.value / total * 100).toFixed(1)}%;background:${i.color}"></span>`).join('')}
      </div>
      <div class="d-flex flex-wrap gap-3 mt-3 small">
        ${items.map(i => `<div><span class="dot d-inline-block me-1" style="width:8px;height:8px;border-radius:50%;background:${i.color}"></span>${i.label} <span class="text-muted">(${i.value}%)</span></div>`).join('')}
      </div>
    </div>
  `;
}

function renderActivities(list) {
  return `
    <div class="card-soft card-pad">
      <div class="section-head">
        <div><h3 class="section-title">Recent activities</h3><p class="section-sub">Details on shopping composition</p></div>
        <select class="form-select form-select-sm" style="width:auto"><option>Last month</option><option>This week</option></select>
      </div>
      ${list.map(a => `
        <div class="activity">
          <div class="ic"><i data-lucide="${a.icon}"></i></div>
          <div class="flex-1 min-w-0"><h6>${a.title}</h6><p>${a.text}</p></div>
          <div class="time">${a.time}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ==== JS wiring ====
export function wireDashboard(d) {
  const refs = {};
  const gridColor = getComputedStyle(document.documentElement).getPropertyValue('--line-2') || '#f1f5f9';

  // KPI sparklines removed

  // Sparklines (earnings/visitor value)
  ['mEarnChart', 'vValChart'].forEach(id => {
    const c = document.getElementById(id); if (!c) return;
    const spark = JSON.parse(c.dataset.spark);
    const kind = c.dataset.kind;
    new Chart(c, {
      type: kind,
      data: {
        labels: spark.map((_, i) => i), datasets: [{
          data: spark,
          borderColor: '#4f46e5', backgroundColor: kind === 'bar' ? '#c7d2fe' : 'rgba(79,70,229,.15)',
          fill: kind === 'line', tension: .4, borderWidth: 2, pointRadius: 0, borderRadius: 4
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } }
      }
    });
  });

  // Revenue line
  const rc = document.getElementById('revenueChart');
  if (rc) {
    const labels = JSON.parse(rc.dataset.labels);
    const t = JSON.parse(rc.dataset.this);
    const l = JSON.parse(rc.dataset.last);
    refs.revChart = new Chart(rc, {
      type: 'line',
      data: {
        labels, datasets: [
          { label: 'This year', data: t, borderColor: '#4f46e5', backgroundColor: 'rgba(79,70,229,.08)', fill: true, tension: .35, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 5, pointBackgroundColor: '#4f46e5' },
          { label: 'Last year', data: l, borderColor: '#cbd5e1', borderDash: [6, 4], fill: false, tension: .35, borderWidth: 2, pointRadius: 0 },
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', align: 'end', labels: { boxWidth: 10, boxHeight: 10, usePointStyle: true } },
          tooltip: { callbacks: { label: c => ` ${c.dataset.label}: $${c.parsed.y}k` } }
        },
        scales: { x: { grid: { display: false } }, y: { grid: { color: gridColor }, ticks: { callback: v => '$' + v + 'k' } } }
      }
    });
  }

  // Market donut
  const mc = document.getElementById('marketChart');
  if (mc) {
    const slices = JSON.parse(mc.dataset.slices);
    refs.marketChart = new Chart(mc, {
      type: 'doughnut',
      data: { labels: slices.map(s => s.label), datasets: [{ data: slices.map(s => s.value), backgroundColor: slices.map(s => s.color), borderWidth: 0, hoverOffset: 6 }] },
      options: { cutout: '72%', plugins: { legend: { display: false } }, responsive: true, maintainAspectRatio: false }
    });
  }

  // Clients bar
  const cb = document.getElementById('clientsBar');
  if (cb) {
    const allClients = JSON.parse(cb.dataset.clients);
    const sliceCount = window.innerWidth < 576 ? 5 : 10;
    const clients = allClients.slice(0, sliceCount);
    refs.clientsChart = new Chart(cb, {
      type: 'bar',
      data: { labels: clients.map(c => c.country), datasets: [{ data: clients.map(c => c.count / 1000), backgroundColor: '#4f46e5', borderRadius: 6, barThickness: 18, hoverBackgroundColor: '#4338ca' }] },
      options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { x: { grid: { display: false }, ticks: { maxRotation: 45, minRotation: 45, font: { size: 10 } } }, y: { grid: { color: gridColor }, ticks: { callback: v => v + 'K' } } }
      }
    });
  }

  // World map
  renderMap('worldMap', d.clients_map);

  // Product search
  const ps = document.getElementById('productSearch');
  if (ps) {
    ps.addEventListener('input', () => {
      const q = ps.value.toLowerCase();
      document.querySelectorAll('#productsBody tr').forEach(r => {
        r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }
  return refs;
}

function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
