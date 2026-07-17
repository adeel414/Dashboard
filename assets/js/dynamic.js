// dynamic.js — makes the dashboard feel live: ticking stats, dropdown-driven
// chart data swaps, refresh, and a simulated new-order stream.
import { DASHBOARD } from '../../data/mock-data.js';

// ---- Datasets for the "Last month / This month / Last quarter" swap ----
const REV_SETS = {
  'Last month': DASHBOARD.revenue,
  'This month': {
    labels: DASHBOARD.revenue.labels,
    this_year: DASHBOARD.revenue.this_year.map(v => Math.round(v*1.12)),
    last_year: DASHBOARD.revenue.last_year.map(v => Math.round(v*1.05)),
    delta: '+8.42%'
  },
  'Last quarter': {
    labels: ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'],
    this_year: [180,205,220,240,215,260,275,290,270,310,325,340],
    last_year: [160,175,190,205,200,225,240,250,245,270,285,295],
    delta: '+11.06%'
  },
};

const ACT_SETS = {
  'Last month': DASHBOARD.activities,
  'This week': DASHBOARD.activities.slice(0,3),
};

let revChart, marketChart, clientsChart;

export function attachDynamic({ chartsRef }) {
  ({ revChart, marketChart, clientsChart } = chartsRef);

  // Revenue dropdown
  const revSelect = document.querySelector('.card-soft .section-head + div select, .card-soft select');
  document.querySelectorAll('select.form-select-sm').forEach(sel => {
    if ([...sel.options].some(o => o.text === 'Last month')) {
      sel.addEventListener('change', () => {
        const key = sel.value;
        if (REV_SETS[key] && revChart) {
          const set = REV_SETS[key];
          revChart.data.labels = set.labels;
          revChart.data.datasets[0].data = set.this_year;
          revChart.data.datasets[1].data = set.last_year;
          revChart.update();
          const chip = sel.parentElement.querySelector('.chip');
          if (chip) chip.textContent = '▲ ' + set.delta;
        }
        if (ACT_SETS[key]) renderActivitiesInto(ACT_SETS[key]);
      });
    }
  });

  // Live-tick stats every 4s
  setInterval(tickStats, 4000);

  // Simulated incoming orders every 12s
  setInterval(simulateNewOrder, 12000);

  // Refresh button
  addRefreshButton();
}

function tickStats() {
  const jitter = (v, pct=0.02) => v * (1 + (Math.random()-0.5)*pct*2);
  const rows = document.querySelectorAll('.stat-row .stat-val');
  if (rows[0]) rows[0].textContent = Math.round(jitter(2110,0.01)).toLocaleString();
  if (rows[2]) rows[2].textContent = Math.round(jitter(1124,0.008)).toLocaleString();

  // Monthly earnings value
  const mv = document.querySelector('#mEarnChart')?.closest('.stat-card')?.querySelector('.value');
  if (mv) mv.textContent = '$' + Math.round(jitter(25049,0.003)).toLocaleString();

  // Pulse animation
  document.querySelectorAll('.value, .stat-val').forEach(el => {
    el.style.transition = 'color .3s';
    el.style.color = '#2563eb';
    setTimeout(() => el.style.color = '', 300);
  });
}

const NEW_ORDERS = [
  {name:'Fresh Wooden Pizza', price:389, thumb:'🍕'},
  {name:'Handmade Cotton Bag', price:212, thumb:'👜'},
  {name:'Sleek Steel Watch', price:640, thumb:'⌚'},
  {name:'Refined Plastic Lamp', price:129, thumb:'💡'},
  {name:'Gorgeous Rubber Ball', price:75, thumb:'⚽'},
];

function simulateNewOrder(){
  const list = document.querySelector('.orders-list');
  if (!list) return;
  const o = NEW_ORDERS[Math.floor(Math.random()*NEW_ORDERS.length)];
  const el = document.createElement('div');
  el.className = 'order-row';
  el.setAttribute('data-searchable','');
  el.style.opacity = '0';
  el.style.transform = 'translateY(-6px)';
  el.style.transition = 'all .35s';
  el.innerHTML = `
    <div class="order-thumb d-grid" style="place-items:center;font-size:20px">${o.thumb}</div>
    <div class="flex-1 min-w-0"><p class="order-name text-truncate">${o.name} <span class="chip chip-up ms-1">new</span></p><div class="order-price">$${o.price}</div></div>
    <button class="kebab" aria-label="Order actions">›</button>`;
  list.prepend(el);
  requestAnimationFrame(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; });
  // Cap length
  while (list.children.length > 12) list.removeChild(list.lastChild);
  // Bump orders count
  const cnt = document.querySelector('.card-soft .small strong');
  if (cnt) cnt.textContent = (parseInt(cnt.textContent,10) + 1);
  if (window.lucide) window.lucide.createIcons();
}

function renderActivitiesInto(list) {
  const container = [...document.querySelectorAll('.card-soft')].find(c => c.querySelector('.activity'));
  if (!container) return;
  container.querySelectorAll('.activity').forEach(n => n.remove());
  const head = container.querySelector('.section-head');
  list.forEach(a => {
    const div = document.createElement('div');
    div.className = 'activity';
    div.innerHTML = `<div class="ic">•</div>
      <div class="flex-1 min-w-0"><h6>${a.title}</h6><p>${a.text}</p></div>
      <div class="time">${a.time}</div>`;
    container.appendChild(div);
  });
  if (window.lucide) window.lucide.createIcons();
}

function addRefreshButton(){
  const header = document.querySelector('.header-inner');
  if (!header || document.getElementById('refreshBtn')) return;
  const btn = document.createElement('button');
  btn.id = 'refreshBtn';
  btn.className = 'icon-btn';
  btn.setAttribute('aria-label','Refresh');
  btn.innerHTML = '<i data-lucide="refresh-cw"></i>';
  const themeBtn = document.getElementById('themeToggle');
  themeBtn?.parentElement?.insertBefore(btn, themeBtn);
  btn.addEventListener('click', () => {
    btn.style.transition = 'transform .6s';
    btn.style.transform = 'rotate(360deg)';
    setTimeout(() => btn.style.transform = '', 650);
    tickStats();
    // Reshuffle revenue slightly
    if (revChart){
      revChart.data.datasets[0].data = revChart.data.datasets[0].data.map(v => Math.max(20, Math.round(v * (0.9 + Math.random()*0.2))));
      revChart.update();
    }
  });
  if (window.lucide) window.lucide.createIcons();
}
