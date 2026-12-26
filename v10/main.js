import {T,cl,p,io,out,back,mix,bump,seed,rnd,V,world,M,mesh,sph,ell,cT,tube,eye,shot} from '../kit/lib3d.js';
const L=window.TM.lines,w=(i,j)=>L[i].words[j].s;
const {R,S,cam,sun,hemi,rim}=world({sh:11,sun:2.6,env:.42,hemi:.45,exp:.88});
// ---------- kitchen
const K=new T.Group();S.add(K);
const flT=cT(512,512,x=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#f3f0ff':'#8f86d8';x.fillRect(i*128,j*128,128,128)}});flT.wrapS=flT.wrapT=T.RepeatWrapping;flT.repeat.set(5,5);const fl=mesh(new T.PlaneGeometry(40,40),M(0xffffff,{map:flT,roughness:.25,clearcoat:.5}),K);fl.rotation.x=-Math.PI/2;
mesh(new T.PlaneGeometry(60,40),M(0x4f63d8,{roughness:.8}),K,0,15,-7);
const cab=M(0xff8f6b,{roughness:.45}),cabD=M(0xf07a55,{roughness:.45}),top=M(0xfff2df,{roughness:.25,clearcoat:.6}),knob=M(0xffd23f,{roughness:.2,metalness:.4});
for(let i=-5;i<=5;i++){const x=i*2.5;mesh(new T.BoxGeometry(2.44,3,2.2),cab,K,x,1.5,-5.6);mesh(new T.BoxGeometry(2,2.4,.1),cabD,K,x,1.5,-4.47);mesh(sph(.12),knob,K,x+.75,2.2,-4.36);if(Math.abs(i)>0){mesh(new T.BoxGeometry(2.44,3,1.4),cab,K,x,8.6,-6.2);mesh(new T.BoxGeometry(2,2.5,.1),cabD,K,x,8.6,-5.47);mesh(sph(.12),knob,K,x+.75,7.7,-5.36)}}mesh(new T.BoxGeometry(30,.28,2.6),top,K,0,3.12,-5.5);
{const pt=cT(360,440,x=>{x.fillStyle='#FF6A00';x.fillRect(0,0,360,440);x.fillStyle='#fff';x.font='800 92px B';x.textAlign='center';x.fillText('Gobbl',180,392)});const ic=new T.TextureLoader().load('../kit/assets/icon.png');ic.colorSpace=T.SRGBColorSpace;const g=new T.Group();g.position.set(0,7.0,-6.9);K.add(g);mesh(new T.BoxGeometry(2.1,2.55,.16),M(0xffffff,{roughness:.4}),g);mesh(new T.PlaneGeometry(1.86,2.28),new T.MeshBasicMaterial({map:pt}),g,0,0,.09);mesh(new T.PlaneGeometry(1.15,1.15),new T.MeshBasicMaterial({map:ic}),g,0,.3,.1)}
for(const [x,c,h] of [[-3.4,0xd8412a,1.3],[-2.5,0xffc93c,1],[3.6,0x3bb7c4,1.2]]){mesh(new T.CylinderGeometry(.36,.36,h,24),M(c,{roughness:.3,clearcoat:.5}),K,x,3.26+h/2,-5.4);mesh(new T.CylinderGeometry(.4,.4,.18,24),M(0xffffff),K,x,3.3+h,-5.4)}
// ---------- noodles
const nood=M(0xffc640,{roughness:.3,clearcoat:.5,emissive:0xb86a00,emissiveIntensity:.32});const cur=new T.Color();
function strandG(seedv,len,wv,rad,outw=.55,upw=.3){const P=[];for(let i=0;i<=60;i++){const u=i/60,e=1-Math.exp(-7*u);P.push(V(e*outw+.13*Math.sin(u*wv+seedv)*Math.min(1,u*8),upw*Math.sin(Math.min(1,u*5)*2.4)-len*u,.13*Math.cos(u*wv*1.0+seedv*2)*Math.min(1,u*8)))}return tube(P,()=>rad,110,6)}
const SG=[strandG(0,3.4,42,.075),strandG(1.7,3.0,50,.07),strandG(3.1,3.7,36,.08)];
function bunch(par,n,rx,ry,rz,arc=[0,6.2832],yr=[-.3,.8]){const a=[];SG.forEach((g,k)=>{const im=new T.InstancedMesh(g,nood,n);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;par.add(im);const D=[...Array(n)].map((_,i)=>{const h=mix(arc[0],arc[1],(i+rnd()*.9)/n),y=mix(yr[0],yr[1],rnd()),r=Math.sqrt(Math.max(.05,1-y*y));return{x:Math.cos(h)*r*rx*.8,y:y*ry*.8,z:Math.sin(h)*r*rz*.8,a:-h+(rnd()-.5)*.5,l:.7+rnd()*.5,d:rnd()*.25,s:.85+rnd()*.35}});a.push([im,D])});const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();return(t,k,len,floor)=>{a.forEach(([im,D])=>{im.visible=k>0;if(!im.visible)return;D.forEach((o,i)=>{const kk=back(cl((k-o.d)/.75));e.set(.06*Math.sin(t*9+i),o.a+.05*Math.sin(t*7+i*2),.09*Math.sin(t*11+i*1.3));q.setFromEuler(e);const s=Math.max(.001,kk)*o.s;let ly=o.l*len*Math.max(.001,kk);if(floor!==undefined)ly=Math.min(ly,Math.max(.05,(o.y+floor)/3.4));im.setMatrixAt(i,m.compose(V(o.x,o.y,o.z),q,V(s,ly,s)))});im.instanceMatrix.needsUpdate=true})}}
// ---------- poodle
const D=new T.Group();S.add(D);const wool=M(0xffffff,{roughness:.85,sheen:.5,sheenColor:new T.Color(0xffffff)}),skin=M(0xf3cfc4,{roughness:.55}),blk=M(0x1c1518,{roughness:.15,clearcoat:1});
const cg=new T.TorusGeometry(.105,.05,7,12,5.2);
function pom(par,a,b,c,N,skip){const g=new T.Group();par.add(g);const base=mesh(sph(1,26,18),wool,g);base.scale.set(a*.95,b*.95,c*.95);const pts=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),h=i*2.39996,x=r*Math.cos(h),z=r*Math.sin(h);if(skip&&skip(x,y,z))continue;pts.push([x,y,z])}const im=new T.InstancedMesh(cg,wool,pts.length);im.castShadow=im.receiveShadow=true;const m=new T.Matrix4(),q=new T.Quaternion(),q2=new T.Quaternion(),c1=new T.Color();pts.forEach(([x,y,z],i)=>{const n=V(x/a,y/b,z/c).normalize();q.setFromUnitVectors(V(0,0,1),n);q2.setFromEuler(new T.Euler((rnd()-.5)*1.3,(rnd()-.5)*1.3,rnd()*6.28));q.multiply(q2);const s=.95+rnd()*.5;m.compose(V(x*a,y*b,z*c),q,V(s,s,s));im.setMatrixAt(i,m);c1.setScalar(.86+rnd()*.2);im.setColorAt(i,c1)});g.add(im);return g}
seed(21);ell(skin,D,0,1.75,-.15,.92,1.5,.9);const chest=pom(D,1.22,1.12,1.0,420);chest.position.set(0,2.85,.12);
const legs=[1,-1].map(s=>{const g=new T.Group();D.add(g);const l=mesh(new T.CylinderGeometry(.2,.18,2.2,16),skin,g,s*.55,1.35,.72);const q=pom(g,.45,.45,.45,120);q.position.set(s*.55,.72,.76);ell(skin,g,s*.55,.17,.95,.27,.17,.38);for(let i=-1;i<2;i++)ell(skin,g,s*.55+i*.14,.13,1.25,.09,.11,.12);ell(skin,g,s*1.0,.68,-.05,.55,.72,.85);ell(skin,g,s*1.15,.17,.75,.27,.17,.5);return g});
const tail=new T.Group();tail.position.set(.75,1.25,-.75);D.add(tail);mesh(tube([V(0,0,0),V(.55,.55,-.1),V(.8,1.35,0)],()=>.11,16,10),skin,tail);const tp=pom(tail,.52,.52,.52,150);tp.position.set(.88,1.75,0);
const H=new T.Group();D.add(H);ell(skin,H,0,0,0,.66,.62,.62);ell(skin,H,0,-.16,.62,.34,.27,.62);ell(blk,H,0,-.02,1.2,.2,.15,.13);const cheeks=[1,-1].map(s=>ell(skin,H,s*.34,-.24,.45,.3,.27,.32));
const jaw=new T.Group();jaw.position.set(0,-.3,.25);H.add(jaw);ell(skin,jaw,0,-.04,.42,.27,.12,.5);ell(M(0xff7f95,{roughness:.35}),jaw,0,.04,.48,.18,.06,.42);const mi=ell(M(0x5a0f1c,{roughness:.6}),H,0,-.3,.6,.25,.1,.42);
const eyes=[1,-1].map(s=>eye(H,s*.29,.19,.48,.27,skin,0x5a3213));const lash=eyes.map((e,i)=>[0,1,2].map(k=>{const q=mesh(new T.CapsuleGeometry(.018,.15,4,6),blk,e.g,(k-1)*.13+(i?-.05:.05),.28,.08);q.rotation.z=-(k-1)*.45+(i?.2:-.2);return q}));
const knot=pom(H,.92,.86,.88,360,(x,y,z)=>z>.75&&y<-.2);knot.position.set(0,.88,-.12);const ears=[1,-1].map(s=>{const g=pom(H,.42,.82,.42,190);g.position.set(s*.88,-.12,-.02);return g});
const bow=new T.Group();H.add(bow);bow.position.set(.52,1.35,.62);const bm=M(0xff3d7f,{roughness:.35,clearcoat:.5});for(const s of[1,-1]){const q=mesh(new T.ConeGeometry(.24,.42,18),bm,bow,s*.2,0,0);q.rotation.z=s*Math.PI/2}ell(bm,bow,0,0,0,.11,.11,.11);bow.rotation.z=-.3;
seed(77);const bE=ears.map((g,i)=>bunch(g,16,.42,.7,.42,i?[Math.PI-.75,Math.PI+1.9]:[-1.9,.75])),bT=bunch(tp,18,.5,.5,.5),bK=bunch(knot,30,.9,.8,.85,[Math.PI/2+.95,Math.PI*2.5-.95],[.05,.9]),bL=legs.map((g,i)=>{const q=new T.Group();q.position.set((i?-1:1)*.55,.9,.76);g.add(q);return bunch(q,8,.4,.3,.4)});
// flood on the floor
const HG=[0,1,2].map(k=>{const P=[];for(let i=0;i<=40;i++){const u=i/40-.5;P.push(V(u*5.2,.13*Math.sin(u*38+k*2),.22*Math.cos(u*(30+k*5))+(k-1)*2.2*u*u))}return tube(P,()=>.11,84,6)}),FN=170,flood=HG.map(g=>{const im=new T.InstancedMesh(g,nood,FN);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;S.add(im);return im}),FD=flood.map(()=>[...Array(FN)].map(()=>[rnd(),rnd()*6.28,rnd()*6.28,rnd(),rnd()]));
// ---------- food props
const brT=cT(512,512,x=>{x.fillStyle='#f0bf55';x.fillRect(0,0,512,512);x.lineWidth=20;x.lineCap='round';for(let j=0;j<13;j++){for(const [c,o,wd] of [['#b97f24',7,22],['#ffe08a',0,15]]){x.strokeStyle=c;x.lineWidth=wd;x.beginPath();for(let i=0;i<=64;i++){const X=i*8.2,Y=20+j*40+o+13*Math.sin(i*.8+j*1.7);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}}});
const brM=M(0xffffff,{map:brT,roughness:.6}),brick=()=>mesh(new T.BoxGeometry(1.05,.95,.34),brM);
const pkT=cT(640,760,x=>{x.fillStyle='#e2331f';x.fillRect(0,0,640,760);x.fillStyle='#ffd23f';x.fillRect(0,0,640,70);x.fillRect(0,690,640,70);x.fillStyle='#fff';x.beginPath();x.ellipse(320,520,215,120,0,0,7);x.fill();x.strokeStyle='#f0b53c';x.lineWidth=17;for(let j=0;j<5;j++){x.beginPath();for(let i=0;i<=40;i++){const X=165+i*7.8,Y=465+j*27+10*Math.sin(i*.7+j);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}x.fillStyle='#fff';x.textAlign='center';x.font='800 160px B';x.fillText('RAMEN',320,275);x.font='800 62px B';x.fillStyle='#ffd23f';x.fillText('INSTANT',320,140)});
const pk=new T.Group();S.add(pk);{const s=new T.SphereGeometry(1,40,30),a=s.attributes.position,sg=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i);a.setXYZ(i,sg(x,.35),sg(y,.3),z)}const uv=s.attributes.uv;for(let i=0;i<a.count;i++)uv.setXY(i,(a.getX(i)*(a.getZ(i)<0?-1:1)+1)/2,(a.getY(i)+1)/2);s.computeVertexNormals();const q=mesh(s,M(0xffffff,{map:pkT,roughness:.22,clearcoat:.9}),pk);q.scale.set(1.35,1.6,.5)}
const FNN=13,bricks=[...Array(FNN)].map(()=>{const g=brick();S.add(g);return g}),RB=[...Array(FNN)].map(()=>[rnd(),rnd(),rnd()]);
const chop=[1,-1].map(s=>{const g=new T.Group();S.add(g);const q=mesh(new T.CylinderGeometry(.34,.17,22,16),M(0xc0392b,{roughness:.3,clearcoat:.6}),g,0,11,0);mesh(new T.CylinderGeometry(.225,.17,3.2,16),M(0xffd9a0,{roughness:.5}),g,0,1.6,0);return g});
// ---------- the bowl
const B=new T.Group();S.add(B);const bwT=cT(1024,256,x=>{x.fillStyle='#d8321f';x.fillRect(0,0,1024,256);x.strokeStyle='#ffd9a0';x.lineWidth=11;for(let i=0;i<8;i++){const X=i*128+20;x.strokeRect(X,84,88,88);x.strokeRect(X+24,108,40,40)}});
mesh(new T.LatheGeometry([[0,0],[1.5,0],[1.6,.35],[3.0,1.3],[3.75,2.9],[3.95,3.1],[3.8,3.2],[3.55,2.9]].map(q=>new T.Vector2(...q)),64),M(0xffffff,{map:bwT,roughness:.18,clearcoat:1,side:T.DoubleSide}),B);const br=mesh(new T.CircleGeometry(3.6,48),M(0xc9782a,{roughness:.08,clearcoat:1}),B,0,2.72,0);br.rotation.x=-Math.PI/2;
for(const [x,z,r] of[[3.0,.75,.45],[-.85,2.75,-.1]]){const g=new T.Group();g.position.set(x,2.95,z);g.rotation.set(-.75,0,r);g.scale.setScalar(.85);B.add(g);ell(M(0xfffaf0,{roughness:.25,clearcoat:.5}),g,0,0,0,.72,.9,.34);ell(M(0xff9a1f,{roughness:.12,clearcoat:1}),g,0,-.05,.2,.4,.42,.2)}
for(const [x,r] of[[-2.7,.2],[-2.15,.05]]){const q=mesh(new T.BoxGeometry(1.35,2.5,.06),M(0x16301f,{roughness:.5}),B,x,3.9,-1.5);q.rotation.set(-.2,.3,r)}
{const nT=cT(256,256,x=>{x.fillStyle='#fff';x.fillRect(0,0,256,256);x.strokeStyle='#ff5f94';x.lineWidth=22;x.lineCap='round';x.beginPath();for(let i=0;i<60;i++){const a=i*.21,r=8+i*1.35;x.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r)}x.stroke()});const nm=new T.Shape();for(let i=0;i<=80;i++){const a=i/80*6.2832,r=.66+.06*Math.cos(a*12);i?nm.lineTo(Math.cos(a)*r,Math.sin(a)*r):nm.moveTo(r,0)}const g=new T.ExtrudeGeometry(nm,{depth:.16,bevelEnabled:false});const u=g.attributes.uv,a=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,a.getX(i)/1.45+.5,a.getY(i)/1.45+.5);const q=mesh(g,M(0xffffff,{map:nT,roughness:.4}),B,.6,3.0,2.75);q.rotation.set(-.8,.1,.2)}
seed(5);const pawsB=[1,-1].map(s=>{const g=new T.Group();g.position.set(s*1.95,3.5,2.35);g.rotation.y=s*.35;B.add(g);pom(g,.5,.46,.46,130);ell(skin,g,0,-.12,.55,.36,.26,.42);for(let i=-1;i<2;i++)ell(skin,g,i*.2,-.2,.88,.13,.14,.15);return g});
const inB=HG.map(g=>{const im=new T.InstancedMesh(g,nood,40);im.castShadow=im.receiveShadow=true;B.add(im);const m=new T.Matrix4(),q=new T.Quaternion();for(let i=0;i<40;i++){q.setFromEuler(new T.Euler(0,rnd()*6.28,0));m.compose(V((rnd()-.5)*1.6,2.68+rnd()*.34,(rnd()-.5)*1.6),q,V(.95,1,1));im.setMatrixAt(i,m)}return im});
const slG=[0,1,2,3,4].map(()=>{const q=mesh(new T.BufferGeometry(),nood,S);q.frustumCulled=false;return q});
const NP=90,puff=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),M(0xffffff,{roughness:1,transparent:true,opacity:.85}),NP);puff.frustumCulled=false;S.add(puff);const RP=[...Array(NP)].map(()=>[rnd(),rnd(),rnd(),rnd()]);const m4=new T.Matrix4(),q0=new T.Quaternion(),e4=new T.Euler();
const NC=70,crumb=new T.InstancedMesh(new T.BoxGeometry(.16,.09,.09),M(0xf5c65a),NC);crumb.frustumCulled=false;S.add(crumb);const RC=[...Array(NC)].map(()=>[rnd(),rnd(),rnd()]);
// ---------- timeline
const slam=.1,tOn=w(0,5)-.05,t1=L[1].s-.03,tNev=w(1,3)-.04,t2=L[2].s-.03,tSm=w(2,7)-.04,t3=L[3].s-.03,t4=L[4].s-.03,t5=L[5].s-.03,tKi=w(5,3)-.04,tCs=w(5,7)-.04,tZ=L[6].s,tUp=tZ+.42,tR=L[7].s-.06,tNo=L[7].s+.38,tSl=L[8].s-.02,tCd=L[9].s-.05;
window.TS={t1,t2,t3,t4,t5,tR,tNo,tSl,tCd,tUp,tZ};
window.draw=t=>{
 const bowl=t>=tR,pun=(q,g=.25)=>t>=q?1+g*Math.exp(-(t-q)*15):1,sl=(h,g=.14)=>t>h?g*Math.exp(-(t-h)*11)*Math.sin((t-h)*92):0,hh=.03*Math.sin(t*8);
 const kE=bowl?1:p(t,w(3,3)-.06,.45),kT=bowl?1:p(t,w(4,3)-.06,.45),kK=bowl?1:p(t,t5+.05,.7),kL=p(t,t5+.3,.6)*(bowl?0:1),fill=bowl?0:io(p(t,t5+.45,2.0)),yel=bowl?1:Math.max(.0,.35*p(t,t3,.3),kK);
 wool.color.set(0xffffff).lerp(cur.set(0xffd873),yel);skin.color.set(0xf3cfc4).lerp(cur.set(0xffd9a0),yel*.35);
 // bowl and body
 B.visible=bowl;const land=bowl?Math.exp(-(t-tR)*9)*Math.cos((t-tR)*30)*.16:0;B.scale.set(1+land*.5,1-land,1+land*.5);
 const lift=t>=tUp&&!bowl?p(t,tUp,.3)**2*17:0,flo=fill*1.9;D.position.set(0,bowl?1.35-land*2+.06*Math.sin(t*4):flo+lift,bowl?-.55:0);const sq=bowl?0:.12*bump(t,slam,.2);D.scale.set(1+sq*.4,1-sq,1+sq*.4);
 legs.forEach((g,i)=>{const s=i?-1:1;g.visible=!bowl});
 tail.rotation.z=.25*Math.sin(t*(t<t2?9:22));tail.scale.setScalar(1+.35*bump(t,w(4,3)-.1,.25));
 const swell=(1+.0*t)*(t>=t1&&t<t2?1+.75*back(p(t,tNev,.28))+.12*Math.sin(p(t,tNev,1)*18)*.4:1)*(1+.22*p(t,t2,.4)*(t>=t2?1:0));knot.scale.setScalar(swell*(1+.1*bump(t,t5,.2)));knot.position.y=.88+(swell-1)*.55;bow.position.y=1.35+(swell-1)*.75;bow.position.z=.62+(swell-1)*.5;
 ears.forEach((g,i)=>{g.scale.setScalar(1+.45*bump(t,w(3,3)-.12,.3));g.rotation.z=(i?-1:1)*(.12+.1*Math.sin(t*10)*(t>t2?1:.3))});
 // head
 let jo=.05,hx=.04*Math.sin(t*3),hy=.05*Math.sin(t*2.3),hz=.05*Math.sin(t*2.6),ey=1,open=.85,pu=1,yaw=0,pit=0,big=1,chk=1;
 if(t<tOn){const k=p(t,.16,.15);hy=.42*k;yaw=.45*k;pit=.2*k;open=t<.15?.45:.95;hx=.12*k}
 else if(t<t1){jo=.55;open=1.3;pu=.5;big=1.25;hy=0}
 else if(t<t2){pit=-.55;yaw=0;hx=-.06;jo=.12+.1*Math.abs(Math.sin(t*12));open=1.05}
 else if(t<tSm){jo=.25+.45*Math.abs(Math.sin(t*19));hx=-.14;pu=.7;big=1.12;open=1.3;chk=1.25+.25*Math.sin(t*19)}
 else if(t<t3){jo=.02;chk=1.95+.07*Math.sin(t*50);open=1.3;pu=.4;big=1.3;hz=.03*Math.sin(t*55)}
 else if(t<t4){jo=.6;open=1.3;pu=.55;big=1.2;yaw=Math.sin(t*9)*.6}
 else if(t<t5){jo=.55;open=1.3;pu=.55;big=1.2;hy=.55;yaw=.4}
 else if(t<tUp){jo=.45+.35*Math.abs(Math.sin(t*14));open=1.3;pu=.55;big=1.28;hy=.22*Math.sin(t*8);if(t>tZ-.05){jo=.1;pit=-.9;hx=-.3;hy=0}}
 else if(!bowl){jo=.8;open=1.3;pu=.4;big=1.3}
 else if(t<tSl){jo=t<tNo?.05:.35;open=t<tNo?.6:1.0;pu=1.05;hx=.02;hz=.08*Math.sin(t*8);big=1.08}
 else if(t<tCd){jo=.13+.05*Math.sin(t*40);open=.9;pu=.8;yaw=.35;pit=.35;chk=1.2+.1*Math.sin(t*30);big=1.1}
 else{jo=.4;open=[tCd+.55].some(b=>t>b&&t<b+.1)?-.5:.72;pu=1.05;hz=.1*Math.sin(t*7)}
 if([1.7+t1*0,3.0].some(b=>t>b&&t<b+.09)&&t<t2&&t>t1)open=-.5;
 H.position.set(0,4.35+.04*Math.sin(t*5),.42);H.rotation.set(hx,hy,hz);jaw.rotation.x=jo*.75;jaw.position.y=-.3-.05*jo;mi.scale.y=.08+.2*jo;mi.position.y=-.3-.1*jo;cheeks.forEach((c,i)=>c.scale.set(.3*chk,.27*chk,.32*chk));eyes.forEach((e,i)=>{e.look(yaw-(i?-1:1)*.06,pit);e.pup(pu);e.open(open);e.g.scale.setScalar(big)});
 const lgt=1+(bowl?0:fill*1.1);bE.forEach(f=>f(t,kE,(bowl?.85:.95)*lgt,bowl?2.5:9));bT(t,kT,.7*lgt);bK(t,kK,(bowl?.95:1.05)*lgt);bL.forEach(f=>f(t,0,.35));
 // flood
 flood.forEach((im,k)=>{im.visible=fill>0&&!bowl;if(!im.visible)return;FD[k].forEach((o,i)=>{const r=Math.sqrt(o[0])*9.5,mx=2.2+1.3*Math.exp(-r*r*.05),y=o[3]*mx*fill,vis=o[4]<fill*1.6?1:.001;e4.set((o[4]-.5)*.5,o[2]+.1*Math.sin(t*5+i),(o[3]-.5)*.5);im.setMatrixAt(i,m4.compose(V(Math.cos(o[1])*r,y+.08*Math.sin(t*9+i),Math.sin(o[1])*r*.8+.3),q0.setFromEuler(e4),V(vis,vis,vis)))});im.instanceMatrix.needsUpdate=true});
 // props
 const bd=p(t,-.12,.22);pk.visible=t<t1;pk.position.set(-1.75,mix(9,1.62,bd*bd)+sl(slam,.12),1.9);pk.rotation.set(-.05,.32,.09*(1-bd)+.04+.03*Math.sin(t*9)*Math.exp(-t*3));
 bricks.forEach((g,i)=>{const s0=t2+i*(tSm-t2-.2)/FNN,k=(t-s0)/.32;g.visible=k>0&&k<1&&t<tSm+.03;if(g.visible){const a=i%2?1:-1,m=io(k);g.position.set(mix(a*(2.6+RB[i][0]*1.4),0,m),mix(RB[i][1]*3+.8,4.02,m)+Math.sin(Math.PI*k),mix(4.4,1.4,m));g.rotation.set(k*6+i,k*5,k*4+i);g.scale.setScalar(mix(1.5,.5,m))}});
 for(let i=0;i<NC;i++){const r=RC[i],a=t-(t2+.25+i*(tSm-t2)/NC),s=a>0&&a<.6&&t<tSm?1:1e-4,an=r[0]*6.28;crumb.setMatrixAt(i,m4.compose(V(Math.cos(an)*a*2.6,4.05+(1.5+r[1]*2)*a-9*a*a,1.5+Math.abs(Math.sin(an))*a*2.4),q0.setFromEuler(e4.set(a*12,i,a*9)),V(s,s,s)))}crumb.instanceMatrix.needsUpdate=true;q0.identity();
 // chopsticks: grab in the kitchen, stand in the bowl later
 chop.forEach((g,i)=>{const s=i?-1:1;if(!bowl){g.visible=t>=tZ+.02;const dn=out(p(t,tZ+.02,.2)),cl2=io(p(t,tZ+.24,.12));g.position.set(s*mix(2.5,1.15,cl2),mix(16,flo+1.7,dn)+lift,.1);g.rotation.set(.0,0,-s*mix(.2,.07,cl2))}else{g.visible=true;g.position.set(2.0+s*.3,2.6,-1.5);g.rotation.set(-.25,0,-.5-s*.05)}});
 // self slurp
 const sk=p(t,tSl+.05,tCd-tSl-.2);slG.forEach((q,i)=>{q.visible=bowl&&t>=tSl&&sk<1;if(!q.visible)return;const e=V(1.0-.1*i,5.35-.12*i-land*2,.3+.12*i),m=V(.03*(i-2),5.33,.95+.0),mid=V(mix(2.1,1.05,sk)+.12*i+.08*Math.sin(t*36+i),mix(3.6,5.0,sk)+.1*Math.sin(t*41+i*2),mix(2.3,1.3,sk));tube([e,V(mix(1.7,1.1,sk),mix(4.3,5.2,sk),mix(1.4,.9,sk)+.1*i),mid,V(mix(.9,.4,sk),mix(4.4,5.25,sk),mix(2.1,1.45,sk)),m],()=>.085,34,7,q.geometry)});
 // puffs
 for(let i=0;i<NP;i++){const r=RP[i];let s=0;const v=V(0,0,0);if(t<.6&&t>slam){const a=t-slam,an=i/NP*6.28;if(i%2==0){const d=1.1+a*4.5;v.set(-1.75+Math.cos(an)*d*1.2,.15+a*.6,1.9+Math.sin(an)*d);s=(.1+.2*r[3])*(1-a/.5)}}else if(bowl){const a=t-tR,an=r[0]*6.28;if(a<.8&&i<55){const d=3.4+4*out(cl(a/.8));v.set(Math.cos(an)*d,.6+3.6*r[1]*a+.3,Math.sin(an)*d);s=(.25+.4*r[3])*(1-a/.8)}else if(i>=55){const c=(t*.45+r[1])%1;v.set((r[0]-.5)*5.5+.4*Math.sin(t*2+i),3.4+c*5.5,-1.7-r[2]*1.5);s=(.2+.35*r[3])*Math.sin(Math.PI*c)}}puff.setMatrixAt(i,m4.compose(v,q0,V(1,1,1).multiplyScalar(Math.max(s,.0001))))}puff.instanceMatrix.needsUpdate=true;
 // cameras
 let c,lk,fov=36,roll=0;const cs=(x,y,z,a,b,d,f,r=0)=>{c=[x,y,z];lk=[a,b,d];fov=f;roll=r};
 if(t<tOn){const k=p(t,0,tOn),q=sl(slam);cs(mix(-1.0,-.7,k),mix(3.4,3.5,k)+q,mix(14.2,13.2,k),-.35,2.35+q,0,37,-.03)}
 else if(t<t1){const k=p(t,tOn,.9);cs(mix(.8,.5,k)+hh,4.5,mix(6.6,5.4,k),0,4.15,0,38*pun(tOn,.45),.07)}
 else if(t<t2){const k=p(t,t1,1.3);cs(mix(-1.5,-1.1,k)+hh,mix(4.8,5.0,k),mix(10.4,9.3,k),-.05,mix(4.7,4.6,k),0,38*pun(t1,.35)*pun(tNev,.25),-.04)}
 else if(t<tSm){const k=p(t,t2,1);cs(1.3+hh,3.9,mix(9.4,8.2,k),0,3.75,0,38*pun(t2,.35),.05)}
 else if(t<t3){const k=p(t,tSm,.5);cs(-.5+hh,4.1,mix(6.2,5.3,k),0,4.0,0,38*pun(tSm,.4),-.08)}
 else if(t<t4){const k=p(t,t3,.7);cs(-.4+hh,4.4,mix(9.4,8.6,k),0,3.9,0,40*pun(t3,.3)*pun(w(3,3)-.05,.25),.05)}
 else if(t<t5){const k=p(t,t4,.7);cs(mix(6.2,5.8,k)+hh,3.0,mix(6.6,6.0,k),.75,2.9,-.4,42*pun(t4,.3)*pun(w(4,3)-.05,.25),-.07)}
 else if(t<tKi){const k=p(t,t5,.7),q=sl(t5+.1);cs(.5,mix(2.6,2.2,k)+q,mix(9.6,10.8,k),0,4.1+q,0,42*pun(t5,.35),-.06)}
 else if(t<tCs){const k=p(t,tKi,.8);cs(mix(-3.4,-2.8,k),mix(8.6,8.2,k),mix(14.6,13.2,k),0,3.6,0,42*pun(tKi,.35),.08)}
 else if(t<tZ){const k=p(t,tCs,1);cs(mix(1.0,.5,k)+hh,mix(5.4,5.9,k),mix(8.4,7.0,k),0,mix(4.9,5.3,k),0,40*pun(tCs,.35)*pun(w(5,9)-.04,.2),-.08+.02*Math.sin(t*30))}
 else if(t<tR){const k=p(t,tZ,.4),q=sl(tZ+.34,.25);cs(0,mix(5.0,5.4,k)+q,mix(12.5,13.4,k),0,5.6+q+lift*.35,0,42*pun(tZ,.2))}
 else if(t<tNo){const k=p(t,tR,.4),q=sl(tR,.5);cs(mix(.6,.3,k),6.2+q,mix(17,16,k),0,3.75+q,0,40,.02)}
 else if(t<tSl){const k=p(t,tNo,.8);cs(-.5+hh,5.9,mix(13.2,12.3,k),0,4.25,0,40*pun(tNo,.45),.03*Math.sin(t*18))}
 else if(t<tCd){const k=p(t,tSl,.9);cs(mix(1.7,1.3,k)+hh,5.6,mix(8.4,7.3,k),.25,5.0,0,38*pun(tSl,.3),.05)}
 else{const k=p(t,tCd,1.2);cs(-.3+hh,6.4,mix(15.6,15.0,k),0,2.6,0,40*pun(tCd,.25))}
 shot(cam,c,lk,fov,roll);sun.position.set(6,14,11);sun.target.position.set(0,2.4,0);rim.position.set(-7,9,-4);rim.target.position.set(0,3,0);rim.intensity=1.5;
 R.render(S,cam);window.overlay(t,window.TS)};
