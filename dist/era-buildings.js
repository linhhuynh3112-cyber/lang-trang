// The road and the bridge keep a small picture for the building tray. Every other
// building is drawn from its solid model, see camp-art.js.
export function buildingSrc(type,era=0){
 const stage=Math.max(0,Math.min(3,Math.trunc(era)||0));
 return './assets/'+(stage?'eras/'+stage:'blocks')+'/'+type+'.webp';
}
