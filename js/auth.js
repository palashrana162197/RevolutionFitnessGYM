/* =========================================================
   AUTH (demo — stores data in this browser only)
   NOTE: For a real gym site, move accounts to a server with a database.
   ========================================================= */
const Auth=(()=>{
  const K='rf_users',S='rf_session';
  const users=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')}catch(e){return{}}};
  const put=u=>localStorage.setItem(K,JSON.stringify(u));
  const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  const rnd=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
  async function hash(pw,salt){
    try{const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:120000,hash:'SHA-256'},km,256))}
    catch(e){let h=2166136261;const s=salt+pw;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return'x'+(h>>>0).toString(16)}
  }
  return{
    cur(){const e=localStorage.getItem(S)||sessionStorage.getItem(S);return e?(users()[e]||null):null},
    async register(d){const u=users(),em=d.email.trim().toLowerCase();if(u[em])throw new Error('An account with this email already exists. Try logging in.');const salt=rnd();u[em]={email:em,name:d.name.trim(),phone:d.phone,goal:d.goal,plan:d.plan,salt,pw:await hash(d.password,salt),joined:Date.now(),id:'RF-'+Math.floor(10000+Math.random()*89999),fav:[],log:[]};put(u);localStorage.setItem(S,em);sessionStorage.removeItem(S);return u[em]},
    async login(email,pw,remember){const em=email.trim().toLowerCase(),u=users()[em];if(!u||(await hash(pw,u.salt))!==u.pw)throw new Error('Incorrect email or password.');localStorage.removeItem(S);sessionStorage.removeItem(S);(remember?localStorage:sessionStorage).setItem(S,em);return u},
    logout(){localStorage.removeItem(S);sessionStorage.removeItem(S)},
    update(fn){const c=this.cur();if(!c)return;const u=users();fn(u[c.email]);put(u);return u[c.email]},
    wipe(){const c=this.cur();if(!c)return;const u=users();u[c.email].log=[];u[c.email].fav=[];put(u)}
  };
})();
const portal=$('#portal');
function openPortal(tab,plan){
  portal.classList.add('open');portal.setAttribute('aria-hidden','false');document.body.classList.add('lock');
  if(Auth.cur()){showView('dash')}else{showView('auth');setTab(tab||'login');if(plan){const r=$(`#planPick input[value="${plan}"]`);if(r)r.checked=true}}
}
function closePortal(){portal.classList.remove('open');portal.setAttribute('aria-hidden','true');if(!modal.classList.contains('open'))document.body.classList.remove('lock')}
function showView(v){$('#authView').hidden=v!=='auth';$('#dashView').hidden=v!=='dash';if(v==='dash')renderDash()}
function setTab(t){$('#aTabs').dataset.t=t;$$('#aTabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$('#loginForm').hidden=t!=='login';$('#regForm').hidden=t!=='register';$$('.form-msg').forEach(m=>m.textContent='')}
$('#aTabs').onclick=e=>{const b=e.target.closest('button');if(b)setTab(b.dataset.t)};
portal.addEventListener('click',e=>{if(e.target.closest('[data-pclose]'))closePortal();const g=e.target.closest('[data-tabgo]');if(g){e.preventDefault();setTab(g.dataset.tabgo)}const s=e.target.closest('[data-show]');if(s){const i=s.parentElement.querySelector('input');i.type=i.type==='password'?'text':'password';s.textContent=i.type==='password'?'Show':'Hide'}});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-open-register]')){const p=e.target.closest('[data-open-register]').dataset.plan;openPortal(Auth.cur()?null:'register',p);if(Auth.cur()&&p)toast('You are already a member. Ask the front desk about plan changes.')}
  if(e.target.closest('#navAuth'))openPortal('login');
});
$('#forgot').onclick=e=>{e.preventDefault();toast('Password reset needs a server. For this demo, register with a new email.')};
const RULES={
  name:v=>v.trim().length>=2||'Enter your full name',
  email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||'Enter a valid email address',
  phone:v=>{let d=v.replace(/\D/g,'');if(d.length===12&&d.startsWith('91'))d=d.slice(2);if(d.length===11&&d[0]==='0')d=d.slice(1);return/^[6-9]\d{9}$/.test(d)||'Enter a valid 10-digit mobile number'},
  password:v=>(v.length>=8&&/[a-z]/i.test(v)&&/\d/.test(v))||'Use 8+ characters with a letter and a number',
  confirm:(v,f)=>v===f.password.value||'Passwords do not match',
  loginpw:v=>v.length>0||'Enter your password'
};
function check(input,rule,form){const r=RULES[rule](input.value,form),fl=input.closest('.fld'),err=fl.querySelector('.err');const ok=r===true;fl.classList.toggle('bad',!ok);if(err)err.textContent=ok?'':r;return ok}
function bindLive(form,map){Object.entries(map).forEach(([n,r])=>{const i=form[n];i.addEventListener('blur',()=>check(i,r,form));i.addEventListener('input',()=>{if(i.closest('.fld').classList.contains('bad'))check(i,r,form)})})}
const lf=$('#loginForm'),rf=$('#regForm');
bindLive(lf,{email:'email',password:'loginpw'});bindLive(rf,{name:'name',email:'email',phone:'phone',password:'password',confirm:'confirm'});
rf.password.addEventListener('input',()=>{const v=rf.password.value;let s=0;if(v.length>=8)s++;if(v.length>=12)s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))s++;if(/\d/.test(v)&&/[^a-zA-Z0-9]/.test(v))s++;$$('#meter i').forEach((b,i)=>b.style.background=i<s?['#ff5d73','#ffb13d','#c6ff3d','#29e0ff'][s-1]:'')});
lf.onsubmit=async e=>{
  e.preventDefault();const ok=[check(lf.email,'email',lf),check(lf.password,'loginpw',lf)].every(Boolean);if(!ok)return;
  const btn=$('button[type=submit]',lf);btn.disabled=true;$('#loginMsg').textContent='';
  try{const u=await Auth.login(lf.email.value,lf.password.value,lf.remember.checked);lf.reset();afterAuth(u,'Welcome back, '+u.name.split(' ')[0]+'!')}
  catch(err){$('#loginMsg').textContent=err.message}finally{btn.disabled=false}
};
rf.onsubmit=async e=>{
  e.preventDefault();const ok=[check(rf.name,'name',rf),check(rf.email,'email',rf),check(rf.phone,'phone',rf),check(rf.password,'password',rf),check(rf.confirm,'confirm',rf)].every(Boolean);
  $('#termsErr').textContent=rf.terms.checked?'':'Please accept to continue';if(!ok||!rf.terms.checked)return;
  const btn=$('button[type=submit]',rf);btn.disabled=true;$('#regMsg').textContent='';
  try{const u=await Auth.register({name:rf.name.value,email:rf.email.value,phone:rf.phone.value,goal:rf.goal.value,plan:rf.plan.value,password:rf.password.value});rf.reset();$$('#meter i').forEach(b=>b.style.background='');afterAuth(u,'Account created. Welcome to the revolution, '+u.name.split(' ')[0]+'!')}
  catch(err){$('#regMsg').textContent=err.message}finally{btn.disabled=false}
};
function afterAuth(u,msg){navUI();showView('dash');renderGrid();toast(msg);beep(880,.15)}
function navUI(){const u=Auth.cur(),b=$('#navAuth');b.innerHTML=u?`<span class="avatar">${esc(u.name[0].toUpperCase())}</span> ${esc(u.name.split(' ')[0])}`:'Login';b.style.display=''}
function streak(log){const days=new Set(log.map(l=>new Date(l.ts).toDateString()));let s=0,d=new Date();if(!days.has(d.toDateString()))d.setDate(d.getDate()-1);while(days.has(d.toDateString())){s++;d.setDate(d.getDate()-1)}return s}
function renderDash(){
  const u=Auth.cur();if(!u){showView('auth');return}
  const log=u.log||[],fav=u.fav||[],mins=Math.round(log.reduce((s,l)=>s+l.secs,0)/60),reps=log.reduce((s,l)=>s+(l.unit==='reps'?l.sets*l.reps:0),0);
  const plan=CONFIG.plans.find(p=>p.id===u.plan)||CONFIG.plans[0];
  const wk=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=d.toDateString(),m=log.filter(l=>new Date(l.ts).toDateString()===k).reduce((s,l)=>s+l.secs/60,0);wk.push({l:'SMTWTFS'[d.getDay()],m})}
  const mx=Math.max(10,...wk.map(x=>x.m));
  const goalMap={'Lose weight':'burn','Build muscle':'strength','Get stronger':'strength','Stay active':'begin'},rt=ROUTINES.find(r=>r.id===goalMap[u.goal])||ROUTINES[0];
  const code=[...u.id].map(c=>c.charCodeAt(0));
  $('#dashView').innerHTML=`<div class="dash">
   <div class="d-head"><div><span class="eyebrow">Member portal</span><h2>Hey, ${esc(u.name.split(' ')[0])}</h2></div><button class="btn ghost sm" id="dLogout">Log out</button></div>
   <div class="mcard"><div><small>${CONFIG.brand}</small><b>${esc(u.name)}</b><small>${u.id} · ${plan.name} plan · since ${new Date(u.joined).toLocaleDateString(undefined,{month:'short',year:'numeric'})}</small></div><div class="barcode" aria-hidden="true">${[...u.id+u.id].map((c,i)=>`<i style="width:${1+(c.charCodeAt(0)+i)%3}px"></i>`).join('')}</div></div>
   <div class="kpis"><div class="kpi"><b>${log.length}</b><span>Workouts</span></div><div class="kpi"><b>${reps}</b><span>Total reps</span></div><div class="kpi"><b>${mins}</b><span>Minutes</span></div><div class="kpi"><b>${streak(log)}🔥</b><span>Day streak</span></div></div>
   <div class="d-box"><h4>Last 7 days (minutes)</h4><div class="wk">${wk.map(x=>`<div><i style="height:4px" data-h="${Math.max(4,x.m/mx*80)}"></i>${x.l}</div>`).join('')}</div>${log.length?'':'<p class="note">Complete a guided set to see your week fill up.</p>'}</div>
   <div class="d-box"><h4>Suggested for your goal: ${esc(u.goal)}</h4><p style="font-size:14px;color:var(--mut);margin-bottom:12px"><b style="color:#fff">${rt.name}</b> · ${rt.time}</p><button class="btn primary sm" data-routine="${rt.id}" id="dRoutine">Start this routine →</button></div>
   <div class="d-box"><h4>Favourites</h4>${fav.length?`<div class="favs">${fav.map(id=>`<button class="fchip" data-openex="${id}">${esc(byId(id).name)}</button>`).join('')}</div>`:'<p class="note" style="margin:0">Tap the heart on any exercise to save it here.</p>'}</div>
   <div class="d-box"><h4>Recent activity</h4>${log.length?`<ul class="log">${[...log].reverse().slice(0,6).map(l=>`<li><b>${esc(l.name)}</b><span>${l.sets}×${l.reps}${l.unit==='sec'?'s':''} · ${new Date(l.ts).toLocaleDateString(undefined,{day:'numeric',month:'short'})}</span></li>`).join('')}</ul>`:'<p class="note" style="margin:0">No workouts logged yet.</p>'}</div>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn ghost sm" href="#exercises" id="dBrowse">Browse exercises</a><button class="btn ghost sm" id="dWipe">Clear my log &amp; favourites</button></div>
  </div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.wk i').forEach(i=>i.style.height=i.dataset.h+'px')));
}
$('#dashView').addEventListener('click',e=>{
  if(e.target.closest('#dLogout')){Auth.logout();navUI();showView('auth');setTab('login');renderGrid();toast('Logged out. See you soon!')}
  if(e.target.closest('#dBrowse'))closePortal();
  if(e.target.closest('[data-routine]')){closePortal()}
  const o=e.target.closest('[data-openex]');if(o){closePortal();openEx(o.dataset.openex)}
  if(e.target.closest('#dWipe')&&confirm('Clear your workout log and favourites?')){Auth.wipe();renderDash();renderGrid();toast('Cleared')}
});

