import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import webpush from 'web-push';
import {createHash} from 'node:crypto';
const {VAPID_PUBLIC_KEY:pub,VAPID_PRIVATE_KEY:priv,VAPID_SUBJECT:subject,SITE_ORIGIN:origin}=process.env;
if(!pub||!priv||!subject||!origin)throw Error('Configure VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT e SITE_ORIGIN');
webpush.setVapidDetails(subject,pub,priv);
const db=new DatabaseSync(process.env.DB_PATH||'push.sqlite');
db.exec('PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS devices (id TEXT PRIMARY KEY, subscription TEXT NOT NULL UNIQUE); CREATE TABLE IF NOT EXISTS jobs (device TEXT, id TEXT, due INTEGER, sent INTEGER DEFAULT 0, retry INTEGER DEFAULT 0, PRIMARY KEY(device,id));');
const key=t=>createHash('sha256').update(t).digest('hex');
const endpointOK=s=>{try{const u=new URL(s.endpoint);return u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&(/^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com)$/.test(u.hostname)||u.hostname.endsWith('.push.apple.com')||u.hostname.endsWith('.notify.windows.com'))&&typeof s.keys?.auth==='string'&&typeof s.keys?.p256dh==='string'&&s.keys.auth.length<100&&s.keys.p256dh.length<200&&s.endpoint.length<2048}catch{return false}};
const rate=new Map();
const server=http.createServer(async(req,res)=>{
 const send=(n,o)=>{res.writeHead(n,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(o))};
 if(req.headers.origin!==origin)return send(403,{error:'Origem não autorizada'});
 res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Headers','Content-Type, Authorization');res.setHeader('Access-Control-Allow-Methods','GET, PUT, DELETE, OPTIONS');
 if(req.method==='OPTIONS'){res.writeHead(204);return res.end()}
 const ip=req.socket.remoteAddress, now=Date.now(), r=rate.get(ip)||{n:0,until:now+60000};if(r.until<now){r.n=0;r.until=now+60000}rate.set(ip,r);if(++r.n>120)return send(429,{error:'Limite temporário'});
 if(req.url==='/key'&&req.method==='GET')return send(200,{key:pub});
 const token=req.headers.authorization?.replace(/^Bearer /,'');if(!/^[a-f0-9]{64}$/.test(token||''))return send(401,{error:'Identificador inválido'});const id=key(token);
 if(req.url!=='/device')return send(404,{});
 try{
 if(req.method==='DELETE'){db.prepare('DELETE FROM jobs WHERE device=?').run(id);db.prepare('DELETE FROM devices WHERE id=?').run(id);return send(200,{ok:true})}
 if(req.method!=='PUT')return send(405,{});
 let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>100000)return send(413,{error:'Dados excessivos'})}const {subscription,events}=JSON.parse(raw);
 if(!endpointOK(subscription)||!Array.isArray(events)||events.length>200||events.some(x=>!/^\d{1,20}$/.test(x.id)||!Number.isSafeInteger(x.due)||x.due>now+366*86400000))return send(400,{error:'Dados inválidos (até 200 lembretes, um ano)'});
 if(!db.prepare('SELECT id FROM devices WHERE id=?').get(id)&&db.prepare('SELECT count(*) AS n FROM devices').get().n>=5000)return send(503,{error:'Limite de dispositivos'});
 db.exec('BEGIN');try{db.prepare('INSERT INTO devices VALUES (?,?) ON CONFLICT(id) DO UPDATE SET subscription=excluded.subscription').run(id,JSON.stringify(subscription));const old=db.prepare('SELECT id FROM jobs WHERE device=?').all(id);const ids=new Set(events.map(x=>x.id));for(const x of old)if(!ids.has(x.id))db.prepare('DELETE FROM jobs WHERE device=? AND id=?').run(id,x.id);for(const x of events)if(x.due>now)db.prepare('INSERT INTO jobs(device,id,due) VALUES (?,?,?) ON CONFLICT(device,id) DO UPDATE SET due=excluded.due').run(id,x.id,x.due);db.exec('COMMIT')}catch(e){db.exec('ROLLBACK');throw e}return send(200,{ok:true});
 }catch(e){return send(400,{error:'Não foi possível salvar a inscrição'})}
});
let busy=false;async function tick(){if(busy)return;busy=true;try{const now=Date.now();const rows=db.prepare('SELECT j.*,d.subscription FROM jobs j JOIN devices d ON d.id=j.device WHERE sent=0 AND due<=? AND due>? AND retry<=? LIMIT 100').all(now,now-86400000,now);await Promise.all(rows.map(async j=>{try{await webpush.sendNotification(JSON.parse(j.subscription),JSON.stringify({id:j.id}),{TTL:3600,urgency:'high',timeout:10000});db.prepare('UPDATE jobs SET sent=1 WHERE device=? AND id=?').run(j.device,j.id)}catch(e){if(e.statusCode===404||e.statusCode===410){db.prepare('DELETE FROM jobs WHERE device=?').run(j.device);db.prepare('DELETE FROM devices WHERE id=?').run(j.device)}else db.prepare('UPDATE jobs SET retry=? WHERE device=? AND id=?').run(Date.now()+60000,j.device,j.id)}}));db.prepare('DELETE FROM jobs WHERE due<?').run(now-86400000);for(const [k,v] of rate)if(v.until<now)rate.delete(k)}finally{busy=false}}
setInterval(()=>tick().catch(console.error),1000);server.listen(Number(process.env.PORT||3000),'0.0.0.0');
