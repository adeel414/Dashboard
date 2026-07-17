// world-map.js — Leaflet-based interactive world map with client markers.
export function renderMap(elId, points){
  const el = document.getElementById(elId);
  if (!el || !window.L) return;
  const isMobile = window.innerWidth < 768;
  const zoom = isMobile ? 0.8 : 1.6;
  const center = isMobile ? [10, 0] : [20, 10];
  const map = L.map(el, { zoomControl:true, attributionControl:false, worldCopyJump:true }).setView(center, zoom);
  L.tileLayer('https://cartodb-basemaps-{s}.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png', {
    subdomains:'abcd', maxZoom:6, minZoom:1
  }).addTo(map);

  const max = Math.max(...points.map(p=>p.count));
  points.forEach(p => {
    const r = 6 + (p.count/max)*16;
    L.circleMarker([p.lat, p.lng], {
      radius:r, color:'#2563eb', weight:1.5, fillColor:'#3b82f6', fillOpacity:.55
    })
    .bindTooltip(`<strong>${p.country}</strong><br>${p.count.toLocaleString()} clients`, {direction:'top'})
    .addTo(map);
  });
}
