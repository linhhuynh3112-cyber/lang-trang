// A visual scene only. The real trip owns every operation and reward.
export const mamEnd=3.55;
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
const range=(t,a,b)=>ease((t-a)/(b-a));
export function mamPose(seconds,{reduce=false,reply=false}={}){
 const t=reduce?mamEnd:Math.max(0,Math.min(seconds,mamEnd));
 const fall=t>=.69,roll=range(t,.69,1.53);
 const down=range(t,1.46,2.28),up=range(t,2.52,3.16);
 const phase=reply?'reply':t<.69?'carry':t<1.53?'drop':t<2.53?'point':t<3.16?'look-up':'wait';
 return {phase,lean:reply?.06:.24*down*(1-.76*up),
  gaze:reply?0:range(t,.69,1.38)*(1-.55*up),reach:reply?.4:range(t,1.5,2.3),
  blink:!reduce&&!reply&&t>3.24&&t<3.38,
  carrot:{shown:!reply,y:fall?.26+.29*roll:.26,x:fall?.11+.045*roll:.11,
    z:fall?.035+Math.max(0,1-(t-.69)/.58)**2*.45:.485,roll}};
}
export function mamKey(v){return JSON.stringify([v.planet,v.terrain,v.seed]);}
