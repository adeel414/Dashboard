// pages.js — rich, functional renderers for every sidebar destination.
// Each renderer returns HTML. wirePage(page) runs after mount to attach charts / interactivity.
import { ORDERS, CUSTOMERS, PRODUCTS } from '../../data/mock-data.js';

const rand = (a,b)=> Math.round(a + Math.random()*(b-a));
const series = (n,a=20,b=90)=> Array.from({length:n},()=>rand(a,b));
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const AVCOLORS = ['#4f46e5','#0ea5e9','#a855f7','#f59e0b','#16a34a','#ef4444','#06b6d4','#db2777'];

export const PAGE_TITLES = {
  project:'Projects', crm:'CRM', analytics:'Analytics', hrm:'Human Resources',
  'time-tracker':'Time Tracker', hiring:'Hiring', employee:'Employees',
  invoice:'Invoices', email:'Inbox', events:'Events', kanban:'Kanban Board',
  member:'Members', content:'Content', chat:'Chat', social:'Social',
  'file-manager':'Files', calendar:'Calendar', scheduler:'Scheduler',
  landing:'Landing', starter:'Starter', account:'Account',
  notifications:'Notifications', orders:'Orders', customers:'Customers',
};
// Back-compat alias
export const TITLES = PAGE_TITLES;

export function renderGenericPage(page, d){
  const map = {
    notifications:()=>renderNotifications(d.notifications),
    account:renderAccount,
    orders:renderOrders,
    customers:renderCustomers,
    analytics:renderAnalytics,
    crm:renderCRM,
    project:renderProjects,
    hrm:renderHR, employee:renderHR,
    'time-tracker':renderTimeTracker,
    hiring:renderHiring,
    invoice:renderInvoices,
    email:renderEmail,
    events:renderEvents,
    kanban:renderKanban,
    member:renderMembers,
    content:renderContent,
    chat:renderChat,
    social:renderSocial,
    'file-manager':renderFiles,
    calendar:renderCalendar, scheduler:renderCalendar,
    landing:renderLanding,
    starter:renderStarter,
  };
  return (map[page] || (()=>renderFallback(PAGE_TITLES[page]||'Page')))();
}

// ── Wire charts / interactivity after HTML is mounted ───────────
export function wirePage(page){
  const C = window.Chart;
  const grid = getComputedStyle(document.documentElement).getPropertyValue('--line-2') || '#eef2f7';
  if (C){
    const mk = (id, cfg) => { const el=document.getElementById(id); if(el) new C(el, cfg); };
    const line = (labels,data,color='#4f46e5') => ({
      type:'line',
      data:{labels,datasets:[{data,borderColor:color,backgroundColor:color+'22',fill:true,tension:.35,borderWidth:2.5,pointRadius:0,pointHoverRadius:4}]},
      options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,grid:{color:grid}},x:{grid:{display:false}}}}
    });
    const bar = (labels,data,color='#0ea5e9') => ({
      type:'bar',
      data:{labels,datasets:[{data,backgroundColor:color,borderRadius:6}]},
      options:{plugins:{legend:{display:false}},scales:{y:{grid:{color:grid}},x:{grid:{display:false}}}}
    });
    const donut = (labels,data,colors) => ({
      type:'doughnut',
      data:{labels,datasets:[{data,backgroundColor:colors,borderWidth:0,hoverOffset:6}]},
      options:{cutout:'68%',plugins:{legend:{position:'bottom',labels:{usePointStyle:true,boxWidth:8}}}}
    });

    if (page==='analytics'){
      mk('an-visits', line(MONTHS, series(12,200,900)));
      mk('an-sources', donut(['Direct','Organic','Referral','Social'],[38,29,18,15],['#4f46e5','#0ea5e9','#a855f7','#f59e0b']));
      mk('an-devices', bar(['Mobile','Desktop','Tablet','TV'], series(4,20,90),'#a855f7'));
      mk('an-conv', line(DAYS, series(7,2,9),'#16a34a'));
    }
    if (page==='crm'){
      mk('crm-pipeline', bar(['Lead','Contact','Qual','Proposal','Won','Lost'], series(6,10,60),'#4f46e5'));
      mk('crm-deals', line(MONTHS, series(12,10,50),'#f59e0b'));
    }
    if (page==='project'){
      mk('pj-progress', bar(['Alpha','Beta','Gamma','Delta','Omega'], series(5,20,100),'#0ea5e9'));
      mk('pj-burn', line(series(10,1,10).map((_,i)=>'Sp'+(i+1)), series(10,10,80),'#ef4444'));
    }
    if (page==='hrm' || page==='employee'){
      mk('hr-headcount', line(MONTHS, series(12,80,160)));
      mk('hr-dept', donut(['Eng','Design','Sales','Ops','HR'],[42,18,25,10,5],['#4f46e5','#0ea5e9','#a855f7','#f59e0b','#16a34a']));
    }
    if (page==='time-tracker') mk('tt-week', bar(DAYS, series(7,2,10),'#4f46e5'));
    if (page==='hiring') mk('hi-funnel', bar(['Applied','Screen','Interview','Offer','Hired'], [420,180,90,32,18],'#a855f7'));
    if (page==='invoice') mk('in-revenue', line(MONTHS, series(12,3000,12000),'#16a34a'));
    if (page==='social'){
      mk('so-followers', line(MONTHS, series(12,1000,9000),'#4f46e5'));
      mk('so-engage', bar(['FB','IG','X','TT','YT'], series(5,20,100),'#ef4444'));
    }
    if (page==='content') mk('co-views', line(MONTHS, series(12,500,4000),'#f59e0b'));
    if (page==='orders') mk('ord-trend', line(MONTHS, series(12,200,1200),'#4f46e5'));
    if (page==='customers') mk('cus-growth', line(MONTHS, series(12,80,1200),'#0ea5e9'));
  }

  // Universal: search filter in tables
  document.querySelectorAll('[data-search-input]').forEach(inp=>{
    inp.addEventListener('input',()=>{
      const q = inp.value.toLowerCase();
      const scope = inp.closest('[data-search-scope]') || document;
      scope.querySelectorAll('[data-searchable]').forEach(r=>{
        r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  });
  document.querySelectorAll('[data-demo-action]').forEach(btn=>{
    btn.addEventListener('click', ()=> alert((btn.getAttribute('data-demo-action')||'Action')+' (demo)'));
  });
  if (window.lucide) window.lucide.createIcons();
}

// ── Shared helpers ──────────────────────────────────────────────
function head(title, sub, action='+ New'){
  return `<div class="section-head"><div><h3 class="section-title">${title}</h3><p class="section-sub">${sub}</p></div>
    <button class="btn btn-primary btn-sm" data-demo-action="${action}"><i data-lucide="plus" style="width:14px;height:14px"></i> ${action.replace('+ ','')}</button></div>`;
}
function miniKpi(k,v,icon,color='#4f46e5'){
  return `<div class="col-6 col-md-3"><div class="mini-kpi">
    <div class="d-flex justify-content-between align-items-start mb-2">
      <div class="ic" style="background:${color}"><i data-lucide="${icon}" style="width:18px;height:18px"></i></div>
    </div>
    <div class="k">${k}</div><div class="v" style="color:${color}">${v}</div></div></div>`;
}
function chartCard(title, id, h=260, extra=''){
  return `<div class="card-soft card-pad"><div class="d-flex justify-content-between align-items-center mb-2">
    <h6 class="fw-bold m-0">${title}</h6>${extra}</div>
    <div style="height:${h}px"><canvas id="${id}"></canvas></div></div>`;
}
function tblAvatar(name,i){
  const initials = name.split(' ').map(w=>w[0]).slice(0,2).join('');
  return `<span class="tbl-avatar" style="background:linear-gradient(135deg,${AVCOLORS[i%AVCOLORS.length]},${AVCOLORS[(i+3)%AVCOLORS.length]})">${initials}</span>`;
}
function statusBadge(s){
  const key = s.toLowerCase().replace(/\s+/g,'');
  return `<span class="badge-status st-${key}">${s}</span>`;
}

// ── E-commerce: ORDERS ──────────────────────────────────────────
function renderOrders(){
  const rows = ORDERS.map((o,i)=>`
    <tr data-searchable>
      <td class="fw-semibold">${o.id}</td>
      <td><div class="prod-cell"><span class="prod-emoji">${o.thumb}</span><span>${o.product}</span></div></td>
      <td>${o.customer}</td>
      <td>${o.qty}</td>
      <td class="fw-semibold">$${o.price.toLocaleString()}</td>
      <td>${statusBadge(o.status)}</td>
      <td>${statusBadge(o.payment)}</td>
      <td class="text-muted">${o.date}</td>
      <td><button class="btn btn-sm btn-outline-primary" data-demo-action="View order"><i data-lucide="eye" style="width:14px;height:14px"></i></button></td>
    </tr>`).join('');
  const total = ORDERS.reduce((s,o)=>s+o.price,0);
  const delivered = ORDERS.filter(o=>o.status==='Delivered').length;
  const pending = ORDERS.filter(o=>o.status==='Pending'||o.status==='Processing').length;
  return `<div class="row g-3">
    <div class="col-12"><div class="row g-3">
      ${miniKpi('Total Orders', ORDERS.length, 'shopping-bag','#4f46e5')}
      ${miniKpi('Revenue', '$'+total.toLocaleString(),'dollar-sign','#16a34a')}
      ${miniKpi('Delivered', delivered,'check-circle','#0ea5e9')}
      ${miniKpi('Pending', pending,'clock','#f59e0b')}
    </div></div>
    <div class="col-12">${chartCard('Order trend (12mo)','ord-trend',220)}</div>
    <div class="col-12"><div class="card-soft card-pad" data-search-scope>
      ${head('Orders','All customer orders','+ Order')}
      <div class="d-flex gap-2 mb-3 flex-wrap">
        <input class="form-control" style="max-width:280px" placeholder="Search orders…" data-search-input/>
        <select class="form-select" style="max-width:160px"><option>All statuses</option><option>Delivered</option><option>Shipped</option><option>Pending</option></select>
      </div>
      <div class="table-responsive"><table class="table align-middle">
        <thead><tr><th>Order</th><th>Product</th><th>Customer</th><th>Qty</th><th>Total</th><th>Status</th><th>Payment</th><th>Date</th><th></th></tr></thead>
        <tbody>${rows}</tbody></table></div></div></div>
  </div>`;
}

// ── E-commerce: CUSTOMERS ───────────────────────────────────────
function renderCustomers(){
  const rows = CUSTOMERS.map((c,i)=>`
    <tr data-searchable>
      <td><div class="prod-cell">${tblAvatar(c.name,i)}<div><div class="fw-semibold">${c.name}</div><div class="text-muted" style="font-size:.75rem">${c.id}</div></div></div></td>
      <td>${c.email}</td>
      <td>${c.city}</td>
      <td>${c.orders}</td>
      <td class="fw-semibold">$${c.spent.toLocaleString()}</td>
      <td>${statusBadge(c.status)}</td>
      <td class="text-muted">${c.joined}</td>
      <td><button class="btn btn-sm btn-outline-primary" data-demo-action="Message"><i data-lucide="mail" style="width:14px;height:14px"></i></button></td>
    </tr>`).join('');
  const spent = CUSTOMERS.reduce((s,c)=>s+c.spent,0);
  const vip = CUSTOMERS.filter(c=>c.status==='VIP').length;
  return `<div class="row g-3">
    <div class="col-12"><div class="row g-3">
      ${miniKpi('Customers', CUSTOMERS.length,'users','#4f46e5')}
      ${miniKpi('Lifetime Value', '$'+spent.toLocaleString(),'gem','#16a34a')}
      ${miniKpi('VIP Members', vip,'crown','#a855f7')}
      ${miniKpi('Avg. Orders', Math.round(CUSTOMERS.reduce((s,c)=>s+c.orders,0)/CUSTOMERS.length),'repeat','#f59e0b')}
    </div></div>
    <div class="col-12">${chartCard('Customer growth (12mo)','cus-growth',220)}</div>
    <div class="col-12"><div class="card-soft card-pad" data-search-scope>${head('Customers','All registered customers','+ Customer')}
      <input class="form-control mb-3" style="max-width:280px" placeholder="Search customers…" data-search-input/>
      <div class="table-responsive"><table class="table align-middle">
        <thead><tr><th>Customer</th><th>Email</th><th>City</th><th>Orders</th><th>Spent</th><th>Status</th><th>Joined</th><th></th></tr></thead>
        <tbody>${rows}</tbody></table></div></div></div>
  </div>`;
}

// ── Analytics ───────────────────────────────────────────────────
function renderAnalytics(){
  return `<div class="row g-3">
    <div class="col-12"><div class="row g-3">
      ${miniKpi('Sessions','48,203','activity','#4f46e5')}
      ${miniKpi('Users','29,110','users','#0ea5e9')}
      ${miniKpi('Bounce','38.2%','log-out','#f59e0b')}
      ${miniKpi('Avg. Duration','3m 12s','clock','#16a34a')}
    </div></div>
    <div class="col-lg-8">${chartCard('Visits (12mo)','an-visits',280)}</div>
    <div class="col-lg-4">${chartCard('Traffic sources','an-sources',280)}</div>
    <div class="col-lg-7">${chartCard('Devices','an-devices',260)}</div>
    <div class="col-lg-5">${chartCard('Conversion (7d)','an-conv',260)}</div>
  </div>`;
}

// ── CRM ─────────────────────────────────────────────────────────
function renderCRM(){
  const rows = CUSTOMERS.slice(0,10).map((c,i)=>`
    <tr data-searchable><td class="prod-cell">${tblAvatar(c.name,i)}<span class="fw-semibold">${c.name}</span></td><td>${c.email}</td>
    <td>$${c.spent.toLocaleString()}</td><td><span class="chip chip-flat">${['Lead','Contact','Qualified','Proposal','Won'][i%5]}</span></td>
    <td class="text-muted">${rand(1,30)}d ago</td></tr>`).join('');
  return `<div class="row g-3">
    <div class="col-lg-7">${chartCard('Pipeline stages','crm-pipeline',260)}</div>
    <div class="col-lg-5">${chartCard('Deals closed','crm-deals',260)}</div>
    <div class="col-12"><div class="card-soft card-pad" data-search-scope>
      ${head('Contacts','All CRM contacts','+ Contact')}
      <input class="form-control mb-3" style="max-width:280px" placeholder="Search contacts…" data-search-input/>
      <div class="table-responsive"><table class="table align-middle">
        <thead><tr><th>Name</th><th>Email</th><th>Value</th><th>Stage</th><th>Updated</th></tr></thead>
        <tbody>${rows}</tbody></table></div></div></div>
  </div>`;
}

// ── Projects ────────────────────────────────────────────────────
function renderProjects(){
  const cards = ['Alpha','Beta','Gamma','Delta','Omega','Sigma'].map((n,i)=>{const p=rand(20,95);return `
    <div class="col-md-4"><div class="card-soft card-pad">
      <div class="d-flex justify-content-between align-items-center"><h6 class="fw-bold mb-0">Project ${n}</h6><span class="chip ${p>60?'chip-up':'chip-warn'}">${p}%</span></div>
      <p class="text-muted small mb-2 mt-1">${rand(4,20)} tasks · ${rand(2,8)} members</p>
      <div class="progress" style="height:7px;border-radius:99px"><div class="progress-bar" style="width:${p}%;background:${AVCOLORS[i%AVCOLORS.length]}"></div></div>
    </div></div>`}).join('');
  return `<div class="row g-3">
    <div class="col-lg-7">${chartCard('Project progress','pj-progress',260)}</div>
    <div class="col-lg-5">${chartCard('Sprint burndown','pj-burn',260)}</div>
    <div class="col-12"><div class="card-soft card-pad">${head('Projects','All active projects','+ Project')}
      <div class="row g-3">${cards}</div></div></div></div>`;
}

// ── HR ──────────────────────────────────────────────────────────
function renderHR(){
  const roles=['Engineer','Designer','Sales','PM','HR'];
  const rows = CUSTOMERS.slice(0,10).map((c,i)=>`
    <tr data-searchable><td class="prod-cell">${tblAvatar(c.name,i)}<span class="fw-semibold">${c.name}</span></td>
    <td>${roles[i%5]}</td><td>$${rand(3,12)}k</td><td>${statusBadge('Active')}</td></tr>`).join('');
  return `<div class="row g-3">
    <div class="col-12"><div class="row g-3">${miniKpi('Headcount','142','users','#4f46e5')}${miniKpi('Open roles','8','user-plus','#f59e0b')}${miniKpi('Payroll','$482k','wallet','#16a34a')}${miniKpi('Attrition','3.1%','trending-down','#ef4444')}</div></div>
    <div class="col-lg-7">${chartCard('Headcount trend','hr-headcount',260)}</div>
    <div class="col-lg-5">${chartCard('By department','hr-dept',260)}</div>
    <div class="col-12"><div class="card-soft card-pad" data-search-scope>${head('Employees','Team directory','+ Hire')}
      <input class="form-control mb-3" style="max-width:280px" placeholder="Search employees…" data-search-input/>
      <div class="table-responsive"><table class="table align-middle">
        <thead><tr><th>Name</th><th>Role</th><th>Salary</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody></table></div></div></div>
  </div>`;
}

// ── Time Tracker ────────────────────────────────────────────────
function renderTimeTracker(){
  const rows = Array.from({length:6}).map((_,i)=>`
    <tr><td>Task ${i+1}</td><td>${rand(1,8)}h ${rand(0,59)}m</td><td>${statusBadge(['Processing','Delivered','Pending'][i%3])}</td>
    <td><button class="btn btn-sm btn-outline-primary" data-demo-action="Toggle timer"><i data-lucide="play" style="width:14px;height:14px"></i></button></td></tr>`).join('');
  return `<div class="row g-3">
    <div class="col-lg-7">${chartCard('This week (hours)','tt-week',260)}</div>
    <div class="col-lg-5"><div class="card-soft card-pad text-center">
      <h6 class="fw-bold">Current timer</h6>
      <div class="display-5 fw-bold my-2" style="font-variant-numeric:tabular-nums">01:24:37</div>
      <p class="text-muted small">Building dashboard</p>
      <button class="btn btn-primary btn-sm me-2" data-demo-action="Start">Start</button>
      <button class="btn btn-outline-secondary btn-sm" data-demo-action="Stop">Stop</button>
    </div></div>
    <div class="col-12"><div class="card-soft card-pad">${head('Tasks','Recent tracked tasks','+ Task')}
      <div class="table-responsive"><table class="table align-middle"><thead><tr><th>Task</th><th>Time</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows}</tbody></table></div></div></div>
  </div>`;
}

// ── Hiring ──────────────────────────────────────────────────────
function renderHiring(){
  const roles = ['Frontend Engineer','Backend Engineer','Product Designer','Project Manager','Sales Rep','Data Analyst'];
  const cards = roles.map((r,i)=>`<div class="col-md-4"><div class="card-soft card-pad">
    <div class="d-flex justify-content-between"><h6 class="fw-bold">${r}</h6><span class="chip chip-flat">${rand(5,60)}</span></div>
    <p class="text-muted small">applicants · ${['Remote','On-site','Hybrid'][i%3]}</p>
    <button class="btn btn-sm btn-outline-primary" data-demo-action="View role">View pipeline</button></div></div>`).join('');
  return `<div class="row g-3">
    <div class="col-12">${chartCard('Hiring funnel','hi-funnel',260)}</div>
    <div class="col-12"><div class="card-soft card-pad">${head('Open roles','Track your pipeline','+ Role')}<div class="row g-3">${cards}</div></div></div>
  </div>`;
}

// ── Invoices ────────────────────────────────────────────────────
function renderInvoices(){
  const rows = Array.from({length:12}).map((_,i)=>{const c=CUSTOMERS[i%CUSTOMERS.length];return `<tr data-searchable>
    <td class="fw-semibold">#INV-${2000+i}</td><td>${c.name}</td><td>$${rand(200,9000).toLocaleString()}</td>
    <td>${statusBadge(i%3?'Paid':'Pending')}</td>
    <td class="text-muted">Jul ${rand(1,17)}, 2026</td>
    <td><button class="btn btn-sm btn-outline-primary" data-demo-action="Download PDF"><i data-lucide="download" style="width:14px;height:14px"></i> PDF</button></td></tr>`}).join('');
  return `<div class="row g-3">
    <div class="col-12">${chartCard('Revenue (12mo)','in-revenue',260)}</div>
    <div class="col-12"><div class="card-soft card-pad" data-search-scope>${head('Invoices','All issued invoices','+ Invoice')}
      <input class="form-control mb-3" style="max-width:280px" placeholder="Search invoices…" data-search-input/>
      <div class="table-responsive"><table class="table align-middle">
        <thead><tr><th>#</th><th>Client</th><th>Amount</th><th>Status</th><th>Date</th><th></th></tr></thead>
        <tbody>${rows}</tbody></table></div></div></div>
  </div>`;
}

// ── Email ───────────────────────────────────────────────────────
function renderEmail(){
  const list = CUSTOMERS.slice(0,10).map((c,i)=>`
    <div class="d-flex gap-3 p-3 border-bottom" data-searchable style="cursor:pointer">
      ${tblAvatar(c.name,i)}
      <div class="flex-1 min-w-0"><div class="d-flex justify-content-between"><b class="small">${c.name}</b><small class="text-muted">${rand(1,23)}h</small></div>
      <div class="small text-muted text-truncate">Re: Your recent order — thank you for shopping with us!</div></div></div>`).join('');
  return `<div class="row g-3">
    <div class="col-md-4"><div class="card-soft" data-search-scope>
      <div class="p-3 border-bottom"><input class="form-control" placeholder="Search inbox…" data-search-input/></div>
      ${list}</div></div>
    <div class="col-md-8"><div class="card-soft card-pad">
      <h5 class="fw-bold">Welcome to Adeel</h5>
      <p class="text-muted small">From ${CUSTOMERS[0].email} · Jul 17, 2026</p>
      <p>Hi Captain,</p><p>Your dashboard is ready. This is a demo message showing how emails render inside the mail module. All actions are wired but non-persistent.</p>
      <button class="btn btn-primary btn-sm me-2" data-demo-action="Reply">Reply</button>
      <button class="btn btn-outline-secondary btn-sm" data-demo-action="Archive">Archive</button>
    </div></div></div>`;
}

// ── Events ──────────────────────────────────────────────────────
function renderEvents(){
  const names=['Summer Sale Launch','Product Webinar','Team Meetup','Q3 Strategy','Vendor Expo','Holiday Kickoff'];
  const events = names.map((n,i)=>`
    <div class="col-md-4"><div class="card-soft card-pad">
      <div class="chip chip-flat mb-2">Jul ${rand(18,30)}</div>
      <h6 class="fw-bold">${n}</h6>
      <p class="text-muted small mb-2">${['Conference','Webinar','Meetup','Launch'][i%4]} · Online</p>
      <button class="btn btn-sm btn-outline-primary" data-demo-action="RSVP">RSVP</button></div></div>`).join('');
  return `<div class="card-soft card-pad">${head('Events','Upcoming & past events','+ Event')}<div class="row g-3">${events}</div></div>`;
}

// ── Kanban ──────────────────────────────────────────────────────
function renderKanban(){
  const cols = [['To Do','#4f46e5'],['In Progress','#f59e0b'],['Review','#a855f7'],['Done','#16a34a']];
  return `<div class="row g-3">${cols.map(([n,c])=>`
    <div class="col-md-3"><div class="card-soft card-pad" style="min-height:400px">
      <div class="d-flex justify-content-between mb-3"><b style="color:${c}">${n}</b><span class="chip chip-flat">${rand(2,7)}</span></div>
      ${Array.from({length:rand(2,4)}).map((_,i)=>`
        <div class="p-2 mb-2 rounded-3" style="background:var(--line-2);border-left:3px solid ${c}">
          <div class="small fw-semibold">Task ${i+1}</div>
          <div class="text-muted small">${rand(1,8)}h · @adeel</div></div>`).join('')}
      <button class="btn btn-sm btn-outline-primary w-100" data-demo-action="Add card">+ Add</button>
    </div></div>`).join('')}</div>`;
}

// ── Members ─────────────────────────────────────────────────────
function renderMembers(){
  const cards = CUSTOMERS.slice(0,8).map((c,i)=>`
    <div class="col-md-3"><div class="card-soft card-pad text-center">
      <span class="tbl-avatar mx-auto mb-2" style="width:56px;height:56px;font-size:1.1rem;background:linear-gradient(135deg,${AVCOLORS[i%AVCOLORS.length]},${AVCOLORS[(i+2)%AVCOLORS.length]})">${c.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</span>
      <b class="d-block">${c.name}</b><p class="text-muted small mb-2">${['Admin','Editor','Viewer'][i%3]}</p>
      <button class="btn btn-sm btn-outline-primary" data-demo-action="Message">Message</button></div></div>`).join('');
  return `<div class="card-soft card-pad">${head('Members','Team & workspace members','+ Invite')}<div class="row g-3">${cards}</div></div>`;
}

// ── Content ─────────────────────────────────────────────────────
function renderContent(){
  const titles=['Top 10 Interior Trends','How to Style a Sofa','Behind the Scenes','New Arrivals Guide','Sustainability Report','Vendor Spotlight','Care & Maintenance','Seasonal Lookbook'];
  const rows = titles.map((t,i)=>`<tr data-searchable>
    <td class="fw-semibold">${t}</td><td>${statusBadge(['Pending','Delivered','Processing'][i%3]==='Delivered'?'Published':['Draft','Published','Scheduled'][i%3])}</td>
    <td>${rand(100,5000).toLocaleString()} views</td><td class="text-muted">${rand(1,20)}d ago</td></tr>`).join('');
  return `<div class="row g-3">
    <div class="col-12">${chartCard('Views (12mo)','co-views',260)}</div>
    <div class="col-12"><div class="card-soft card-pad" data-search-scope>${head('Content','Blog posts & pages','+ Post')}
      <input class="form-control mb-3" style="max-width:280px" placeholder="Search content…" data-search-input/>
      <div class="table-responsive"><table class="table align-middle"><thead><tr><th>Title</th><th>Status</th><th>Views</th><th>Updated</th></tr></thead>
      <tbody>${rows}</tbody></table></div></div></div></div>`;
}

// ── Chat ────────────────────────────────────────────────────────
function renderChat(){
  const list = CUSTOMERS.slice(0,6).map((c,i)=>`<div class="d-flex gap-2 p-2 border-bottom" style="cursor:pointer">
    ${tblAvatar(c.name,i)}
    <div class="flex-1 min-w-0"><b class="small">${c.name}</b><div class="text-muted small text-truncate">Message preview ${i+1}…</div></div></div>`).join('');
  return `<div class="row g-3">
    <div class="col-md-4"><div class="card-soft">${list}</div></div>
    <div class="col-md-8"><div class="card-soft card-pad d-flex flex-column" style="min-height:500px">
      <div class="flex-1">
        <div class="mb-2"><span class="badge bg-light text-dark">${CUSTOMERS[0].name} · 10:22</span><div class="p-2 mt-1 rounded-3" style="background:var(--line-2);max-width:70%">Hey! How's the dashboard?</div></div>
        <div class="mb-2 text-end"><span class="badge bg-light text-dark">You · 10:24</span><div class="p-2 mt-1 rounded-3 ms-auto" style="background:#4f46e5;color:#fff;max-width:70%">Looking great! 🎉</div></div>
      </div>
      <form class="d-flex gap-2 mt-3" onsubmit="event.preventDefault();this.reset();alert('Sent (demo)')">
        <input class="form-control" placeholder="Type a message…"/>
        <button class="btn btn-primary">Send</button></form>
    </div></div></div>`;
}

// ── Social ──────────────────────────────────────────────────────
function renderSocial(){
  return `<div class="row g-3">
    <div class="col-12"><div class="row g-3">${miniKpi('Followers','128k','users','#4f46e5')}${miniKpi('Reach','482k','radio','#0ea5e9')}${miniKpi('Engagement','6.4%','heart','#a855f7')}${miniKpi('Posts','142','image','#f59e0b')}</div></div>
    <div class="col-lg-7">${chartCard('Follower growth','so-followers',260)}</div>
    <div class="col-lg-5">${chartCard('Engagement by platform','so-engage',260)}</div>
  </div>`;
}

// ── Files ───────────────────────────────────────────────────────
function renderFiles(){
  const files = [['Report.pdf','📄'],['Design.fig','🎨'],['Photo.jpg','🖼️'],['Video.mp4','🎬'],['Notes.md','📝'],['Backup.zip','🗜️'],['Slides.pptx','📊'],['Data.csv','📈']];
  return `<div class="card-soft card-pad">${head('Files','Manage all uploads','Upload')}
    <div class="row g-3">${files.map(([f,e])=>`<div class="col-6 col-md-3"><div class="p-3 rounded-3 text-center" style="background:var(--line-2)">
      <div style="font-size:34px">${e}</div><div class="small fw-semibold text-truncate">${f}</div>
      <div class="text-muted small">${rand(20,900)} KB</div></div></div>`).join('')}</div></div>`;
}

// ── Calendar ────────────────────────────────────────────────────
function renderCalendar(){
  const days = Array.from({length:35},(_,i)=>i-2);
  return `<div class="card-soft card-pad">${head('Calendar','July 2026','+ Event')}
    <div class="d-grid" style="grid-template-columns:repeat(7,1fr);gap:6px">
      ${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<div class="text-muted small text-center fw-bold">${d}</div>`).join('')}
      ${days.map(n=>{
        const valid = n>0 && n<=31;
        const has = valid && [3,8,15,17,22,28].includes(n);
        return `<div class="p-2 rounded-3 text-center" style="background:${has?'var(--brand-soft)':'var(--line-2)'};min-height:64px;color:${valid?'var(--ink)':'var(--faint)'}">
          <div class="small fw-semibold">${valid?n:''}</div>${has?'<div class="event-indicator"><span class="event-chip chip chip-flat">Event</span><span class="event-dot"></span></div>':''}</div>`;
      }).join('')}
    </div></div>`;
}

// ── Landing / Starter ───────────────────────────────────────────
function renderLanding(){
  return `<div class="card-soft card-pad text-center" style="padding:70px 20px">
    <div class="splash-mark mx-auto mb-3" style="animation:none"><i data-lucide="layout-dashboard"></i></div>
    <h1 class="fw-bold display-5">Adeel Admin</h1>
    <p class="text-muted">A pixel-close, fully functional dashboard demo — built with HTML5, Bootstrap 5 &amp; vanilla ES modules.</p>
    <a class="btn btn-primary btn-lg mt-2" href="?page=dashboard">Open dashboard →</a></div>`;
}
function renderStarter(){
  return `<div class="card-soft card-pad"><h3 class="section-title">Starter</h3>
  <p class="text-muted">Blank starter page. Use this as a template for new modules.</p>
  <div class="row g-3 mt-1">${['Total','Active','Pending','Completed'].map((k,i)=>miniKpi(k,rand(100,999),['box','activity','clock','check'][i],AVCOLORS[i])).join('')}</div></div>`;
}

// ── Notifications / Account ─────────────────────────────────────
function renderNotifications(list){
  const all = list.concat(list.map(n=>({...n,time:'yesterday'})));
  return `<div class="card-soft card-pad">
    <h3 class="section-title mb-3">All Notifications</h3>
    ${all.map(n => `
      <div class="activity">
        <div class="ic"><i data-lucide="${n.icon||'bell'}"></i></div>
        <div class="flex-1 min-w-0"><h6>${n.title}</h6><p>Automated notification for demo purposes.</p></div>
        <div class="time">${n.time}</div>
      </div>`).join('')}
  </div>`;
}

function renderAccount(){
  return `<div class="row g-3"><div class="col-lg-8"><div class="card-soft card-pad">
    <h3 class="section-title mb-3">Account Settings</h3>
    <div class="d-flex align-items-center gap-3 mb-4">
      <span class="avatar" style="width:66px;height:66px;background:linear-gradient(135deg,#4f46e5,#a855f7)"></span>
      <div><div class="fw-bold fs-5">Adeel Captain</div><div class="text-muted small">admin@adeel.app</div></div>
      <button class="btn btn-sm btn-outline-primary ms-auto" data-demo-action="Change photo">Change photo</button>
    </div>
    <form onsubmit="event.preventDefault();alert('Saved (demo)')">
      <div class="row g-3">
        <div class="col-md-6"><label class="form-label small fw-semibold">Full name</label><input class="form-control" value="Adeel Captain"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Email</label><input class="form-control" type="email" value="admin@adeel.app"/></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Timezone</label><select class="form-select"><option>UTC</option><option>PKT</option><option>EST</option></select></div>
        <div class="col-md-6"><label class="form-label small fw-semibold">Role</label><input class="form-control" value="Administrator" disabled/></div>
      </div>
      <button class="btn btn-primary mt-3">Save changes</button>
    </form>
  </div></div>
  <div class="col-lg-4"><div class="card-soft card-pad">
    <h6 class="fw-bold mb-3">Preferences</h6>
    <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox" checked/><label class="form-check-label small">Email notifications</label></div>
    <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox" checked/><label class="form-check-label small">Product updates</label></div>
    <div class="form-check form-switch mb-2"><input class="form-check-input" type="checkbox"/><label class="form-check-label small">Weekly digest</label></div>
  </div></div></div>`;
}

function renderFallback(title){
  return `<div class="card-soft card-pad">${head(title,'Module overview','+ New')}
    <div class="row g-3">${['Total','Active','Pending','Completed'].map((k,i)=>miniKpi(k,rand(100,999),['box','activity','clock','check-circle'][i],AVCOLORS[i])).join('')}</div></div>`;
}
