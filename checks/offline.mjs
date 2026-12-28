import {releases} from '../dist/releases.js';
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

// The source runs from dist. The build passes site to index the bundled copy.
const root=process.argv.slice(2).find(a=>!a.startsWith('--'))||'dist';
const path=root+'/offline.js',src=readFileSync(path,'utf8');
const files=readdirSync(root,{recursive:true,withFileTypes:true})
 .filter(f=>f.isFile())
 .map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/')).filter(file=>file!==path).sort();
const hashes=Object.fromEntries(files.map(file=>[
 file.slice(root.length+1),'sha256-'+createHash('sha256').update(readFileSync(file)).digest('base64')
]));
// Changing only the worker must also produce a separate installation cache.
const template=src.replace(/const version=[\s\S]*?const scope=/,'const scope=');
const index=JSON.stringify(hashes,null,1);
const version=createHash('sha256').update(template).update(index).digest('hex').slice(0,16);
const result=template.replace('const scope=',()=>
 "const version='"+version+"';\nconst release="+JSON.stringify(releases[0])+";\nconst assets="+index+";\nconst scope=");
if(process.argv.includes('--check')){
 if(result!==src)throw Error('Run node checks/offline.mjs to refresh the offline cache.');
}else writeFileSync(path,result);
