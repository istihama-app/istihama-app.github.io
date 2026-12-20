"use strict";
// Навигация только по публичным названиям функций. Содержимое записей не индексируется.
const Valley=(()=>{
 const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const scroll=el=>el?.scrollIntoView({block:'start',behavior:motion()?'smooth':'instant'});
 function catalog(){
   const links=VIEWS.filter(x=>!['tools','path'].includes(x.id)&&(x.id!=='plan'||planOn())).map(x=>[x.n,x.id,'','Разделы']);
   for(const [id,title] of Object.entries(TOOL_N)){
     if(id==='timer'||id==='familyTree'||id==='tasbih'||(unl()<2&&['qibla','cal'].includes(id)))continue;
     const dest=['namaz','cal','qibla'].includes(id)?'tools':'path';
     links.push([title,dest,id,AX[TOOL_AX[id]]?.n||'Инструменты']);
   }
   if(view==='today'&&visibleG('quick'))links.unshift(['Быстрая запись','today','quick','Действия']);
   return links.filter(x=>viewOpen(x[1]));
 }
 function finder(){
   const dlg=document.createElement('dialog'),links=catalog();
   dlg.className='finder';dlg.setAttribute('aria-label','Перейти в раздел');
   dlg.innerHTML='<header><input type="search" placeholder="Найти раздел…" aria-label="Поиск по разделам" autofocus><button type="button" aria-label="Закрыть">×</button></header><section></section>';
   const field=dlg.querySelector('input'), list=dlg.querySelector('section');
   const norm=s=>s.toLowerCase().replaceAll('ё','е').trim();
   const fill=()=>{
     list.innerHTML=links.map(([title,v,k,group],i)=>norm(title+' '+group).includes(norm(field.value))?
       '<button data-link="'+i+'">'+esc(title)+'<small>'+group+' ›</small></button>':'').join('')||'<p>Такого раздела нет. Попробуй другое название.</p>';
     list.scrollTop=0;
   };
   field.oninput=fill;field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();list.querySelector('button')?.click()}};
   dlg.querySelector('header button').onclick=()=>dlg.close();
   list.onclick=e=>{
     const b=e.target.closest('[data-link]');if(!b)return;
     const [,v,k]=links[b.dataset.link];dlg.close();
     if(k==='quick'){gxAction('quick');return}
     if(v===view&&!k){window.scrollTo(0,0);return}
     if(v==='path')pathTab=k;
     if(v==='tools')toolTab=k;
     gxScroll[v]=0;
     if(view===v){render();window.scrollTo(0,0)}else location.hash=v;
   };
   dlg.onclose=()=>dlg.remove();fill();document.body.append(dlg);dlg.showModal();
 }
 function mount(main,route){
   main.dataset.page=route;
   const top=main.querySelector('.top');
   if(top){
     top.querySelectorAll('a[href="#setup"]').forEach(a=>a.setAttribute('aria-label','Настройки'));
     const b=document.createElement('button');b.className='findBtn';b.type='button';
     b.setAttribute('aria-label','Найти раздел');b.title='Найти раздел';
     b.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><circle cx="10" cy="10" r="6.8"/><path d="M15 15L21 21" stroke-linecap="round"/></svg>';
     b.onclick=finder;top.append(b);
   }
   document.querySelectorAll('#side a.on,#bnav a.on').forEach(a=>a.setAttribute('aria-current','page'));
   if(route==='town'){
     const map=main.querySelector('#townwrap')?.parentElement,strip=main.querySelector('.daystrip');
     if(map&&strip&&!townBuild&&!townMove)strip.before(map);
   }
   if(['setup','plan','path','tools','stats','week','year','more','home','tree','plot','way'].includes(route)){
     const heads=[...main.querySelectorAll('.card > h2, .card > summary, .card > .rhead > b:first-child')].filter(el=>!el.closest('details:not([open]) .card')&&el.textContent.trim());
     if(heads.length>=3&&top){
       const nav=document.createElement('select');nav.className='chapter';nav.setAttribute('aria-label','Перейти к блоку');
       nav.add(new Option('К разделу на странице…',''));
       heads.forEach((h,i)=>nav.add(new Option((i+1)+' · '+h.textContent.trim().slice(0,52),String(i))));
       nav.onchange=()=>{const el=heads[nav.value];nav.value='';if(!el)return;
         const box=el.closest('.card');if(box.matches('details'))box.open=true;
         box.tabIndex=-1;box.focus({preventScroll:true});scroll(box)};
       const tabs=main.querySelector(':scope > .gtabs');(tabs||top).after(nav);
     }
   }
 }

 // Дни без записей не приравниваем к нулю. Считаем закрытые задачи без весов.
 function rhythm(list,axis){
   const dates=list.slice(-28), rows=dates.map(d=>{
     const k=key(d),day=getDay(k),its=countedItems(k).filter(i=>!axis||i.ax===axis);
     const n=day&&its.length?its.filter(i=>itemVal(day,i.id)>=1).length:null;
     return {d,k,n,total:its.length};
   });
   const bars=rows.map(({d,k,n,total})=>{
     const name=fmtD(d)+' · '+(n==null?'нет данных':n+' из '+total);
     return '<button data-valley-day="'+k+'" title="'+name+'" aria-label="'+name+'"><span style="height:'+(n===null?0:Math.max(4,n/total*100))+'%"></span><small>'+d.getDate()+'</small></button>';
   }).join('');
   return '<section class="rhythm axis-'+(axis||'none')+'"><b>Задачи по дням</b><div class="tiny muted">'+fmtD(dates[0])+' — '+fmtD(dates.at(-1))+' · без весов</div><div class="spark">'+bars+'</div><small>Нажми на дату, чтобы открыть день</small></section>';
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-valley-day]');
   if(!b)return;
   const d=parse(b.dataset.valleyDay);if(!(d<=today()))return;
   viewDate=d;gxScroll.today=0;location.hash='today';
 });
 return {mount,rhythm};
})();
