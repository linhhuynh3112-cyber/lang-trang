import {flight} from './lac-grade4.js';
export const fresh=(round=0,earned=false)=>({round,earned,step:0,path:[null,null,null],first:null});
export function spans(q,path,wind){
 return path.map((r,i)=>q.legs[i][r]+(i===2&&wind?q.wind:0));
}
export function result(q,s){
 const {path,step,first}=s;
 const missing=path.indexOf(null);
 if(missing>=0)return {msg:'Chọn một nhánh ở chặng '+(missing+1)+'.'};
 const [a,b,c]=spans(q,path,step>0);
 const drum=a+b,total=drum+c;
 const when=(t,target)=>t<target?'sớm':'muộn';
 if(drum!==q.drum)return {stop:drum,msg:'Qua trống quá '+when(drum,q.drum)+' ('+drum+' giây). Đổi chặng 1 hoặc 2.'};
 if(total!==q.moon)return {stop:total,msg:'Kịp trống! Tới trăng quá '+when(total,q.moon)+' ('+total+' giây). Xem chặng 3.'};
 if(step>=2&&first[0]===path[0])return {msg:'Đàn sau cần lối ra riêng. Đổi nhánh đầu rồi ghép lại chặng 2.'};
 return {stop:total,ok:true};
}
export function next(s){
 if(s.step===1)s.first=s.path.slice();
 if(s.step<3)s.step++;
 if(s.step===3)s.earned=true;
}
export function restore(id,raw){
 let earned=false;
 try{
  const s=JSON.parse(raw);
  earned=s.earned===true;
  const valid=p=>Array.isArray(p)&&p.length===3&&p.every(n=>[null,0,1,2].includes(n));
  if(typeof s.earned!=='boolean'||![0,1].includes(s.round)||![0,1,2,3].includes(s.step)||!valid(s.path))return fresh(0,earned);
  const q=flight(id,s.round);
  if(s.step<2?s.first!==null:!valid(s.first)||!result(q,{path:s.first,step:1}).ok||
     s.path[2]!==s.first[2])return fresh(0,earned);
  if(s.step===3&&(!earned||!result(q,s).ok))return fresh(0,earned);
  return s;
 }catch{return fresh(0,earned)}
}
// Từng nhánh là một cung bậc hai. Dùng cùng tọa độ cho nét vẽ và chim.
export const arc=(i,r)=>'M'+(5+30*i)+' 50q15 '+((r-1)*48)+' 30 0';
export function position(times,path,t){
 for(let i=0;i<3;i++){
  if(t<=times[i]||i===2){
   const k=Math.min(1,t/times[i]);
   return [5+30*(i+k),50+(path[i]-1)*96*k*(1-k)];
  }
  t-=times[i];
 }
}

// Tại điểm nối, ghi đủ số giây của chặng vừa kết thúc.
export function legAt(times,t){
 let i=0;
 while(i<times.length-1&&t>times[i])t-=times[i++];
 return {leg:i+1,elapsed:t,total:times[i]};
}

// Chỉ đổi hàng hiển thị của chặng hai. Dữ liệu lưu vẫn dùng chỉ số gốc.
export function flightRows(id,round){
 const rows=[0,1,2];
 if(round===0)return rows;
 const before=flight(id,0),after=flight(id,1);
 const match=(q,i)=>q.legs[1].indexOf(q.drum-q.legs[0][i]);
 for(let i=0;i<3;i++)rows[match(after,i)]=(match(before,i)+1)%3;
 return rows;
}
export const displayPath=(path,rows)=>[path[0],rows[path[1]]??path[1],path[2]];
