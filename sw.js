/* Only this app's shell is cached. Bump the release when changing the shell. */
const prefix = "workout:" + self.registration.scope + ":";
const release = prefix + "travel-2";
const files = ["index.html", "manifest.webmanifest", "css/styles.css", "css/travel.css",
  "css/mobility.css", "js/plan.js", "js/guides.js", "js/media.js", "js/store.js",
  "js/logic.js", "js/travel.js", "js/workouts.js", "js/mobility.js", "js/app.js",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
const shell = new Set(files.map(f => new URL(f, self.registration.scope).href));
self.addEventListener("install", event => {
  event.waitUntil(caches.open(release).then(cache =>
    cache.addAll([...shell].map(url => new Request(url, {cache: "reload"})))));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== release) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  url.search = "";
  url.hash = "";
  if (url.href === self.registration.scope) url.pathname += "index.html";
  if (!shell.has(url.href)) return;
  event.respondWith(caches.open(release).then(cache =>
    cache.match(url.href).then(hit => hit || fetch(event.request))));
});
