# Adeel — E-commerce Admin Dashboard (v3.0)

A professional, static, component-based admin dashboard built with **HTML5 + Bootstrap 5 + Tailwind + Chart.js + Leaflet** and vanilla ES modules.
Structure mirrors a Laravel Blade layout (each render function = one `@include`).

---

## ✨ What's new in v3.0 (professional upgrade)

- **🐛 Sidebar dropdown bug FIXED.** Previously, clicking **E-commerce → Overview / Orders / Customers** made the dropdown collapse and *disappear* on the destination page. Now the parent group **auto-expands and stays highlighted** whenever the active page belongs to it, and the correct sub-item is marked active. (See `assets/js/sidebar.js`.)
- **🎨 Complete visual redesign** — modern indigo brand system, design tokens, refined shadows, rounded cards, gradient KPI icons, animated splash loader, smooth entrance animations, polished tables with status badges & avatar initials.
- **🌙 Real dark mode** with a full token override + persistence via `localStorage`.
- **📊 New KPI summary row** on the dashboard (Revenue, Orders, New Customers, Refund Rate) with mini sparklines.
- **🧾 Rich, realistic dummy data** — 24 orders, 18 customers, 16 products (with categories, stock, ratings), each fabricated with real-looking names, cities, emails, statuses and amounts.
- **🧭 Breadcrumb page titles** in the header, `⌘K / Ctrl+K` search focus, persisted theme, mobile-friendly slide-in sidebar with backdrop + Escape-to-close.
- Every page (Orders, Customers, Analytics, CRM, HR, Invoices, etc.) now uses the shared dummy dataset and professional components.

---

## ▶️ Run

The dashboard uses ES modules, so it needs an HTTP server (opening `index.html` via `file://` will not work).

```bash
# Option A — any static server
npx serve .
# then open the printed URL and navigate to /adeel/index.html   (if serving the parent folder)
# or open http://localhost:3000  (if serving the adeel folder directly)

# Option B — Python
python3 -m http.server 8080
# open http://localhost:8080/index.html
```

---

## 🗺️ Functional routes (query-based routing via `?page=`)

| URL | Page |
|-----|------|
| `index.html` or `?page=ecommerce` | E-commerce Overview (main dashboard) |
| `?page=orders` | Orders table (24 rows, KPIs, trend chart) |
| `?page=customers` | Customers table (18 rows, KPIs, growth chart) |
| `?page=analytics` | Analytics (visits, sources, devices, conversion) |
| `?page=crm` | CRM contacts + pipeline |
| `?page=project` | Projects + progress/burndown |
| `?page=hrm` / `?page=employee` | HR directory + charts |
| `?page=time-tracker` | Time tracker + weekly hours |
| `?page=hiring` | Hiring funnel + open roles |
| `?page=invoice` | Invoices table + revenue chart |
| `?page=email` | Inbox (master/detail) |
| `?page=events` | Events grid |
| `?page=kanban` | Kanban board |
| `?page=member` | Members grid |
| `?page=content` | Content table + views chart |
| `?page=chat` | Chat UI |
| `?page=social` | Social KPIs + charts |
| `?page=file-manager` | Files grid |
| `?page=calendar` / `?page=scheduler` | Month calendar |
| `?page=account` | Account settings form |
| `?page=notifications` | Notifications list |
| `?page=landing` / `?page=starter` | Landing / blank starter |

---

## 📁 Structure

```
adeel/
  index.html                # Entry — layout shell + splash + widget composition
  favicon.svg
  data/mock-data.js         # All mock data + NAV (snake_case, API-shaped)
  assets/
    css/custom.css          # Professional theme: tokens, components, dark mode
    js/
      app.js                # Bootstraps layout + routes ?page=
      sidebar.js            # Collapsible nav (dropdown-persistence bug fix here)
      header.js  footer.js
      dashboard.js          # Renders + wires all dashboard widgets
      pages.js              # All sub-page renderers (uses shared dummy data)
      dynamic.js            # Live ticking stats + simulated new-order stream
      map/world-map.js      # Leaflet interactive world map
```

## 🧱 Data models (in `data/mock-data.js`)

- **NAV** — sidebar groups & items (each E-commerce child carries a `page` key used by the fix).
- **PRODUCTS** — id, name, category, vendors, margin, price, stock, sold, rating, thumb.
- **ORDERS** — id, customer, product, qty, price, status, payment, date, channel.
- **CUSTOMERS** — id, name, email, city, orders, spent, status, joined.
- **DASHBOARD** — stats, kpi_cards, revenue, market_share, clients_map, storage, activities, notifications.

## 🚀 Deployment
- **Platform**: Any static host (Cloudflare Pages, Netlify, GitHub Pages, Nginx, Laravel `public/`).
- **Tech Stack**: HTML5 · Bootstrap 5 · Tailwind (CDN) · Chart.js · Leaflet · Vanilla ES Modules.
- **Last Updated**: Jul 2026 · **v3.0.0**
