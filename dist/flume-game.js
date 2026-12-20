import {lesson} from './flume-grade4.js';

// Mỗi hàng chỉ nối chéo xuống hàng kế. Hai tuyến có thể tách, không nhập lại.
export const routes=[
 [[0,2,5,9],[0,2,6,9],[0,3,6,9],[1,3,6,9]],
 [[1,4,8,10],[1,4,7,10],[1,3,7,10],[0,3,7,10]]
];
export function field(id,round){
 const q=lesson(id,round);
 const targets=[q.first,1-q.first];
 const paths=targets.map((t,i)=>routes[t][q.order[i]]);
 const costs=paths.map((p,i)=>length(q,p,i?paths[0]:[]));
 return {...q,targets,costs,total:costs[0]+costs[1]};
}
export const length=(q,path,built)=>path.reduce((n,x)=>n+(built.includes(x)?0:q.metres[x]),0);
export const begin=(round=0)=>({round,built:[],path:[],answer:'',ready:false});
export function options(q,s){
 // Kiểm tra cả tuyến để không mời đặt đoạn dẫn tới ngõ cụt.
 const usable=p=>{
  const fork=p.findIndex((x,i)=>s.built[i]!==x);
  return fork>=0&&!p.slice(fork).some(x=>s.built.includes(x));
 };
 return [...new Set(routes[q.targets[Number(!!s.built.length)]]
  .filter(p=>usable(p)&&s.path.every((x,i)=>p[i]===x))
  .map(p=>p[s.path.length]).filter(x=>x!==undefined))];
}
export const planning=s=>!!s.built.length&&!s.ready;
export const complete=s=>s.ready&&s.path.length===4&&s.done===true;
export function install(q,s,x){
 if(complete(s)||planning(s)||!options(q,s).includes(x))return false;
 s.path.push(x);return true;
}
export function release(q,s){
 if(s.path.length!==4||planning(s)||complete(s))return false;
 if(length(q,s.path,s.built)!==q.costs[Number(s.ready)])return false;
 if(s.ready)s.done=true;
 else {s.built=s.path;s.path=[];}
 return true;
}
export function recover(id,raw){
 try{
  const v=JSON.parse(raw);
  if(![0,1,2,3].includes(v.round)||typeof v.answer!=='string'||!/^\d{0,2}$/.test(v.answer)||
   typeof v.ready!=='boolean'||!Array.isArray(v.built)||!Array.isArray(v.path))return begin();
  const s=begin(v.round),q=field(id,s.round);
  if(v.built.length){
   if(!v.built.every(x=>install(q,s,x))||!release(q,s))return begin();
   s.answer=v.answer;
   if(v.ready){
    if(+v.answer!==q.costs[1])return begin();
    s.ready=true;
   }
  }else if(v.ready||v.answer)return begin();
  if(!v.path.every(x=>install(q,s,x))|| (v.done&&(!s.ready||!release(q,s))))return begin();
  return s;
 }catch{return begin();}
}
