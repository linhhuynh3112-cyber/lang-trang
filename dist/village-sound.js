import {preferences} from './preferences.js';
import {climate} from './climate.js';
import {scoreBar,surroundings} from './village-score.js';

const effects={
 basket:[210],balanced:[392,523],festival:[392,494,587,784,880],cap:[392,523,659,784,1047],noi1:[587,659,784],noi2:[659,784,880],noi3:[784,880,1047],noi4:[880,1047,1175],noi5:[1047,1175,1319],truot:[392,330,262],vit:[311,262],dau:[131],phao:[220,196,220,196],teu:[659,784],
 cheer:[523,659,784,1047],oops:[440,330,370],good:[523,659,784],build:[392,494,587]
};
// Recorded sounds. The tones above stay for a browser that cannot decode them yet.
const samples={tap:'cham',good:'dung',correct:'dung',oops:'sai',wrong:'sai',wood:'go','wood-level':'xay',build:'xay',cheer:'vui',festival:'hoi',wheel:'banh',soup:'sup',coin:'xu',open:'mo',page:'giay',
 tung1:'tung1',tung2:'tung2',tung3:'tung3',tung4:'tung4',tung5:'tung5',frog:'coc',growl:'gru',
 noi1:'noi1',noi2:'noi2',noi3:'noi3',noi4:'noi4',noi5:'noi5',truot:'truot',vit:'vit',dau:'dau',phao:'phao',cap:'cap',teu:'teu'};
// Seconds from one start to the next. The file rings on a little longer, so the end
// of one round fades under the beginning of the following one.
export const tunes={que:62.609,dem:58.182,trang:66.667,hoa:57.6,hoi:60.952,diu:50.526,bi:46.452,khai:36.923,tet:51.429,dongdao:58.776};
// Two day tunes take turns, and a feast brings its own.
export const tuneFor=(planet,hour,feast)=>planet==='moon'?'trang':planet==='mars'?'hoa':feast==='tet'?'tet':hour===3?feast==='den'?'trang':'dem':hour===2?'dongdao':'que';
export const channels={music:'Nhạc nền',env:'Môi trường',feedback:'Phản hồi',voice:'Lời nói'};
const key=k=>'lang-audio-'+k;
export function audioSettings(store=preferences){
 const read=k=>store.getItem(k);
 const village=read('lang-village-audio')==='on';
 const defaults={music:village,env:village,feedback:read('lang-quiet')==='false',voice:true};
 const mix={muted:read(key('muted'))==='true'};
 for(const k in channels){
  // Before the split both music and ambience used the environment slider.
  const old=read('lang-volume-'+(k==='music'?'env':k));
  const raw=Number(read(key(k+'-level'))??old??1);
  const level=Number.isFinite(raw)?Math.max(0,Math.min(1,raw)):1;
  mix[k]={on:(read(key(k))??String(defaults[k]))==='true',level};
 }
 return mix;
}

// Track scheduled sources too. Suspending alone would replay stale notes on resume.
function channel(ctx){
 const bus=ctx.createGain(),active=new Set();
 bus.connect(ctx.destination);
 function play(src,at,length,peak,filter,pan=0){
  const gain=ctx.createGain(),end=at+length;
  gain.gain.setValueAtTime(.00001,at);
  gain.gain.linearRampToValueAtTime(peak,at+(filter ? .45 : .016));
  if(filter)gain.gain.linearRampToValueAtTime(.00001,end);
  else gain.gain.exponentialRampToValueAtTime(.00001,end);
  if(filter)src.connect(filter);
  (filter||src).connect(gain);
  const stereo=pan&&ctx.createStereoPanner?.();
  if(stereo){stereo.pan.value=pan;gain.connect(stereo);stereo.connect(bus);}
  else gain.connect(bus);
  active.add(src);
  src.onended=()=>{active.delete(src);src.disconnect();filter?.disconnect();gain.disconnect();if(stereo)stereo.disconnect();};
  src.start(at);src.stop(end);
 }
 return {
  sample(buffer,at,peak=1,pan=0,rate=1){
   const src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=buffer;src.playbackRate.value=rate;gain.gain.setValueAtTime(peak,at);src.connect(gain);
   const stereo=pan&&ctx.createStereoPanner?.();
   if(stereo){stereo.pan.value=pan;gain.connect(stereo);stereo.connect(bus);}else gain.connect(bus);
   active.add(src);src.onended=()=>{active.delete(src);src.disconnect();gain.disconnect();if(stereo)stereo.disconnect();};
   src.start(at);
   return {fade(over=1.2){gain.gain.setTargetAtTime(0,ctx.currentTime,over/3);src.stop(ctx.currentTime+over*1.4);},cut(){active.delete(src);src.onended=null;src.stop();src.disconnect();}};
  },
  level(value){bus.gain.setTargetAtTime(value,ctx.currentTime,.015);},
  stop(){
   for(const src of active){src.disconnect();src.stop();}
   active.clear();
  },
  at(time,pan=0){
   return (from,to,offset,length,peak,type='sine')=>{
    const src=ctx.createOscillator(),at=time+offset;
    src.type=type;src.frequency.setValueAtTime(from,at);
    if(from!==to)src.frequency.exponentialRampToValueAtTime(to,at+length);
    play(src,at,length,peak,null,pan);
   };
  },
  noise(buffer,at,freq,peak){
   const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
   src.buffer=buffer;filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=.55;
   play(src,at,2.5,peak,filter);
  }
 };
}

export function villageSound(current,changed){
 let ducked=false,mix=audioSettings(),ctx,noise,timer,clip,reading,unlocked=false,away=false;
 let sceneKey='',lastScene,pausing,ringing=0;
 let supported=!!(window.AudioContext||window.webkitAudioContext);
 const buses={},tracks={music:scoreBar,env:surroundings},next={},index={};
 // Files are fetched once and kept decoded, except music, where two tunes are plenty.
 const kept=new Map();
 function fetchSound(path){
  if(!ctx?.decodeAudioData)return null;
  if(!kept.has(path)){
   const job={buffer:null,failed:false};kept.set(path,job);
   job.ready=fetch(path).then(r=>{if(!r.ok)throw Error(path);return r.arrayBuffer();}).then(b=>ctx.decodeAudioData(b)).then(b=>job.buffer=b).catch(()=>{job.failed=true;setTimeout(()=>kept.delete(path),20000);return null;});
  }
  return kept.get(path);
 }
 const drop=(folder,most)=>{const old=[...kept.keys()].filter(k=>k.includes(folder));for(const k of old.slice(0,Math.max(0,old.length-most)))kept.delete(k);};
 let theme=null,tune=null,line=null,soft=false;
 function endTune(over){tune?.now?.fade(over);tune=null;}
 // One tune at a time. A new place fades the old tune out and starts its own.
 function playTune(name){
  if(tune?.name!==name){endTune(1.6);tune={name,next:0};}
  const job=fetchSound('./assets/am/nhac/'+name+'.mp3');
  if(!job||job.failed)return false;
  drop('/nhac/',2);
  if(!job.buffer){job.ready.then(()=>{if(tune?.name===name)tick();});return true;}
  if(ctx.currentTime>tune.next-.6){const at=Math.max(tune.next,ctx.currentTime+.05);tune.now=buses.music.sample(job.buffer,at,.62);tune.next=at+tunes[name];}
  return true;
 }
 const visible=()=>!away&&!document.hidden&&document.hasFocus();
 const enabled=k=>!mix.muted&&mix[k].on&&mix[k].level>0;
 function stopVoice(){
  clip?.pause();clip=null;hushLine();
  if(reading){reading=null;window.speechSynthesis?.cancel();}
 }
 function stop(k){
  buses[k]?.stop();next[k]=0;index[k]=0;if(k==='music')tune=null;
 }
 function hushLine(){if(!line)return;const l=line;line=null;l.now?.cut();l.end();levels();}
 function silence(){
  clearTimeout(timer);
  for(const k in buses)stop(k);
  stopVoice();
  if(ctx?.state==='running'&&!pausing){
   pausing=ctx.suspend().catch(()=>{}).then(()=>{
    pausing=null;
    // A quick return can arrive before suspend() finishes.
    if(visible()&&!mix.muted)sync();
   });
  }
 }
 function rustle(freq,peak){
  if(!noise){
   noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*2.5),ctx.sampleRate);
   const data=noise.getChannelData(0);
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  }
  buses.env.noise(noise,next.env,freq,peak);
 }
 // Use the audio clock for rhythm. A late frame starts a fresh bar, never a burst.
 function tick(){
  clearTimeout(timer);
  if(!visible()||mix.muted){silence();return;}
  const s=current();
  // The map's last frame may still belong to the previous planet or preview.
  const preset=s?.watch?.preview||s?.visit?.preview||s?.skyPreset;
  const w=s&&climate(s.v,Math.floor(Date.now()/1000),preset);
  const id=w?[s.v.planet,s.v.seed,s.period,s.era,w.sky,w.hour].join('/'):'';
  const reset=lastScene!==s||id!==sceneKey;
  lastScene=s;sceneKey=id;
  let playing=false;
  // Real music goes on under panels and stories. Tones only fill in when it cannot load.
  const name=theme||(s?tuneFor(s.v.planet,w.hour,s.feast):soft&&tune?.name)||null;
  let real=false;
  if(ctx?.state==='running'&&ctx.decodeAudioData){
   if(name&&enabled('music')){real=playTune(name);if(real)playing=true;}
   else if(tune)endTune(.8);
  }
  for(const k in tracks){
   if(k==='music'&&(real||tune)){next.music=0;continue;}
   if(reset||!enabled(k)||!s)stop(k);
   if(!s||!enabled(k)||ctx?.state!=='running')continue;
   playing=true;
   if(next[k]>ctx.currentTime+.35)continue;
   next[k]=Math.max(next[k],ctx.currentTime+.025);
   const frame={v:s.v,era:s.era,period:s.period,paused:s.paused,weather:w,
    peopleOnScreen:s.peopleOnScreen,ripples:s.ripples};
   const duration=tracks[k](frame,index[k]++,buses[k].at(next[k]),rustle);
   next[k]+=duration;
  }
  if(playing)timer=setTimeout(tick,180);
 }
 function levels(){
  for(const k in buses)buses[k].level(ducked&&!['feedback','voice'].includes(k)?0:mix[k].level*(k==='music'?(line?.4:soft?.5:1):1));
  if(!enabled('feedback'))stop('feedback');
  if(!enabled('voice'))stopVoice();
  else if(clip)clip.volume=mix.voice.level;
 }
 function wake(){
  if(!visible()||mix.muted||!unlocked||!supported)return;
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    for(const k of ['music','env','feedback','voice'])buses[k]=channel(ctx);
    levels();
    ctx.onstatechange=()=>{if(ctx.state==='running')tick();};
    if(ctx.decodeAudioData)for(const f of ['cham','dung','sai','go','giay'])fetchSound('./assets/am/tieng/'+f+'.mp3');
   }
   if(pausing||ctx.state!=='running')ctx.resume().catch(()=>{});
  }catch{supported=false;changed();return false;}
  return true;
 }
 function sync(){
  if(!visible()||mix.muted){silence();return;}
  if(current()&&(enabled('music')||enabled('env')))wake();
  tick();
 }
 function unlock(){
  if(!visible())return;
  unlocked=true;
  if(ctx?.state!=='running')sync();
 }
 function feedback(kind,pan=0){
  if(!enabled('feedback')||!visible())return;
  unlocked=true;
  if(!wake())return;
  const now=ctx.currentTime,job=samples[kind]&&fetchSound('./assets/am/tieng/'+samples[kind]+'.mp3');
  if(job?.buffer){
   if(kind==='tap'){if(now>=ringing)buses.feedback.sample(job.buffer,now,.5,pan);return;}
   ringing=now+(['festival','cheer','cap','phao'].includes(kind)?.8:.3);buses.feedback.stop();buses.feedback.sample(job.buffer,now,.8,pan);return;
  }
  // A tap is quieter than anything it leads to, and never cuts a tune short.
  if(kind==='tap'){if(now>=ringing)buses.feedback.at(now,pan)(560,300,0,.05,.034,'triangle');return;}
  ringing=now+(['festival','cheer','cap','phao'].includes(kind)?.8:.3);
  stop('feedback');
  const tone=buses.feedback.at(ctx.currentTime,pan),oops=kind==='oops';
  if(kind==='wheel'){tone(144,82,0,.13,.055,'triangle');tone(292,199,.06,.08,.032);return;}
  if(kind==='soup'){tone(443,710,0,.14,.048);tone(544,832,.11,.18,.043);tone(785,785,.26,.23,.042);return;}
  if(kind==='wood'||kind==='wood-level'){
   tone(335,175,0,.112,.10,'triangle');
   tone(835,531,0,.058,.046);
   if(kind==='wood-level'){tone(392,392,.09,.18,.065);tone(523,523,.18,.28,.06);}
   return;
  }
  (effects[kind]||[440]).forEach((f,i)=>{
   tone(f,oops?f*(i===2?1.22:.79):f,i*.065,.2,oops ? .042 : .09,oops?'triangle':'sine');
  });
 }
 // One string or drum of the village band, any number of semitones from its own pitch.
 function note(name,semis=0){
  if(!enabled('feedback')||!visible())return false;
  unlocked=true;if(!wake())return false;
  const job=fetchSound('./assets/am/nhaccu/'+name+'.mp3');if(!job)return false;
  const play=()=>{if(job.buffer)buses.feedback.sample(job.buffer,ctx.currentTime,.85,0,2**(semis/12));};
  if(job.buffer)play();else job.ready.then(play);
  return true;
 }
 function update(k,field,value){
  if(k==='muted')mix.muted=value;
  else mix[k][field]=value;
  preferences.setItem(key(k+(field==='level'?'-level':'')),String(value));
  unlocked=true;
  levels();sync();changed();
  if(k==='feedback'&&field==='on'&&value)feedback('good');
 }
 // One recorded sentence. The promise ends with the voice; at() tells how far it is.
 function tell(id,{sound=false}={}){
  stopVoice();
  const none={at:()=>0,playing:()=>false,done:Promise.resolve(false)};
  if(!enabled(sound?'feedback':'voice')||!visible())return none;
  unlocked=true;if(!wake())return none;
  const job=fetchSound(sound?'./assets/am/tieng/'+samples[id]+'.mp3':'./assets/giong/'+id+'.mp3');if(!job)return none;
  drop('/giong/',14);
  let end;const done=new Promise(ok=>end=ok),mine=line={end:()=>end(true),from:0};levels();
  job.ready.then(buffer=>{
   if(line!==mine)return;
   if(!buffer){hushLine();return;}
   mine.from=ctx.currentTime+.03;mine.length=buffer.duration;mine.now=buses[sound?'feedback':'voice'].sample(buffer,mine.from,sound?.9:1);
   const watch=()=>{if(line!==mine)return;if(ctx.currentTime>=mine.from+mine.length)hushLine();else setTimeout(watch,60);};setTimeout(watch,60);
  });
  return {at:()=>mine.now?Math.max(0,ctx.currentTime-mine.from):0,playing:()=>line===mine&&!!mine.now,waiting:()=>line===mine&&!mine.now,done};
 }
 document.addEventListener('click',unlock);
 document.addEventListener('keydown',unlock);
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('blur',silence);
 window.addEventListener('focus',sync);
 window.addEventListener('pagehide',()=>{away=true;silence();});
 window.addEventListener('pageshow',()=>{away=false;sync();});
 window.addEventListener('storage',e=>{
  if(e.key!==null&&!e.key.startsWith(key('')))return;
  mix=audioSettings();levels();sync();changed();
 });
 return {
  tell,note,hush:stopVoice,ready(ids){if(enabled('voice')&&unlocked&&ctx)for(const id of ids)fetchSound('./assets/giong/'+id+'.mp3');},
  // A story or the fair names its own tune. null gives the village tune back.
  theme(name,quiet=false){if(theme===name&&soft===quiet)return;theme=name;soft=quiet;levels();if(name)wake();tick();},
  get mix(){return mix;},get supported(){return supported;},sync,update,feedback,stopVoice,
  // Music steps aside while a child listens to English or records.
  duck(on){if(ducked!==on){ducked=on;levels();}},
  // Somebody else is speaking: a clip, a reading or a recorded line.
  get talking(){return !!(reading||line||clip&&!clip.paused&&!clip.ended);},
  get canSpeak(){return visible()&&enabled('voice');},
  speak(utterance){
   stopVoice();
   if(!this.canSpeak)return;
   reading=utterance;reading.volume=mix.voice.level;
   window.speechSynthesis.speak(reading);
  },
  playClip(url,rate,failed){
   stopVoice();
   if(!this.canSpeak)return;
   const audio=clip=new Audio(url);
   audio.volume=mix.voice.level;audio.playbackRate=rate;
   audio.play().catch(()=>{if(clip===audio)failed();});
  }
 };
}
