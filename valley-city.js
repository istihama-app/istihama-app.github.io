"use strict";
// Дополнительное освещение на карте города.
const ValleyCity=(()=>{
 function light(ctx,w,h,ph){
   if(ph==='day')return;
   const g=ctx.createLinearGradient(0,0,w,h);
   g.addColorStop(0,ph==='night'?'#557ac42b':ph==='evening'?'#ff9b423b':'#ffdd8a38');
   g.addColorStop(.54,'transparent');g.addColorStop(1,'#0c294f27');
   ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 }
 return {light};
})();
