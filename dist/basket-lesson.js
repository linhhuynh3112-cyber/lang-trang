// Separate the practice material from trip rules. Existing loads keep their
// recorded order, even if another set is added to the library later.
export const lesson={grade:4,subject:'math',source:'M1',skills:['m-add','m-subtract'],
 level:0,first:[1,2,3],limit:12};
export function original(seed,round){
 if(!round)return [...lesson.first];
 const a=1+(seed+round)%4,b=a+1+round%3;
 return [a,b,a+b];
}
export function newSet(seed,round){
 const kg=original(seed,round);
 if(!round)return {kg,split:null};
 // Move the largest basket at every replay, including the first.
 const big=((seed%2)+round-1)%3;
 if((seed+round)%2)[kg[0],kg[1]]=[kg[1],kg[0]];
 kg.splice(big,0,kg.pop());
 // One basket on one tray, the other two together. Sometimes they balance.
 const single=(big+(seed+Math.floor(round/2))%3)%3;
 const side=(round+Math.floor(seed/3))%2?1:-1;
 return {kg,split:kg.map((_,i)=>i===single?side:-side)};
}
