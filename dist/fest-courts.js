// A tug-of-war court for every festival game. The seven stations bring their own
// questions. Each other game borrows the lessons it practises: first the ones a child
// can lean on, then the harder ones that come with a bold bet.
import {generate,SKILLS} from './questions.js';
import {bakery,stall,census} from './st-math.js';
import {train4} from './st-vi.js';
import {nature} from './st-khoa.js';
import {craft} from './st-cong.js';
import {journey} from './st-sudia.js';
import {games,gameById} from './fest-list.js';
import {readStation} from './station-store.js';
import {belts} from './station-duel.js';
const own=Object.fromEntries([bakery,stall,census,train4,nature,craft,journey].map(g=>[g.id,g]));
export const lessons={
 river:['m-add','m-subtract','m-unit','m-sum-diff'],kites:['m-add','m-subtract','m-unit','m-estimate'],tempo:['m-unit','m-add','m-subtract','m-divide-two'],ruoc:['m-add','m-perimeter','m-multiply','m-unit'],
 lion:['m-multiply','m-two-digit','m-properties','m-distribute'],lac:['m-add','m-unit','m-average','m-order'],twin:['m-divide','m-unit-rate','m-order','m-divide-two'],tre:['m-subtract','m-unit','m-add','m-sum-diff'],
 gach:['m-area','m-perimeter','m-multiply','m-distribute'],shadow:['m-perimeter','m-area','m-add','m-multiply'],street:['m-divide','m-powers','m-divide-two','m-unit-rate'],cloud:['m-subtract','m-unit','m-estimate','m-unit-rate'],
 pilot:['m-angles','m-add','m-subtract','m-order'],parade:['m-sum-diff','m-add','m-subtract','m-average'],pond:['m-average','m-divide','m-add','m-chart'],paddy:['m-area','m-perimeter','m-two-digit','m-properties'],
 light:['m-angles','m-round','m-place','m-order'],rescue:['m-angles','m-unit','m-sum-diff','m-order'],chart:['m-subtract','m-round','m-place','m-chart'],sluice:['m-order','m-divide','m-multiply','m-distribute'],
 flume:['m-subtract','m-add','m-sum-diff','m-estimate'],courier:['m-place','m-divide','m-event','m-divide-two'],loom:['m-fraction-read','m-fraction-equal','m-fraction-compare','m-fraction-simplify'],rail:['m-multiply','m-order','m-two-digit','m-distribute'],
 post:['vi-place','vi-verb','vi-word-choice','vi-sentence'],puppet:['vi-reading','vi-reason','vi-topic','vi-personification'],prints:['vi-main-parts','vi-adverbial','vi-means','vi-punctuation'],mural:['vi-subject','vi-predicate','vi-main-parts','vi-sentence'],
 ferry:['vi-time','vi-place','vi-adverbial','vi-means'],rescueFair:['vi-reason','vi-purpose','vi-means','vi-reading'],
 market:['en-vocabulary','en-how-many','en-need','en-meaning'],movers:['en-vocabulary','en-present','en-past','en-comparative'],flyers:['en-continuous','en-going-to','en-perfect','en-past-continuous']
};
const names=Object.fromEntries(Object.values(SKILLS).flat().map(s=>[s.id,s.name.replace(/ · nền Flyers$/,'')]));
function ask(subject,skill,d,hard){
 const q=generate(subject,d.n(0,999999),d.n(0,9999),2,skill,hard?'advanced':'standard');
 return {type:'choice',prompt:q.prompt,passage:q.passage,options:q.options.map(text=>({text})),answer:q.options.indexOf(q.answer),explain:q.explain,hint:q.hint,hard:!!hard};
}
export function court(id){
 if(own[id])return {...own[id],only:true};
 const g=gameById[id],list=lessons[id];
 // The first half is asked plainly, the second half and every harder form when bold.
 const stages=[...list.slice(0,2).map(k=>[k,false]),...list.slice(2).map(k=>[k,false]),...list.map(k=>[k,true])];
 return {id:'san-'+id,title:g.name,kicker:g.skill,look:{math:'math',vi:'vi',en:'movers'}[g.subject],only:true,known:[0,1],
  stages:stages.map(([k,hard])=>({name:names[k],note:'',art:'',build:d=>[0,1].map(()=>ask(g.subject,k,d,hard))}))};
}
export const beltsOf=id=>readStation(own[id]?id:'san-'+id).duel.belt;
export const allBelts=()=>games.reduce((n,g)=>n+beltsOf(g.id),0);
export const mostBelts=games.length*belts.length;
