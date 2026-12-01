/* =========================================================
   EFFECTS
   ========================================================= */
// split headline
$$('.split').forEach(h=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const frag=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim())return;const sp=document.createElement('span');sp.className='word';[...w].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=ch;sp.appendChild(s)});frag.appendChild(sp)});c.replaceWith(frag)}else if(c.nodeType===1&&c.tagName!=='SPAN')walk(c);else if(c.nodeType===1&&c.tagName==='SPAN'){walk(c)}})};walk(h)});
// reveal
const revIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revIO.unobserve(e.target);$$('[data-count]',e.target).forEach(countUp);if(e.target.matches('[data-count]'))countUp(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>revIO.observe(el));
const cIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){countUp(e.target);cIO.unobserve(e.target)}}));
$$('[data-count]').forEach(el=>cIO.observe(el));
function countUp(el){if(el._c)return;el._c=1;const to=+el.dataset.count,dec=+el.dataset.dec||0,t0=performance.now(),d=1400;(function f(n){const u=Math.min(1,(n-t0)/d),v=to*(1-Math.pow(1-u,3));el.textContent=v.toFixed(dec);if(u<1)requestAnimationFrame(f)})(t0)}
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){$('#stars i').style.width=(4.4/5*100)+'%';o.disconnect()}}).observe($('#stars'));
// tilt + spotlight
function tiltInit(el){if(!fine||RM||el._t)return;el._t=1;el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty('--ry',((x-.5)*8)+'deg');el.style.setProperty('--rx',((.5-y)*8)+'deg');el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})}
$$('[data-tilt]').forEach(tiltInit);
// magnetic buttons
if(fine&&!RM)$$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
// cursor glow
if(fine&&!RM){const g=$('#gc');addEventListener('pointermove',e=>{g.style.opacity=1;g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`},{passive:true})}
// progress + nav
const nav=$('#nav');addEventListener('scroll',()=>{const h=document.documentElement;$('#prog').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';nav.classList.toggle('scrolled',scrollY>30)},{passive:true});
$('#burger').onclick=()=>{$('#burger').classList.toggle('open');$('#links').classList.toggle('open')};
$('#links').onclick=e=>{if(e.target.matches('a')){$('#burger').classList.remove('open');$('#links').classList.remove('open')}};
const navIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
['exercises','programs','timer','tools','diet','plans','visit'].forEach(id=>{const s=document.getElementById(id);if(s)navIO.observe(s)});
// hero particles
(function(){
  const c=$('#fx'),x=c.getContext&&c.getContext('2d');if(!x||RM)return;let W,H,pts=[],m={x:-999,y:-999},on=true;
  function size(){const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);pts=Array.from({length:Math.round(Math.min(90,W*H/15000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45,r:Math.random()*1.8+.5,c:Math.random()<.7?'198,255,61':'124,92,255'}))}
  size();addEventListener('resize',size);
  c.parentElement.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
  new IntersectionObserver(es=>on=es[0].isIntersecting).observe(c);
  (function f(){if(on&&!document.hidden){x.clearRect(0,0,W,H);for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<120){p.x+=dx/d*1.2;p.y+=dy/d*1.2}x.fillStyle=`rgba(${p.c},.8)`;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<115){x.strokeStyle=`rgba(${a.c},${(1-d/115)*.25})`;x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
    requestAnimationFrame(f)})();
})();
// portal side figure
new Fig($('#pFig'),byId('pullup'),{playing:!RM});
// init
renderGrid();navUI();
