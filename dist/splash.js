// The opening scene is part of index.html, so it shows before any script or
// stylesheet has arrived. It lifts once the first screen has its pictures.
const longest=7000;
function pictures(root){
 const urls=new Set();
 for(const img of root.querySelectorAll('img'))if(img.loading!=='lazy'&&img.src)urls.add(img.src);
 for(const el of root.querySelectorAll('.setup-page,.cover,.fair-icon'))for(const [,u] of getComputedStyle(el).backgroundImage.matchAll(/url\("([^"]+)"\)/g))urls.add(u);
 return [...urls];
}
export async function liftSplash(root){
 const el=document.querySelector('#chao');if(!el)return;
 const bar=el.querySelector('i'),urls=pictures(root);let n=0;
 const step=()=>{bar.style.animation='none';bar.style.transform=`scaleX(${.6+.4*(urls.length?n/urls.length:1)})`;};
 step();
 const load=u=>new Promise(done=>{const img=new Image();img.onload=img.onerror=()=>{n++;step();done();};img.src=u;});
 await Promise.race([Promise.all(urls.map(load)),new Promise(done=>setTimeout(done,longest))]);
 // Two frames let the village draw once behind the curtain.
 await new Promise(done=>document.hidden?done():requestAnimationFrame(()=>requestAnimationFrame(done)));
 clearTimeout(window.chaoTimer);el.classList.add('done');
 const away=()=>el.remove();
 if(el.animate)el.animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'}).finished.then(away,away);else away();
}
