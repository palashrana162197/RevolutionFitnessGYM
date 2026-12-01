/* =========================================================
   CHARACTER RIG — forward kinematics stick figure
   Angles: 0 = pointing down, 90 = forward, 180 = up, -90 = back
   ========================================================= */
const D2R=Math.PI/180,V=(a,l)=>[Math.sin(a*D2R)*l,Math.cos(a*D2R)*l],ad=(p,q)=>[p[0]+q[0],p[1]+q[1]];
const LEN={torso:60,ua:32,fa:30,th:44,sh:44,ft:14,hd:11,nk:8},FLOOR=225;
const KEYS=['t','h','ua','fa','th','sh','ft','ua2','fa2','th2','sh2','ft2','dy'];
const ease=u=>-(Math.cos(Math.PI*u)-1)/2;
function norm(f){const o={t:180,ua:0,fa:0,th:0,sh:0,ft:90,dy:0,...f};if(o.h==null)o.h=o.t;['ua','fa','th','sh','ft'].forEach(k=>{if(o[k+'2']==null)o[k+'2']=o[k]});return o}
function fk(p){
  const hp=[0,0],nk=ad(hp,V(p.t,LEN.torso)),hd=ad(nk,V(p.h,LEN.nk+LEN.hd));
  const el=ad(nk,V(p.ua,LEN.ua)),wr=ad(el,V(p.fa,LEN.fa));
  const kn=ad(hp,V(p.th,LEN.th)),an=ad(kn,V(p.sh,LEN.sh)),toe=ad(an,V(p.ft,LEN.ft));
  const el2=ad(nk,V(p.ua2,LEN.ua)),wr2=ad(el2,V(p.fa2,LEN.fa));
  const kn2=ad(hp,V(p.th2,LEN.th)),an2=ad(kn2,V(p.sh2,LEN.sh)),toe2=ad(an2,V(p.ft2,LEN.ft));
  return {hp,nk,hd,el,wr,kn,an,toe,el2,wr2,kn2,an2,toe2};
}
function solve(ex,p){
  const J=fk(p);let dx=0,dy=0;
  if(ex.anchor){const a=ex.anchor;dx=a.x-J[a.joint][0];dy=a.y-J[a.joint][1]}
  else{let m=-1e9;for(const n of ex.groundBy)m=Math.max(m,J[n][1]);dy=FLOOR-(ex.lift||0)-m;dx=ex.pin.x-J[ex.pin.joint][0]}
  dy+=p.dy||0;
  for(const k in J)J[k]=[J[k][0]+dx,J[k][1]+dy];
  return J;
}
function poseAt(ex,tm){
  const fr=ex._f,n=fr.length;let acc=0;
  for(let i=0;i<n;i++){
    const a=fr[i],b=fr[(i+1)%n],hold=a.hold||0,dur=ex.tempo*(a.dur||1);
    if(tm<acc+hold)return{pose:a,label:a.label};
    acc+=hold;
    if(tm<acc+dur){const u=ease((tm-acc)/dur),p={};for(const k of KEYS)p[k]=a[k]+(b[k]-a[k])*u;return{pose:p,label:b.label}}
    acc+=dur;
  }
  return{pose:fr[0],label:fr[0].label};
}

