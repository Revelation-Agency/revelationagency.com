import { scene, B, T, svg, tick } from '../../../service-pages/lib.mjs';

const draw = (label, inner) => scene(1000,820,inner,{label:'Example method. '+label});
const big = (x,y,text,size,a,st) => T(x,y,text,size,{cls:'n-big',a,st});
const label = (y=32) => T(0,y,'Example method',48,{st:'width:100%;text-align:center'});
const red = '#c91c1d', black = '#0c0c0c';
const card = (x,y,w,h,a,inner,st) => B(x,y,w,h,{a,cls:'n-card',st},inner);
const loop = (x,y,size,color,a) => B(x,y,size,size,{a},
  svg(`<circle cx="100" cy="100" r="87" fill="none" stroke="${color}" stroke-width="23"/>`,200,200));
const logo = (x,y,size,a) => B(x,y,size*2.4,size,{a},
  [black,red,black].map((color,i)=>loop(i*size*.7,0,size,color)).join(''));

const words = ['Listen','Plan','Practice'];
// Marker paths. Keep the uneven return stroke and overshoot of each loop.
const writing = [
  'M18 4L7 56L43 55M58 30Q39 77 73 42M65 13h1M89 28Q68 22 78 40T67 55M117 6Q87 68 120 51M96 29L138 27M127 45Q162 29 146 26Q134 23 128 48T165 35L171 26L165 55Q197 10 193 34T208 50',
  'M5 59L22 6M11 9Q82 -6 53 26Q40 37 18 33M65 50Q91 16 88 5Q83 -2 72 30T90 48M127 27C103 13 82 81 117 46L129 24Q112 83 154 28L148 54Q181 7 177 35T197 43',
  'M3 55L20 5M9 9Q56 -6 43 21Q34 31 14 30M47 55L55 27L51 42Q66 22 75 28M103 26Q91 18 80 39T99 38L106 27Q94 62 119 46M145 29Q135 18 123 38T158 42M174 6Q145 72 184 45M150 28L186 27M198 29Q182 65 211 42M204 10h1M241 30Q222 19 216 43T249 41Q275 29 265 23T248 42T283 45'
];
const circles = [
  'M151 16C238 9 302 96 286 175S203 295 129 284C59 275 4 215 15 128Q31 19 162 14',
  'M150 12Q253 17 283 118C308 201 244 294 142 286C55 285 3 207 13 133Q28 19 160 14',
  'M148 14C216 1 284 68 288 145C295 218 222 293 143 287S5 212 15 124Q36 12 159 16'
];
const ink = (d,w,h,stroke=8) => svg(`<path d="${d}" stroke="#161616" stroke-width="${stroke}" stroke-linecap="round" fill="none"/>`,w,h);
const sketch = B(0,0,1000,820,{cls:'n-away',a:'tmp 0 2780'},
  circles.map((d,i)=>B(80+245*i,180,350,350,{a:`trace ${70+i*460} 560`},ink(d,300,300))+
    B([122,422,664][i],315,[199,156,213][i],81,{a:`in ${950+i*275} 580 wipe`},ink(writing[i],i===2?288:212,68,8))).join(''));
const arrow = B(226,539,563,123,{cls:'n-away',a:'tmp 1570 5130 wipe;go 4410 820 320,0,.31'},ink('M9 29Q261 157 542 16M463 12L546 15L508 88',563,123,11));

function calendar(x,y,w,a,t) {
  const size = w/5;
  return card(x,y,w,w*.92,a,
    B(0,0,w,size,{st:'background:#0c0c0c;border-radius:12px 12px 0 0'})+
    [1,3.5].map(n=>B(size*n,-size*.22,size*.42,size*.9,{st:'background:#c91c1d;border-radius:5px'})).join('')+
    Array.from({length:12},(_,i)=>{
      const left = size*(.41+i%4*1.12), top = size*(1.37+Math.floor(i/4)*1.03);
      return i===6 ? tick(left-size*.15,top-size*.15,size*.96,{bg:red,a:`in ${t} 600 up`}) :
        B(left,top,size*.65,size*.65,{st:'background:#d8d4ce;border-radius:3px'});
    }).join(''));
}
function tiles(y,t) {
  return words.map((name,i)=>{
    const start = t+170*i;
    const x = 72+213*i;
    return card(x,y,194,259,`in ${start} 740 up`,
      loop(39,35,116,'white',`mv ${start} 860 ${84+32*i},${262-y},2.8 cut`)+
      big(0,174,name,57,`in ${start+380} 550 up`,'width:100%;text-align:center'),
      `background:${i===1?red:black};color:white`);
  }).join('');
}
const frame = card(26,64,948,692,'',B(0,0,948,14,{st:'background:#e7e4de;border-radius:20px 20px 0 0'})+
  B(240,670,465,30,{cls:'n-away',a:'tmp 0 2860',st:'background:#aaa8a5;border-radius:4px'},
    B(83,-23,235,23,{st:'background:#111;border-radius:6px'})));
const page = B(27,65,946,691,{a:'in 3360 870 wipedown',st:'border-radius:16px;overflow:hidden;background:#f6f3ee'},
  B(0,0,946,68,{st:'background:#0c0c0c'},B(120,21,694,26,{st:'background:#424242;border-radius:60px'}))+
  big(48,234,'Courses',104,'in 3940 680 up')+
  B(45,205,850,4,{a:'in 4360 550 wipe',st:'background:#111'}));
export const beats = [1150, 1930, 2630, 3450, 4480];
export const open = draw('Listen, Plan and Practice become a mark, a course page and a calendar with a day marked.',
  frame+sketch+page+
  B(70,164,240,100,{a:'mv 3350 1000 310,141,3.43 cut'},logo(0,0,100,'in 2630 620 fade'))+
  B(445,185,465,67,{a:'in 3830 640 up'},label(0))+
  tiles(436,4290)+arrow+calendar(725,494,221,'in 5140 700 turn',5870));

export const steps = [
  draw('Three parts form one brand.',card(64,163,872,488,'in 0 560 up',label(46)+
    logo(140,174,245,'in 720 840 up'))),
  draw('The website introduces the method.',card(111,92,778,631,'in 0 720 up',
    B(0,0,778,70,{st:'background:#111'})+logo(50,125,95,'in 480 600 up')+
    big(51,272,'Example method',114,'in 800 620 up')+T(52,448,'Listen, Plan, Practice',68,{a:'in 1350 670 wipe'}))),
  draw('Three courses behind one sign-in.',card(60,113,880,594,'in 0 670 up',label(40)+
    big(131,150,'Courses',99,'in 450 600 up')+B(57,0,760,600,{},tiles(280,870)))),
  draw('An email and a way to book.',label(90)+
    B(74,265,480,338,{a:'in 0 720 up'},svg('<rect x="6" y="6" width="468" height="326" rx="22" fill="white" stroke="#111" stroke-width="12"/><path d="M14 24L240 195L466 24" fill="none" stroke="#111" stroke-width="13"/>',480,338))+
    calendar(478,298,417,'in 890 750 up',1480))
];
