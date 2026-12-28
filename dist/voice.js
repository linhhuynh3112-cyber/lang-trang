// English listening uses the voices already on the device. Nothing is sent away
// by this game. A device without an English voice shows the script instead.
const synth=()=>globalThis.speechSynthesis;
let timer=0,token=0;
export function englishVoices(){
 const all=synth()?.getVoices?.()||[];
 const en=all.filter(v=>/^en([-_]|$)/i.test(v.lang));
 return [...en.filter(v=>/GB|UK/i.test(v.lang)),...en.filter(v=>!/GB|UK/i.test(v.lang))];
}
export const canVoice=()=>!!synth()&&typeof SpeechSynthesisUtterance!=='undefined';
export function hush(){
 token++;clearTimeout(timer);synth()?.cancel();
}
// lines: [who,text]. Different speakers get different pitch, and a different
// voice when the device has one. onLine(-1) means finished or failed.
export function say(lines,{rate=.86,onLine=()=>{}}={}){
 hush();
 if(!canVoice())return false;
 const mine=++token,voices=englishVoices(),cast=[...new Set(lines.map(l=>l[0]))];
 let i=0;
 const next=()=>{
  if(mine!==token)return;
  if(i>=lines.length){onLine(-1);return;}
  const [who,text]=lines[i],k=cast.indexOf(who),u=new SpeechSynthesisUtterance(text);
  const voice=voices[k%Math.max(1,Math.min(voices.length,3))];
  if(voice)u.voice=voice;
  u.lang=voice?.lang||'en-GB';u.rate=rate;u.pitch=[1.05,.82,1.3,.95][k%4];
  onLine(i);i++;
  let over=false;
  // Some phones never report the end of a line. Move on after a fair wait.
  const go=()=>{if(over||mine!==token)return;over=true;clearTimeout(timer);timer=setTimeout(next,320);};
  u.onend=go;u.onerror=e=>{if(e.error==='interrupted'||e.error==='canceled')return;go();};
  timer=setTimeout(go,2500+text.length*160/rate);
  synth().speak(u);
 };
 next();
 return true;
}
// Practice recording stays in this page's memory and is dropped with the step.
export function recorder(){
 if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined')return null;
 let rec,stream,url='',cancelled=false;
 const free=()=>{stream?.getTracks().forEach(t=>t.stop());stream=null;};
 return {
  async start(){
   if(url)URL.revokeObjectURL(url);url='';cancelled=false;
   stream=await navigator.mediaDevices.getUserMedia({audio:true});
   if(cancelled){free();return;}
   const parts=[];rec=new MediaRecorder(stream);
   rec.ondataavailable=e=>parts.push(e.data);
   this.done=new Promise(ok=>{rec.onstop=()=>{free();if(!cancelled)url=URL.createObjectURL(new Blob(parts,{type:rec.mimeType}));ok(url);};});
   rec.start();
  },
  stop(){if(rec?.state==='recording')rec.stop();return this.done;},
  drop(){cancelled=true;if(rec?.state==='recording')rec.stop();free();if(url)URL.revokeObjectURL(url);url='';}
 };
}
