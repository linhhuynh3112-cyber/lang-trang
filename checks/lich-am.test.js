import test from 'node:test';
import assert from 'node:assert/strict';
import {lunarOf,yearName,lunarText,feasts,feastDate,feastNow,nextFeasts,julian,solarOf} from '../dist/lich-am.js';
const l=(y,m,d)=>{const x=lunarOf(new Date(y,m-1,d));return [x.day,x.month,x.year,x.leap];};
test('âm lịch khớp các ngày đã công bố',()=>{
 for(const [solar,lunar] of [[[2027,2,6],[1,1,2027,false]],[[2027,1,30],[23,12,2026,false]],[[2027,1,1],[24,11,2026,false]],[[2027,2,20],[15,1,2027,false]],[[2026,2,17],[1,1,2026,false]],[[2028,1,25],[29,12,2027,false]],[[2025,1,29],[1,1,2025,false]],[[2024,2,10],[1,1,2024,false]],[[2025,10,6],[15,8,2025,false]],[[2025,7,25],[1,6,2025,true]],[[1985,1,21],[1,1,1985,false]]])assert.deepEqual(l(...solar),lunar,solar.join('-'));
 assert.equal(yearName(2026),'Bính Ngọ');assert.equal(yearName(2027),'Đinh Mùi');assert.match(lunarText(lunarOf(new Date(2027,1,6))),/^mùng 1 tháng Giêng năm Đinh Mùi$/);
});
test('ba mươi năm liền: tháng 29 hoặc 30 ngày, Tết luôn trong khoảng 20/1 đến 21/2',()=>{
 let d=new Date(2015,0,1),run=0,last=lunarOf(d);
 while(d.getFullYear()<2045){d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);const x=lunarOf(d);if(x.day===1){assert.ok([29,30].includes(last.day),d.toDateString());run++;}else assert.equal(x.day,last.day+1);last=x;}
 assert.ok(run>365);
 for(let y=2015;y<2045;y++){const t=feastDate(feasts[0],y),n=t.getMonth()*100+t.getDate();assert.ok(n>=20&&n<=121,t.toDateString());}
 assert.deepEqual(solarOf(julian(28,12,2026)),[28,12,2026]);
});
test('ngày hội mở đúng lúc và có ngày kế tiếp',()=>{
 assert.equal(feastNow(new Date(2026,11,28)),null);assert.equal(nextFeasts(new Date(2026,11,28))[0].id,'tet');assert.equal(nextFeasts(new Date(2026,11,28))[0].left,40);
 assert.equal(feastNow(new Date(2027,0,29)).id,'tet');assert.equal(feastNow(new Date(2027,1,12)).key,'tet-2027');assert.equal(feastNow(new Date(2027,1,13)),null);
 assert.equal(feastNow(new Date(2027,8,15)).id,'trung-thu');assert.equal(feastNow(new Date(2027,8,2)).id,'quoc-khanh');
 for(const f of feasts)assert.ok(f.story.length<130&&f.things.length===3&&feastDate(f,2027),f.id);
});
