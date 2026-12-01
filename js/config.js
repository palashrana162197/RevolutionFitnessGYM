/* =========================================================
   CONFIG — edit these to match the real gym.
   Hours, prices and "popular times" below are SAMPLE values.
   ========================================================= */
const CONFIG={
  brand:'Revolution Fitness',
  phone:'088492 89434', tel:'+918849289434',
  address:'2nd floor, Prayosha Square, Dhaval Char Rasta, Harni–Warasiya Ring Rd, opp. Dhaval Nursing Home, Vadodara, Gujarat 390006',
  hours:{open:'05:00',close:'22:00',closedDays:[0]},   // 0 = Sunday. Replace with real hours.
  plans:[
    {id:'monthly',name:'Monthly',price:'₹1,500',per:'/month',feat:['Access to all gym equipment','On-site trainer guidance','Member portal & workout log']},
    {id:'quarterly',name:'Quarterly',price:'₹4,000',per:'/3 months',hot:true,feat:['Everything in Monthly','Save versus paying monthly','Progress check-ins with trainers']},
    {id:'yearly',name:'Yearly',price:'₹13,500',per:'/year',feat:['Everything in Quarterly','Best value per month','Priority for new programmes']}
  ]
};
CONFIG.maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Revolution Fitness, Prayosha Square, Dhaval Char Rasta, Vadodara 390006');

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
let SOUND=true,AC;
function beep(f=880,d=.12){if(!SOUND)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type='sine';o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.14,n+.01);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.start(n);o.stop(n+d+.02)}catch(e){}}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),3200)}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

