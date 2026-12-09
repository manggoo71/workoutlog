/* 앱 파일: 인터넷이 되면 항상 최신 파일을 받고(성공 응답만 저장), 서버 오류·오프라인이면 저장해 둔 화면으로 엽니다.
   Firebase 라이브러리(버전 고정 주소)는 한 번 받으면 기기에서 바로 읽고, Firebase 데이터 통신은 건드리지 않습니다. */
const C='wlog-v97',A=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','voice.m4a?v=3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='wlog-lib').map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin===location.origin){
    e.respondWith(
      fetch(req).then(r=>{
        if(r.ok){const c2=r.clone();caches.open(C).then(c=>c.put(req,c2))}
        return r;
      }).catch(()=>caches.match(req).then(m=>m||caches.match('index.html')))
    );
    return;
  }
  if(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')){
    e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>{if(r.ok){const c2=r.clone();caches.open('wlog-lib').then(c=>c.put(req,c2))}return r})));
  }
});
