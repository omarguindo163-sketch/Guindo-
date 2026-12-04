
(function(){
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
})();
