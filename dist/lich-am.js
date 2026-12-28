// The Vietnamese lunar calendar for UTC+7, worked out from the new moons and the sun's
// path with the public method of Hồ Ngọc Đức, and the days the village keeps by it.
const {floor,sin,PI}=Math;
export const julian=(d,m,y)=>{const a=floor((14-m)/12),b=y+4800-a,c=m+12*a-3;return d+floor((153*c+2)/5)+365*b+floor(b/4)-floor(b/100)+floor(b/400)-32045;};
export function solarOf(jd){const a=jd+32044,b=floor((4*a+3)/146097),c=a-floor(b*146097/4),d=floor((4*c+3)/1461),e=c-floor(1461*d/4),m=floor((5*e+2)/153);return [e-floor((153*m+2)/5)+1,m+3-12*floor(m/10),b*100+d-4800+floor(m/10)];}
function newMoon(k){
 const T=k/1236.85,T2=T*T,T3=T2*T,r=PI/180;
 let j=2415020.75933+29.53058868*k+.0001178*T2-.000000155*T3+.00033*sin((166.56+132.87*T-.009173*T2)*r);
 const M=359.2242+29.10535608*k-.0000333*T2-.00000347*T3,N=306.0253+385.81691806*k+.0107306*T2+.00001236*T3,F=21.2964+390.67050646*k-.0016528*T2-.00000239*T3;
 const c=(.1734-.000393*T)*sin(M*r)+.0021*sin(2*r*M)-.4068*sin(N*r)+.0161*sin(2*r*N)-.0004*sin(3*r*N)+.0104*sin(2*r*F)-.0051*sin(r*(M+N))-.0074*sin(r*(M-N))+.0004*sin(r*(2*F+M))-.0004*sin(r*(2*F-M))-.0006*sin(r*(2*F+N))+.0010*sin(r*(2*F-N))+.0005*sin(r*(2*N+M));
 const dt=T<-11?.001+.000839*T+.0002261*T2-.00000845*T3-.000000081*T*T3:-.000278+.000265*T+.000262*T2;
 return j+c-dt;
}
const moonDay=k=>floor(newMoon(k)+.5+7/24);
function sunPart(jd){
 const T=(jd-2451545.5-7/24)/36525,T2=T*T,r=PI/180,M=357.52910+35999.05030*T-.0001559*T2-.00000048*T*T2,L0=280.46645+36000.76983*T+.0003032*T2;
 let L=(L0+(1.914600-.004817*T-.000014*T2)*sin(r*M)+(.019993-.000101*T)*sin(2*r*M)+.000290*sin(3*r*M))*r;L-=2*PI*floor(L/(2*PI));return floor(L/PI*6);
}
function month11(y){const k=floor((julian(31,12,y)-2415021)/29.530588853),n=moonDay(k);return sunPart(n)>=9?moonDay(k-1):n;}
function leapAfter(a11){const k=floor((a11-2415021.076998695)/29.530588853+.5);let i=1,last,arc=sunPart(moonDay(k+1));do{last=arc;i++;arc=sunPart(moonDay(k+i));}while(arc!==last&&i<14);return i-1;}
export function lunarOf(date=new Date()){
 const jd=julian(date.getDate(),date.getMonth()+1,date.getFullYear()),k=floor((jd-2415021.076998695)/29.530588853);
 let start=moonDay(k+1);if(start>jd)start=moonDay(k);
 let a=month11(date.getFullYear()),b=a,year;
 if(a>=start){year=date.getFullYear();a=month11(date.getFullYear()-1);}else{year=date.getFullYear()+1;b=month11(date.getFullYear()+1);}
 const diff=floor((start-a)/29);let month=diff+11,leap=false;
 if(b-a>365){const at=leapAfter(a);if(diff>=at){month=diff+10;leap=diff===at;}}
 if(month>12)month-=12;if(month>=11&&diff<4)year--;
 return {day:jd-start+1,month,year,leap};
}
const can=['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'],chi=['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'];
export const yearName=y=>can[y%10]+' '+chi[y%12];
const months=['','Giêng','Hai','Ba','Tư','Năm','Sáu','Bảy','Tám','Chín','Mười','Mười một','Chạp'];
export const lunarText=l=>(l.day<11?'mùng '+l.day:'ngày '+l.day)+' tháng '+months[l.month]+(l.leap?' nhuận':'')+' năm '+yearName(l.year);

// Days the village dresses up for. moon: lunar [month, day], sun: solar. days counts from
// the day itself, before is how early the preparations begin.
export const feasts=[
 {id:'tet',name:'Tết Nguyên đán',moon:[1,1],before:8,days:7,look:'tet',mix:'tet',story:'Ngày đầu năm mới theo âm lịch. Cả nhà dọn dẹp, gói bánh chưng, bày mâm ngũ quả, chúc nhau điều lành.',things:['Gói bánh chưng','Dựng cây nêu','Chúc Tết ông bà'],card:'le-tet'},
 {id:'ram-gieng',name:'Rằm tháng Giêng',moon:[1,15],before:1,days:1,look:'den',mix:'dung',story:'Đêm trăng tròn đầu tiên của năm. Nhiều làng mở hội, thả đèn, ngâm thơ.',things:['Thắp đèn lồng','Ngắm trăng','Xem hội làng']},
 {id:'han-thuc',name:'Tết Hàn thực',moon:[3,3],before:0,days:1,look:'hoa',mix:'dung',story:'Mùng 3 tháng Ba, nhà nhà nặn bánh trôi, bánh chay từ bột nếp.',things:['Nặn bánh trôi','Rắc vừng','Dâng bánh ông bà'],card:'an-troi'},
 {id:'gio-to',name:'Giỗ Tổ Hùng Vương',moon:[3,10],before:2,days:1,look:'co',mix:'hoi',story:'Mùng 10 tháng Ba, người Việt nhớ các Vua Hùng. Lễ lớn mở ở Đền Hùng, Phú Thọ.',things:['Dâng bánh chưng, bánh giầy','Nghe chuyện Lang Liêu','Xem rước kiệu'],card:'le-gioto'},
 {id:'thieu-nhi',name:'Quốc tế Thiếu nhi',sun:[6,1],before:0,days:1,look:'co',mix:'hoi',story:'Ngày 1 tháng 6 là ngày của các em. Cả làng mở trò chơi cho trẻ con.',things:['Nhảy dây','Thả diều','Ăn kem dừa']},
 {id:'doan-ngo',name:'Tết Đoan Ngọ',moon:[5,5],before:0,days:1,look:'hoa',mix:'dung',story:'Mùng 5 tháng Năm. Sáng sớm ăn rượu nếp, bánh tro, trái cây để “giết sâu bọ”.',things:['Ăn bánh tro','Hái lá thơm','Bày trái cây'],card:'le-doanngo'},
 {id:'quoc-khanh',name:'Quốc khánh',sun:[9,2],before:1,days:1,look:'co',mix:'hoi',story:'Ngày 2 tháng 9 năm 1945, Bác Hồ đọc Tuyên ngôn Độc lập ở Quảng trường Ba Đình.',things:['Treo cờ','Hát cùng cả xóm','Nghe ông kể chuyện']},
 {id:'trung-thu',name:'Tết Trung thu',moon:[8,15],before:7,days:1,look:'den',mix:'hoi',story:'Rằm tháng Tám, trẻ em rước đèn ông sao, xem múa lân, phá cỗ dưới trăng.',things:['Làm đèn ông sao','Múa lân','Phá cỗ trông trăng'],card:'le-trungthu'},
 {id:'nha-giao',name:'Ngày Nhà giáo Việt Nam',sun:[11,20],before:2,days:1,look:'hoa',mix:'dung',story:'Ngày 20 tháng 11, học trò nhớ ơn thầy cô.',things:['Viết thiệp','Tặng thầy cô một bài hát','Ghé thăm thầy cô cũ']}
];
const midnight=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
// The solar day of a feast inside one solar year. Leap months never hold a feast.
const found=new Map();
export function feastDate(f,year){
 const id=f.id+year;if(found.has(id))return found.get(id);
 let out=null;
 if(f.sun)out=new Date(year,f.sun[0]-1,f.sun[1]);
 else for(let i=0,d=new Date(year,0,1);i<366;i++,d=new Date(year,0,1+i)){const l=lunarOf(d);if(l.month===f.moon[0]&&l.day===f.moon[1]&&!l.leap&&d.getFullYear()===year){out=d;break;}}
 found.set(id,out);return out;
}
const gap=(a,b)=>Math.round((midnight(a)-midnight(b))/86400000);
export function feastNow(now=new Date()){
 for(const y of [now.getFullYear()-1,now.getFullYear(),now.getFullYear()+1])for(const f of feasts){const d=feastDate(f,y);if(!d)continue;const n=gap(d,now);if(n<=f.before&&n>-f.days)return {...f,date:d,left:n,key:f.id+'-'+d.getFullYear()};}
 return null;
}
export function nextFeasts(now=new Date(),count=3){
 return [now.getFullYear(),now.getFullYear()+1].flatMap(y=>feasts.map(f=>({...f,date:feastDate(f,y)}))).filter(f=>f.date&&gap(f.date,now)>0).map(f=>({...f,left:gap(f.date,now)})).sort((a,b)=>a.left-b.left).slice(0,count);
}
