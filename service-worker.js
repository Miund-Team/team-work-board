'use strict';
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);
 if(request.method!=='GET'||request.mode!=='navigate'||url.origin!==scope.origin||url.search)return;
 if(url.pathname!==scope.pathname&&url.pathname!==scope.pathname+'index.html')return;
 event.respondWith(fetch(request).catch(()=>new Response(
  '<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>연결 확인</title><main style="font:16px system-ui;margin:32px"><h1>인터넷 연결을 확인해 주세요</h1><p>업무보드를 열려면 인터넷 연결이 필요합니다.</p><a href="./">다시 열기</a></main></html>',
  {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
 )));
});
