// Bundle dist into site for release. dist stays readable and runs on its own.
// Games are split out and only load when a child opens the fair.
import {build,transform} from 'esbuild';
import {cpSync,readFileSync,readdirSync,rmSync,writeFileSync,statSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const from='dist',to='site';
rmSync(to,{recursive:true,force:true});
cpSync(from,to,{recursive:true,filter:p=>p===from||!/^dist[\\/][^\\/]+\.(js|css)$/.test(p)});
const result=await build({
 entryPoints:[from+'/app.js'],bundle:true,splitting:true,format:'esm',minify:true,
 // Chunks stay beside index.html because modules resolve assets from their own URL.
 outdir:to,entryNames:'[name]',chunkNames:'part-[hash]',target:['es2022','safari15.4'],
 legalComments:'none',metafile:true,logLevel:'warning'
});
let html=readFileSync(from+'/index.html','utf8');
const sheets=[...html.matchAll(/ *<link rel="stylesheet" href="\.\/([^"]+)">\n/g)];
const css=sheets.map(m=>readFileSync(from+'/'+m[1],'utf8')).join('\n');
writeFileSync(to+'/style.css',(await transform(css,{loader:'css',minify:true,target:['safari15.4']})).code);
// Keep one stylesheet in place of the list, and fetch what app.js needs first
// at the same time as app.js itself.
const entry=Object.entries(result.metafile.outputs).find(([,o])=>o.entryPoint===from+'/app.js');
const first=entry[1].imports.filter(i=>i.kind==='import-statement').map(i=>i.path.slice(to.length+1));
const links=['<link rel="stylesheet" href="./style.css">','<link rel="modulepreload" href="./app.js">',...first.map(f=>'<link rel="modulepreload" href="./'+f+'">')];
html=html.replace(sheets[0][0],()=>links.map(l=>'  '+l+'\n').join(''));
for(const m of sheets.slice(1))html=html.replace(m[0],'');
writeFileSync(to+'/index.html',html);
writeFileSync(to+'/offline.js',readFileSync(from+'/offline.js'));
execFileSync(process.execPath,['checks/offline.mjs',to],{stdio:'inherit'});
execFileSync(process.execPath,['checks/offline.mjs',to,'--check'],{stdio:'inherit'});
const size=f=>Math.round(statSync(to+'/'+f).size/1024);
for(const f of readdirSync(to).filter(f=>/\.(js|css)$/.test(f)))console.log(String(size(f)).padStart(6)+' KB  '+f+(first.includes(f)||['app.js','style.css'].includes(f)?'  · tải ngay':''));
