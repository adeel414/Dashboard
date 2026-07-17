// Mock data shaped like a future Laravel API response (snake_case keys).
// Expanded with realistic dummy data for a professional demo.

export const NAV = [
  { group: 'Homepage', items: [
    { id:'ecommerce', icon:'shopping-cart', label:'E-commerce', href:'?page=ecommerce', active:true,
      children:[
        { label:'Overview',  href:'?page=ecommerce', page:'ecommerce' },
        { label:'Orders',    href:'?page=orders',    page:'orders' },
        { label:'Customers', href:'?page=customers', page:'customers' },
      ] },
    { id:'project', icon:'folder-kanban', label:'Project', href:'?page=project', badge:'New' },
    { id:'crm', icon:'users', label:'CRM', href:'?page=crm' },
    { id:'analytics', icon:'bar-chart-3', label:'Analytics', href:'?page=analytics' },
    { id:'hrm', icon:'briefcase', label:'HRM', href:'?page=hrm' },
    { id:'time-tracker', icon:'timer', label:'Time Tracker', href:'?page=time-tracker' },
    { id:'hiring', icon:'user-plus', label:'Hiring', href:'?page=hiring' },
    { id:'employee', icon:'id-card', label:'Employee', href:'?page=employee' },
  ]},
  { group: 'Apps', items: [
    { id:'invoice', icon:'file-text', label:'Invoice', href:'?page=invoice' },
    { id:'email', icon:'mail', label:'E-mail', href:'?page=email' },
    { id:'events', icon:'calendar', label:'Events', href:'?page=events' },
    { id:'kanban', icon:'kanban-square', label:'Kanban', href:'?page=kanban' },
    { id:'member', icon:'users-2', label:'Member', href:'?page=member' },
    { id:'content', icon:'layout-template', label:'Content', href:'?page=content' },
    { id:'chat', icon:'message-square', label:'Chat', href:'?page=chat', badge:'3' },
    { id:'social', icon:'share-2', label:'Social', href:'?page=social' },
    { id:'file-manager', icon:'folder', label:'File manager', href:'?page=file-manager' },
    { id:'calendar', icon:'calendar-days', label:'Calendar', href:'?page=calendar' },
  ]},
  { group: 'Pages', items: [
    { id:'landing', icon:'layout', label:'Landing', href:'?page=landing' },
    { id:'starter', icon:'rocket', label:'Starter', href:'?page=starter' },
    { id:'account', icon:'user', label:'Account', href:'?page=account' },
    { id:'notifications', icon:'bell', label:'Notifications', href:'?page=notifications' },
  ]},
];

// ─── Helpers to fabricate realistic dummy datasets ──────────────────────────
const FIRST = ['Emma','Liam','Olivia','Noah','Ava','Ethan','Sophia','Mason','Isabella','Lucas',
  'Mia','Aiden','Amelia','James','Harper','Benjamin','Evelyn','Elijah','Abigail','Zayn',
  'Aisha','Omar','Fatima','Hassan','Layla','Yusuf','Zara','Ali','Mariam','Bilal'];
const LAST = ['Carter','Bennett','Reyes','Ford','Nguyen','Silva','Khan','Rossi','Novak','Haruto',
  'Adeyemi','Mendez','Okafor','Petrov','Santos','Wagner','Kapoor','Fischer','Costa','Ahmed'];
const CITIES = ['New York','London','Berlin','Dubai','Tokyo','Toronto','Sydney','Paris','Lahore','Mumbai',
  'Singapore','Amsterdam','Madrid','São Paulo','Cairo','Lagos','Seoul','Istanbul'];
const rnd = (a,b) => Math.floor(a + Math.random()*(b-a+1));
const pick = arr => arr[rnd(0,arr.length-1)];
const money = (a,b) => rnd(a,b);
const nameGen = () => `${pick(FIRST)} ${pick(LAST)}`;

const PRODUCT_NAMES = [
  'Shanty Cotton Seat','Practical Soft Couch','Rustic Rubber Chair','Ergonomic Oak Desk',
  'Unbranded Metal Sofa','Intelligent Soft Sofa','Gorgeous Wooden Table','Refined Steel Keyboard',
  'Handmade Plastic Lamp','Rustic Bronze Shelf','Sleek Linen Curtain','Tasty Ceramic Vase',
  'Modern Glass Cabinet','Vintage Leather Stool','Smart LED Panel','Cozy Wool Rug',
];
const EMOJIS = ['🪑','🛋️','🪑','🪵','🛋️','🛋️','🪵','⌨️','💡','📦','🪟','🏺','🗄️','🪑','💡','🧶'];

// ─── Products (expanded) ─────────────────────────────────────────────────────
export const PRODUCTS = PRODUCT_NAMES.map((name, i) => ({
  id: 'PRD-' + (1001 + i),
  name,
  category: pick(['Furniture','Lighting','Decor','Office','Textile']),
  vendors: rnd(2, 6),
  margin: money(99, 999),
  price: money(49, 1200),
  stock: rnd(0, 480),
  sold: money(4110, 29536),
  rating: (Math.random() * 1.5 + 3.5).toFixed(1),
  thumb: EMOJIS[i % EMOJIS.length],
}));

// ─── Orders (expanded, 24 rows) ─────────────────────────────────────────────
const ORDER_STATUSES = ['Delivered','Shipped','Processing','Pending','Cancelled'];
export const ORDERS = Array.from({ length: 24 }, (_, i) => {
  const p = pick(PRODUCTS);
  const qty = rnd(1, 4);
  return {
    id: '#ORD-' + (10820 + i),
    customer: nameGen(),
    product: p.name,
    thumb: p.thumb,
    qty,
    price: p.price * qty,
    status: pick(ORDER_STATUSES),
    payment: pick(['Paid','Paid','Paid','Refunded','Pending']),
    date: `Jul ${rnd(1, 17)}, 2026`,
    channel: pick(['Web','Mobile App','Marketplace','In-store']),
  };
});

// Small preview list for the greeting card
export const ORDER_PREVIEW = ORDERS.slice(0, 6).map(o => ({
  name: o.product, price: o.price, thumb: o.thumb,
}));

// ─── Customers (expanded, 18 rows) ──────────────────────────────────────────
export const CUSTOMERS = Array.from({ length: 18 }, (_, i) => {
  const name = nameGen();
  const orders = rnd(1, 62);
  return {
    id: 'CUS-' + (5001 + i),
    name,
    email: name.toLowerCase().replace(/[^a-z]/g, '.') + '@mail.com',
    city: pick(CITIES),
    orders,
    spent: orders * money(40, 320),
    status: pick(['Active','Active','Active','VIP','Inactive']),
    joined: `${pick(['Jan','Feb','Mar','Apr','May','Jun'])} 2026`,
  };
});

export const DASHBOARD = {
  date_label: 'Friday, Jul 17, 2026',
  greeting: 'Good morning, Adeel!',
  stats: [
    { icon:'user-round',   value:'12,486', label:'Visitors',    delta:'+8.2%',  trend:'up' },
    { icon:'wallet',       value:'$8.2M',  label:'Earnings',    delta:'+12.4%', trend:'up' },
    { icon:'shopping-bag', value:'1,124',  label:'Orders',      delta:'-2.1%',  trend:'down' },
    { icon:'percent',      value:'4.6%',   label:'Conv. Rate',  delta:'+0.8%',  trend:'up' },
  ],
  kpi_cards: [
    { icon:'dollar-sign', label:'Total Revenue',   value:'$248,920', delta:'+12.4%', trend:'up',   spark:[12,18,15,22,20,26,24,30], color:'#4f46e5' },
    { icon:'shopping-bag',label:'Total Orders',    value:'8,642',    delta:'+6.1%',  trend:'up',   spark:[8,10,9,12,11,14,13,16],   color:'#0ea5e9' },
    { icon:'users',       label:'New Customers',   value:'1,204',    delta:'+9.3%',  trend:'up',   spark:[4,6,5,8,7,10,9,12],       color:'#22c55e' },
    { icon:'rotate-ccw',  label:'Refund Rate',     value:'1.8%',     delta:'-0.4%',  trend:'down', spark:[6,5,6,4,5,3,4,2],         color:'#f59e0b' },
  ],
  orders_count: 16,
  orders: ORDER_PREVIEW,
  monthly_earnings:{ value:'$25,049', delta:'+4.33%', trend:'up', label:'vs last month', spark:[8,12,10,14,11,16,13,18,15,22,20,26] },
  visitor_value:{ value:'$63.02', delta:'-1.03%', trend:'down', label:'vs last month', spark:[6,10,7,12,9,14,11,8,13,10,15,12] },
  revenue:{
    labels:['Jul 03','Jul 04','Jul 05','Jul 06','Jul 07','Jul 08','Jul 09','Jul 10','Jul 11','Jul 12','Jul 13','Jul 14','Jul 15','Jul 16','Jul 17'],
    this_year:[42,50,48,58,72,55,60,52,64,58,74,55,60,58,62],
    last_year:[38,44,42,48,50,52,55,48,52,55,58,50,54,52,55],
    delta:'+6.19%'
  },
  products: PRODUCTS,
  market_share:{
    total:'$6,322.32',
    slices:[
      { label:'Direct Sales', value:29.7, delta:'+6.01%', trend:'up',   color:'#4f46e5' },
      { label:'Marketplace',  value:31.9, delta:'+4.12%', trend:'up',   color:'#0ea5e9' },
      { label:'Affiliate',    value:23.0, delta:'-3.91%', trend:'down', color:'#a855f7' },
      { label:'Referral',     value:14.4, delta:'+0.01%', trend:'up',   color:'#f59e0b' },
    ]
  },
  clients_map:[
    { country:'United States', code:'USA', count:44000, lat:39, lng:-98 },
    { country:'Brazil', code:'BRA', count:22000, lat:-14, lng:-51 },
    { country:'India', code:'IND', count:38000, lat:22, lng:79 },
    { country:'China', code:'CHN', count:35000, lat:35, lng:104 },
    { country:'Russia', code:'RUS', count:19000, lat:61, lng:105 },
    { country:'Australia', code:'AUS', count:11000, lat:-25, lng:133 },
    { country:'Egypt', code:'EGY', count:27000, lat:26, lng:30 },
    { country:'Nigeria', code:'NGA', count:14000, lat:9, lng:8 },
    { country:'Japan', code:'JPN', count:44000, lat:36, lng:138 },
    { country:'Greenland', code:'GRL', count:41000, lat:71, lng:-42 },
    { country:'Angola', code:'AGO', count:13000, lat:-11, lng:17 },
    { country:'Colombia', code:'COL', count:11000, lat:4, lng:-72 },
    { country:'Finland', code:'FIN', count:7000, lat:61, lng:25 },
  ],
  storage:[
    { label:'Bed', value:35, color:'#4f46e5' },
    { label:'Table', value:22, color:'#0ea5e9' },
    { label:'Couch', value:18, color:'#a855f7' },
    { label:'Unoccupied', value:25, color:'#e2e8f0' },
  ],
  activities:[
    { icon:'dollar-sign', title:'An item was sold', text:'See, track and monitor product purchase details based on user visits and engagement on-site.', time:'2s ago' },
    { icon:'package', title:'Product out on the Amazon Market', text:'Organize your inventory, track and monitor the availability of products on your site and marketplaces.', time:'5m ago' },
    { icon:'life-buoy', title:'You responded to a support ticket from Jonah Simson', text:'Get updates on resolved and unresolved support tickets all at once.', time:'2h ago' },
    { icon:'megaphone', title:'Sale on the summer collection has started', text:'Monitor all your sales products for a better overview on how your seasonal campaigns perform.', time:'2h ago' },
    { icon:'shopping-cart', title:'A distributor sold an item', text:'Keep track of redistributed products for a passive view of your extended sales network.', time:'1d ago' },
  ],
  notifications:[
    { title:'New order #ORD-10827', time:'just now', icon:'shopping-cart' },
    { title:'Server backup completed', time:'12m', icon:'server' },
    { title:'Jonah Simson replied', time:'1h', icon:'message-square' },
    { title:'Weekly report is ready', time:'4h', icon:'file-text' },
  ],
};
