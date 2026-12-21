export const begin=(stage=0)=>({stage,start:0,span:5});
export function resume(raw,goal,final){
 try{
  const s=JSON.parse(raw);
  if([0,1,2].includes(s.stage)&&[s.start,s.span].every(n=>Number.isInteger(n)&&n>=0&&n<=goal&&n%5===0)&&s.span>0&&
     (s.stage!==2||judge(s,final).ok))return s;
 }catch{}
 return begin();
}
export function judge({start,span},{from,to}){
 const end=start+span;
 if(start!==from)return {stop:from,note:start>from?'Bật muộn, đàn còn ở bờ. Lùi giờ bật.':'Bật sớm làm ếch thức giấc! Dời giờ bật muộn hơn.'};
 if(end<to)return {stop:end,note:'Bật đúng, tắt sớm ở '+end+' s. Giữ giờ bật, tăng thời gian sáng.'};
 if(end>to)return {stop:to,note:'Bật đúng, còn sáng khi đàn tới tổ. Giữ giờ bật, giảm thời gian sáng.'};
 return {ok:true,stop:to,note:from+' + '+span+' = '+to+' giây.'};
}
