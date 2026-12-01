/* =========================================================
   EXERCISE MODAL + GUIDED SETS
   ========================================================= */
const G={ex:null,fig:null,state:'idle',paused:false,sets:3,reps:12,rest:45,set:1,count:0,left:0,total:1,iv:null,last:0,t0:0,routine:null,nextT:null};
const modal=$('#exModal'),C1=2*Math.PI*52;
function stepperHTML(k,label,v,min,max,step){return `<div class="stp" data-k="${k}" data-min="${min}" data-max="${max}" data-step="${step}"><label>${label}</label><div><button type="button" data-d="-1" aria-label="Decrease ${label}">−</button><output>${v}</output><button type="button" data-d="1" aria-label="Increase ${label}">+</button></div></div>`}
function openEx(id,routine,auto){
  const ex=byId(id);if(!ex)return;
  stopGuided(true);G.ex=ex;G.routine=routine||null;G.sets=ex.sets;G.reps=ex.reps;G.rest=ex.rest;
  if(G.fig)G.fig.destroy();
  G.fig=new Fig($('#mFig'),ex,{onRep:n=>{$('#mReps').textContent=n;onRep(n)},onLabel:l=>$('#mPhase').textContent=l});
  $('#mReps').textContent='0';$('#mPlay').innerHTML='<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>';
  $$('#mSpeed button').forEach(b=>b.classList.toggle('on',b.dataset.s==='1'));
  $('#mInfo').innerHTML=`<span class="eyebrow">${ex.cats.join(' · ')}</span><h2>${ex.name}</h2><div class="tags"><span>${ex.level}</span><span>${ex.tag}</span><span>Target: ${ex.muscles}</span></div>
    <h4>How to do it</h4><ol class="steps">${ex.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
    <h4>Pro tips</h4><ul class="lst">${ex.tips.map(s=>`<li>${s}</li>`).join('')}</ul>
    <h4>Avoid</h4><ul class="lst bad">${ex.bad.map(s=>`<li>${s}</li>`).join('')}</ul>
    <p class="note">Stop if you feel sharp pain. Ask a trainer to check your form.</p>`;
  const u=ex.unit==='sec';
  $('#gSet').innerHTML=stepperHTML('sets','Sets',G.sets,1,10,1)+stepperHTML('reps',u?'Seconds':'Reps',G.reps,u?10:1,u?180:50,u?5:1)+stepperHTML('rest','Rest (s)',G.rest,0,240,5);
  const rb=$('#routineBar');
  if(routine){rb.hidden=false;rb.innerHTML=`<b>${routine.name}</b> · exercise ${routine.idx+1} of ${routine.ids.length}<i><b style="width:${(routine.idx/routine.ids.length)*100}%"></b></i>`}else rb.hidden=true;
  favUI();gReset();
  modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('lock');
  if(auto)setTimeout(startGuided,700);
}
function closeEx(){stopGuided(true);modal.classList.remove('open');modal.setAttribute('aria-hidden','true');if(!$('#portal').classList.contains('open'))document.body.classList.remove('lock');if(G.fig){G.fig.destroy();G.fig=null}}
function favUI(){const f=((Auth.cur()||{}).fav||[]).includes(G.ex.id);$('#mFav').classList.toggle('on',f);$('#mFav svg').style.fill=f?'var(--red)':'none';$('#mFav svg').style.stroke=f?'var(--red)':'#fff'}
function gReset(){G.state='idle';G.paused=false;G.set=1;G.count=0;clearInterval(G.iv);clearTimeout(G.nextT);if(G.fig){G.fig.playing=true;G.fig.speed=+($('#mSpeed .on')||{dataset:{s:1}}).dataset.s}gRender();$('#gStart').hidden=false;['gPause','gSkip','gStop','gNext'].forEach(i=>$('#'+i).hidden=true);$('#gHint').textContent=Auth.cur()?'Finished sets are saved to your portal log.':'Log in to save your workouts to your portal.'}
function gRender(){
  const s=G.state,g=$('#guide');g.dataset.s=s;let big='Ready',sub=`Set ${G.set} of ${G.sets}`,p=0;
  if(s==='prep'){big=Math.max(1,Math.ceil(G.left));sub='Get ready';p=G.left/G.total}
  else if(s==='work'){if(G.ex.unit==='sec'){big=Math.ceil(G.left)+'s';p=G.left/G.total;sub=`Set ${G.set}/${G.sets} · hold`}else{big=G.count;sub=`of ${G.reps} reps`;p=G.count/G.reps}}
  else if(s==='rest'){big=Math.ceil(G.left)+'s';sub='Rest';p=G.left/G.total}
  else if(s==='done'){big='Done';sub='Great work!';p=0}
  else{p=0}
  $('#gBig').textContent=big;$('#gSub').textContent=sub;$('#gRing').style.strokeDashoffset=C1*(1-Math.max(0,Math.min(1,p)));
  $('#gPips').innerHTML=Array.from({length:G.sets},(_,i)=>`<i class="${i<G.set-1||s==='done'?'done':(i===G.set-1&&s!=='idle'?'cur':'')}"></i>`).join('');
  $('#gPause').textContent=G.paused?'Resume':'Pause';
}
function startGuided(){
  if(G.state==='prep'||G.state==='work'||G.state==='rest')return;
  clearTimeout(G.nextT);G.set=1;G.t0=performance.now();
  $('#gStart').hidden=true;$('#gNext').hidden=true;['gPause','gStop'].forEach(i=>$('#'+i).hidden=false);
  beginPrep();clearInterval(G.iv);G.last=performance.now();G.iv=setInterval(tick,100);
}
function beginPrep(){G.state='prep';G.left=3;G.total=3;G.fig.playing=false;G.fig.speed=1;G.fig.reset();$('#gSkip').hidden=true;$('#mReps').textContent='0';gRender()}
function beginWork(){G.state='work';G.count=0;G.fig.speed=+($('#mSpeed .on')||{dataset:{s:1}}).dataset.s;G.fig.reset();G.fig.playing=!G.paused;$('#mReps').textContent='0';if(G.ex.unit==='sec'){G.left=G.reps;G.total=G.reps}beep(1300,.28);navigator.vibrate&&navigator.vibrate(60);gRender()}
function onRep(n){if(G.state==='work'&&G.ex.unit==='reps'){G.count=n;beep(n%5===0?1100:760,.06);if(n>=G.reps)finishSet();gRender()}}
function finishSet(){
  beep(520,.3);
  if(G.set>=G.sets)return finishAll();
  if(G.rest<=0){G.set++;beginPrep();return}
  G.state='rest';G.left=G.rest;G.total=G.rest;G.fig.playing=false;$('#gSkip').hidden=false;gRender();
}
function finishAll(){
  clearInterval(G.iv);G.state='done';G.fig.playing=true;G.fig.speed=1;
  ['gPause','gSkip','gStop'].forEach(i=>$('#'+i).hidden=true);$('#gStart').hidden=false;$('#gStart').textContent='Go again';
  [660,880,1100].forEach((f,i)=>setTimeout(()=>beep(f,.2),i*160));
  const secs=Math.round((performance.now()-G.t0)/1000);
  if(Auth.cur()){Auth.update(u=>{u.log=u.log||[];u.log.push({id:G.ex.id,name:G.ex.name,sets:G.sets,reps:G.reps,unit:G.ex.unit,secs,ts:Date.now()})});toast('Workout saved to your portal ✓');if(!$('#dashView').hidden)renderDash()}else toast('Nice work! Log in to save your progress.');
  gRender();
  const r=G.routine;
  if(r&&r.idx<r.ids.length-1){
    const nx=byId(r.ids[r.idx+1]);const btn=$('#gNext');btn.hidden=false;let c=8;
    const t=()=>{btn.textContent=`Next: ${nx.name} (${c}s) →`;if(c--<=0)return go();G.nextT=setTimeout(t,1000)};
    const go=()=>{clearTimeout(G.nextT);openEx(nx.id,{...r,idx:r.idx+1},true)};
    btn.onclick=go;t();
  }else if(r){toast('Routine complete. Amazing effort! 🔥')}
}
function tick(){
  if(G.paused)return;const n=performance.now(),dt=(n-G.last)/1000;G.last=n;
  if(G.state==='prep'){const b=Math.ceil(G.left);G.left-=dt;if(Math.ceil(G.left)<b&&G.left>0)beep(680,.09);if(G.left<=0)beginWork()}
  else if(G.state==='work'&&G.ex.unit==='sec'){const b=Math.ceil(G.left);G.left-=dt;if(Math.ceil(G.left)<b&&G.left>0&&G.left<=3)beep(900,.08);if(G.left<=0)finishSet()}
  else if(G.state==='rest'){const b=Math.ceil(G.left);G.left-=dt;if(Math.ceil(G.left)<b&&G.left>0&&G.left<=3)beep(700,.08);if(G.left<=0){G.set++;beginPrep()}}
  gRender();
}
function stopGuided(silent){clearInterval(G.iv);clearTimeout(G.nextT);if(G.ex&&!silent){gReset();$('#gStart').textContent='Start guided set'}else{G.state='idle'}if($('#gStart'))$('#gStart').textContent='Start guided set'}
$('#gStart').onclick=startGuided;
$('#gStop').onclick=()=>{stopGuided();$('#mReps').textContent=0;G.fig.reset()};
$('#gSkip').onclick=()=>{if(G.state==='rest'){G.set++;beginPrep()}};
$('#gPause').onclick=()=>{G.paused=!G.paused;G.last=performance.now();if(G.state==='work')G.fig.playing=!G.paused;gRender()};
$('#mPlay').onclick=()=>{if(G.state!=='idle'&&G.state!=='done')return;const f=G.fig;f.playing=!f.playing;$('#mPlay').innerHTML=f.playing?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>':'<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>'};
$('#mSpeed').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#mSpeed button').forEach(x=>x.classList.toggle('on',x===b));G.fig.speed=+b.dataset.s};
$('#gSet').onclick=e=>{const b=e.target.closest('button');if(!b||(G.state!=='idle'&&G.state!=='done'))return;const s=b.closest('.stp'),k=s.dataset.k,v=Math.max(+s.dataset.min,Math.min(+s.dataset.max,G[k]+(+b.dataset.d)*(+s.dataset.step)));G[k]=v;$('output',s).textContent=v;if(G.state==='done')gReset();gRender()};
$('#mFav').onclick=()=>toggleFav(G.ex.id);
modal.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeEx()});
function startRoutine(id){const r=ROUTINES.find(x=>x.id===id);if(r)openEx(r.ids[0],{name:r.name,ids:r.ids,idx:0})}

/* grid / program delegation */
document.addEventListener('click',e=>{
  const fb=e.target.closest('[data-fav]');if(fb){e.stopPropagation();toggleFav(fb.dataset.fav);return}
  const rb=e.target.closest('[data-routine]');if(rb){startRoutine(rb.dataset.routine);return}
  const c=e.target.closest('#exGrid .ex');if(c){openEx(c.dataset.id)}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(modal.classList.contains('open'))closeEx();else if($('#portal').classList.contains('open'))closePortal()}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('#exGrid .ex')){e.preventDefault();openEx(e.target.dataset.id)}
});
function toggleFav(id){
  if(!Auth.cur()){toast('Log in to save favourites');openPortal('login');return}
  Auth.update(u=>{u.fav=u.fav||[];const i=u.fav.indexOf(id);i>=0?u.fav.splice(i,1):u.fav.push(id)});
  $$(`[data-fav="${id}"]`).forEach(b=>b.classList.toggle('on',Auth.cur().fav.includes(id)));
  if(G.ex&&modal.classList.contains('open'))favUI();
  if(favOnly)renderGrid();if(!$('#dashView').hidden)renderDash();
}

