import { scene, B, T, tick, svg } from '../../../service-pages/lib.mjs';

const big = (x,y,text,size,a,st) => T(x,y,text,size,{ cls:'n-big',a,st });
const card = (x,y,w,h,inner,a,st) => B(x,y,w,h,{ cls:'n-card',a,st },inner);
const red = 'background:var(--accent);color:white';

const draw = (label, inner) => scene(1000,820,inner,{ label: 'Example. ' + label });

// Fourteen first names, in ink. Hand-drawn lettering keeps the sheet independent of device fonts.
const ink = [
  'M7 43L17 5Q30 0 27 13Q24 23 12 22C54 10 19 49 3 41M39 32Q57 27 47 22Q38 20 35 35T57 31L67 23L61 39Q77 14 76 28T92 35', // Ben
  'M0 41L17 4L20 36L40 3L34 40L49 21Q36 52 60 30L74 19C43 22 52 55 74 24Q65 45 84 33M51 12h1', // Mia
  'M1 37Q35 5 20 3Q1 0 7 24Q21 53 43 32Q51 9 33 25Q22 50 43 25Q36 44 54 33L61 20Q33 66 82 22M63 12h1', // Kai
  'M40 6C23 -4 3 15 21 20S18 50 1 37M50 24Q41 15 33 33T52 21Q38 61 71 20L64 39Q85 6 78 37Q98 9 93 31T109 30', // Sam
  'M24 7C0 -3 -3 54 17 40S35 1 17 8M30 38L36 21L34 34Q53 8 47 35Q64 11 61 31T74 30M90 21Q78 16 71 33T91 22Q76 58 106 20L101 37L122 18', // Omar
  'M36 13C36 -8 -1 11 20 20T2 41M48 21C44 14 22 45 38 40L52 22Q37 56 69 20L63 38L82 20M99 21Q92 14 81 33T102 22Q90 45 116 32', // Sara
  'M20 6L4 44M9 8C56 -5 33 49 1 41M52 22Q41 15 33 32T54 22Q44 53 67 20L61 40Q86 10 80 27T93 31M110 21Q100 14 91 33T111 22Q100 47 123 30M139 26H163M153 14L149 39M193 3Q190 25 175 41Q186 37 199 42L211 22Q195 59 226 21Q212 59 243 21Q227 58 264 21Q246 18 256 32T242 41M246 10h1', // Dana + Luis
  'M9 5L43 3M22 6L11 42M31 22C18 47 41 47 45 25Q43 15 30 27M49 39L56 21L55 34Q77 7 67 38Q91 6 84 30T100 32', // Tom
  'M2 43L22 4L24 42M3 29L32 25M35 21Q34 65 55 20M77 22Q66 15 57 33T77 22Q65 51 97 27', // Ava
  'M3 42L15 5L23 39L41 3M43 21Q27 44 45 41T51 20L43 25M80 22Q70 15 59 33T80 21Q70 53 92 24L103 3L87 40Q114 8 108 30T124 33', // Noah
  'M3 44L15 5Q55 -2 32 18Q23 25 11 24M53 21Q43 13 33 32T54 21Q39 61 77 9M60 23L87 19M69 24Q55 54 92 30', // Pat
  'M11 43L25 3M10 7L41 4M2 42L29 39M37 41L44 22L40 34Q57 13 60 21M66 22Q53 57 89 20M69 12h1M97 21Q79 19 89 32T76 39', // Iris
  'M0 42L13 4L19 38L38 3L31 41Q41 32 57 21Q40 55 68 29Q83 13 79 26Q71 34 65 32Q61 49 90 32M59 11h1' // Mie
];
const names = ink.map((d,i) => {
  const couple = i === 6;
  const j = i > 6 ? i-1 : i;
  const x = couple ? 57 : 47 + j%2*202;
  const y = couple ? 355 : 163 + Math.floor(j/2)*67 + (i>6 ? 78 : 0);
  const mark = B(x,y,couple?360:158,61,{st:`transform:rotate(${[-3,1,-1,2][i%4]}deg) skewX(${i%3*5-6}deg)`},
    svg(`<path d="${d}" fill="none" stroke="${couple?'#c91c1d':'#191815'}" stroke-width="${2.6+i%3*.45}" stroke-linecap="round" stroke-linejoin="round"/>`,couple?270:125,49));
  return couple ? B(0,0,460,760,{cls:'n-away',a:'flip 2080 390'},B(0,0,460,760,{a:'go 1680 450 0,-8,1.12'},mark))
    : B(0,0,460,760,{a:`dim ${950+j*55} 650 .49`,st:'opacity:.49'},mark);
}).join('');
const board = card(28,58,466,724,
  B(17,20,432,686,{st:'background:#fff;box-shadow:0 4px 4px #0004'}) +
  B(111,-31,245,87,{st:'border-radius:12px 12px 4px 4px;background:linear-gradient(#52504e,#cfcdc6 18%,#9a9996 24%,#e5e4de 78%,#66645f 83%,#b9b7af);box-shadow:0 3px 6px #0004'},
    B(94,16,56,12,{st:'background:#444;border-radius:6px'})) +
  big(53,79,'Open house',83) +
  Array.from({length:8},(_,i)=>B(42,157+i*67+(i>3?10:0),380,3,{st:'background:'+(i?'#dcdad6':'#c91c1d')})).join('') +
  names + big(153,649,'Example',50) +
  card(4,283,458,225,big(25,13,'Dana + Luis',56)+
    ['Yard for the dog','Lease ends in June','Met Sunday'].map((s,i)=>T(24,70+i*49,s,45)).join(''),
    'in 2470 640 turn',red),
  'in 0 700 up','background:#ad8661;box-shadow:inset 0 -5px #806047,0 12px 30px #35241930');

const calendar = B(551,206,407,350,{cls:'n-away',a:'tmp 0 3260 up'},
  card(0,0,407,350,B(0,0,407,80,{st:red+';border-radius:16px 16px 0 0'})+
    [68,311].map(x=>B(x,-20,28,60,{st:'background:#222;border-radius:10px'})).join('')+
    ['Sunday','Monday','Tuesday'].map((day,i)=>B(0,80,407,269,{cls:i<2?'n-away':'',a:i===0?'flip 690 220':i===1?'flip 1470 230':'in 1700 500 turn',st:'transform-origin:top'},
      B(0,0,407,269,{a:i===1?'in 910 500 turn':'',st:'transform-origin:top;background:white'},big(0,33,day,97,null,'width:100%;text-align:center')+big(0,131,String(16+i),115,null,'width:100%;text-align:center;color:var(--accent)')))).join('')));

// A fingertip selects the word and then presses the button. The confirmation comes after the press.
const finger = a => B(0,0,105,128,{cls:'n-away',a},
  svg('<path d="M33 67V13Q33 0 44 4Q50 5 50 15V47Q54 36 67 46Q81 40 87 54Q104 50 101 75L96 103L87 123H39L6 78Q-1 61 14 62L33 77Z" fill="white" stroke="#111" stroke-width="6" stroke-linejoin="round"/>',105,128));
const message = (edit,send) =>
  big(44,92,'Dana + Luis',79)+
  B(39,197,362,296,{st:'background:#ece9e4;border-radius:30px 30px 0 30px'},
    T(19,18,'Hi Dana, still<br>looking for a',48)+
    T(19,127,'place',48,{cls:'n-away',a:`tmp 0 ${edit-220}`})+
    T(19,127,'home',48,{a:`in ${edit} 500 wipe`,st:'color:var(--accent)'})+
    T(156,127,'with a',48)+T(19,181,'yard for the<br>dog?',48))+
  B(42,526,356,96,{st:red+';border-radius:60px',a:`hit ${send}`},
    T(120,21,'Send',48,{cls:'n-away',a:`tmp 0 ${send}`})+
    T(136,21,'Sent',48,{a:`in ${send+230} 520 up`})+tick(71,23,49,{bg:'white',color:'#c91c1d',a:`in ${send+230} 550 up`}))+
  finger(`tmp ${edit-800} ${send+160};path ${edit-800} ${send+990-edit} 124,445|91,362|91,362|226,589|226,589`);
const device = (x,y,inner,a) => card(x,y,440,725,
  B(151,28,138,36,{st:'background:#111;border-radius:30px'})+inner+
  B(135,673,170,10,{st:'background:#111;border-radius:9px'}),a,
  'border-radius:calc(63*var(--u));box-shadow:inset 0 0 0 calc(16*var(--u)) #111,0 14px 32px #0003');
export const beats = [1740, 3500];
export const open = draw('Open house sign-in on Sunday. On Tuesday you edit a draft for Dana and Luis and press Send.',
  board + calendar + device(533,51,message(4670,5790),'in 3450 780 up') );

const sample = big(333,36,'Example',67);
const note = card(104,155,792,491,big(48,52,'Dana + Luis',104)+
  ['Met Sunday','Yard for the dog','Lease ends in June'].map((t,i)=>T(48,190+i*85,t,66,{a:`in ${450+i*450} 650 wipe`})).join(''),'in 0 600 up');
export const steps = [
  draw('An open house note with the couple’s timing and details.',sample+note),
  draw('Tuesday. Dana and Luis are next because you met Sunday.',sample+
    card(135,142,730,528,big(46,36,'Tuesday',104,null,'color:var(--accent)')+
      B(49,165,630,4,{st:'background:black'})+big(47,220,'Dana + Luis',102,'in 460 650 up')+
      T(48,357,'Met Sunday',76,{a:'in 960 620 up'}),'in 0 600 up')),
  draw('A message drafted from the note.',sample+
    card(100,158,800,504,big(46,44,'Draft',90,null,'color:var(--accent)')+
      ['Hi Dana, still looking','for a place with a','yard for the dog?'].map((s,i)=>T(46,183+i*83,s,70,{a:`in ${460+i*470} 670 wipe`})).join(''),'in 0 600 up')),
  draw('You change place to home, then press Send.',device(280,50,message(1510,2750),'in 0 600 up')+big(735,380,'Example',52))
];
