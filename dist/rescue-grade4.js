// Toán 4 Kết nối tập một. Tin báo và tình huống tự soạn.
export const unit={grade:4,subject:'math',skill:'m-angles',lessons:[7,8]};
export const bays=[
 ['Cồn Cát','rùa con','Rùa mẹ đón con về bãi cát.'],
 ['Rừng Đước','rái cá','Rái cá về nhà dưới gốc đước.'],
 ['Đá Bạc','chim biển','Chim non về tổ bên ghềnh đá.'],
 ['Vịnh San Hô','cá heo','Cá heo con đã theo kịp đàn.']
];
// Góc tính từ đường nối hai tháp hướng vào giữa.
export const floats=[[30,60],[60,30],[30,30],[60,60]];
export function task(id,round){
 const [bay,animal,end]=bays[id%4];
 const pair=floats[(id+round)%4];
 const changed=(Math.floor(id/2)+round)%2;
 const drift=pair.map((a,i)=>i===changed?90-a:a);
 const flip=[id>=4&&changed===1,id>=4&&changed===0];
 return {bay,animal,end,pair,drift,flip,after:flip.map((f,i)=>i===changed?f:!f)};
}
