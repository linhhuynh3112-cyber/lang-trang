// Loaded on demand: opening the festival map is the first time any game is needed.
import {openFestival,litCount} from './festival.js';
import {openKites,kiteCount} from './kite-fair.js';
import {conduct,tempoCount} from './tempo.js';
import {parade as dragon,seals} from './ruoc.js';
import {openLion,lights} from './lion.js';
import {flock,featherCount} from './lac.js';
import {regatta,collection as boats} from './twin.js';
import {crossing,count as bridges} from './tre.js';
import {pave,flowers,bloomed} from './gach.js';
import {routes} from './tre-grade4.js';
import {openShadow,collection as shadows} from './shadow.js';
import {openStreet,streetCount} from './street.js';
import {openCloud,cloudCount} from './cloud.js';
import {openPilot,pilotCount} from './pilot.js';
import {openParade,paradeCount} from './parade.js';
import {openPond,blooms} from './pond.js';
import {openPaddy,harvest} from './paddy.js';
import {openLight,lightCount} from './light.js';
import {rescue,rescueCount} from './rescue.js';
import {openChart,chartCount} from './chart.js';
import {openLocks,marks} from './sluice.js';
import {openFlume,stars as flumes} from './flume.js';
import {openCourier,stamps} from './courier.js';
import {openLoom,loomCount} from './loom.js';
import {openRail,railCount} from './rail.js';
import {openPost,postCount} from './post.js';
import {showPuppets,puppetCount} from './puppet.js';
import {openPrints,printCount} from './prints.js';
import {openMural,signed} from './mural.js';
import {openFerry,tickets} from './ferry.js';
import {rescue as fixFair,badges} from './courtyard.js';
import {openMarket,marketCount} from './market.js';
import {openStation} from './station.js';
import {stationStars} from './station-store.js';
import {movers} from './st-movers.js';
import {flyers} from './st-flyers.js';
import {bakery,stall,census} from './st-math.js';
import {train4} from './st-vi.js';
import {nature} from './st-khoa.js';
import {craft} from './st-cong.js';
import {journey} from './st-sudia.js';
import {games} from './fest-list.js';
import {writeStars} from './fest-ledger.js';

const none=()=>{},here='Đại hội',back='‹ '+here;
const firstBare=()=>Math.max(0,[0,1,2,3].findIndex(i=>!bloomed(i)));
const table={
 river:[litCount,(a,s)=>openFestival(a,s)],
 kites:[kiteCount,(a,s)=>openKites(a,s)],
 tempo:[tempoCount,a=>conduct(a,none)],
 ruoc:[seals,a=>dragon(a,none)],
 lion:[lights,a=>openLion(a,none)],
 lac:[featherCount,a=>flock(a,none)],
 twin:[boats,a=>regatta(a,none)],
 tre:[bridges,a=>crossing(a,none)],
 gach:[flowers,a=>{const i=firstBare();pave(i,routes[i][0],a,none);}],
 shadow:[shadows,a=>openShadow(a,none)],
 street:[streetCount,a=>openStreet(a,none)],
 cloud:[cloudCount,a=>openCloud(a,none)],
 pilot:[pilotCount,a=>openPilot(0,a,none,here)],
 parade:[paradeCount,a=>openParade(0,a,none,here)],
 pond:[blooms,a=>openPond(0,a,none,here)],
 paddy:[harvest,a=>openPaddy(0,a,none,here)],
 light:[lightCount,()=>openLight(0,none,here)],
 rescue:[rescueCount,()=>rescue(none,here)],
 chart:[chartCount,a=>openChart(0,a,none)],
 sluice:[marks,a=>openLocks(a,none)],
 flume:[flumes,a=>openFlume(a,none)],
 courier:[stamps,a=>openCourier(a,none,null)],
 loom:[loomCount,a=>openLoom(0,a,none)],
 rail:[railCount,()=>openRail()],
 post:[postCount,(a,s)=>openPost(a,s)],
 puppet:[puppetCount,a=>showPuppets(0,a)],
 prints:[printCount,a=>openPrints(a,none)],
 mural:[signed,a=>openMural(a,none)],
 ferry:[tickets,a=>openFerry(a,none,null)],
 rescueFair:[badges,a=>fixFair(a,none,null)],
 market:[marketCount,(a,s)=>openMarket(a,s)]
};
export const stations=[movers,flyers,bakery,stall,census,train4,nature,craft,journey];
for(const g of stations)table[g.id]=[()=>stationStars(g.id,g.stages.length),a=>openStation(g,a)];
export function countStars(){
 const out={};
 for(const g of games){
  const n=Math.min(g.max,parseInt(table[g.id][0](),10)||0);
  if(n)out[g.id]=n;
 }
 writeStars(out);
 return out;
}
// Each game owns its dialog. Watch that one element close instead of asking
// every game for a callback.
export function play(id,audio,scene,done){
 const before=new Set(document.querySelectorAll('dialog'));
 table[id][1](audio,scene);
 const box=[...document.querySelectorAll('dialog')].find(el=>!before.has(el));
 if(!box){done();return null;}
 box.classList.add('from-fest');
 // The way out leads back here, whichever fair the game used to belong to.
 const relabel=()=>{
  for(const b of box.querySelectorAll('header button'))
   if(['exit','leave','back'].includes(Object.values(b.dataset)[0])&&/^‹/.test(b.textContent)&&b.textContent!==back)b.textContent=back;
 };
 const watch=new MutationObserver(relabel);
 watch.observe(box,{childList:true,subtree:true});relabel();
 box.addEventListener('close',()=>{watch.disconnect();done();},{once:true});
 return box;
}
