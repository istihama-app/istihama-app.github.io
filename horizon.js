"use strict";
const Horizon=(()=>{
 const symbol=a=>a==='spirit'?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22V12Q2 12 2 3Q12 3 12 12M12 16Q12 6 22 6Q22 16 12 16"/></svg>':ic(AXI[a]);
 function circles(values,items){
   return '<div class="orbits">'+AXO.map(a=>{
     const v=pct(values[a]),row=items?.[a];
     return '<button data-orbit="'+a+'" aria-label="'+AX[a].n+' · выполнение задач '+v+'%"><span><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="31"/><circle pathLength="100" cx="36" cy="36" r="31" style="opacity:'+(v?1:0)+'" stroke-dasharray="'+v+' 100"/></svg>'+symbol(a)+'</span>'+AX[a].n+'<b>'+(row?row:v+'%')+'</b></button>';
   }).join('')+'</div>';
 }
 function next(){
   const n=prNext();
   return '<span>'+ic('mosque')+'</span><div>'+(n.tom?'Завтра':'Следующий намаз')+'<strong>'+PR_N[n.id]+'</strong></div><b>'+hm(n.at)+'</b> ›';
 }
 function dashboard(day){
   const p=pct(dayScore(day));
   const legend=AXO.map(a=>{
     const v=day?pct(axisScore(day,a)):0;
     return `<button type="button" class="axis-${a}" data-orbit="${a}" aria-label="${AX[a].n} · задачи выполнены на ${v}%">
       <span class="dot"></span><span class="ln">${AX[a].n}</span>
       <span class="bar"><i style="width:${v}%"></i></span><b>${v}%</b>
     </button>`;
   }).join('');
   return `<div class="sumday"><span>Прогресс дня</span><strong>${p}%</strong><i><em style="width:${p}%"></em></i></div>
     <div class="rings">${ringsSVG(day)}<div class="legend">${legend}</div></div>`;
 }
 function faith(){
   const k=key(today()),day=getDay(k),K=khG(),pt=prayTimes(today());
   return '<section class="folio"><h2>'+ic('crescent')+' Вера</h2><p>'+hijTxt(today())+'</p><div class="faithcols"><div><a href="#tools" data-act="gotool" data-t="namaz">Намаз ›</a>'+
   PRAYERS.map((name,j)=>{
     const mark=prayerMark(day,j),skip=cycleMask(k)&(1<<j);
     return '<button data-fpray="'+j+'" '+(skip?'disabled':'')+' aria-label="'+name+' · '+(skip?'не требуется':['нет отметки','вовремя','восполнен'][mark])+'"><i class="fp'+(skip?0:mark)+'">'+(skip?'–':mark?'✓':'')+'</i>'+name+'<small>'+hm(pt[PR5[j]])+'</small></button>';
   }).join('')+'</div><a data-act="ptab" data-t="khatm" href="#path">Коран ›<svg viewBox="0 0 160 110" aria-hidden="true"><ellipse cx="80" cy="96" rx="66" ry="5" fill="#72361122"/><path fill="#89481f" stroke="#542f17" stroke-width="3" d="M12 44L119 95L131 90L22 40ZM148 44L41 95L29 90L138 40Z"/><path fill="#b78138" stroke="#694423" stroke-width="2" d="M7 52L22 20L80 41L138 20L153 52L80 78Z"/><path fill="#fff5df" stroke="#c79859" stroke-width="2" d="M11 47L26 12Q58 13 80 38Q102 13 134 12L149 47Q113 50 80 71Q47 50 11 47Z"/><path stroke="#b48b52" fill="none" d="M80 38V71M21 42L30 20Q57 22 73 40L71 58Q44 43 21 42ZM139 42L130 20Q103 22 87 40L89 58Q116 43 139 42Z"/></svg><small>Прочитано</small><strong>'+K.p+' / '+QP+'</strong><progress max="'+QP+'" value="'+K.p+'"></progress><small>Джуз '+juzOf(Math.max(1,K.p))+' из 30</small></a></div></section>';
 }
 function chart(c){
   const step=Math.ceil(c.list.length/12),points=[];
   for(let i=0;i<c.n;i+=step){
     const rows=c.days.slice(i,i+step).filter(Boolean);
     points.push({label:fmtD(c.list[i]),v:AXO.map(a=>rows.length?rows.reduce((s,d)=>s+axisScore(d,a),0)/rows.length:null)});
   }
   const lines=AXO.map((a,i)=>{
     let path='',move=true,dots='';
     points.forEach((p,j)=>{
       if(p.v[i]===null){move=true;return}
       const x=34+j*292/Math.max(1,points.length-1),y=112-p.v[i]*100;
       path+=(move?'M':'L')+x+' '+y;move=false;
       dots+='<circle cx="'+x+'" cy="'+y+'" r="2.7"><title>'+AX[a].n+' · '+p.label+' · '+pct(p.v[i])+'%</title></circle>';
     });
     return '<g data-line="'+a+'"><path stroke="currentColor" stroke-width="2" fill="none" d="'+path+'"/>'+dots+'</g>';
   }).join('');
   return '<section class="observatory"><h2>Четыре опоры</h2>'+circles(c.ax)+'<div class="muted">Среднее за период · выбери опору для сравнения</div><h3>Динамика задач</h3><svg viewBox="0 0 336 123" role="img" aria-label="Динамика по дням с записями">'+[0,50,100].map(v=>'<text x="0" y="'+(116-v)+'" fill="#c6dcd5" font-size="11">'+v+'%</text><path d="M32 '+(112-v)+'h298" stroke="#ffffff28"/>').join('')+lines+'</svg><footer>'+points[0].label+'<span>'+points.at(-1).label+'</span></footer><small>По дням с записями · интервал до '+step+' дн.</small></section>';
 }

 function mount(main,route){
   const hero=main.querySelector('.card.hero'),top=main.querySelector('.top');
   if(route==='today'&&hero&&top){
     const bar=main.querySelector('.datebar'),scene=document.createElement('section');
     scene.className='sunrise';top.before(scene);scene.append(top,bar);
     if(key(viewDate)===key(today()))scene.insertAdjacentHTML('beforeend','<a class="call" href="#tools" data-act="gotool" data-t="namaz">'+next()+'</a>');
   }
   if(route==='way'&&wayTab==='faith'){
     const tabs=main.querySelector('.waytabs');if(tabs)tabs.insertAdjacentHTML('afterend',faith());
   }
   if(route==='stats'){
     const chart=main.querySelector('.observatory'),period=main.querySelector('.datebar');
     if(chart&&period)period.after(chart);
   }
   if(route==='diary'){main.querySelector('#diaryLeaf')?.classList.add('paperPage');JournalMonth.attach(main)}
 }
 document.addEventListener('keydown',e=>{
   if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-act=axfold]')){
     e.preventDefault();
     const a=e.target.dataset.a;
     e.target.click();
     document.querySelector('.axcard.axis-'+a+' .axh')?.focus({preventScroll:true});
   }
 });
 document.addEventListener('click',e=>{
   const b=e.target.closest('[data-orbit],[data-fpray]');if(!b)return;
   if(b.hasAttribute('data-fpray')){
     const j=Number(b.dataset.fpray),k=key(today());if(cycleMask(k)&(1<<j))return;
     const day=ensureDay(k);day.p[j]=(prayerMark(day,j)+1)%3;save();render();return;
   }
   const a=b.dataset.orbit;
   if(view==='stats'){
     const chart=b.closest('.observatory'),selected=chart.dataset.active===a?'':a;
     chart.dataset.active=selected;
     chart.querySelectorAll('[data-line]').forEach(g=>g.style.opacity=!selected||g.dataset.line===selected?1:.13);
     chart.querySelectorAll('[data-orbit]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.orbit===selected));
   }else if(view==='today'){
     let dest=document.querySelector('.axcard.axis-'+a);
     if(dest?.classList.contains('folded')){dest.querySelector('.axh').click();dest=document.querySelector('.axcard.axis-'+a)}
     dest?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   }
 });
 function tick(){
   const link=document.querySelector('.sunrise .call');
   if(link&&key(viewDate)===key(today())){const html=next();if(link.dataset.content!==html){link.innerHTML=html;link.dataset.content=html}}
 }
 return {dashboard,chart,mount,tick};
})();

const JournalMonth=(()=>{
 function attach(main){
   const cover=main.querySelector('.diary-cover');
   if(!cover||!KEY)return;
   const box=document.createElement('details'),d=parse(diaryDate);
   let month=new Date(d.getFullYear(),d.getMonth(),1);
   box.className='monthBook';box.open=innerWidth>=1100;
   function paint(){
     const first=(month.getDay()+6)%7,days=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
     const title=month.toLocaleDateString('ru-RU',{year:'numeric',month:'long'});
     let html='<summary>Календарь · '+title+'</summary><header><button aria-label="Предыдущий месяц" data-turn="-1">‹</button><b>'+title+'</b><button aria-label="Следующий месяц" data-turn="1">›</button></header><div>';
     html+=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(n=>'<small>'+n+'</small>').join('')+'<i></i>'.repeat(first);
     for(let i=1;i<=days;i++){
       const date=addD(month,i-1),k=key(date),has=Boolean(S.diary[k]);
       html+='<button data-month-day="'+k+'" aria-label="'+fmtD(date)+(has?', есть запись':'')+'"'+(k===diaryDate?' aria-current="date"':'')+(has?' class="written"':'')+'>'+i+'</button>';
     }
     box.innerHTML=html+'</div><small>Точкой отмечены дни с записью</small>';
   }
   box.onclick=e=>{
     const b=e.target.closest('button');if(!b)return;
     if(b.dataset.turn){month.setMonth(month.getMonth()+Number(b.dataset.turn));paint()}
     if(b.dataset.monthDay){if(b.dataset.monthDay===diaryDate)box.open=innerWidth>=1100;else setDiaryDate(b.dataset.monthDay)}
   };
   paint();cover.before(box);
 }
 return {attach};
})();
