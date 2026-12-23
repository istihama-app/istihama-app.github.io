// Офлайн-режим «Ихсана». Кэширует только файлы приложения; данные (localStorage, IndexedDB) не трогает.
// Устанавливаем только проверенную страницу этой версии. Прежняя версия работает до готовности новой.
const VERSION = 'v86';
const CACHE = 'chetyre-sily-' + VERSION;
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './icons/ic1.png', './icons/ic2.png', './icons/ic3.png', './icons/ic4.png', './icons/ic5.png', './themes/warm.webp', './themes/journal.webp', './themes/twilight.webp','./valley.css','./valley.js','./valley-city.js','./day.jpg','./night.jpg','./sun.jpg','./paper.jpg','./horizon.js','./horizon.css','./Ihsan.shortcut','./Ihsan-7.shortcut','./Ihsan-Health-7.shortcut'];

async function installBuild(){
  const url=new URL('./index.html',self.registration.scope);
  url.searchParams.set('build',VERSION);
  const response=await fetch(url,{cache:'no-store'});
  if(!response.ok||!response.headers.get('content-type')?.includes('text/html'))throw Error('Страница недоступна');
  const html=await response.clone().text();
  if(!html.includes(`<meta name="ihsan-version" content="${VERSION}">`)||!html.includes('</html>'))throw Error('Версия ещё не готова');
  const cache=await caches.open(CACHE);
  await cache.addAll(FILES.slice(2).map(path=>{
    const asset=new URL(path,self.registration.scope);
    if(/\.(js|css)$/.test(path))asset.searchParams.set('v',VERSION.slice(1));
    return new Request(asset,{cache:'reload'});
  }));
  await cache.put('./index.html',response.clone());
  await cache.put('./',response);
  await self.skipWaiting();
}
self.addEventListener('install',event=>event.waitUntil(installBuild()));
self.addEventListener('message',event=>{
  if(event.data==='ihsan-version')event.ports[0]?.postMessage(VERSION);
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('chetyre-sily-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin||url.pathname.endsWith('/sw.js'))return;
  event.respondWith((async()=>{
    // Обе точки входа получают одну проверенную страницу. Обычный HTTP-кэш её не перезаписывает.
    try{
      const cache=await caches.open(CACHE);
      const hit=await cache.match(req,{ignoreSearch:true})||
        (req.mode==='navigate'?await cache.match('./index.html'):null);
      if(hit)return hit;
    }catch{}
    try{return await fetch(req,{cache:'no-store'})}
    catch{return new Response('Нет сети',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
  })());
});
