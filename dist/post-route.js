import {letters} from './post-lessons.js';

// Two independent properties. Slot order and sentence order have no meaning.
const ids=[0,1,2,3];
export const region=n=>n<12?Math.floor(n/3):(n-12)%4;
export const stage=n=>n<12?n%3:1;
export function makeLetter(n,round=0){
 const i=region(n),step=stage(n);
 const target=(i+step*3+(n>=16?2:0)+Math.floor(round/2))%4;
 const layout=(i*2+step+(n>=16?1:0))%4^(round%2?3:0);
 const pieces=[target>>1,2+(target&1)];
 const broken=(i+round)%2;
 if(step===2)pieces[broken]^=1;
 return {n,round,target,layout,slots:ids.map(j=>[0,3,1,2][j]^layout),
  order:ids.map(j=>[0,2,1,3][j]^((layout+target+1)%4)),parts:step===2?pieces:[]};
}
export function label(n,id){
 const s=letters.stops[region(n)];
 return id<2?s.landmarks[id]:letters.homes[id-2];
}
export const address=(n,id)=>label(n,2+(id&1))+' cạnh '+label(n,id>>1);
export function note(t){
 const {n,target,round}=t;
 const a=target>>1,b=2+(target&1);
 if(stage(n)===0)return 'Mời bạn ở '+address(n,target)+'.';
 if(stage(n)===2)return 'Về '+label(n,b)+', tránh '+label(n,a^1)+'.';
 const mode=(region(n)+round+(n>=16?1:0))%4;
 return [
  'Tìm '+label(n,b)+' bên '+label(n,a)+'.',
  'Đừng đến '+label(n,b^1)+'. Tớ ở cạnh '+label(n,a)+'.',
  'Nhà tớ là '+label(n,b)+', ngay bên '+label(n,a)+'.',
  'Tránh '+label(n,a^1)+' nhé. Thư gửi tới '+label(n,b)+'.'
 ][mode];
}
export function candidates(parts){
 return ids.filter(id=>parts.every(x=>x<2?x===(id>>1):x===2+(id&1)));
}
export function interpret(t,chosen){
 const {n,target,parts}=t;
 const options=stage(n)===1?[chosen]:candidates(parts);
 if(!options.length)return {options,text:parts[0]<2?'Hai mốc khác nhau! Giữ một mốc rồi thêm kiểu nhà.':'Hai kiểu nhà khác nhau! Giữ một kiểu rồi thêm mốc.'};
 if(options.length===4)return {options,text:'Én chưa nhận được lời nào. Chọn một mốc hoặc kiểu nhà nhé.'};
 if(options.length===2)return {options,text:parts[0]<2?'Có hai nhà ở đây. Tớ cần biết kiểu nhà.':'Cả hai đều có mái ấy. Tớ cần biết mốc nào.'};
 const id=options[0],hit=id===target;
 const diff=id^target;
 return {options,hit,text:hit?'Đã tới '+address(n,id)+'!':
  'Tới '+address(n,id)+'. '+['','Đúng mốc, nhầm mái.','Đúng mái, nhầm mốc.','Nhầm cả mốc lẫn mái.'][diff]};
}
export function restoreLetter(raw,n){
 try{
  const {round,parts,won,chosen}=JSON.parse(raw);
  if(!Number.isInteger(round)||round<0||round>9999||!Array.isArray(parts)||parts.length>2||
     !parts.every(x=>ids.includes(x))||new Set(parts).size!==parts.length)return;
  const t=makeLetter(n,round);
  if(stage(n)===1&&parts.length)return;
  t.parts=parts;
  if(won===true&&(stage(n)!==1||ids.includes(chosen))&&interpret(t,chosen).hit){t.won=true;t.chosen=chosen;}
  return t;
 }catch{return;}
}

// Rotate independently of the clue so any of the three lanes can be correct.
export function relayLanes(t){
 const choices=t.slots.filter(id=>id!==(t.target^3));
 const offset=Math.floor(t.round/8)%3;
 return choices.slice(offset).concat(choices.slice(0,offset));
}
