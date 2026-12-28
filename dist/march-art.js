// Small signs for each kind of troupe. Drawn here, no outside artwork.
const kinds={
 dragon:'<path d="M6 34q2-14 12-9t11-4 10-9" stroke="C" stroke-width="9"/><path d="M6 34q2-14 12-9t11-4 10-9" stroke="#fff3b8" stroke-width="2" stroke-dasharray="2 5"/><path d="M32 5l12 2 1 9-11 3-4-6Z" fill="C"/><circle cx="38" cy="10" r="2" fill="#fff"/><path d="m33 5-3-4m8 5 1-5" />',
 lion:'<path d="M7 24Q6 7 24 7t17 17-17 17T7 24Z" fill="C"/><circle cx="17" cy="20" r="5" fill="#fff"/><circle cx="31" cy="20" r="5" fill="#fff"/><circle cx="17" cy="21" r="2" fill="#40252b"/><circle cx="31" cy="21" r="2" fill="#40252b"/><path d="M15 31q9 7 18 0-9-3-18 0Z" fill="#fff3d3"/><path d="M24 7V2m-9 8-5-5m23 5 5-5"/>',
 drum:'<path d="M8 15v18q16 9 32 0V15Z" fill="C"/><ellipse cx="24" cy="15" rx="16" ry="6" fill="#fff0c4"/><path d="m9 20 8 15m-1-14 9 16m-1-15 8 13m0-15 7 11" stroke="#ffd36b"/><path d="m30 3-9 10m20-9L29 14" stroke="#744326" stroke-width="3"/>',
 dino:'<path d="M4 36V26q0-10 14-10h12v20h-6v-8H12v8z" fill="C"/><path d="M26 6q18 2 17 18l-10 5-9-6Q21 8 26 6Z" fill="#c33d27"/><path d="M29 14q14 2 17 13l-3 6H31q-6-4-2-19Z" fill="C"/><path d="m35 15 6-11 2 13" fill="#fff2c8"/><circle cx="37" cy="22" r="1.6" fill="#40252b"/>',
 fish:'<path d="M5 24Q18 7 34 22l9-9v23l-9-9Q18 42 5 24Z" fill="C"/><circle cx="14" cy="22" r="2.6" fill="#fff"/><path d="M21 17q5 7 0 14m6-13q4 6 0 12" stroke="#fff2c8"/>',
 boat:'<path d="M3 29q21 8 42 0-5 12-12 12H15Q8 41 3 29Z" fill="C"/><path d="M24 30V6l13 18H24" fill="#fff0c4"/><path d="M24 11 13 25h11" fill="#ffd36b"/>',
 kite:'<path d="M24 3 40 19 24 35 8 19Z" fill="C"/><path d="M24 3v32M8 19h32" stroke="#fff2c8"/><path d="M24 35q9 4 0 10" />',
 bird:'<path d="M4 27q12-3 17-1L14 8q17 3 18 17l13-3-10 9q-9 12-22 3l-8 5 4-9Z" fill="C"/><circle cx="36" cy="26" r="1.4" fill="#40252b"/>',
 buffalo:'<path d="M10 20q14-9 28 0v12q-14 14-28 0Z" fill="C"/><path d="M11 20Q1 17 3 6q5 9 14 9m20 5q10-3 8-14-5 9-14 9" fill="#5e4a55"/><circle cx="18" cy="23" r="2" fill="#40252b"/><circle cx="30" cy="23" r="2" fill="#40252b"/><path d="M17 32q7 5 14 0" fill="#f6b3a8"/>',
 lantern:'<path d="M24 2v7" /><path d="M13 12h22q9 11 0 22H13q-9-11 0-22Z" fill="C"/><path d="M20 12q-5 11 0 22m8-22q5 11 0 22" stroke="#ffe69a"/><path d="M15 9h18v4H15zm0 25h18v4H15z" fill="#ffd36b"/><path d="M24 38v8"/>',
 flags:'<path d="M13 45V4m12 41V7m12 38V4" stroke="#744326" stroke-width="3"/><path d="m13 4 13 6-13 7Z" fill="C"/><path d="m25 8 12 6-12 7Z" fill="#ffd36b"/><path d="m37 4 10 5-10 7Z" fill="C"/>',
 litter:'<path d="M3 35h42" stroke="#744326" stroke-width="4"/><path d="M12 22h24v12H12z" fill="#ffd36b"/><path d="M7 22 24 5l17 17Z" fill="C"/><circle cx="19" cy="28" r="3" fill="C"/><circle cx="29" cy="28" r="3" fill="C"/>'
};
const css=n=>'#'+n.toString(16).padStart(6,'0');
export const badge=({kind,colour})=>'<svg class="mg-badge" aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="#40252b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+kinds[kind].replaceAll('"C"','"'+css(colour)+'"')+'</svg>';
export {css as cssColour};
