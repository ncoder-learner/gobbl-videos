const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),p=(t,s,d)=>cl((t-s)/d),back=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const $=s=>document.querySelector(s),LL=TM.lines;
window.overlay=(t,o)=>{let h='';const li=LL.findIndex((l,i)=>l.words.length&&t>=l.s-.03&&t<l.e+.12);
 if(li>=0&&(li<9||li==16)){const W=LL[li].words;let g=[],q=[];W.forEach(x=>{q.push(x);if(/[.!?,]$/.test(x.w)||q.length==3){g.push(q);q=[]}});if(q.length)g.push(q);let c=g[0];for(const x of g)if(t>=x[0].s-.03)c=x;const soft=li>=5,k=soft?1:.8+.2*back(p(t,c[0].s-.03,.13));h=`<div style="transform:scale(${k})">`+c.map(x=>`<span style="color:${!soft&&t>=x.s-.03&&t<x.e+.05?'#FFD23F':'#fff'}">${soft?x.w.toLowerCase():x.w.toUpperCase()}</span>`).join(' ')+'</div>'}
 $('#cap').innerHTML=h;$('#cap').style.fontSize=li>=5?'92px':'112px';
 const st=[[LL[1].s,'1','DON’T JUMP',0],[LL[2].s,'2','LIE FLAT',1],[LL[3].s,'3','COVER HEAD',1]];let cur=-1;st.forEach((x,i)=>{if(t>=x[0]-.03&&t<(st[i+1]?st[i+1][0]-.03:o.ding+.05))cur=i});
 $('#step').style.display=cur>=0?'flex':'none';if(cur>=0){const x=st[cur];$('#sn').textContent=x[1];$('#st').textContent=x[2];$('#sn').style.background=x[3]?'#1f9d55':'#e02a1c';$('#step').style.transform=`scale(${.7+.3*back(p(t,x[0]-.03,.18))})`}
 $('#hook').style.display=t<LL[1].s-.05?'block':'none';
 const jz=t>o.J+.1&&t<LL[2].s-.06;$('#xx').style.display=jz?'block':'none';if(jz)$('#xx').style.transform=`rotate(-8deg) scale(${1+.7*Math.exp(-(t-o.J-.1)*18)})`;
 const vg=t<o.ding?.75:0;$('#vg').style.opacity=vg*(.7+.3*Math.sin(t*13));
 let f=0,fc='#fff';if(t>=o.sn+.02&&t<o.sn+.5)f=Math.exp(-(t-o.sn-.02)*9);if(o.inAd){for(const b of[0,2,4,7.7,9.5,12])if(o.b>=b)f=Math.max(f,(b==0?1:.6)*Math.exp(-(o.b-b)*4.5));fc='#fff6e6'}if(t>=o.o)f=Math.max(f,.6*Math.exp(-(t-o.o)*10));if(t>=TM.dur-.07)fc='#000',f=.6;
 $('#fl').style.background=fc;$('#fl').style.opacity=f;
 const z=t>=o.e87-.03&&!o.inAd&&t<o.D;$('#b87').style.display=z?'block':'none';if(z)$('#b87').style.transform=`rotate(-6deg) scale(${back(p(t,o.e87-.03,.24))*(1+.06*p(t,o.e87,.8))})`;
 const vfon=t>=LL[7].s+.1&&t<o.sn+.05;$('#vf').style.display=vfon?'block':'none';
 const r=o.inAd&&o.b>=2.45&&o.b<4;$('#rt').style.display=r?'block':'none';if(r){const n=9.5*(1-Math.pow(1-p(o.b,2.45,.95),3));$('#rt').textContent=n.toFixed(1);$('#rt').style.transform=`rotate(-5deg) scale(${1+.18*Math.exp(-Math.max(0,o.b-3.4)*4)*(o.b>=3.4)})`}
 const end=o.inAd&&o.b>=12;$('#end').style.display=end?'block':'none';if(end){const k=back(p(o.b,12.15,.6)),g=back(p(o.b,13.15,.5));$('#lg').style.transform=`scale(${k})`;$('#gp').style.transform=`scale(${g*(1+.05*Math.sin(Math.max(0,o.b-14)*3.14)**2)})`;$('#tl').style.opacity=p(o.b,12.6,.4)}};
