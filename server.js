const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const PORT=process.env.PORT||3000,root=fs.existsSync(path.join(__dirname,'public'))?path.join(__dirname,'public'):__dirname,rooms=new Map();
const types={'.html':'text/html; charset=utf-8','.png':'image/png','.json':'application/json','.js':'text/javascript'};
const srv=http.createServer((q,s)=>{let f=decodeURIComponent(q.url.split('?')[0]);if(f==='/health'){s.end('ok');return}
if(f==='/')f='/index.html';const p=path.join(root,f);if(!p.startsWith(root)||(!['.html','.png','.js','.json'].includes(path.extname(p))||['server.js','package.json','package-lock.json'].includes(path.basename(p)))){s.writeHead(404);s.end('404');return}
fs.readFile(p,(e,d)=>{if(e){s.writeHead(404);s.end('404');return}if(path.basename(p)==='index.html')d=Buffer.from(d.toString().replace('</body>','<script src="/update.js"></script></body>'));s.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream','Cache-Control':'no-cache','Service-Worker-Allowed':'/'});s.end(d)})});
const wss=new WebSocketServer({server:srv,maxPayload:8192});let nid=1;
const send=(w,o)=>{if(w.readyState===1)w.send(JSON.stringify(o))};
function bc(name,o,except){const r=rooms.get(name);if(!r)return;const s=JSON.stringify(o);r.forEach(w=>{if(w!==except&&w.readyState===1)w.send(s)})}
function sendPeers(name){const r=rooms.get(name);if(r)bc(name,{t:'peers',peers:[...r].map(w=>({id:w.id,p:w.p}))})}
function leave(ws){if(!ws.room)return;const n=ws.room,r=rooms.get(n);ws.room=null;if(r){r.delete(ws);if(!r.size)rooms.delete(n);else sendPeers(n)}}
wss.on('connection',ws=>{ws.id='p'+(nid++)+Math.random().toString(36).slice(2,6);ws.room=null;ws.p={};ws.n=0;ws.t=Date.now();ws.alive=true;
ws.on('pong',()=>{ws.alive=true});
ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch(e){return}
const now=Date.now();if(now-ws.t>1000){ws.t=now;ws.n=0}if(++ws.n>120)return;
if(m.t==='join'){const name=String(m.room||'').toLowerCase();if(!/^[a-z0-9_.-]{1,48}$/.test(name))return;leave(ws);
let r=rooms.get(name);if(!r){r=new Set();rooms.set(name,r)}if(r.size>=4){send(ws,{t:'err',code:'limit_reached'});return}
r.add(ws);ws.room=name;send(ws,{t:'hi',id:ws.id});sendPeers(name)}
else if(!ws.room)return;
else if(m.t==='pres'&&m.d&&typeof m.d==='object'){ws.p=m.d;bc(ws.room,{t:'pres',id:ws.id,d:m.d},ws)}
else if(m.t==='ev'&&/^[a-z][a-z0-9_.-]{0,47}$/.test(m.topic||''))bc(ws.room,{t:'ev',topic:m.topic,data:m.data,from:ws.id})});
ws.on('close',()=>leave(ws))});
setInterval(()=>wss.clients.forEach(w=>{if(!w.alive)return w.terminate();w.alive=false;w.ping()}),30000);
srv.listen(PORT,()=>console.log('Serveur Guindo prêt sur le port '+PORT));
