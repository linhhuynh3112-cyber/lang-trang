const svg=(view,body)=>`<svg aria-hidden="true" viewBox="${view}">${body}</svg>`;
const bird=`<g stroke="#423455" stroke-width="2.5" stroke-linejoin="round">
 <path d="M35 61v20h8M48 58l8 19h6" fill="none"/>
 <path fill="#fff9da" d="M10 35Q44 32 49 47Q37 15 62 10C86 4 91 36 69 38Q72 74 35 65L4 55L18 50Z"/>
 <path fill="#253855" d="M7 54Q14 34 48 47Q42 68 7 54Z"/>
 <path fill="#d0e9e8" d="M17 47Q36 32 50 45Q46 56 35 54Z"/>
 <path fill="#ff9d26" d="M76 25L99 33L76 34Z"/>
 <circle cx="68" cy="23" r="4" fill="#19264a"/><circle cx="69" cy="21" r="1.4" fill="white" stroke="none"/>
 <path d="M49 20L36 18L60 1L87 14Z" fill="#ffcd55"/><path d="M55 34l7 1" stroke="#f19372" stroke-width="4"/></g>`;
export const stork=svg('0 0 102 85',bird);
const prizes=[
 '<path d="M4 64Q48 42 98 64M5 47Q48 25 97 47M18 41v18M50 36v18M82 41v18" fill="none"/>',
 '<path d="M5 55H95L77 75H24Z" fill="#ffe06a"/><path d="M38 5V55H82Z" fill="#fff8c0"/>',
 '<path d="M22 70V36H77V70M4 37L50 4L96 37Z" fill="#ffbb3e"/>',
 '<path d="M48 50Q85 65 45 78M27 31Q5 40 10 62" fill="none"/><path d="M13 25L48 2L89 20L48 52Z" fill="#fc6049"/><path d="M13 25L89 20M48 52V2"/>'
];
export const medal=i=>svg('0 0 100 85','<g stroke="#702e28" stroke-width="5" stroke-linejoin="round">'+prizes[i]+'</g>');
export function sky(i,done){
 return svg('0 0 450 108',`<circle cx="333" cy="39" r="33" fill="#fff5af"/>
 <path fill="#79afa2" d="M0 75Q35 2 90 54Q152 -35 242 63Q288 20 361 64Q402 -14 450 42V108H0Z"/>
 <path fill="#37765c" d="M0 73Q74 42 165 80T319 75Q396 27 450 74V104H0Z"/>
 <path fill="#f2cc55" d="M0 86Q91 65 182 88T450 67V108H0Z"/>
 <path fill="#51c4cb" d="M108 108Q102 91 182 89T238 77Q283 92 223 94T219 108Z"/>
 <g stroke="#783d34" stroke-width="3"><path fill="#fff5bf" d="M342 51H410V83H342Z"/><path fill="#b8432e" d="M330 54L354 30H402L424 54Z"/><path stroke-width="13" d="M369 60V83"/></g>
 <g class="rc-bird">${bird}</g>${done?'<g transform="translate(136 29)" stroke="#70372a" stroke-width="5" stroke-linejoin="round">'+prizes[i]+'</g>':''}`);
}
