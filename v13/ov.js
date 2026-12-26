const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,s,d)=>cl((t-s)/d),back=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const $=s=>document.querySelector(s),LL=TM.lines,CATS=new Set([1,3,5,8,11,14,16,18]);
window.overlay=(t,o)=>{const li=LL.findIndex((l,i)=>l.words.length&&t>=l.s-.03&&t<l.e+(CATS.has(i)?.25:.08));let h='';
 if(li>=0){const W=LL[li].words,ct=CATS.has(li);let g=[],q=[];W.forEach((x,i)=>{q.push(x);if(ct?(/,$/.test(x.w)||(li==18&&/\.$/.test(x.w))||(q.length==3&&W.length>4)):(q.length==(li==0?3:2))){g.push(q);q=[]}});if(q.length)g.push(q);let c=g[0];for(const x of g)if(t>=x[0].s-.03)c=x;const k=ct?1:.75+.25*back(p(t,c[0].s-.03,.14)),big=!ct&&c.length==1;h=`<div style="transform:scale(${k*(big?1.35:1)}) rotate(${ct?0:-2}deg);color:${ct?'#fff':'#FFD23F'};font-size:${ct?92:112}px">`+c.map(x=>ct?x.w.toLowerCase():x.w.toUpperCase()).join(' ')+'</div>'}
 $('#cap').innerHTML=h;
 const hk=t<LL[3].s-.03;$('#hook').style.display=hk?'block':'none';
 const N=['3 HOURS','4 DAYS','11 YEARS','60 YEARS'],k=o.TC.findIndex(([a,b])=>t>=a&&t<b),e=$('#num');e.style.display=k>=0?'block':'none';if(k>=0){const a=t-o.TC[k][0];e.innerHTML=N[k]+'<div style="font-size:.5em;color:#fff;margin-top:-.1em">LATER</div>';e.style.transform=`rotate(-3deg) scale(${(1+.5*Math.exp(-a*13))*(1+.03*k)})`;e.style.color=['#FFD23F','#FFD23F','#FF9A3D','#FF5A3D'][k]}
 $('#fl').style.background='#fff';$('#fl').style.opacity=k>=0?.8*Math.exp(-(t-o.TC[k][0])*16):0;
 const on=t>=o.cd&&t<o.s18-.02,c=back(p(t,o.cd,.24));$('#card').style.display=on?'block':'none';$('#card').style.transform=`translateY(${(1-c)*900}px) rotate(${-2+(1-c)*8}deg)`;const n=10*(1-Math.pow(1-p(t,o.cd+.05,.22),3));$('#rt').textContent=n>=9.95?'10':n.toFixed(1);$('#cp').style.opacity=p(t,o.cd+.15,.1)};
