// node tools/pictures.mjs <folder of the openmoji package>. Gathers the lesson pictures
// into dist/assets/hinh.svg, so every phone shows the same drawing. The shapes are
// OpenMoji (CC BY-SA 4.0); ink, line and colours are changed to match the village.
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
import {emoji,pictureId} from '../dist/pictures.js';
const from=process.argv[2];if(!from)throw Error('node tools/pictures.mjs <openmoji>');
const ink='#2b211c',tone={'#b1cc33':'#9bbf4d','#5c9e31':'#5c8a3f','#ea5a47':'#c33d27','#d22f27':'#a02c1c','#fcea2b':'#f2b632','#f1b31c':'#dd9226','#e27022':'#d9742b','#92d3f5':'#8fc6cf','#61b2e4':'#4f9fb5','#1e50a0':'#1f5a6b','#d0cfce':'#ddd0b4','#9b9b9a':'#a99c86','#3f3f3f':'#4a3a30','#fff':'#fffaf0','#ffffff':'#fffaf0','#a57939':'#b9743a','#6a462f':'#7a4a2b','#ffa7c0':'#f0a58f','#e67a94':'#d9695a','#b399c8':'#a98bb0','#8967aa':'#7d5f8c','#000':ink,'#000000':ink,black:ink,'#186648':'#3a6b45','#781e32':'#7a2a22'};
const used=new Set();
for(const f of readdirSync('dist').filter(f=>f.endsWith('.js')&&!['offline.js','releases.js','pictures.js'].includes(f)))for(const m of readFileSync('dist/'+f,'utf8').match(emoji)||[])used.add(m);
// Three toys the common pictures get wrong for a Vietnamese classroom.
const line=(b,w=2.8)=>`<g stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none">${b}</g>`;
const own={'🏞️':line('<path d="M6 64V30q8-14 16-10l4-8h20l4 8q10-4 16 10v34z" fill="#6b8f5a"/><path d="M25 20h22v36H25z" fill="#8fc6cf"/><path d="M31 24v28m5-24v30m6-34v26" stroke="#fffaf0"/><path d="M25 20v34m22-34v34"/><path d="M8 60q8-12 16-4 6-8 12 0 6-8 12 0 8-8 16 4v6H8z" fill="#fffaf0"/>'),
 '🍶':line('<path d="M30 8h12v10H30z" fill="#c33d27"/><path d="M31 18h10v6q12 8 12 20v18q0 4-4 4H23q-4 0-4-4V44q0-12 12-20z" fill="#fffaf0"/><path d="M20 40h32v22q0 3-3 3H23q-3 0-3-3z" fill="#f2b632" stroke="none"/><path d="M31 18h10v6q12 8 12 20v18q0 4-4 4H23q-4 0-4-4V44q0-12 12-20z"/><path d="M36 45q-8 9 0 13 8-4 0-13z" fill="#dd9226"/>'),
 '🏮':line('<path d="M36 8v9M30 60v6m6-6v9m6-9v6"/><ellipse cx="36" cy="38" rx="21" ry="18" fill="#c33d27"/><path d="M28 21q-9 17 0 34M44 21q9 17 0 34"/><path d="M27 16h18v6H27zm0 38h18v6H27z" fill="#f2b632"/>'),
 '🎡':line('<path d="M36 34v34" stroke-width="5"/>'+[0,90,180,270].map((a,i)=>`<path transform="rotate(${a} 36 30)" d="M36 30V8q18 2 18 14z" fill="${['#c33d27','#f2b632','#3fa287','#4f9fb5'][i]}"/>`).join('')+'<circle cx="36" cy="30" r="4" fill="#fffaf0"/>'),
 '🎠':line('<path d="M26 60 36 40l10 20z" fill="#1f5a6b"/><path d="M8 50 64 28" stroke-width="7"/><path d="M8 50 64 28" stroke="#f2b632" stroke-width="2.6"/><path d="M14 47V34m0 4h7M58 30V17m0 5h-7"/><circle cx="14" cy="29" r="6" fill="#f3c79a"/><circle cx="58" cy="12" r="6" fill="#f3c79a"/>')};
const missing=[],odd=new Set(),out=[];
for(const e of [...used].sort()){
 if(own[e]){out.push(`<symbol id="${pictureId(e)}" viewBox="2 2 68 68">${own[e]}</symbol>`);continue;}
 const code=[...e].map(c=>c.codePointAt(0).toString(16).toUpperCase()).join('-'),file=[code,code.replace(/-FE0F/g,''),code+'-FE0F'].map(c=>`${from}/color/svg/${c}.svg`).find(existsSync);
 if(!file){missing.push(e);continue;}
 let s=readFileSync(file,'utf8').replace(/<\?xml[^>]*>|<!--[\s\S]*?-->|<\/?svg[^>]*>|<(title|desc|metadata|defs)[\s\S]*?<\/\1>/g,'');
 const people=/200D|1F9D4|1F920|1F913|1F921|1F927|1F64B|1F442|1F443|1F9B6/.test(code);
 s=s.replace(/ (id|class|data-name|enable-background|xml:space|font-[a-z]+)="[^"]*"/g,'')
  .replace(/(fill|stroke|stop-color)="([^"]+)"/g,(m,k,v)=>{const c=v.toLowerCase();if(people&&k==='fill'&&(c==='#fcea2b'))return 'fill="#f3c79a"';if(c==='none')return m;if(!tone[c]&&!/^#f|^#d|^#e/.test(c))odd.add(v);return `${k}="${tone[c]||v}"`;})
  .replace(/(?<=fill=")#8fc6cf(?=")/g,c=>e==='🔵'?'#3d87b8':c)
  .replace(/style="[^"]*"/g,m=>m.replace(/#[0-9a-f]{3,6}/gi,c=>tone[c.toLowerCase()]||c))
  .replace(/stroke-width="([\d.]+)(px)?"/g,(m,n)=>`stroke-width="${+(n*1.4).toFixed(2)}"`)
  .replace(/(\d\.\d)\d+/g,'$1').replace(/\s+/g,' ').replace(/> </g,'><').replace(/<g>(\s*)<\/g>|<g\/>/g,'').trim();
 out.push(`<symbol id="${pictureId(e)}" viewBox="2 2 68 68" stroke-linejoin="round">${s}</symbol>`);
}
writeFileSync('dist/assets/hinh.svg','<svg xmlns="http://www.w3.org/2000/svg"><!-- Shapes: OpenMoji, openmoji.org, CC BY-SA 4.0. Recoloured for Làng Trạng, same licence. -->'+out.join('\n')+'</svg>');
console.log(out.length,'hình, thiếu:',missing.join(' ')||'không','· màu lạ:',[...odd].join(' '));
