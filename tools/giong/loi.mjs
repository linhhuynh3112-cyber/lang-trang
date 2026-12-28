// Every recorded line of the story, in one list. The name of a file never changes;
// the words travel with it so a changed sentence shows up as an old recording.
import {chapters} from '../../dist/story-book.js';
import {frogLines} from '../../dist/frog-lines.js';
import {teuList} from '../../dist/teu-lines.js';
import {book} from '../../dist/story-rules.js';
export const voices={
 ke:['Quỳnh Anh',0,.97],coc:['Thanh Bình',-1.5,1],em:['Trúc Ly',3.2,1],mam:['Ngọc Huyền',4,1.04],thu:['Kim Thanh',-1,.95],
 son:['Thái Sơn',0,1],may:['Ngọc Linh',1.5,1.02],cuoi:['Adam bựa',.5,1],lua:['Mỹ Duyên',0,1.03],teu:['Adam bựa',4.5,1.05]
};
export const silent=['ba','trong'];
export const lines=()=>[
 ...chapters.flatMap(c=>['open','close'].flatMap(part=>c[part].map(([who,text],i)=>({id:`${c.id}-${part==='open'?'mo':'het'}-${i}`,who,text})))),
 ...book.flatMap(c=>c.tasks.map(t=>({id:'viec-'+t.id,who:silent.includes(t.who)?'coc':t.who,text:t.why}))),
 ...Object.entries(frogLines).map(([id,text])=>({id,who:'coc',text})),
 ...teuList.map(({id,who,text})=>({id,who,text}))
].filter(l=>!silent.includes(l.who));
if(process.argv[1]?.endsWith('loi.mjs'))console.log(JSON.stringify({voices,lines:lines()},null,1));
