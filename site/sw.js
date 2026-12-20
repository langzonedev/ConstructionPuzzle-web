const BUILD = "0.2.0-63e587c28fa3"
const FILES = {"credits.txt":"0356be0fbc4f7e07478325b6f6755c421ac86df698d28b53dc4a9f22bc07d76e","index.html":"e584cb191b14d9d6f3f2c9de40e1d6c35f84348d6ea08a2181e7e4d8980052e1","manifest.webmanifest":"132dcf37e154a0bc329a587df46611dc332c65dd8caba7c179879f355d40da63","icons/180.png":"bf69ca2edca9f60812299266bc88cafb82c9bcdcb0206bc70a6e7ff1c84d6bdb","icons/192.png":"09c8b6eb2546278de8f839e0e76f58c6dadc9ba6e56ac3b3670773c53eea6fd9","icons/512.png":"259c35da054941934e2db0ed23acbe0752c72e540868f2bf49d085ddbf6357bc","assets/barlow-condensed.woff2":"2515494e8cc2ca07c86ea78766cfa104b796aa6ed5d66821c01d51dbb0b52bce","assets/basalt.webp":"a3b782c61834735d544869f8395d536f38c0ac7fc22a7368a6e25f2e2bd84223","assets/cliff.webp":"81805259bc0397811ef5f826a0acde2562b472b3d93fc79c68e0357e7cf27e26","assets/dam.webp":"9a084948bc2e498c0d4a6a35abf9ccd77f982af4f65353111c38093d38b9d938","assets/foundry.webp":"1978ee7af3f9e266be1b66327dc6f9a03feaf1196ab0591f698ea134aa425a9a","assets/game.css":"d92f7bf1768eb0ad4f9ce530c77dcfb1954088e3ffd77be5462c0032b285f28b","assets/game.js":"8d230c53c083cbf07010bf9209e1478119ede1ed27d704976fb2c491d1ea6cbb","assets/ibm-plex-sans.woff2":"8960851d691c054ed38e259bdcf1a6190d157b4203ed5bb32c632a863fb8ec2f","assets/shelter.webp":"e4c475508c95efcc7cf46dea6d6316c94e35ff8b865888e5f38cf4224bd27f34","assets/storm.webp":"61befcdc85f9c566b6fb92ec32a9f4eb37340627f44b5410754f059f5cf6688c","release.json":"ddac8dc0469784fe0c6b6a1588f85290b25ee638a125ff7a1b699c75b7c1d233"}
// Never promote a partial or mixed revision. The browser activates the worker
// after the last open window using the previous version goes away.
const prefix = 'bramblebridge:' + self.registration.scope + ':'
const key = prefix + BUILD
const resource = (path) => new URL(path, self.registration.scope).href
async function verified(name) {
  const response = await fetch(resource(name), { cache: 'no-store' })
  if (!response.ok) throw Error(name)
  const bytes = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer())
  const hex = Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, '0')).join('')
  if (hex !== FILES[name]) throw Error('Incomplete revision for ' + name)
  return response
}
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const entries = await Promise.all(
        Object.keys(FILES).map(async (name) => [resource(name), await verified(name)]),
      )
      const cache = await caches.open(key)
      await Promise.all(entries.map(([url, response]) => cache.put(url, response)))
    })(),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((n) => n.startsWith(prefix) && n !== key).map((n) => caches.delete(n))),
      ),
  )
})
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return
  const name = url.pathname.slice(new URL(self.registration.scope).pathname.length) || 'index.html'
  if (!Object.hasOwn(FILES, name)) return
  event.respondWith(
    caches.open(key).then(async (cache) => {
      const cached = await cache.match(resource(name))
      if (cached) return cached
      // An evicted file can be restored only from this exact revision.
      const fresh = await verified(name)
      await cache.put(resource(name), fresh.clone()).catch(() => {})
      return fresh
    }),
  )
})
