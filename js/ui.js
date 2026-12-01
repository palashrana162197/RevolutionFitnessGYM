/* =========================================================
   HERO
   ========================================================= */
const HERO=['squat','pushup','curl','pullup'];let heroIdx=0;
(function(){
  const box=$('#heroFigs');
  HERO.forEach((id,i)=>{
    const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','fig'+(i===0?' on':''));box.appendChild(s);
    const f=new Fig(s,byId(id),{playing:!RM,onLabel:l=>{if(i===heroIdx)$('#heroPhase').textContent=l},onRep:n=>{if(i===heroIdx)$('#heroReps').textContent=n}});
    f.vis=i===0;
  });
  setInterval(()=>{
    const s=$$('svg',box);s[heroIdx].classList.remove('on');s[heroIdx]._fig.vis=false;
    heroIdx=(heroIdx+1)%HERO.length;const n=s[heroIdx];n.classList.add('on');n._fig.vis=true;n._fig.reset();
    $('#heroLabel').textContent=byId(HERO[heroIdx]).name;$('#heroReps').textContent=0;
  },6500);
  let b=128;setInterval(()=>{b=Math.max(112,Math.min(158,b+Math.round((Math.random()-.45)*6)));$('#bpm').textContent=b},900);
})();

/* =========================================================
   STATIC SECTIONS (marquee, bento, programs, plans, visit)
   ========================================================= */
(function(){
  const words=['Strength','Cardio','Core','Mobility','Power','Discipline','Consistency','Revolution'];
  let h='';for(let k=0;k<2;k++)words.forEach((w,i)=>h+=`<span class="${i%3===0?'f':''}">${w} ✦</span>`);
  $('#mq').innerHTML=h+h;
  const I={dumbbell:'<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',heart:'<path d="M12 21s-7.500-4.600-9.500-9.200C1 8 3.300 4.500 7 4.500c2 0 3.600 1 5 3 1.400-2 3-3 5-3 3.700 0 6 3.500 4.500 7.300C19.500 16.400 12 21 12 21z"/>'};
  const ico=n=>`<div class="ico"><svg viewBox="0 0 24 24">${I[n]}</svg></div>`;
  $('#bento').innerHTML=`
   <div class="card bx rv" data-tilt>${ico('dumbbell')}<p class="quote">“An excellent gym with the best equipment and an extremely helpful staff.”<small>Google reviewer · rated 4.4 across 281 reviews</small></p><span class="big">4.4</span></div>
   <div class="card bx rv" data-tilt style="--d:80ms">${ico('user')}<h3>On-site trainers</h3><p>Ask for form checks, programme tweaks or a push on the last rep.</p></div>
   <div class="card bx rv" data-tilt style="--d:140ms">${ico('bolt')}<h3>Animated exercise guides</h3><p>Watch a trainer character perform each move, then follow along with guided sets.</p></div>
   <div class="card bx rv" data-tilt style="--d:200ms">${ico('clock')}<h3>Built-in timers</h3><p>Interval, rest and stopwatch with audible cues.</p></div>
   <div class="card bx rv" data-tilt style="--d:260ms">${ico('chart')}<h3>Track progress</h3><p>Log sessions in your member portal and see your week at a glance.</p></div>
   <div class="card bx rv" data-tilt style="--d:320ms">${ico('heart')}<h3>Save favourites</h3><p>Heart the moves you love and build your own routine.</p></div>`;
  $('#progGrid').innerHTML=ROUTINES.map((r,i)=>`<article class="card pg rv" data-tilt style="--c:${r.color};--d:${i*80}ms"><span class="t">${r.time} · ${r.ids.length} exercises</span><h3>${r.name}</h3><p>${r.desc}</p><ul>${r.ids.map(id=>`<li>${byId(id).name}</li>`).join('')}</ul><button class="btn primary" data-routine="${r.id}">Start routine →</button></article>`).join('');
  $('#planGrid').innerHTML=CONFIG.plans.map((p,i)=>`<div class="card plan ${p.hot?'hot':''} rv" style="--d:${i*90}ms">${p.hot?'<span class="tag">Best value</span>':''}<h3>${p.name}</h3><div class="price">${p.price}<small> ${p.per}</small></div><ul>${p.feat.map(f=>`<li>${f}</li>`).join('')}</ul><button class="btn ${p.hot?'primary':'ghost'}" data-open-register data-plan="${p.id}">Choose ${p.name}</button></div>`).join('');
  $('#planPick').innerHTML=CONFIG.plans.map((p,i)=>`<label><input type="radio" name="plan" value="${p.id}" ${i===1?'checked':''}><span><b>${p.name}</b>${p.price}</span></label>`).join('');
  $('#addr').textContent=CONFIG.address;$('#footAddr').textContent=CONFIG.address;
  $('#callBtn').href='tel:'+CONFIG.tel;$('#callBtn').textContent='Call '+CONFIG.phone;
  $('#dirBtn').href=CONFIG.maps;$('#rateLink').href=CONFIG.maps;
  $('#yr').textContent=new Date().getFullYear();
  $('#shareBtn').onclick=async()=>{const d={title:CONFIG.brand,text:CONFIG.brand+' — '+CONFIG.address,url:CONFIG.maps};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.text+'\n'+d.url);toast('Address copied to clipboard')}}catch(e){}};
  // hours + status
  const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],H=CONFIG.hours,t12=s=>{let[h,m]=s.split(':').map(Number);const ap=h>=12?'PM':'AM';h=h%12||12;return h+(m?':'+String(m).padStart(2,'0'):'')+' '+ap};
  const now=new Date(),td=now.getDay();
  $('#hours').innerHTML=[1,2,3,4,5,6,0].map(d=>`<li class="${d===td?'today':''}"><span>${days[d]}</span><span>${H.closedDays.includes(d)?'Closed':t12(H.open)+' – '+t12(H.close)}</span></li>`).join('');
  const mins=now.getHours()*60+now.getMinutes(),[oh,om]=H.open.split(':').map(Number),[ch,cm]=H.close.split(':').map(Number);
  const closedToday=H.closedDays.includes(td),open=!closedToday&&mins>=oh*60+om&&mins<ch*60+cm;
  const b=$('#openBadge');b.querySelector('.dot').classList.toggle('off',!open);
  b.querySelector('span').textContent=open?`Open now · closes ${t12(H.close)}`:closedToday?'Closed today · back tomorrow':(mins<oh*60+om?`Closed · opens ${t12(H.open)}`:`Closed · opens tomorrow ${t12(H.open)}`);
  // popular times (sample)
  const crowd=(d,h)=>{const wk=d===6||d===0;const m=Math.exp(-((h-(wk?9.5:7))**2)/5),e=Math.exp(-((h-(wk?17:18.5))**2)/7),n=.22*Math.exp(-((h-12.5)**2)/6);return Math.max(.04,Math.min(1,.62*m+(wk?.7:1)*e+n+Math.sin(d*7+h*3)*.05))};
  const pd=$('#popDays'),bars=$('#bars'),dn=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],order=[1,2,3,4,5,6,0];
  pd.innerHTML=order.map((d,i)=>`<button data-d="${d}" class="${d===td?'on':''}">${dn[i]}</button>`).join('');
  function showPop(d){
    $$('button',pd).forEach(b=>b.classList.toggle('on',+b.dataset.d===d));
    if(H.closedDays.includes(d)){bars.innerHTML=Array.from({length:18},()=>'<div></div>').join('');$('#popNote').textContent=days[d]+': gym closed.';return}
    bars.innerHTML=Array.from({length:18},(_,i)=>`<div class="${d===td&&now.getHours()===i+5?'now':''}" title="${t12((i+5)+':00')}"></div>`).join('');
    requestAnimationFrame(()=>requestAnimationFrame(()=>$$('div',bars).forEach((el,i)=>el.style.height=(crowd(d,i+5)*100)+'%')));
    $('#popNote').textContent='Illustrative crowd pattern. Replace with your real data.';
  }
  pd.onclick=e=>{const b=e.target.closest('button');if(b)showPop(+b.dataset.d)};
  const vio=new IntersectionObserver(es=>{if(es[0].isIntersecting){showPop(td);vio.disconnect()}});vio.observe(bars);
})();

/* =========================================================
   EXERCISE GRID
   ========================================================= */
let cat='All',q='',favOnly=false;
function renderCats(){$('#catChips').innerHTML=CATS.map(c=>`<button class="fchip ${c===cat&&!favOnly?'on':''}" data-cat="${c}">${c}</button>`).join('')+`<button class="fchip ${favOnly?'on':''}" data-favonly>♥ Favourites</button>`}
function renderGrid(){
  const fav=(Auth.cur()||{}).fav||[];
  const list=EX.filter(e=>(cat==='All'||e.cats.includes(cat))&&(!favOnly||fav.includes(e.id))&&(!q||(e.name+' '+e.muscles+' '+e.cats.join(' ')+' '+e.tag).toLowerCase().includes(q)));
  figs.forEach(f=>{if(f.svg.closest('#exGrid'))f.destroy()});
  $('#exGrid').innerHTML=list.map((e,i)=>`<article class="card ex rv" data-id="${e.id}" data-tilt tabindex="0" role="button" aria-label="Open ${esc(e.name)}" style="--d:${Math.min(i,8)*50}ms"><div class="ex-fig"><svg class="fig"></svg><span class="lvl ${e.level}">${e.level}</span><button class="fav ${fav.includes(e.id)?'on':''}" data-fav="${e.id}" aria-label="Save ${esc(e.name)}"><svg viewBox="0 0 24 24"><path d="M12 21s-7.500-4.600-9.500-9.200C1 8 3.300 4.500 7 4.500c2 0 3.600 1 5 3 1.400-2 3-3 5-3 3.700 0 6 3.500 4.500 7.300C19.500 16.400 12 21 12 21z"/></svg></button></div><div class="ex-body"><h3>${e.name}</h3><p>${e.muscles}</p><div class="tags">${e.cats.map(c=>`<span>${c}</span>`).join('')}<span>${e.tag}</span></div><div class="ex-foot"><span>${e.sets} × ${e.reps}${e.unit==='sec'?'s':' reps'}</span><span class="go">Learn &amp; train →</span></div></div></article>`).join('');
  $$('#exGrid .ex').forEach(c=>{const s=$('svg.fig',c),e=byId(c.dataset.id);const f=new Fig(s,e,{startAt:Math.random()*e._cyc,playing:!RM});f.vis=false;figIO.observe(s);revIO.observe(c);tiltInit(c)});
  $('#exEmpty').hidden=list.length>0;
}
renderCats();
$('#catChips').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-favonly')){if(!Auth.cur()){toast('Log in to save and view favourites');openPortal('login');return}favOnly=!favOnly}else{cat=b.dataset.cat;favOnly=false}renderCats();renderGrid()};
$('#exSearch').oninput=e=>{q=e.target.value.trim().toLowerCase();renderGrid()};

