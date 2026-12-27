import {T,cl,p,io,out,back,mix,bump,seed,rnd,V,world,M,mesh,sph,ell,cT,tube,eye,shot} from '../kit/lib3d.js';
const L=window.TM.lines,s=i=>L[i].s,e=i=>L[i].e,w=(i,j)=>L[i].words[j].s;
const {R,S,cam,sun,hemi,rim}=world({sh:9,sun:2.5,env:.42,hemi:.45,exp:.9});
const lerpC=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k);
// ---------- wasteland
const sky=mesh(new T.PlaneGeometry(60,44),new T.MeshBasicMaterial({toneMapped:false,map:cT(512,512,x=>{const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#1a0b3d');g.addColorStop(.38,'#5a1f86');g.addColorStop(.6,'#e0528a');g.addColorStop(.72,'#ffb066');g.addColorStop(1,'#ffb066');x.fillStyle=g;x.fillRect(0,0,512,512);let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647;x.fillStyle='#fff';for(let i=0;i<120;i++){x.globalAlpha=.3+.6*r();const z=1+r()*1.6;x.fillRect(r()*512,r()*230,z,z)}})}),S,0,9,-16);sky.castShadow=sky.receiveShadow=false;
const pla=new T.Group();S.add(pla);pla.position.set(4.6,15.2,-13);mesh(sph(2.1,40,30),M(0x5fd0c0,{roughness:.7,emissive:0x1d6b70,emissiveIntensity:.7}),pla);const rg=mesh(new T.TorusGeometry(3.0,.16,10,60),M(0xffe1a0,{emissive:0xa07030,emissiveIntensity:.6}),pla);rg.rotation.set(1.25,.35,0);
const gr=mesh(new T.PlaneGeometry(70,40),M(0x8a4a6e,{roughness:.95}),S,0,0,2);gr.rotation.x=-Math.PI/2;
seed(17);const rkM=[0x6b3560,0x7d4068,0x552a52].map(c=>M(c,{roughness:.95,flatShading:true}));for(let i=0;i<16;i++){const x=(i-7.5)*1.7,h=2+rnd()*5,q=mesh(new T.CylinderGeometry(.5+rnd()*.5,1.1+rnd()*.8,h,6),rkM[i%3],S,x,h/2-.2,-9-rnd()*3);q.rotation.y=rnd()*3}
for(const x of[-1.9,1.75]){const q=mesh(new T.CylinderGeometry(1.75,2.1,1.25,9),rkM[1],S,x,.62,-.1);q.rotation.y=x}
const FK=[...Array(22)].map((_,i)=>{const q=mesh(new T.IcosahedronGeometry(.1+rnd()*.24,0),rkM[i%3],S);q.o=[(rnd()-.5)*9,rnd(),-6+rnd()*3.6,rnd()];return q});
// purple attack
const glT=cT(256,256,x=>{const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(225,160,255,1)');g.addColorStop(.35,'rgba(165,60,255,.65)');g.addColorStop(1,'rgba(120,20,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256)});
const orb=new T.Group();S.add(orb);const oc=mesh(sph(1,40,30),M(0x7a18e8,{emissive:0x8a22ff,emissiveIntensity:1.15,roughness:.12,clearcoat:1}),orb);oc.castShadow=false;const spr=(z,o)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glT,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));q.scale.setScalar(z);return q};const gl1=spr(4.6,.8);orb.add(gl1);
const rings=[0,1,2].map(i=>{const q=mesh(new T.TorusGeometry(1.35+.18*i,.035,8,60,4.6),new T.MeshBasicMaterial({color:[0xffffff,0xe6b3ff,0xb56bff][i],toneMapped:false}),orb);q.castShadow=false;return q});
const pl=new T.PointLight(0xa040ff,0,30,1.4);S.add(pl);const mg=spr(3,0);S.add(mg);
seed(4);const ND=90,dM=new T.MeshBasicMaterial({color:0xd79bff,toneMapped:false}),dust=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),dM,ND);dust.frustumCulled=false;S.add(dust);const RD=[...Array(ND)].map(()=>[rnd(),rnd(),rnd(),rnd()]);const m4=new T.Matrix4(),q0=new T.Quaternion();
// ---------- dog
const D=new T.Group();D.position.set(-1.9,0,-.35);S.add(D);const fur=M(0xe9a23b,{roughness:.75,sheen:.6,sheenColor:new T.Color(0xffe0a0)}),cream=M(0xffe9c4,{roughness:.75}),earM=M(0xa9601c,{roughness:.8}),blk=M(0x17100e,{roughness:.12,clearcoat:1});
const DB=new T.Group();D.add(DB);ell(fur,DB,0,2.55,0,1.02,1.35,.92);ell(cream,DB,0,2.45,.32,.72,1.05,.68);for(const x of[-1,1]){ell(fur,DB,x*.62,1.65,1.0,.42,.36,.85);ell(cream,DB,x*.62,1.55,1.8,.36,.32,.3)}
const DH=new T.Group();D.add(DH);ell(fur,DH,0,0,0,1.12,1.0,.98);ell(cream,DH,0,-.28,.72,.62,.44,.62);ell(cream,DH,0,.42,.6,.24,.5,.42);ell(blk,DH,0,-.02,1.33,.24,.18,.15);
const dj=new T.Group();dj.position.set(0,-.5,.45);DH.add(dj);ell(cream,dj,0,-.06,.36,.44,.16,.44);const dt=ell(M(0xff7088,{roughness:.35}),dj,0,.06,.5,.26,.08,.42),dm=ell(M(0x4a0f18),DH,0,-.52,.72,.4,.1,.4);
const dE=[-1,1].map(q=>eye(DH,q*.42,.3,.8,.32,fur,0x4a2a10)),dBr=[-1,1].map(q=>{const b=mesh(new T.CapsuleGeometry(.075,.36,6,12),earM,DH,q*.42,.78,.9);b.rotation.z=Math.PI/2;return b}),dEar=[-1,1].map(q=>{const g=new T.Group();g.position.set(q*.92,.55,0);DH.add(g);ell(earM,g,q*.18,-.62,.05,.3,.78,.46);return g});
const col=mesh(new T.TorusGeometry(.72,.13,12,36),M(0xd7263d,{roughness:.35,clearcoat:.5}),D,0,3.62,.05);col.rotation.x=Math.PI/2;const tag=ell(M(0xffd23f,{metalness:.5,roughness:.2}),D,0,3.38,.78,.2,.2,.05);
const armG=()=>mesh(new T.BufferGeometry(),fur,D),dA=[armG(),armG()],dP=[ell(cream,D,0,0,0,.34,.3,.34),ell(cream,D,0,0,0,.34,.3,.34)];
// ---------- cat
const Ct=new T.Group();Ct.position.set(-1.62,0,-.35);S.add(Ct);const CB=new T.Group();Ct.add(CB);const cf=M(0xbdb7d0,{roughness:.75,sheen:.6,sheenColor:new T.Color(0xffffff)}),cw=M(0xffffff,{roughness:.75}),pk=M(0xff9db4,{roughness:.5});
ell(cf,CB,0,2.4,0,.95,1.25,.85);ell(cw,CB,0,2.35,.3,.62,.95,.62);for(const x of[-1,1]){ell(cf,CB,x*.55,1.6,.95,.4,.34,.75);ell(cw,CB,x*.55,1.52,1.6,.32,.28,.26)}
const CH=new T.Group();Ct.add(CH);ell(cf,CH,0,0,0,1.18,.96,.95);ell(cw,CH,-.2,-.32,.7,.3,.24,.28);ell(cw,CH,.2,-.32,.7,.3,.24,.28);ell(pk,CH,0,-.17,.98,.1,.07,.06);
for(const q of[-1,1]){const g=new T.Group();g.position.set(q*.72,.82,0);g.rotation.z=-q*.32;CH.add(g);const a=mesh(new T.ConeGeometry(.42,.85,24),cf,g);a.scale.z=.6;const b=mesh(new T.ConeGeometry(.27,.6,24),pk,g,0,-.04,.14);b.scale.z=.45;for(let i=-1;i<2;i++){const h=mesh(new T.CylinderGeometry(.012,.02,.85,6),cw,CH,q*.82,-.3+i*.1,.72);h.rotation.set(0,-q*.45,Math.PI/2+q*i*.16)}}
const cE=[-1,1].map(q=>eye(CH,q*.46,.14,.72,.32,cf,0x5fd14a)),cj=ell(M(0x3a0a18,{roughness:.6}),CH,0,-.45,.8,.13,.08,.1),ctg=ell(M(0xff7088,{roughness:.35}),CH,0,-.6,.95,.2,.08,.12);
const ctail=mesh(new T.BufferGeometry(),cf,Ct),cA=[mesh(new T.BufferGeometry(),cf,S),mesh(new T.BufferGeometry(),cf,S)],cP=[ell(cw,S,0,0,0,.29,.26,.32),ell(cw,S,0,0,0,.29,.26,.32)];
// ---------- timeline
const LA=s(7)-.02,HIT=LA+.4,GU=HIT+.2,CATL=[1,3,5,8,10];window.TS={LA,HIT,GU,cd:s(9)+.02,cx:s(10)-.02};
const el=x=>x<=0?0:1-Math.exp(-x*6)*Math.cos(x*20),cx=1.75,BY=1.1;D.rotation.y=.55;
window.draw=t=>{
 const hh=.03*Math.sin(t*8),pun=(q,g=.25)=>t>=q?1+g*Math.exp(-(t-q)*15):1,sl=(h,g=.14)=>t>h?g*Math.exp(-(t-h)*9)*Math.sin((t-h)*80):0;
 const G=1+.55*el(t-GU)*(1-io(p(t,s(8)-.1,.5))),mo=p(t,HIT-.14,.1)*(1-p(t,GU-.02,.07)),bu=bump(t,s(9)+.12,.35);
 Ct.position.set(cx,BY,-.35);CB.scale.set(G,1+.35*(G-1),G);CB.position.y=1.15*(1-(1+.35*(G-1)));
 const ci=CATL.find(i=>t>=s(i)&&t<e(i)),fin=t>=s(10)-.03;CH.position.set(0,4.35+.9*(G-1)+.03*Math.sin(t*2.2),.3);CH.rotation.set(mo?-.05:.05,mo?-.55:t>=s(5)-.05&&t<LA?-.38:fin?-.12:t>=s(8)-.1?0:-.2,(fin?.1:0)+.03*Math.sin(t*1.7));
 cE.forEach(q=>{q.look(mo||(t>=s(5)-.05&&t<LA)?-.5:fin?-.35:-.12,0);q.pup(mo?1.4:1);q.bl.scale.x*=.5;q.open(mo?1:t>=s(5)-.05&&t<LA?.85:.48)});
 const tk=ci!==undefined?.05+.12*Math.abs(Math.sin(t*17)):.018;cj.scale.set(mix(.13,.72,mo),mix(tk+.14*bu,.66,mo),mix(.1,.26,mo));cj.position.set(0,mix(-.45,-.4,mo),.8);ctg.visible=mo>.3;ctg.position.set(0,-.76,.98);ctg.scale.set(.38*mo,.13*mo,.14);ctail.visible=false;
 [0,1].forEach(i=>{const z=i?1:-1,a=V(cx+z*.62,BY+2.9,.35),h=V(cx+z*.62*G,BY+2.12,1.5),m=a.clone().lerp(h,.5).add(V(z*.22*G,-.05,.25));tube([a,m,h],()=>.21,20,10,cA[i].geometry);cP[i].position.copy(h)});
 S.updateMatrixWorld(true);const mw=CH.localToWorld(V(0,-.42,1.0));
 // dog
 const yl=[0,2,4,6].find(i=>t>=s(i)-.04&&t<e(i)+.04),yell=yl!==undefined,done=t>=GU,lv=[.25,,.4,,.6,,1][yl]||0,talk=yell&&t<e(yl),tr=done?0:.03*Math.sin(t*61);
 const rec=t>LA?.35*Math.exp(-(t-LA)*7):0;D.position.set(-1.9-rec,BY+tr*.6,-.35);DB.position.y=0;col.position.y=3.62;tag.position.y=3.38;DH.position.set(0,4.72+tr,.28-(done?.05:0));DH.rotation.set(done?.02:-.06,yell?-.42:done?.12:-.1,done?0:.05*Math.sin(t*47)*(.4+lv));
 const jo=talk?.72+.28*Math.sin(t*22):done?.85:.4;dj.rotation.x=jo*.62;dm.scale.y=.06+.26*jo;dm.position.y=-.5-.12*jo;dt.scale.z=.42;
 dE.forEach(q=>{q.look(yell?-.1:.3,done?0:.1);q.pup(done?.35:yell?.5:.8);q.open(1.3);q.g.scale.setScalar(done?1.4:1.1+.2*lv)});dBr.forEach((q,i)=>{const z=i?1:-1;q.position.y=.8+(done?.1:-.02);q.position.z=done?.8:.95;q.rotation.z=Math.PI/2+z*(done?-.3:.5)});dEar.forEach((q,i)=>{const z=i?1:-1;q.rotation.z=z*(done?.1:.65+.15*Math.sin(t*38+i))});
 const push=t>=LA&&t<s(8)?1:0,dr=io(p(t,GU+.25,.3));[0,1].forEach(i=>{const z=i?1:-1,j=done?0:.05*Math.sin(t*55+i),h=V(z*mix(1.15,.3,push),2.95+j,mix(1.75,2.5,push)).lerp(V(z*.75,1.95,1.35),dr),a=V(z*.82,3.15,.2),m=a.clone().lerp(h,.5).add(V(z*.35,-.25,.1));tube([a,m,h],u=>.25-.03*u,18,10,dA[i].geometry);dP[i].position.copy(h)});
 // orb: huge in frame one, shrinks at the loop point, then charges
 const hand=D.localToWorld(V(0,2.95,2.35)),chg=mix(.86,1.12,p(t,0,s(6)))+.28*p(t,s(6),e(6)-s(6))+.04*Math.sin(t*33);const fk=p(t,LA,.4),sw=p(t,HIT-.02,.2);orb.visible=t<GU-.01;const op=hand.clone();if(t>=LA)op.lerp(mw.clone().add(V(-.5,.1,.9)),fk*fk);if(sw>0)op.lerp(mw,sw);orb.position.copy(op);orb.scale.setScalar(chg*mix(1,.12,sw*sw)*(t>=LA?mix(1,.92,fk):1));rings.forEach((q,i)=>q.rotation.set(t*(5+i*2)+i,t*(4-i)+i*2,t*3));gl1.material.opacity=.7+.2*Math.sin(t*40);
 pl.position.copy(op).add(V(0,.4,1.6));pl.intensity=orb.visible?38*chg:done?70*Math.exp(-(t-GU)*5):0;mg.visible=done;mg.position.copy(mw).add(V(0,.1,.5));mg.material.opacity=.9*Math.exp(-(t-GU)*5)+.75*bu;mg.scale.setScalar(2+5*p(t,GU,.3)*(t<s(8)?1:0)+1.2*bu);
 FK.forEach(q=>{const [x,a,z,b]=q.o,u=(a+t*(.28+.25*b))%1;const f=Math.max(0,t-GU);const y0=.2+((a+Math.min(t,GU)*(.28+.25*b))%1)*8;q.position.set(x+(x>0?1.5:-1.5),done?Math.max(.15,y0-14*f*f):.2+u*8,z);q.rotation.set(t*2*b+a*6,t*(1+a),0)});
 for(let i=0;i<ND;i++){const r=RD[i];let v=V(0,-9,0),z=.001;if(t<LA){const u=(r[0]+t*(1.1+r[1]))%1,an=r[2]*6.28+t*2,d=(1-u)*2.6+.9;v=op.clone().add(V(Math.cos(an)*d,Math.sin(an)*d*.9,(r[3]-.5)*2.4));z=.03+.07*r[3]*u}else if(t<GU){v=op.clone().add(V(-r[0]*3*fk,(r[1]-.5)*1.6,(r[2]-.5)*1.4));z=.05+.07*r[3]}else{const a=t-GU,k=t>=s(9)+.12?t-s(9)-.12:-1;if(a<.5){const an=r[0]*6.28;v=mw.clone().add(V(Math.cos(an)*a*(3+7*r[1]),Math.sin(an)*a*(3+6*r[2]),.4+a));z=(.05+.1*r[3])*(1-a/.5)}else if(k>0&&k<.6&&i<26){v=mw.clone().add(V((r[0]-.5)*.7*k*3,.2+k*(1+1.8*r[1]),.5+k));z=(.07+.12*r[2])*(1-k/.6)}}dust.setMatrixAt(i,m4.compose(v,q0,V(z,z,z)))}dust.instanceMatrix.needsUpdate=true;
 // cameras
 let c,lk,fov=34,roll=0;const cs=(x,y,z,a,b,d,f,r=0)=>{c=[x,y,z];lk=[a,b,d];fov=f;roll=r};const sh=.05*Math.sin(t*49),sv=.05*Math.sin(t*57);
 const two=(q,g=.2,n=0)=>{const m=p(t,q,1);cs(hh,5.4,mix(18.4,17.6,m)-n,-.05,5.0,.6,35*pun(q,g))};
 const ccu=(q,n=0)=>{const m=p(t,q,1);cs(cx-.25+hh*.4,BY+4.7,9.5-n-.6*m,cx-.05,BY+4.0,0,34*pun(q,.14))};
 const dcu=(q,k)=>{const m=p(t,q,.9);cs(-.9+sh*k,mix(4.6,2.6,k)+sv*k,mix(11.4,9.2,k)-m,-1.35,mix(4.75,4.9,k),.3,mix(38,48,k)*pun(q,.25),.08*k*(yl==2?-1:1))};
 if(yl===0&&t<s(1)-.05){const m=p(t,0,1.3);cs(mix(-.5,-.2,m)+sh*.5,mix(3.0,3.8,m)+sv*.5,mix(11.8,16.8,io(m)),mix(-1.0,-.1,m),mix(4.5,5.0,m),.5,42*pun(0,.12),.05*(1-m))}
 else if(yell)dcu(s(yl)-.04,lv);
 else if(t>=LA-.05&&t<s(8)-.05){two(LA-.04,.3,t>GU?1.2:0);const q=sl(GU,.35);c[1]+=q;lk[1]+=q}
 else if(t>=s(9)-.02&&!fin)ccu(s(9)-.02,-1.2);
 else{const i=CATL.filter(i=>t>=s(i)-.06).pop();if(i===undefined)two(0);else ccu(s(i)-.05,i==5?1:fin?1.4:0)}
 shot(cam,c,lk,fov,roll);sun.color.set(0xffc9a0);sun.intensity=1.9;sun.position.set(5,12,13);sun.target.position.set(0,3,0);rim.color.set(0xb060ff);rim.position.set(-6,9,-3);rim.target.position.set(0,4,0);rim.intensity=2.2;
 R.render(S,cam);window.overlay(t,window.TS)};
