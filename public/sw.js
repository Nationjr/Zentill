// Zentill service worker.
// Pages and code (HTML, JS, CSS) are fetched from the network first, so a new deploy shows up
// on the very next load. The saved copy is used only when the network is unavailable.
// Images and fonts are shown from the cache straight away and refreshed in the background.
const CACHE = 'zentill-v4'
const PRECACHE = ['/icon-192.png', '/logo-mark.png', '/splash-bg.jpg', '/splash-mark.png', '/splash-name.png', '/splash-slogan.png', '/manifest.json']

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  )
})

const isStaticAsset = url => /\.(png|jpe?g|webp|svg|ico|woff2?)$/i.test(url.pathname)

self.addEventListener('fetch', e => {
  const { request } = e
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/api/')) return

  if (isStaticAsset(url)) {
    // Cache first, refreshed in the background
    e.respondWith(
      caches.match(request).then(cached => {
        const refresh = fetch(request).then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(request, copy)) }
          return res
        }).catch(() => cached)
        return cached || refresh
      })
    )
    return
  }

  // Pages, scripts and styles: network first, saved copy only if offline
  e.respondWith(
    fetch(request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(request, copy)) }
      return res
    }).catch(() => caches.match(request).then(cached => cached || caches.match('/')))
  )
})
