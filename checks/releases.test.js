import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {releases} from '../dist/releases.js';

test('Cài đặt sử dụng phiên bản của gói game và giữ lịch sử ngoại tuyến',()=>{
 const pkg=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8'));
 assert.equal(releases[0].version,pkg.version);
 assert.ok(releases.some(item=>item.version==='0.1.0'));
 const worker=readFileSync(new URL('../dist/offline.js',import.meta.url),'utf8');
 assert.match(worker,/"releases\.js": "sha256-/);
});

test('Mỗi phiên bản có ngày hợp lệ và nội dung, xếp mới trước, không trùng',()=>{
 for(const [index,entry] of releases.entries()){
  assert.match(entry.version,/^\d+\.\d+\.\d+$/);
  assert.equal(new Date(entry.date).toISOString().slice(0,10),entry.date);
  assert.ok(entry.title.trim());
  assert.ok(entry.changes.length && entry.changes.every(note=>note.trim()));
  if(index){
   const previous=releases[index-1];
   assert.ok(previous.date>=entry.date);
   assert.ok(previous.version.localeCompare(entry.version,'en',{numeric:true})>0);
  }
 }
});
