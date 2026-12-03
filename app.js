const $=id=>document.getElementById(id);
const scene=$('gift-scene'),gift=$('gift'),reveal=$('reveal'),letter=$('letter'),music=$('music');
let opening=false,opened=false,openTimer=null,musicWanted=false,muted=false,unlocked=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

function syncMusic(){
 const playing=!music.paused&&!music.muted;
 $('music-toggle').setAttribute('aria-pressed',String(playing));
 $('music-toggle').setAttribute('aria-label',playing?'Tắt nhạc Love':'Bật nhạc Love');
 $('music-toggle').firstElementChild.textContent=playing?'♫':'♪';
}
async function playMusic(){if(!musicWanted||muted)return;try{music.muted=false;await music.play()}catch{}syncMusic()}
music.volume=.7;music.loop=true;
music.addEventListener('play',syncMusic);music.addEventListener('pause',syncMusic);
$('unlock-heart').addEventListener('click',()=>{
 if(unlocked)return;unlocked=true;musicWanted=true;playMusic();
 $('unlock-heart').disabled=true;$('entrance').classList.add('unlocking');
 $('entrance-note').textContent='Mở được rồi… em bé coi chừng nha!';
 setTimeout(()=>{$('snow-throw').hidden=false},reduced?0:450);
 setTimeout(()=>{
  $('entrance').hidden=true;$('gift-content').hidden=false;$('music-toggle').hidden=false;
  gift.focus({preventScroll:true});
 },reduced?350:1750);
 setTimeout(()=>{$('snow-throw').hidden=true},reduced?700:3200);
});
$('music-toggle').addEventListener('click',async()=>{
 if(music.paused){muted=false;musicWanted=true;await playMusic()}
 else{muted=!muted;music.muted=muted;syncMusic()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!music.paused)music.pause()}else playMusic()});

function sparkleBurst(){
 if(reduced)return;
 for(let i=0;i<24;i++){
  const sparkle=document.createElement('span');sparkle.className='spark';sparkle.textContent=i%3?'✧':'♡';
  sparkle.style.left=`${45+Math.random()*10}%`;sparkle.style.top=`${45+Math.random()*12}%`;
  sparkle.style.setProperty('--x',`${(Math.random()-.5)*310}px`);sparkle.style.setProperty('--y',`${-50-Math.random()*240}px`);
  sparkle.style.animationDelay=`${Math.random()*.25}s`;$('sparkles').appendChild(sparkle);
  sparkle.addEventListener('animationend',()=>sparkle.remove(),{once:true});
 }
}
function openGift(){
 if(opening||opened)return;opening=true;gift.disabled=true;gift.setAttribute('aria-expanded','true');reveal.hidden=false;
 scene.classList.add('unwrapping');sparkleBurst();
 $('headline').innerHTML='Ôm em qua<br>mùa đông.';$('subtitle').textContent='Một chiếc áo mềm. Một tấm thiệp thương em.';
 openTimer=setTimeout(()=>{opening=false;opened=true;scene.classList.add('opened');scene.classList.remove('unwrapping');$('rewrap').hidden=false;$('read-letter').focus({preventScroll:true})},reduced?0:1400);
}
gift.addEventListener('click',openGift);
$('read-letter').addEventListener('click',()=>{if(!letter.open){letter.showModal();sparkleBurst()}});
$('close-letter').addEventListener('click',()=>letter.close());
letter.addEventListener('click',event=>{if(event.target===letter){const rect=letter.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)letter.close()}});
$('rewrap').addEventListener('click',()=>{
 clearTimeout(openTimer);if(letter.open)letter.close();opening=opened=false;scene.classList.remove('unwrapping','opened');reveal.hidden=true;gift.disabled=false;gift.setAttribute('aria-expanded','false');$('rewrap').hidden=true;
 $('headline').innerHTML='Một chiếc ôm,<br>gửi vào mùa đông.';$('subtitle').textContent='Món quà nhỏ, gói bằng thật nhiều nhớ thương.';gift.focus({preventScroll:true});
});

const canvas=$('snow'),ctx=canvas.getContext('2d');
let width=innerWidth,height=innerHeight;
const flakes=Array.from({length:innerWidth<600?65:110},(_,i)=>({x:Math.random(),y:Math.random(),speed:.018+Math.random()*.045,r:i%9===0?4.5+Math.random()*2:1+Math.random()*1.9,phase:Math.random()*6.28,alpha:.3+Math.random()*.6}));
function resize(){width=innerWidth;height=innerHeight;const d=Math.min(devicePixelRatio,1.7);canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);ctx.setTransform(d,0,0,d,0,0)}
function draw(now){
 const time=now/1000*(reduced?.2:1);ctx.clearRect(0,0,width,height);ctx.fillStyle='#fff';ctx.strokeStyle='#fff';
 for(const f of flakes){const x=((f.x+Math.sin(time*.3+f.phase)*.035+1)%1)*width,y=((f.y+time*f.speed)%1)*(height+20)-10;ctx.globalAlpha=f.alpha;
  if(f.r>4.5){ctx.save();ctx.translate(x,y);ctx.rotate(time*.12+f.phase);ctx.lineWidth=.85;for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,f.r);ctx.moveTo(0,f.r*.6);ctx.lineTo(-f.r*.3,f.r*.8);ctx.stroke()}ctx.restore()}
  else{ctx.beginPath();ctx.arc(x,y,f.r,0,Math.PI*2);ctx.fill()}
 }ctx.globalAlpha=1;requestAnimationFrame(draw);
}
resize();addEventListener('resize',resize);requestAnimationFrame(draw);
