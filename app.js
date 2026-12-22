const $=s=>document.querySelector(s),IT=Object.fromEntries(ITEMS.map((r,i)=>[r[0],{id:r[0],n:r[1],w:r[2],h:r[3],c:`var(--c${i%5+1})`}])),TOTAL=252;
let load=[],uid=0,fresh=null;const small=matchMedia('(max-width:860px)');
const words=['1/8 truck','1/4 truck','3/8 truck','Half a truck','5/8 truck','3/4 truck','7/8 truck','Full truck'];
function place(list,C,Rw){ // each piece takes the lowest, then furthest left, spot it can drop into
 const top=Array(C).fill(0),out=[];
 for(const p of list){const k=IT[p.k];let best=null;
  for(let x=0;x+k.w<=C;x++){const y=Math.max(...top.slice(x,x+k.w));if(y+k.h<=Rw&&(!best||y<best.y))best={x,y}}
  if(!best)return null;for(let i=0;i<k.w;i++)top[best.x+i]=best.y+k.h;out.push({...p,...best,w:k.w,h:k.h})}
 return out}
function pack(list){const C=small.matches?18:28,R=small.matches?14:9;
 return place(list,C,R)||place([...list].sort((a,b)=>IT[b.k].h-IT[a.k].h||IT[b.k].w-IT[a.k].w),C,R)}
const fits=l=>{const s=(C,R)=>place(l,C,R)||place([...l].sort((a,b)=>IT[b.k].h-IT[a.k].h||IT[b.k].w-IT[a.k].w),C,R);return s(28,9)&&s(18,14)};
const used=()=>load.reduce((a,p)=>a+IT[p.k].w*IT[p.k].h,0);
const list=()=>{const c={};load.forEach(p=>c[p.k]=(c[p.k]||0)+1);return ITEMS.filter(r=>c[r[0]]).map(r=>c[r[0]]>1?`${r[1]} x ${c[r[0]]}`:r[1]).join(', ')};
const val=n=>$(`input[name=${n}]:checked`).value;
function draw(){
 const C=small.matches?18:28,R=small.matches?14:9,g=$('#cargo');g.style.setProperty('--cols',C);g.style.setProperty('--rows',R);
 g.innerHTML=(pack(load)||[]).map(p=>`<button type="button" class="it ${p.h>p.w*1.6?'tall':''} ${p.u===fresh?'new':''}" data-u="${p.u}" aria-label="Take out ${IT[p.k].n}" style="--c:${IT[p.k].c};left:${p.x/C*100}%;bottom:${p.y/R*100}%;width:${p.w/C*100}%;height:${p.h/R*100}%"><span><b>${IT[p.k].n}</b></span></button>`).join('');fresh=null;
 const e=Math.ceil(used()/TOTAL*8-1e-9),t=e?PRICES[e-1]:0;
 document.body.classList.toggle('from',FROM&&t>0);$('#total').textContent='$'+t;$('#share').textContent=e?words[e-1]:'Add something below';
 document.querySelectorAll('#picks button').forEach(b=>{const n=load.filter(p=>p.k===b.dataset.k).length;b.querySelector('em').innerHTML=n?`<b>${n}</b> +`:'+';b.setAttribute('aria-label',`Add ${IT[b.dataset.k].n}, ${n} in the truck`)});
 document.querySelectorAll('#rates li').forEach((l,i)=>l.classList.toggle('on',i===e-1));
 $('#sum').textContent=e?`${list()}. ${words[e-1]}, ${FROM?'from ':''}$${t}.`:'The truck is empty. Go back up and add something.';
 $('#ask').disabled=!e;$('#done').textContent=''}
$('#picks').innerHTML=ITEMS.map(r=>`<button type="button" data-k="${r[0]}" style="--c:${IT[r[0]].c}">${r[1]}<em></em></button>`).join('');
$('#rates').innerHTML=PRICES.map((p,i)=>`<li><span>${words[i]}</span><i style="transform:scaleX(${(i+1)/8})"></i><b>$${p}</b></li>`).join('');
$('#picks').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=[...load,{k:b.dataset.k,u:++uid}];
 if(!fits(n)){$('#msg').textContent=`No room for another ${IT[b.dataset.k].n.toLowerCase()}. Take something out, or ask us about a second trip.`;return}
 load=n;fresh=uid;$('#msg').textContent='';draw()});
$('#cargo').addEventListener('click',e=>{const b=e.target.closest('.it');if(!b)return;load=load.filter(p=>p.u!=b.dataset.u);$('#msg').textContent='';draw();($('#cargo button')||$('#picks button')).focus({preventScroll:true})});
$('#empty').addEventListener('click',()=>{load=[];$('#msg').textContent='';draw()});
const now=new Date(),days=[];for(let d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);days.length<10;d.setDate(d.getDate()+1))if(!CLOSED.includes(d.getDay())&&!HOLIDAYS.includes(`${d.getMonth()+1}-${d.getDate()}`))days.push(new Date(d));
const f=(d,o)=>d.toLocaleDateString('en-US',o);
$('#days').innerHTML=days.map((d,i)=>`<label><input type="radio" name="day" value="${f(d,{weekday:'long',month:'long',day:'numeric'})}" ${i?'':'checked'}><span>${f(d,{weekday:'short'})}<em>${d.getDate()}</em>${f(d,{month:'short'})}</span></label>`).join('');
$('#book').addEventListener('change',()=>$('#done').textContent='');
$('#book').addEventListener('submit',e=>{e.preventDefault();const when=`${val('day')}, ${val('time')}`,out=$('#done');
 if(!EMAIL&&!PHONE){out.textContent=`${when}. This is a sample, so nothing was booked. A real site would ask for your name and address here.`;return}
 const text=`Hi, I'd like a pickup on ${when}.\n${$('#sum').textContent}\n\nName:\nAddress:\nPhone:`,mail=`mailto:${EMAIL}?subject=${encodeURIComponent('Pickup request, '+when)}&body=${encodeURIComponent(text)}`;
 const sms=`sms:${PHONE}?&body=${encodeURIComponent(text)}`,first=EMAIL?mail:sms;
 out.textContent=`Your ${EMAIL?'email':'texting'} app should open with ${when} filled in. Add your name and address, then press send. We book it when we reply. `;
 const add=(t,u)=>{const l=document.createElement('a');l.href=u;l.textContent=t;out.append(l,' ')};
 add(EMAIL?'Open the email again':'Open the text again',first);if(EMAIL&&PHONE)add('Text it instead',sms);
 (window.openMail||(u=>location.href=u))(first)});
small.addEventListener('change',draw);
load=ITEMS.flatMap(r=>Array.from({length:r[4]},()=>({k:r[0],u:++uid})));draw();
