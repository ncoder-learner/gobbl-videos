import {T,cl,p,io,out,back,mix,bump,seed,rnd,V,world,M,mesh,sph,ell,cT,tube,shot} from '../kit/lib3d.js';
import {RB,noise,inst,prof} from '../kit/pantry.js';
const L=window.TM.lines,s=i=>L[i].s,e=i=>L[i].e,w=(i,j)=>L[i].words[j].s,DUR=window.TM.dur,PI=Math.PI;
const {R,S,cam,sun,hemi,rim}=world({sh:7,sun:1,env:.25,hemi:.15,exp:1.14});
S.background=new T.Color(0x06080b);S.fog=new T.Fog(0x06080b,16,34);S.environmentIntensity=.3;hemi.color.set(0x4a6a98);hemi.groundColor.set(0x2a180c);
// ---------- stove top and butcher block
const steel=cT(1024,1024,x=>{x.fillStyle='#16191d';x.fillRect(0,0,1024,1024);seed(2);for(let i=0;i<1500;i++){x.strokeStyle=`rgba(${rnd()<.5?'120,135,150':'0,0,0'},${rnd()*.10})`;x.lineWidth=.6+rnd()*1.4;const y=rnd()*1024;x.beginPath();x.moveTo(rnd()*600,y);x.lineTo(300+rnd()*900,y);x.stroke()}});
const st=mesh(new T.PlaneGeometry(16,12),M(0xffffff,{map:steel,roughness:.38,metalness:.55}),S,0,0,-4.4);st.rotation.x=-PI/2;
const wood=cT(1024,512,x=>{for(let i=0;i<9;i++){x.fillStyle=['#7a4c2a','#8a5a34','#6a4022','#936440'][i%4];x.fillRect(0,i*57,1024,57)}seed(4);for(let i=0;i<1500;i++){x.strokeStyle=`rgba(${40+rnd()*110|0},${22+rnd()*60|0},10,${.08+rnd()*.2})`;x.lineWidth=.6+rnd()*2;const y=rnd()*512;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(340,y+rnd()*10-5,680,y+rnd()*10-5,1024,y);x.stroke()}x.fillStyle='#2a1608';for(let i=0;i<9;i++)x.fillRect(0,i*57,1024,2)});
mesh(new T.PlaneGeometry(16,9),M(0x2a1c12,{roughness:.7}),S,0,-.02,5.6).rotation.x=-PI/2;
const BY=.34;mesh(new RB(5.9,.3,3.7,4,.12),M(0xffffff,{map:wood,roughness:.55,clearcoat:.15}),S,0,.17,3.55);
// ---------- cast iron pan
const PZ=-1.35,PY=.62;const PAN=new T.Group();S.add(PAN);PAN.position.set(0,0,PZ);
const irn=cT(512,512,x=>{x.fillStyle='#2b2c2e';x.fillRect(0,0,512,512);seed(7);for(let i=0;i<9000;i++){x.fillStyle=`rgba(${rnd()<.5?'0,0,0':'120,118,112'},${rnd()*.16})`;x.fillRect(rnd()*512,rnd()*512,2,2)}});irn.wrapS=irn.wrapT=T.RepeatWrapping;irn.repeat.set(3,3);
const im=M(0x8a8a8a,{map:irn,bumpMap:irn,bumpScale:1,roughness:.42,metalness:.5,clearcoat:.4,clearcoatRoughness:.35,side:T.DoubleSide});
mesh(new T.LatheGeometry(prof([[0,.5],[2.2,.5],[2.42,.56],[2.62,.86],[2.72,1.16],[2.78,1.2],[2.84,1.15],[2.72,.8],[2.5,.42],[2.3,.36],[0,.36]],120),120),im,PAN);
{const h=mesh(new RB(.62,.2,2.6,4,.09),im,PAN,-2.6,1.05,-2.6);h.rotation.y=PI/4;mesh(new RB(.9,.16,.5,4,.08),im,PAN,2.72,1.05,0)}
const oil=mesh(new T.CircleGeometry(2.36,70),M(0x3a240c,{roughness:.12,clearcoat:.8,transparent:true,opacity:.30}),PAN,0,.545,0);oil.rotation.x=-PI/2;
const dot=cT(128,128,x=>{const g=x.createRadialGradient(64,64,2,64,64,62);g.addColorStop(0,'#ffffffcc');g.addColorStop(.4,'#ffffff66');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,128,128)});
const FLM=[...Array(34)].map((_,i)=>{const q=new T.Sprite(new T.SpriteMaterial({map:dot,color:i%5?0x3a7aff:0xff9a4a,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false,fog:false}));const a=i/34*2*PI;q.a=a;PAN.add(q);return q});
// ---------- the steak: one outline, two faces, each face raw or seared
const ol=a=>1+.10*Math.cos(a*2+.4)-.13*Math.exp(-(((a+PI*3)%(2*PI)-PI-1.9)**2)*3)+.05*Math.sin(a*3+1)+.025*Math.sin(a*5);const SX=1.36,SZ=.92,TH=.44;
const cap=(c,fat,raw)=>cT(1024,1024,x=>{const path=k=>{x.beginPath();for(let i=0;i<=160;i++){const a=i/160*2*PI,r=ol(a)*k*430;x.lineTo(512+r*Math.cos(a),512+r*Math.sin(a))}x.closePath()};x.fillStyle=fat;x.fillRect(0,0,1024,1024);seed(raw?5:15);
 const blobs=(n,cs,al,r0,r1)=>{for(let i=0;i<n;i++){x.fillStyle=cs[Math.floor(rnd()*cs.length)];x.globalAlpha=al*(.4+rnd());x.beginPath();x.ellipse(rnd()*1024,rnd()*1024,r0+rnd()*r1,(r0+rnd()*r1)*.6,rnd()*3,0,7);x.fill()}x.globalAlpha=1};
 blobs(500,raw?['#fff6e6','#e8cfae','#f7e3c8']:['#7a4310','#c98a35','#e0ad58','#5a2c0a'],.3,6,30);x.save();{x.beginPath();for(let i=0;i<=160;i++){const a=i/160*2*PI,r=ol(a)*430*(.93+.018*Math.sin(a*7+1)+.02*Math.sin(a*11)-.05*Math.exp(-((a-2.2)**2)*2));x.lineTo(512+r*Math.cos(a),512+r*Math.sin(a))}x.closePath()}x.clip();x.fillStyle=c;x.fillRect(0,0,1024,1024);blobs(900,raw?['#8c1f1f','#b83a34','#a02a28','#c65046']:['#2a1206','#5a2c12','#7a4320','#1c0b04','#8a5228'],raw?.22:.34,5,raw?46:34);
 // eye of fat and marbling
 const vein=(n,l,wd,col,al)=>{for(let i=0;i<n;i++){let a=rnd()*6.28,X=512+(rnd()-.5)*860,Y=512+(rnd()-.5)*860;x.strokeStyle=col;x.globalAlpha=al*(.4+.6*rnd());x.lineCap='round';let W=wd*(.4+rnd());for(let j=0;j<l;j++){x.lineWidth=Math.max(.6,W*(1-j/l));x.beginPath();x.moveTo(X,Y);a+=(rnd()-.5)*1.2;X+=Math.cos(a)*13;Y+=Math.sin(a)*13;x.lineTo(X,Y);x.stroke()}}x.globalAlpha=1};
 const seam=(pts,wd,col,al)=>{x.fillStyle=col;const N=130;for(let i=0;i<N;i++){const u=i/N*(pts.length-1),k=Math.floor(u),f=u-k,a=pts[k],b=pts[k+1],X=mix(a[0],b[0],f)+22*Math.sin(i*.21)+(rnd()-.5)*16,Y=mix(a[1],b[1],f)+18*Math.sin(i*.17+2)+(rnd()-.5)*16,W=wd*(.35+.9*rnd())*(.5+.5*Math.sin(PI*i/N));x.globalAlpha=al*(.5+.5*rnd());x.beginPath();x.ellipse(X,Y,W,W*(.5+rnd()*.5),rnd()*3,0,7);x.fill()}x.globalAlpha=1};
 const A=[[180,330],[330,420],[400,560],[350,700],[430,860]],B=[[400,540],[540,500],[650,560],[800,470],[900,500]];
 if(raw){vein(150,15,6,'#eccbb0',.7);vein(260,8,2.6,'#f0d6c0',.7);seam(A,17,'#ecd0b2',.75);seam(B,9,'#ecd0b2',.7)}
 else{vein(110,12,6,'#8f5a26',.5);seam(A,15,'#a86e2c',.55);seam(B,8,'#a86e2c',.5);blobs(520,['#120602','#1d0c04','#0d0502'],.55,3,15);for(let i=0;i<620;i++){x.fillStyle=rnd()<.7?'#0e0704':'#e8dcc4';x.globalAlpha=.75;const z=2+rnd()*4;x.fillRect(rnd()*1024,rnd()*1024,z,z)}x.globalAlpha=1}
 x.restore()});
const Traw=cap('#8e1d20','#e2c6a2',1),Tsear=cap('#40200f','#9a5f22',0),sideT=cT(1024,128,x=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#c9905a');g.addColorStop(.3,'#e6c49a');g.addColorStop(.7,'#e6c49a');g.addColorStop(1,'#c9905a');x.fillStyle=g;x.fillRect(0,0,1024,128);seed(3);for(let i=0;i<500;i++){x.fillStyle=rnd()<.5?'#b0504055':'#fff2da66';x.fillRect(rnd()*1024,rnd()*128,4+rnd()*26,2+rnd()*8)}});
const FGf=dn=>{const P=[],U=[],I=[],nr=26,na=110;for(let i=0;i<=nr;i++)for(let j=0;j<=na;j++){const r=i/nr,a=j/na*2*PI,k=ol(a)*r,X=SX*k*Math.cos(a),Z=SZ*k*Math.sin(a);const ed=1-Math.pow(r,9);P.push(X,(dn?-1:1)*(TH*(.30+.20*ed)+.035*noise(X*2.6,1,Z*2.6)*ed+.012*noise(X*9,2,Z*9)*ed),Z);U.push(.5+.42*k*Math.cos(a),.5-.42*k*Math.sin(a));if(i<nr&&j<na){const q=i*(na+1)+j,b=q+na+1;dn?I.push(q,b,q+1,b,b+1,q+1):I.push(q,q+1,b,b,q+1,b+1)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g},FG=FGf(0),FGd=FGf(1);
const EG=(()=>{const P=[],U=[],I=[],n=8,na=110;for(let i=0;i<=n;i++)for(let j=0;j<=na;j++){const v=i/n,a=j/na*2*PI,b=1+.045*Math.sin(PI*v),k=ol(a)*b;P.push(SX*k*Math.cos(a),TH*.30*(1-2*v),SZ*k*Math.sin(a));U.push(j/na*3,v);if(i<n&&j<na){const q=i*(na+1)+j,c=q+na+1;I.push(q,q+1,c,c,q+1,c+1)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g})();
sideT.wrapS=T.RepeatWrapping;
const Mr=()=>M(0xd8c4c0,{map:Traw,roughness:.62,specularIntensity:.55}),Ms=()=>M(0xd9c0a8,{map:Tsear,bumpMap:Tsear,bumpScale:1.6,roughness:.72,specularIntensity:.5});const mr=Mr(),ms=Ms(),me=M(0xffffff,{map:sideT,roughness:.45,clearcoat:.4,side:T.DoubleSide});
const steak=()=>{const G=new T.Group();S.add(G);const dn=mesh(FGd,mr,G),up=mesh(FG,mr,G);mesh(EG,me,G);return{G,f:[dn,up]}};const SK=[...Array(5)].map(steak);
// ---------- tongs
const tm=M(0xc9ced6,{metalness:.95,roughness:.22});const tong=()=>{const G=new T.Group();S.add(G);for(const q of[-1,1]){mesh(tube([V(.0,q*.34,0),V(.35,q*.40,0),V(1.6,q*.36,.1),V(3.4,q*.13,.3),V(4.6,q*.04,.42)],u=>.055+.05*Math.sin(PI*Math.min(1,u*1.2)),36,12),tm,G);const t=ell(tm,G,.02,q*.30,0,.22,.06,.2)}return G};const TG=[tong(),tong()];
// ---------- steam, spitting fat, foam round the meat
const SM=[...Array(26)].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:dot,color:0xc4ccd6,transparent:true,opacity:0,depthWrite:false}));S.add(q);return q});seed(20);const FT=[...Array(60)].map(()=>{const q=mesh(sph(.03,8,6),M(0xf3c878,{roughness:.1,clearcoat:1}),S);q.castShadow=false;q.o=[rnd()*6.28,rnd(),rnd(),rnd()];return q});
const FO=[0,1].map(h=>{const q=new T.InstancedMesh(sph(1,8,6),M(0xe8c088,{roughness:.15,clearcoat:1,transparent:true,opacity:.75}),150);q.frustumCulled=false;S.add(q);q.o=[...Array(150)].map((_,i)=>{const a=i/150*2*PI+rnd()*.05;return[a,1.0+rnd()*rnd()*.16,.018+rnd()*.05,rnd()*6]});return q}),OB=new T.Object3D();
// ---------- slots: [x,y,z,yaw]
const PH=PY+.13,P1=[-.02,PH,PZ-.93,.10],P2=[.04,PH,PZ+1.02,PI+.06],D=[[-1.62,BY+.16,3.55,PI/2+.12],[0,BY+.24,3.5,PI/2-.03],[1.62,BY+.16,3.55,PI/2-.14]];
const RW=w(2,10)+.34,RE=RW+.42,Q=s(6)-.16;const f1=w(3,1),pl=w(3,3),sn=w(3,7);
// each key: time, length, target slot, flip, lift. sear: [time face 0, time face 1]
const X=99,SQ1=[{i:P1,sr:[2.95,4.35],k:[[-.25,.25,P1,0,3.2,1],[3.05,.42,P1,1,1.5],[4.62,.42,D[0],0,1.2]]},{i:P2,sr:[2.95,4.35],k:[[.12,.25,P2,0,3.4,1],[3.24,.42,P2,1,1.5],[4.80,.42,D[2],0,1.4]]},{i:D[1],sr:[5.85,6.4],k:[[.62,.25,D[1],0,3.4,1],[1.26,.44,[.1,PH+1.0,PZ+.2,.2],0,.7],[1.70,.48,[.14,PH+.92,PZ+.15,.12],0,.12],[2.20,.10,[.1,PH+.58,PZ+.1,.2],0,0],[2.32,.42,D[1],0,.9],[5.22,.42,P1,0,1.4],[5.92,.38,P1,1,1.4]]}];
const SQ2=[{i:P1,sr:[f1-.1,s(4)-.12],k:[[f1-.05,.45,P1,1,1.5],[s(4)-.16,.42,D[2],0,1.3]]},{i:P2,sr:[f1-.1,s(5)-.12],k:[[pl,.45,D[0],1,1.5],[w(4,3)-.1,.42,P1,0,1.4],[s(5)-.16,.36,D[0],0,1.2]]},{i:D[1],sr:[s(4)-.12,s(5)-.12],k:[[sn-.05,.45,P2,0,1.4],[w(4,5)-.02,.42,P2,1,1.5],[s(5)-.04,.36,D[1],0,1.3]]}];
const SQ3=[P1,P2,D[0],D[1],D[2]].map((q,i)=>({i:q,sr:[X,X],k:[[Q+.02+i*.13,.24,q,0,3.6,1]]}));
const st8=(o,t)=>{let a=[...o.i],rl=0,mv=0,pre=0,drop=0,hid=false;for(const[k,d,to,f,h,dr]of o.k){if(dr&&t<k)hid=true;if(t<k){if(!dr)pre=Math.max(pre,cl(1-(k-t)/.2));break}const u=cl((t-k)/d),q=dr?u*u:io(u);if(dr){hid=false;a=[to[0],to[1]+h*(1-q),to[2],to[3]+.5*(1-q)];if(u<1)drop=1;continue}const b=a;a=to.map((v,i)=>mix(b[i],v,q));a[1]+=h*Math.sin(PI*u);rl+=f*PI*q;if(u<1)mv=1;else pre=Math.max(pre,cl(1-(t-k-d)/.2))}return{a,rl,mv,pre,drop,hid}};
const land=[];SQ1.forEach(o=>o.k.forEach(k=>land.push([k[0]+k[1],k[2][2]<2?1:0])));SQ2.forEach(o=>o.k.forEach(k=>land.push([k[0]+k[1],k[2][2]<2?1:0])));SQ3.forEach(o=>o.k.forEach(k=>land.push([k[0]+k[1],k[2][2]<2?1:0])));window.TS={land,RW,RE,Q,f1,pl,sn};
// the minute counter
const ck=document.createElement('div');ck.style.cssText='position:absolute;left:0;width:1080px;top:78px;text-align:center;font:800 124px/1 B;color:#fff;text-shadow:0 4px 10px #000,0 0 40px #000a;letter-spacing:-2px';document.querySelector('#x').append(ck);
const CL=[[0,'0 min'],[2.95,'1 min'],[4.35,'2 min'],[5.85,'3 min'],[6.38,'4 min'],[RE,'0 min'],[f1-.1,'1 min'],[s(4)-.16,'2 min'],[s(5)-.16,'3 min'],[Q,'? min']];
const lampA=new T.SpotLight(0xffcf9a,260,34,.62,.6,1.5);lampA.castShadow=true;lampA.shadow.mapSize.set(2048,2048);lampA.shadow.bias=-.0005;lampA.shadow.normalBias=.03;lampA.shadow.radius=5;S.add(lampA,lampA.target);const fire=new T.PointLight(0x3a78ff,30,9,1.5),fil=new T.PointLight(0x86b0ff,26,20,1.5);S.add(fire,fil);
window.draw=t=>{
 const rw=t>=RW&&t<RE,tt=rw?mix(RW,.9,io((t-RW)/(RE-RW))):t;const sq=t<RE?SQ1:t<Q?SQ2:SQ3;let n=0;const hit=(h,a)=>t>h?a*Math.exp(-(t-h)*9)*Math.sin((t-h)*75):0;TG.forEach(g=>g.visible=false);const inP=[0,0];
 SK.forEach((k,i)=>{const o=sq[i];k.G.visible=!!o;if(!o)return;const q=st8(o,tt);k.G.visible=!q.hid;k.G.position.set(q.a[0],q.a[1]+.05,q.a[2]);k.G.rotation.set(0,0,0);k.G.rotation.order='YXZ';k.G.rotation.y=q.a[3];k.G.rotation.x=q.rl+(q.drop?.25:0)+(tt>2.18&&tt<2.5&&i==2&&t<RE?.25*Math.sin((tt-2.18)*30):0);k.f.forEach((m,j)=>m.material=tt>=o.sr[j]?ms:mr);
  if(!q.mv&&!q.drop&&!q.hid)[P1,P2].forEach((z,j)=>{if(Math.hypot(q.a[0]-z[0],q.a[2]-z[2])<.1&&q.a[1]<PH+.1){inP[j]=k;}});
  if((q.mv||q.pre>0)&&n<2&&!rw){const g=TG[n++];g.visible=true;const a=q.mv?1:q.pre,ez=io(a);g.position.set(q.a[0]+1.02+2.6*(1-ez),q.a[1]+.06+1.2*(1-ez),q.a[2]+.1+.6*(1-ez));g.rotation.set(0,-.38,.34)}});
 // foam and steam where meat is on the iron
 FO.forEach((q,j)=>{const k=inP[j];q.visible=!!k;if(!k)return;q.o.forEach((o,i)=>{const a=o[0],r=ol(a)*o[1],x=SX*r*Math.cos(a),z=SZ*r*Math.sin(a),y=k.G.rotation.y;OB.position.set(k.G.position.x+x*Math.cos(y)+z*Math.sin(y),PY-.06,k.G.position.z-x*Math.sin(y)+z*Math.cos(y));OB.scale.setScalar(o[2]*(.35+.65*Math.abs(Math.sin(t*(7+o[3])+o[3]*5))));OB.updateMatrix();q.setMatrixAt(i,OB.matrix)});q.instanceMatrix.needsUpdate=true});
 let bst=0;for(const[h,on]of land)if(on&&t>h&&(h<RE||t>=RE)&&!rw)bst=Math.max(bst,Math.exp(-(t-h)*3));const hot=(inP[0]?1:0)+(inP[1]?1:0);
 SM.forEach((q,i)=>{const u=(t*.55+i/26)%1,a=i*2.4;q.position.set(1.7*Math.cos(a)*(.4+.6*((i*7%10)/10))+.4*Math.sin(t+i),PY+.4+u*3.4,PZ+1.4*Math.sin(a)-u*1.0);q.scale.setScalar(.9+u*2.2);q.material.opacity=(.035+.025*hot+.16*bst)*Math.sin(PI*u)});
 FT.forEach((q,i)=>{const v=.45+.25*q.o[2],u=((t/v)+q.o[1])%1,sd=Math.floor(t/v+q.o[1]);const a=q.o[0]+sd*2.1,r=(1.2+.9*((q.o[3]*7+sd*.37)%1));q.visible=hot>0&&i<18+20*hot*(.4+bst);const h=(.35+1.5*bst)*(.4+q.o[2]);q.position.set(r*Math.cos(a)*(1+.25*u),PY+4*h*u*(1-u),PZ+r*Math.sin(a)*(1+.25*u))});
 FLM.forEach((q,i)=>{const f=.75+.25*Math.sin(t*23+i*1.7)+.15*Math.sin(t*41+i);q.position.set(2.72*Math.cos(q.a),.30,2.72*Math.sin(q.a));q.scale.set(.42*f,.55*f,1);q.material.opacity=.75*f});
 // camera
 const u=t;let q0=out(cl(u/.6));let c=[mix(1.6,.0,q0)+.14*Math.sin(t*.9),mix(10.4,14.5,q0),mix(6.4,8.9,q0)],lk=[0,.2,mix(-.7,1.05,q0)],fov=34,roll=mix(-.12,0,q0);
 const zz=(a,b,x,y,z,k)=>{const g=io(cl((t-a)/.35))*(1-io(cl((t-b)/.3)));c[0]=mix(c[0],x[0],g*k);c[1]=mix(c[1],x[1],g*k);c[2]=mix(c[2],x[2],g*k);lk=lk.map((v,i)=>mix(v,y[i],g*k))};
 zz(1.2,2.75,[0,10.8,5.6],[0,.6,-.9],0,.75);zz(f1-.2,pl+.5,[-.2,13,7.4],[0,.3,.4],0,.7);zz(s(5)-.02,Q,[0,8.8,9.4],[0,.3,3.0],0,.8);
 if(rw){const r=(t-RW)/(RE-RW);roll+=.25*Math.sin(PI*r);c[1]+=1.6*Math.sin(PI*r)}if(t>Q){const v=out(cl((t-Q)/.5));c[1]+=mix(-2.2,.0,v)-.5*cl((t-Q)/2.3);roll+=mix(.12,0,v)}
 let sh=0;for(const[h]of land)if((h<RW||t>=RE))sh+=hit(h,.022);sh+=hit(w(2,10),.07);
 // light
 lampA.position.set(-4.8,9.5,3.2);lampA.target.position.set(.4,0,.6);lampA.intensity=330;fire.position.set(0,.15,PZ+2.9);fire.intensity=16*(1+.15*Math.sin(t*19));fil.position.set(5,5,-3);fil.intensity=46;sun.color.set(0xffd6a8);sun.intensity=.55;sun.position.set(2,9,7);sun.target.position.set(0,0,1);rim.color.set(0x7fb0ff);rim.intensity=1.3;rim.position.set(5,4,-7);rim.target.position.set(0,0,0);
 const ci=(()=>{let z=0;CL.forEach((k,i)=>{if(t>=k[0])z=i});return z})(),cu=t-CL[ci][0];const bad=ci==4;ck.textContent=rw?Math.max(0,4-Math.floor((t-RW)/(RE-RW)*5))+' min':CL[ci][1];ck.style.color=bad||rw?'#ff5a44':ci==8?'#ffd27a':'#fff';ck.style.transform=`scale(${1+(t>e(6)+.1?.14*Math.exp(-(((t-e(6)-.1)%.25)*14)):0)+(ci?.22:0)*Math.exp(-cu*12)}) rotate(${bad?hit(w(2,10),6):0}deg)`;
 shot(cam,c,lk,fov,roll+sh);R.render(S,cam);cam.updateMatrixWorld();const pv=V(0,.2,1.62).project(cam);window.film(t,{top:t>s(5)-.05&&t<Q?1570:Math.round(Math.min(1500,Math.max(700,(1-pv.y)*960-64)))})};
