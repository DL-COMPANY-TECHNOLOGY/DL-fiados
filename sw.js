// DL FIADOS: funciona sin internet. Sube la versión al publicar cambios.
const CACHE = "dl-fiados-v1.2.4-aria-apps-descargar-arr";
const DATOS = "dl-fiados-datos"; // resumen de cobros que deja la app para el aviso diario
const SHELL = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "dl-company.png", "legal.html"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== DATOS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("supabase.co")) return; // códigos PRO y copia en la nube siempre van a internet
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put("index.html", cp)); return r; }).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok && (url.origin === location.origin || url.hostname.includes("fonts."))) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  }).catch(() => hit)));
});
// ===== Aviso diario de cobros (Chrome en Android con la app instalada) =====
const fmt = n => "$" + Math.round(n || 0).toLocaleString("es-CO");
const diaKey = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
async function avisoDiario() {
  const now = new Date(), h = now.getHours();
  if (h < 7 || h >= 21) return;                 // no molestar de noche
  const c = await caches.open(DATOS);
  const r = await c.match("aviso.json"); if (!r) return;
  const d = await r.json(); if (!d || !d.on) return;
  const hoy = diaKey(now);
  const ya = await c.match("aviso-dia.json"); if (ya && (await ya.text()) === hoy) return;   // una vez al día
  const lista = (d.items || []).filter(x => x.saldo > 0 && (x.fechas || []).some(f => f <= hoy)).sort((a, b) => b.saldo - a.saldo);
  await c.put("aviso-dia.json", new Response(hoy));
  if (!lista.length) return;
  const total = lista.reduce((s, x) => s + x.saldo, 0);
  await self.registration.showNotification(`📲 Hoy tienes ${lista.length} cobro${lista.length === 1 ? "" : "s"} · ${fmt(total)}`, {
    body: lista.slice(0, 4).map(x => `${x.n}: ${fmt(x.saldo)}`).join(" · ") + (lista.length > 4 ? ` y ${lista.length - 4} más` : ""),
    icon: "icon-192.png", badge: "icon-192.png", tag: "fiados-aviso", data: { url: "./?ver=cobrar" }
  });
}
self.addEventListener("periodicsync", e => { if (e.tag === "fiados-aviso") e.waitUntil(avisoDiario().catch(() => {})); });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    const w = cs.find(x => "focus" in x);
    if (w) { w.navigate(url).catch(() => {}); return w.focus(); }
    return self.clients.openWindow(url);
  }));
});
