"use strict";
// Путеводитель читает текущее состояние города. Собственного сохранения нет.
const ValleyCity=(()=>{
 function guide(){
   const buildings=Object.keys(ECON.town).filter(k=>bLvl(k)>0);
   const options=buildings.map(k=>'<option value="'+k+'">'+esc(ECON.town[k].n)+' · ур. '+bLvl(k)+'</option>').join('');
   return '<div class="vguide"><button data-overview type="button">Вся карта</button><select aria-label="Перейти к постройке"><option value="">Мои здания · '+buildings.length+'</option><option value="plot">Участок</option><option value="mosque">Мечеть</option>'+options+'</select></div><div class="vstop" aria-live="polite"></div>';
 }
 document.addEventListener('change',e=>{
   if(!e.target.matches('.vguide select'))return;
   const k=e.target.value;if(!k)return;
   const dest=e.target.parentNode.nextElementSibling;
   TownMap.fly(k);
   dest.innerHTML='<button class="btn" data-act="twn" data-t="'+k+'">Открыть · '+esc(e.target.selectedOptions[0].textContent)+'</button>';
 });
 document.addEventListener('click',e=>{
   if(!e.target.matches('[data-overview]'))return;
   TownMap.overview();const row=e.target.parentNode;row.querySelector('select').value='';row.nextElementSibling.replaceChildren();
 });
 function light(ctx,w,h,ph){
   if(ph==='day')return;
   const g=ctx.createLinearGradient(0,0,w,h);
   g.addColorStop(0,ph==='night'?'#557ac42b':ph==='evening'?'#ff9b423b':'#ffdd8a38');
   g.addColorStop(.54,'transparent');g.addColorStop(1,'#0c294f27');
   ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 }
 return {guide,light};
})();

// Панорама района связывает характерные места с объектами экономической карты.
const Panorama=(()=>{
 let scale=1;
 function mount(main){
   const map=main.querySelector('#townwrap')?.parentElement;
   if(!map||townBuild||townMove||townFull)return;
   const box=document.createElement('section'),level=cityLvl();
   box.className='vista '+curPhase();
   box.innerHTML='<div class="vistaWorld"><img src="city.jpg" alt="Долина с мечетью и торговой площадью"><button data-act="twn" data-t="mosque">Мечеть</button><button data-act="twn" data-t="shop">Лавка</button><a href="#plot">Участок</a></div><div class="vistaTop"><button data-map>К карте ↓</button><span>'+CITY.names[level-1]+' · ур. '+level+'</span></div><div class="vistaZoom"><button aria-label="Приблизить панораму">+</button><button aria-label="Отдалить панораму">−</button></div>';
   map.before(box);
   const world=box.firstElementChild;
   let x=0,y=0,drag=null,dist=0;
   function update(){
     const clamp=(v,len)=>Math.max(-len*(scale-1)/2,Math.min(v,len*(scale-1)/2));
     x=clamp(x,box.clientWidth);y=clamp(y,box.clientHeight);
     world.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
     world.style.setProperty('--pin',1/scale);world.style.touchAction=scale>1?'none':'pan-y';
   }
   update();
   box.querySelector('[data-map]').onclick=()=>map.scrollIntoView({block:'start'});
   box.querySelector('.vistaZoom').onclick=e=>{if(e.target.tagName!=='BUTTON')return;scale=Math.max(1,Math.min(3,scale+(e.target.innerText==='+'?.5:-.5)));update()};
   world.onpointerdown=e=>{if(scale<=1||e.target.closest('a,button'))return;world.setPointerCapture(e.pointerId);drag=[e.clientX-x,e.clientY-y];world.classList.add('drag')};
   world.onpointermove=e=>{if(!drag)return;x=e.clientX-drag[0];y=e.clientY-drag[1];update()};
   world.onlostpointercapture=()=>{drag=null;world.classList.remove('drag')};
 }
 return {mount};
})();
