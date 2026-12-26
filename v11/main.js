import {T,cl,p,io,out,back,mix,bump,seed,rnd,V,world,M,mesh,sph,ell,cT,tube,eye,shot} from '../kit/lib3d.js';
import * as C from 'cannon-es';
const L=window.TM.lines,w=(i,j)=>L[i].words[j].s;
const {R,S,cam,sun,hemi,rim}=world({sh:16,sun:2.5,env:.38,hemi:.4,exp:.86});
// room
const wallT=cT(1024,1024,x=>{x.fillStyle='#1b8f8c';x.fillRect(0,0,1024,1024);for(let i=0;i<8;i++)for(let j=0;j<16;j++){const o=(j%2)*64;x.fillStyle=['#1f9995','#22a19d','#1d9390'][(i*7+j*3)%3];x.fillRect(i*128+o-64+3,j*64+3,122,58)}x.fillStyle='#1f9995';});wallT.wrapS=wallT.wrapT=T.RepeatWrapping;wallT.repeat.set(4,4);
const wall=mesh(new T.PlaneGeometry(120,120),M(0xffffff,{map:wallT,roughness:.35,clearcoat:.3}),S,0,40,-13);
const table=mesh(new T.BoxGeometry(120,1,40),M(0xf2809f,{roughness:.32,clearcoat:.5}),S,0,-.5,0);
// donut: 3.6 in wide, 1.28 in tall. cup: 32 oz, about 7 in plus dome
const DR=1.15,Dr=.66,DH=1.25,N=17;
function dGeo(R0,r0,v0,v1,edge,seg=56,vs=18){const P=[],Cc=[],I=[];const a=new T.Color(0xf0b050),b=new T.Color(0xa85a14),c=new T.Color();for(let i=0;i<=seg;i++){const u=i/seg*6.2832,e=edge?edge(u):0;for(let j=0;j<=vs;j++){const v=mix(v0-e,v1+e,j/vs),x=(R0+r0*Math.cos(v));P.push(x*Math.cos(u),r0*.96*Math.sin(v),x*Math.sin(u));c.copy(b).lerp(a,Math.exp(-((Math.sin(v)+.12)**2)/.035)*.95);Cc.push(c.r,c.g,c.b)}}for(let i=0;i<seg;i++)for(let j=0;j<vs;j++){const q=i*(vs+1)+j;I.push(q,q+1,q+vs+1,q+1,q+vs+2,q+vs+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(Cc,3));g.setIndex(I);g.computeVertexNormals();return g}
const dough=M(0xffffff,{vertexColors:true,roughness:.55}),glz=M(0xffe2b0,{roughness:.05,clearcoat:1,transparent:true,opacity:.42,depthWrite:false}),dg=dGeo(DR,Dr,0,6.2832),gg=[0,1,2].map(k=>dGeo(DR,Dr+.035,.1,3.04,u=>.22*Math.sin(u*3+k*2)+.16*Math.sin(u*7+k)+.1*Math.sin(u*11)));
seed(9);const donuts=[...Array(N)].map((_,i)=>{const g=new T.Group();mesh(dg,dough,g);const q=mesh(gg[i%3],glz,g);q.castShadow=false;S.add(g);g.o=[(rnd()-.5)*.34,(rnd()-.5)*.34,rnd()*6.28,(rnd()-.5)*.05];return g});
const hero=new T.Group();mesh(dg,dough,hero);mesh(gg[0],glz,hero).castShadow=false;S.add(hero);
// cup
const cup=new T.Group();S.add(cup);const CX=-2.55,lathe=(a,m,par=cup)=>mesh(new T.LatheGeometry(a.map(q=>new T.Vector2(...q)),48),m,par);
const drT=cT(1024,512,x=>{const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#e3b887');g.addColorStop(1,'#c58d57');x.fillStyle=g;x.fillRect(0,0,1024,512);let q=5;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<1500;i++){x.fillStyle=r()>.5?'#f3d6b066':'#a9713e55';x.fillRect(r()*1024,r()*512,3+r()*9,2+r()*6)}x.lineCap='round';for(let i=0;i<22;i++){x.strokeStyle='#8f4508';x.lineWidth=9+r()*15;x.beginPath();let X=i*47+r()*20,Y=0;x.moveTo(X,Y);const len=120+r()*330;while(Y<len){Y+=30;X+=(r()-.5)*26;x.lineTo(X,Y)}x.stroke()}});
lathe([[0,.12],[1.42,.12],[2.03,6.35],[0,6.5]],M(0xffffff,{map:drT,roughness:.4,clearcoat:.5}));
const pla=M(0xffffff,{roughness:.05,clearcoat:1,transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide});const shell=lathe([[0,0],[1.5,0],[2.12,6.55],[2.25,6.6],[2.25,6.78],[2.12,6.85]],pla);shell.castShadow=false;
const dome=mesh(new T.SphereGeometry(2.14,40,20,0,6.2832,.2,Math.PI/2-.2),pla,cup,0,6.85,0);dome.scale.y=.95;dome.castShadow=false;const lip=mesh(new T.TorusGeometry(2.2,.09,10,48),M(0xffffff,{roughness:.1,clearcoat:1,transparent:true,opacity:.75}),cup,0,6.75,0);lip.rotation.x=Math.PI/2;
const crm=M(0xfff8ec,{roughness:.55});for(let i=0;i<46;i++){const u=i/45,a=i*.62,r=1.55*(1-u*.93);ell(crm,cup,Math.cos(a)*r,6.65+u*1.75,Math.sin(a)*r,.55*(1-u*.45),.4*(1-u*.3),.55*(1-u*.45))}
const car=M(0xb4610f,{roughness:.1,clearcoat:1});for(let k=0;k<6;k++){const a=k/6*6.28+.3,P=[];for(let i=0;i<8;i++){const u=i/7,r=.12+1.78*u;P.push(V(Math.cos(a+u*.7)*r,8.75-2.0*u*u-.1*Math.sin(u*9),Math.sin(a+u*.7)*r))}mesh(tube(P,u=>.09+.05*Math.sin(u*3),24,8),car,cup)}
const straw=mesh(new T.CylinderGeometry(.24,.24,7.5,20,1,true),M(0xff6a00,{side:T.DoubleSide,roughness:.35}),cup,.55,8.6,.1);straw.rotation.z=-.14;
const face=new T.Group();face.position.set(0,3.95,1.62);face.rotation.x=-.1;cup.add(face);const lidM=M(0xd9a469,{roughness:.5});const eyes=[-1,1].map(s=>eye(face,s*.66,.35,.1,.52,lidM,0x6b3a12));const mth=new T.Group();mth.position.set(0,-.62,.22);face.add(mth);const mo=ell(M(0x4a1010,{roughness:.6}),mth,0,0,0,.4,.2,.12),tng=ell(M(0xe0566a,{roughness:.4}),mth,0,-.08,.05,.24,.1,.1);const brows=[-1,1].map(s=>{const q=mesh(new T.CapsuleGeometry(.09,.6,6,12),M(0x5a2c0c),face,s*.66,1.1,.32);q.rotation.z=Math.PI/2;return q});
const sweat=[0,1,2].map(i=>ell(M(0x9fe4ff,{roughness:.05,clearcoat:1}),cup,0,0,0,.13,.2,.1));
// confetti sprinkles
const NS=150,spk=new T.InstancedMesh(new T.CapsuleGeometry(.07,.34,4,8),M(0xffffff,{roughness:.35}),NS);spk.frustumCulled=false;S.add(spk);const RS=[...Array(NS)].map((_,i)=>{spk.setColorAt(i,new T.Color([0xff5a5f,0xffc93c,0xffffff,0x7a4bd1,0xff8a1f,0x7be0ff][i%6]));return[rnd(),rnd(),rnd(),rnd()]});const m4=new T.Matrix4(),q4=new T.Quaternion(),e4=new T.Euler();
// timeline
const NUM=[2,3,4,5,6,8,9,10,11,12,14,15,16,17,18,19,21],tl=NUM.map((i,k)=>L[i].s+(k==16?.0:.05)),t17=tl[16],tG=L[1].s-.03,t1=L[2].s-.1,tR=L[22].s-.03,tSt=w(22,2)-.05,tC=L[23].s-.05,tF=w(23,1)+.05;
// tower collapse, solved once
const wob=(t,h)=>{const n=tl.filter(q=>q<t).length;let a=.0;for(const q of tl)if(t>q)a+=Math.exp(-(t-q)*5)*Math.sin((t-q)*26)*.012*(n/6);const sway=t>tR?.02*Math.sin((t-tR)*5)*p(t,tR,.5)+.055*p(t,tF-.5,.5)**2:.006*Math.sin(t*4)*n/10;return (a+sway)*h*h*.06};
const wz=(t,h)=>.05*p(t,tF-.5,.5)**2*h*h*.06;
const sim=(()=>{const W=new C.World({gravity:new C.Vec3(0,-95,0)});W.allowSleep=false;W.solver.iterations=14;W.defaultContactMaterial.friction=.35;W.defaultContactMaterial.restitution=.28;W.addBody(new C.Body({mass:0,shape:new C.Box(new C.Vec3(60,.5,14)),position:new C.Vec3(0,-.5,0)}));const cb=new C.Body({mass:0,position:new C.Vec3(CX,4.2,0)});cb.addShape(new C.Cylinder(2.1,1.6,8.4,12));W.addBody(cb);
 const B=donuts.map((g,i)=>{const y=DH*(i+.5),h=y,b=new C.Body({mass:1,linearDamping:.05,angularDamping:.1});b.addShape(new C.Cylinder(1.78,1.78,DH*.98,14));b.position.set(2.35+g.o[0]*.6+wob(tF,h),y+.01,g.o[1]*.6+wz(tF,h));b.quaternion.setFromEuler(0,g.o[2],0);b.velocity.set(-.30*h*(1+.8*g.o[0]),0,.78*h*(1+.6*g.o[1])+1);b.angularVelocity.set(.12*h,0,.05*h);W.addBody(b);return b});
 const F=[],n=Math.ceil((window.TM.dur-tF+.2)*60);for(let k=0;k<=n;k++){F.push(B.map(b=>[b.position.x,b.position.y,b.position.z,b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w]));for(let j=0;j<4;j++)W.step(1/240)}return F})();
window.draw=t=>{
 const n=tl.filter(q=>q<=t).length,H=n*DH,last=n?tl[n-1]:-9;
 donuts.forEach((g,i)=>{const a=t-tl[i],y0=DH*(i+.5);g.visible=a>-.17;if(!g.visible)return;const fd=i==16?.36:.17;if(i==16)g.visible=a>-.36;
  if(t>=tF){const f=sim[Math.min(sim.length-1,Math.round((t-tF)*60))][i];g.position.set(f[0],f[1],f[2]);g.quaternion.set(f[3],f[4],f[5],f[6]);g.scale.setScalar(1);return}
  const k=cl(-a/fd),fall=a<0?k*k*(i==16?13:9):0,sq=a>0?Math.exp(-a*13)*Math.cos(a*34)*.24:0;let imp=0;for(let j=i+1;j<n;j++){const b=t-tl[j]-(j-i)*.012;if(b>0)imp+=Math.exp(-b*15)*Math.cos(b*36)*.1*Math.exp(-(j-i)*.3)}
  const s=1-sq-imp,h=y0;let drop=0;for(let j=0;j<i;j++){let im=0;for(let q=j+1;q<n;q++){const b=t-tl[q]-(q-j)*.012;if(b>0)im+=Math.exp(-b*15)*Math.cos(b*36)*.1*Math.exp(-(q-j)*.3)}drop+=im*DH*.8}
  g.position.set(2.35+g.o[0]*.6+wob(t,h),y0+fall-drop,g.o[1]*.6+wz(t,h));g.rotation.set(g.o[3]+(a<0?k*2.4:0),g.o[2],-wob(t,h)*.12);g.scale.set(1+(1-s)*.6,s,1+(1-s)*.6)});
 // hook donut
 hero.visible=t<t1+.1;{const k=back(p(t,-.12,.3)),q=io(p(t,w(0,4)-.05,.3)),ex=io(p(t,t1-.18,.25));hero.position.set(mix(.5,3.0,q),mix(4.2,5.6,q)+.15*Math.sin(t*6)+ex*14,mix(6.6,.8,q));hero.rotation.set(1.15+.25*Math.sin(t*4),t*3.2,.2*Math.sin(t*5));hero.scale.setScalar(k*1.0)}
 // cup acting
 cup.position.set(CX,0,0);const nerv=cl(n/17),hit=n?Math.exp(-(t-last)*12):0;cup.scale.set(1+.02*hit,1-.035*hit+.012*Math.sin(t*7),1+.02*hit);cup.rotation.z=.02*Math.sin(t*5)+(t>tC?0:.012*Math.sin(t*60)*(nerv>.55&&t<tR?1:0));cup.rotation.y=.12*Math.sin(t*2.1);
 const up=cl((H-4)/12),bl=[.55,2.55,5.0,9.1,12.95].some(b=>t>b&&t<b+.09),shy=t>=tSt&&t<tF;eyes.forEach((e,i)=>{const yaw=t<tG?mix(.15,.45,p(t,.4,.2)):t<t1?0:shy?-.55:t>=tR?.0:mix(.62,.42,up),pit=t<t1?0:shy?-.1:t>=tR&&t<tSt?0:-.75*up;e.look(yaw,pit);e.pup(t>=t17-.4?.55:mix(1,.72,nerv));e.open(bl?-.5:shy?.55:n>5||t>w(0,8)&&t<t1?1.3:.85);e.g.scale.setScalar(1+.18*nerv+(t>=t17-.4&&t<tSt?.15:0))});
 const om=t<tG?.1:shy?.05:t>=tF?1:cl(.15+nerv*.75+hit*.3);mo.scale.set(shy?.34:.34+.08*om,.06+.34*om,.12);tng.visible=om>.3;tng.position.y=-.2*om;brows.forEach((q,i)=>{const s=i?1:-1;q.position.y=1.08+.22*nerv+(shy?.1:0);q.rotation.z=Math.PI/2+s*(-.32*Math.max(nerv,shy?.9:0)-.05)});
 sweat.forEach((q,i)=>{const on=n>5&&t<tF,k=(t*1.3+i*.34)%1;q.visible=on;q.position.set([1.75,-1.75,1.6][i]+.0,6.0-k*2.6,1.15);q.scale.setScalar(1).multiply(V(.12,.19*(1+.3*k),.1).multiplyScalar(Math.min(1,k*6)*(1-p(k,.8,.2))))});
 for(let i=0;i<NS;i++){const r=RS[i],a=t-t17;let s=0;if(a>0&&t<tF+.6){const an=i/NS*62.8,v=4+7*r[0];s=Math.min(1,a*12)*(1-p(a,2.0,.6));m4.compose(V(2.35+Math.cos(an)*v*a*1.05,17*DH+(6+9*r[1])*a-7*a*a*(.6+.4*r[2]),Math.sin(an)*v*a*.8),q4.setFromEuler(e4.set(t*9*r[1]+i,t*7*r[2],i)),V(s,s,s))}else m4.makeScale(1e-4,1e-4,1e-4);spk.setMatrixAt(i,m4)}spk.instanceMatrix.needsUpdate=true;
 // cameras. table line sits about 70% down so captions stay clear
 const pun=(q,g=.25)=>t>=q?1+g*Math.exp(-(t-q)*15):1,sl=(h,g=.1)=>t>h?g*Math.exp(-(t-h)*13)*Math.sin((t-h)*95):0,hh=.05*Math.sin(t*7);let sk=0;for(const q of tl)sk+=sl(q,.09);sk+=sl(t17,.75);
 const fit=(h,az,el,f,sd=0,yy=.45)=>{const vh=h*1.42+4.2,d=vh/2/Math.tan(f*Math.PI/360);return[[Math.sin(az)*d+sd,Math.max(1.2,h*yy+el),Math.cos(az)*d],[sd,h*yy,0],f]};
 let q,roll=0;const Hs=(()=>{let a=10.4;for(let i=0;i<N;i++){const k=io(p(t,tl[i]-.1,.24));a=Math.max(a,mix(a,Math.max(10.4,DH*(i+1)+1.2),k))}return a})();
 if(t<w(0,7)-.05){const k=p(t,0,1.3);q=[[mix(1.2,.6,k)+hh,mix(5.2,5.0,k),mix(19.5,18.2,k)],[.05,4.1,0],36*pun(0,.5)];roll=-.04+.03*k}
 else if(t<tG){const k=p(t,w(0,7),.7);q=[[mix(-1.0,-1.6,k)+hh,mix(4.4,4.8,k),mix(11.8,10.2,k)],[-2.3,mix(4.2,4.5,k),0],38*pun(w(0,7)-.05,.35)];roll=.06}
 else if(t<t1){q=[[0+hh,4.6,20],[0,4.2,0],38*pun(tG,.4)*pun(w(1,1)-.03,.3)];roll=-.03}
 else if(t<L[7].s-.03){q=fit(Hs,.12,1.6,36);roll=.0}
 else if(t<L[8].s-.05){const k=p(t,L[7].s,.8);q=[[-1.4+hh,4.6,mix(12.6,11.6,k)],[-1.7,4.4,0],38*pun(L[7].s-.03,.3)];roll=-.06}
 else if(t<L[13].s-.03){q=fit(Hs,-.2,-1.5,36);roll=.03}
 else if(t<L[14].s-.05){const k=p(t,L[13].s,.8);q=[[-3.6+hh,1.4,mix(15.5,14.2,k)],[.2,mix(7.4,8.0,k),0],48*pun(L[13].s-.03,.3)];roll=.12}
 else if(t<L[20].s-.03){q=fit(Hs,.3,2.5,38,0,.44);roll=-.03}
 else if(t<t17+.0){const k=p(t,L[20].s,.4);q=[[1.0,24.2,mix(15.5,14.5,k)],[1.9,21.3,0],42*pun(L[20].s-.03,.2)]}
 else if(t<tR){const k=out(p(t,t17+.12,.55));q=fit(mix(13,22.8,k),mix(0,-.12,k),mix(6,0,k),38,mix(1.6,0,k),mix(1.2,.45,k));}
 else if(t<tSt){const k=p(t,tR,.8);q=fit(22.8,mix(.35,.25,k),-7.5,40,0,.45);q[2]*=pun(tR,.25);roll=.05}
 else if(t<tC){const k=p(t,tSt,.7);q=[[-1.2+hh,mix(6.2,6.6,k),mix(13.2,11.8,k)],[-2.0,mix(5.6,6.0,k),0],38*pun(tSt,.4)*pun(w(22,4)-.03,.25)];roll=-.05}
 else{const k=p(t,tC,2);q=fit(mix(22.0,20,io(k)),.08,mix(1,-1,k),39,0,.36);q[2]*=pun(tC,.2)}
 if(t>tF+.2){const z=donuts[16].position,k=io(p(t,window.TM.dur-.42,.4));q[0]=q[0].map((a,i)=>mix(a,[z.x+.2,z.y+1.2,z.z+6.2][i],k));q[1]=q[1].map((a,i)=>mix(a,[z.x-.35,z.y-.3,z.z][i],k))}
 shot(cam,q[0].map((a,i)=>a+(i==1?sk:i==0?sk*.4:0)),q[1].map((a,i)=>a+(i==1?sk:0)),q[2],roll);
 const ly=Math.min(20,cam.position.y*.6+3);sun.position.set(9,ly+17,17);sun.target.position.set(0,ly-3,0);rim.position.set(-12,ly+8,-6);rim.target.position.set(0,ly-2,0);
 R.render(S,cam);window.overlay(t,{n,last,tG,t1,t17,tR,tC,tF,tl})};
