(()=>{
 const byId=id=>document.getElementById(id),album=byId('memories');
 const slides=[...album.querySelectorAll('.memory-slide')];
 let index=0,timer=null,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,touchX=null;
 function stop(){clearInterval(timer);timer=null}
 function schedule(){stop();if(album.open&&playing&&!document.hidden)timer=setInterval(()=>show(index+1),4000)}
 function show(next){
  const previous=index;index=(next+slides.length)%slides.length;
  slides.forEach((slide,i)=>{slide.classList.toggle('active',i===index);slide.classList.toggle('leaving',i===previous&&previous!==index);slide.setAttribute('aria-hidden',String(i!==index))});
  byId('memory-count').textContent=`${String(index+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
 }
 function sync(){byId('memory-play').setAttribute('aria-pressed',String(playing));byId('memory-play').setAttribute('aria-label',playing?'Tạm dừng chuyển ảnh':'Tự động chuyển ảnh');byId('memory-play').textContent=playing?'Ⅱ':'▷';schedule()}
 function move(step){show(index+step);schedule()}
 byId('open-sweater').addEventListener('click',()=>{
  if(album.open)return;
  slides.forEach(slide=>{const image=slide.querySelector('img');if(!image.getAttribute('src'))image.src=image.dataset.src;slide.style.setProperty('--photo',`url("${image.dataset.src}")`)});
  show(0);album.showModal();sync();
 });
 byId('close-memories').addEventListener('click',()=>album.close());
 album.addEventListener('close',stop);
 album.addEventListener('click',event=>{if(event.target===album){const r=album.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)album.close()}});
 byId('memory-prev').addEventListener('click',()=>move(-1));byId('memory-next').addEventListener('click',()=>move(1));
 byId('memory-play').addEventListener('click',()=>{playing=!playing;sync()});
 album.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();move(event.key==='ArrowRight'?1:-1)}});
 byId('memory-stage').addEventListener('pointerdown',event=>{touchX=event.clientX});
 byId('memory-stage').addEventListener('pointerup',event=>{if(touchX!==null&&Math.abs(event.clientX-touchX)>40)move(event.clientX<touchX?1:-1);touchX=null});
 byId('memory-stage').addEventListener('pointercancel',()=>{touchX=null});
 document.addEventListener('visibilitychange',schedule);
})();
