// When the phone should speak, and what it says. No screen and no network here.
import {cropStage} from './village-work.js';
import {BUILDINGS} from './world.js';
import {dinoStage,dinoName,nextStop} from './road-rules.js';
import {chapterNow,taskNow,storyOf} from './story-rules.js';

export const hours=[16,17,18,19];
export const gap=3*3600e3;
const minute=60e3,day=864e5;
// Children sleep and go to school. Nothing rings from 20:30 to 6:30.
export const quiet=at=>{const d=new Date(at),m=d.getHours()*60+d.getMinutes();return m<390||m>=1230;};
const doneAt=b=>Number.isFinite(b.startedAt)?b.startedAt+1000*(30+10*b.level):0;

function invite(s,turn){
 // A child inside the long story hears about the page they are on.
 const task=s.story&&!s.story.old&&taskNow(s);
 if(task&&(turn%2||!dinoStage(s)))return {title:'Chương '+(storyOf(s).at+1)+' · '+chapterNow(s).name,body:task.title+'.',open:'quest'};
 const stage=dinoStage(s),name=dinoName(s),stop=nextStop(s);
 const dino=stage==='egg'?{title:'Quả trứng vẫn ấm',body:'Ghé làng xem Trạng Cóc bày cách ấp trứng nhé.'}:
  stage?{title:name+' có ba việc mới',body:'Chia khẩu phần, đọc sổ chăm sóc và tập lệnh tiếng Anh.'}:null;
 const road=stop?.kind==='exam'?{title:'Đường tới khoa thi',body:'Mỗi bài đúng hoặc sao mới đưa em gần trường thi hơn.'}:
  {title:'Trạng Cóc có câu đố',body:'Giải bằng cách thử trên đồ vật. Thử sai bao nhiêu lần cũng được.'};
 return turn%2===0&&dino?{...dino,open:'dino'}:{...road,open:'road'};
}
// wish: {village, daily, hour}. told: when the last village notice was due.
export function noticePlan(s,wish,now=Date.now(),told=0){
 const out=[];
 if(!s)return out;
 if(wish.village){
  const v=s.worlds[s.active],work=[];
  for(const b of Object.values(v.buildings))if(doneAt(b)>now)work.push([doneAt(b),(BUILDINGS[b.type]?.name||'Ngôi nhà')+' đã xây xong']);
  if(v.crop&&cropStage(v,now)<3)work.push([v.crop.at+minute,'Luống rau tới lúc hái']);
  if(work.length){
   // One notice for everything, a minute after the last job, never two close together.
   const at=Math.max(...work.map(w=>w[0]),now)+minute;
   if(at>=told+gap&&!quiet(at))out.push({at,kind:'lang',title:'Làng có tin vui',body:work.map(w=>w[1]).slice(0,2).join('. ')+'.',open:''});
  }
 }
 if(wish.daily){
  const base=new Date(now);base.setHours(hours.includes(wish.hour)?wish.hour:18,0,0,0);
  // Fewer and fewer, then silence. Coming back starts it again.
  [1,2,4,7].forEach((d,i)=>{const t=new Date(base);t.setDate(t.getDate()+d);out.push({at:t.getTime(),kind:'hoc'+i,...invite(s,i)});});
 }
 return out.sort((a,b)=>a.at-b.at);
}
