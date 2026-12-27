const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,s,d)=>cl((t-s)/d),back=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const $=s=>document.querySelector(s),LL=TM.lines,CATS=new Set([1,3,5,8,10]);
window.overlay=(t,o)=>{const li=LL.findIndex((l,i)=>l.words.length&&t>=l.s-.03&&t<l.e+(CATS.has(i)?.25:.08));let h='';
 if(li>=0){const W=LL[li].words,ct=CATS.has(li);let g=[],q=[];W.forEach((x,i)=>{q.push(x);if(ct?(/,$/.test(x.w)||(li==8&&/\.$/.test(x.w))||(q.length==3&&W.length>4)):(q.length==(2))){g.push(q);q=[]}});if(q.length)g.push(q);let c=g[0];for(const x of g)if(t>=x[0].s-.03)c=x;const k=ct?1:.75+.25*back(p(t,c[0].s-.03,.14)),big=!ct&&c.length==1;h=`<div style="transform:scale(${k*(big?1.35:1)}) rotate(${ct?0:-2}deg);color:${ct?'#fff':'#FFD23F'};font-size:${ct?92:112}px">`+c.map(x=>ct?x.w.toLowerCase():x.w.toUpperCase()).join(' ')+'</div>'}
 $('#cap').innerHTML=h;
 const hk=t<LL[3].s-.03;$('#hook').style.display=hk?'block':'none';$('#num').style.display='none';
 const f=t>o.GU?.85*Math.exp(-(t-o.GU)*9):0;$('#fl').style.background='#e3b5ff';$('#fl').style.opacity=f;
 const on=t>=o.cd&&t<o.cx,c=back(p(t,o.cd,.2));$('#card').style.display=on?'block':'none';$('#card').style.transform=`translateY(${(1-c)*900}px) rotate(${-2+(1-c)*8}deg)`;const n=6.2*(1-Math.pow(1-p(t,o.cd+.04,.18),3));$('#rt').textContent=n.toFixed(1)};