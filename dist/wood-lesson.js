// Original practice, not a new curriculum entry or source of mastery credit.
export const woodLesson={
 grade:4,subject:'math',lesson:'T1 B2',skills:['m-add','m-subtract'],level:'basic',
 // Each pair appears twice with reversed gaps and shifted ruler origins.
 pairs:[[2,3],[3,4],[4,2]],choices:[1,2,3,4,5]
};
export function shelfPair(seed,round){
 const pair=woodLesson.pairs[(seed+Math.floor(round/2))%woodLesson.pairs.length];
 return round%2?[pair[1],pair[0]]:[...pair];
}
