/* Animações apenas em eventos explícitos; não observar renderizações do painel. */
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const play=(el,frames,options)=>{if(!reduced.matches&&el?.animate)return el.animate(frames,options)};
 const ease='cubic-bezier(.2,.7,.25,1)';
 const seen=new WeakSet();
 const observer=new MutationObserver(records=>{
   for(const r of records)for(const el of r.addedNodes){if(el.nodeType!==1||!el.matches('.toast')||seen.has(el))continue;seen.add(el);play(el,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:ease});setTimeout(()=>{if(el.isConnected)play(el,[{opacity:1},{opacity:0}],{duration:320,fill:'forwards'})},3650)}
 });
 observer.observe(document.body,{childList:true});
 for(const dialog of document.querySelectorAll('dialog')){
   new MutationObserver(()=>{if(dialog.open)play(dialog,[{opacity:0,transform:'translateY(7px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:300,easing:ease})}).observe(dialog,{attributes:true,attributeFilter:['open']});
 }
 document.addEventListener('change',e=>{
   if(e.target.matches('.note-swatch input'))play(e.target.nextElementSibling,[{scale:'1'},{scale:'1.12'},{scale:'1'}],{duration:420,easing:ease});
 },true);
 const ring=document.getElementById('ringPanel');
 if(ring)new MutationObserver(()=>{if(!ring.hidden)play(ring,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:ease})}).observe(ring,{attributes:true,attributeFilter:['hidden']});
})();
