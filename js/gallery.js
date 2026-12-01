/* Gym gallery. EDIT ME: replace files in /gallery and update this list.
   type: 'image' | 'video'   src: file path   poster: thumbnail for videos   home: true = shown on the home page (keep 5) */
const GALLERY=[
 {type:'image',src:'gallery/GymInterface.jpeg',title:'OutSide View',home:true},
 {type:'video',src:'gallery/Video1.mp4',poster:'gallery/video1.png',title:'Training session',home:true},
 {type:'image',src:'gallery/image1.jpeg',title:'Cardio floor',home:true},
 {type:'video',src:'gallery/Video2.mp4',poster:'gallery/video2.png',title:'Floor tour',home:true},
 {type:'image',src:'gallery/photo-3.jpg',title:'Squat racks',home:true},
 {type:'image',src:'gallery/photo-4.jpg',title:'Functional area'},
 {type:'video',src:'gallery/Video-3.mp4',poster:'gallery/video-3.jpg',title:'Heavy lifts'},
 {type:'image',src:'gallery/photo-5.jpg',title:'Dumbbell wall'},
 {type:'image',src:'gallery/photo-6.jpg',title:'Stretch corner'},
 {type:'image',src:'gallery/photo-7.jpg',title:'Cable machines'},
 {type:'image',src:'gallery/photo-8.jpg',title:'Battle ropes'},
 {type:'image',src:'gallery/photo-9.jpg',title:'Treadmill row'},
 {type:'video',src:'gallery/Video-4.mp4',poster:'gallery/video-4.jpg',title:'Workout flow'},
 {type:'image',src:'gallery/photo-10.jpg',title:'Bench press area'},
 {type:'image',src:'gallery/photo-11.jpg',title:'Leg press'},
 {type:'video',src:'gallery/Video-5.mp4',poster:'gallery/video-5.jpg',title:'Group class'},
 {type:'image',src:'gallery/photo-12.jpg',title:'Locker room'}
];
(function(){
  const grid=document.getElementById('galGrid');if(!grid)return;
  const all=grid.dataset.all==='1';
  const list=all?GALLERY:GALLERY.filter(g=>g.home).slice(0,5);
  const play='<span class="gal-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';
  grid.innerHTML=list.map((g,i)=>`<button type="button" class="gal-item rv" data-i="${GALLERY.indexOf(g)}" style="--d:${i*80}ms" aria-label="${g.type==='video'?'Play video: ':'View photo: '}${g.title}">
    <img src="${g.type==='video'?g.poster:g.src}" alt="${g.title}" loading="lazy">${g.type==='video'?play:''}
    <span class="gal-cap">${g.title}</span></button>`).join('');
  const lb=document.createElement('div');lb.className='gal-lb';lb.hidden=true;
  lb.innerHTML='<button class="gal-x" aria-label="Close">✕</button><button class="gal-nav prev" aria-label="Previous">‹</button><div class="gal-stage"></div><button class="gal-nav next" aria-label="Next">›</button>';
  document.body.appendChild(lb);
  const stage=lb.querySelector('.gal-stage');let cur=0;
  function show(i){cur=(i+GALLERY.length)%GALLERY.length;const g=GALLERY[cur];
    stage.innerHTML=g.type==='video'?`<video src="${g.src}" poster="${g.poster}" controls autoplay playsinline loop></video>`:`<img src="${g.src}" alt="${g.title}">`;}
  function close(){lb.classList.remove('on');stage.innerHTML='';document.body.style.overflow='';setTimeout(()=>lb.hidden=true,250)}
  grid.addEventListener('click',e=>{const b=e.target.closest('.gal-item');if(!b)return;lb.hidden=false;document.body.style.overflow='hidden';show(+b.dataset.i);requestAnimationFrame(()=>lb.classList.add('on'))});
  lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('.gal-x'))close();else if(e.target.closest('.prev'))show(cur-1);else if(e.target.closest('.next'))show(cur+1)});
  document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  if(all&&!('IntersectionObserver' in window))grid.querySelectorAll('.rv').forEach(el=>el.classList.add('in'));
})();
