// Tug of war with Trạng Cóc. The child bets before every question: one careful step
// with something already won, or two bold steps with something harder. A question
// missed is a debt. It comes back two rounds later, and paying it is worth two steps.
import {dice,marked} from './station-rules.js';
import {hash} from './question-bank.js';
export const belts=['Khăn tre','Khăn gỗ','Khăn đồng','Khăn bạc','Khăn vàng'];
export const beltInks=['#8aa845','#b9743a','#c98b2e','#c9ced6','#f2b632'];
export const edge=4,longest=12;
// Later belts start with the rope a little on the frog's side.
export const newDuel=(level,turn)=>({level,turn,pos:-Math.min(2,Math.floor(level/2)),round:0,debts:[],used:[],log:[]});
const weight={choice:1,cut:2,multi:2,balance:2,input:3,colour:3,chart:3,sort:4,order:4};
export const hardness=s=>(weight[s.type]||1)+(s.hard?2:0)+((s.items||s.options||[]).length>4?1:0);
export const debtDue=d=>d.debts.find(x=>x.at<=d.round)||null;
// Two seeds never meet: the round and the bet are part of the number.
export function question(game,won,d,bold){
 const known=game.stages.map((_,i)=>i).filter(i=>won.includes(i)),fresh=game.stages.map((_,i)=>i).filter(i=>!won.includes(i));
 const from=bold&&fresh.length?fresh:known.length?known:fresh,seen=new Set(d.used),found=[];
 const r=dice(hash([game.id,'keo',d.turn,d.round,bold?'b':'a'].join('|')));
 for(let k=0;k<14&&found.length<4;k++){
  const stage=r.p(from),seed=hash([game.id,stage,d.turn,d.round,k].join('|')),steps=game.stages[stage].build(dice(seed)),list=steps.map((s,i)=>[s,i]).filter(([s])=>marked(s));
  if(!list.length)continue;
  const [s,i]=r.p(list),id=stage+':'+s.prompt+JSON.stringify(s.answer??s.bars??s.data??'');
  if(!seen.has(id))found.push({s:{...s,part:game.stages[stage].name},stage,seed,i,id});
 }
 if(!found.length)return null;
 found.sort((a,b)=>hardness(a.s)-hardness(b.s));
 return found[bold?found.length-1:0];
}
export const worth=(bet)=>bet==='debt'||bet==='bold'?2:1;
// clean: right on the first try and without a hint.
export function pull(d,q,bet,clean){
 if(bet==='debt')d.debts=d.debts.filter(x=>x.q.id!==q.id);
 const step=clean?worth(bet):-(bet==='bold'&&d.level>2?2:1);
 d.pos=Math.max(-edge,Math.min(edge,d.pos+step));d.used.push(q.id);d.log.push(clean?1:0);
 if(!clean)d.debts.push({q,at:d.round+2});
 d.round++;
 return step;
}
export function over(d){
 if(d.pos>=edge)return 'won';
 if(d.pos<=-edge)return 'lost';
 return d.round>=longest?(d.pos>0?'won':'lost'):null;
}
