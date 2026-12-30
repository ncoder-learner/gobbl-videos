import {T,cl,p,io,out,mix,bump,seed,rnd,V,world,M,mesh,cT,shot} from '../kit/lib3d.js';
import {RB} from '../kit/pantry.js';
const C=window.TM.cues,DUR=window.TM.dur;
const {R,S,cam,sun,hemi,rim}=world({sh:6,sun:1,env:.2,hemi:.1,exp:1.05});S.background=new T.Color(0x050608);S.environmentIntensity=.16;
const BG={night:['#0b1120','#1c2b52','#f0a850',0x31456e],day:['#7f98ad','#c9d9e4','#ffffff',0xdfeaf5],dusk:['#3a2130','#b85a34','#ffbf70',0xff9a5a],xmas:['#07090f','#101a30','#ff6a4a',0x33466e]};
const bgT={};for(const k in BG)bgT[k]=cT(1024,1024,x=>{const[a,b,l]=BG[k];const g=x.createLinearGradient(0,0,0,1024);g.addColorStop(0,b);g.addColorStop(1,a);x.fillStyle=a;x.fillRect(0,0,1024,1024);x.filter='blur(16px)';x.fillStyle=g;x.fillRect(90,60,330,520);x.fillRect(455,60,330,520);x.fillStyle=a;x.fillRect(90,300,700,20);seed(9);
 if(k=='xmas'){x.filter='blur(7px)';const c=['#ff5a4a','#ffc24a','#56d08a','#5aa0ff','#ff8ad0'];for(let i=0;i<70;i++){const y=60+rnd()*760,h=(y-20)/800;x.fillStyle=c[i%5];x.beginPath();x.arc(760+(rnd()-.5)*430*h,y,11+rnd()*10,0,7);x.fill()}}
 else if(k!='day'){x.filter='blur(12px)';for(let i=0;i<16;i++){x.fillStyle=l;x.globalAlpha=.35+rnd()*.5;x.beginPath();x.arc(110+rnd()*650,420+rnd()*140,8+rnd()*10,0,7);x.fill()}}});
const bg=mesh(new T.PlaneGeometry(15,15),new T.MeshBasicMaterial({map:bgT.night,toneMapped:false,fog:false}),S,0,2.2,-6);bg.castShadow=bg.receiveShadow=false;
const wood=cT(1024,1024,x=>{x.fillStyle='#4a3020';x.fillRect(0,0,1024,1024);seed(4);for(let i=0;i<1700;i++){x.strokeStyle=`rgba(${30+rnd()*70|0},${18+rnd()*36|0},10,${.1+rnd()*.22})`;x.lineWidth=.6+rnd()*2.4;const y=rnd()*1024;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(340,y+rnd()*16-8,680,y+rnd()*16-8,1024,y);x.stroke()}});
mesh(new RB(12,.3,7,3,.06),M(0xffffff,{map:wood,roughness:.42,clearcoat:.25}),S,0,-.15,.4);
// mug, keyboard edge
const mugM=M(0xe8e2d6,{roughness:.35,clearcoat:.6}),mug=new T.Group();S.add(mug);mug.position.set(1.75,0,-1.1);mesh(new T.LatheGeometry([[0,0],[.42,0],[.46,.06],[.46,1],[.42,1],[.42,.1],[0,.1]].map(a=>new T.Vector2(...a)),40),mugM,mug);const hd=mesh(new T.TorusGeometry(.27,.07,14,30),mugM,mug,.5,.52,0);
const keyM=M(0x23262c,{roughness:.6});mesh(new RB(3.6,.12,1.2,3,.05),M(0x15171b,{roughness:.5}),S,-.2,.06,2.35);for(let r=0;r<4;r++)for(let i=0;i<13;i++)mesh(new RB(.22,.08,.22,2,.03),keyM,S,-1.82+i*.27+r*.03,.15,1.95+r*.27);
// phone on a small stand
const PW=1.62,PH=3.4,ph=new T.Group();S.add(ph);const body=new T.Group();ph.add(body);ph.position.set(0,.16,0);body.position.y=PH/2;body.rotation.x=0;
mesh(new RB(PW+.12,PH+.12,.17,6,.08),M(0x3a3d44,{metalness:.9,roughness:.28}),body);
const cv=document.createElement('canvas');cv.width=1080;cv.height=2266;const X=cv.getContext('2d'),sT=new T.CanvasTexture(cv);sT.colorSpace=T.SRGBColorSpace;sT.anisotropy=16;sT.generateMipmaps=true;
const sg=new T.ShapeGeometry((()=>{const w=PW/2,h=PH/2,r=.17,s=new T.Shape();s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);return s})(),10);{const P=sg.attributes.position,U=sg.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,P.getX(i)/PW+.5,P.getY(i)/PH+.5)}
const scr=mesh(sg,new T.MeshBasicMaterial({map:sT,color:0xe2e4ea,toneMapped:false}),body,0,0,.092);scr.castShadow=scr.receiveShadow=false;
mesh(new RB(1.0,.14,.8,3,.05),M(0x1c1e22,{roughness:.5}),S,0,.07,.02);
const glow=new T.PointLight(0xdfe8ff,6,7,1.6);glow.position.set(0,1.9,1.5);S.add(glow);
const IM={};let last='';
const rr=(x,y,w,h,r)=>{X.beginPath();X.roundRect(x,y,w,h,r)},tx=(s,x,y,f,c,al='left')=>{X.font=f;X.fillStyle=c;X.textAlign=al;X.fillText(s,x,y)};
const head=(dark)=>{const c=dark?'#fff':'#111';tx('9:41',110,96,'700 48px B',c);X.fillStyle=c;rr(890,60,78,38,10);X.fill()};
function place(n,top,sub,col){X.fillStyle='#f4f4f6';X.fillRect(0,0,1080,2266);head(0);X.fillStyle='#fff';rr(50,170,980,1990,44);X.fill();X.setLineDash([34,22]);X.lineWidth=9;X.strokeStyle=col;rr(66,186,948,1958,36);X.stroke();X.setLineDash([]);
 tx('PLACEHOLDER',540,330,'800 62px B',col,'center');tx(top,540,860,'800 128px B','#15161a','center');tx(sub,540,985,'600 58px B','#6b6e76','center');tx('GOES HERE',540,1075,'600 58px B','#6b6e76','center');
 X.fillStyle='#dcdde2';for(let i=0;i<7;i++){rr(140,1270+i*96,[800,760,800,690,800,730,420][i],40,20);X.fill()}}
function draw2(c,t){const k=c.k,key=k+c.f+(k=='wait'?Math.floor(t*30):k=='buzz'?Math.floor((t-c.t)*30):'');if(key==last)return;last=key;X.textBaseline='alphabetic';
 if(IM[c.f]){const im=IM[c.f],a=im.width/im.height,A=1080/2266;X.fillStyle='#fff';X.fillRect(0,0,1080,2266);if(a>A){const h=1080/a;X.drawImage(im,0,Math.max(150,(2266-h)/2-160),1080,h)}else{const h=1080/a;X.drawImage(im,0,0,1080,h)}}
 else if(k=='rej')place(0,'REJECTION '+parseInt(c.f),'screenshot','#e0372c');
 else if(k=='words')place(0,'YOUR WORDS','what made you mad about it','#d98a00');
 else if(k=='yes')place(0,'APPROVAL','the real one, the day it lands','#1f9d55');
 else if(k=='wait'){X.fillStyle='#f4f4f6';X.fillRect(0,0,1080,2266);head(0);X.fillStyle='#fff';rr(60,760,960,620,56);X.fill();const u=t-c.t,a=u*5;X.lineWidth=20;X.lineCap='round';X.strokeStyle='#e4e5ea';X.beginPath();X.arc(540,950,74,0,7);X.stroke();X.strokeStyle='#e79a1c';X.beginPath();X.arc(540,950,74,a,a+1.7);X.stroke();tx('Submitted',540,1160,'800 92px B','#15161a','center');tx('waiting for review',540,1260,'600 56px B','#6b6e76','center')}
 else if(k=='off'){X.fillStyle='#030304';X.fillRect(0,0,1080,2266)}
 else if(k=='buzz'){const u=cl((t-c.t)/.16);X.fillStyle='#030304';X.fillRect(0,0,1080,2266);X.globalAlpha=u;const g=X.createLinearGradient(0,0,0,2266);g.addColorStop(0,'#1a2440');g.addColorStop(1,'#3b2230');X.fillStyle=g;X.fillRect(0,0,1080,2266);tx('9:41',540,520,'700 250px B','#fff','center');const y=1040-60*(1-out(u));X.fillStyle='#ffffffe8';rr(50,y,980,270,60);X.fill();X.fillStyle='#c9ccd4';rr(95,y+55,160,160,38);X.fill();tx('App Review',300,y+120,'800 60px B','#15161a');tx('Your app status has changed',300,y+195,'600 48px B','#3b3e46');X.globalAlpha=1}
 else if(k=='icon'){X.fillStyle='#120b07';X.fillRect(0,0,1080,2266);X.save();rr(290,760,500,500,112);X.clip();X.drawImage(IM.icon,290,760,500,500);X.restore();tx('Gobbl',540,1390,'800 110px B','#fff','center')}
 sT.needsUpdate=true}
const load=(k,u)=>new Promise(r=>{const i=new Image;i.onload=()=>{IM[k]=i;r()};i.onerror=()=>r();i.src=u});
const D=t=>{let i=0;while(i+1<C.length&&C[i+1].t<=t+1e-4)i++;const c=C[i],u=t-c.t,n=(i+1<C.length?C[i+1].t:DUR)-c.t,k=c.k;draw2(c,t);
 bg.material.map=bgT[c.bg];const day=c.bg=='day',b=BG[c.bg][3];sun.color.set(b);sun.intensity=day?2.6:c.bg=='dusk'?2.2:.55;sun.position.set(-5,6,3);sun.target.position.set(0,1,0);rim.color.set(c.bg=='xmas'?0xff7a4a:b);rim.intensity=c.bg=='xmas'?2.2:1.8;rim.position.set(5,3,-4);rim.target.position.set(0,1.4,0);hemi.intensity=day?.7:.14;S.environmentIntensity=day?.4:.13;glow.intensity=k=='off'?0:k=='buzz'?4*cl(u/.16):k=='icon'?2.2:6;bg.material.color.setScalar(k=='off'?.75:1);
 const hit=k=='rej'||k=='yes'||k=='buzz',bz=hit?Math.exp(-u*(k=='buzz'?3.2:9)):0;ph.position.x=.035*bz*Math.sin(t*190);ph.rotation.z=.022*bz*Math.sin(t*160+1);ph.rotation.y=.04*Math.sin(t*.9)+(i%2?.10:-.08)*(k=='rej'&&n<1?1:.4);
 const y=1.9,hx=.03*Math.sin(t*1.7)+.015*Math.sin(t*4.1),hy=.025*Math.sin(t*1.3+1);let z,lx=0,ly=y,cx=0,cy=y+.12,f=30,ro=.006*Math.sin(t*1.1);
 if(k=='rej'){const z0=[6.7,6.3,6.0,5.7,5.4,5.1][Math.min(5,parseInt(c.f)-1)];z=mix(z0+.9,z0,out(cl(u/.16)))-.25*cl(u/n);cx=(i%2?.5:-.45);ro+=(i%2?-.025:.03)*Math.exp(-u*6);cy+=.05*bz}
 else if(k=='wait'){const x=c.bg=='xmas';z=x?mix(8.6,7.6,io(cl(u/n))):mix(8.0,7.4,out(cl(u/n)));cx=x?-1.0:1.3;cy=y+.5;ly=x?1.85:1.7}
 else if(k=='words'){z=mix(6.2,5.2,io(cl(u/n)));cx=.2}
 else if(k=='off'){z=mix(7.6,6.7,cl(u/n));cx=-1.0+.3*cl(u/n);cy=y+.45}
 else if(k=='buzz'){z=mix(6.6,5.3,io(cl(u/n)));cx=-.6*(1-cl(u/n));cy=y+.2}
 else if(k=='yes'){z=mix(5.9,5.2,out(cl(u/.3)));cx=.1}
 else{z=mix(5.2,6.6,io(cl(u/n)));cx=0}
 shot(cam,[cx+hx,cy+hy,z],[lx+hx*.4,ly,0],f,ro);R.render(S,cam);const cp=c.cap;window.film(t,{cap:cp,top:1560});const q=document.querySelector('#cap').style;q.transform=`translateX(-50%) scale(${1+.18*Math.exp(-u*16)})`};
Promise.all([load('icon','../kit/assets/icon.png'),...C.filter(c=>c.f).map(c=>load(c.f,'shots/'+c.f))]).then(()=>{window.draw=D});
