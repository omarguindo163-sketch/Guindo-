(function(){
const T=THREE,NAMES=['Ragnar','Bjorn','Ivar','Ulf','Sigurd'],RCOL=[0xe0e030,0x20c070,0x9a2aff,0xffffff,0x3a6bff],PCOL=[0xff5a1a,0x2a8bff,0x35c050,0xd040ff],PCAP=[0xa01010,0x0f7a8a,0x1a6a20,0x701a90],PN=['Joueur 1','Joueur 2','Joueur 3','Joueur 4'];
const S=(c,m,r,e)=>new T.MeshStandardMaterial({color:c,metalness:m||0,roughness:r==null?.7:r,emissive:e||0});
const bx=(a,b,c)=>new T.BoxGeometry(a,b,c),cy=(a,b,c,n)=>new T.CylinderGeometry(a,b,c,n||10),sp=(r,w,h)=>new T.SphereGeometry(r,w||12,h||10);
const ad=(g,geo,mat,x,y,z,rx,ry,rz)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);g.add(m);return m};
function viking(col,cape,seated){const g=new T.Group(),A=[],skin=S(0xe2b08c,0,.8),fur=S(0x7a5530,0,1),lea=S(0x4a2e1a,0,.8),boot=S(0x2a1a10,0,.9),mail=S(0x8a8f98,.8,.4),bone=S(0xf2ead0,0,.6),beard=S(0x8a4a1a,0,1),hair=S(0xc88a3a,0,.9),dk=S(0x151515,0,.5);
[-1,1].forEach(s=>{
if(seated){ad(g,bx(.24,.24,.7),lea,s*.2,.95,-.3);ad(g,bx(.22,.7,.24),lea,s*.2,.58,-.65);ad(g,bx(.26,.22,.45),boot,s*.2,.2,-.72)}
else{ad(g,bx(.26,.9,.28),lea,s*.18,.45,0);ad(g,bx(.3,.26,.46),boot,s*.18,.13,-.06)}
const pv=new T.Group();pv.position.set(s*.46,1.72,0);g.add(pv);A.push(pv);
ad(pv,bx(.2,.7,.2),mail,0,-.33,0);ad(pv,bx(.22,.26,.22),lea,0,-.62,0);ad(pv,bx(.14,.16,.14),skin,0,-.78,0);
ad(g,sp(.2,8,6),fur,s*.46,1.82,0);ad(g,sp(.045,6,5),dk,s*.09,2.15,-.25);
ad(g,cy(.045,.03,.55,6),beard,s*.12,1.62,-.22);
ad(g,new T.ConeGeometry(.07,.35,7),bone,s*.3,2.33,0,0,0,-s*.9);ad(g,new T.ConeGeometry(.05,.3,7),bone,s*.5,2.58,0,0,0,-s*.3)});
ad(g,bx(.74,.85,.42),lea,0,1.3,0);ad(g,bx(.5,.5,.02),S(col,0,.7),0,1.25,-.22);ad(g,bx(.76,.12,.44),boot,0,.9,0);ad(g,bx(.86,.2,.52),fur,0,1.74,0);
ad(g,sp(.26),skin,0,2.12,0);ad(g,new T.SphereGeometry(.29,12,8,0,6.29,0,1.5),mail,0,2.17,0);
ad(g,bx(.05,.08,.06),skin,0,2.08,-.27);ad(g,bx(.05,.22,.03),mail,0,2.08,-.28);
ad(g,bx(.34,.4,.2),beard,0,1.92,-.18);ad(g,bx(.5,.55,.14),hair,0,1.95,.2);
ad(g,cy(.03,.03,1.1,6),lea,.15,1.35,.34,0,0,.5);ad(g,bx(.3,.28,.05),mail,.46,1.8,.34,0,0,.5);
const cp=ad(g,bx(.72,1.15,.05),S(cape,0,.9),0,1.3,.3,.18);
g.userData={arms:A,cape:cp};return g}
mkBike=function(col,cape){const g=new T.Group(),Wh=[],R2=Math.PI/2,tire=S(0x101010,0,.9),chr=S(0xd8d8e0,.9,.25),dk=S(0x1c1c20,.5,.5),paint=S(col,.6,.3),blk=S(0x0a0a0c,.3,.6);
[-.95,.95].forEach(z=>{const w=new T.Group();w.position.set(0,.43,z);g.add(w);Wh.push(w);
ad(w,new T.TorusGeometry(.33,.1,10,22),tire,0,0,0,0,R2,0);ad(w,cy(.25,.25,.06,16),chr,0,0,0,0,0,R2);ad(w,cy(.2,.2,.1,16),dk,0,0,0,0,0,R2);
for(let i=0;i<3;i++)ad(w,bx(.03,.5,.03),chr,0,0,0,i*1.05,0,0);ad(w,cy(.17,.17,.02,14),chr,.09,0,0,0,0,R2)});
[-.13,.13].forEach(x=>{ad(g,cy(.03,.035,.95,8),chr,x,.9,-.9,-.22);ad(g,cy(.045,.045,.4,8),chr,x,.55,-.97,-.22)});
ad(g,bx(.4,.08,.14),chr,0,1.35,-.78);ad(g,bx(1.05,.05,.05),chr,0,1.45,-.78);
[-1,1].forEach(s=>{ad(g,cy(.04,.04,.18,8),blk,s*.5,1.45,-.78,0,0,R2);ad(g,cy(.02,.02,.3,6),chr,s*.45,1.58,-.75);ad(g,bx(.14,.1,.02),chr,s*.5,1.74,-.75);
ad(g,cy(.05,.05,1.5,10),chr,s*.3,.42,.25,R2);ad(g,cy(.1,.09,.7,12),chr,s*.33,.45,.9,R2);ad(g,bx(.06,.06,.2),chr,s*.38,.5,.3)});
ad(g,sp(.17),S(0xfff4c0,.2,.2,0xffe080),0,1.28,-1.1);ad(g,new T.TorusGeometry(.17,.025,6,14),chr,0,1.28,-1.14);
ad(g,bx(.18,.04,.7),paint,0,.92,-1.05,.45);
const tk=ad(g,sp(.3,14,12),paint,0,1.15,-.3);tk.scale.set(.95,.75,1.7);
ad(g,bx(.34,.1,.8),blk,0,1.02,.45);ad(g,bx(.3,.1,.5),paint,0,1.14,1.0,.15);
ad(g,bx(.46,.4,.6),dk,0,.7,0);ad(g,cy(.14,.14,.42,10),S(0x2a2a30,.8,.35),0,.95,-.2,.6);ad(g,cy(.14,.14,.42,10),S(0x2a2a30,.8,.35),0,.95,.2,-.6);ad(g,cy(.2,.2,.5,12),chr,0,.68,.08,0,0,R2);
ad(g,bx(.08,.08,1),dk,.2,.45,.55);ad(g,cy(.03,.03,.5,8),chr,.2,.75,.8,.3);
ad(g,bx(.24,.04,.45),paint,0,.95,1.25,.35);ad(g,bx(.1,.06,.04),S(0xff2020,.2,.3,0xff0000),0,1,1.45);
const v=viking(col,cape,true);v.position.set(0,.28,.5);v.scale.setScalar(.82);v.rotation.x=-.2;g.add(v);v.userData.arms.forEach(a=>a.rotation.x=-1.25);
const bp=new T.Group();bp.position.set(0,1.6,.3);bp.visible=false;g.add(bp);ad(bp,bx(1.8,.12,.12),S(0x7a4a20,0,.8),.95,0,0,0,0,0);ad(bp,bx(.3,.26,.26),dk,1.8,0,0,0,0,0);
g.userData={Wh,bp,cape:v.userData.cape};sc.add(g);return g};
const crowd=[],L=308;
const adc=document.createElement('canvas');adc.width=512;adc.height=64;{const x=adc.getContext('2d');x.fillStyle='#1a0804';x.fillRect(0,0,512,64);x.fillStyle='#ff6a1a';x.font='bold 40px Impact,sans-serif';x.textAlign='center';x.fillText('GUINDO · IRON VALHALLA',256,46);x.fillStyle='#ffc43a';x.fillRect(0,0,512,6);x.fillRect(0,58,512,6)}
const adT=new T.CanvasTexture(adc);adT.wrapS=T.RepeatWrapping;adT.repeat.set(30,1);const adM=new T.MeshBasicMaterial({map:adT});
(function(){const N=Math.floor(L/1.4),rows=3,bg=bx(.5,.9,.4),hg=sp(.2,8,6),M=new T.Matrix4(),c=new T.Color(),sk=[0xf1c9a5,0xd9a47c,0xb67c52,0x8a5a3a];
for(const s of[-1,1])for(let k=0;k<2;k++){const G=new T.Group(),SG=new T.Group(),bm=new T.InstancedMesh(bg,new T.MeshLambertMaterial({color:0xffffff}),N*rows),hm=new T.InstancedMesh(hg,new T.MeshLambertMaterial({color:0xffffff}),N*rows);
bm.frustumCulled=hm.frustumCulled=false;let n=0;
for(let r=0;r<rows;r++){for(let i=0;i<N;i++){const x=s*(13+r*2.2),y=1.4*(r+1),z=-i*1.4-Math.random()*.6;
M.makeTranslation(x,y+.45,z);bm.setMatrixAt(n,M);c.setHSL(Math.random(),.65,.5);bm.setColorAt(n,c);
M.makeTranslation(x,y+1.1,z);hm.setMatrixAt(n,M);c.setHex(sk[Math.random()*4|0]);hm.setColorAt(n,c);n++}
ad(G,bx(2.2,1.4*(r+1),L),S(0x6b6b72,0,.9),s*(13+r*2.2),.7*(r+1),-L/2)}
const ab=ad(G,new T.PlaneGeometry(L,1.1),adM,s*10.3,.7,-L/2);ab.rotation.y=-s*Math.PI/2;
SG.add(bm,hm);G.add(SG);sc.add(G);crowd.push({G,SG,k,s})}})();
const hills=new T.Group();for(let i=0;i<16;i++){const h=R(35,70),m=new T.Mesh(new T.ConeGeometry(R(25,45),h,7),S(i%3?0x4d6b57:0x6d7f8a,0,1));m.position.set((i%2?1:-1)*R(95,150),h/2-2,-R(0,260));hills.add(m)}sc.add(hills);
sc.fog.far=240;
function updScn(cz,t){const base=L*Math.ceil((cz+15)/L);crowd.forEach(c=>{c.G.position.z=base-c.k*L;c.SG.position.y=.1*Math.abs(Math.sin(t*5+c.s*1.7))});hills.position.z=cz;
P.forEach(p=>{const c=p.g.userData.cape;if(c)c.rotation.x=.2+Math.sin(t*9+p.i)*.07});foes.forEach(e=>{const c=e.g.userData.cape;if(c)c.rotation.x=.2+Math.sin(t*9+e.w)*.07})}
let POD=null,endT=-1,podT=0;const PZ=-RACE-45;
const css=document.createElement('style');css.textContent='#pod{position:fixed;left:14px;top:calc(env(safe-area-inset-top,0px) + 14px);display:none;text-align:left;font-size:20px;letter-spacing:.04em;text-shadow:0 2px 0 #000;line-height:1.35}#pod b{color:var(--ac2);font-size:26px}#pod button{font:inherit;font-size:20px;padding:8px 22px;margin-top:8px;background:var(--ac);color:#1a0804;border:3px solid var(--ac2);border-radius:4px}';document.head.appendChild(css);
const pod=document.createElement('div');pod.id='pod';pod.innerHTML='<div id="pt"></div><button id="again">Rejouer</button>';document.body.appendChild(pod);
function podOff(){if(POD)POD.visible=false;['hud','ctl','pg'].forEach(i=>$(i).style.display='');pod.style.display='none'}
$('again').onclick=()=>{podOff();over('Course terminée.')};
function numTex(n,hex){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle=hex;x.fillRect(0,0,128,128);x.fillStyle='#fff';x.font='bold 90px Impact,sans-serif';x.textAlign='center';x.fillText(n,64,100);return new T.CanvasTexture(c)}
function buildPod(){const G=new T.Group(),conf=[];
[[0,2.2,'#d4a017',1],[-2.7,1.6,'#9aa0a8',2],[2.7,1.1,'#a8683a',3]].forEach(a=>{const h=a[1],m=Array(6).fill(S(parseInt(a[2].slice(1),16),.7,.3));m[4]=new T.MeshBasicMaterial({map:numTex(a[3],a[2])});
const b=new T.Mesh(bx(2.4,h,2.4),m);b.position.set(a[0],h/2,0);G.add(b);
ad(G,new T.ConeGeometry(1.4,9,16,1,true),new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.12,depthWrite:false,side:T.DoubleSide}),a[0],h+4.5,0)});
ad(G,bx(9,.25,4.5),S(0x2a2a30,.3,.6),0,-.05,0);
const bc=document.createElement('canvas');bc.width=512;bc.height=128;{const x=bc.getContext('2d');x.fillStyle='#1a0804';x.fillRect(0,0,512,128);x.fillStyle='#ffc43a';x.fillRect(0,0,512,8);x.fillRect(0,120,512,8);x.fillStyle='#ff6a1a';x.font='bold 54px Impact,sans-serif';x.textAlign='center';x.fillText('GUINDO',256,62);x.font='bold 40px Impact,sans-serif';x.fillText('IRON VALHALLA',256,108)}
ad(G,new T.PlaneGeometry(10,2.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(bc)}),0,4.6,-2.4);
const pts=[[0,0],[.45,0],[.45,.1],[.2,.2],[.1,.45],[.14,.6],[.4,.85],[.55,1.3],[.5,1.35],[.42,1.3],[.3,.95],[0,.9]].map(a=>new T.Vector2(a[0],a[1])),gm=S(0xffc828,1,.25,0x553300);gm.side=T.DoubleSide;
const tr=new T.Group();tr.add(new T.Mesh(new T.LatheGeometry(pts,20),gm));[-1,1].forEach(s=>ad(tr,new T.TorusGeometry(.22,.04,6,12),gm,s*.62,1.05,0));
tr.scale.setScalar(1.1);tr.position.set(0,4.95,0);G.add(tr);const lt=new T.PointLight(0xffd070,1.2,14);lt.position.set(0,5.5,2);G.add(lt);
const cg=bx(.18,.02,.12);for(let i=0;i<120;i++){const m=new T.Mesh(cg,new T.MeshBasicMaterial({color:new T.Color().setHSL(Math.random(),.9,.6)}));m.position.set(R(-8,8),R(0,12),R(-4,4));m.userData.k=i;G.add(m);conf.push(m)}
G.userData={v:[],tr,conf};G.visible=false;return G}
function standings(){const E=[];P.forEach(p=>E.push({n:PN[p.i],col:PCOL[p.i],cp:PCAP[p.i],fin:p.fin,z:p.z,p}));
foes.forEach(e=>{if(e.r)E.push({n:e.nm,col:e.col,cp:0x333333,fin:e.fin,z:e.z})});
E.sort((a,b)=>(a.fin&&b.fin)?a.fin-b.fin:a.fin?-1:b.fin?1:a.z-b.z);return E}
function showPodium(){st='podium';podT=0;const std=standings(),top=std.slice(0,3);
if(!POD){POD=buildPod();sc.add(POD);POD.position.set(0,0,PZ)}
const U=POD.userData;U.v.forEach(v=>POD.remove(v));U.v.length=0;
[[0,2.2],[-2.7,1.6],[2.7,1.1]].forEach((a,i)=>{const e=top[i];if(!e)return;const v=viking(e.col,e.cp,false);v.position.set(a[0],a[1],0);v.rotation.y=Math.PI;POD.add(v);U.v.push(v);v.userData.arms[0].rotation.z=-(i?.5:2.6);v.userData.arms[1].rotation.z=i?.5:2.6});
POD.visible=true;P.forEach(p=>p.g.visible=false);foes.forEach(e=>e.g.visible=false);bars.forEach(b=>b.m.visible=false);flames.forEach(f=>f.m.visible=false);
['hud','ctl','pg'].forEach(i=>$(i).style.display='none');
let h=top.map((e,i)=>i?(i+1)+'e : '+e.n:'<b>🏆 1er : '+e.n+'</b>').join('<br>');
const me=std.findIndex(e=>e.p&&!e.p.rem&&e.p.ii===0);if(me>2)h+='<br>Toi : '+(me+1)+'e';
$('pt').innerHTML=h;pod.style.display='block'}
function podCam(dt){road.position.z=ground.position.z=PZ;podT+=dt;
cam.position.set(Math.sin(podT*.35)*3.2,3.2,PZ+9.5);cam.lookAt(0,2.4,PZ);cam.fov=50;cam.updateProjectionMatrix();
const U=POD.userData;U.tr.rotation.y+=dt*1.6;U.tr.position.y=4.95+Math.sin(podT*3)*.12;
if(U.v[0]){U.v[0].userData.arms[0].rotation.z=-(2.6+Math.sin(podT*8)*.25);U.v[0].userData.arms[1].rotation.z=2.6+Math.sin(podT*8+1)*.25}
U.conf.forEach(c=>{c.position.y-=dt*2.4;c.position.x+=Math.sin(podT*2+c.userData.k)*dt*.6;c.rotation.x+=dt*4;c.rotation.z+=dt*3;if(c.position.y<0)c.position.y=12});
ren.render(sc,cam)}
finish=function(p){if(endT<0)endT=0};
const _reset=reset;reset=function(n){endT=-1;podOff();_reset(n)};
const _sr=spawnRacer;spawnRacer=function(i){_sr(i);const e=foes[foes.length-1];e.nm=NAMES[i];e.col=RCOL[i]};
const _tick=tick;let t0=performance.now(),PT=0;
tick=function(){const n=performance.now(),dt=Math.min((n-t0)/1000,.05);t0=n;PT+=dt;
foes.forEach(e=>{if(e.r&&!e.fin&&e.z<=-RACE)e.fin=tm});
if(st==='play'&&endT>=0){endT+=dt;const nf=P.filter(p=>p.fin).length+foes.filter(e=>e.r&&e.fin).length;if((P.every(p=>p.fin||!p.alive)&&nf>=3)||endT>(online?3:8))showPodium()}
_tick();
updScn(st==='podium'?PZ:cam.position.z-10-(np>1?2:0),PT);
if(st==='podium')podCam(dt)};
reset(1);
})();(function(){
const T=THREE,L=308;
let AC=null,M,eg,cg,nz,eng,mute=false;
try{AC=new(window.AudioContext||window.webkitAudioContext)();M=AC.createGain();M.gain.value=.6;M.connect(AC.destination);
eng=AC.createOscillator();const ef=AC.createBiquadFilter();eg=AC.createGain();eng.type='sawtooth';ef.type='lowpass';ef.frequency.value=700;eg.gain.value=0;eng.connect(ef);ef.connect(eg);eg.connect(M);eng.start();
const nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
nz=()=>{const s=AC.createBufferSource();s.buffer=nb;s.loop=true;return s};
const cn=nz(),cf=AC.createBiquadFilter();cf.type='bandpass';cf.frequency.value=900;cf.Q.value=.6;cg=AC.createGain();cg.gain.value=0;cn.connect(cf);cf.connect(cg);cg.connect(M);cn.start();
const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=.45;lg.gain.value=.03;lf.connect(lg);lg.connect(cg.gain);lf.start()}catch(e){AC=null}
function tone(f,d,ty,v,f2){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=ty||'sine';o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v||.2,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(M);o.start();o.stop(n+d)}
function burst(d,f,v){if(!AC)return;const s=nz(),b=AC.createBiquadFilter(),g=AC.createGain(),n=AC.currentTime;b.type='lowpass';b.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(b);b.connect(g);g.connect(M);s.start();s.stop(n+d)}
['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,()=>{if(AC&&AC.state!=='running')AC.resume()},{passive:true}));
const mb=document.createElement('button');mb.textContent='🔊';mb.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 14px);z-index:5;width:44px;height:44px;border-radius:50%;border:2px solid var(--ac);background:var(--panel);color:var(--fg);font-size:20px;padding:0';
mb.onclick=()=>{mute=!mute;if(AC)M.gain.value=mute?0:.6;mb.textContent=mute?'🔇':'🔊'};document.body.appendChild(mb);
const _boom=boom;boom=function(x,z,n){_boom(x,z,n);if(n>=10)burst(.5,n>=16?500:900,n>=30?.6:.35)};
const _strike=strike;strike=function(p){_strike(p);if(!p.rem)burst(.18,2500,.25)};
const _hurt=hurt;hurt=function(p,d){_hurt(p,d);if(d>0&&!p.rem)tone(120,.25,'square',.25,50)};
function flagTex(){const c=document.createElement('canvas');c.width=150;c.height=100;const x=c.getContext('2d');x.fillStyle='#00853f';x.fillRect(0,0,50,100);x.fillStyle='#fdef42';x.fillRect(50,0,50,100);x.fillStyle='#e31b23';x.fillRect(100,0,50,100);
x.fillStyle='#00853f';x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?8:20;x[i?'lineTo':'moveTo'](75+Math.cos(a)*r,50+Math.sin(a)*r)}x.closePath();x.fill();return new T.CanvasTexture(c)}
const fT=flagTex(),uT={value:0},fm=new T.MeshBasicMaterial({map:fT,side:T.DoubleSide});
fm.onBeforeCompile=sh=>{sh.uniforms.uT=uT;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=vec3(position);transformed.y+=sin(position.x*9.0+uT*6.0+instanceMatrix[3].z)*0.05;')};
const FG=[],pg=new T.CylinderGeometry(.03,.03,1.7,5),pm=new T.MeshBasicMaterial({color:0xcccccc}),fg=new T.PlaneGeometry(.75,.5,6,1),Mx=new T.Matrix4(),q=new T.Quaternion(),eu=new T.Euler();
for(const s of[-1,1])for(let k=0;k<2;k++){const G=new T.Group(),N=70,pi=new T.InstancedMesh(pg,pm,N),fi=new T.InstancedMesh(fg,fm,N);pi.frustumCulled=fi.frustumCulled=false;
for(let i=0;i<N;i++){const r=Math.random()*3|0,x=s*(13+r*2.2+R(-.8,.8)),by=1.4*(r+1),z=-Math.random()*L;
Mx.makeTranslation(x,by+.85,z);pi.setMatrixAt(i,Mx);
q.setFromEuler(eu.set(0,-s*Math.PI/2,0));Mx.compose(new T.Vector3(x,by+1.5,z+.38),q,new T.Vector3(1,1,1));fi.setMatrixAt(i,Mx)}
G.add(pi,fi);sc.add(G);FG.push({G,k})}
const PG=new T.Group();[-1,1].forEach(s=>{const pl=new T.Mesh(new T.CylinderGeometry(.06,.06,5,6),pm);pl.position.set(s*5.4,2.5,-.6);PG.add(pl);const fl=new T.Mesh(new T.PlaneGeometry(2.2,1.46),new T.MeshBasicMaterial({map:fT,side:T.DoubleSide}));fl.position.set(s*6.5,4.2,-.6);PG.add(fl)});
PG.position.z=-RACE-45;PG.visible=false;sc.add(PG);
let lastC=4,podF=0;const _t=tick;
tick=function(){const pod=st==='podium';
if(AC){const me=P.find(p=>!p.rem)||P[0],play=st==='play'&&cdv<=0&&me&&me.alive,tn=AC.currentTime;
eg.gain.setTargetAtTime(play?.05+(me.bs?.035:0):(st==='play'?.025:0),tn,.12);
eng.frequency.setTargetAtTime(play?55+me.spd*1.7+(me.bs?22:0):42,tn,.12);
const near=me?Math.max(0,1-Math.max(0,me.z+RACE)/400):0;
cg.gain.setTargetAtTime(st==='menu'||st==='over'?0:pod?.2:.05+.1*near,tn,.3);
if(st==='play'){const c=Math.ceil(cdv);if(c!==lastC){if(c>0&&c<=3)tone(440,.2,'sine',.3);else if(c===0&&lastC>0)tone(880,.5,'sine',.35);lastC=c}}else lastC=4;
if(pod&&!podF){podF=1;[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.6,'triangle',.25),i*180));burst(2,5000,.25)}if(!pod)podF=0;
P.forEach(p=>{if(!p.rem){if(p.vy>9&&!p.jf){p.jf=1;tone(300,.2,'triangle',.18,600)}if(p.y<=.01)p.jf=0}})}
const cz=pod?-RACE-45:cam.position.z-10-(np>1?2:0),base=L*Math.ceil((cz+15)/L);
FG.forEach(f=>f.G.position.z=base-f.k*L);uT.value=performance.now()/1000;PG.visible=pod;
_t()};
})();(function(){
const K='guindo_pseudo';let ps='';try{ps=localStorage.getItem(K)||''}catch(e){}
const okp=v=>/^[\p{L}\p{N}_\- ]{2,14}$/u.test(v.trim()),cln=v=>String(v||'').replace(/[^\p{L}\p{N}_\- ]/gu,'').slice(0,14);
const st0=document.createElement('style');st0.textContent='#reg{position:fixed;inset:0;z-index:20;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(8,3,1,.96);color:var(--fg);text-align:center;padding:16px}#reg h2{margin:0;font-size:34px;color:var(--ac)}#reg p,#reg small{margin:0;font-family:system-ui,sans-serif;font-size:14px}#reg small{color:#ff8a6a;min-height:16px}#reg input{font:inherit;font-size:24px;width:12ch;text-align:center;padding:8px;border:3px solid var(--ac);background:var(--panel);color:var(--fg);border-radius:4px}#reg button{font:inherit;font-size:22px;padding:10px 28px;background:var(--ac);color:#1a0804;border:3px solid var(--ac2);border-radius:4px}#reg button:disabled{opacity:.4}#who{font-family:system-ui,sans-serif;font-size:14px;cursor:pointer;text-decoration:underline}';document.head.appendChild(st0);
const rg=document.createElement('div');rg.id='reg';rg.innerHTML='<h2>Bienvenue, viking !</h2><p>Inscris-toi : choisis ton pseudo (obligatoire).<br>2 à 14 caractères : lettres, chiffres, espace, _ ou -</p><input id="rgi" maxlength="14" placeholder="Ton pseudo" autocomplete="off"><small id="rge"></small><button id="rgb" disabled>Valider</button>';document.body.appendChild(rg);
const inp0=$('rgi'),btn=$('rgb'),who=document.createElement('div');who.id='who';$('mn').insertBefore(who,$('mn').firstChild);
function paint(){who.textContent='👤 '+(ps||'?')+' (changer)'}
function chk(){const v=inp0.value;btn.disabled=!okp(v);$('rge').textContent=v&&!okp(v)?'Pseudo invalide (2 à 14 caractères)':''}
function showReg(){rg.style.display='flex';inp0.value=ps;chk();setTimeout(()=>inp0.focus(),60)}
function save(){const v=inp0.value.trim();if(!okp(v))return;ps=v;try{localStorage.setItem(K,ps)}catch(e){}rg.style.display='none';paint()}
['keydown','keyup'].forEach(e=>inp0.addEventListener(e,ev=>{ev.stopPropagation();if(e==='keydown'&&ev.key==='Enter')save()}));
inp0.addEventListener('input',chk);btn.onclick=save;who.onclick=showReg;paint();if(!ps)showReg();
const _s=start;start=function(n){if(!ps){showReg();return}_s(n)};
const _en=enter;enter=function(c,h){if(!ps){showReg();return Promise.resolve()}return _en(c,h)};
function rn(p){const pe=online&&online.room?online.room.peers().find(q=>q.peer===p.peer):null;return pe&&pe.presence&&pe.presence.n?cln(pe.presence.n):''}
function nm(p){if(p.rem)return rn(p)||'Joueur '+(p.i+1);return p.ii===0?ps:'Joueur '+(p.i+1)}
const pt=$('pt'),mo=new MutationObserver(()=>{mo.disconnect();let h=pt.innerHTML;P.forEach(p=>{h=h.split('Joueur '+(p.i+1)).join(nm(p))});pt.innerHTML=h;mo.observe(pt,{childList:true,subtree:true})});mo.observe(pt,{childList:true,subtree:true});
const _t=tick;tick=function(){
if(online&&online.room&&!online.room.__w){try{const r=online.room,pr=r.presence;r.presence=function(o){o.n=ps;return pr.call(r,o)};r.__w=1}catch(e){}}
P.forEach(p=>{const s=document.querySelector('#b'+p.i+' span'),t=nm(p).slice(0,10);if(s&&s.textContent!==t)s.textContent=t});
_t()};
})();(function(){
const LV={easy:{rs:.82,dmg:.6,sp:.55,rec:.7,drain:.6,t:'Facile : rivaux plus lents, moins d’obstacles, dégâts réduits, turbo plus long.'},normal:{rs:1,dmg:1,sp:1,rec:1,drain:1,t:'Normal : la course équilibrée.'},pro:{rs:1.14,dmg:1.5,sp:1.7,rec:1.5,drain:1.35,t:'Pro : rivaux rapides, obstacles en masse, gros dégâts, turbo court.'}};
let cur='normal';try{const v=localStorage.getItem('guindo_level');if(LV[v])cur=v}catch(e){}
const Dm=()=>online?LV.normal:LV[cur];
const css=document.createElement('style');css.textContent='#lv button.sel{background:var(--ac2);outline:3px solid #fff}#lvn{font-family:system-ui,sans-serif;font-size:13px;margin:0;max-width:34ch}';document.head.appendChild(css);
const lv=document.createElement('div');lv.id='lv';lv.className='row';lv.innerHTML='<button data-l="easy">Facile</button><button data-l="normal">Normal</button><button data-l="pro">Pro</button>';
const ln=document.createElement('p');ln.id='lvn';$('mn').insertBefore(ln,$('msg'));$('mn').insertBefore(lv,ln);
function paint(){lv.querySelectorAll('button').forEach(b=>b.classList.toggle('sel',b.dataset.l===cur));ln.textContent=LV[cur].t+(online?'':' (En ligne : toujours Normal.)')}
lv.querySelectorAll('button').forEach(b=>b.onclick=()=>{cur=b.dataset.l;try{localStorage.setItem('guindo_level',cur)}catch(e){}paint()});paint();
const _sr=spawnRacer;spawnRacer=function(i){_sr(i);const e=foes[foes.length-1];e.s*=Dm().rs};
const _sf=spawnFoe;spawnFoe=function(b){_sf(b);const e=foes[foes.length-1];e.s*=Dm().rs};
const _h=hurt;hurt=function(p,d){_h(p,p.rem?d:d*Dm().dmg)};
let tl=performance.now();const _t=tick;
tick=function(){const n=performance.now(),dt=Math.min((n-tl)/1000,.05);tl=n;
if(st==='play'&&cdv<=0){const D=Dm(),k=D.sp-1;bt-=dt*k;et-=dt*k;ce-=dt*k;
foes.forEach(e=>{if(e.r&&e.stun>0)e.stun=Math.max(0,e.stun-dt*(D.rec-1))});
P.forEach(p=>{if(!p.rem&&p.bs)p.en=Math.max(0,Math.min(100,p.en+dt*32*(1-D.drain)))})}
_t()};
})();(function(){
const T=THREE,cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tx=(c,rx,ry)=>{const t=new T.CanvasTexture(c);if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=Math.min(8,ren.capabilities.getMaxAnisotropy())}return t};
const HZ=0xcfe3f5;sc.fog.color.set(HZ);sc.background=new T.Color(HZ);
const skyT=tx(cvs(4,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a66bd');g.addColorStop(.35,'#86b6e8');g.addColorStop(.5,'#cfe3f5');g.addColorStop(1,'#cfe3f5');x.fillStyle=g;x.fillRect(0,0,w,h)}));
const sky=new T.Mesh(new T.SphereGeometry(250,16,12),new T.MeshBasicMaterial({map:skyT,side:T.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-10;sky.frustumCulled=false;sc.add(sky);
const sunS=new T.Sprite(new T.SpriteMaterial({map:tx(cvs(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.25,'rgba(255,240,180,.8)');g.addColorStop(1,'rgba(255,230,160,0)');x.fillStyle=g;x.fillRect(0,0,64,64)})),fog:false,transparent:true,depthWrite:false}));sunS.scale.set(70,70,1);sunS.renderOrder=-9;sc.add(sunS);
const cT=tx(cvs(256,128,x=>{for(let i=0;i<16;i++){x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(30+Math.random()*196,45+Math.random()*40,18+Math.random()*22,0,6.3);x.fill()}})),cl=[];
for(let i=0;i<12;i++){const s=new T.Sprite(new T.SpriteMaterial({map:cT,transparent:true,depthWrite:false,fog:false,opacity:.9})),a=R(-1.1,1.1),r=R(150,215);s.userData.o=new T.Vector3(Math.sin(a)*r,R(45,100),-Math.cos(a)*r);s.scale.set(R(60,110),R(26,44),1);s.renderOrder=-8;sc.add(s);cl.push(s)}
const asp=tx(cvs(256,256,(x,w,h)=>{x.fillStyle='#3b3b40';x.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const v=40+Math.random()*50|0;x.fillStyle='rgba('+v+','+v+','+(v+4)+',.55)';x.fillRect(Math.random()*w,Math.random()*h,1.5,1.5)}
x.fillStyle='rgba(0,0,0,.18)';x.fillRect(w*.22,0,w*.12,h);x.fillRect(w*.66,0,w*.12,h);x.fillStyle='#e8e8e8';x.fillRect(w*.03,0,5,h);x.fillRect(w*.97-5,0,5,h);
x.strokeStyle='rgba(0,0,0,.35)';for(let i=0;i<4;i++){x.beginPath();x.moveTo(Math.random()*w,0);x.lineTo(Math.random()*w,h);x.stroke()}}),1,30);
const gr=tx(cvs(128,128,(x,w,h)=>{x.fillStyle='#3f7a35';x.fillRect(0,0,w,h);for(let i=0;i<2500;i++){x.fillStyle=Math.random()<.5?'rgba(80,140,60,.5)':'rgba(40,90,35,.5)';x.fillRect(Math.random()*w,Math.random()*h,2,3)}}),31,37.5);
road.material.map=asp;road.material.color.set(0xffffff);road.material.needsUpdate=true;road.onBeforeRender=()=>{asp.offset.y=-road.position.z/20};
ground.material.map=gr;ground.material.color.set(0xffffff);ground.material.needsUpdate=true;ground.onBeforeRender=()=>{gr.offset.y=-ground.position.z/16};
try{const pg=new T.PMREMGenerator(ren),es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(50,16,12),new T.MeshBasicMaterial({map:skyT,side:T.BackSide})));
const hs=new T.Mesh(new T.SphereGeometry(6,8,6),new T.MeshBasicMaterial({color:0xfff2c0}));hs.position.set(30,30,-20);es.add(hs);sc.environment=pg.fromScene(es).texture}catch(e){}
const bT=tx(cvs(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64)})),bG=new T.PlaneGeometry(1.7,3.4),bM=new T.MeshBasicMaterial({map:bT,transparent:true,depthWrite:false}),BL=new Map();
function blob(g,x,y,z,vis){let b=BL.get(g);if(!b){b=new T.Mesh(bG,bM);b.rotation.x=-Math.PI/2;sc.add(b);BL.set(g,b)}b.position.set(x,.04,z);b.scale.setScalar(1/(1+y*.5));b.visible=vis;b._u=1}
const pT=tx(cvs(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)})),pm=[];
function puff(x,y,z,col,add,sz,life,vy){if(pm.length>70)return;const s=new T.Sprite(new T.SpriteMaterial({map:pT,color:col,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,opacity:.6}));s.position.set(x,y,z);s.scale.setScalar(sz);sc.add(s);pm.push({s,t:0,l:life,sz,vy})}
const fx=document.createElement('div');fx.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 55%,rgba(0,0,0,.45) 100%)';document.body.appendChild(fx);
const sl=document.createElement('div');sl.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2;opacity:0;transition:opacity .25s;background:repeating-conic-gradient(from 0deg at 50% 60%,rgba(255,255,255,0) 0 5deg,rgba(255,255,255,.14) 5deg 5.6deg);-webkit-mask-image:radial-gradient(circle at 50% 60%,transparent 30%,#000 85%);mask-image:radial-gradient(circle at 50% 60%,transparent 30%,#000 85%)';document.body.appendChild(sl);
let tl=performance.now();const _t=tick;
tick=function(){const n=performance.now(),dt=Math.min((n-tl)/1000,.05);tl=n;
const play=st==='play'&&cdv<=0,me=P.find(p=>!p.rem);
if(play)P.forEach(p=>{if(p.rem||!p.alive)return;p._pt=(p._pt||0)-dt;if(p._pt<=0&&p.y<.3){p._pt=.06;puff(p.x+R(-.2,.2),.25,p.z+1.3,0xbdbdbd,0,.9,.7,.6);if(p.bs)puff(p.x,.55,p.z+1.7,0xff7a20,1,.7,.25,0)}});
for(let i=pm.length-1;i>=0;i--){const q=pm[i];q.t+=dt;if(q.t>=q.l){sc.remove(q.s);q.s.material.dispose();pm.splice(i,1);continue}const k=q.t/q.l;q.s.scale.setScalar(q.sz*(1+k*2.5));q.s.material.opacity=.6*(1-k);q.s.position.y+=q.vy*dt}
P.forEach(p=>blob(p.g,p.x,p.y,p.z,p.g.visible&&p.alive));foes.forEach(e=>blob(e.g,e.x,0,e.z,e.g.visible));
BL.forEach((b,g)=>{if(!b._u){sc.remove(b);BL.delete(g)}else b._u=0});
sky.position.copy(cam.position);sunS.position.set(cam.position.x+70,cam.position.y+75,cam.position.z-190);
cl.forEach(s=>{s.userData.o.x+=dt*.8;s.position.copy(cam.position).add(s.userData.o)});
sl.style.opacity=(me&&me.bs&&st==='play')?.7:0;
_t()};
})();(function(){
const T=THREE,LS=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},SV=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let fsTry=0;
async function goL(){try{const d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen)await d.requestFullscreen({navigationUI:'hide'})}catch(e){}try{if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape')}catch(e){}}
addEventListener('pointerdown',()=>{if(!document.fullscreenElement&&fsTry++<4)goL()});
const rot=$('rot');rot.style.flexDirection='column';rot.innerHTML='<div style="font-size:28px;margin-bottom:14px;color:var(--ac)">Guindo : Iron Valhalla</div><button id="rotb" style="font:inherit;font-size:22px;padding:12px 24px;background:var(--ac);color:#1a0804;border:3px solid var(--ac2);border-radius:4px">▶ Toucher pour jouer</button><div style="font-family:system-ui,sans-serif;font-size:14px;margin-top:14px">Le jeu passe en paysage tout seul. Sinon, tourne ton téléphone.</div>';$('rotb').onclick=goL;
const css=document.createElement('style');css.textContent='#ov{background:linear-gradient(90deg,rgba(8,3,1,.94) 0,rgba(8,3,1,.82) 42%,rgba(8,3,1,0) 100%);justify-content:flex-start;padding:10px 4vw;overflow:hidden}#mn{width:min(48%,430px);align-items:flex-start;text-align:left;overflow:auto;max-height:100%;gap:8px;touch-action:pan-y}.logo{font-size:clamp(32px,12vh,64px);line-height:.9;margin:0;color:var(--ac);text-shadow:0 4px 0 #000,0 0 24px rgba(255,106,26,.5);letter-spacing:.04em}.logo small{display:block;font-size:.34em;color:var(--ac2);letter-spacing:.3em}.pnl{display:none;flex-direction:column;gap:8px;align-items:flex-start;width:100%}.pnl.on{display:flex}.pnl .row{justify-content:flex-start}.big{width:100%;font:inherit;font-size:clamp(17px,5.5vh,24px);padding:9px 18px;text-align:left;background:linear-gradient(90deg,var(--ac),#c2410c);color:#fff;border:0;border-left:6px solid var(--ac2);clip-path:polygon(0 0,100% 0,96% 100%,0 100%);text-shadow:0 2px 0 rgba(0,0,0,.4)}.big.alt{background:linear-gradient(90deg,#2d2d38,#15151c)}.bk{font:inherit;background:none;border:0;color:var(--fg);font-size:16px;text-decoration:underline;padding:4px 0}.row button.sel{background:var(--ac2);outline:3px solid #fff}.pnl .row button,.pnl>button:not(.big):not(.bk){font:inherit;font-size:15px;padding:6px 12px;background:var(--ac);color:#1a0804;border:3px solid var(--ac2);border-radius:4px}';document.head.appendChild(css);
const mn=$('mn'),helpP=[...mn.querySelectorAll('p')].find(p=>p.textContent.indexOf('Manette :')===0);
const logo=document.createElement('div');logo.className='logo';logo.innerHTML='GUINDO<small>IRON VALHALLA</small>';mn.insertBefore(logo,mn.firstChild);
const pn={},mkp=id=>{const d=document.createElement('div');d.className='pnl';mn.appendChild(d);pn[id]=d;return d};
const home=mkp('home'),play=mkp('play'),onl=mkp('onl'),set=mkp('set');
function show(id){for(const k in pn)pn[k].classList.toggle('on',k===id)}
const big=(t,c,f)=>{const b=document.createElement('button');b.className='big '+(c||'');b.textContent=t;b.onclick=f;return b},bk=()=>{const b=document.createElement('button');b.className='bk';b.textContent='← Retour';b.onclick=()=>show('home');return b},lb=t=>{const d=document.createElement('div');d.textContent=t;d.style.cssText='font-size:15px;color:var(--ac2);letter-spacing:.06em';return d};
const offl=document.createElement('p');offl.textContent='📴 Hors ligne : tout marche sauf le multijoueur.';offl.style.display='none';
[$('msg'),big('▶  JOUER','',()=>show('play')),big('🌐  EN LIGNE','alt',()=>{show('onl');refreshNet()}),big('⚙  RÉGLAGES','alt',()=>show('set')),offl,$('who'),$('pads')].filter(Boolean).forEach(e=>home.appendChild(e));
[$('g1').parentNode,bk()].forEach(e=>play.appendChild(e));
[$('mk').parentNode,$('lob'),bk()].filter(Boolean).forEach(e=>onl.appendChild(e));
const CAMS=['Arrière','Conducteur','Large'],QS=[['auto','Auto'],['max','Max'],['eco','Éco']];
let cm=+LS('guindo_cam',0)||0,q=LS('guindo_q','auto'),fpsEl=null;
const cr=document.createElement('div');cr.className='row';CAMS.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>setCam(i);cr.appendChild(b)});
const qr=document.createElement('div');qr.className='row';QS.forEach(a=>{const b=document.createElement('button');b.textContent=a[1];b.onclick=()=>setQ(a[0]);qr.appendChild(b)});
const fb=document.createElement('button');fb.textContent='FPS : non';fb.onclick=()=>{if(fpsEl){fpsEl.remove();fpsEl=null;fb.textContent='FPS : non'}else{fpsEl=document.createElement('div');fpsEl.style.cssText='position:fixed;left:8px;bottom:6px;z-index:5;font:12px monospace;color:#fff;text-shadow:0 1px 0 #000';document.body.appendChild(fpsEl);fb.textContent='FPS : oui'}};
[$('lv')?lb('Niveau'):null,$('lv'),$('lvn'),lb('Caméra (en jeu : bouton 📷, touche C ou LB)'),cr,lb('Qualité'),qr,fb,$('who'),helpP,bk()].filter(Boolean).forEach(e=>set.appendChild(e));
const camB=document.createElement('button');camB.style.cssText='position:fixed;left:calc(50% + 30px);bottom:calc(env(safe-area-inset-bottom,0px) + 14px);z-index:5;height:44px;border-radius:22px;padding:0 12px;border:2px solid var(--ac);background:var(--panel);color:var(--fg);font:inherit;font-size:14px';camB.onclick=()=>setCam((cm+1)%3);document.body.appendChild(camB);
function paint(){[...cr.children].forEach((b,i)=>b.classList.toggle('sel',i===cm));[...qr.children].forEach((b,i)=>b.classList.toggle('sel',QS[i][0]===q));camB.textContent='📷 '+CAMS[cm]}
function setCam(i){cm=i;SV('guindo_cam',i);cam.up.set(0,1,0);paint()}
let pr=1;const mxp=()=>Math.min(devicePixelRatio,2);
function setPR(v){pr=Math.max(.6,Math.min(v,mxp()));ren.setPixelRatio(pr);rs()}
function setQ(v){q=v;SV('guindo_q',v);setPR(v==='max'?mxp():v==='eco'?.75:Math.min(devicePixelRatio,1.5));paint()}
setQ(q);show('home');
addEventListener('keydown',e=>{if(e.code==='KeyC'&&!e.repeat&&document.activeElement.tagName!=='INPUT')setCam((cm+1)%3)});
const _o=over;over=function(m){_o(m);show('home')};
function refreshNet(){const on=navigator.onLine;['mk','jn'].forEach(i=>{const b=$(i);if(b){b.disabled=!on;b.style.opacity=on?'':'.4'}});offl.style.display=on?'none':'block';if(!on&&$('lt')){$('lob').style.display='block';$('lt').textContent='Hors ligne : le multijoueur est indisponible.'}}
addEventListener('online',refreshNet);addEventListener('offline',refreshNet);refreshNet();
try{if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('/sw.js').catch(()=>{})}catch(e){}
let tt=0;const _r=ren.render.bind(ren);
ren.render=function(s,c){if(c===cam){try{adj()}catch(e){}}_r(s,c)};
function adj(){const me=P.find(p=>!p.rem);
if(st==='menu'||st==='over'){const b=P[0];if(!b)return;b.g.visible=true;const a=tt*.35,r=6.2,fx=-Math.sin(a),fz=-Math.cos(a);cam.position.set(b.x+Math.sin(a)*r,1.5+Math.sin(tt*.2)*.3,b.z+Math.cos(a)*r);cam.up.set(0,1,0);cam.lookAt(b.x+fz*1.9,1.1,b.z-fx*1.9);return}
if(st!=='play'||!me)return;
const v=me._v||(me._v=me.g.children.find(c=>c.userData&&c.userData.arms));
if(cm===1&&me.alive){if(v)v.visible=false;const ln=-me.vx*.02;cam.position.set(me.x,me.y+1.98,me.z+.3);cam.up.set(Math.sin(ln),Math.cos(ln),0);cam.lookAt(me.x+me.vx*.04,me.y+1.5,me.z-25);cam.fov+=26;cam.updateProjectionMatrix()}
else{if(v)v.visible=true;cam.up.set(0,1,0);if(cm===2){cam.position.set(me.x*.5,9,me.z+17);cam.lookAt(me.x*.5,0,me.z-22)}}}
const pc=document.createElement('canvas');pc.width=pc.height=64;{const x=pc.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
const pTx=new T.CanvasTexture(pc),pf=[];
function fire(x,y,z){if(pf.length>60)return;const s=new T.Sprite(new T.SpriteMaterial({map:pTx,color:0xff8a20,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.8}));s.position.set(x,y,z);s.scale.setScalar(.9);sc.add(s);pf.push({s,t:0})}
let tl=performance.now(),acc=0,fc=0,lowT=0,hiT=0,mv0,lbv=0,env0=null;const _t=tick;
tick=function(){const n=performance.now(),raw=(n-tl)/1000,dt=Math.min(raw,.05);tl=n;tt+=dt;
acc+=raw;fc++;if(acc>=.5){const f=fc/acc;if(fpsEl)fpsEl.textContent=Math.round(f)+' FPS';
if(q==='auto'&&st==='play'){if(f<54){lowT+=acc;hiT=0;if(lowT>=1){lowT=0;if(pr>.62)setPR(pr-.12);else if(f<46&&sc.environment){env0=sc.environment;sc.environment=null}}}else if(f>=58.5){hiT+=acc;lowT=0;if(hiT>=6){hiT=0;if(pr<Math.min(devicePixelRatio,1.5))setPR(pr+.1)}}}acc=0;fc=0}
const m=st==='menu'||st==='over';if(m!==mv0){mv0=m;['hud','ctl','pg'].forEach(i=>{const e=$(i);if(e)e.style.visibility=m?'hidden':''})}
camB.style.display=st==='play'?'':'none';
const gp=navigator.getGamepads?navigator.getGamepads():[];let lb4=0;for(const g of gp)if(g&&g.connected&&g.buttons[4]&&g.buttons[4].pressed)lb4=1;if(lb4&&!lbv)setCam((cm+1)%3);lbv=lb4;
if(st==='play'&&cdv<=0)foes.forEach(e=>{if(!e.r)return;if(!e.s0)e.s0=e.s;e.tc=(e.tc==null?R(2,5):e.tc)-dt;
if(e.tb>0){e.tb-=dt;if(e.stun>0)e.tb=0}else if(e.tc<=0&&!(e.stun>0)){e.tb=R(1,1.8);const L=LS('guindo_level','normal');e.tc=L==='pro'?R(3,6):L==='easy'?R(10,14):R(5,9)}
e.s=e.s0*(e.tb>0?1.3:1);if(e.tb>0){e.fT=(e.fT||0)-dt;if(e.fT<=0){e.fT=.04;fire(e.x+R(-.2,.2),.55,e.z+1.7)}}});
for(let i=pf.length-1;i>=0;i--){const o=pf[i];o.t+=dt;if(o.t>=.25){sc.remove(o.s);o.s.material.dispose();pf.splice(i,1);continue}o.s.scale.setScalar(.9*(1+o.t*4));o.s.material.opacity=.8*(1-o.t/.25)}
_t()};
})();(function(){
const T=THREE,LS=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
const PC=[0xff5a1a,0x2a8bff,0x35c050,0xd040ff],PK=[0xa01010,0x0f7a8a,0x1a6a20,0x701a90],RL={0xe2b08c:'skin',0x7a5530:'fur',0x4a2e1a:'lea',0x8a8f98:'mail',0x8a4a1a:'beard',0xc88a3a:'hair'};
const BIKES=[{n:'Rouille',p:0,d:'moto de départ',sp:0},{n:'Chopper Fenrir',p:800,c:0x8c1d18,sp:.03,x:'chop',d:'+3 % vitesse'},{n:'Sport Valkyrie',p:1500,c:0xe9eef5,sp:.05,x:'sport',d:'+5 % vitesse'},{n:'Cruiser Odin',p:2500,c:0x15151a,sp:.06,x:'cruise',d:'+6 % vitesse'},{n:'Dragon Ragnarök',p:4000,c:0xff4a0a,sp:.08,x:'flame',d:'+8 % vitesse'},{n:'Mjölnir Or',p:7000,c:0xffc828,sp:.1,x:'gold',d:'+10 % vitesse'}];
const VIKS=[{n:'Ragnar',p:0,d:'viking de départ'},{n:'Lagertha',p:600,skin:0xf0c8a8,hair:0xe8c860,beard:null,x:'maid',d:'guerrière'},{n:'Bjorn',p:1200,skin:0x8a5a3a,hair:0x1a1410,beard:0x1a1410,d:'barbe noire'},{n:'Ivar',p:1800,skin:0xf4ddc8,hair:0xeeeeee,beard:0xdddddd,d:'cheveux blancs'},{n:'Ulfric',p:2600,skin:0xd9a47c,hair:0x6b6b70,beard:0x55555a,x:'wolf',d:'peau de loup'},{n:'Roi Sigurd',p:4000,skin:0xe2b08c,hair:0xb06a20,beard:0xb06a20,x:'crown',d:'couronne'}];
const OUTS=[{n:'Classique',p:0,d:'cuir brun'},{n:'Garde Rouge',p:400,cape:0xa01010,vest:0x6a1414,col:0xc02020},{n:'Forêt',p:700,cape:0x1a5a22,vest:0x2f4a22,col:0x30a040},{n:'Loup Gris',p:900,cape:0x6a6e76,vest:0x55555d,col:0xcccccc,fur:0xb8bcc4},{n:'Nuit Noire',p:1500,cape:0x151518,vest:0x1a1a1e,col:0xd02020,mail:0x333338},{n:'Or Royal',p:2000,cape:0x5a1a8a,vest:0x8a6a10,col:0xffd040,mail:0xd4a017}];
let S={og:300,own:{b:[0],v:[0],o:[0]},eq:{b:0,v:0,o:0}};try{const x=JSON.parse(LS('guindo_shop','null'));if(x&&x.own&&x.eq)S=x}catch(e){}
const save=()=>{try{localStorage.setItem('guindo_shop',JSON.stringify(S))}catch(e){}};
let prev=null;const eqc=()=>S.eq.b+'.'+S.eq.v+'.'+S.eq.o,pvc=()=>{const p=prev||{},e=S.eq;return(p.k==='b'?p.i:e.b)+'.'+(p.k==='v'?p.i:e.v)+'.'+(p.k==='o'?p.i:e.o)};
const M=(c,m,r,e)=>new T.MeshStandardMaterial({color:c,metalness:m||0,roughness:r==null?.6:r,emissive:e||0});
function applySkin(p,k){const g=p.g,a=String(k).split('.').map(Number),B=BIKES[a[0]]||BIKES[0],V=VIKS[a[1]]||VIKS[0],O=OUTS[a[2]]||OUTS[0],col=PC[p.i],cp=PK[p.i];
if(!p._o){p._o=new Map();g.traverse(o=>{const m=o.isMesh&&o.material;if(m&&m.color&&!p._o.has(m))p._o.set(m,{c:m.color.getHex(),e:m.emissive?m.emissive.getHex():0,m:m.metalness,r:m.roughness})})}
(p._x||[]).forEach(o=>o.parent&&o.parent.remove(o));p._x=[];p._sp=B.sp;
p._o.forEach((o,m)=>{m.color.setHex(o.c);if(m.emissive)m.emissive.setHex(o.e);if(o.m!=null){m.metalness=o.m;m.roughness=o.r}
const r=o.c===col&&o.m>.5?'paint':o.c===col?'chest':(o.c===cp&&o.r>.8)?'cape':RL[o.c];
if(r==='paint'&&B.c!=null){m.color.setHex(B.c);if(B.x==='gold'){m.metalness=1;m.roughness=.2}if(B.x==='flame')m.emissive.setHex(0x3a1200)}
else if(r==='skin'&&V.skin)m.color.setHex(V.skin);else if(r==='hair'&&V.hair)m.color.setHex(V.hair);else if(r==='beard'&&V.beard)m.color.setHex(V.beard);
else if(r==='cape'&&O.cape)m.color.setHex(O.cape);else if(r==='lea'&&O.vest)m.color.setHex(O.vest);else if(r==='chest'&&O.col)m.color.setHex(O.col);
else if(r==='mail'&&O.mail){m.color.setHex(O.mail);if(O.mail===0xd4a017){m.metalness=1;m.roughness=.25}}
else if(r==='fur'){const f=O.fur||(V.x==='wolf'?0x8a8f96:0);if(f)m.color.setHex(f)}});
g.traverse(o=>{const q=o.isMesh&&p._o.get(o.material);if(q&&q.c===0x8a4a1a)o.visible=V.beard!==null});
const v=g.children.find(c=>c.userData&&c.userData.arms),chr=M(0xd8d8e0,.9,.25),gold=M(0xffc828,1,.25),glow=M(0xff6a00,0,.5,0xff5500),lea=M(0x2a1a10,0,.8),gl=new T.MeshStandardMaterial({color:0x9fd0ff,transparent:true,opacity:.45});
const ex=(par,geo,mat,x,y,z,rx)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.x=rx||0;par.add(m);p._x.push(m)},bx=(a,b,c)=>new T.BoxGeometry(a,b,c),cy=(a,b,c)=>new T.CylinderGeometry(a,b,c,8);
if(B.x==='chop'){ex(g,cy(.03,.03,.9),chr,0,1.25,1.15,.2);[-1,1].forEach(s=>ex(g,cy(.025,.025,.5),chr,s*.45,1.7,-.78))}
if(B.x==='sport'){ex(g,bx(.5,.5,.55),M(B.c,.6,.3),0,1.25,-.98,.2);ex(g,bx(.42,.34,.03),gl,0,1.6,-.93,.5)}
if(B.x==='cruise')[-1,1].forEach(s=>ex(g,bx(.24,.36,.62),lea,s*.43,.78,.85));
if(B.x==='flame')[-1,1].forEach(s=>{ex(g,bx(.02,.2,.55),glow,s*.29,1.17,-.3);ex(g,new T.SphereGeometry(.07,8,6),glow,s*.33,.48,1.25)});
if(v){if(V.x==='crown')ex(v,new T.TorusGeometry(.27,.05,6,12),gold,0,2.4,0,1.57);
if(V.x==='maid')[-1,1].forEach(s=>ex(v,cy(.06,.04,.9),M(V.hair,0,.9),s*.26,1.7,.1));
if(V.x==='wolf')ex(v,bx(.95,.3,.6),M(0x8a8f96,0,1),0,1.82,.02)}}
const mn=$('mn'),home=mn.querySelector('.pnl'),pls=()=>mn.querySelectorAll('.pnl');
const css=document.createElement('style');css.textContent='.pnl{display:none;flex-direction:column;gap:8px;align-items:flex-start;width:100%}.pnl.on{display:flex}';document.head.appendChild(css);
const sp=document.createElement('div');sp.className='pnl';mn.appendChild(sp);
const hd=document.createElement('div');hd.style.cssText='font-size:18px;color:var(--ac2)';const tabs=document.createElement('div');tabs.className='row';
const list=document.createElement('div');list.style.cssText='display:flex;flex-direction:column;gap:6px;width:100%';
const bkb=document.createElement('button');bkb.className='bk';bkb.textContent='← Retour';sp.append(hd,tabs,list,bkb);
let tab='b';const CAT={b:BIKES,v:VIKS,o:OUTS},NM={b:'Motos',v:'Vikings',o:'Tenues'};
['b','v','o'].forEach(k=>{const b=document.createElement('button');b.textContent=NM[k];b.onclick=()=>{tab=k;prev=null;draw()};tabs.appendChild(b)});
function draw(){hd.textContent='🪙 '+S.og+' OG';[...tabs.children].forEach((b,i)=>b.classList.toggle('sel','bvo'[i]===tab));list.innerHTML='';
CAT[tab].forEach((it,i)=>{const own=S.own[tab].includes(i),eq=S.eq[tab]===i,r=document.createElement('div');
r.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 10px;background:rgba(255,255,255,.07);border-left:4px solid '+(eq?'var(--ac2)':'transparent')+';font-family:system-ui,sans-serif;font-size:14px';
const t=document.createElement('span');t.textContent=it.n+(it.d?' · '+it.d:'');
const b=document.createElement('button');b.style.cssText='font:inherit;font-size:14px;padding:5px 10px;background:var(--ac);color:#1a0804;border:2px solid var(--ac2);border-radius:4px;white-space:nowrap';b.textContent=eq?'Équipé ✓':own?'Équiper':'Acheter '+it.p+' OG';
b.onclick=e=>{e.stopPropagation();if(eq)return;if(own)S.eq[tab]=i;else if(S.og>=it.p){S.og-=it.p;S.own[tab].push(i);S.eq[tab]=i}else{hd.textContent='Il te manque '+(it.p-S.og)+' OG';return}prev=null;save();draw()};
r.onclick=()=>{prev={k:tab,i}};r.append(t,b);list.appendChild(r)})}
const bg=document.createElement('button');bg.className='big alt';bg.textContent='🛒  BOUTIQUE';bg.onclick=()=>{pls().forEach(d=>d.classList.toggle('on',d===sp));draw()};
bkb.onclick=()=>{prev=null;pls().forEach(d=>d.classList.toggle('on',d===home))};
const wl=document.createElement('div');wl.style.cssText='font-size:18px;color:var(--ac2)';
if(home){const b0=home.querySelector('.big');b0.insertAdjacentElement('afterend',bg);home.insertBefore(wl,b0)}
const ogv=document.createElement('div');ogv.style.cssText='font-size:15px;color:var(--ac2)';document.querySelector('.mid').appendChild(ogv);
const ts=document.createElement('div');ts.style.cssText='position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:30;font-size:34px;color:var(--ac2);text-shadow:0 3px 0 #000;opacity:0;transition:opacity .4s;pointer-events:none';document.body.appendChild(ts);
const toast=t=>{ts.textContent=t;ts.style.opacity=1;setTimeout(()=>ts.style.opacity=0,3000)};
function award(){const me=P.find(p=>!p.rem);if(!me)return 0;const lv=LS('guindo_level','normal'),mul=online?.8:lv==='pro'?1.5:lv==='easy'?.7:1,dist=Math.max(0,Math.min(RACE,8-me.z)),rk=me.rk||99;
const g=Math.round((me.fin?dist/20+({1:500,2:300,3:200}[rk]||100):dist/40)*mul+kills*8);S.og+=g;save();return g}
let wx=LS('guindo_w','sun'),shOn=false,lowC=0,lowS=false,acc=0,fc=0,aw=1,lastSt='menu';
const tint=document.createElement('div');tint.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1;background:rgba(55,70,90,.35);opacity:0;transition:opacity .6s';document.body.appendChild(tint);
const RN=300,rg=new T.BufferGeometry(),rp=new Float32Array(RN*6),rd=[],rv=[];for(let i=0;i<RN;i++){rd.push([R(-12,12),R(0,14),R(-34,4)]);rv.push(R(22,34))}
rg.setAttribute('position',new T.BufferAttribute(rp,3));const rl=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xcfd8e3,transparent:true,opacity:.45}));rl.frustumCulled=false;rl.visible=false;sc.add(rl);
function setWx(v){wx=v;try{localStorage.setItem('guindo_w',v)}catch(e){}rl.visible=v==='rain';tint.style.opacity=v==='rain'?1:0;const c=v==='rain'?0x9aa7b5:0xcfe3f5;sc.fog.color.set(c);if(sc.background&&sc.background.set)sc.background.set(c);[...wr.children].forEach((b,i)=>b.classList.toggle('sel',['sun','rain'][i]===v))}
const wr=document.createElement('div');wr.className='row';[['sun','☀ Soleil'],['rain','🌧 Pluie']].forEach(a=>{const b=document.createElement('button');b.textContent=a[1];b.onclick=()=>setWx(a[0]);wr.appendChild(b)});
const pns=mn.querySelectorAll('.pnl'),set=pns[3];if(set){const l=document.createElement('div');l.textContent='Météo';l.style.cssText='font-size:15px;color:var(--ac2);letter-spacing:.06em';set.insertBefore(wr,set.lastChild);set.insertBefore(l,wr)}
setWx(wx);
const sc2=sun.shadow.camera;sc2.left=-12;sc2.right=12;sc2.top=18;sc2.bottom=-18;sc2.near=1;sc2.far=70;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun.target);ground.receiveShadow=road.receiveShadow=true;
function setSh(on){if(on===shOn)return;shOn=on;ren.shadowMap.enabled=on;ren.shadowMap.type=T.PCFSoftShadowMap;sun.castShadow=on;sc.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true)})}
let tl=performance.now();const _t=tick;
tick=function(){const n=performance.now(),raw=(n-tl)/1000,dt=Math.min(raw,.05);tl=n;
const me=P.find(p=>!p.rem)||P[0],eq=eqc(),want=(st==='menu'||st==='over')?pvc():eq;
P.forEach(p=>{if(p.rem){const pe=online&&online.room?online.room.peers().find(q=>q.peer===p.peer):null,k=pe&&pe.presence&&pe.presence.k;if(typeof k==='string'&&/^\d\.\d\.\d$/.test(k)&&p._sk!==k){applySkin(p,k);p._sk=k}}else if(p.ii===0&&p._sk!==want){applySkin(p,want);p._sk=want}});
if(online&&online.room&&!online.room.__k){try{const r=online.room,pr=r.presence;r.presence=function(o){o.k=eqc();return pr.call(r,o)};r.__k=1}catch(e){}}
if(st==='play'&&cdv<=0&&!online)P.forEach(p=>{if(!p.rem&&p.alive&&!p.fin&&p.ii===0&&p._sp)p.z-=(p.spd||0)*dt*p._sp});
acc+=raw;fc++;if(acc>=.5){lowC=(fc/acc<42&&st==='play')?lowC+1:0;if(lowC>=4)lowS=true;acc=0;fc=0}
setSh(LS('guindo_q','auto')!=='eco'&&!lowS);
if(shOn&&me){sun.position.set(me.x+9,18,me.z+8);sun.target.position.set(me.x,0,me.z-4);sun.target.updateMatrixWorld();if(!me._cs){me._cs=1;me.g.traverse(o=>{if(o.isMesh)o.castShadow=true})}bars.forEach(b=>{if(!b.m._cs){b.m._cs=1;b.m.castShadow=true}})}
if(rl.visible){const a=rg.attributes.position.array;for(let i=0;i<RN;i++){const o=rd[i];o[1]-=rv[i]*dt;o[2]+=40*dt;if(o[1]<0)o[1]=14;if(o[2]>4)o[2]-=38;const x=cam.position.x+o[0],z=cam.position.z+o[2];a[i*6]=x;a[i*6+1]=o[1];a[i*6+2]=z;a[i*6+3]=x;a[i*6+4]=o[1]+.7;a[i*6+5]=z-.4}rg.attributes.position.needsUpdate=true}
const og='🪙 '+S.og+' OG';if(ogv.textContent!==og){ogv.textContent=og;wl.textContent=og}
if(st==='play')aw=0;
if(lastSt==='play'&&(st==='podium'||st==='over')&&!aw){aw=1;const g=award();toast('+'+g+' OG');if(st==='over')$('msg').textContent+=' +'+g+' OG';else{const pt=$('pt');if(pt)pt.innerHTML+='<br><b>+'+g+' OG</b>'}}
lastSt=st;_t()};
})();(function(){
const H='8c970d2e1baa6c34e00f1bef6062c13eb0ddaefe29d306dfd36cf1f728736fea';
const lg=document.querySelector('#mn .logo');
const box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:40;display:none;align-items:center;justify-content:center;flex-direction:column;gap:10px;background:rgba(8,3,1,.96);color:var(--fg);text-align:center';
box.innerHTML='<div style="font-size:26px;color:var(--ac)">Mode développeur</div><input id="dvc" type="password" placeholder="Code secret" autocomplete="off" style="font:inherit;font-size:20px;width:16ch;text-align:center;padding:8px;border:3px solid var(--ac);background:var(--panel);color:var(--fg);border-radius:4px"><small id="dvm" style="min-height:16px;font-family:system-ui,sans-serif"></small><div class="row"><button id="dvo">Activer</button><button id="dvx">Annuler</button></div>';
document.body.appendChild(box);
['keydown','keyup'].forEach(e=>$('dvc').addEventListener(e,ev=>ev.stopPropagation()));
async function sh(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
$('dvx').onclick=()=>{box.style.display='none'};
$('dvo').onclick=async()=>{const m=$('dvm');let ps='';try{ps=(localStorage.getItem('guindo_pseudo')||'').toLowerCase()}catch(e){}
if(ps!=='oumar_gold'){m.textContent='Mets d’abord le pseudo oumar_gold.';return}
let ok=false;try{ok=(await sh($('dvc').value.trim()))===H}catch(e){}
if(!ok){m.textContent='Code incorrect.';return}
try{const x=JSON.parse(localStorage.getItem('guindo_shop')||'null')||{own:{b:[0],v:[0],o:[0]},eq:{b:0,v:0,o:0}};x.og=Math.max(x.og||0,1000000);localStorage.setItem('guindo_shop',JSON.stringify(x))}catch(e){}
m.textContent='Solde mis à 1 000 000 OG !';setTimeout(()=>location.reload(),900)};
let n=0,t0=0;if(lg)lg.addEventListener('click',()=>{const t=Date.now();if(t-t0>3000)n=0;t0=t;if(++n>=5){n=0;$('dvc').value='';$('dvm').textContent='';box.style.display='flex'}});
})();(function(){
function fix(g){if(g._h)return;const v=g.children.find(c=>c.userData&&c.userData.arms);if(!v)return;g._h=1;v.position.set(0,.34,.4);v.rotation.x=-.4;v.userData.arms.forEach((a,i)=>{a.rotation.x=1.7;a.rotation.z=i?.2:-.2})}
const _t=tick;tick=function(){P.forEach(p=>fix(p.g));foes.forEach(e=>fix(e.g));_t()};
})();(function(){
const T=THREE,LS=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
const PC=[0xff5a1a,0x2a8bff,0x35c050,0xd040ff],PK=[0xa01010,0x0f7a8a,0x1a6a20,0x701a90],RL={0xe2b08c:'skin',0x7a5530:'fur',0x4a2e1a:'lea',0x8a8f98:'mail',0x8a4a1a:'beard',0xc88a3a:'hair'};
const BK=[{n:'Rouille',p:0,t:'naked',sp:0,k:'Naked',d:'moto de départ'},{n:'Chopper Fenrir',p:800,c:0x8c1d18,t:'chopper',sp:.03,k:'Chopper',d:'+3 % vitesse'},{n:'Sport Valkyrie',p:1500,c:0xe9eef5,c2:0x2a3a6a,t:'sport',sp:.05,k:'Sport',d:'+5 % vitesse'},{n:'Cruiser Odin',p:2500,c:0x15151a,t:'cruiser',sp:.06,k:'Cruiser',d:'+6 % vitesse'},{n:'Dragon Ragnarök',p:4000,c:0xff4a0a,t:'naked',x:'flame',sp:.08,k:'Naked',d:'+8 % vitesse'},{n:'Mjölnir Or',p:7000,c:0xffc828,c2:0x222222,t:'sport',x:'gold',sp:.1,k:'Sport',d:'+10 % vitesse'},
{n:'Maxi-scooter (type Yamaha T-Max)',p:600,c:0x2c3e66,c2:0x9aa3b5,t:'scooter',sp:.02,k:'Scooter',d:'+2 % vitesse'},{n:'Trail Africa (type Honda)',p:1200,c:0xc8201a,c2:0xf2f2f2,t:'trail',sp:.03,k:'Trail',d:'+3 % vitesse'},{n:'Cross KX (type Kawasaki)',p:1800,c:0x35c050,c2:0xf2f2f2,t:'cross',sp:.05,k:'Cross',d:'+5 % vitesse'},{n:'Sportive Ninja (type Kawasaki)',p:3000,c:0x62d52a,c2:0x111111,t:'sport',sp:.07,k:'Sport',d:'+7 % vitesse'},{n:'Sportive CBR (type Honda)',p:3500,c:0xd01818,c2:0xf2f2f2,t:'sport',sp:.08,k:'Sport',d:'+8 % vitesse'},{n:'Sportive R1 (type Yamaha)',p:4000,c:0x1f3fcf,c2:0xf2f2f2,t:'sport',sp:.09,k:'Sport',d:'+9 % vitesse'},
{n:'Cross YZ (type Yamaha)',p:2200,c:0x1f3fcf,c2:0xf5d020,t:'cross',sp:.06,k:'Cross',d:'+6 % vitesse'},{n:'Trail GS Aventure',p:3200,c:0xf0a020,c2:0x222222,t:'trail',sp:.07,k:'Trail',d:'+7 % vitesse'},{n:'Tourer Gold Wing (type Honda)',p:5200,c:0x7a1018,c2:0xd8d8e0,t:'cruiser',sp:.07,k:'Cruiser',d:'+7 % vitesse'},{n:'Scooter Sport 300',p:1000,c:0xd04010,c2:0x222222,t:'scooter',sp:.03,k:'Scooter',d:'+3 % vitesse'},{n:'MotoGP Prototype',p:9000,c:0xf0f0f0,c2:0xd01818,t:'motogp',sp:.13,k:'MotoGP',d:'+13 % vitesse'},{n:'MotoGP Rouge',p:9500,c:0xcc1010,c2:0x111111,t:'motogp',sp:.14,k:'MotoGP',d:'+14 % vitesse'}];
const VK=[{n:'Ragnar',p:0,d:'viking de départ'},{n:'Lagertha',p:600,skin:0xf0c8a8,hair:0xe8c860,beard:null,x:'maid',d:'guerrière'},{n:'Bjorn',p:1200,skin:0x8a5a3a,hair:0x1a1410,beard:0x1a1410,d:'barbe noire'},{n:'Ivar',p:1800,skin:0xf4ddc8,hair:0xeeeeee,beard:0xdddddd,d:'cheveux blancs'},{n:'Ulfric',p:2600,skin:0xd9a47c,hair:0x6b6b70,beard:0x55555a,x:'wolf',d:'peau de loup'},{n:'Roi Sigurd',p:4000,skin:0xe2b08c,hair:0xb06a20,beard:0xb06a20,x:'crown',d:'couronne'},
{n:'Harald',p:1500,skin:0xe2b08c,hair:0xc0392b,beard:0xc0392b,d:'barbe rousse'},{n:'Freydis',p:2200,skin:0xe8c4a4,hair:0x2a1a14,beard:null,x:'maid',d:'guerrière brune'},{n:'Rollo',p:3000,skin:0xc99a74,hair:0x77777c,beard:0x77777c,d:'vieux loup'},{n:'Odin',p:6000,skin:0xe6c9aa,hair:0xf0f0f0,beard:0xf0f0f0,x:'crown',d:'roi des dieux'}];
const OT=[{n:'Classique',p:0,d:'cuir brun'},{n:'Garde Rouge',p:400,cape:0xa01010,vest:0x6a1414,col:0xc02020},{n:'Forêt',p:700,cape:0x1a5a22,vest:0x2f4a22,col:0x30a040},{n:'Loup Gris',p:900,cape:0x6a6e76,vest:0x55555d,col:0xcccccc,fur:0xb8bcc4},{n:'Nuit Noire',p:1500,cape:0x151518,vest:0x1a1a1e,col:0xd02020,mail:0x333338},{n:'Or Royal',p:2000,cape:0x5a1a8a,vest:0x8a6a10,col:0xffd040,mail:0xd4a017},
{n:'Berserker',p:1100,cape:0x5a3a1e,vest:0x3a2616,col:0x8a5a2a,fur:0x6a4a2a},{n:'Drakkar Bleu',p:1300,cape:0x1a3a7a,vest:0x1a2a4a,col:0x3a6ad0},{n:'Valkyrie Argent',p:2600,cape:0xdde3ea,vest:0x8a94a4,col:0xffffff,mail:0xc4ccd8},{n:'Jarl Pourpre',p:3400,cape:0x6a0f2a,vest:0x3a0a18,col:0xffc828,mail:0xd4a017}];
const FLAME=[['b',.02,.2,.55,'F',.29,1.17,-.3,0,0,'m'],['s',.07,1,1,1,'F',.33,.48,1.25,'m']];
const SPORT=[['s',.3,1,.85,1.6,'P',0,1.02,-.95],['b',.55,.45,1,'P',0,.82,-.4,0,0],['b',.08,.45,.9,'Q',.28,.82,-.45,0,0,'m'],['b',.4,.34,.03,'G',0,1.45,-.85,.6,0],['s',.3,.9,.7,1.5,'P',0,1.22,-.2],['b',.3,.12,.8,'Q',0,1.15,.65,.12,0],['s',.22,1,.7,1.8,'P',0,1.2,1],['b',.46,.35,.7,'D',0,.58,.05,0,0],['c',.07,.08,.9,'C',.28,.5,.75,1.5708,0,'m'],['c',.045,.05,.95,'C',.12,.9,-1,-.22,0,'m'],['b',.18,.04,.7,'P',0,.88,-1,.3,0],['b',.7,.04,.04,'C',0,1.3,-.7,0,0],['c',.03,.03,.3,'K',.3,1.3,-.7,0,1.5708,'m'],['b',.12,.08,.04,'H',.13,1.05,-1.42,0,0,'m'],['b',.12,.05,.03,'E',0,1.2,1.35,0,0]];
const TY={
naked:{w:[1,-.95,1,.95,1],r:[.4,.35,-.4,1.65,.2,1.1],p:[]},
sport:{w:[.98,-.95,1,.95,1.25],r:[.95,.5,-.7,1.9,-.1,1.2],p:SPORT},
motogp:{w:[.98,-.95,1.25,.95,1.55],r:[1.09,.57,-.85,2.05,-.1,1.2],p:SPORT.concat([['b',.22,.02,.18,'P',.38,1,-1.15,0,.15,'m'],['b',.3,.28,.02,'Q',0,1.18,-1.47,-.1,0],['b',.5,.04,.35,'P',0,1.28,1.3,.1,0]])},
cross:{w:[1.12,-1,.9,1,1.1],r:[.65,.68,-.3,1.65,.15,1.5],p:[['b',.18,.04,.8,'P',0,1.2,-1.05,.35,0],['b',.36,.3,.02,'Q',0,1.5,-.95,.1,0],['c',.04,.045,1.25,'Y',.13,1,-.95,-.12,0,'m'],['b',1.1,.05,.05,'K',0,1.8,-.72,0,0],['c',.04,.04,.2,'K',.52,1.8,-.72,0,1.5708,'m'],['b',.3,.3,.6,'P',0,1.35,-.15,.1,0],['b',.3,.1,1,'D',0,1.38,.5,0,0],['b',.25,.04,.6,'P',0,1.42,1.15,.35,0],['b',.45,.4,.55,'D',0,.85,0,0,0],['c',.1,.07,.9,'C',.26,.95,.2,1.5708,0,'m'],['c',.07,.07,.6,'C',.32,1.15,.85,1.5708,0,'m'],['c',.04,.04,.65,'C',0,1,.65,.35,0],['b',.08,.08,1.1,'D',.2,.55,.6,0,0,'m'],['b',.4,.04,.6,'D',0,.45,0,0,0]]},
trail:{w:[1.06,-.97,1,.97,1],r:[.64,.58,-.25,1.45,.15,1.5],p:[['b',.4,.46,.03,'G',0,1.9,-.85,.5,0],['b',.22,.04,.6,'P',0,1.22,-1.1,.35,0],['s',.36,.9,.8,1.5,'P',0,1.42,-.2],['b',.34,.12,1,'D',0,1.3,.55,0,0],['b',.5,.05,.6,'C',0,1.38,1.2,0,0],['b',.5,.4,.45,'Q',0,1.66,1.2,0,0],['b',.25,.45,.5,'Q',.5,.95,.95,0,0,'m'],['b',.04,.18,.25,'K',.58,1.72,-.7,0,0,'m'],['b',.5,.45,.65,'D',0,.75,0,0,0],['c',.025,.025,.8,'C',.3,.8,-.15,0,0,'m'],['c',.04,.045,1.1,'C',.13,.95,-.95,-.15,0,'m'],['b',1.05,.05,.05,'C',0,1.6,-.65,0,0],['c',.04,.04,.2,'K',.52,1.6,-.65,0,1.5708,'m'],['s',.18,1,1,.8,'H',0,1.5,-1],['c',.07,.08,.8,'C',.33,1.1,.9,1.5708,0,'m'],['b',.08,.08,1,'D',.2,.55,.55,0,0,'m']]},
scooter:{w:[.78,-.78,1,.8,1],r:[.57,.41,-.15,1.45,-.05,1.5],p:[['b',.5,.1,.9,'P',0,.4,-.05,0,0],['b',.55,.95,.16,'P',0,.95,-.78,-.12,0],['s',.3,1.1,.8,1.2,'P',0,1.5,-.88],['b',.3,.1,.04,'H',0,1.5,-1.17,0,0],['b',.7,.25,.3,'D',0,1.5,-.65,0,0],['b',.45,.3,.03,'G',0,1.8,-.8,.5,0],['b',.5,.5,.95,'P',0,.85,.75,0,0],['b',.06,.45,.7,'Q',.28,.75,.55,0,0,'m'],['b',.42,.12,1.05,'D',0,1.15,.45,0,0],['b',.3,.06,.04,'E',0,1,1.28,0,0],['c',.08,.1,.6,'C',.3,.45,1,1.5708,0,'m'],['c',.035,.04,.55,'C',.1,.6,-.78,0,0,'m'],['b',.14,.1,.02,'C',.45,1.75,-.7,0,0,'m'],['c',.025,.025,.8,'C',0,1.3,1.3,1.5708,0]]},
cruiser:{w:[1,-1.05,1,1.05,1.2],r:[.54,.31,-.12,1.4,.2,1.5],p:[['s',.34,.9,.75,1.5,'P',0,1.25,-.15],['b',.7,.45,.03,'G',0,1.8,-.85,.35,0],['b',.35,.06,.8,'P',0,.95,-.95,.2,0],['b',.42,.06,1,'P',0,.88,1,-.1,0],['b',.22,.42,.8,'P',.45,.68,.95,0,0,'m'],['b',.45,.12,.8,'L',0,1.02,.4,0,0],['b',.4,.35,.06,'L',0,1.3,1,0,0],['c',.15,.15,.4,'C',0,.8,-.3,.55,0],['c',.15,.15,.4,'C',0,.8,-.05,-.55,0],['b',.5,.4,.5,'C',0,.65,-.15,0,0],['c',.07,.08,1.4,'C',.3,.5,.4,1.5708,0,'m'],['s',.2,1,1,.9,'H',0,1.3,-1.1],['b',1.2,.05,.05,'C',0,1.4,-.6,0,0],['c',.04,.045,.95,'C',.13,.9,-.95,-.25,0,'m'],['b',.3,.05,.04,'E',0,.95,1.5,0,0],['c',.04,.04,.2,'K',.6,1.4,-.6,0,1.5708,'m']]},
chopper:{w:[1,-1.4,.75,.95,1.4],r:[.67,.23,-.15,1.7,.05,1.5],p:[['c',.03,.035,1.5,'C',.12,.9,-1.2,-.62,0,'m'],['b',.9,.04,.04,'C',0,1.6,-.66,0,0],['c',.025,.025,.5,'C',.42,1.4,-.66,0,0,'m'],['c',.04,.04,.2,'K',.45,1.6,-.66,0,1.5708,'m'],['s',.25,.9,.7,1.4,'P',0,1.15,-.2],['b',.3,.08,.5,'L',0,.98,.5,0,0],['c',.025,.025,.9,'C',0,1.4,1.2,.15,0],['b',.3,.05,.75,'P',0,.85,1.05,-.1,0],['c',.15,.15,.4,'C',0,.8,-.3,.55,0],['c',.15,.15,.4,'C',0,.8,-.05,-.55,0],['b',.5,.4,.5,'C',0,.65,-.15,0,0],['c',.06,.07,1.6,'C',.28,.5,.4,1.5708,0,'m'],['s',.15,1,1,.8,'H',0,1.4,-1.1],['b',.2,.05,.04,'E',0,.85,1.45,0,0]]}};
const M=(c,m,r,e)=>new T.MeshStandardMaterial({color:c,metalness:m||0,roughness:r==null?.6:r,emissive:e||0});
function part(p,par,mt,d,sg){const k=d[0];let m,x,y,z,rx=0,rz=0;
if(k==='s'){m=new T.Mesh(new T.SphereGeometry(d[1],12,10),mt[d[5]]);m.scale.set(d[2],d[3],d[4]);x=d[6];y=d[7];z=d[8]}
else{m=new T.Mesh(k==='b'?new T.BoxGeometry(d[1],d[2],d[3]):new T.CylinderGeometry(d[1],d[2],d[3],10),mt[d[4]]);x=d[5];y=d[6];z=d[7];rx=typeof d[8]==='number'?d[8]:0;rz=typeof d[9]==='number'?d[9]:0}
m.position.set(x*sg,y,z);m.rotation.set(rx,0,rz*sg);par.add(m);p._x.push(m)}
function setBike(p,B,pc){const g=p.g,U=g.userData,t=B.t||'naked',D=TY[t]||TY.naked,v=g.children.find(c=>c.userData&&c.userData.arms),keep=new Set(U.Wh.concat([U.bp,v]));
(p._x||[]).forEach(o=>o.parent&&o.parent.remove(o));p._x=[];
g.children.forEach(c=>{if(!keep.has(c))c.visible=(t==='naked')});
const W=D.w;U.Wh[0].position.set(0,.43*W[0],W[1]);U.Wh[0].scale.set(W[2],W[0],W[0]);U.Wh[1].position.set(0,.43*W[0],W[3]);U.Wh[1].scale.set(W[4],W[0],W[0]);
const mt={P:M(pc,.6,.3),Q:M(B.c2||0x181818,.6,.35),C:M(0xd8d8e0,.9,.25),D:M(0x1c1c20,.5,.5),K:M(0x0a0a0c,.3,.6),G:new T.MeshStandardMaterial({color:0x9fd0ff,transparent:true,opacity:.45,roughness:.1}),L:M(0x2a1a10,0,.8),E:M(0xff2020,.2,.3,0xff0000),H:M(0xfff4c0,.2,.2,0xffe080),Y:M(0xffc828,1,.25),F:M(0xff6a00,0,.5,0xff5500)};
if(B.x==='gold'){mt.P=M(0xffc828,1,.2);mt.Q=M(0x2a2a2a,.6,.4)}
D.p.concat(B.x==='flame'?FLAME:[]).forEach(d=>{part(p,g,mt,d,1);if(d[d.length-1]==='m')part(p,g,mt,d,-1)});
const r=D.r;if(v){v.position.set(0,r[1],r[0]);v.rotation.x=r[2];v.userData.arms.forEach((a,i)=>{a.rotation.x=r[3];a.rotation.z=i?r[4]:-r[4];a.scale.y=r[5]})}g._h=1}
function applySkin(p,k,Bo){const g=p.g,a=String(k).split('.').map(Number),B=Bo||BK[a[0]]||BK[0],V=VK[a[1]]||VK[0],O=OT[a[2]]||OT[0],col=p.col||PC[p.i],cp=p.cp||PK[p.i],pc=B.c!=null?B.c:col;
if(!p._o){p._o=new Map();g.traverse(o=>{const m=o.isMesh&&o.material;if(m&&m.color&&!p._o.has(m))p._o.set(m,{c:m.color.getHex(),e:m.emissive?m.emissive.getHex():0,m:m.metalness,r:m.roughness})})}
(p._xv||[]).forEach(o=>o.parent&&o.parent.remove(o));p._xv=[];p._sp2=B.sp||0;
p._o.forEach((o,m)=>{m.color.setHex(o.c);if(m.emissive)m.emissive.setHex(o.e);if(o.m!=null){m.metalness=o.m;m.roughness=o.r}
const r=o.c===col&&o.m>.5?'paint':o.c===col?'chest':(o.c===cp&&o.r>.8)?'cape':RL[o.c];
if(r==='paint'){m.color.setHex(pc);if(B.x==='gold'){m.metalness=1;m.roughness=.2}if(B.x==='flame')m.emissive.setHex(0x3a1200)}
else if(r==='skin'&&V.skin)m.color.setHex(V.skin);else if(r==='hair'&&V.hair)m.color.setHex(V.hair);else if(r==='beard'&&V.beard)m.color.setHex(V.beard);
else if(r==='cape'&&O.cape)m.color.setHex(O.cape);else if(r==='lea'&&O.vest)m.color.setHex(O.vest);else if(r==='chest'&&O.col)m.color.setHex(O.col);
else if(r==='mail'&&O.mail){m.color.setHex(O.mail);if(O.mail===0xd4a017){m.metalness=1;m.roughness=.25}}
else if(r==='fur'){const f=O.fur||(V.x==='wolf'?0x8a8f96:0);if(f)m.color.setHex(f)}});
g.traverse(o=>{const q=o.isMesh&&p._o.get(o.material);if(q&&q.c===0x8a4a1a)o.visible=V.beard!==null});
const v=g.children.find(c=>c.userData&&c.userData.arms),ex=(geo,mat,x,y,z,rx)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.x=rx||0;v.add(m);p._xv.push(m)};
if(v){if(V.x==='crown')ex(new T.TorusGeometry(.27,.05,6,12),M(0xffc828,1,.25),0,2.4,0,1.57);
if(V.x==='maid')[-1,1].forEach(s=>ex(new T.CylinderGeometry(.06,.04,.9,8),M(V.hair,0,.9),s*.26,1.7,.1));
if(V.x==='wolf')ex(new T.BoxGeometry(.95,.3,.6),M(0x8a8f96,0,1),0,1.82,.02)}
setBike(p,B,pc)}
let old={};try{old=JSON.parse(LS('guindo_shop','{}'))||{}}catch(e){}
const oldEq=((old.eq&&old.eq.b)||0)+'.'+((old.eq&&old.eq.v)||0)+'.'+((old.eq&&old.eq.o)||0);
let S={spent:0,own:{b:[0],v:[0],o:[0]},eq:{b:0,v:0,o:0}};
try{const x=JSON.parse(LS('guindo_s2','null'));if(x&&x.own&&x.eq)S=x;else if(old.own&&old.eq){S.own=old.own;S.eq=old.eq}}catch(e){}
const save=()=>{try{localStorage.setItem('guindo_s2',JSON.stringify(S))}catch(e){}};
const oldOG=()=>{try{const x=JSON.parse(localStorage.getItem('guindo_shop')||'{}');return x.og==null?300:x.og}catch(e){return 300}},bal=()=>oldOG()-S.spent;
let prev=null;const eqs=()=>S.eq.b+'.'+S.eq.v+'.'+S.eq.o,pvc=()=>{const p=prev||{},e=S.eq;return(p.k==='b'?p.i:e.b)+'.'+(p.k==='v'?p.i:e.v)+'.'+(p.k==='o'?p.i:e.o)};
const psc=new T.Scene();psc.background=new T.Color(0x1b1210);psc.add(new T.HemisphereLight(0xffffff,0x443322,1));const dl=new T.DirectionalLight(0xfff0d8,1.1);dl.position.set(4,6,3);psc.add(dl);
const fl=new T.Mesh(new T.CylinderGeometry(2.6,2.6,.1,32),new T.MeshStandardMaterial({color:0x2a2420,metalness:.4,roughness:.5}));fl.position.y=-.05;psc.add(fl);
const rig={g:null,i:0,col:PC[0],cp:PK[0]},pcam=new T.PerspectiveCamera(32,1.6,.1,50);
function snap(code,mode,w,h){if(!rig.g){rig.g=mkBike(PC[0],PK[0]);sc.remove(rig.g);psc.add(rig.g)}applySkin(rig,code);psc.environment=sc.environment;
pcam.aspect=w/h;pcam.updateProjectionMatrix();if(mode==='b'){pcam.position.set(3.8,1.6,3.2);pcam.lookAt(0,.8,-.1)}else{pcam.position.set(.7,2.1,-2.4);pcam.lookAt(0,1.6,.3)}
const rt=new T.WebGLRenderTarget(w,h),o=ren.getRenderTarget();ren.setRenderTarget(rt);ren.render(psc,pcam);ren.setRenderTarget(o);
const buf=new Uint8Array(w*h*4);ren.readRenderTargetPixels(rt,0,0,w,h,buf);rt.dispose();
const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),id=x.createImageData(w,h);
for(let y=0;y<h;y++)id.data.set(buf.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);x.putImageData(id,0,0);return c}
const mn=$('mn'),home=mn.querySelector('.pnl'),pls=()=>mn.querySelectorAll('.pnl'),CAT={b:BK,v:VK,o:OT},NM={b:'Motos',v:'Vikings',o:'Tenues'},CF=['Tous','Naked','Sport','MotoGP','Cross','Trail','Scooter','Cruiser','Chopper'];
const sp=document.createElement('div');sp.className='pnl';mn.appendChild(sp);
const hd=document.createElement('div');hd.style.cssText='font-size:18px;color:var(--ac2)';const tabs=document.createElement('div');tabs.className='row',fr=document.createElement('div');fr.className='row';
const list=document.createElement('div');list.style.cssText='display:flex;flex-direction:column;gap:6px;width:100%';
const bkb=document.createElement('button');bkb.className='bk';bkb.textContent='← Retour';sp.append(hd,tabs,fr,list,bkb);
let tab='b',flt='Tous';const TC={},Q=[];
['b','v','o'].forEach(k=>{const b=document.createElement('button');b.textContent=NM[k];b.onclick=()=>{tab=k;prev=null;draw()};tabs.appendChild(b)});
CF.forEach(f=>{const b=document.createElement('button');b.textContent=f;b.onclick=()=>{flt=f;draw()};fr.appendChild(b)});
const tcode=(k,i)=>k==='b'?i+'.0.0':k==='v'?'0.'+i+'.0':'0.0.'+i;
function draw(){hd.textContent='🪙 '+bal()+' OG';[...tabs.children].forEach((b,i)=>b.classList.toggle('sel','bvo'[i]===tab));[...fr.children].forEach((b,i)=>b.classList.toggle('sel',CF[i]===flt));fr.style.display=tab==='b'?'flex':'none';list.innerHTML='';
CAT[tab].forEach((it,i)=>{if(tab==='b'&&flt!=='Tous'&&it.k!==flt)return;const own=S.own[tab].includes(i),eq=S.eq[tab]===i,r=document.createElement('div');
r.style.cssText='display:flex;align-items:center;gap:10px;padding:5px 8px;background:rgba(255,255,255,.07);border-left:4px solid '+(eq?'var(--ac2)':'transparent')+';font-family:system-ui,sans-serif;font-size:14px';
const key=tab+i;let th=TC[key];if(!th){th=document.createElement('div');th.style.cssText='width:96px;height:60px;background:rgba(255,255,255,.08);border-radius:4px;flex:none';Q.push(()=>{const c=snap(tcode(tab,i),tab==='b'?'b':'v',192,120);c.style.cssText='width:96px;height:60px;border-radius:4px;flex:none';TC[key]=c;if(th.parentNode)th.replaceWith(c)})}
const t=document.createElement('div');t.style.flex='1';t.innerHTML='<b>'+it.n+'</b><br><small>'+(it.d||'')+(it.k?' · '+it.k:'')+'</small>';
const b=document.createElement('button');b.style.cssText='font:inherit;font-size:14px;padding:5px 10px;background:var(--ac);color:#1a0804;border:2px solid var(--ac2);border-radius:4px;white-space:nowrap';b.textContent=eq?'Équipé ✓':own?'Équiper':'Acheter '+it.p+' OG';
b.onclick=e=>{e.stopPropagation();if(eq)return;if(own){S.eq[tab]=i;prev=null;save();draw();return}if(bal()>=it.p){S.spent+=it.p;S.own[tab].push(i);S.eq[tab]=i;prev=null;save();draw();showBuy(tab,i)}else hd.textContent='Il te manque '+(it.p-bal())+' OG'};
r.onclick=()=>{prev={k:tab,i}};r.append(th,t,b);list.appendChild(r)})}
const md=document.createElement('div');md.style.cssText='position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;gap:16px;background:rgba(8,3,1,.94);color:var(--fg);padding:12px;flex-wrap:wrap';
md.innerHTML='<div id="bi"></div><div style="max-width:260px;font-family:system-ui,sans-serif"><div style="font-size:28px;color:var(--ac2);font-family:Impact,sans-serif">✅ Achat réussi !</div><div id="bn" style="font-size:20px;margin:6px 0"></div><div id="bd" style="font-size:14px"></div><div id="bp" style="font-size:16px;color:var(--ac2);margin:8px 0"></div><button id="bo" style="font:inherit;font-size:20px;padding:8px 22px;background:var(--ac);color:#1a0804;border:3px solid var(--ac2);border-radius:4px">Continuer</button></div>';document.body.appendChild(md);
$('bo').onclick=()=>{md.style.display='none'};
function showBuy(k,i){const it=CAT[k][i],code=k==='b'?i+'.'+S.eq.v+'.'+S.eq.o:S.eq.b+'.'+(k==='v'?i+'.'+S.eq.o:S.eq.v+'.'+i),c=snap(code,k==='b'?'b':'v',480,300);
c.style.cssText='height:min(60vh,270px);width:auto;border-radius:8px;border:3px solid var(--ac2)';$('bi').innerHTML='';$('bi').appendChild(c);
$('bn').textContent=it.n;$('bd').textContent=(it.d||'')+(it.k?' · '+it.k:'');$('bp').textContent='-'+it.p+' OG · Solde : '+bal()+' OG';md.style.display='flex'}
if(home){const ob=[...home.querySelectorAll('.big')].find(b=>b.textContent.indexOf('BOUTIQUE')>=0);if(ob){ob.textContent='🛒  GRANDE BOUTIQUE';ob.onclick=()=>{pls().forEach(d=>d.classList.toggle('on',d===sp));draw()}}
[...home.children].forEach(c=>{if(c.tagName==='DIV'&&c.textContent.indexOf('🪙')===0)c.style.display='none'})}
bkb.onclick=()=>{prev=null;pls().forEach(d=>d.classList.toggle('on',d===home))};
const mid=document.querySelector('.mid');[...mid.children].forEach(c=>{if(c.textContent.indexOf('🪙')===0)c.style.display='none'});
const ogv=document.createElement('div');ogv.style.cssText='font-size:15px;color:var(--ac2)';mid.appendChild(ogv);
const wl=document.createElement('div');wl.style.cssText='font-size:18px;color:var(--ac2)';if(home)home.insertBefore(wl,home.querySelector('.big'));
const RV=[8,9,7,6,14];let rc=0,tl=performance.now();const _t=tick;
tick=function(){const n=performance.now(),dt=Math.min((n-tl)/1000,.05);tl=n;
const menu=st==='menu'||st==='over',eq=eqs();
P.forEach(p=>{if(p.rem){const pe=online&&online.room?online.room.peers().find(q=>q.peer===p.peer):null,s=pe&&pe.presence;if(s){if(typeof s.k==='string')p._sk=s.k;const k2=s.k2;if(typeof k2==='string'&&/^\d+\.\d+\.\d+$/.test(k2)&&p._s2!==k2){applySkin(p,k2);p._s2=k2}}}
else if(p.ii===0){p._sk=oldEq;const w=menu?pvc():eq;if(p._s2!==w){applySkin(p,w);p._s2=w}}});
foes.forEach(e=>{if(e.r&&!e._s2){e._s2=1;applySkin({g:e.g,col:e.col||0xffffff,cp:0x333333},'0.0.0',Object.assign({},BK[RV[rc++%5]],{c:e.col}))}});
if(online&&online.room&&!online.room.__k2){try{const r=online.room,pr=r.presence;r.presence=function(o){o.k2=eqs();return pr.call(r,o)};r.__k2=1}catch(e){}}
if(st==='play'&&cdv<=0&&!online)P.forEach(p=>{if(!p.rem&&p.alive&&!p.fin&&p.ii===0&&p._sp2)p.z-=(p.spd||0)*dt*p._sp2});
if(menu&&Q.length)Q.shift()();
const og='🪙 '+bal()+' OG';if(ogv.textContent!==og){ogv.textContent=og;wl.textContent=og}
_t()};
})();(function(){
const T=THREE,LS=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},SV=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const mn=$('mn'),pns=mn.querySelectorAll('.pnl'),rawOG=()=>{try{return JSON.parse(localStorage.getItem('guindo_shop')||'{}').og||300}catch(e){return 300}};
const css=document.createElement('style');css.textContent='@keyframes pin{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}@keyframes glow{0%,100%{text-shadow:0 4px 0 #000,0 0 18px rgba(255,106,26,.45)}50%{text-shadow:0 4px 0 #000,0 0 34px rgba(255,170,40,.95)}}@keyframes pop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}@keyframes shk{0%,100%{transform:translateX(0)}20%{transform:translateX(-9px)}40%{transform:translateX(9px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}.pnl.on>*{animation:pin .4s ease both}.pnl.on>*:nth-child(2){animation-delay:.05s}.pnl.on>*:nth-child(3){animation-delay:.1s}.pnl.on>*:nth-child(4){animation-delay:.15s}.pnl.on>*:nth-child(5){animation-delay:.2s}.pnl.on>*:nth-child(6){animation-delay:.25s}.logo{animation:glow 2.6s ease-in-out infinite}.big{transition:transform .12s,filter .12s}.big:active{transform:scale(.96);filter:brightness(1.3)}#gau{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 62px);width:240px;height:120px;pointer-events:none;z-index:3;display:none}#sv{position:fixed;inset:0;pointer-events:none;z-index:2;opacity:0;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 40%,rgba(0,0,0,.6) 100%)}#BRK{position:fixed;left:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 88px);display:none;font-size:11px}#rs{position:fixed;left:14px;top:50%;transform:translateY(-50%);z-index:36;display:none;width:min(300px,46vw);padding:14px;background:rgba(8,3,1,.88);border-left:6px solid var(--ac2);color:var(--fg);animation:pop .5s ease both}#rs.lose{border-left-color:#e5321b;animation:pop .5s ease both,shk .5s .5s}#rs h2{margin:0;font-size:30px;color:var(--ac2)}#rs.lose h2{color:#ff5a3a}#rs p{margin:2px 0 8px;font-family:system-ui,sans-serif;font-size:14px}#rs .st{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-family:system-ui,sans-serif;font-size:12px;margin-bottom:8px}#rs .st b{display:block;font-size:16px;color:var(--ac2)}#rs .ls{font-size:15px;margin-bottom:8px}#rs .row{justify-content:flex-start}';document.head.appendChild(css);
const gc=document.createElement('canvas');gc.id='gau';gc.width=480;gc.height=240;document.body.appendChild(gc);const gx=gc.getContext('2d');
const sv=document.createElement('div');sv.id='sv';document.body.appendChild(sv);
function dial(cx,cy,r,v,max,n,red,txt,sub){gx.beginPath();gx.arc(cx,cy,r,0,6.2832);gx.fillStyle='rgba(8,4,2,.72)';gx.fill();gx.lineWidth=3;gx.strokeStyle='#ff6a1a';gx.stroke();
const a0=Math.PI*.75,a1=Math.PI*2.25;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,r2=r-(i%2?8:11);gx.strokeStyle=(red&&i/n>=red)?'#ff3a2a':'#ffe9c4';gx.lineWidth=2;gx.beginPath();gx.moveTo(cx+Math.cos(a)*(r-4),cy+Math.sin(a)*(r-4));gx.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);gx.stroke()}
const a=a0+(a1-a0)*Math.max(0,Math.min(1,v/max));gx.strokeStyle='#ffc43a';gx.lineWidth=3;gx.beginPath();gx.moveTo(cx,cy);gx.lineTo(cx+Math.cos(a)*(r-10),cy+Math.sin(a)*(r-10));gx.stroke();
gx.fillStyle='#ffc43a';gx.beginPath();gx.arc(cx,cy,4,0,6.2832);gx.fill();gx.fillStyle='#ffe9c4';gx.textAlign='center';gx.font='bold 17px Impact,sans-serif';gx.fillText(txt,cx,cy+r*.58);gx.font='9px sans-serif';gx.fillText(sub,cx,cy+r*.82)}
const GS=[0,55,105,155,205,255];function gearOf(k){let g=0;for(let i=0;i<6;i++)if(k>=GS[i])g=i;const hi=GS[g+1]||320,f=Math.min(1,(k-GS[g])/(hi-GS[g]));return[g+1,3000+f*8600]}
let sk=0,rp=3000;
function drawG(me,dt){const k=(me._vs!=null?me._vs:me.spd)*3.6,ge=gearOf(k);sk+=(k-sk)*Math.min(1,dt*9);rp+=(ge[1]+(me.bs?500:0)-rp)*Math.min(1,dt*7);
gx.setTransform(2,0,0,2,0,0);gx.clearRect(0,0,240,120);dial(62,52,46,sk,300,12,0,String(Math.round(sk)),'km/h');dial(178,52,46,rp/1000,14,14,.8,'G'+ge[0],'x1000 tr/min');
const w=180,x0=30,y0=106,e=Math.max(0,Math.min(1,me.en/100));gx.fillStyle='rgba(8,4,2,.75)';gx.fillRect(x0-2,y0-2,w+4,12);const gr=gx.createLinearGradient(x0,0,x0+w,0);gr.addColorStop(0,'#1e90ff');gr.addColorStop(1,'#00e5ff');gx.fillStyle=gr;gx.fillRect(x0,y0,w*e,8);
gx.font='bold 9px Impact,sans-serif';gx.textAlign='left';gx.fillStyle=me.bs?'#fff':'#9ad';gx.fillText(me.bs?'NITRO !':'NITRO',x0,y0-4);gx.textAlign='right';gx.fillText(Math.round(me.en)+'%',x0+w,y0-4)}
const bb=document.createElement('button');bb.id='BRK';bb.className='b';bb.textContent='FREIN';document.body.appendChild(bb);hold('BRK','br');
addEventListener('keydown',e=>{if(e.code==='KeyB'&&document.activeElement.tagName!=='INPUT')inp[0].br=1});addEventListener('keyup',e=>{if(e.code==='KeyB')inp[0].br=0});
function gpBrake(){const g=navigator.getGamepads?navigator.getGamepads()[0]:null;return!!(g&&g.connected&&g.buttons[6]&&(g.buttons[6].pressed||g.buttons[6].value>.3))}
function crowdG(){return sc.children.filter(o=>o.isGroup&&o.children.some(c=>c.isInstancedMesh||(c.isGroup&&c.children.some(d=>d.isInstancedMesh))))}
const ENV=sc.environment,GF={low:{q:'Éco',cr:0,env:0,far:130,pc:12,n:'Faible'},mid:{q:'Auto',cr:1,env:1,far:200,pc:30,n:'Moyen'},high:{q:'Max',cr:1,env:1,far:240,pc:60,n:'Élevé'}};
let gfx=LS('guindo_gfx',''),POOL_N=30;if(!GF[gfx])gfx=(navigator.hardwareConcurrency<=4||(navigator.deviceMemory&&navigator.deviceMemory<=3))?'low':'mid';
const gr=document.createElement('div');gr.className='row';Object.keys(GF).forEach(k=>{const b=document.createElement('button');b.textContent=GF[k].n;b.onclick=()=>applyGfx(k);gr.appendChild(b)});
function applyGfx(k){gfx=k;SV('guindo_gfx',k);const c=GF[k];crowdG().forEach(g=>g.visible=!!c.cr);sc.environment=c.env?ENV:null;sc.fog.far=c.far;cam.far=c.far+60;cam.updateProjectionMatrix();POOL_N=c.pc;
const b=[...mn.querySelectorAll('.row button')].find(x=>x.textContent===c.q);if(b)b.click();[...gr.children].forEach((x,i)=>x.classList.toggle('sel',Object.keys(GF)[i]===k))}
const setP=pns[3];if(setP){const l=document.createElement('div');l.textContent='Graphismes (Faible / Moyen / Élevé)';l.style.cssText='font-size:15px;color:var(--ac2);letter-spacing:.06em';setP.insertBefore(gr,setP.lastChild);setP.insertBefore(l,gr)}
applyGfx(gfx);
const pool=[],pc=document.createElement('canvas');pc.width=pc.height=64;{const x=pc.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
const ptx=new T.CanvasTexture(pc);
function puff(x,y,z,col,sz,life,vy,op){let o=pool.find(q=>!q.on);if(!o){if(pool.length>=POOL_N)return;o={s:new T.Sprite(new T.SpriteMaterial({map:ptx,transparent:true,depthWrite:false})),on:0};sc.add(o.s);pool.push(o)}
o.on=1;o.t=0;o.l=life;o.sz=sz;o.vy=vy;o.op=op;o.s.material.color.setHex(col);o.s.position.set(x,y,z);o.s.visible=true}
let ST={k0:0,og0:rawOG(),maxK:0},dly=0,podSeen=0;
const rs=document.createElement('div');rs.id='rs';document.body.appendChild(rs);
function showResult(kind){const me=P.find(p=>!p.rem)||P[0],t=me&&me.fin?me.fin:tm,mm=Math.floor(t/60),ss=(t%60).toFixed(1),dist=Math.max(0,Math.min(RACE,8-(me?me.z:8))),rk=me&&me.rk||0,gain=Math.max(0,Math.round(rawOG()-ST.og0));
let title,sub;if(kind==='lose'){title='💥 DÉFAITE';sub='Tu as chuté !'}else{title=rk===1?'🏆 VICTOIRE !':rk===2?'🥈 2e PLACE':rk===3?'🥉 3e PLACE':'🏁 COURSE TERMINÉE';sub=rk?rk+'e sur '+NT():''}
const lst=kind==='win'&&$('pt')?'<div class="ls">'+$('pt').innerHTML+'</div>':'';
rs.className=kind;rs.innerHTML='<h2>'+title+'</h2><p>'+sub+'</p>'+lst+'<div class="st"><div>Temps<b>'+mm+':'+(ss<10?'0':'')+ss+'</b></div><div>Distance<b>'+Math.round(dist)+' m</b></div><div>Vitesse max<b>'+Math.round(ST.maxK)+' km/h</b></div><div>Rivaux touchés<b>'+Math.max(0,kills-ST.k0)+'</b></div><div>Gain<b>+'+gain+' OG</b></div></div><div class="row"><button id="rs1">Rejouer</button><button id="rs2">Menu</button></div>';
rs.style.display='block';const po=$('pod');if(po&&kind==='win')po.style.display='none';
$('rs1').onclick=()=>{rs.style.display='none';start(np)};
$('rs2').onclick=()=>{rs.style.display='none';if(kind==='lose')$('ov').style.display='flex';else $('again').click()}}
const _rs=reset;reset=function(n){_rs(n);ST={k0:kills,og0:rawOG(),maxK:0};rs.style.display='none';dly=0;P.forEach(p=>{p._vs=null})};
const _ov=over;over=function(m){_ov(m);if(/chut/.test(String(m))){const me=P.find(p=>!p.rem);if(me)me._tm=0;dly=1.8;$('ov').style.display='none'}};
const _hu=hurt;hurt=function(p,d){const al=p.alive;_hu(p,d);if(!p.rem&&p.ii===0){if(d>=8){p._cr=.8;p._sl=.7}if(al&&!p.alive){p._tm=0;p.g.visible=true}}};
const _R=ren.render;
function tumbling(){return P.some(p=>!p.rem&&p._tm!=null&&p._tm<1.9)}
function pose(){const t=performance.now()/1000,me=P.find(p=>!p.rem);
P.forEach(p=>{if(p.rem)return;const g=p.g,th=(p._wh||0)+(p._bd||0);
if(th){g.rotation.x+=th;const s=Math.sin(th),c=Math.cos(th);g.position.y+=.43*(1-c)+.95*s;g.position.z+=.95*(1-c)-.43*s}
if(p._cr>0){g.rotation.z+=Math.sin(t*35)*.25*p._cr;g.rotation.y=Math.sin(t*28)*.2*p._cr}
if(p._tm!=null&&p._tm<1.9){const u=p._tm;g.visible=true;g.rotation.x+=u*9;g.rotation.z+=u*5;g.position.y+=Math.max(0,Math.sin(Math.min(u,1)*3.14))*2.2;g.position.z-=Math.min(u,1.1)*9}});
if(st==='play'&&me&&cam.up.y>.99){const kf=Math.max(0,Math.min(1,((me._vs||0)*3.6-140)/160))*(me.bs?1.6:1);cam.position.x+=Math.sin(t*43)*.012*kf;cam.position.y+=Math.sin(t*50)*.012*kf;cam.rotation.z+=-me.vx*.0025}}
ren.render=function(s,c){if(c===cam){pose();if(tumbling())return T.WebGLRenderer.prototype.render.call(ren,s,c)}return _R.call(ren,s,c)};
let tl=performance.now(),gf=0,svo=0;const _t=tick;
tick=function(){const n=performance.now(),dt=Math.min((n-tl)/1000,.05);tl=n;
const play=st==='play'&&cdv<=0,me=P.find(p=>!p.rem&&p.ii===0)||P[0];
if(play)P.forEach(p=>{if(p.rem||p.ii!==0||!p.alive||p.fin)return;const br=(inp[0].br||gpBrake())?1:0;if(p._vs==null)p._vs=p.spd*.4;
let tg=p.spd*(br?.35:1)*(p._sl>0?.7:1)*(Math.abs(p.x)>6.4?.88:1);p._vs+=(tg-p._vs)*Math.min(1,dt*(tg>p._vs?2.6:(br?5:1.3)));p.z-=(p._vs-p.spd)*dt;p._br=br;
const wt=(p.bs&&p._vs>40&&p.y<.05)?.36:0,bt=(br&&p._vs>25)?-.06:0;p._wh=(p._wh||0)+(wt-(p._wh||0))*Math.min(1,dt*4);p._bd=(p._bd||0)+(bt-(p._bd||0))*Math.min(1,dt*8);
ST.maxK=Math.max(ST.maxK,p._vs*3.6);p._pt=(p._pt||0)-dt;
if(p._pt<=0&&p.y<.2){if(br&&p._vs>30){p._pt=.05;puff(p.x+R(-.2,.2),.2,p.z+1.5,0xdddddd,.9,.8,.4,.55)}else if(Math.abs(p.x)>6.3){p._pt=.06;puff(p.x+R(-.4,.4),.2,p.z+1.2,0xb89a6a,1.4,1,.5,.5)}else if(p._wh>.25){p._pt=.08;puff(p.x,.25,p.z+1.5,0xffffff,.6,.5,.3,.4)}}});
P.forEach(p=>{if(p._cr>0){p._cr-=dt;if(p._cr<=0){p._cr=0;p.g.rotation.y=0}}if(p._sl>0)p._sl-=dt;if(p._tm!=null&&!p.rem){p._tm+=dt;if(p._tm>1.9){p._tm=null;p.g.visible=false}}});
for(const o of pool){if(!o.on)continue;o.t+=dt;if(o.t>=o.l){o.on=0;o.s.visible=false;continue}const k=o.t/o.l;o.s.scale.setScalar(o.sz*(1+k*3));o.s.material.opacity=o.op*(1-k);o.s.position.y+=o.vy*dt}
const show=st==='play'&&me&&me.alive;gc.style.display=show?'block':'none';bb.style.display=st==='play'?'block':'none';
if(show&&(gf++&1)===0)drawG(me,dt*2);
const so=show?Math.max(0,Math.min(.8,((me._vs||0)*3.6-120)/180)):0;if(Math.abs(so-svo)>.02){svo=so;sv.style.opacity=so}
if(dly>0){dly-=dt;if(dly<=0)showResult('lose')}
if(st==='podium'){if(!podSeen){podSeen=1;setTimeout(()=>{if(st==='podium')showResult('win')},1100)}}else podSeen=0;
_t()};
})();
