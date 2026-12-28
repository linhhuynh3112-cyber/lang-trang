import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readdirSync,readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {teuLines,teuList} from '../dist/teu-lines.js';
import {draw,chainLine,chainNote} from '../dist/cheer.js';
import {spoken} from '../dist/voice-lines.js';
import {specialties} from '../dist/space-trade.js';
import {BUILDINGS} from '../dist/world.js';

test('Bé Tễu có giọng cho từng câu, câu ngắn vừa bong bóng và không chê bé',()=>{
 assert.equal(new Set(teuList.map(l=>l.text)).size,teuList.length);
 for(const l of teuList){
  assert.equal(spoken[l.id]?.[0],l.text,l.id);assert.ok(existsSync(new URL('../dist/assets/giong/'+l.id+'.mp3',import.meta.url)),l.id);
  assert.ok(l.text.length<=64,l.text);assert.doesNotMatch(l.text,/dốt|ngu|kém|lười|chậm hiểu|xấu hổ/i);
 }
 assert.ok(teuLines.dung.length>=15&&teuLines.sai.length>=15);
});
test('một câu chỉ quay lại khi cả túi đã hết, kể cả lúc bốc lại túi',()=>{
 for(const kind of ['dung','sai']){const n=teuLines[kind].length,seen=Array.from({length:n*6},()=>draw(kind).id);
  for(let i=0;i<6;i++)assert.equal(new Set(seen.slice(i*n,i*n+n)).size,n);
  for(let i=1;i<seen.length;i++)assert.notEqual(seen[i],seen[i-1]);}
 assert.equal(draw('khong-co'),null);
});
test('chuỗi câu đúng có mốc riêng và nốt đàn cao dần',()=>{
 assert.deepEqual([1,2,3,4,5,9,10,11,20].map(chainLine),[null,null,'teu-chuoi-0',null,'teu-chuoi-1',null,'teu-chuoi-2',null,'teu-chuoi-2']);
 assert.deepEqual([1,2,5,40].map(chainNote),['noi1','noi2','noi5','noi5']);
});
test('mọi tiếng khai trong game đều có tệp, mọi tranh khối còn đủ',()=>{
 const src=readFileSync(new URL('../dist/village-sound.js',import.meta.url),'utf8'),list=src.match(/const samples=\{([\s\S]*?)\};/)[1];
 for(const [,f] of list.matchAll(/:'([\w-]+)'/g))assert.ok(existsSync(new URL('../dist/assets/am/tieng/'+f+'.mp3',import.meta.url)),f);
 for(const x of Object.values(specialties))assert.ok(BUILDINGS[x.art]||existsSync(new URL('../dist/assets/blocks/'+x.art+'.webp',import.meta.url)),x.art);
});
test('mọi tệp mã trong dist đọc được như mô-đun',()=>{
 const dir=new URL('../dist/',import.meta.url);
 for(const f of readdirSync(dir).filter(f=>f.endsWith('.js')&&f!=='sw.js'))execFileSync(process.execPath,['--input-type=module','--check'],{input:readFileSync(new URL(f,dir))});
});
