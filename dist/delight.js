import {preferences} from './preferences.js';

const quiet=()=>document.documentElement.classList.contains('low-motion');
// Coins leave the answer card and land in a purse in the lesson heading.
export function flyReward(dialog,from,subject,amount,total,glyph,format=String){
 const heading=dialog.querySelector('.panel-heading');
 if(!heading||!amount)return;
 heading.querySelector('.lesson-purse')?.remove();
 const purse=document.createElement('span');
 purse.className='lesson-purse';purse.innerHTML=glyph+'<b></b>';
 const text=purse.querySelector('b');
 heading.lastElementChild.before(purse);
 if(quiet()||!from||!dialog.animate){text.textContent=format(total);return;}
 text.textContent=format(total-amount);
 const a=from.getBoundingClientRect(),b=purse.getBoundingClientRect(),n=Math.min(8,amount);
 let landed=0;
 for(let i=0;i<n;i++){
  const coin=document.createElement('i');
  coin.className='coin-fly '+subject;coin.innerHTML=glyph;coin.setAttribute('aria-hidden','true');
  coin.style.left=a.left+a.width/2-15+'px';coin.style.top=a.top+a.height/2-15+'px';
  dialog.append(coin);
  const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2,side=(i%2?1:-1)*(28+i*9);
  coin.animate([{transform:'scale(.3)',opacity:0},{transform:`translate(${side}px,${-34-i*4}px) scale(1.15)`,opacity:1,offset:.32},{transform:`translate(${dx}px,${dy}px) scale(.6)`,opacity:1}],
   {duration:620+i*70,delay:i*45,easing:'cubic-bezier(.45,.05,.4,1)',fill:'both'}).finished.catch(()=>{}).then(()=>{
    coin.remove();landed++;
    text.textContent=format(Math.round(total-amount+amount*landed/n));
    purse.classList.remove('up');void purse.offsetWidth;purse.classList.add('up');
   });
 }
}
const asked='lang-sound-asked';
// Sound stays off until somebody chooses. Ask once, without blocking play.
export const soundOpen=audio=>audio.supported&&!preferences.getItem(asked)&&!['lang-audio-music','lang-audio-feedback','lang-audio-env','lang-quiet','lang-village-audio'].some(k=>preferences.getItem(k)!==null);
export function welcomeSound(audio){
 preferences.setItem(asked,'1');
 audio.update('muted','on',false);
 audio.update('music','level',.6);audio.update('env','level',.6);
 for(const k of ['music','env','feedback'])audio.update(k,'on',true);
}
export function askForSound(audio){
 if(!soundOpen(audio)||document.querySelector('.sound-ask'))return;
 const box=document.createElement('div');
 box.className='sound-ask';box.setAttribute('role','group');box.setAttribute('aria-label','Âm thanh');
 box.innerHTML='<span>Bật nhạc và tiếng làng?</span><button type="button">Bật</button><button type="button">Để im</button>';
 const [yes,no]=box.querySelectorAll('button');
 const done=()=>{preferences.setItem(asked,'1');box.remove();};
 yes.onclick=()=>{done();welcomeSound(audio);};
 no.onclick=done;
 (document.querySelector('main.game')||document.body).append(box);
}
