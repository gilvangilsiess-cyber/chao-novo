/* Olive Ridge — guarda o jogo no aparelho pra abrir sem internet.
   Ao publicar uma versão nova, troque o número da VERSAO. */
const VERSAO='olive-ridge-164';
const AUDIO='or-audio-4';/* músicas e sons: guardados à parte, não baixam de novo a cada versão */
const ARQUIVOS=['./','./index.html','./manifest.webmanifest','./icones/icone-192.png','./icones/icone-512.png','./icones/icone-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO&&k!==AUDIO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  /* a página: tenta a versão nova na internet, e sem internet usa a guardada */
  if(r.mode==='navigate'){const p=new URL(r.url).pathname,raiz=new URL(self.registration.scope).pathname;if(p!==raiz&&p!==raiz+'index.html')return;e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSAO).then(c=>c.put('./index.html',cp))}return res}).catch(()=>caches.match('./index.html')));return}
  if(new URL(r.url).pathname.includes('/audio/')){e.respondWith(caches.open(AUDIO).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&new URL(r.url).origin===location.origin){const cp=res.clone();caches.open(VERSAO).then(c=>c.put(r,cp))}return res})))});
