import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const TM=window.TM,L=TM.lines,w=(i,j)=>L[i].words[j].s;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,s,d)=>cl((t-s)/d),io=x=>x*x*(3-2*x),out=x=>1-(1-x)**3,back=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2,mix=(a,b,k)=>a+(b-a)*k,bump=(t,s,d)=>Math.sin(Math.PI*p(t,s,d));
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const W=window.RW||1080,H=W*16/9,R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.92;document.getElementById('gl').appendChild(R.domElement);
const S=new T.Scene(),cam=new T.PerspectiveCamera(34,9/16,.1,400),pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
const sun=new T.DirectionalLight(0xfff0d8,3.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:8,bottom:-4,near:1,far:40});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=5;S.add(sun,sun.target);
S.add(new T.HemisphereLight(0xbfe8ff,0xffb070,.5));
const M=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.55,...o}),mesh=(g,m,par,x=0,y=0,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;par&&par.add(q);return q};
const sph=(r,a=32,b=22)=>new T.SphereGeometry(r,a,b);
// tapered tube through points
function tube(pts,rad,seg,rs,geo){const c=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)));const n=(seg+1)*(rs+1),P=geo?geo.attributes.position.array:new Float32Array(n*3);const up=new T.Vector3(0,0,1),a=new T.Vector3(),tg=new T.Vector3(),nn=new T.Vector3();
 for(let i=0;i<=seg;i++){const u=i/seg;c.getPoint(u,a);c.getTangent(u,tg);nn.crossVectors(up,tg).normalize();const r=rad(u);for(let j=0;j<=rs;j++){const th=j/rs*6.28318,k=(i*(rs+1)+j)*3;P[k]=a.x+r*nn.x*Math.cos(th);P[k+1]=a.y+r*nn.y*Math.cos(th);P[k+2]=a.z+r*Math.sin(th)}}
 if(!geo){geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));const ix=[];for(let i=0;i<seg;i++)for(let j=0;j<rs;j++){const q=i*(rs+1)+j;ix.push(q,q+rs+1,q+1,q+1,q+rs+1,q+rs+2)}geo.setIndex(ix)}
 geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();return geo}
// ---------- world
const world=new T.Group();S.add(world);
const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{s:{value:0}},vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;uniform float s;void main(){float h=clamp(v.y*1.5+.12,0.,1.);vec3 d=mix(vec3(1.,.80,.62),vec3(.16,.56,.93),smoothstep(0.,.55,h));vec3 n=mix(vec3(.09,.10,.32),vec3(.01,.01,.05),h);gl_FragColor=vec4(pow(mix(d,n,s),vec3(1.)),1.);}'});
const sky=new T.Mesh(sph(180,32,24),skyM);S.add(sky);
const waterM=M(0x0798b5,{roughness:.2,clearcoat:.6,envMapIntensity:.7}),wg=new T.PlaneGeometry(120,120,110,110);wg.rotateX(-Math.PI/2);const water=mesh(wg,waterM,world,0,-.28,0);water.castShadow=false;
const isl=mesh(sph(1,64,32),M(0xf0c26c,{roughness:.95}),world,0,-1.02,0);isl.scale.set(4.6,1.03,3.7);
const foam=mesh(new T.TorusGeometry(1,.02,10,90),M(0xffffff,{roughness:.8}),world,0,-.25,0);foam.rotation.x=Math.PI/2;foam.scale.set(3.33,2.68,4);
function palm(x,z,h,ln,s=1){const g=new T.Group();g.position.set(x,-.25,z);g.scale.setScalar(s);world.add(g);const tr=mesh(tube([[0,0,0],[ln*.3,h*.35,0],[ln*.75,h*.7,0],[ln,h,0]],u=>.24-.11*u+.02*Math.sin(u*70),46,12),M(0xa9743f,{roughness:.9}),g);
 for(let i=0;i<9;i++){const a=i/9*6.28+.3,lf=new T.Shape();lf.moveTo(0,0);for(let k=0;k<=12;k++){const u=k/12;lf.lineTo(u*2.3,(k%2?.34:.2)*Math.sin(Math.PI*Math.min(1,u*.93+.07)))}for(let k=12;k>=0;k--){const u=k/12;lf.lineTo(u*2.3,-(k%2?.34:.2)*Math.sin(Math.PI*Math.min(1,u*.93+.07)))}
  const ge=new T.ShapeGeometry(lf,1),q=ge.attributes.position;for(let k=0;k<q.count;k++){const xx=q.getX(k),yy=q.getY(k);q.setXYZ(k,xx,.35*xx-.33*xx*xx-Math.abs(yy)*.5,yy)}ge.computeVertexNormals();const lm=mesh(ge,M(i%2?0x1f8a3a:0x36a644,{side:T.DoubleSide,roughness:.6}),g,ln,h,0);lm.rotation.y=a}
 for(let i=0;i<3;i++)mesh(sph(.17,16,12),M(0x6b4226),g,ln+.2*Math.cos(i*2.1),h-.18,.2*Math.sin(i*2.1))}
palm(-3.1,-2.6,5.6,1.1);palm(3.4,-3.4,4.6,-.9,.95);palm(-8,-14,6,.8,1.2);palm(9,-17,6,-1,1.3);
for(const [x,z,s] of [[-9,-15,3],[10,-18,3.4]]){const q=mesh(sph(1,32,16),M(0xf6d79a,{roughness:.95}),world,x,-1,z);q.scale.set(s,.95,s*.8)}
const cloudM=M(0xffffff,{roughness:1,emissive:0x8fb6d8,emissiveIntensity:.25});const clouds=[];for(const [x,y,z,s] of [[-9,10,-30,1.7],[8,14,-34,2.1],[-3,20,-38,2],[10,5.5,-40,1.5],[-13,27,-34,2.2],[6,34,-34,2.4]]){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);for(let i=0;i<8;i++){const b=mesh(sph(.7+rnd()*.7,18,14),cloudM,g,(i-3.5)*.72,rnd()*.7,rnd()*.8);b.castShadow=false}S.add(g);clouds.push(g)}
const stG=new T.BufferGeometry(),sp=[];for(let i=0;i<900;i++){const a=rnd()*6.28,e=rnd()*1.5;sp.push(150*Math.cos(a)*Math.cos(e),150*Math.sin(e)+rnd()*4,150*Math.sin(a)*Math.cos(e))}stG.setAttribute('position',new T.Float32BufferAttribute(sp,3));const starM=new T.PointsMaterial({color:0xffffff,size:.9,transparent:true,opacity:0}),stars=new T.Points(stG,starM);S.add(stars);
const moon=mesh(sph(5,40,28),M(0xf4ecd2,{roughness:.9,emissive:0xf4ecd2,emissiveIntensity:.25}),S,9,0,-60);moon.castShadow=false;for(const [a,b,r] of [[.3,.5,1],[-.4,.2,1.3],[.1,-.5,.8],[.6,-.1,.6],[-.2,.75,.5]]){const n=new T.Vector3(a,b,1).normalize().multiplyScalar(4.75);const q=mesh(sph(r*.9,20,14),M(0xd9cda8,{roughness:1}),moon,n.x,n.y,n.z);q.scale.z=.35;q.castShadow=false}
// ---------- flamingo
const FL=new T.Group();S.add(FL);const cG=new T.Color(0x8b8f97),cP=new T.Color(0xff4f8b),cR=new T.Color(0xff1e05);
const skin=M(0xffffff,{roughness:.7,sheen:.35,sheenRoughness:.6,sheenColor:new T.Color(0xffd5e2)}),wingM=skin.clone(),headM=skin.clone(),legM=M(0xff8fae,{roughness:.45});
const bodyG=new T.Group();FL.add(bodyG);const body=mesh(sph(1,44,32),skin,bodyG);body.scale.set(1.08,.8,.76);
const fg=sph(1,8,6);fg.scale(.17,.035,.085);const N=620,fe=new T.InstancedMesh(fg,skin,N);fe.castShadow=fe.receiveShadow=true;{const m=new T.Matrix4(),q=new T.Quaternion(),nv=new T.Vector3(),b=new T.Vector3(),bi=new T.Vector3(),mm=new T.Matrix4(),col=new T.Color();for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996,px=r*Math.cos(a),pz=r*Math.sin(a);nv.set(px/1.08,y/.8,pz/.76).normalize();b.set(-1,-.25,0).addScaledVector(nv,-nv.dot(new T.Vector3(-1,-.25,0))).normalize();bi.crossVectors(b,nv).normalize();mm.makeBasis(b,nv,bi);q.setFromRotationMatrix(mm);q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),.24));const s=.8+rnd()*.5;m.compose(new T.Vector3(px*1.09,y*.81,pz*.77),q,new T.Vector3(s,s,s));fe.setMatrixAt(i,m);col.setScalar(.86+rnd()*.26);fe.setColorAt(i,col)}}bodyG.add(fe);
const wings=[1,-1].map(z=>{const g=new T.Group();g.position.set(.35,.22,z*.62);bodyG.add(g);for(let i=0;i<3;i++)for(let k=0;k<6;k++){const f=mesh(sph(1,14,10),wingM,g,-.18-k*.2-i*.06,-.02-i*.16-k*.015,z*(.12-.02*i-.018*k));f.scale.set(.32+.02*k,.15,.05);f.rotation.z=.28+.05*k}return g});
for(let i=0;i<7;i++){const f=mesh(sph(1,12,8),skin,bodyG,-1.13,.12+.02*i,(i-3)*.13);f.scale.set(.38,.07,.12);f.rotation.set(0,(i-3)*.13,-.35-.04*Math.abs(i-3))}
const legs=[1,-1].map(z=>{const a=mesh(new T.CapsuleGeometry(.075,1,6,12),legM,FL),b=mesh(new T.CapsuleGeometry(.062,1,6,12),legM,FL),k=mesh(sph(.12,16,12),legM,FL),f=new T.Group();FL.add(f);for(let i=-1;i<2;i++){const t=mesh(new T.CapsuleGeometry(.05,.34,5,8),legM,f,.17*Math.cos(i*.5),.05,.17*Math.sin(i*.5));t.rotation.set(0,-i*.5,Math.PI/2,'YXZ')}return{a,b,k,f,z}});
function limb(m,p0,p1){const a=new T.Vector3(...p0),b=new T.Vector3(...p1),d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,.5);m.scale.y=d.length()/1.12;m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
const neckG=tube([[0,0,0],[0,1,0]],()=>.2,34,18),neck=mesh(neckG,skin,FL);neck.frustumCulled=false;
const head=new T.Group();FL.add(head);const hd=mesh(sph(.44,36,26),headM,head);hd.scale.set(1.08,.98,.92);
for(let i=0;i<5;i++){const q=mesh(new T.ConeGeometry(.055,.42,8),headM,head,-.18-.06*i,.42-.035*i,(i%2-.5)*.1);q.rotation.z=.35+.22*i}
const bC=M(0xffe3d3,{roughness:.28,clearcoat:.7}),bK=M(0x1a1418,{roughness:.22,clearcoat:1});
const ub=[[.2,-.02,0],[.55,.03,0],[.86,-.1,0],[.98,-.42,0]],up=new T.Group();head.add(up);mesh(tube(ub,u=>(.27*(1-u)**.55+.035)*(u>.6?Math.max(.45,1-(u-.6)*1.6):1),26,18),bC,up);const tip=mesh(tube([[.8,-.045,0],[.95,-.17,0],[1.0,-.33,0],[.97,-.53,0]],u=>.186*(1-u)**.5+.015,18,18),bK,up);
const jaw=new T.Group();jaw.position.set(.2,-.14,0);head.add(jaw);mesh(tube([[0,-.03,0],[.3,-.07,0],[.52,-.17,0],[.64,-.34,0]],u=>.165*(1-u)**.6+.02,18,14),bC,jaw);const tong=mesh(sph(.12,16,12),M(0xff5470,{roughness:.3}),jaw,.33,-.02,0);tong.scale.set(1.5,.35,.55);
const eyes=[1,-1].map(z=>{const g=new T.Group();g.position.set(.16,.2,z*.3);head.add(g);mesh(sph(.235,28,22),M(0xffffff,{roughness:.08,clearcoat:1}),g);const pu=new T.Group();g.add(pu);const ir=mesh(sph(.13,24,16),M(0xf5a800,{roughness:.2}),pu,0,0,.172);ir.scale.z=.6;const bl=mesh(sph(.085,20,14),M(0x0a0a0a,{roughness:.05,clearcoat:1}),pu,0,0,.226);bl.scale.z=.45;mesh(sph(.026,10,8),new T.MeshBasicMaterial({color:0xffffff}),pu,.035,.045,.262);const lid=mesh(new T.SphereGeometry(.25,28,14,0,6.284,0,Math.PI/2),headM,g);return{g,pu,ir,bl,lid,z}});
// ---------- props
function lblTex(){const c=document.createElement('canvas');c.width=512;c.height=700;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,700);g.addColorStop(0,'#ff8a00');g.addColorStop(.5,'#e3210b');g.addColorStop(1,'#8d0905');x.fillStyle=g;x.fillRect(0,0,512,700);x.fillStyle='#ffd23f';x.beginPath();x.moveTo(256,330);x.bezierCurveTo(420,440,400,640,256,650);x.bezierCurveTo(112,640,90,470,190,400);x.bezierCurveTo(200,470,240,450,256,330);x.fill();x.fillStyle='#ff6a00';x.beginPath();x.moveTo(262,460);x.bezierCurveTo(340,530,330,630,258,632);x.bezierCurveTo(190,630,185,560,225,520);x.bezierCurveTo(235,550,255,530,262,460);x.fill();x.font='800 150px B';x.textAlign='center';x.lineJoin='round';x.lineWidth=22;x.strokeStyle='#4a0502';for(const [s,y] of [['HOT',170],['CHIPS',296]]){x.strokeText(s,256,y);x.fillStyle='#fff';x.fillText(s,256,y)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const bag=new T.Group();S.add(bag);{const g=new T.PlaneGeometry(1.35,1.85,28,36),q=g.attributes.position,mk=s=>{const h=g.clone(),q=h.attributes.position;for(let i=0;i<q.count;i++){const u=q.getX(i)/.675,v=q.getY(i)/.925,e=Math.pow(Math.max(0,(1-u**4)*(1-v**6)),.55);q.setZ(i,s*(.33*e+.012*Math.sin(u*9+v*3)*(1-e)));q.setX(i,q.getX(i)*(1-.05*(1-v*v)))}h.computeVertexNormals();return h};const bm=M(0xffffff,{map:lblTex(),roughness:.26,metalness:.25,clearcoat:.8,side:T.DoubleSide});mesh(mk(1),bm,bag,0,.93,0);const bb=mesh(mk(-1),bm,bag,0,.93,0);for(const y of [.03,1.83])mesh(new T.BoxGeometry(1.3,.09,.03),M(0xb8150a,{metalness:.4,roughness:.3}),bag,0,y,0)}
const chG=tube([[-.16,0,0],[-.07,.07,0],[.06,.05,0],[.15,-.04,0]],u=>.055+.018*Math.sin(u*22),18,9),chM=M(0xf03a10,{roughness:.8}),chips=[];for(let i=0;i<34;i++){const c=mesh(chG,chM,S);c.userData={vx:(rnd()-.35)*4.2,vy:2.6+rnd()*3.6,vz:(rnd()-.35)*3.4,t:rnd()*.75,r:rnd()*9};chips.push(c)}
const shG=tube([[-.3,.12,0],[-.12,.26,0],[.14,.2,0],[.26,-.02,0],[.14,-.2,0]],u=>.125*Math.sin(Math.PI*(.18+.75*(1-u)))+.012*Math.sin(u*44),44,14),shr=[];for(let i=0;i<5;i++){const g=new T.Group();mesh(shG,M(0xff8a5c,{roughness:.35,clearcoat:.6}),g);for(const z of [1,-1]){mesh(sph(.035,10,8),bK,g,-.31,.17,z*.07);const an=mesh(tube([[-.32,.14,0],[-.5,.3,z*.06],[-.62,.22,z*.14]],()=>.009,14,6),M(0xff8a5c),g)}for(const z of [1,-1]){const f=mesh(sph(.1,10,8),M(0xff6a3c),g,.1,-.27,z*.06);f.scale.set(.6,1,.35);f.rotation.x=z*.4}S.add(g);shr.push(g)}
// flames and smoke
const NF=170,flM=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}),fl=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),flM,NF);fl.frustumCulled=false;S.add(fl);
const NS=130,smM=M(0xffffff,{roughness:1,emissive:0xffffff,emissiveIntensity:.12}),sm=new T.InstancedMesh(new T.IcosahedronGeometry(1,2),smM,NS);sm.frustumCulled=false;sm.castShadow=true;S.add(sm);
const RN=[...Array(400)].map(()=>[rnd(),rnd(),rnd(),rnd()]);const m4=new T.Matrix4(),q0=new T.Quaternion(),v3=new T.Vector3(),s3=new T.Vector3(),cc=new T.Color();
const fireL=new T.PointLight(0xff7a1a,0,14,1.6);S.add(fireL);
// ---------- timeline
const tShr=w(1,3)-.12,tPink=w(1,7)-.02,tFb=L[1].s-.03,tB2=w(2,1)-.14,H0=L[3].s,tFl=L[4].s,tGo=L[5].s-.03,tCard=L[7].s-.05,tUp=H0+.62;
window.draw=t=>{const intro=t<tFb,tBag=intro?-.15:tB2;
 const launch=t>=tGo,a=t-tGo,flyY=launch?(a<.14?-.12*a/.14:Math.min(46,32*(a-.14)**2.05+5*(a-.14))):0,dive=io(p(t,H0-.1,.14))*(1-io(p(t,H0+.5,.12))),pinkK=intro?1:back(p(t,tPink,.35)),hot=out(p(t,tUp+.08,.42)),shake=(t>tUp+.15&&!launch)?mix(.012,.07,p(t,tUp+.15,1.4)):launch?.03:0;
 const j=(f,s=1)=>shake*s*Math.sin(t*f);
 cc.copy(cG).lerp(cP,cl(pinkK));skin.color.copy(cc).lerp(cR,io(p(t,tUp+.35,.5)));wingM.color.copy(skin.color).multiplyScalar(.93);headM.color.copy(cc).lerp(cR,hot);headM.emissive.set(0xff1500);headM.emissiveIntensity=hot*.35;skin.emissive.set(0xff1500);skin.emissiveIntensity=io(p(t,tUp+.35,.5))*.22;legM.color.set(0x8d8f94).lerp(new T.Color(0xff86a8),cl(pinkK)).lerp(cR,p(t,tUp+.5,.4));
 const sq=1+.16*bump(t,tPink-.02,.3)*Math.cos((t-tPink)*18)-.22*(launch?bump(t,tGo-.02,.2):0)-.12*p(t,tGo-.35,.33)*(launch?0:1);
 FL.position.set(j(83),flyY,j(97));FL.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));FL.rotation.set(launch?.1*Math.sin(a*9):0,0,launch?.12*Math.sin(a*7):0);
 const bob=.035*Math.sin(t*5);bodyG.position.set(0,2.35+bob,0);bodyG.rotation.z=.16-.28*dive+(launch?.75*p(a,.05,.25):0)+.03*Math.sin(t*5);
 wings.forEach((g,i)=>{const z=i?-1:1,fp=launch?.9+.5*Math.sin(t*46):.7*bump(t,tPink,.45)+.1*hot*Math.sin(t*50);g.rotation.x=-z*fp});
 legs.forEach(l=>{const z=l.z*.24,tr=launch?p(a,.08,.25):0,kx=-.2-.1*tr,ky=1.1-.05*tr,fx=mix(.02,-.35,tr),fy=mix(.02,-.05,tr);limb(l.a,[-.02,1.8+bob,z],[kx,ky,z*1.05]);limb(l.b,[kx,ky,z*1.05],[fx,fy+.06,z*1.1]);l.k.position.set(kx,ky,z*1.05);l.f.position.set(fx,fy,z*1.1);l.f.rotation.z=-1.1*tr});
 // head: normal S pose, dive pose into the bag, launch stretch
 const gul=bump(t,tPink-.35,.4),look=p(t,tBag+.2,.25)*(1-p(t,H0,.1)),st=launch?p(a,.05,.2):0;
 let hx=mix(1.0,1.95,dive),hy=mix(4.75+bob*1.4,1.75+.22*Math.sin(t*42)*dive,dive);hx+=.22*gul-.05*look+.35*st;hy+=.1*gul-.18*look+.25*st+j(71,.7);
 tube([[.68,2.5+bob,0],[mix(1.32,1.5,dive),mix(2.72,2.9,dive)+bob,0],[mix(1.22,2.05,dive),mix(3.45,3.0,dive),0],[mix(.74,2.12,dive)+.35*st,mix(4.0,2.5,dive),0],[hx-.12,hy-.1*(1-dive)+.12*dive,0]],u=>mix(.33,.2,Math.min(1,u*1.6)),34,18,neckG);
 head.position.set(hx,hy,j(89));const turn=launch?-.25:mix(-.62,-.12,dive)*(1-.55*look);head.rotation.set(j(61,2.5),turn,mix(.04*Math.sin(t*4),-1.25,dive)-.3*look+.28*gul+(launch?.45:0)+.06*Math.sin(t*2.3)*(1-dive),'YXZ');
 const chew=dive*Math.abs(Math.sin(t*38))*.6,open=launch?.85+.08*Math.sin(t*60):Math.max(gul*.75,chew,.42*p(t,tFl,.12));jaw.rotation.z=-open;tong.visible=false;up.rotation.z=open*.16;
 const sc=1+.3*p(t,tUp,.12)*(launch?1.15:1),bl=[w(0,3),L[1].s+.75].some(b=>t>b&&t<b+.13)?1:0,smP=mix(1,.42,p(t,tUp,.1));
 eyes.forEach(e=>{e.g.scale.setScalar(sc+.12*look);const ay=e.z>0?.62:Math.PI-.62;e.pu.rotation.set(launch?-.2:.28*look+j(77,3),ay-(e.z*.25*look),0,'YXZ');e.ir.scale.set(smP,smP,.6);e.bl.scale.set(smP,smP,.45);const op=bl?0:cl(1.0+.5*look+p(t,tUp,.1)-.25*dive);e.lid.rotation.set(0,0,mix(0,.95,op)*1);e.lid.scale.setScalar(op>1.4?.96:1);e.lid.rotation.z=.25+1.15*Math.min(1.25,op);e.lid.visible=op<1.15});
 // shrimp stream
 shr.forEach((g,i)=>{const s=tShr+i*.11+(i>1?.3:0),k=(t-s)/.32;g.visible=k>0&&k<1;if(g.visible){const e=k*k*(3-2*k);g.position.set(mix(3.6,hx+.72,e),mix(2.2+i*.35,hy-.28,e)+1.3*Math.sin(Math.PI*k),mix(2.2,.35,e));g.rotation.set(k*5,k*7+i,k*4);g.scale.setScalar(mix(1.5,.7,e))}});
 // bag
 const bd=p(t,tBag,.24),land=bump(t,tBag+.23,.2);bag.visible=(intro||t>tBag)&&t<tGo+.12;const bk=launch?1+a*3:1;bag.position.set(2.15+(launch?a*14:0),mix(7,.02,bd*bd)+(launch?a*9:0),.12);bag.rotation.set(0,.42+(launch?a*14:0),dive*.09*Math.sin(t*44)-(t>tUp?.12:0),'YXZ');bag.scale.set(1+.13*land,1-.2*land-.1*p(t,tUp-.15,.12),1+.13*land);
 chips.forEach((c,i)=>{const u=c.userData,s=H0+.02+u.t*.6,k=t-s;c.visible=k>0&&!(a>.1&&a<9&&k>5);if(c.visible){let y=1.8+u.vy*k-7.5*k*k,g=.06;const te=(u.vy+Math.sqrt(u.vy**2+30*(1.8-g)))/15,kk=Math.min(k,te);y=Math.max(g,y);c.position.set(2.15+u.vx*kk,y,.3+u.vz*kk);c.rotation.set(kk*u.r,kk*7,kk*u.r*.7)}});
 // fire
 fireL.intensity=launch?70+20*Math.sin(t*70):0;fireL.position.set(FL.position.x,flyY+.6,.4);
 for(let i=0;i<NF;i++){const r=RN[i],life=.42+.2*r[3],ph=(t*1/life+r[0])%1,born=t-ph*life;let s=0;if(launch&&born>tGo){const bA=born-tGo,by=bA<.14?-.12*bA/.14:Math.min(46,32*(bA-.14)**2.05+5*(bA-.14)),sprd=.18+ph*.75,an=r[1]*6.28;const vy=-(3.2+3*r[2])*ph*life*1.6;let y=mix(by,flyY,.75)+1.5+vy-1.2*ph;let x=FL.position.x-.35+Math.cos(an)*sprd*r[2],z=Math.sin(an)*sprd*r[2];if(y<.12&&flyY<4){const ex=(.12-y);x+=Math.cos(an)*ex*1.5;z+=Math.sin(an)*ex*1.5;y=.12+.3*r[2]}v3.set(x,y,z);s=(.46*(1-ph)**.7)*(.5+r[3]*.8)*Math.min(1,ph*9+.35);cc.setHSL(mix(.13,.01,Math.min(1,ph*1.5)),1,mix(.62,.46,Math.min(1,ph*2.2)))}else{const k=!launch&&t>tFl?p(t,tFl,1.1):0;if(i<46&&k>0){const h2=.75*ph;const an=r[1]*6.28;v3.set(hx-.12+Math.cos(an)*.24,hy+.42+h2,Math.sin(an)*.22+head.position.z);s=.17*k*(1-ph)*(.6+r[3]);cc.setHSL(mix(.12,.01,ph),1,mix(.6,.46,ph))}}m4.compose(v3,q0,s3.setScalar(Math.max(s,.0001)));fl.setMatrixAt(i,m4);fl.setColorAt(i,cc)}fl.instanceMatrix.needsUpdate=true;fl.instanceColor.needsUpdate=true;
 for(let i=0;i<NS;i++){const r=RN[i+170];let s=0;if(launch){if(i<90){const an=i/90*6.28+r[0],k=out(cl(a/1.1)),d=mix(.5,3.6+3*r[1],k);v3.set(Math.cos(an)*d-.2,.25+1.7*r[2]*k,Math.sin(an)*d*.85);s=(.22+.5*r[3])*Math.min(1,a*9)*mix(1,1.35,k)*(a<1.6?1:0)}else{const ph=(t*1.1+r[0])%1,bA=a-ph*.9;if(bA>.2){const by=Math.min(46,32*(bA-.14)**2.05+5*(bA-.14));v3.set((r[1]-.5)*1.2*ph-.3,by-.4,(r[2]-.5)*1.2*ph);s=(.25+.8*ph)*(.5+.5*r[3])*(1-ph*.4)}}smM.color.set(0xffffff)}else if(t>tUp+.12&&i<44){const sd2=i%2?1:-1,ph=(t*2.1+r[0])%1;if(t-ph/2.1>tUp+.1){v3.set(hx-.22-ph*.35,hy+.12+ph*.45,sd2*(.42+ph*1.25)+(r[2]-.5)*.2);s=.05+.2*ph*(1-ph*.55)*(.7+r[3])}}m4.compose(v3,q0,s3.setScalar(Math.max(s,.0001)));sm.setMatrixAt(i,m4)}sm.instanceMatrix.needsUpdate=true;
 // water
 const wp=wg.attributes.position;for(let i=0;i<wp.count;i++){const x=wp.getX(i),z=wp.getZ(i);wp.setY(i,.05*Math.sin(x*1.3+t*2)+.05*Math.cos(z*1.6-t*1.7))}wp.needsUpdate=true;wg.computeVertexNormals();foam.scale.set(3.33+.05*Math.sin(t*2),2.68+.05*Math.sin(t*2),4);
 // cameras
 let c,lk,fov=34;const cs=(x,y,z,a1,b1,c1,f)=>{c=[x,y,z];lk=[a1,b1,c1];fov=f||34};
 let roll=0;const pun=(q,g=.22)=>t>=q?1+g*Math.exp(-(t-q)*15):1,cGray=w(0,3)-.05,hh=.02*Math.sin(t*9);
 const slam=(h)=>t>h?.14*Math.exp(-(t-h)*10)*Math.sin((t-h)*90):0,cO=w(0,5)-.05,cH=w(0,6)-.05,cS=w(1,3)-.05;
 if(t<cO){const q=slam(.09),k=p(t,0,cO);cs(mix(5.5,5.1,k),2.1+q,mix(9.2,8.3,k),1.3,2.6+q,0,36*pun(.09,.12));roll=.03}
 else if(t<cH){const k=p(t,cO,.5);cs(mix(2.7,2.45,k)+hh,4.8,mix(4.4,3.6,k),1.1,4.62,0,34*pun(cO,.4));roll=-.09}
 else if(t<tFb){const k=p(t,cH,.7);cs(mix(3.6,3.3,k),mix(1.5,1.35,k),mix(5.2,4.5,k),2.12,1.3,0,36*pun(cH,.3));roll=.08}
 else if(t<cS){cs(5.2,3.2+hh,9.5,.6,2.85,0,36*pun(tFb,.3))}
 else if(t<tPink-.03){const k=p(t,cS,.8);cs(mix(4.5,4.1,k)+hh,4.8,mix(6.2,5.3,k),1.3,4.35,0,33*pun(cS));roll=-.05}
 else if(t<L[2].s-.03){cs(4.9,2.5+hh,9.2,.65,2.95,0,36*pun(tPink-.03,.35));roll=.05}
 else if(t<tB2+.02){cs(2.6,4.85,4.1,1.08,4.62,0,34*pun(L[2].s-.03));roll=-.08}
 else if(t<H0-.02){const h=tB2+.24,q=slam(h),k=p(t,h,.8);cs(mix(5.4,4.6,k),1.9+q,mix(8.8,7.4,k),1.4,2.35+q,0,36*pun(tB2+.02));roll=.04}
 else if(t<tUp-.02){cs(4.5+.05*Math.sin(t*70),2.7+.05*Math.cos(t*83),6.4,1.75,1.75,0,34*pun(H0-.02));roll=-.06}
 else if(t<tFl-.02){const k=out(p(t,tUp-.02,.12)),z=p(t,tUp,.65);cs(mix(4.2,3.3,k)-.3*z,mix(4.7,4.65,k),mix(6.5,4.1,k)-.5*z,1.15,4.6,0,34)}
 else if(!launch){const k=p(t,tFl,tGo-tFl);cs(mix(2.7,2.35,k)+.04*k*Math.sin(t*95),mix(4.2,4.0,k),mix(3.9,3.0,k),1.12,4.72+.04*k*Math.cos(t*88),0,38*pun(tFl-.02,.3));roll=mix(-.1,-.2,k)}
 else{const f=Math.max(0,flyY-1.2),k=p(a,0,.5);cs(mix(5.0,4.2,k)+j(53,2),1.8+f*1.0+(1-p(a,.5,.8))*.0,mix(12.5,12,k),.4,3.3+f*1.0+.6*p(a,.4,.6),0,mix(42,36,p(a,.6,1)));if(a<.5){c[0]+=.13*Math.sin(a*90)*(1-a*2);c[1]+=.13*Math.cos(a*77)*(1-a*2)}}
 const spc=io(p(flyY,13,22));skyM.uniforms.s.value=spc;starM.opacity=spc;world.visible=flyY<26;clouds.forEach((g,i)=>{g.visible=spc<.9});
 S.environmentIntensity=mix(.42,.34,spc);cam.position.set(...c);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(...lk);cam.rotateZ(roll);sky.position.copy(cam.position);stars.position.copy(cam.position);stars.position.y-=10;moon.visible=spc>.05;moon.position.set(cam.position.x-19+4*p(t,tCard-1,4),cam.position.y+13,cam.position.z-58);
 sun.position.set(6+0,flyY+11,7);sun.target.position.set(.8,flyY+1.5,0);
 R.render(S,cam);window.overlay(t,{tGo,tFl,tCard,tPink,launch,a})};
