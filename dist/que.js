// Chuyện quê: three sayings a day, each right one turns up a picture of home, and one
// visit to every feast of the year.
import {cards,cardById,sayings} from './que-cards.js';
import {hash,random} from './questions.js';
import {dayKey,freshDay} from './village-history.js';
import {feastNow} from './lich-am.js';
export const dailySayings=3;
export const queOf=s=>s.que||{cards:[],le:[],day:'',done:0,n:0};
export const sayingsLeft=(s,day=dayKey(new Date()))=>{const q=queOf(s);return !q.day||freshDay(q.day,day)?dailySayings:dailySayings-q.done;};
export const sayingNow=s=>{const n=queOf(s).n,round=Math.floor(n/sayings.length),order=sayings.map((_,i)=>[hash([s.seed,'tn',round,i].join('|')),i]).sort((a,b)=>a[0]-b[0]),x=sayings[order[n%sayings.length][1]];
 const rng=random(hash(s.seed+'|o|'+n)),words=x.words.slice();for(let i=words.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[words[i],words[j]]=[words[j],words[i]];}
 return {...x,n,words,right:words.indexOf(x.words[0])};};
const make=s=>s.que??={cards:[],le:[],day:'',done:0,n:0};
const nextCard=s=>{const left=cards.filter(c=>!queOf(s).cards.includes(c.id));return left.length?left[hash(s.seed+'|the|'+left.length)%left.length].id:null;};
export function answerSaying(s,n,pick,day=dayKey(new Date())){
 const x=sayingNow(s);
 if(sayingsLeft(s,day)<=0)return 'Hôm nay em đã giải đủ '+dailySayings+' câu. Mai có câu mới.';
 if(x.n!==n)return 'Câu này đã xong rồi.';
 if(pick!==x.right)return {correct:false};
 const q=make(s),fresh=!q.day||freshDay(q.day,day),card=nextCard(s);
 q.done=fresh?1:q.done+1;if(fresh)q.day=day;q.n++;if(card)q.cards.push(card);
 s.wallet.vi+=3;
 return {correct:true,card,why:x.why};
}
export function visitFeast(s,key,now=new Date()){
 const f=feastNow(now);if(!f||f.key!==key)return 'Ngày hội này chưa tới hoặc đã qua.';
 if(queOf(s).le.includes(key))return 'Em đã nhận quà của ngày hội này.';
 const q=make(s);q.le.push(key);if(q.le.length>60)q.le.shift();
 if(f.card&&!q.cards.includes(f.card))q.cards.push(f.card);
 for(const k of ['math','vi','en'])s.wallet[k]+=8;
 return {feast:f.id,card:f.card||null};
}
export function validQue(q){
 if(q===undefined)return true;
 const list=(a,most,ok)=>Array.isArray(a)&&a.length<=most&&new Set(a).size===a.length&&a.every(ok);
 return !!q&&typeof q==='object'&&!Array.isArray(q)&&list(q.cards,cards.length,id=>typeof id==='string'&&Object.hasOwn(cardById,id))&&list(q.le,60,k=>typeof k==='string'&&/^[a-z-]{2,20}-\d{4}$/.test(k))&&
  (q.day===''||/^\d{4}-\d{2}-\d{2}$/.test(q.day))&&Number.isInteger(q.done)&&q.done>=0&&q.done<=dailySayings&&Number.isSafeInteger(q.n)&&q.n>=0;
}
