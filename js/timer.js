/* =========================================================
   TIMERS
   ========================================================= */
const T={mode:'interval',run:false,phase:'idle',left:40,total:40,round:1,cfg:{work:40,rest:20,rounds:8,prep:5},rest:60,sw:0,laps:[],last:0,iv:null};
const C2=2*Math.PI*90,fmt=s=>{s=Math.max(0,Math.ceil(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const PRESETS=[['Tabata',20,10,8,5],['HIIT',40,20,10,5],['Circuit',45,15,6,5],['Strength',60,90,5,5],['EMOM',60,0,10,5]];
function tSteppers(){$('#tSteppers').innerHTML=stepperHTML('work','Work (s)',T.cfg.work,5,300,5)+stepperHTML('rest','Rest (s)',T.cfg.rest,0,300,5)+stepperHTML('rounds','Rounds',T.cfg.rounds,1,30,1)+stepperHTML('prep','Get ready (s)',T.cfg.prep,0,15,1)}
$('#presets').innerHTML=PRESETS.map((p,i)=>`<button class="fchip" data-p="${i}">${p[0]}</button>`).join('');
$('#restChips').innerHTML=[30,45,60,90,120,180].map(s=>`<button class="fchip ${s===T.rest?'on':''}" data-r="${s}">${s>=60?s/60+' min':s+' s'}</button>`).join('');
tSteppers();
function tRender(){
  const ring=$('#tRing');let big,phase,round='',p;
  if(T.mode==='stopwatch'){const s=T.sw,cs=Math.floor(s*100)%100;big=String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s)%60).padStart(2,'0');phase=T.run?'RUNNING':'STOPWATCH';round='.'+String(cs).padStart(2,'0');p=(s%60)/60;ring.className.baseVal='tf'}
  else if(T.mode==='rest'){big=fmt(T.phase==='idle'?T.rest:T.left);phase=T.phase==='done'?'GO!':T.phase==='idle'?'REST':'RESTING';round='Between sets';p=T.phase==='idle'?1:T.left/T.total;ring.className.baseVal='tf rest'+(T.phase==='done'?' done':'')}
  else{
    const ph=T.phase;big=fmt(ph==='idle'?T.cfg.work:T.left);phase={idle:'READY',prep:'GET READY',work:'WORK',rest:'REST',done:'DONE'}[ph];
    round=ph==='done'?'Workout complete':`Round ${Math.min(T.round,T.cfg.rounds)} of ${T.cfg.rounds}`;p=ph==='idle'?1:ph==='done'?0:T.left/T.total;
    ring.className.baseVal='tf '+(ph==='rest'?'rest':ph==='prep'?'prep':ph==='done'?'done':'');
  }
  ring.style.strokeDashoffset=C2*(1-Math.max(0,Math.min(1,p)));$('#tBig').textContent=big;$('#tPhase').textContent=phase;$('#tRound').textContent=round;
  $('#tStart').textContent=T.run?'Pause':T.mode==='stopwatch'?(T.sw>0?'Resume':'Start'):(T.phase==='idle'||T.phase==='done'?'Start':'Resume');
}
function tSet(phase,left){T.phase=phase;T.left=left;T.total=Math.max(left,.001)}
function tAdvance(){
  if(T.mode==='rest'){tSet('done',0);T.run=false;clearInterval(T.iv);beep(1200,.4);toast('Rest over. Next set!');return}
  const c=T.cfg;
  if(T.phase==='prep'){tSet('work',c.work);beep(1300,.3)}
  else if(T.phase==='work'){if(T.round>=c.rounds){tSet('done',0);T.run=false;clearInterval(T.iv);[660,880,1100].forEach((f,i)=>setTimeout(()=>beep(f,.2),i*160));return}if(c.rest>0){tSet('rest',c.rest);beep(520,.3)}else{T.round++;tSet('work',c.work);beep(1300,.3)}}
  else if(T.phase==='rest'){T.round++;tSet('work',c.work);beep(1300,.3)}
}
function tTick(){
  const n=performance.now(),dt=(n-T.last)/1000;T.last=n;if(!T.run)return;
  if(T.mode==='stopwatch'){T.sw+=dt}
  else{const b=Math.ceil(T.left);T.left-=dt;if(Math.ceil(T.left)<b&&T.left>0&&T.left<=3)beep(800,.08);if(T.left<=0)tAdvance()}
  tRender();
}
function tToggle(){
  if(T.run){T.run=false;clearInterval(T.iv);tRender();return}
  if(T.mode==='stopwatch'){}
  else if(T.phase==='idle'||T.phase==='done'){T.round=1;if(T.mode==='rest')tSet('rest',T.rest);else if(T.cfg.prep>0)tSet('prep',T.cfg.prep);else tSet('work',T.cfg.work)}
  T.run=true;T.last=performance.now();clearInterval(T.iv);T.iv=setInterval(tTick,100);tRender();
}
function tReset(){T.run=false;clearInterval(T.iv);T.phase='idle';T.sw=0;T.laps=[];T.round=1;$('#laps').innerHTML='';tRender()}
$('#tStart').onclick=tToggle;$('#tReset').onclick=tReset;
$('#tSound').onclick=()=>{SOUND=!SOUND;$('#tSound').classList.toggle('off',!SOUND);$('#tSound .w').style.display=SOUND?'':'none';toast(SOUND?'Sound on':'Sound off')};
$('#tLap').onclick=()=>{if(!T.run)return;T.laps.unshift(T.sw);const l=T.laps,li=l.map((v,i)=>{const prev=l[i+1]||0;return`<li><span>Lap ${l.length-i}</span><b>${fmt2(v-prev)}</b><span>${fmt2(v)}</span></li>`}).join('');$('#laps').innerHTML=li};
const fmt2=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+(s%60).toFixed(2).padStart(5,'0');
$('#tTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;T.mode=b.dataset.m;$$('#tTabs button').forEach(x=>x.classList.toggle('on',x===b));$('#pInterval').hidden=T.mode!=='interval';$('#pRest').hidden=T.mode!=='rest';$('#pSW').hidden=T.mode!=='stopwatch';$('#tLap').hidden=T.mode!=='stopwatch';tReset()};
$('#tSteppers').onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=b.closest('.stp'),k=s.dataset.k,v=Math.max(+s.dataset.min,Math.min(+s.dataset.max,T.cfg[k]+(+b.dataset.d)*(+s.dataset.step)));T.cfg[k]=v;$('output',s).textContent=v;if(!T.run){T.phase='idle';tRender()}};
$('#presets').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=PRESETS[+b.dataset.p];T.cfg={work:p[1],rest:p[2],rounds:p[3],prep:p[4]};tSteppers();tReset();toast(p[0]+' loaded')};
$('#restChips').onclick=e=>{const b=e.target.closest('button');if(!b)return;T.rest=+b.dataset.r;$$('#restChips button').forEach(x=>x.classList.toggle('on',x===b));tReset()};
tRender();

/* =========================================================
   BMI / CALORIES
   ========================================================= */
$('#bmiForm').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target),h=+f.get('h'),w=+f.get('w'),a=+f.get('a'),g=f.get('g'),act=+f.get('act'),goal=+f.get('goal'),r=$('#bmiRes');
  if(!(h>=100&&h<=230&&w>=25&&w<=300&&a>=13&&a<=90)){r.className='res show';r.innerHTML='<b style="color:var(--red)">Please enter a valid height, weight and age.</b>';return}
  const bmi=w/((h/100)**2),cat=bmi<18.5?'Underweight':bmi<25?'Healthy range':bmi<30?'Overweight':'Obese',bmr=10*w+6.25*h-5*a+(g==='m'?5:-161),tdee=bmr*act,tgt=Math.round(tdee+goal);
  const pos=Math.max(0,Math.min(100,(bmi-14)/(38-14)*100));
  r.className='res show';r.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><b style="font-family:var(--disp);font-weight:400;font-size:44px">${bmi.toFixed(1)}</b><span style="color:var(--lime);font-weight:700">${cat}</span></div><div class="bmi-bar"><i style="left:0" id="bmiPin"></i></div>
  <div class="kv"><div><b>${Math.round(bmr)}</b><span>BMR kcal</span></div><div><b>${tgt}</b><span>Daily target kcal</span></div><div><b>${Math.round(w*1.6)}–${Math.round(w*2)}g</b><span>Protein / day</span></div></div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>$('#bmiPin').style.left=`calc(${pos}% - 2px)`));
};

