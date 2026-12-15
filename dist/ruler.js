export function ruler(gap,start){
 const ticks=Array.from({length:10},(_,i)=>`<path d="M${23+34*i} 82v15" stroke="#5a321d" stroke-width="2"/>
 <text x="${23+34*i}" y="119" text-anchor="middle">${start+i}</text>`).join('');
 return `<svg class="measure" viewBox="0 0 360 137" role="img" aria-label="Hai mép khe ở vạch ${start+2} và ${start+2+gap} xăng-ti-mét">
 <rect x="5" y="13" width="350" height="69" rx="13" fill="#185466"/>
 <g fill="#bf6a2f" stroke="#602e18" stroke-width="3">
 <path d="M6 38H91V71H6Z M${91+34*gap} 38H354V71H${91+34*gap}Z"/>
 <path d="M6 44H90 M${92+34*gap} 44H354" stroke="#ffe193" stroke-width="6"/>
 </g><rect x="6" y="82" width="348" height="49" rx="7" fill="#ffdb77" stroke="#975924" stroke-width="3"/>
 <g font-size="17" font-weight="800" fill="#522714">${ticks}</g>
 <g stroke="#ff5f49" stroke-width="4"><path d="M91 27V99M${91+34*gap} 27V99"/></g>
 <path d="M96 53h${gap*34-10}" stroke="#ffed80" stroke-width="3" stroke-dasharray="4 4"/>
 <text x="${91+17*gap}" y="40" fill="white" text-anchor="middle" font-size="17" font-weight="bold">? cm</text></svg>`;
}
