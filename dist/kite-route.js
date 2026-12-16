import {flightMath} from './kite-lessons.js';

export const rows=mask=>[0,1,2].map(i=>(mask>>i)&1);
export const costs=(pairs,path)=>rows(path).map((r,i)=>pairs[i][r]);
const sum=a=>a.reduce((x,y)=>x+y,0);
export function field(i,round,previous=null,stars=false){
 const {base,extra,mask}=flightMath.fields[i];
 const flips=rows(mask^(round%8)^(stars?5:0));
 const pairs=base.map((v,j)=>{
  const low=v+((round*(j+2))%7);
  const pair=[low,low+extra[j]];
  return flips[j]?pair.reverse():pair;
 });
 const spool=sum(pairs.map(p=>Math.min(...p)))+extra[stars?(round+i)%3:2];
 let gust=-1;
 if(previous!==null){
  // The opposite gate now fits exactly. The old gate exceeds the budget.
  gust=(i+round+1)%3;
  const safe=spool-sum(costs(pairs,previous).filter((_,j)=>j!==gust));
  const side=rows(previous)[gust];
  pairs[gust][side]=safe+2+i;
  pairs[gust][side^1]=safe;
 }
 return {pairs,spool,gust,stars};
}
export function measure({pairs,spool},path){
 const legs=costs(pairs,path);
 let rest=spool,stop=-1,fraction=1;
 legs.forEach((d,i)=>{
  if(stop<0&&d>rest){stop=i;fraction=rest/d;}
  rest-=d;
 });
 return {legs,rest,stop,fraction};
}
// The same choices stay visible for every path in this sky.
export function predictions(run){
 return [...new Set(Array.from({length:8},(_,path)=>measure(run,path).rest))].sort((a,b)=>a-b);
}
export const balance=n=>n===0?'Vừa đủ':(n>0?'Dư ':'Thiếu ')+Math.abs(n)+' m';
export const succeeds=(run,rest,guess)=>guess===rest&&(run.stars?rest===0:rest>=0);
export function restore(raw,i,stars){
 try{
  const {path,round,previous,won,passed=0}=JSON.parse(raw);
  const valid=x=>Number.isInteger(x)&&x>=0&&x<8;
  if(!valid(path)||!Number.isInteger(round)||round<0||round>9999)return;
  if(previous!==null&&(stars||!valid(previous)||measure(field(i,round),previous).rest<0))return;
  const run=field(i,round,previous,stars);
  const {rest}=measure(run,path);
  if(!Number.isInteger(passed)||passed<0||passed>3||(!stars&&passed)||passed&&rest!==0)return;
  return {path,round,previous,passed,won:won===true&&(!stars||passed===3)&&succeeds(run,rest,rest)};
 }catch{return;}
}

// Star flight uses cumulative readings on the reel, not the last leg alone.
export function reel(run,path,passed){
 const legs=costs(run.pairs,path);
 const start=sum(legs.slice(0,passed));
 const target=start+legs[passed];
 const choices=[target-1,target,target+1,passed?legs[passed]:target+2];
 const shift=(target+passed)%4;
 return {start,target,choices:choices.slice(shift).concat(choices.slice(0,shift))};
}
