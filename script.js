// Нахил картки та магнітна кнопка
const tilt=document.querySelector('.tilt'), area=document.querySelector('.perspective'), magnet=document.querySelector('.magnet'), btn=magnet.querySelector('button');
function relative(e,el){const r=el.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5};}
area.addEventListener('pointermove',e=>{const {x,y}=relative(e,area);tilt.style.transform=`rotateX(${-y*35}deg) rotateY(${x*35}deg)`});
magnet.addEventListener('pointermove',e=>{const {x,y}=relative(e,magnet);btn.style.transform=`translate(${x*70}px,${y*55}px)`});
for(const [el,target] of [[area,tilt],[magnet,btn]])for(const event of ['pointerleave','pointercancel','pointerup'])el.addEventListener(event,()=>target.style.transform='');
btn.addEventListener('click',()=>{btn.textContent='Працює ✓';setTimeout(()=>btn.textContent='Натисни ↗',1000)});
// Підсвічування
const spot=document.querySelector('.spot');spot.addEventListener('pointermove',e=>{const {x,y}=relative(e,spot);spot.style.setProperty('--x',`${(x+.5)*100}%`);spot.style.setProperty('--y',`${(y+.5)*100}%`)});
// Частинки Canvas
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');let w,h,points=[],pointer=null;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){w=canvas.clientWidth;h=canvas.clientHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);points=Array.from({length:45},()=>({x:Math.random()*w,y:Math.random()*h,vx:Math.random()-.5,vy:Math.random()-.5}));}
new ResizeObserver(resize).observe(canvas);resize();canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top}});for(const event of ['pointerleave','pointerup','pointercancel'])canvas.addEventListener(event,()=>pointer=null);
function frame(){ctx.clearRect(0,0,w,h);for(const p of points){if(!reduced){p.x+=p.vx;p.y+=p.vy;if(pointer){const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy);if(d<75&&d>0){p.x+=dx/d*1.5;p.y+=dy/d*1.5}}if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;p.x=Math.max(0,Math.min(w,p.x));p.y=Math.max(0,Math.min(h,p.y));}ctx.fillStyle='#c9fa76';ctx.beginPath();ctx.arc(p.x,p.y,2,0,Math.PI*2);ctx.fill();for(const q of points){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<65){ctx.strokeStyle=`rgba(201,250,118,${(1-d/65)*.2})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}}requestAnimationFrame(frame)}frame();
// Поява елемента під час прокручування
const reveal=document.querySelector('.reveal');new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)reveal.classList.add('visible')},{threshold:.4}).observe(reveal);document.querySelector('#replay').addEventListener('click',()=>{reveal.classList.remove('visible');setTimeout(()=>reveal.classList.add('visible'),850)});
