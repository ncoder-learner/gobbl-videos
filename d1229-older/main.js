import {T,cl,p,io,out,back,mix,bump,seed,rnd,V,world,M,mesh,sph,ell,cT,tube,shot} from '../kit/lib3d.js';
import {cheeseStick,burger,popcorn,pyramid,chocolate,coffee,RB} from '../kit/pantry.js';
const L=window.TM.lines,s=i=>L[i].s,e=i=>L[i].e,w=(i,j)=>L[i].words[j].s,DUR=window.TM.dur;
const {R,S,cam,sun,hemi,rim}=world({sh:9,sun:1,env:.2,hemi:.1,exp:1.12});
S.background=new T.Color(0x070a0e);S.fog=new T.Fog(0x070a0e,16,34);S.environmentIntensity=.2;hemi.color.set(0x3a5a80);hemi.groundColor.set(0x20120a);
// ---------- museum cabinet, three pairs of shelves going down
const GAP=4.35,PR=11,SY=[0,1,2].flatMap(k=>[-k*PR,-k*PR-GAP]);
const wood=cT(512,512,x=>{x.fillStyle='#3a2416';x.fillRect(0,0,512,512);seed(4);for(let i=0;i<900;i++){x.strokeStyle=`rgba(${20+rnd()*60|0},${12+rnd()*28|0},8,${.1+rnd()*.25})`;x.lineWidth=.6+rnd()*2;const y=rnd()*512;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(170,y+rnd()*12-6,340,y+rnd()*12-6,512,y);x.stroke()}});wood.wrapS=wood.wrapT=T.RepeatWrapping;
const wm=M(0xffffff,{map:wood,roughness:.35,clearcoat:.5,clearcoatRoughness:.3}),br=M(0xb98d4a,{metalness:.9,roughness:.28});
const velvet=cT(256,256,x=>{x.fillStyle='#12302e';x.fillRect(0,0,256,256);seed(6);for(let i=0;i<5000;i++){x.fillStyle=`rgba(${rnd()<.5?0:70},${rnd()*120|0},${rnd()*110|0},.07)`;x.fillRect(rnd()*256,rnd()*256,2,3)}});velvet.wrapS=velvet.wrapT=T.RepeatWrapping;velvet.repeat.set(3,18);
mesh(new T.PlaneGeometry(12,46),M(0xffffff,{map:velvet,roughness:1,sheen:.6,sheenColor:new T.Color(0x2f7a70)}),S,0,-12,-2.6);
for(const q of[-1,1]){const c=mesh(new RB(.45,46,.6,3,.08),wm,S,q*3.05,-12,1.5);mesh(new T.CylinderGeometry(.05,.05,46,12),br,S,q*2.78,-12,1.82)}
SY.forEach(y=>{mesh(new RB(6.4,.42,4.4,3,.06),wm,S,0,y-.21,-.3);mesh(new RB(6.3,.05,.06,2,.02),br,S,0,y-.06,1.92)});
const F=[cheeseStick(),burger(),popcorn(),pyramid(),chocolate(),coffee()],SC=[1.12,1.5,1.62,1.62,1.95,1.68];
F.forEach((g,i)=>{S.add(g);g.scale.setScalar(SC[i]);g.position.y=SY[i]});
// two whole ones under the snapped one
const PILE=[cheeseStick(),cheeseStick()];PILE.forEach((g,i)=>{F[0].parent.add(g);g.userData.pull(-.62,0);g.scale.setScalar(1.12);g.position.set(i?.35:-.35,SY[0]+.02,i?-.75:.1);g.rotation.y=i?.16:-.1});
mesh(new T.CylinderGeometry(2.0,1.85,.09,70),M(0x2b2f36,{roughness:.35,clearcoat:.5}),S,0,SY[0]+.045,0);
// brass plates
const plate=(a)=>{const g=new T.Group();S.add(g);mesh(new RB(2.7,.62,.07,3,.03),br,g);const q=mesh(new T.PlaneGeometry(2.6,.54),new T.MeshBasicMaterial({map:cT(780,162,x=>{x.fillStyle='#16110a';x.fillRect(0,0,780,162);x.fillStyle='#f3d9a0';x.font='700 84px B';x.textAlign='center';x.textBaseline='middle';x.fillText(a,390,86)}),toneMapped:false,fog:false}),g,0,0,.04);q.castShadow=false;return g};
const PT=['recipe from 1393','1800s','6,700 years old','4,600 years old','?','?'].map(plate);PT.forEach((g,i)=>g.position.set(0,SY[i]-.12,3.0));
// lights: one lamp per shelf in view
const lamp=()=>{const l=new T.SpotLight(0xffd2a0,0,14,.62,.55,1.3);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0006;l.shadow.normalBias=.04;l.shadow.radius=5;S.add(l,l.target);return l},LA=lamp(),LB=lamp();const PL=(c)=>{const l=new T.PointLight(c,0,9,1.5);S.add(l);return l},FA=PL(0xffb678),FB=PL(0xffb678);
const dust=(()=>{const n=130,P=new Float32Array(n*3);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));const q=new T.Points(g,new T.PointsMaterial({color:0xffe0b0,size:.03,transparent:true,opacity:.5,depthWrite:false}));S.add(q);seed(2);q.o=[...Array(n)].map(()=>[rnd(),rnd(),rnd(),rnd()]);q.frustumCulled=false;return q})();
const A1=s(1)+.12,A2=s(3)-.02,Q=[s(0),s(2)-.6,s(4)-.32],EN=s(5)-.05;
window.draw=t=>{
 const k=t>=Q[2]?2:t>=Q[1]?1:0,mv=io(p(t,Q[1],.42))+io(p(t,Q[2],.42)),cy=-mv*PR;
 const ans=[A1,A2,99][k],a=t>=ans?1:0,u=t-ans;
 const top=SY[k*2],bot=SY[k*2+1];
 // lamps
 let ia=1,ib=1;if(a){ib=u<.05?.2:u<.09?.7:.03;ia=1.25}
 if(k==2){const f=Math.floor((t-Q[2]-.42)/.25)%2;if(t>s(4)+.75){ia=f?1.2:.3;ib=f?.3:1.2}if(t>EN){ia=ib=.62+.1*Math.sin(t*30)}}
 for(const[l,f,y,i]of[[LA,FA,top,ia],[LB,FB,bot,ib]]){l.position.set(-1.6,y+3.7,3.6);l.target.position.set(0,y+.6,0);l.intensity=74*i;f.position.set(2.3,y+2.2,3.0);f.intensity=9*i;f.color.set(0x6fa8ff)}
 PILE.forEach(g=>g.visible=cy>-PR);F[0].position.y=SY[0]+.86;F[0].rotation.z=.07*Math.sin(t*2);F.forEach((g,i)=>{const h=i>>1;g.visible=PT[i].visible=Math.abs(-h*PR-cy)<PR*.98;const win=i==h*2;g.rotation.y=[-.12,.3,.4,.62,-.12,-.35][i]+(i==0?.1*Math.sin(t*2.2):i==3?.25*t:i==4?.2*Math.sin(t*1.8):i==5?.18*Math.sin(t*1.7):.55*t);let z=0,sc=1;if(h==k&&a){const b=back(p(u,0,.3));if(win){z=.7*b;sc=1+.1*b}else{sc=1-.05*b;z=-.3*b}}g.position.z=z;g.scale.setScalar(SC[i]*sc);const pp=h==k&&a?back(p(u,.1,.25)):0;PT[i].scale.set(1,Math.max(.001,pp),1);if(pp<=0)PT[i].visible=false});
 F[0].userData.pull(mix(.12,.62,out(cl(t/1.0)))+.12*Math.sin(t*2.6),t);F[2].userData.fly(t);F[5].userData.steam(t);
 const P=dust.geometry.attributes.position;dust.o.forEach((q,i)=>P.setXYZ(i,(q[0]-.5)*5.4+.15*Math.sin(t+q[3]*9),cy+2.8-((q[1]*9+t*.12)%9),q[2]*3));P.needsUpdate=true;
 // camera
 const hit=t>ans?.09*Math.exp(-u*9)*Math.sin(u*70):0;let zz=mix(14.9,14.3,cl((t-Q[k])/2)),yy=cy-.72,dx=.35*Math.sin(t*.9);if(t<.9)zz=mix(12.9,14.9,out(cl(t/.7)));if(a){const b=out(p(u,0,.5));yy+=.75*b;zz-=2.2*b}
 if(k==2&&t>s(4))zz-=.8*io(p(t,s(4)+.6,1.6));
 sun.intensity=.35;sun.color.set(0xffc48c);sun.position.set(-4,cy+7,12);sun.target.position.set(0,cy-1,0);rim.color.set(0x5f9cff);rim.intensity=1.1;rim.position.set(6,cy+5,4);rim.target.position.set(0,cy-2,0);
 shot(cam,[dx+hit,yy+.55,zz],[0,yy,0],33,.006*Math.sin(t*1.3)+hit*.2);R.render(S,cam);window.film(t,{top:930+(a?275*out(p(u,0,.4)):0)})};
