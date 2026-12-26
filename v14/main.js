import {T,cl,p,io,out,back,mix,bump,seed,rnd,V,world,M,mesh,sph,ell,cT,eye,shot} from '../kit/lib3d.js';
const L=TM.lines,s=i=>L[i].s,e=i=>L[i].e,w=(i,j)=>L[i].words[j].s,D=TM.D,B=TM.B,bt=b=>D+b*B;
const W=world({exp:1.0,env:.4,sun:1.6,sh:6,hemi:.35}),{R,S,cam,sun,hemi,rim}=W;S.background=new T.Color(0x07070a);
const env=S.environment;
/* ---------- shared phone ---------- */
const TX={};const ld=new T.TextureLoader();const load=['salmon','disc','duel','log','rank','feed'].map(n=>new Promise(r=>TX[n]=ld.load('ui/'+n+'.png',t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;r()})));
load.push(new Promise(r=>TX.icon=ld.load('../kit/assets/icon.png',t=>{t.colorSpace=T.SRGBColorSpace;r()})));
function rr(w,h,r){const q=new T.Shape(),x=-w/2,y=-h/2;q.moveTo(x+r,y);q.lineTo(x+w-r,y);q.quadraticCurveTo(x+w,y,x+w,y+r);q.lineTo(x+w,y+h-r);q.quadraticCurveTo(x+w,y+h,x+w-r,y+h);q.lineTo(x+r,y+h);q.quadraticCurveTo(x,y+h,x,y+h-r);q.lineTo(x,y+r);q.quadraticCurveTo(x,y,x+r,y);return q}
function flat(w,h,r,u0=0,v0=0,u1=1,v1=1){const g=new T.ShapeGeometry(rr(w,h,r),10),P=g.attributes.position,U=g.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,mix(u0,u1,P.getX(i)/w+.5),mix(v0,v1,P.getY(i)/h+.5));return g}
const basic=(t,o={})=>new T.MeshBasicMaterial({map:t,toneMapped:false,...o});
const PW=3,PH=6.5;
function phone(par,tex){const g=new T.Group();par.add(g);const bg=new T.ExtrudeGeometry(rr(PW+.2,PH+.2,.52),{depth:.24,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4,curveSegments:14});bg.translate(0,0,-.3);mesh(bg,M(0x7d6654,{metalness:.95,roughness:.28}),g);mesh(new T.ShapeGeometry(rr(PW+.17,PH+.17,.5),14),new T.MeshBasicMaterial({color:0x050506}),g,0,0,.052);
 const sc=mesh(flat(PW,PH,.44,.012,.006,.988,.994),basic(TX[tex]),g,0,0,.06);sc.castShadow=false;const cb=mesh(new T.ExtrudeGeometry(rr(1.2,1.2,.3),{depth:.08,bevelEnabled:false}),M(0x5d4b3e,{metalness:.9,roughness:.3}),g,-.75,2.45,-.4);for(const[a,b]of[[-.27,.27],[-.27,-.27],[.27,0]]){const q=mesh(new T.CylinderGeometry(.21,.21,.12,20),M(0x0a0a10,{roughness:.1,clearcoat:1}),cb,a,b,0);q.rotation.x=1.571}
 return{g,sc,set(n){sc.material.map=TX[n]}}}
/* ---------- elevator ---------- */
const A=new T.Group();S.add(A);
const steel=cT(512,512,c=>{c.fillStyle='#8d939c';c.fillRect(0,0,512,512);for(let i=0;i<900;i++){c.globalAlpha=.06;c.fillStyle=i%2?'#fff':'#333';c.fillRect(0,Math.random()*512,512,1)}});
const wall=M(0x9aa0aa,{map:steel,metalness:.75,roughness:.42}),dark=M(0x2c2f36,{metalness:.6,roughness:.5}),brass=M(0xc9a15a,{metalness:1,roughness:.25});
const HH=5,box=(x,y,z,a,b,c,m,par=A)=>mesh(new T.BoxGeometry(a,b,c),m,par,x,y,z);
const floorT=cT(512,512,c=>{c.fillStyle='#3a2f2c';c.fillRect(0,0,512,512);for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'#4a3b36':'#352a28';c.fillRect(i*64,j*64,64,64)}});
box(0,-.1,1.4,4,.2,6.8,M(0xffffff,{map:floorT,roughness:.45}));const ceil=box(0,HH+.1,1.4,4,.2,6.8,dark);
const lamp=mesh(new T.PlaneGeometry(2.2,2.6),new T.MeshBasicMaterial({color:0xffffff}),A,0,HH-.01,.6);lamp.rotation.x=1.571;
for(const sx of[-1,1]){for(let i=0;i<4;i++){const z=-1.25+i*1.72;box(sx*2.05,1.15,z,.1,2.2,1.56,wall);box(sx*2.05,4.35,z,.1,1.25,1.56,wall)}box(sx*1.88,2.28,1.4,.09,.09,6.6,brass)}
const strT=cT(256,1024,c=>{c.fillStyle='#050507';c.fillRect(0,0,256,1024);for(let k=0;k<4;k++){const y=k*256;const g=c.createLinearGradient(0,y,0,y+120);g.addColorStop(0,'#0000');g.addColorStop(.5,k%2?'#ffd9a0':'#cfe4ff');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,y,256,120)}});strT.wrapT=T.RepeatWrapping;strT.repeat.set(1,.6);
const strM=new T.MeshBasicMaterial({map:strT});for(const sx of[-1,1]){const q=mesh(new T.PlaneGeometry(6.8,1.55),strM,A,sx*2.09,3,1.4);q.rotation.y=-sx*1.571}
// door wall
box(-1.78,2.1,-2,.5,4.2,.25,wall);box(1.78,2.1,-2,.5,4.2,.25,wall);box(0,4.6,-2,4.1,.9,.25,wall);
const dL=box(-.77,2.08,-2.05,1.54,4.16,.1,M(0xb9bec7,{map:steel,metalness:.8,roughness:.3})),dR=box(.77,2.08,-2.05,1.54,4.16,.1,dL.material);
const nc=document.createElement('canvas');nc.width=512;nc.height=220;const nt=new T.CanvasTexture(nc);nt.colorSpace=T.SRGBColorSpace;box(0,4.6,-1.86,1.75,.78,.06,M(0x08080a,{roughness:.2}));mesh(new T.PlaneGeometry(1.66,.7),basic(nt),A,0,4.6,-1.82);
let nk='';function disp(txt,col,arr){const k=txt+col+arr;if(k==nk)return;nk=k;const c=nc.getContext('2d');c.fillStyle='#0a0405';c.fillRect(0,0,512,220);c.fillStyle=col;c.font='800 200px B';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,arr?300:256,122);if(arr){c.beginPath();c.moveTo(50,70);c.lineTo(150,70);c.lineTo(100,165);c.fill()}nt.needsUpdate=true}
// beyond the doors
const X=new T.Group();A.add(X);const glow=cT(512,512,c=>{const g=c.createRadialGradient(256,270,10,256,256,330);g.addColorStop(0,'#fffbe9');g.addColorStop(.35,'#ffd28a');g.addColorStop(.75,'#ff8a1f');g.addColorStop(1,'#e06100');c.fillStyle=g;c.fillRect(0,0,512,512)});
mesh(new T.PlaneGeometry(26,26),basic(glow),X,0,3,-17);box(0,-.12,-10,14,.2,16,M(0xffe3bd,{roughness:.35}),X);
const ped=mesh(new T.CylinderGeometry(.85,1.05,1.9,40),M(0xfff4e2,{roughness:.4}),X,0,.95,-7);mesh(new T.CylinderGeometry(1.05,1.05,.12,40),brass,X,0,1.94,-7);
const rays=[];for(let i=0;i<9;i++){const q=mesh(new T.PlaneGeometry(.9,16),new T.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.22,blending:T.AdditiveBlending,depthWrite:false,side:2}),X,0,2.6,-9.5);q.geometry.translate(0,8,0);q.rotation.z=i/9*6.283;q.castShadow=false;rays.push(q)}
function salmon(par,x,y,z,k){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(k);par.add(g);mesh(new T.CylinderGeometry(1.0,.72,.1,48),M(0xffffff,{roughness:.15,clearcoat:1}),g,0,.05,0);mesh(new T.TorusGeometry(.98,.045,10,60),M(0xffffff,{roughness:.15,clearcoat:1}),g,0,.1,0).rotation.x=1.571;
 const st=cT(512,256,c=>{const q=c.createLinearGradient(0,0,0,256);q.addColorStop(0,'#c8541a');q.addColorStop(.35,'#ff8a4a');q.addColorStop(1,'#ff9a62');c.fillStyle=q;c.fillRect(0,0,512,256);c.strokeStyle='#ffe0c4';c.lineWidth=7;for(let i=-3;i<14;i++){c.beginPath();c.moveTo(i*46,256);c.quadraticCurveTo(i*46+60,120,i*46+20,0);c.stroke()}}),tp=cT(512,256,c=>{c.fillStyle='#e8752e';c.fillRect(0,0,512,256);for(let i=0;i<500;i++){c.globalAlpha=.25;c.fillStyle=['#a83e0c','#ffb067','#7c2c08'][i%3];c.beginPath();c.ellipse(Math.random()*512,Math.random()*256,Math.random()*22,Math.random()*8,Math.random()*3,0,7);c.fill()}c.globalAlpha=.8;c.strokeStyle='#5c1f06';c.lineWidth=13;for(let i=0;i<6;i++){c.beginPath();c.moveTo(i*100-40,256);c.lineTo(i*100+60,0);c.stroke()}});
 for(const[a,b,r,h]of[[-.05,.14,.25,.16],[.12,-.22,-.2,.34]]){const f=new T.Group();f.position.set(a,h+.1,b);f.rotation.y=r;f.rotation.z=h>.3?.12:0;g.add(f);const q=new T.ExtrudeGeometry(rr(1.25,.5,.16),{depth:.24,bevelEnabled:true,bevelSize:.06,bevelThickness:.07,bevelSegments:5});q.rotateX(-1.571);const P=q.attributes.position,N=q.attributes.normal,U=q.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,.5+P.getX(i)*.62,(h>.3?.43:.33)+P.getZ(i)*.16+P.getY(i)*.22);mesh(q,M(0xffffff,{map:TX.salmon,roughness:.35,clearcoat:.5}),f)}
 for(let i=0;i<12;i++){const l=ell(M(i%3?0x4f8f2f:0x2f6b22,{roughness:.5}),g,-.35+i*.065,.66+Math.sin(i)*.02,-.2+Math.sin(i*2.1)*.07,.075,.02,.035);l.rotation.y=i*1.3}
 for(const[a,b]of[[-.62,.42],[.66,.3]]){const l=mesh(new T.CylinderGeometry(.2,.2,.07,26),M(0xffd83a,{roughness:.3}),g,a,.2,b);l.rotation.set(1.2,0,a)}return g}
let SP;load.length;
/* ---------- dummy ---------- */
const skin=M(0xffa915,{roughness:.42,clearcoat:.4}),joint=M(0x24262c,{roughness:.4}),pale=M(0xfff3dc,{roughness:.4});
const UY=V(0,1,0);function limb(r1,r2,m){const c=mesh(new T.CylinderGeometry(r2,r1,1,18),m,A);return(a,b)=>{const d=b.clone().sub(a);c.position.copy(a).addScaledVector(d,.5);c.scale.set(1,d.length(),1);c.quaternion.setFromUnitVectors(UY,d.normalize())}}
const arms=[0,1].map(()=>({u:limb(.13,.12,skin),f:limb(.115,.1,skin),el:mesh(sph(.135),joint,A),sh:mesh(sph(.16),joint,A),h:mesh(sph(.19),pale,A)})),legs=[0,1].map(()=>({u:limb(.17,.15,skin),f:limb(.145,.12,skin),kn:mesh(sph(.165),joint,A),hp:mesh(sph(.18),joint,A),ft:mesh(sph(1),joint,A)}));
const tor=mesh(sph(1),skin,A),bel=mesh(sph(1),skin,A),neck=limb(.12,.12,joint);
const tgT=cT(256,256,c=>{c.fillStyle='#fff3dc';c.beginPath();c.arc(128,128,126,0,7);c.fill();c.fillStyle='#24262c';for(const a of[0,Math.PI]){c.beginPath();c.moveTo(128,128);c.arc(128,128,108,a,a+1.571);c.fill()}});
const head=new T.Group();A.add(head);mesh(sph(.62,40,30),skin,head).scale.set(1,1.04,.96);const seam=mesh(new T.TorusGeometry(.625,.018,8,60),joint,head);seam.rotation.x=1.571;seam.position.y=.3;const tg=mesh(new T.CircleGeometry(.15,30),basic(tgT,{transparent:true}),head,0,.44,.44);tg.rotation.x=-.72;
const eyes=[-1,1].map(q=>eye(head,q*.235,.06,.5,.215,skin,0x3a7bd5));const brow=[-1,1].map(q=>{const b=mesh(new T.CapsuleGeometry(.035,.22,4,10),joint,head,q*.24,.4,.62);b.rotation.z=1.571;return b});
const mou=mesh(sph(1),M(0x4a1010,{roughness:.6}),head),tong=mesh(sph(1),M(0xff6b6b,{roughness:.4}),head);
const ik=(a,b,l,h)=>{const d=b.clone().sub(a),n=Math.min(d.length(),l*1.98);const c=a.clone().addScaledVector(d,.5);const q=h.clone().addScaledVector(d.clone().normalize(),-h.dot(d.clone().normalize()));if(q.lengthSq()<1e-4)q.set(0,0,1);return c.addScaledVector(q.normalize(),Math.sqrt(Math.max(0,l*l-n*n/4)))};
const G={};// pose
function pose(P){G.p=P;const up=P.up.clone().normalize(),fw=P.fw.clone().addScaledVector(up,-P.fw.dot(up)).normalize(),rt=new T.Vector3().crossVectors(up,fw).normalize(),hip=P.hip,ch=hip.clone().addScaledVector(up,.72),nk=ch.clone().addScaledVector(up,.38),hd=nk.clone().addScaledVector(up,.6).add(P.hoff||V(0,0,0));
 const bs=new T.Matrix4().makeBasis(rt,up,fw);tor.quaternion.setFromRotationMatrix(bs);bel.quaternion.copy(tor.quaternion);tor.position.copy(ch).addScaledVector(up,-.02);tor.scale.set(.46,.44,.33);bel.position.copy(hip).addScaledVector(up,.22);bel.scale.set(.37,.42,.3);neck(ch,hd);
 [0,1].forEach(i=>{const q=i?1:-1,a=arms[i],l=legs[i],sh=ch.clone().addScaledVector(rt,q*.44).addScaledVector(up,.16),hp=hip.clone().addScaledVector(rt,q*.2),h=P.h[i],f=P.f[i],el=ik(sh,h,.56,rt.clone().multiplyScalar(q).addScaledVector(up,-.6)),kn=ik(hp,f,.68,fw.clone().addScaledVector(rt,q*.35));a.sh.position.copy(sh);a.el.position.copy(el);a.h.position.copy(h);a.u(sh,el);a.f(el,h);l.hp.position.copy(hp);l.kn.position.copy(kn);l.u(hp,kn);l.f(kn,f);l.ft.position.copy(f).addScaledVector(fw,.1);l.ft.quaternion.copy(tor.quaternion);l.ft.scale.set(.16,.12,.27)});
 head.position.copy(hd);const f2=P.look.clone().sub(hd).normalize(),u2=(P.hup||up).clone(),r2=new T.Vector3().crossVectors(u2,f2).normalize();u2.crossVectors(f2,r2);head.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(r2,u2,f2));}
function face(o,lx,ly,br,mw,mh,sm=0){eyes.forEach(q=>{q.open(o);q.pup(o>1.1?.62:1);q.look(lx,ly)});brow.forEach((b,i)=>{b.position.y=.38+br*.1;b.rotation.z=1.571+(i?-1:1)*br*-.35});mou.position.set(0,-.29+sm*.02,.5);mou.scale.set(mw,mh,.1);tong.position.set(0,-.29-mh*.45,.53);tong.scale.set(mw*.6,mh*.4,.08);tong.visible=mh>.1}
/* floating stuff */
seed(5);const stuff=[];const add=(f)=>{const g=new T.Group();A.add(g);f(g);const o={g,a:rnd()*6,b:rnd()*6,x:mix(-1.5,1.5,rnd()),y:mix(.8,4.4,rnd()),z:mix(-1.2,2.6,rnd())};stuff.push(o);return o};
const cup=add(g=>{mesh(new T.CylinderGeometry(.2,.15,.5,24),M(0xfff3dc),g);mesh(new T.CylinderGeometry(.205,.19,.2,24),M(0xff6a00),g);});Object.assign(cup,{x:1.1,y:2.2,z:2.4});
for(let i=0;i<11;i++){const o=add(g=>ell(M(0x5a2f14,{roughness:.1,clearcoat:1}),g,0,0,0,.05+rnd()*.09,.05+rnd()*.07,.05+rnd()*.08));Object.assign(o,{x:1.0+rnd()*.7-.4,y:2.6+rnd()*1.1,z:2.2+rnd()*.7})}
const case_=add(g=>{box(0,0,0,.95,.68,.24,M(0x7a3f1c,{roughness:.5}),g);const h=mesh(new T.TorusGeometry(.14,.035,8,20,3.14),brass,g,0,.34,0)});Object.assign(case_,{x:-1.25,y:1.1,z:1.7});
for(let i=0;i<7;i++)add(g=>{const q=mesh(new T.PlaneGeometry(.42,.56,4,4),M(0xffffff,{side:2,roughness:.8}),g);const P=q.geometry.attributes.position;for(let k=0;k<P.count;k++)P.setZ(k,.09*Math.sin(P.getX(k)*6));q.geometry.computeVertexNormals()});
const shoe=add(g=>{ell(M(0xe23b2e),g,0,0,.08,.13,.1,.27);ell(M(0xffffff),g,0,-.07,.08,.14,.04,.28)});Object.assign(shoe,{x:.2,y:.9,z:2.9});
const alarm=new T.PointLight(0xff2a1a,0,14,1.4);alarm.position.set(0,4.2,1.4);A.add(alarm);const streak=new T.PointLight(0xffd9b0,0,9,1.2);A.add(streak);const warm=new T.PointLight(0xffb055,0,22,1);warm.position.set(0,3,-4.5);A.add(warm);const fill=new T.PointLight(0xfff4e6,0,16,1);fill.position.set(0,3.6,4.2);A.add(fill);
/* bonk stars + dent */
const bonk=new T.Group();A.add(bonk);const stM=new T.MeshBasicMaterial({color:0xffd23f,toneMapped:false});for(let i=0;i<7;i++){const h=new T.Shape();for(let k=0;k<10;k++){const a=k/10*6.283,r=k%2?.07:.17;h[k?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}mesh(new T.ShapeGeometry(h),stM,bonk)}
const PA=phone(A,'salmon'),vf=mesh(flat(PW,PH,.44),basic(null),PA.g,0,0,.066);
/* ---------- product world ---------- */
const S2=new T.Scene();S2.environment=env;S2.environmentIntensity=.75;const k2=new T.DirectionalLight(0xffffff,2.6);k2.position.set(5,8,10);S2.add(k2,new T.HemisphereLight(0xffffff,0xffb070,.9));
const OR='#FF7300',CR='#FCE7CF',DK='#1A100A';const wave=(a,b,f)=>cT(540,960,c=>{c.fillStyle=a;c.fillRect(0,0,540,960);c.fillStyle=b;c.beginPath();if(f){c.moveTo(540,60);c.bezierCurveTo(380,330,420,420,170,560);c.bezierCurveTo(60,620,20,700,0,800);c.lineTo(0,960);c.lineTo(540,960)}else{c.moveTo(0,220);c.bezierCurveTo(200,260,260,470,420,560);c.bezierCurveTo(500,600,530,700,540,800);c.lineTo(540,960);c.lineTo(0,960)}c.fill()});
const BG={a:wave(OR,CR,1),b:wave(CR,OR,0),c:wave(DK,'#2b1a10',1),d:wave('#FF8A1F','#FF6200',0)};const bgp=mesh(new T.PlaneGeometry(24,42),basic(BG.a),S2,0,0,-14);
const word=(t,col,sz=300)=>{const c=document.createElement('canvas').getContext('2d');c.font=`800 ${sz}px B`;const wd=Math.ceil(c.measureText(t).width)+40;const tx=cT(wd,sz*1.1|0,q=>{q.font=`800 ${sz}px B`;q.fillStyle=col;q.textAlign='center';q.textBaseline='middle';q.fillText(t,wd/2,sz*.56)});const h=1.1;const m=mesh(new T.PlaneGeometry(h*wd/(sz*1.1),h),basic(tx,{transparent:true,depthWrite:false}),S2);m.visible=false;return m};
let W2=null;function words(){const f=(t,c)=>word(t,c);W2={snap:[0,1,2,3,4,5].map(()=>f('SNAP IT.',DK)),rate:[0,1,2,3,4,5].map(()=>f('RATE IT.',OR)),rank:[0,1,2,3,4,5].map(()=>f('RANK IT.',OR)),fight:[f('MAKE YOUR',CR),f('FRIENDS',CR),f('FIGHT.',CR)],next:[f('FIND THE',DK),f('NEXT ONE.',DK)]}}
const PH1=phone(S2,'log'),PH2=phone(S2,'feed'),PH3=phone(S2,'rank');
const crop=(n,w,h,r,x0,y0,x1,y1)=>mesh(flat(w,h,r,x0/360,1-y1/780,x1/360,1-y0/780),basic(TX[n]),S2);let C={};
function crops(){const pic=(n,w,h,...q)=>{const g=new T.Group();S2.add(g);const b=mesh(new T.ExtrudeGeometry(rr(w+.16,h+.16,.2),{depth:.06,bevelEnabled:false}),M(0xffffff,{roughness:.4}),g,0,0,-.08);const m=crop(n,w,h,.13,...q);g.add(m);g.visible=false;return g};
 C.arr=pic('log',2.9,1.8,34,100,336,288);C.pas=pic('rank',2.9,1.6,24,148,338,320);C.sal=pic('duel',2.9,1.9,24,440,330,640);C.des=pic('duel',2.9,1.9,34,135,330,325);C.mea=pic('feed',1.7,2.1,30,165,150,320);C.ven=pic('feed',1.8,2.0,190,170,325,315);
 C.row=[0,1,2,3,4].map(i=>{const y0=380+i*80;const m=crop('rank',PW*(332/360),PH*(76/780),.12,12,y0,344,y0+76);m.visible=false;m.y0=PH/2-(y0+38)/780*PH;return m})}
/* ---------- draw ---------- */
const ding=e(3)+.12,doorT=w(5,2),mixV=(a,b,k)=>a.clone().lerp(b,k);
const fl=(t,k,a)=>a*Math.sin(t*k);
function lift(t){const J=w(1,2),F=s(2),C3=s(3),wk=s(6),ph=s(7),e8=s(8),outro=t>=bt(17.15);
 const fall=!outro&&t<ding,sh=fall?1:0;strT.offset.y=fall?-t*7.3%1:(outro&&t>L[16].e-.02?-(t*7)%1:.2);
 PA.g.visible=false;bonk.visible=false;X.visible=!outro&&t>=doorT-.05;
 const dn=fall?Math.max(0,Math.floor(25*(1-(t/ding)**2))):0;const fine=L[16].words.at(-1).s,jolt=outro&&t>fine+.3;disp(fall?(''+dn):outro?(jolt?'24':'25'):'0',fall||jolt?'#ff2d1c':'#ffd27a',fall||jolt);
 const bl=.5+.5*Math.sin(t*13);const dark=jolt?(Math.floor(t*22)%2?.15:.7):1;
 alarm.intensity=fall?14+26*bl:jolt?26:0;lamp.material.color.setRGB(...(fall?[.9*bl+.1,.1,.06]:[1*dark,.95*dark,.85*dark]));sun.intensity=fall?.5:1.6*dark;sun.color.set(fall?0xff9a80:0xfff0d8);hemi.intensity=fall?.28:.6*dark;S.environmentIntensity=fall?.3:.5*dark;
 streak.intensity=fall?30*Math.max(0,Math.sin((t*7.3%1)*3.14)):0;streak.position.set(Math.floor(t*7.3)%2?-1.6:1.6,mix(.3,4.8,t*7.3%1),2);fill.intensity=fall?9:outro?16*dark:14;sun.position.set(2,9,7);sun.target.position.set(0,1,0);rim.position.set(-3,5,-4);
 const op=outro?0:io(p(t,doorT,.55));dL.position.x=-.77-1.45*op;dR.position.x=.77+1.45*op;warm.intensity=26*op;rays.forEach((r,i)=>{r.rotation.z=i/9*6.283+t*.25;r.material.opacity=.14+.08*Math.sin(t*3+i)});
 // stuff
 stuff.forEach((o,i)=>{const gd=fall?0:out(p(t,ding,.28));let y=o.y+.35*Math.sin(t*1.7+o.a);if(fall&&t>F&&t<F+.5)y+=0;y=mix(y,.12,gd);o.g.position.set(o.x+.18*Math.sin(t*1.3+o.b),y,o.z);const r=(fall?t:ding);o.g.rotation.set(o.a+r*2.1,o.b+r*1.4,r*1.7*(1-gd));o.g.visible=!outro&&!(t>=wk&&o.z>1.6)&&!(t>=C3&&t<ding&&o.z>1.9&&Math.abs(o.x)<.8)});
 const camS=(a)=>{cam.position.x+=a*(Math.sin(t*71)+Math.sin(t*113+1))*.5;cam.position.y+=a*(Math.sin(t*83+2)+Math.sin(t*127))*.5;cam.rotateZ(a*.35*Math.sin(t*59))};
 let P;
 if(outro){const q=fine+.3,j=jolt?bump(t,q,.35)*.7:0,ch=Math.sin((t)*16)*.5+.5;P={hip:V(0,.42+j,.6),up:V(0,1,.0),fw:V(0,0,1),h:[V(-.72,.86+j*.7,1.7),V(.72,.86+j*.7,1.7)],f:[V(-.75,.12+j,1.5),V(.75,.12+j,1.5)],look:V(0,2.2+j,6)};pose(P);SP.visible=true;if(SP.parent!==A)A.add(SP);SP.position.set(0,.8+j*.7,1.75);SP.scale.setScalar(.72);SP.rotation.set(.32,.25,0);face(jolt?1.45:.72,0,jolt?-.45:.12,jolt?1.2:.2,jolt?.17:.1,jolt?.2:.03+.06*ch);shot(cam,[0,2.25,6.1],[0,1.75,0],mix(50,46,p(t,s(16),2)));if(jolt)camS(.09);A.visible=true;return}
 if(SP.parent!==X)X.add(SP);SP.position.set(0,2,-7);SP.scale.setScalar(1.25);SP.rotation.set(0,t*.5,0);
 if(t<s(1)-.05){// float toward us
  const k=t/2.8,dr=.25*Math.sin(t*2.3);P={hip:V(.05+.15*Math.sin(t*2),mix(1.3,1.5,out(cl(t/1.2))),mix(-.1,.95,io(k))),up:V(.3*Math.sin(t*2.3+.3),1,.55),fw:V(.3*Math.sin(t*1.5),-.35,1),h:[],f:[]};const c=P.hip;P.h=[V(c.x-.95+fl(t,17,.16),c.y+1.15+fl(t+.1,19,.3),c.z+.75),V(c.x+.95+fl(t+.2,18,.16),c.y+1.1+fl(t+.3,21,.3),c.z+.7)];P.f=[V(c.x-.45+fl(t,11,.12),c.y-.95+fl(t,12,.25),c.z-.55),V(c.x+.5+fl(t+.4,11,.12),c.y-.85-fl(t,13,.25),c.z-.35)];P.look=V(0,2.4,7);pose(P);const yl=.5+.5*Math.sin(t*31);face(1.5,fl(t,9,.25),fl(t,7,.2),1.3,.2+.05*yl,.24+.05*yl);
  shot(cam,[.12*Math.sin(t),1.9,mix(5.9,5.1,io(k))],[0,2.45,0],62,.13*Math.sin(t*1.4+.3));camS(.05)}
 else if(t<F-.06){// jump → bonk
  const up=t<J-.12?0:out(p(t,J-.12,.16)),cr=bump(t,s(1),J-.1-s(1)),dn2=p(t,J+.12,.4)**2,y=mix(mix(1.2,1.2-.5*cr,1),2.98,up)-dn2*1.2;P={hip:V(0,y,.5),up:V(0,1,.03),fw:V(0,0,1),h:[],f:[],look:V(0,mix(2.4,3.4,up),7),hoff:V(0,up&&t>J?-.12*Math.exp(-(t-J)*8):0,0)};P.h=[V(-.75-.2*up,y+mix(.1,.2,up)+fl(t,26,.1)*up,.75),V(.75+.2*up,y+mix(.1,.2,up)-fl(t,26,.1)*up,.75)];P.f=[V(-.3,mix(.12,y-1.15,up),.5),V(.3,mix(.12,y-1.0,up),.5)];pose(P);const hit=t>J+.02;face(hit?.18:1.35,0,hit?0:-.5,hit?-1:1.1,hit?.24:.12,hit?.12:.1);
  shot(cam,[0,2.6,5.5],[0,2.75,0],mix(62,58,up));cam.position.y+=.35*up;cam.lookAt(0,mix(2.75,3.55,up),0);camS(hit?.05+.16*Math.exp(-(t-J)*9):.045);bonk.visible=hit;bonk.children.forEach((q,i)=>{const a=i/7*6.283+t*5,o2=out(p(t,J,.2));q.position.set(Math.cos(a)*1.0*o2,4.45-dn2*1.2+.15*Math.sin(a),.75+Math.sin(a)*.5*o2);q.scale.setScalar(o2*1.2);q.rotation.z=a})}
 else if(t<ding+.1||t<s(5)-.05){// flat: top-down
  const d=back(p(t,F-.05,.26)),cv=back(p(t,C3-.03,.2)),dg=p(t,ding,.2),hy=mix(1.9,.34,cl(d,0,1.04));P={hip:V(0,hy,1.05),up:V(.03*Math.sin(t*9)*sh,.0,-1),fw:V(0,1,0),look:V(0,9,mix(-.2,-.6,0)),f:[V(-.42,hy-.1,2.38),V(.42,hy-.1,2.38)],hup:V(0,0,-1)};P.up.y=.02;
  const sp=out(p(t,w(2,4),.18));P.h=[V(mix(mix(-.7,-1.25,sp),-.42,cv),hy+mix(.05,.86,cv)+fl(t,31,.03)*sh,mix(mix(.9,.75,sp),-.72,cv)),V(mix(mix(.7,1.25,sp),.42,cv),hy+mix(.05,.86,cv)+fl(t,29,.03)*sh,mix(mix(.9,.75,sp),-.74,cv))];pose(P);
  const pk=t>ding+.25;face(cv>.5&&!pk?1.3:pk?1.0:1.35,pk?0:fl(t,8,.2),pk?-.42:0,pk?.5:1.2,.13,pk?.05:.14+.05*Math.sin(t*30)*sh);
  const zc=io(p(t,C3-.08,.25));shot(cam,[0,mix(4.95,3.35,zc),mix(.75,-.28,zc)],[0,0,mix(.62,-.42,zc)],mix(76,64,zc),.0+.06*Math.sin(t*2)*sh);cam.up.set(0,1,0);camS(fall?.05:.0);lamp.visible=ceil.visible=false}
 else if(t<ph-.05){// doors, walk
  const k=p(t,wk-.05,ph-wk),gu=io(p(t,doorT+.05,.38)),z=mix(1.0,-4.9,k),st=Math.sin((t-wk)*15),st2=Math.cos((t-wk)*15),xo=-1.05*io(cl(k*1.6));
  P={hip:V(xo,mix(.4,1.42,gu)+.06*Math.abs(st)*(k>0?1:0),z),up:V(.05*st*(k>0),1,mix(.75,-.08,gu)),fw:V(0,0,-1),look:V(0,mix(2.2,2.4,gu),-12),f:[V(xo-.25,.12+.3*Math.max(0,st2)*(k>0),z+(k>0?-.55*st:mix(-1.1,0,gu))),V(xo+.25,.12+.3*Math.max(0,-st2)*(k>0),z+(k>0?.55*st:mix(-1.0,0,gu)))]};P.h=[V(xo-.75,mix(.3,1.45,gu),z+.45*st*(k>0)+.2*(1-gu)),V(xo+.75,mix(.3,1.45,gu),z-.45*st*(k>0)+.2*(1-gu))];pose(P);face(1,0,0,.5,.1,.05);
  shot(cam,[0,mix(1.6,2.5,gu),mix(5.6,2.6,io(cl(k*1.1)))],[mix(0,-.25,k),mix(2.0,2.2,k),-7],mix(58,36,k))}
 else{// photo + rating
  const k=p(t,ph+.1,.42),sn=w(7,2),q=p(t,sn,.3),pull=io(p(t,e8,.35)),zm=io(p(t,w(8,4)-.05,.8))*.42;
  pose({hip:V(0,-9,9),up:V(0,1,0),fw:V(0,0,-1),look:V(0,-9,-9),h:[V(-1,-9,9),V(1,-9,9)],f:[V(-.2,-10,9),V(.2,-10,9)]});
  SP.scale.setScalar(1.15);PA.g.visible=true;PA.g.scale.setScalar(.36);PA.g.position.set(mix(.1,0,k),mix(-.6,2.42,back(k)),mix(-3.9,-3.75,pull));PA.g.rotation.set(-.04,mix(.5,.0,back(k))+.05*Math.sin(t*3),mix(-.25,0,k)+.02*Math.sin(t*5));vf.visible=t<sn+.06;
  shot(cam,[0,mix(2.75,2.42,pull),mix(-.55,-1.1,pull)],[0,2.38,-4],mix(48,44,pull));
  if(zm>0){const y=2.42+(.5-629/780)*PH*.36,x=(322/360-.5)*PW*.36;shot(cam,[mix(0,x*.72,zm),mix(2.42,y+.1,zm),mix(-1.1,-2.5,zm)],[mix(0,x*.72,zm),mix(2.38,y+.1,zm),-4],mix(44,34,zm),-.05*zm)}}
}
function show(o,x,y,z,sc=1,rx=0,ry=0,rz=0){o.visible=true;o.position.set(x,y,z);o.scale.setScalar(sc);o.rotation.set(rx,ry,rz)}
const fw=(m,w)=>w/m.geometry.parameters.width;
function ad(t){const b=(t-D)/B,f=b-Math.floor(b),pul=Math.exp(-f*5);
 [PH1,PH2,PH3].forEach(q=>q.g.visible=false);Object.values(W2).flat().forEach(q=>q.visible=false);Object.values(C).flat().forEach(q=>q.visible=false);
 cam.up.set(0,1,0);shot(cam,[0,0,16-.35*pul],[0,0,0],30);const T0=(a,d)=>p(b,a,d);
 const col=(arr,k,dir)=>arr.forEach((q,i)=>{const y=5.4-i*2.15+dir*k*1.1;show(q,(i%2?.35:-.35)*(1-k*.6),y,-4,fw(q,6.0))});
 if(b<2){bgp.material.map=BG.a;col(W2.snap,b/2,1);const k=back(T0(0,.8));show(PH1.g,0,mix(-9,-.35,k),0,1.12,.05,mix(-3.4,-.42,out(T0(0,1.5)))+.12*b,mix(.5,.1,k));PH1.set('log');
  const a=back(T0(.95,.45)),c=back(T0(1.15,.45)),d=back(T0(1.35,.45));if(b>.95)show(C.arr,mix(0,-1.75,a),mix(0,2.7,a),2.4,.95*a,0,.2,.16);if(b>1.15)show(C.mea,mix(0,2.15,c),mix(0,-.3,c),2.6,.95*c,0,-.2,-.14);if(b>1.35)show(C.ven,mix(0,-2.0,d),mix(0,-3.1,d),2.6,.95*d,0,.2,-.1)}
 else if(b<4){bgp.material.map=BG.b;col(W2.rate,(b-2)/2,-1);const k=out(T0(2,1.1)),z=io(T0(2.5,.7));show(PH1.g,mix(7,-.0,k),mix(0,mix(-.3,3.9,z),1),mix(0,2.6,z),mix(1.12,1.45,z),mix(.05,-.18,z),mix(1.3,.34,k)-.1*(b-2),mix(-.3,-.09,k));PH1.set('log')}
 else if(b<6){bgp.material.map=BG.c;col(W2.rank,(b-4)/2,1);const k=back(T0(4,.6));show(PH3.g,-.25,mix(9,-.2,k),0,1.0,.1,.5-.12*(b-4),.1);PH3.set('rank');PH3.g.updateMatrixWorld();C.row.forEach((q,i)=>{const u=back(T0(4.45+i*.24,.5));if(u<=0)return;if(q.parent!==PH3.g)PH3.g.add(q);q.visible=true;q.position.set(.38*u,q.y0+(.0),.08+1.25*u);q.scale.setScalar(1+.14*u)})}
 else if(b<9.5){bgp.material.map=BG.d;const q=b-6;W2.fight.forEach((m,i)=>{const u=back(T0([6,6.9,7.7][i],.35));if(u>0)show(m,0,[4.0,3.02,-2.45][i],i==2?4.4:-3,fw(m,[4.7,4.9,3.0][i])*u,0,0,i==2?-.07:0)});
  const hit=7.7,k=io(T0(6.1,.5)),cl2=T0(7.15,.55),h=cl2>=1?Math.exp(-(b-hit)*3):0;const kk=cl2*cl2;show(PH2.g,0,-1.15,-1.5,.98,0,.0+.25*Math.sin(b*2),.0);PH2.set('duel');const sx=.35*h*Math.sin(b*40);show(C.des,mix(-6,mix(-1.7,-.3,kk),k)+sx,mix(1.3,.75,kk),2.2,1.08,0,.25*(1-kk),.13-.05*kk);show(C.sal,mix(6,mix(1.7,.3,kk),k)+sx,mix(-1.8,-1.15,kk),2.5,1.05,0,-.25*(1-kk),-.11+.05*kk);if(h)cam.position.x+=h*.25*Math.sin(b*50)}
 else if(b<12){bgp.material.map=BG.a;const q=b-9.5;W2.next.forEach((m,i)=>{const u=back(T0(9.5+i*.55,.35));if(u>0)show(m,0,[3.95,2.95][i],-2,fw(m,4.7)*u)});const pos=io(T0(10,.35))+io(T0(10.75,.35))+io(T0(11.4,.3))*.0;[['feed',PH2],['disc',PH1],['salmon',PH3]].forEach(([n,h],i)=>{const x=(i-pos)*4.6;h.set(n);show(h.g,x,-1.55-.12*Math.abs(x),-Math.abs(x)*.7,1.05,0,cl(-x*.22,-.9,.9)+.08*Math.sin(b*2),-.03*x)})}
 else{bgp.material.map=BG.c;const k=back(T0(12,.7));[['feed',PH2,-1],['duel',PH1,0],['rank',PH3,1]].forEach(([n,h,i])=>{h.set(n);const d=T0(12.0+Math.abs(i)*.12,.7),u=back(d);show(h.g,i*2.25*u,mix(-10,-2.9+(i?-.55:.0),u)+.06*Math.sin(b*1.5+i),i?-1.6:0,.92,-.05,-i*.38+.05*Math.sin(b),-i*.13*u)})}
}
const drawF=async t=>{ceil.visible=lamp.visible=true;const inAd=t>=D&&t<bt(17.15);if(inAd){ad(t);R.toneMappingExposure=1.05;R.render(S2,cam)}else{R.toneMappingExposure=1.05;lift(t);R.render(S,cam)}overlay(t,{D,B,ding,inAd,b:(t-D)/B,J:w(1,2),sn:w(7,2),e87:w(8,4),jolt:L[16].words.at(-1).s+.3,o:bt(17.15)})};
Promise.all(load).then(()=>{words();crops();SP=salmon(X,0,2,-7,.98);const vt=TX.salmon.clone();vt.needsUpdate=true;vf.material.map=vt;vt.repeat.set(.9,.62);vt.offset.set(.05,.27);vf.material.needsUpdate=true;window.draw=drawF});
