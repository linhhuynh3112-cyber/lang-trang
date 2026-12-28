// CHROMIUM=… node tools/render-art.mjs. Draws every app icon and the fair covers from source.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {appIcon,mark} from '../dist/logo.js';
import {covers} from './cover-art.mjs';
import {day,tall,night,items,post,props,planets,requests,kitchen,garden,valley,pieces,lands} from './scene-art.mjs';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM}),page=await browser.newPage();
const draw=async(svg,w,h,type,file,alpha)=>{
 const data=await page.evaluate(async([svg,w,h,type,alpha])=>{
  const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ',`<svg width="${w*2}" height="${h*2}" `));await img.decode();
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,w,h);
  // Android only reads the shape of the small status icon, so light becomes opaque.
  if(alpha){const d=x.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){const l=(d.data[i]*.3+d.data[i+1]*.59+d.data[i+2]*.11)/255;d.data[i+3]=Math.round(d.data[i+3]*l);d.data[i]=d.data[i+1]=d.data[i+2]=255;}x.putImageData(d,0,0);}
  return c.toDataURL(type,.86).split(',')[1];
 },[svg,w,h,type,alpha]);
 writeFileSync(file,Buffer.from(data,'base64'));
};
// iOS turns see-through corners black, so app icons are plain RGB from a screenshot.
const icon=async(svg,n,file)=>{await page.setViewportSize({width:n,height:n});await page.setContent('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>'+svg);await page.screenshot({path:file});};
const a='dist/assets/';
for(const n of [32,180,192,512])await icon(appIcon(),n,a+'ba-sung-'+n+'.png');
await icon(appIcon(.8),512,a+'ba-sung-tron-512.png');
const flat=mark.replaceAll('fill="#2b211c"/>','fill="#fff"/>').replace(/stroke="#[0-9a-f]+"/g,'stroke="#000"').replace(/fill="#(?!2b211c)[0-9a-f]+"/g,'fill="#fff"').replace(/fill="#2b211c"/g,'fill="#000"');
await draw('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -4 496 496">'+flat+'</svg>',96,96,'image/png',a+'ba-sung-bao-96.png',true);
writeFileSync(a+'ba-sung.svg',appIcon());
for(const [id,svg] of Object.entries(covers))await draw(svg,320,200,'image/webp',a+'fest/'+id+'.webp');
await draw(day(),1672,941,'image/webp',a+'hoi/day.webp');await draw(tall(),941,1672,'image/webp',a+'hoi/tall.webp');
await draw(night(),1672,941,'image/webp',a+'hoi/night.webp');await draw(items(),660,660,'image/webp',a+'hoi/items.webp');
for(const [n,svg] of Object.entries(planets))writeFileSync(a+'hanh-tinh-'+n+'.svg',svg);
mkdirSync(a+'en',{recursive:true});
for(const [i,f] of post.entries())await draw(f(),941,1400,'image/webp',a+'en/noi-'+i+'.webp');
for(const [n,svg] of Object.entries(props))await draw(svg,320,320,'image/webp',a+'en/'+n+'.webp');
for(const [i,row] of requests.entries())for(const [j,f] of row.entries())await draw(f(),1536,337,'image/webp',a+'story-'+i+'-'+j+'.webp');
await draw(kitchen(),1440,810,'image/webp',a+'field-kitchen.webp');await draw(garden(),1440,810,'image/webp',a+'field-garden.webp');await draw(valley(),1254,1254,'image/webp',a+'voxel-valley.webp');
for(const [n,[w,h,svg]] of Object.entries(pieces))await draw(svg,w,h,'image/webp',a+'blocks/'+n+'.webp');
for(const [n,f] of Object.entries(lands))await draw(f(),438,438,'image/webp',a+n+'.webp');
await browser.close();
