const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const hue=['#ff8495','#f9ce60','#92ddea','#de9aff'];
const svg=(view,draw)=>'<svg aria-hidden="true" viewBox="'+view+'">'+draw+'</svg>';
export function lotus(id){
 return svg('-60 -68 120 90',many(7,i=>'<path transform="rotate('+((i-3)*26)+')" d="M0 0Q-29-20 0-61Q27-26 0 0" fill="'+hue[id]+'" stroke="#fff0c7" stroke-width="3"/>')+'<ellipse rx="22" ry="10" fill="#ffcf45" stroke="#fff3be" stroke-width="4"/>');
}
// Kết quả của từng lời nhờ xuất hiện trên cầu khi Cốm đã nhảy qua.
const gifts=[
 '<path d="M-35 0Q-60-28-23-29Q0-68 25-29Q68-24 36 0Z" fill="#a8eaff"/><path d="M-22 11l-6 13M5 12l-6 13M31 11l-6 13" stroke="#95edff" stroke-linecap="round"/>',
 '<path d="M-57-34Q-33-48 0-27Q31-48 57-34V34Q32 23 0 43Q-29 23-57 34Z" fill="#fff2ab"/><path d="M0-27V41M-44-13l30 5M-44 1l30 5M44-13L14-8M44 1L14 6"/>',
 '<path d="M-5 26Q-31 30-58-13Q-26 5 0 0Q19-5 18-24Q22-53 43-41Q55-31 45-20L34-16Q35 23-5 26Z" fill="#fff4c8"/><path d="M43-34l34 10-34 1Z" fill="#ffbc42"/><circle cx="35" cy="-33" r="3"/>',
 '<path d="M-39-18Q-55 2-38 33Q0 52 38 33Q55 2 39-18Z" fill="#e94751"/><ellipse cy="-18" rx="40" ry="17" fill="#ffda7c"/><path d="M-21-14L-53-50M21-14L53-50" stroke="#ffb45a" stroke-linecap="round"/>'
];
export function bank(id){
 return svg('0 0 640 186',`
 <circle cx="513" cy="58" r="53" fill="#ffdb7660"/><circle cx="513" cy="58" r="41" fill="#fff1b0"/>
 ${many(21,i=>'<circle r="'+(i%3+1)+'" cx="'+(i*347%640)+'" cy="'+(i*43%95)+'" fill="#ffe5ac"/>')}
 <path fill="#366280" d="M0 93Q74-20 166 86T302 66Q360 2 460 96T640 40V180H0Z"/>
 <path d="M0 135Q122 24 186 117T387 102Q441 55 513 124T640 61V174H0Z" fill="#184054"/>
 <path d="M0 150H640V186H0Z" fill="#188992"/>
 <path d="M218 170Q430 85 651 140V186H218Z" fill="#0d514a"/>
 ${many(4,i=>`<g transform="translate(${325+i*77} ${99-i%2*16})" stroke="#201d43" stroke-width="4">
 <path d="M0 0v51h62V0" fill="${hue[id]}"/>
 <path d="M-13 4Q4-3 11-27H50Q62-1 78 4Z" fill="#683657" stroke="#f59d47"/>
 <path d="M9 19h17v19H9ZM36 19h17v19H36Z" fill="#ffec88"/></g>`)}
 <g stroke="#212041" stroke-width="5">
 <path d="M0 164Q129 87 300 164M0 145Q129 68 300 145M43 114v63M238 109v65" fill="none"/>
 <path d="M0 156Q129 79 300 156" fill="none" stroke="#eda555" stroke-width="10"/>
 <g class="dd-frog">
 <ellipse cx="133" cy="101" rx="47" ry="37" fill="#8ccb4f"/>
 <ellipse cx="133" cy="108" rx="36" ry="23" fill="#ffee9f" stroke="none"/>
 ${[103,163].map(x=>`<circle cx="${x}" cy="72" r="20" fill="#aeeb62"/><circle cx="${x}" cy="72" r="10" fill="#221c47"/><circle cx="${x+3}" cy="69" r="4" fill="white" stroke="none"/><ellipse cx="${x}" cy="98" rx="9" ry="5" fill="#ff9977" stroke="none"/>`).join('')}
 <path d="M122 100q11 13 22 0" fill="none" stroke-linecap="round"/>
 <path d="M77 59Q111 34 133 15Q160 40 189 59Q130 45 77 59Z" fill="#ffd76c"/>
 </g></g>
 <g transform="translate(104 68)" fill="#1c2849" stroke="#212041" stroke-width="5"><g class="dd-gift">${gifts[id]}</g></g>`);
}
export function leaf(n){
 return svg('0 0 180 118',`
 <ellipse cx="90" cy="67" rx="87" ry="50" fill="#081f44" opacity=".6"/>
 <path d="M146 93A83 48 0 1 1 168 73L99 66Z" fill="#218c64" stroke="#69cf84" stroke-width="5"/>
 <path d="M33 38L136 87M95 24L79 100M33 89L139 33" stroke="#73da86" stroke-width="3" opacity=".55"/>
 ${many(n,i=>`<g transform="translate(${32+i%5*28} ${47+Math.floor(i/5)*28})">
 <g class="dd-dot" style="animation-delay:-${i*.37}s">
 <circle r="15" fill="#ffdb3f55"/><path d="M0-4Q-14-19-11-7Q-9-2 0-3Q13-1 11-10Q10-17 0-4" fill="#cbfaf3"/>
 <circle r="8" fill="#ffdc37" stroke="#703528" stroke-width="2"/><circle r="4" fill="#fffbd2"/>
 </g></g>`)}`);
}
