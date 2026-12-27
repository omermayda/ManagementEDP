// Network-only. Do not cache client records, images or authentication data.
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.mode!=='navigate'||req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return
 event.respondWith(fetch(req).catch(()=>new Response('<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bağlantı yok</title><body style="font:18px system-ui;padding:10%;background:#171917;color:white"><h1>MAYDA</h1><p>İnternet bağlantısı gerekiyor.</p><a style="color:#ddfa67" href="">Tekrar dene</a></body></html>',{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})))
})