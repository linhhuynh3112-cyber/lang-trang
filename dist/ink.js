// Shapes in the ink line of the logo, shared by the living story scenes and by
// tools/scene-art.mjs, which draws the still pictures.
import {mark} from './logo.js';
export const K='#2b211c',R='#c33d27',Y='#f2b632',B='#1f5a6b',G='#5c8a3f',P='#fff3d6',W='#b9743a',T='#3fa287',S='#f7c795',river='#3f9db0';
export const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
export const at=(x,y,k,body,extra='')=>`<g transform="translate(${x} ${y}) scale(${k})${extra}">${body}</g>`;
export const ink=(w,body)=>`<g stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none">${body}</g>`;
export const star=`<circle r="98" stroke-width="9"/><circle r="98" stroke="${Y}" stroke-width="3"/><path d="M0-92 27-32 92-28 42 16 58 80 0 44-58 80-42 16-92-28-27-32z" fill="${Y}"/><path d="M0-46 14-15 46-13 21 8 29 40 0 22-29 40-21 8-46-13-14-15z" fill="${R}"/><circle r="13" fill="${P}"/><path d="M-98 6q-22 20-14 44m210-44q22 20 14 44" stroke="${R}" stroke-width="12"/>`;
export const swallow=`<path d="M0 0q-30-34-74-28 30 8 40 30-24 4-34 18 30-8 52-2 20 22 44 14l28-8-20-12Q30-18 0 0z" fill="${B}"/><path d="M4 18q18 6 32-6-12-10-24-8z" fill="${P}" stroke-width="3"/>`;
export const bough=`<path d="M-70 40q-22-34 12-46 0-34 34-32 24-26 50 0 34-4 34 32 34 12 10 46z" fill="#d9695a"/><g fill="#f0a58f" stroke="none"><circle cx="-34" cy="4" r="8"/><circle cx="2" cy="-14" r="8"/><circle cx="34" cy="8" r="8"/><circle cx="-4" cy="20" r="7"/></g>`;
export const bridge=`<path d="M-150 40Q0-90 150 40L128 64Q88 14 50 6 0-2-50 6-88 14-128 64z" fill="${R}"/><path d="M-150 14Q0-118 150 14" stroke-width="9"/><path d="M-116-12v32M-70-38v34M-24-50v34M24-50v34M70-38v34M116-12v32" stroke-width="7"/>`;
export const tower=`<path d="M-24 80V48h48v32zM-20 34V8h40v26zM-15-6v-20h30v20z" fill="${P}"/><path d="M-50 52q20-4 24-20h52q4 16 24 20zM-42 10q16-4 20-18h44q4 14 20 18zM-32-26q14-4 18-18h28q4 14 18 18z" fill="${R}"/><path d="M0-44v-26M-8-58H8"/>`;
export const cloud=(c=P)=>`<path d="M-90 26q-34-6-26-34 10-22 34-16 4-34 40-34 24 0 34 20 22-16 44 2 10-4 20 4 34-4 38 24 2 30-32 34z" fill="${c}"/><path d="M-62 8q-2-16 14-18 16 0 16 14M14 4q0-18 18-18 16 2 16 16" stroke-width="5"/>`;
export const karst=(c,d)=>`<path d="M-120 120q-6-70 22-120 14-30 34-6 10-60 38-86 26-20 42 18 10 26 12 50 22-26 40 4 28 50 30 140z" fill="${c}"/><path d="M-26-60q-10 26-6 52M22-46q10 24 4 50M-78 24q-8 20-6 40M66 24q10 18 8 40" stroke="${d}"/>`;
export const roofed=(c=R,w=P)=>`<path d="M-62 66V6H62v60z" fill="${w}"/><path d="M-20 66V24h40v42z" fill="#5b3324"/><path d="M-48 22h18v18h-18zm78 0h18v18H30z" fill="${B}"/><path d="M-86 14Q-60 4-52-34H52Q60 4 86 14z" fill="${c}"/><path d="M-60-8q60 12 120 0M-36-32l-10 40M-12-33l-3 44M12-33l3 44M36-32l10 40" stroke-width="4"/><path d="M-56-36h112" stroke-width="11"/>`;
export const bush=(c=G)=>`<path d="M-70 40q-22-34 12-46 0-34 34-32 24-26 50 0 34-4 34 32 34 12 10 46z" fill="${c}"/><path d="M-30 6q8-14 22-6M16-2q12-12 24 0" stroke-width="4"/>`;
export const lotus=(c='#e98b86',d='#f7c0ac')=>`<path d="M0 40Q-84 36-92-8q34-4 54 14z" fill="${c}"/><path d="M0 40Q84 36 92-8q-34-4-54 14z" fill="${c}"/><path d="M0 40Q-58 6-56-46q34 8 48 40zM0 40Q58 6 56-46 22-38 8-6z" fill="${d}"/><path d="M0 42Q-36-10 0-66 36-10 0 42z" fill="${c}"/><path d="M0 42q-40-6-60-24M0 42q40-6 60-24" stroke-width="4"/>`;
export const pad=(c=G)=>`<path d="M0 0 78-14Q58-38 0-38-84-36-86 0-84 36 0 38 62 36 82 12z" fill="${c}"/><path d="M0 0-60-16M0 0l-58 20M0 0l4 34M0 0l12-34" stroke-width="3.5"/>`;
export const lantern=(c=R)=>`<path d="M0-86v30"/><ellipse rx="44" ry="42" fill="${c}"/><path d="M-16-40q-20 40 0 80M16-40q20 40 0 80" stroke-width="5"/><path d="M-22-44h44v9h-44zm0 80h44v9h-44z" fill="${Y}"/><path d="M0 46v34m-8-22v18m16-18v18" stroke="${Y}" stroke-width="6"/>`;
export const boat=(sail)=>`<path d="M-90 0Q0 26 90 0 74 40 50 42H-50Q-74 40-90 0z" fill="${W}"/><path d="M-72 16q72 18 144 0" stroke="${Y}"/>${sail?`<path d="M0 6V-104"/><path d="M8-100Q74-70 66-8 34 0 8-6zM-8-84q-48 26-46 74 24 8 46 4z" fill="${R}"/><path d="M14-66q26 8 46 26M12-36q26 6 52 16" stroke-width="4"/>`:`<path d="M-44 6q4-50 48-50t44 50q-46 14-92 0z" fill="#dcae62"/><path d="M-20 10q0-40 8-50M22 10q2-36-4-50" stroke-width="4"/>`}`;
export const field=(c1,c2)=>`<path d="M-200 0Q0-46 200 0q22 44 0 80-200 40-400 0-22-36 0-80z" fill="${c1}"/>${many(9,i=>`<path d="M${-160+i*40} ${10-Math.sin(i/8*3.14)*20}q-6-22-16-26m16 26q0-24 2-32m-2 32q8-20 16-24" stroke="${c2}" stroke-width="6"/>`)}<path d="M-206 40Q0 4 206 40" stroke-width="4"/>`;
export const head=mark.slice(0,mark.lastIndexOf('<g transform="translate(172 140)'))+'</g>';
export const leg=(d,foot)=>`<path d="${d}" stroke-width="86"/><path d="${d}" stroke="${T}" stroke-width="64"/><g transform="translate(${foot})"><path d="M-40 6q4-32 40-32t42 32q-4 22-42 22T-40 6z" fill="${T}"/><path d="M-22 24q0-14 10-14t10 14m8 0q0-14 10-14t10 14" fill="${P}" stroke-width="7"/></g>`;
export const rider=ink(13,`
 <path d="M190 500Q70 470 20 370q-14-34 18-30 60 60 170 60z" fill="${T}"/>
 ${leg('M250 560 150 640','118 664')}${leg('M560 590 660 640','702 660')}
 <path d="M150 480q10-150 210-160 200-8 290 60 60 60 30 140-40 100-250 108Q160 640 150 480z" fill="${T}"/>
 <path d="M230 590q150 60 330 6 60-20 90-70-60 40-200 40-140 4-220 24z" fill="${P}"/>
 <g fill="#2f7f6b" stroke="none"><circle cx="220" cy="440" r="17"/><circle cx="262" cy="396" r="11"/><circle cx="210" cy="500" r="11"/></g>
 ${leg('M300 600 226 690','196 716')}${leg('M600 610 716 700','758 712')}
 <path d="M300 352q90-26 190 0l14 74q-110 34-216 0z" fill="${R}"/><path d="M296 408q102 30 206 0" stroke="${Y}" stroke-width="9"/>
 <path d="M336 214C270 190 190 230 92 190c30 50 20 88-34 116 100 34 200 20 292-2z" fill="${R}"/><path d="M84 282q120 26 240 0M96 208q22 34 4 62" stroke="${Y}" stroke-width="8"/>
 <path d="M340 336q-26 66 8 96l66-8q-6-46 8-90z" fill="${P}"/><path d="M350 428q-4 34 8 42 40 8 50-8-4-18-18-24l-6-16z" fill="${S}"/>
 <path d="M330 204h104q30 74 34 148-78 26-168 0 6-80 30-148z" fill="${B}"/><path d="M304 318q80 22 160 0" stroke="${Y}" stroke-width="13"/><path d="M384 206v104" stroke="${Y}" stroke-width="7"/>
 <path d="M440 236 516 142" stroke-width="58"/><path d="M440 236 510 150" stroke="${B}" stroke-width="36"/><path d="M500 162l20-24" stroke="${Y}" stroke-width="34" stroke-linecap="butt"/>
 <path d="M514 150 566-30" stroke-width="17"/><path d="M514 150 566-30" stroke="${W}" stroke-width="7"/>${at(582,-92,1.04,star,' rotate(12)')}
 <circle cx="522" cy="126" r="25" fill="${S}"/>
 <path d="M330 236q-24 60 30 92" stroke-width="54"/><path d="M330 236q-24 60 26 88" stroke="${B}" stroke-width="32"/><circle cx="366" cy="330" r="22" fill="${S}"/>
 <path d="M318-26q-46-60 14-84 60-14 64 44l-14 36z" fill="${K}"/><path d="M318-34q34-16 70 0" stroke="${R}" stroke-width="16"/>
 <path d="M264 92q-20-128 102-132 118 4 110 124 0 20-12 40-60-40-200-32z" fill="${K}"/>
 <path d="M286 96q0-76 88-76t92 80q-2 96-92 98-86-2-88-102z" fill="${S}"/><circle cx="292" cy="116" r="20" fill="${S}"/>
 <path d="M282 78q90-54 190 0 0-90-92-102-92 6-98 102z" fill="${K}"/><path d="M276 66q100-46 200 2l2-32q-104-46-206-2z" fill="${R}"/><circle cx="398" cy="34" r="21" fill="${Y}"/>
 <path d="M276 54q-60-6-86-44 4 40 28 56-30 10-52 0 40 44 112 22z" fill="${R}"/>
 <g fill="${K}" stroke="none"><ellipse cx="362" cy="106" rx="13" ry="17"/><ellipse cx="434" cy="106" rx="12" ry="17"/></g><g fill="#fff" stroke="none"><circle cx="367" cy="99" r="5"/><circle cx="439" cy="99" r="5"/></g>
 <path d="M372 138q30 10 56 0-6 38-30 38-22-2-26-38z" fill="#8e2a1c" stroke-width="9"/><path d="M384 162q14-10 30 0-6 14-16 14t-14-14z" fill="#ef8b6b" stroke="none"/><g fill="#ee8a6c" stroke="none"><circle cx="338" cy="138" r="13"/><circle cx="450" cy="138" r="11"/></g>
 ${at(520,176,.94,head)}
 <path d="M560 560q50 34 110 20" stroke="${R}" stroke-width="16"/><path d="M596 578q6 46 30 46t32-44z" fill="${Y}"/><circle cx="627" cy="628" r="8" fill="${K}"/>`);
export const water=(w,y0,y1,c)=>many(Math.round((y1-y0)/9),i=>`<path d="M${Math.round((i*.618034)%1*w)} ${Math.round(y0+(i*.7548777)%1*(y1-y0))}q14-12 28 0t28 0" stroke="${c}" stroke-width="5"/>`);
export const rays=(cx,cy,r,n,c)=>`<g fill="${c}">${many(n,i=>{const a=2*Math.PI*i/n,p=t=>`${(cx+r*Math.cos(t)).toFixed(0)} ${(cy+r*Math.sin(t)).toFixed(0)}`;return `<path d="M${cx} ${cy}L${p(a-.09)}L${p(a+.09)}z"/>`;})}</g>`;
export const sun=(x,y,r,c=Y)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
export const stars=(n,h=520,c=Y)=>`<g fill="${c}">${many(n,i=>`<circle cx="${Math.round((i*.618034)%1*1200)}" cy="${Math.round((i*.7548777)%1*h)}" r="${2.5+i%3*1.4}"/>`)}</g>`;
export const ground=(y,c,dip=40)=>`<path d="M-20 ${y}Q300 ${y-dip} 620 ${y}T1220 ${y-dip/2}V1230H-20z" fill="${c}"/>`;
export const fire=`<path d="M-54 44 54 16M54 44-54 16" stroke-width="24"/><path d="M-54 44 54 16M54 44-54 16" stroke="${W}" stroke-width="12"/><path d="M0 20q-58-10-40-70 14 14 22 10-6-52 34-82-4 34 20 50 16 16 8 52-10 34-44 40z" fill="#e8743a"/><path d="M4 18q-28-12-16-44 10 6 14 0 0-20 12-30 2 24 12 36 4 28-22 38z" fill="${Y}"/>`;
export const tent=`<path d="M-120 100 0-110 120 100z" fill="#d8b25a"/><path d="M-20 100 0-20 26 100z" fill="#5b3324"/><path d="M0-110l-22-34M0-110l22-34M-80 32l-26 66M80 32l26 66M-46-30l-12 40M46-30l12 40" stroke-width="7"/>`;
export const drumSide=(lit)=>`<path d="M-150-70q-14 60 34 92-10 60-44 96h320q-34-36-44-96 48-32 34-92z" fill="${lit?'#c98b2e':'#6f5a3c'}"/><ellipse cy="-70" rx="150" ry="44" fill="${lit?'#f2b632':'#8a7350'}"/><ellipse cy="-70" rx="104" ry="29"/><ellipse cy="-70" rx="56" ry="15"/><path d="M0-84v28M-26-76l52 12M26-76l-52 12" stroke-width="5"/><path d="M-116 24q116 30 232 0M-132 62q132 34 264 0" /><path d="M-100-4l16 22 16-22 16 22 16-22 16 22 16-22 16 22 16-22 16 22 16-22 16 22 16-22" stroke-width="5"/>`;
export const frogOn=`<path d="M-44 34q-10-44 44-48 54 4 44 48z" fill="#8aa84a"/><circle cx="-20" cy="-14" r="14" fill="#8aa84a"/><circle cx="20" cy="-14" r="14" fill="#8aa84a"/><circle cx="-20" cy="-14" r="6" fill="${P}"/><circle cx="20" cy="-14" r="6" fill="${P}"/><path d="M-20 10q20 12 40 0" stroke-width="5"/><path d="M-24-26q0-22 24-22t24 22z" fill="${K}"/><path d="M-24-30-60-38m84 8 36-8" stroke-width="9"/>`;
export const chimney=(h,c='#a9502c')=>`<path d="M-26 0 -18 ${-h}h36L26 0z" fill="${c}"/><path d="M-22 ${-h}h44v-18h-44z" fill="${P}"/><path d="M0 ${-h-34}q-40-20-10-56-10-44 40-46 48 4 34 48 16 40-26 50z" fill="#e6dcc3"/>`;
export const factory=`<path d="M-260 120V-10l80-60v60l80-60v60l80-60v60l80-60v60h100V120z" fill="#b8603a"/><path d="M-220 40h50v44h-50zm90 0h50v44h-50zm90 0h50v44h-50zm90 0h50v44H50z" fill="${Y}"/>`;
export const gear=(r,c,n=10)=>`<g fill="${c}">${many(n,i=>`<path transform="rotate(${i*360/n})" d="M${-r*.16} ${-r*1.18}h${r*.32}v${r*.3}h${-r*.32}z"/>`)}<circle r="${r}"/></g><circle r="${r*.32}" fill="${P}"/>`;
export const crate=`<path d="M-46-40h92v80h-92z" fill="#d79a52"/><path d="M-46-14h92m-92 28h92M-20-40v80M20-40v80" stroke-width="5"/>`;
export const mast=`<path d="M0-240-60 120M0-240 60 120M-46 40h92M-34-40h68M-22-120h44M-46 40l80-80M46 40l-80-80m12-80 34 80" stroke-width="10"/><circle cy="-246" r="16" fill="${R}"/><path d="M-56-290q-34 44 0 88m112-88q34 44 0 88M-92-316q-58 70 0 140m184-140q58 70 0 140" stroke="${Y}" stroke-width="10"/>`;
export const dome=`<path d="M-150 120V20h300v100z" fill="${P}"/><path d="M-130 20q0-130 130-130T130 20z" fill="#4f9fb5"/><path d="M-10-108 84-196l44 44-94 92" fill="#a99c86"/><path d="M84-196l44 44 20-20-44-44z" fill="${Y}"/><path d="M-24 120V60h48v60z" fill="#5b3324"/>`;
export const rocket=`<path d="M0-300q92 96 74 270H-74Q-92-204 0-300z" fill="${P}"/><path d="M0-300q46 40 62 104H-62Q-46-260 0-300z" fill="${R}"/><circle cy="-130" r="34" fill="#4f9fb5"/><path d="M-74-90q-66 40-62 120l66-34zM74-90q66 40 62 120l-66-34z" fill="${R}"/><path d="M-40-30h80l-10 34h-60z" fill="#a99c86"/><path d="M-34 6q-22 70 34 150 56-80 34-150z" fill="${Y}"/><path d="M-16 8q-10 40 16 84 26-44 16-84z" fill="#e8743a"/>`;
export const banyan=`<path d="M-40 160q16-120-30-190M40 160q-12-110 34-180M0 160V-60" stroke-width="58"/><path d="M-40 160q16-120-30-190M40 160q-12-110 34-180M0 160V-60" stroke="${W}" stroke-width="38"/>${[[-150,-90,2],[0,-160,2.4],[150,-90,2],[-70,-60,1.7],[80,-50,1.7]].map(([x,y,k])=>at(x,y,k,bush(G))).join('')}<path d="M-120-20v90M-86 0v110M110-20v100M146-30v70" stroke="${W}" stroke-width="7"/>`;
export const crater=(rx,c)=>`<ellipse rx="${rx}" ry="${rx*.3}" fill="${c}"/><path d="M${-rx*.7} ${-rx*.05}q${rx*.7} ${-rx*.26} ${rx*1.4} 0" stroke-width="4"/>`;
export const forge=`<path d="M-130 130q-20-190 60-230h140q80 40 60 230z" fill="#8f3a26"/><path d="M-60 130V40q0-60 60-60t60 60v90z" fill="${K}"/><g transform="translate(0 100) scale(1.05)">${fire}</g><path d="M-50-100h100v-60H-50z" fill="#a9452b"/><path d="M-110 20h40m140 0h40M-118 70h40m156 0h40" stroke-width="5"/>`;
export const stall=`<path d="M-90 110V-30M90 110V-30" stroke-width="13"/><path d="M-110 40H110v70H-110z" fill="${W}"/><path d="M-116-90H116l14 56H-130z" fill="${R}"/><path d="M-60-90l-8 56h46l6-56zM30-90l6 56h46l-10-56z" fill="${P}"/>${many(6,i=>`<circle cx="${-84+i*34}" cy="26" r="16" fill="${[Y,R,G][i%3]}"/>`)}`;
export const pillar=`<path d="M-26 160V-120h52v280z" fill="${P}"/><path d="M-42-120h84v-24h-84zM-40 160h80v20h-80z" fill="#ddd0b4"/><path d="M-9-116v272M9-116v272" stroke-width="4"/>`;
export const tablet=`<path d="M-60-70h112q12 60 0 140H-56q-14-70-4-140z" fill="#c98a5a"/><path d="M-36-40h20m14 0h30M-36-10l14 14 14-14M10-10h24M-36 26h44m14 0h14" stroke-width="7"/>`;
export const gate=`<path d="M-190 170V-40M190 170V-40" stroke-width="52"/><path d="M-190 170V-40M190 170V-40" stroke="${R}" stroke-width="34"/><path d="M-280-40q60-14 72-70h416q12 56 72 70z" fill="${R}"/><path d="M-200-110q40-8 48-50h304q8 42 48 50z" fill="${Y}"/><path d="M-130-34h260v56h-260z" fill="${Y}"/>`;
export const flag=(c)=>`<path d="M0 160V-120" stroke-width="10"/><path d="M4-116h96l-24 26 24 26-24 26 24 26H4z" fill="${c}"/><path d="M18-98h40v56H18z" fill="${Y}"/>`;
