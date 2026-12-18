const C='revisions-v48';
const FILES=['./','index.html','vendor/supabase.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fiches/Fiche_revision_Outils_ingenierie_besoins.pdf','fiches/Fiche_revision_Communication_4_Business.pdf','fiches/Fiche_diagrammes_UML_chapitre3.pdf','fiches/Fiche_revision_Maths_QCM3.pdf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const same=new URL(e.request.url).origin===location.origin;
 e.respondWith((same?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>r.redirected?fetch(e.request):r):fetch(e.request)).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
