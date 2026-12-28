import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave} from '../dist/store.js';
import {isGameKey,cleanGames,collectGames,mergeGames,joinStation,starsIn} from '../dist/game-progress.js';
import {keptTurn,keepTurn,dropTurn} from '../dist/exam-draft.js';
import {freshDay} from '../dist/village-history.js';
import {careFor,caresToday,solveRiddle} from '../dist/road-rules.js';
import {helpsToday} from '../dist/helping.js';
import {judge,dice,solution} from '../dist/station-rules.js';
import {nature} from '../dist/st-khoa.js';

const memory=(rows={})=>{const m=new Map(Object.entries(rows));return {getItem:k=>m.get(k)??null,setItem(k,v){if(!this.full)m.set(k,String(v));},key:i=>[...m.keys()][i],get length(){return m.size;}};};
const settings=['lang-motion','lang-map-mode','lang-lantern-','lang-sound-asked','lang-rung','lang-teu','lang-thach-','lang-chao-','lang-dua-thong-tha','lang-bao','lang-trang-bao','lang-quiet','lang-village-audio','lang-audio-','lang-audio-env','lang-audio-music','lang-audio-feedback','lang-volume-','lang-ba-hanh-tinh-save-v1','lang-bai-do-v1'];

test('mọi khóa của trò chơi trong mã đều đi theo tệp, cài đặt máy và bài thi dở thì không',()=>{
 const dir=new URL('../dist/',import.meta.url);let seen=0;
 for(const f of readdirSync(dir).filter(f=>f.endsWith('.js')&&f!=='offline.js'))
  for(const [,k] of readFileSync(new URL(f,dir),'utf8').matchAll(/['"`](lang-[a-z0-9-]+)['"`]/g)){
   if(settings.includes(k)){assert.equal(isGameKey(k)||isGameKey(k+'x'),false,k);continue;}
   seen++;assert.ok(isGameKey(k)||isGameKey(k+'0')||isGameKey(k+'-0'),f+' '+k);
  }
 assert.ok(seen>30);assert.ok(isGameKey('lang-trang:hl4:82:1790000000000:khoa-1'));assert.equal(isGameKey('lang-trang:khac'),false);
});
test('tệp có sao mở được, sửa bậy bị phát hiện, giá trị lạ bị bỏ',()=>{
 const store=memory({'lang-lan-v1-lit0':'1','lang-dai-hoi-v1':'{"lion":1,"movers":3}','lang-motion':'reduce','khac':'x'});
 const games=collectGames(store),raw=encodeSave({...newGame('earth','valley','human','female',82),games});
 assert.deepEqual(decodeSave(raw).games,{'lang-lan-v1-lit0':'1','lang-dai-hoi-v1':'{"lion":1,"movers":3}'});
 assert.equal(starsIn(games),4);assert.equal(starsIn({}),0);assert.equal(starsIn({'lang-dai-hoi-v1':'["x"]'}),0);
 assert.throws(()=>decodeSave(raw.replace('"lion','"lac')));
 for(const bad of [null,[],'x',{'lang-ba-hanh-tinh-save-v1':'{}'},{'lang-lan-v1-lit0':1},{'lang-lan-v1-<b>':'1'},{'lang-lan-v1-lit0':'1'.repeat(20001)}])assert.deepEqual(cleanGames(bad),{});
});
test('gộp hai máy: không sao nào mất, lượt dở trên máy được giữ, chỗ đầy thì báo',()=>{
 const st=won=>JSON.stringify({won,turns:{0:won.length},draft:null,best:{e0:won.length}});
 const store=memory({'lang-lan-v1-lit0':'1','lang-gach-hoa-v1-0':'dang-lam','lang-gach-hoa-v1-1':'xong','lang-tram-bakery-v1':st([0,1]),'lang-river-fish-best':'30'});
 const total=()=>['0','1','2'].filter(i=>store.getItem('lang-gach-hoa-v1-'+i)==='xong').length;
 const missed=mergeGames({'lang-lan-v1-lit1':'1','lang-gach-hoa-v1-0':'xong','lang-gach-hoa-v1-1':'dang-lam','lang-tram-bakery-v1':st([1,2,3]),'lang-river-fish-best':'12','lang-dai-hoi-v1':'{"lion":4}'},total,store);
 assert.equal(missed,0);assert.equal(store.getItem('lang-lan-v1-lit0'),'1');assert.equal(store.getItem('lang-lan-v1-lit1'),'1');
 assert.equal(store.getItem('lang-gach-hoa-v1-0'),'xong');assert.equal(store.getItem('lang-gach-hoa-v1-1'),'xong');
 const s=JSON.parse(store.getItem('lang-tram-bakery-v1'));assert.deepEqual(s.won,[0,1,2,3]);assert.equal(s.best.e0,3);
 assert.equal(store.getItem('lang-river-fish-best'),'30');assert.equal(store.getItem('lang-dai-hoi-v1'),null);
 assert.equal(joinStation('hỏng',st([1])),st([1]));
 const page='lang-trang:hl4:82:1:a';store.setItem(page,'{"run":{"index":1},"stamp":false}');mergeGames({[page]:'{"run":{"index":4},"stamp":true}'},total,store);assert.deepEqual(JSON.parse(store.getItem(page)),{run:{index:1},stamp:true});
 store.full=true;assert.equal(mergeGames({'lang-lan-v1-lit2':'1'},total,store),1);
});
test('bài thi dở được giữ, đề khác không lẫn, dữ liệu hỏng bị bỏ',()=>{
 const store=memory(),draft={stage:'0',at:2};
 keepTurn('82|0|0',{steps:[{type:'input'}],draft},store);keepTurn('cham|82|feed|3',{steps:[{type:'input'}],draft},store);
 assert.deepEqual(keptTurn('82|0|0',store).draft,draft);assert.equal(keptTurn('82|0|1',store),null);assert.equal(keptTurn('cham|82|feed|4',store),null);
 keepTurn('82|0|0',{result:[5,6]},store);assert.deepEqual(keptTurn('82|0|0',store).result,[5,6]);assert.ok(keptTurn('cham|82|feed|3',store));
 dropTurn('82|0|0',store);assert.equal(keptTurn('82|0|0',store),null);
 for(const raw of ['x','[]','{"thi":{"key":"82|0|0","result":[9,6]}}','{"thi":{"key":"82|0|0","steps":[]}}'])assert.equal(keptTurn('82|0|0',memory({'lang-bai-do-v1':raw})),null);
});
test('đồng hồ sai quá hai tuần không khóa việc trong ngày, lùi vài ngày vẫn không được thêm',()=>{
 assert.ok(freshDay('','2026-12-28'));assert.ok(freshDay('2026-12-27','2026-12-28'));assert.equal(freshDay('2026-12-28','2026-12-28'),false);
 assert.equal(freshDay('2027-01-04','2026-12-28'),false);assert.ok(freshDay('2027-02-28','2026-12-28'));
 const s=newGame('earth','valley','human','female',82);solveRiddle(s,'hole');solveRiddle(s,'jugs');
 careFor(s,'feed',true,'2027-03-01');assert.deepEqual(caresToday(s,'2026-12-28'),[]);
 assert.ok(careFor(s,'feed',true,'2026-12-28').prize);assert.equal(s.dino.day,'2026-12-28');assert.match(careFor(s,'feed',true,'2026-12-28'),/rồi/);
 assert.deepEqual(helpsToday({helps:{day:'2027-03-01',done:['earth:1,1'],total:1}},'2026-12-28'),[]);
});
test('Rau sống nhận cả hai thứ tự đầu, các bước sau vẫn phải đúng',()=>{
 let step;for(let k=0;!step;k++)step=nature.stages.flatMap(x=>x.build(dice(k))).find(x=>/^Rau sống/.test(x.prompt));
 const right=solution(step),swap=[right[1],right[0],...right.slice(2)],wrong=[right[0],right[2],right[1],...right.slice(3)];
 assert.ok(judge(step,right).ok);assert.ok(judge(step,swap).ok);assert.equal(judge(step,wrong).ok,false);
});
