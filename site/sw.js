const BUILD = "0.1.0-34a19e470fe6"
const FILES = {"credits.txt":"5cd870bebe962c770bf3b0fcce42f714b6b13e006ba8b04c6b5a6d897e4ef1b7","index.html":"1493c34ab95e931b3682078ff1d3c782f8cde8369e0fece1df6b119b32ad0445","manifest.webmanifest":"965508621a834701ab733c1743701a9b1d560b60c90cdfa6b36ef1498f013e91","icons/180.png":"fef1aa26f046a5cf0f823b89f2013a23680b2c1af42f325c4e1d5e71ef27f6b0","icons/192.png":"9ac7fbe546bffd48d9277ba7d70b07f8966ae5053dae9d98c5c04a2e38e53c3c","icons/512.png":"107edbf2b174f71790063c927c8f30261c48762ef7865198ce5c14c8398f78c9","assets/cottage.webp":"e21d78e3a34a51f762d330888347c076db8cf6ec6bd67065802197b137d9e987","assets/earth.webp":"a970b116819f8ea9fa455647f086da57aa5570cde827333e877f1ab251a65602","assets/game.css":"a73a25d169853d8289c2be118ca8335b7babc94d847ba3347d6df893059e9dad","assets/game.js":"b0e67b200cc02782b056c633af9d61f43db3bc46793cf881d25271992388ed93","assets/lilita-one.woff2":"d2575d4fa3632580aafcbcdf6978b3b57e144b90cf5bd9c2c98194f28b869704","assets/moon.webp":"e264350f7102b83658298ba15ee5ff9b346cc13548fc4f999989ad29b9c5f03c","assets/nunito.woff2":"2363d3ed037283ebb961e8c4b4917e40a8bc8853cf9965cf1ea7b4daa1df630a","assets/ridge.webp":"f329f58063df6be0b9b84b041aae6e7a56fa310d3dfe8e33df56c1e57474f7fa","assets/sunset.webp":"23e385626b69c9f9f28ce3f2e6498b4af4219f7257e48300ea36b57b590b2046","assets/title.webp":"aa508ca682c3feb29ae802cead4243b79abdfee676eb4c9ae9e5b0a72e318b30","assets/valley.webp":"23e881b202faaf2df97d99b03c211230af3760e440f931bc1e62e511c91dba52","assets/verge.webp":"de764333b3e945a6a8236c2cbdf298cf68beefd74f54e50da13aa91d2040d7ec","release.json":"13d2f0f75aad59a2e61b9a89137e807c975fda546cbc500123082390123abc3c"}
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
