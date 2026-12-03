self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil((async()=>{const url=new URL('./',self.registration.scope).href;const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});const client=clients.find(c=>c.url.startsWith(url));if(client)await client.focus();else await self.clients.openWindow(url)})())});

self.addEventListener('push',event=>{event.waitUntil((async()=>{let data={};try{data=event.data.json()}catch{}const id=String(data.id||'');await self.registration.showNotification('Timelesslow — Lembrete',{body:'Você tem um compromisso agendado. Abra o Timelesslow para conferir.',tag:'timelesslow-alarm-'+id,icon:new URL('assets/images/logo.png',self.registration.scope).href,data:{id},renotify:false});})())});
