import {lesson} from './market-grade4.js';
function shuffle(source,seed){
 const pool=source.slice(),items=[];
 while(pool.length){
  items.push(pool.splice(seed%pool.length,1)[0]);
  seed=Math.floor(seed/(pool.length+1));
 }
 return items;
}
export function order(port,round,hard){
 const goods=lesson.ports[port][4];
 const key=port*7+round*5+(hard?11:0);
 const [a,b,c,spare]=shuffle(goods,key%24);
 const change=(key+1)%3,colour=key%4,lamps=1+(Math.floor(key/3)%2);
 const target=(key+2)%3;
 const boats=[[(colour+1+key%3)%4,lamps],[colour,3-lamps]];
 boats.splice(target,0,[colour,lamps]);
 const delivery=[a,b,c];delivery[change]=spare;
 return {port,pattern:key%4,order:[a,b,c],spare,change,delivery,boats,target,stock:shuffle(goods,(key*7+9)%24)};
}
export function check(job,phase,slots){
 const expected=phase===0?job.order:job.delivery;
 if(slots.includes(null))return {missing:true};
 const bad=slots.flatMap((v,i)=>v===expected[i]?[]:[i]);
 return {bad,ok:!bad.length};
}
// Moving an item already aboard exchanges two baskets. A new item replaces only one.
export function pack(slots,index,fruit){
 const next=slots.slice(),from=next.indexOf(fruit);
 if(from>=0)next[from]=next[index];
 next[index]=fruit;
 return next;
}
export const fresh=(round=0)=>({round,phase:0,slots:[null,null,null]});
export function recover(raw,port,hard){
 try{
  const {round,phase,slots}=JSON.parse(raw);
  if(!Number.isInteger(round)||round<0||round>9999||![0,1,2,3].includes(phase))return fresh();
  const job=order(port,round,hard);
  if(!Array.isArray(slots)||slots.length!==3||slots.some(v=>v!==null&&!job.stock.includes(v)))return fresh();
  const cargo=slots.filter(v=>v!==null);
  if(new Set(cargo).size!==cargo.length||phase>0&&cargo.length!==3)return fresh();
  if(phase>=2&&!check(job,1,slots).ok)return fresh();
  return {round,phase,slots};
 }catch{return fresh();}
}
