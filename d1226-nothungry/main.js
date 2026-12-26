import {T,cl,p,io,out,back,mix,bump,seed,rnd,V,world,M,mesh,sph,ell,cT,tube,eye,shot} from '../kit/lib3d.js';
const L=window.TM.lines,s=i=>L[i].s,e=i=>L[i].e,w=(i,j)=>L[i].words[j].s;
const {R,S,cam,sun,hemi,rim}=world({sh:9,sun:2.5,env:.42,hemi:.45,exp:.9});
const lerpC=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k);
// ---------- diner
mesh(new T.PlaneGeometry(40,26),M(0xff7fa6,{roughness:.8}),S,0,10,-3.2);
for(let i=-9;i<=9;i++){const q=mesh(new T.CylinderGeometry(.09,.09,5.2,10),M(0xffffff,{roughness:.2,metalness:.5}),S,i*1.1,2.6,-3.1);q.castShadow=false}
mesh(new T.BoxGeometry(40,.28,.3),M(0xffffff,{roughness:.15,metalness:.6}),S,0,5.35,-3.05);mesh(new T.BoxGeometry(40,.16,.3),M(0x1fb8a6,{roughness:.3}),S,0,5.75,-3.05);
const fl=mesh(new T.PlaneGeometry(40,30),M(0xffffff,{map:(()=>{const t=cT(256,256,x=>{x.fillStyle='#fff6e8';x.fillRect(0,0,256,256);x.fillStyle='#2b2140';x.fillRect(0,0,128,128);x.fillRect(128,128,128,128)});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(11,8);return t})(),roughness:.2,clearcoat:.6}),S,0,0,8);fl.rotation.x=-Math.PI/2;
const neon=(txt,c,x,y,w,h,fs)=>{const q=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({transparent:true,toneMapped:false,map:cT(640,Math.round(640*h/w),g=>{g.font='800 '+fs+'px B';g.textAlign='center';g.textBaseline='middle';const X=320,Y=320*h/w;g.shadowColor=c;g.shadowBlur=46;g.lineWidth=15;g.strokeStyle=c;for(let i=0;i<3;i++)g.strokeText(txt,X,Y);g.shadowBlur=0;g.lineWidth=6;g.strokeStyle='#fff';g.strokeText(txt,X,Y)})}),S,x,y,-2.95);q.castShadow=q.receiveShadow=false;return q};
const pn=mesh(new T.BoxGeometry(5.0,2.1,.2),M(0x2b2140,{roughness:.4}),S,0,8.55,-3.1);const nS=neon('DINER','#25e6d0',0,8.6,4.8,1.9,170);
for(const x of[-2.5,2.5]){const l=mesh(new T.ConeGeometry(.75,.7,32,1,true),M(0xffd23f,{side:T.DoubleSide,roughness:.3}),S,x,10.6,.2);mesh(sph(.24),new T.MeshBasicMaterial({color:0xfff2c0}),S,x,10.35,.2);mesh(new T.CylinderGeometry(.03,.03,5,6),M(0x2b2140),S,x,13.3,.2)}
// couch
const cM=M(0x1fb8a6,{roughness:.8,sheen:.6,sheenColor:new T.Color(0xc0fff4)});const rbox=(a,b,c,r=.3)=>{const sh=new T.Shape(),x=a/2-r,y=b/2-r;sh.absarc(x,y,r,0,Math.PI/2);sh.absarc(-x,y,r,Math.PI/2,Math.PI);sh.absarc(-x,-y,r,Math.PI,Math.PI*1.5);sh.absarc(x,-y,r,Math.PI*1.5,Math.PI*2);const g=new T.ExtrudeGeometry(sh,{depth:c-.3,bevelEnabled:true,bevelSize:.15,bevelThickness:.15,bevelSegments:4,curveSegments:8});g.translate(0,0,-(c-.3)/2);return g};
mesh(rbox(6.6,1.2,2.8),cM,S,0,.95,-.6);mesh(rbox(3.2,3.6,.9,.5),cM,S,-1.65,3.2,-2);mesh(rbox(3.2,3.6,.9,.5),cM,S,1.65,3.2,-2);for(const x of[-3.75,3.75])mesh(rbox(1.1,2.7,3,.5),cM,S,x,1.5,-.6);
// table
const tb=new T.Group();S.add(tb);const tM=M(0xfff3dc,{roughness:.35,clearcoat:.6});mesh(rbox(5.4,.34,2.1,.15),tM,tb,0,1.75,3);for(const x of[-2.3,2.3])for(const z of[2.3,3.7])mesh(new T.CylinderGeometry(.13,.1,1.6,14),tM,tb,x,.8,z);const TT=1.93;
mesh(rbox(5.55,.2,2.25,.09),M(0xe0445c,{roughness:.2,clearcoat:1}),tb,0,1.72,3);
// ---------- dog
const D=new T.Group();D.position.set(1.62,0,-.35);S.add(D);const fur=M(0xe9a23b,{roughness:.75,sheen:.6,sheenColor:new T.Color(0xffe0a0)}),cream=M(0xffe9c4,{roughness:.75}),earM=M(0xa9601c,{roughness:.8}),blk=M(0x17100e,{roughness:.12,clearcoat:1});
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
// ---------- food
const BG=new T.Group(),PL=new T.Group(),CR=new T.Group(),SH=new T.Group();for(const g of[BG,PL,CR,SH])S.add(g);mesh(new T.CylinderGeometry(1.05,.8,.1,40),M(0x3f7be0,{roughness:.15,clearcoat:1}),PL,0,.05,0);
{const g=BG,bn=M(0xd98a34,{roughness:.4,clearcoat:.35}),ly=(m,y,r,h)=>mesh(new T.CylinderGeometry(r,r,h,36),m,g,0,y,0);ly(bn,.25,.78,.26);const lt=mesh(new T.TorusGeometry(.72,.14,8,40),M(0x63bf3f,{roughness:.5}),g,0,.45,0);lt.rotation.x=Math.PI/2;lt.scale.z=.6;ly(M(0x5a2c14,{roughness:.8}),.62,.8,.26);const ch=mesh(new T.BoxGeometry(1.3,.05,1.3),M(0xffb81f,{roughness:.3}),g,0,.78,0);ch.rotation.y=.6;ly(M(0xe0382a,{roughness:.3}),.86,.7,.1);const tp=mesh(new T.SphereGeometry(.84,36,18,0,6.284,0,Math.PI/2),bn,g,0,.92,0);tp.scale.y=.75;for(let i=0;i<26;i++){const a=i*2.4,r=Math.sqrt(i/26)*.62,q=ell(M(0xfff3d0),g,Math.cos(a)*r,.92+.63*Math.sqrt(Math.max(0,1-(r/.84)**2))+.01,Math.sin(a)*r,.05,.025,.035);q.rotation.y=a}}
{const m=M(0xe0202e,{roughness:.4,side:T.DoubleSide});const c=mesh(new T.CylinderGeometry(.86,.62,1.1,4,1,true),m,CR,0,.55,0);c.rotation.y=Math.PI/4;const b=mesh(new T.BoxGeometry(.86,.06,.86),m,CR,0,.04,0);const st=mesh(new T.PlaneGeometry(.75,.5),new T.MeshBasicMaterial({transparent:true,map:cT(200,130,x=>{x.fillStyle='#fff';for(const X of[20,85,150])x.fillRect(X,0,30,130)})}),CR,0,.55,.56);st.rotation.x=.14;st.castShadow=false}
mesh(new T.CylinderGeometry(.2,.26,.6,20),M(0xffffff,{roughness:.1,clearcoat:1}),SH,0,.3,0);mesh(sph(.2),M(0xc9ced8,{metalness:.8,roughness:.2}),SH,0,.62,0);
seed(9);const NF=46,frM=[0xffc93c,0xf7b52a,0xffd65e].map(c=>M(c,{roughness:.5})),FR=[...Array(NF)].map((_,i)=>{const h=.95+rnd()*.7,q=mesh(new T.BoxGeometry(.15,h,.15),frM[i%3],S);q.o=[(rnd()-.5)*1.0,.75+rnd()*.45,(rnd()-.5)*.8,rnd(),rnd()];return q});
seed(4);const ND=90,dust=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),M(0xffffff,{roughness:1}),ND);dust.frustumCulled=false;S.add(dust);const RD=[...Array(ND)].map(()=>[rnd(),rnd(),rnd(),rnd()]);const m4=new T.Matrix4(),q0=new T.Quaternion();
const bmp=new T.Group();S.add(bmp);ell(cf,bmp,0,-.1,0,.5,.42,.3);for(const [x,y] of[[-.5,.32],[-.18,.56],[.18,.56],[.5,.32]])ell(cf,bmp,x,y,0,.17,.22,.24);
// ---------- timeline
const E0=s(6)-.02,E1=s(10)-.04,E2=s(13)-.02,E3=s(16)-.02,E4=s(18)-.05,EA=[E0,E1,E2,E3,E4],DU=[.5,.26,.26,.36,.34],GV=[1,1.2,1.42,1.62,2.05,2.75],land=.16;
window.TS={cd:E4+.52,cx:s(19)-.02,E4,EA,DU};
const el=x=>x<=0?0:1-Math.exp(-x*7)*Math.cos(x*21);
const CATL=[1,3,4,8,11,14,20];
window.draw=t=>{
 let G=1;EA.forEach((q,i)=>{G+=(GV[i+1]-GV[i])*el(t-q-DU[i]*.75)});const ga=cl((G-1)/1.75),hs=1+.2*(G-1),sy=1+.5*(G-1);
 const hh=.03*Math.sin(t*8),pun=(q,g=.25)=>t>=q?1+g*Math.exp(-(t-q)*15):1,sl=(h,g=.14)=>t>h?g*Math.exp(-(t-h)*12)*Math.sin((t-h)*92):0;
 const ei=EA.findIndex((q,i)=>t>=q-.1&&t<q+DU[i]+.02),mo=ei>=0?Math.min(p(t,EA[ei]-.1,.1),1-p(t,EA[ei]+DU[ei]-.05,.07)):0;const gone=t>=E4+DU[4];
 // cat
 const cx=mix(mix(-1.62,-1.95,p(G,1,1)),.0,io(p(t,E4+.1,.4))),ci=CATL.find(i=>t>=s(i)&&t<e(i)),fin=t>=s(20)-.03,jig=ei>=0?0:.02*Math.sin(t*9)*(G-1),vo=t>=s(19)&&t<e(19);
 Ct.position.x=cx;CB.scale.set(G*(1+jig),sy*(1-jig),G*.96);CB.position.y=1.15*(1-sy);
 const top=1.15+2.5*sy;CH.scale.setScalar(hs);CH.position.set(0,top+.72*hs+.03*Math.sin(t*2.2),.3+.35*(G-1));
 const talkC=ci!==undefined,lk0=ei>=0;CH.rotation.set(lk0&&ei<4?.22:t>=s(6)?-.02:.08,(ei==4||(t>s(17)&&t<E4))?.7:lk0?.2:(t<s(1)-.05||(t>=s(2)-.05&&t<s(3)-.05))?.1:fin?0:.22,lk0?.03*Math.sin(t*60):.03*Math.sin(t*1.7));if(fin)CH.rotation.z=-.1*io(p(t,s(20),.12));
 cE.forEach(q=>{q.look(fin?.02:lk0?.3:.3,fin?.05:lk0?.4:.08);q.pup(lk0?1.5:1);q.bl.scale.x*=.5;q.open(lk0?1.25:t>=s(4)&&t<E0?.95:fin?.7:.5)});
 const tk=talkC?.05+.12*Math.abs(Math.sin(t*17)):.018;cj.scale.set(mix(.13,.62,mo),mix(tk,.56,mo),mix(.1,.24,mo));cj.position.set(0,mix(-.45,-.42,mo),.8);ctg.visible=mo>.3;ctg.position.set(0,-.72,.98);ctg.scale.set(.34*mo,.12*mo,.14);ctail.visible=false;
 S.updateMatrixWorld(true);const mw=CH.localToWorld(V(0,-.42,1.05));
 const sh=(z)=>V(cx+z*.62*G,1.15+1.75*sy,.35*G);[0,1].forEach(i=>{const z=i?1:-1,a=sh(z);const h=t<E3?V(cx+z*(.62+.5*(G-1)),2.12+.25*(G-1),1.5+.7*(G-1)):V(cx+z*.95*G,1.15+1.2*sy,.95*G+.25);const m=a.clone().lerp(h,.5).add(V(z*.22*G,-.05,.25*G));tube([a,m,h],()=>.21*(1+.25*(G-1)),20,10,cA[i].geometry);cP[i].position.copy(h);cP[i].scale.set(.29,.26,.32).multiplyScalar(1+.3*(G-1))});
 // muffled dog inside the belly
 {const a=vo||(t>E4+.62&&t<s(19)),b=Math.floor(t*4.2),k=Math.abs(Math.sin(t*4.2*Math.PI));bmp.visible=a;bmp.position.set(cx+[-.75,.8,-.1,.9,-.85][b%5],[3.5,3.9,3.0,3.2,4.1][b%5],1.75+.62*k);bmp.rotation.set(-.12,[-.25,.25,0,.3,-.3][b%5],[.2,-.25,0,-.15,.3][b%5]);bmp.scale.setScalar(1.15)}
 // food helper
 const fly=(g,q,d,P,z0=1,sp=6)=>{const u=p(t,q,d),k=u*u*(1.6-.6*u);g.visible=u<1;const m=P.clone().lerp(mw,.45).add(V(0,1.0,1.0)),a=P.clone().lerp(m,k),b=m.lerp(mw,k);g.position.copy(a.lerp(b,k));g.scale.setScalar(z0*mix(1,.18,k));g.rotation.set(0,0,k*sp)};
 const drop=1-out(p(t,-.12,land+.1)),cy=TT+drop*2.4,cq=t>.1?Math.exp(-(t-.1)*12)*Math.cos((t-.1)*36)*.2:0,rat=sl(E1,.05)+sl(E2,.05);
 fly(CR,E2+.05,.22,V(-.2,cy,3.05),1.25);if(t<E2)CR.scale.set(1.25*(1+cq*.5),1.25*(1-cq),1.25*(1+cq*.5));fly(BG,E1,DU[1],V(1.4,TT+.1,3.05),1.05);fly(PL,E2,DU[2]-.04,V(1.4,TT,3.05),1,9);fly(SH,E2+.1,.2,V(-2.1,TT,3.3),1);
 fly(tb,E3,DU[3],V(0,0,0),1,2.4);if(t<E3){tb.position.set(0,rat,0);tb.rotation.set(0,0,0);tb.scale.setScalar(1)}else tb.scale.multiplyScalar(1);
 FR.forEach((q,i)=>{const [x,y,z,a,b]=q.o,d=E0+.36*(i/NF),P=V(-.2+x*1.1*(1+cq),cy+(y+.55)*1.25*(1-cq*.6)+(t<.5?.3*Math.max(0,Math.sin((t-.08)*9))*b*(t>.08?1:0):0),3.05+z);const u=p(t,d,.17);if(u<=0){q.visible=true;q.position.copy(P);q.scale.setScalar(1.15);q.rotation.set(z*.5,a*6,-x*.55);return}q.visible=u<1;q.position.copy(P.clone().lerp(mw,u*u)).add(V(0,.7*Math.sin(Math.PI*u),.5*Math.sin(Math.PI*u)));q.scale.setScalar(1.15*mix(1,.5,u));q.rotation.set(u*7+a*5,a*6,u*9)});
 // dog
 D.visible=!gone;const ask=t<s(1),yl=[7,9,12,15,17].find(i=>t>=s(i)-.04&&t<e(i)+.03),yell=yl!==undefined,sure=t>=s(2)-.04&&t<s(3),one=t>=s(5)-.04&&t<E0,talk=[0,2,5,7,9,12,15,17].some(i=>t>=s(i)&&t<e(i)),stun=!yell&&t>=E0,lv=yl?[7,9,12,15,17].indexOf(yl)/4:0;
 const hop=ask?.18*Math.abs(Math.sin(t*11)):yell?.08*Math.abs(Math.sin(t*22))*(1+lv):0;DB.position.y=hop*.6;DB.scale.set(1,1,1);col.position.y=3.62+hop*.8;tag.position.y=col.position.y-.24;
 DH.position.set(0,4.72+hop,.28+(yell?.22:0));DH.rotation.set(ask?-.05:one?.14:0,ask?-.3:sure||one?-.28:yell?-.3+.05*Math.sin(t*60):-.55,ask?.1*Math.sin(t*9):sure?.2:yell?.05*Math.sin(t*52)*(1+lv):.03*Math.sin(t*3));
 const jo=talk?(yell?.8+.2*Math.sin(t*22):.35+.55*Math.abs(Math.sin(t*19))):stun?.5:.35;dj.rotation.x=jo*.62;dm.scale.y=.06+.26*jo;dm.position.y=-.5-.12*jo;dt.scale.z=.42;
 dE.forEach(q=>{q.look(ask?-.1:yell?-.2:-.45,ask?.05:stun?.15:0);q.pup(yell||stun?.45:1.2);q.open(1.3);q.g.scale.setScalar(yell?1.25+.2*lv:stun?1.25:1.1)});dBr.forEach((q,i)=>{const z=i?1:-1;q.position.y=.8+(yell||stun?.07:ask?.04:0);q.position.z=.8;q.rotation.z=Math.PI/2+z*(yell?-.35:stun?-.3:.1)});dEar.forEach((q,i)=>{const z=i?1:-1;q.rotation.z=z*(.1+hop*1.6+(yell?.7+.12*Math.sin(t*50):0))});
 [0,1].forEach(i=>{const z=i?1:-1;let h=V(z*.75,1.95,1.35);if(ask)h=V(z*1.25,3.5+.35*Math.sin(t*12+i),1.3);else if(one&&i==0)h=V(-1.35,4.3,1.3);else if(yell)h=i==0?V(-1.45,3.4+.12*Math.sin(t*30),1.7):V(1.35,mix(4.2,5.0,lv)+.16*Math.sin(t*40),1.0);else if(stun)h=V(z*.95,4.35,1.15);const a=V(z*.82,3.15+hop*.6,.2),m=a.clone().lerp(h,.5).add(V(z*.32,-.25,.1));tube([a,m,h],u=>.25-.03*u,18,10,dA[i].geometry);dP[i].position.copy(h)});
 D.position.set(1.62+.12*Math.max(0,G-1.6),0,-.35);D.scale.setScalar(1);D.rotation.set(0,0,0);if(t>=E4){const u=p(t,E4,DU[4]),k=u*u,z=mix(1,.12,k);D.scale.set(z*(1-.35*Math.sin(Math.PI*u)),z*(1+.5*Math.sin(Math.PI*u)),z);D.rotation.z=k*1.4;D.position.set(1.7,0,-.35).lerp(mw.clone().add(V(3.0*z,-1.2*z,0)),k);D.position.y+=1.2*Math.sin(Math.PI*u)}
 // collar pops back out and lands on the cat
 if(gone){D.visible=true;D.children.forEach(q=>q.visible=false);col.visible=tag.visible=true;D.scale.setScalar(1);D.rotation.set(0,0,0);const a=t-E4-DU[4]-.12,u=p(a,0,.34);const hy=CH.position.y+.82*hs,x=mix(mw.x,cx+.35,u),y=mix(mw.y,hy,u)+2.0*Math.sin(Math.PI*u),z=mix(mw.z+.4,.55,u);D.position.set(0,0,0);col.position.set(x,y,z);col.rotation.set(Math.PI/2+(1-u)*7+.15,-.22*u,0);tag.position.set(x+.1,y-.1,z+.82);col.visible=a>0;tag.visible=u>=1}else{D.children.forEach(q=>q.visible=true);col.rotation.set(Math.PI/2,0,0);col.position.x=0;col.position.z=.05;tag.position.x=0;tag.position.z=.78}
 nS.material.opacity=t>E3&&t<E3+.5?(Math.sin(t*70)>0?1:.25):1;
 for(let i=0;i<ND;i++){const r=RD[i];let v=V(0,-9,0),z=.001;EA.forEach((q0_,k)=>{const a=t-q0_-DU[k]+.02;if(a>0&&a<.4&&i<34){const an=i/34*6.28;v=mw.clone().add(V(Math.cos(an+r[0])*(.5+a*(2+6*r[1])),Math.sin(an+r[0])*(.4+a*(2+5*r[3])),.1+a));z=(.05+.09*r[2])*(1-a/.4)*(1+k*.25)}});dust.setMatrixAt(i,m4.compose(v,q0,V(z,z,z)))}dust.instanceMatrix.needsUpdate=true;
 // cameras
 let c,lk,fov=34,roll=0;const cs=(x,y,z,a,b,d,f,r=0)=>{c=[x,y,z];lk=[a,b,d];fov=f;roll=r};
 const two=(q,g=.22,far=0)=>{const m=p(t,q,1);cs(.3+hh,5.4+far*.12,mix(17.2,16.3,m)+far,.05,3.6+far*.12,.8,35*pun(q,g))};
 const hy=CH.position.y,ccu=(q,n=0)=>{const m=p(t,q,1),d=(9.4-n)*(1+.33*(G-1));cs(cx+(t<E2?-.95:.35)+hh*.4,hy+(t<E2?.75:.35),d-.6*m,cx+.05,hy-.3,0,34*pun(q,.14))};
 const dcu=(q,k)=>{const m=p(t,q,.8);cs(mix(.7,1.0,k)+.05*Math.sin(t*47)*k,mix(5.0,4.1,k)+.05*Math.sin(t*53)*k,mix(10.6,7.6,k)-m,1.6,4.6,0,mix(36,45,k)*pun(q,.3),(yl%2?1:-1)*.07*k)};
 if(ask){const m=p(t,0,.9);cs(mix(.2,.1,m),mix(4.7,5.0,m),mix(12.6,14.6,m),.25,3.95,.6,38*pun(0,.12),.03*(1-m))}
 else if(ei>=0||(t>=E4&&!fin)){const k=ei>=0?ei:4,q=EA[k]-.06;if(k==4){const m=io(p(t,E4+.15,.4)),z=p(t,s(19)-.05,.12);cs(mix(.4,.3,m),mix(6.4,6.8,m),mix(20.2,mix(22.6,18.6,z),m)-.5*p(t,s(19),1),mix(0,.0,m),mix(4.2,mix(4.6,5.2,z),m)+sl(E4+DU[4],.3),0,35*pun(q,.15))}else{two(q,.18,k*1.05);lk[1]+=sl(EA[k]+DU[k]-.04,.2)}}
 else if(yell)dcu(s(yl)-.04,.3+.7*lv);
 else if(sure)dcu(s(2)-.04,.1);else if(one)dcu(s(5)-.04,.45);
 else{const i=CATL.filter(i=>t>=s(i)-.06).pop();ccu(s(i)-.05,fin?1.6:i==4?.8:0)}
 shot(cam,c,lk,fov,roll);sun.position.set(-5,13,14);sun.target.position.set(0,3,0);rim.position.set(6,10,-2);rim.target.position.set(0,3,0);rim.intensity=1.1;
 R.render(S,cam);window.overlay(t,window.TS)};
