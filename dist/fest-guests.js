// Who may join the march besides the troupes won in games.
import {dinoStage} from './road-rules.js';
export const guestsOf=s=>{
 const list=[],guild=s.worlds?.[s.origin]?.guild;
 if(['young','adult'].includes(dinoStage(s)))list.push('basung');
 if(guild)list.push(guild);
 return list;
};
