/* =========================================================
   FIGURE RENDERER
   ========================================================= */
const figs=new Set();
const P=(...a)=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
class Fig{
  constructor(svg,ex,o={}){
    this.svg=svg;this.ex=ex;this.el=o.startAt||0;this.speed=1;this.playing=o.playing!==false;this.vis=true;
    this.onRep=o.onRep;this.onLabel=o.onLabel;this.reps=0;this.lab=null;svg._fig=this;
    this.build();this.draw(this.el);figs.add(this);
  }
  build(){
    const ex=this.ex,pr=ex.props;
    this.svg.setAttribute('viewBox','0 0 300 250');
    this.svg.setAttribute('role','img');this.svg.setAttribute('aria-label',ex.name+' animation');
    this.svg.innerHTML=`<ellipse class="glow" cx="150" cy="226" rx="125" ry="9"/><line class="floor" x1="10" x2="290" y1="${FLOOR}" y2="${FLOOR}"/>
    ${pr.includes('mat')?`<rect class="mat" x="30" y="${FLOOR-8}" width="240" height="8" rx="4"/>`:''}
    ${pr.includes('bench')?'<g><rect class="bt" rx="5"/><line class="bl l1"/><line class="bl l2"/></g>':''}
    ${pr.includes('pullbar')?`<line class="pbs" x1="70" y1="28" x2="70" y2="${FLOOR}"/><line class="pbs" x1="230" y1="28" x2="230" y2="${FLOOR}"/>`:''}
    <polyline class="limb far fa"/><polyline class="limb far fl"/><polyline class="limb torso"/><polyline class="limb near nl"/><polyline class="limb near na"/>
    <circle class="head" r="${LEN.hd}"/>
    ${ex.plate?`<circle class="plate" r="${ex.plate}"/><circle class="pdot" r="2.500"/>`:''}
    ${pr.includes('pullbar')?'<line class="pb" x1="62" y1="28" x2="238" y2="28"/>':''}
    <circle class="focus" r="13"/>`;
    const q=s=>this.svg.querySelector(s);
    this.q={fa:q('.fa'),fl:q('.fl'),torso:q('.torso'),nl:q('.nl'),na:q('.na'),head:q('.head'),plate:q('.plate'),pdot:q('.pdot'),focus:q('.focus'),bt:q('.bt'),l1:q('.l1'),l2:q('.l2')};
  }
  draw(el){
    const ex=this.ex,cyc=ex._cyc,tm=((el%cyc)+cyc)%cyc,r=poseAt(ex,tm),J=solve(ex,r.pose),q=this.q;
    q.fa.setAttribute('points',P(J.nk,J.el2,J.wr2));
    q.fl.setAttribute('points',P(J.hp,J.kn2,J.an2,J.toe2));
    q.torso.setAttribute('points',P(J.hp,J.nk,ad(J.nk,V(r.pose.h,LEN.nk))));
    q.nl.setAttribute('points',P(J.hp,J.kn,J.an,J.toe));
    q.na.setAttribute('points',P(J.nk,J.el,J.wr));
    q.head.setAttribute('cx',J.hd[0].toFixed(1));q.head.setAttribute('cy',J.hd[1].toFixed(1));
    if(q.plate){for(const n of['plate','pdot']){q[n].setAttribute('cx',J.wr[0].toFixed(1));q[n].setAttribute('cy',J.wr[1].toFixed(1))}}
    if(q.bt){const x1=J.nk[0]-30,x2=J.hp[0]+36,y=J.hp[1]+8;q.bt.setAttribute('x',x1);q.bt.setAttribute('y',y);q.bt.setAttribute('width',x2-x1);q.bt.setAttribute('height',9);
      q.l1.setAttribute('x1',x1+14);q.l1.setAttribute('x2',x1+14);q.l1.setAttribute('y1',y+9);q.l1.setAttribute('y2',FLOOR);
      q.l2.setAttribute('x1',x2-14);q.l2.setAttribute('x2',x2-14);q.l2.setAttribute('y1',y+9);q.l2.setAttribute('y2',FLOOR)}
    const f=ex.focus;let c;
    if(f==='chest')c=lp(J.nk,J.hp,.28);else if(f==='back')c=lp(J.nk,J.hp,.42);else if(f==='core')c=lp(J.nk,J.hp,.78);
    else if(f==='legs')c=lp(J.hp,J.kn,.55);else if(f==='shoulders')c=J.nk;else c=lp(J.nk,J.el,.7);
    q.focus.setAttribute('cx',c[0].toFixed(1));q.focus.setAttribute('cy',c[1].toFixed(1));
    if(r.label!==this.lab){this.lab=r.label;this.onLabel&&this.onLabel(r.label)}
    const reps=Math.floor(el/cyc);if(reps!==this.reps){this.reps=reps;this.onRep&&this.onRep(reps)}
  }
  step(dt){if(!this.playing||!this.vis)return;this.el+=dt*this.speed;this.draw(this.el)}
  reset(){this.el=0;this.reps=0;this.lab=null;this.draw(0)}
  destroy(){figs.delete(this);this.svg._fig=null}
}
const lp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
let lastT=performance.now();
(function loop(now){const dt=Math.min(64,now-lastT);lastT=now;if(!document.hidden)for(const f of figs)f.step(dt);requestAnimationFrame(loop)})(lastT);
const figIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.target._fig)e.target._fig.vis=e.isIntersecting}),{rootMargin:'100px'});

