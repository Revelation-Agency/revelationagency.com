import { scene, B, T, svg, hand } from '../../../service-pages/lib.mjs';
const draw = (label, inner) => scene(1000,820,inner,{ label: 'Example company. ' + label });
const text = (x,y,words,size,a,st='') => T(x,y,words,size,{ cls:'n-big',a,st });
const center = 'width:100%;text-align:center';
const red = 'background:#c91c1d;color:white';
const panel = (x,y,w,h,a,inner,st='') => B(x,y,w,h,{cls:'n-card',a,st:'overflow:hidden;'+st},inner);
const example = (x,y) => B(x,y,444,83,{st:'background:#0c0c0c;color:white'},T(0,15,'Example company',45,{st:center}));

// Cut different widths from the same shingle stock. The broken edges and granular
// overlay stay fixed across builds. Reuse the exact courses for each camera crop.
let seed = 87;
const rand = n => (seed = seed*16807 % 2147483647) % n;
const tones = ['#525151','#575653','#646260','#484743','#666360','#534f4e','#44413e'];
const courses = Array.from({length:11},(_,i)=>{
  let x = -rand(224), tabs = '';
  while (x < 1610) {
    const w = 80 + rand(150), y = 94 + rand(9), color = tones[rand(tones.length)];
    tabs += `<path fill="${color}" d="M${x} 0h${w-2}l-2 ${y}h-${w-5}Z"/><path stroke="#ffffff38" stroke-width="3" d="M${x+2} ${y-2}h${w-6}"/>`;
    const tab = Math.floor(w*.55);
    tabs += `<path fill="#0002" d="M${x} 0h${tab}v${y-3}h-${tab}Z"/><path fill="#16131355" d="M${x+tab} 0h6v${y}h-6Z"/>`;
    x += w;
  }
  return `<g id="course${i}"><path fill="#1a1716" d="M-250 0h1900v109H-250Z"/>${tabs}<path fill="url(#grit)" d="M-250 0h1900v100H-250Z"/></g>`;
});
const grit = ['#fff3','#0004','#0006'].map(c =>
  `<path stroke="${c}" stroke-width="2" d="${Array.from({length:60},()=>`M${rand(62)} ${rand(62)}l${rand(4)+1} 1`).join('')}"/>`).join('');
const cap = `<g id="cap"><path fill="#8e1414" d="M0 0h1700v92H0z"/><path fill="#ed2a31" d="M0 0h1700v36H0z"/>
  ${Array.from({length:10},(_,i)=>`<path fill="#c91c1d" stroke="#771413" stroke-width="3" d="M${i*172} 36h172l8 46h-172Z"/>`).join('')}
  <path fill="url(#grit)" d="M0 0h1700v82H0z"/></g>`;
const plane = moving => `<g transform="matrix(.96 -.15 .35 .87 -335 235)">${courses.map((_,i)=>{
  const t = i*9+i*i*11+i*i*i*.7;
  return `<g transform="translate(0 ${868-i*82})"><use href="#course${i}"${moving?` data-a="in ${t} 500 down;hit ${t+300}" style="transform-box:fill-box;transform-origin:center"`:''}/></g>`;
}).join('')}<use href="#cap"${moving?' data-a="in 2140 680 down;hit 2480" style="transform-origin:center"':''}/></g>`;
const defs = `<defs><pattern id="grit" width="62" height="62" patternUnits="userSpaceOnUse">${grit}</pattern>${courses.join('')}${cap}<g id="finished">${plane(false)}</g></defs>`;
const roof = B(0,0,1000,820,{st:'overflow:hidden;background:#211f1c'},svg(defs+plane(true),1000,820));
const shots = [[20,146],[333,97],[648,48]];
const frames = shots.map(([x,y],i)=>{
  const t = 3000+i*480;
  return B(x,y,332,275,{cls:'n-away',a:`tmp ${t} ${t+385};mv ${t} 500 0,0,1.28`},
    svg('<path d="M7 80V7H80M252 7H325V80M325 195V268H252M80 268H7V195" fill="none" stroke="white" stroke-width="13"/>',332,275))+
    B(0,0,1000,820,{cls:'n-away',a:`tmp ${t+120} ${t+355}`,st:'background:#0006'});
}).join('');
const photo = (x,y,w,h,i,a,view = shots[i].join(' ') + ' 332 275') => B(x,y,w,h,{a,st:'overflow:hidden;background:#211f1c'},
  `<svg viewBox="${view}" preserveAspectRatio="xMidYMid slice"><use href="#finished"/></svg>`);
const logo = (x,y,w) => B(x,y,w,w*.52,{},svg('<path d="M0 52L50 0L100 52H70L50 31L30 52Z" fill="#c91c1d"/>',100,52));
function pieces(start) {
  return [[24,206,285,559,'Post'],[332,280,293,438,'Email'],[647,328,333,345,'Website']].map(([x,y,w,h,label],i)=>{
    const t = start+i*225, inset = i===0?15:0, top = i===2?117:110, ph = h-top-103;
    const frame = panel(x,y,w,h,`in ${t+190} 650 up`,
      logo(30,40,63)+text(102,26,'Peak',65)+
      (i === 1 ? B(219,37,53,39,{},svg('<path d="M3 4h47v31H3ZM3 4L26 22L50 4" fill="none" stroke="black" stroke-width="5"/>',53,39))
        : i === 2 ? B(246,35,49,42,{},svg('<path d="M0 4H49M0 21H49M0 38H49" stroke="black" stroke-width="7"/>',49,42)) : '')+
      B(inset,h-103,w-2*inset,103,{st:red},text(0,18,label,64,null,center)),
      i===0?'border-radius:calc(44*var(--u));box-shadow:inset 0 0 0 calc(15*var(--u)) black,0 13px 30px #0004':'box-shadow:0 0 0 calc(7*var(--u)) white,0 14px 28px #0008');
    const image = photo(x+inset,y+top,w-2*inset,ph,i,`in ${t} 500 fade;mv ${t} 900 0,${shots[i][1]-y-top},1.07 cut`);
    return frame + image;
  }).join('');
}
export const beats = [2140, 3000, 3950, 4800];
export const open = draw('Rows of shingles lead to a red ridge. Three photos become matching drafts for a post, email and website.',
  roof+frames+pieces(4560)+example(278,12));

const label = example(278,52);
export const steps = [
  draw('Three photos from the job.',label+shots.map((_,i)=>panel(36+i*302,197+i*67,320,366,`in ${i*440} 700 up`,
    photo(15,15,290,250,i,null,['0 385 410 350','340 230 300 250','550 62 330 280'][i])+text(0,282,['Before','Work','Ridge'][i],63,null,center))).join('')),
  draw('The company mark, colors and writing rules.',label+
    panel(145,168,710,510,'in 0 680 up',logo(65,52,156)+text(250,24,'Peak',135)+
      ['#0c0c0c','#c91c1d','#f6f3ee'].map((c,i)=>B(65+i*198,190,182,92,{st:'background:'+c,a:`in ${500+i*150} 550 up`})).join('')+
      text(65,327,'Towns • Services',75,'in 920 640 wipe')+text(65,411,'Words to avoid',70,'in 1370 640 wipe'))),
  draw('A matching post, email and website draft.',label+pieces(260)),
  draw('The roofer checks a draft before posting.',label+panel(147,161,706,548,'in 0 650 up',
    logo(44,40,89)+text(158,24,'Peak',85)+photo(44,129,618,220,1,'in 590 620 wipeup')+
    text(44,399,'Draft',80)+B(363,383,299,115,{st:red,a:'in 1280 600 up'},text(0,21,'Review',75,null,center)))+
    hand({x:686,y:632,cls:'n-away',a:'tmp 1550 2800;mv 1550 740 0,90'}))
];
