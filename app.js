/* Sécurité : le site refuse d'être affiché dans le cadre d'un autre site (anti-clickjacking) */
if(window.top!==window.self){try{window.top.location.replace(window.location.href)}catch(e){document.documentElement.style.display="none"}}
/* WorldUltimateRecords — app (GitHub Pages + Supabase) */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const LOCALE=()=>window.wurLocale?window.wurLocale():"fr-FR";
const T=s=>window.t?window.t(String(s)):String(s);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const fr=(v,d)=>Number(v).toLocaleString(LOCALE(),{minimumFractionDigits:d,maximumFractionDigits:d});
function fmtDur(s){
  if(s<60)return fr(s,1)+" s";
  const h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=Math.floor(s%60);
  return h?`${h} h ${String(m).padStart(2,"0")} min ${String(r).padStart(2,"0")} s`:`${m} min ${String(r).padStart(2,"0")} s`;
}

/* ================= icons ================= */
const P=d=>`<svg viewBox="0 0 24 24">${d}</svg>`;
const ICONS={
  reaction:P('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
  clicks:P('<path d="M9 3v6M4.5 5.5l3 3M3 10h6M12 12l8 3-3.5 1.5L15 20z"/>'),
  typing:P('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
  memory:P('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  aim:P('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>'),
  chrono:P('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6M12 2v3"/>'),
  alpha:P('<path d="M4 18 8 6l4 12M5.5 14h5M14 6h4a2.5 2.5 0 0 1 0 5h-4zm0 5h4.5a3.5 3.5 0 0 1 0 7H14z"/>'),
  cube:P('<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>'),
  hands:P('<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.6-1.5L8 14"/>'),
  snap:P('<path d="M7 20c-2-2-2-6 1-9l4-4M12 7l2-2a2 2 0 0 1 3 3l-6 6M17 3l1-1M20 6l1-1M19 10h2"/>'),
  body:P('<circle cx="12" cy="4" r="2"/><path d="M12 6v6M8 9h8M12 12l-4 8M12 12l4 8"/>'),
  squat:P('<circle cx="12" cy="4" r="2"/><path d="M12 6v5l-4 3 2 6M12 11l4 3-2 6M7 8h10"/>'),
  rope:P('<path d="M5 21V12a7 7 0 0 1 14 0v9"/><circle cx="12" cy="9" r="2"/><path d="M12 11v5M10 21l2-5 2 5"/>'),
  plank:P('<circle cx="5" cy="9" r="2"/><path d="M7 11l13 3M7 11v6h3M20 14v3"/>'),
  cups:P('<path d="M9 4h6l-1 6h-4zM5 12h6l-1 6H6zM13 12h6l-1 6h-4z"/><path d="M3 21h18"/>'),
  socks:P('<path d="M9 2h6v9l3 4a3 3 0 0 1-4.5 4L8 14V2"/><path d="M9 6h6"/>'),
  coins:P('<ellipse cx="12" cy="6" rx="7" ry="2.5"/><path d="M5 6v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 10v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-4M5 14v4c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-4"/>'),
  balance:P('<circle cx="12" cy="4" r="2"/><path d="M12 6v8M7 9l5-1 5 1M12 14v7M12 14l4 2"/>'),
  shirt:P('<path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>'),
  lace:P('<path d="M3 17h18v3H3zM5 17l2-8h6l4 4 4 1v3"/><path d="M9 9l2 3M11 9l2 3M8 12c1 2 3 2 4 0"/>'),
  ball:P('<circle cx="12" cy="12" r="8"/><path d="M5 9c4 1 10 1 14 0M5 15c4-1 10-1 14 0"/>'),
  clip:P('<path d="M8 7v9a4 4 0 0 0 8 0V5a3 3 0 0 0-6 0v10a1.5 1.5 0 0 0 3 0V7"/>'),
  wall:P('<path d="M4 3v18"/><circle cx="8" cy="5" r="2"/><path d="M6 8v6h7v7M6 14l-1 0"/>'),
  domino:P('<rect x="4" y="3" width="6" height="12" rx="1"/><rect x="13" y="7" width="6" height="12" rx="1" transform="rotate(12 16 13)"/><path d="M7 7h.01M7 11h.01"/>'),
  puzzle:P('<path d="M4 7h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H4v-4a2 2 0 1 0 0-4z"/>'),
  calc:P('<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>'),
  eye:P('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  star:P('<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'),
  path:P('<circle cx="4" cy="18" r="2"/><circle cx="20" cy="6" r="2"/><path d="M6 18c4 0 3-6 6-6s2-6 6-6"/>'),
  swap:P('<rect x="2" y="6" width="8" height="12" rx="2"/><rect x="14" y="6" width="8" height="12" rx="2"/><path d="M9 3h6M13 1l2 2-2 2M15 21H9M11 19l-2 2 2 2"/>'),
  stack:P('<rect x="7" y="3" width="8" height="4" rx="1"/><rect x="5" y="9" width="12" height="4" rx="1"/><rect x="4" y="15" width="16" height="4" rx="1"/><path d="M3 22h18"/>'),
  circle:P('<path d="M19 9a8 8 0 1 0 1 4"/><path d="M20 4v5h-5"/>'),
  digits:P('<path d="M4 8l2-2v12M10 8a2 2 0 0 1 4 0c0 3-4 5-4 10h4M17 6h3l-2 5a3 3 0 1 1-2 5"/>'),
  odd:P('<circle cx="6" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="12" r="2"/><rect x="10" y="10" width="4" height="4"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>'),
  grid:P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>'),
  cards:P('<rect x="3" y="5" width="11" height="15" rx="2" transform="rotate(-8 8 12)"/><rect x="10" y="4" width="11" height="15" rx="2"/><path d="M15.5 8v7M13 10.5l2.5-2.5 2.5 2.5"/>'),
  shade:P('<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5" stroke-dasharray="2 2"/>'),
  dots:P('<circle cx="6" cy="7" r="1.5"/><circle cx="12" cy="5" r="1.5"/><circle cx="17" cy="9" r="1.5"/><circle cx="8" cy="13" r="1.5"/><circle cx="14" cy="14" r="1.5"/><circle cx="5" cy="19" r="1.5"/><circle cx="19" cy="18" r="1.5"/><circle cx="11" cy="19" r="1.5"/>'),
  note:P('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
  beat:P('<path d="M2 12h4l2-6 4 12 3-9 2 3h5"/>'),
  mole:P('<rect x="3" y="3" width="5" height="5" rx="1"/><rect x="10" y="3" width="5" height="5" rx="1"/><rect x="17" y="3" width="4" height="5" rx="1"/><rect x="3" y="10" width="5" height="5" rx="1"/><circle cx="12.5" cy="12.5" r="3"/><rect x="17" y="10" width="4" height="5" rx="1"/><rect x="3" y="17" width="5" height="4" rx="1"/><rect x="10" y="17" width="5" height="4" rx="1"/><rect x="17" y="17" width="4" height="4" rx="1"/>'),
  run:P('<rect x="11" y="9" width="10" height="7" rx="2"/><path d="M2 10h6M3 14h5M5 18h5"/>'),
  tilt:P('<path d="M3 17l18-6"/><circle cx="10" cy="11" r="3"/><path d="M12 15v6M9 21h6"/>'),
  pairs:P('<rect x="3" y="4" width="8" height="12" rx="1.5"/><rect x="13" y="8" width="8" height="12" rx="1.5"/><path d="M7 8l1.2 2.4 2.3.3-1.7 1.6.4 2.3L7 13.5l-2.2 1.1.4-2.3L3.5 10.7l2.3-.3zM17 12l1.2 2.4 2.3.3-1.7 1.6.4 2.3-2.2-1.1-2.2 1.1.4-2.3-1.7-1.6 2.3-.3z"/>'),
  maze:P('<path d="M3 3h18v18H3zM3 9h6M15 3v6h-4M9 9v6h6M21 15h-3v-3M15 21v-3"/>'),
  check:P('<path d="M4 12l4 4 8-9"/><path d="M15 15l5 5M20 15l-5 5"/>'),
  slide:P('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v12M3 9h18M3 15h12"/>'),
  hourglass:P('<path d="M6 2h12M6 22h12M7 2c0 6 10 6 10 10S7 16 7 22M17 2c0 6-10 6-10 10s10 4 10 10"/>'),
  angle:P('<path d="M4 20h16M4 20 16 6"/><path d="M10 20a6 6 0 0 0-2-4.5"/>'),
  face:P('<circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01M8 15c2 2 6 2 8 0"/>'),
  metro:P('<path d="M8 3h8l3 18H5z"/><path d="M12 17 15 6"/><circle cx="12" cy="17" r="1"/>'),
  ball:P('<circle cx="12" cy="8" r="5"/><path d="M5 21h14M8 17l4-4 4 4"/>'),
  question:P('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01"/>'),
  snake:P('<path d="M4 18h9a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h9"/><circle cx="19" cy="6" r="1.5"/>'),
  wing:P('<path d="M3 14c4 0 6-3 8-7 1 4 4 6 10 6-3 3-7 5-11 5-3 0-5-1-7-4z"/>'),
  bricks:P('<rect x="3" y="4" width="8" height="4"/><rect x="13" y="4" width="8" height="4"/><rect x="7" y="10" width="8" height="4"/><path d="M8 20h8"/><circle cx="12" cy="17" r="1.2"/>'),
  dodge:P('<rect x="4" y="3" width="5" height="5"/><rect x="15" y="6" width="5" height="5"/><circle cx="12" cy="18" r="3"/>'),
  zone:P('<rect x="2" y="9" width="20" height="6" rx="3"/><rect x="11" y="9" width="5" height="6"/><path d="M8 6v12"/>'),
  clock:P('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>'),
  plus10:P('<path d="M4 8h4M6 6v4M4 17l2-3v6M14 14a2 2 0 1 1 4 0v3a2 2 0 1 1-4 0zM12 4l6 6"/>'),
  moto:P('<circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M5.5 17l5-7h5l3 7M10.5 10L9 7H6M15.5 10l1-3h2.5"/>'),
  slide:P('<path d="M3 4c9 1 10 7 5 10s-1 6 13 6"/><path d="M8 4c7 2 7 7 3 10"/><circle cx="17" cy="17" r="2"/>'),
  cube:P('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12L4 7.5M12 12v9"/>'),
  blob:P('<circle cx="10" cy="11" r="6"/><circle cx="18.5" cy="17.5" r="2.5"/><circle cx="5" cy="19.5" r="1.5"/>'),
  car:P('<path d="M3 15l2-5h14l2 5v3H3z"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/><path d="M6.5 10l1.5-3.5h8L17.5 10"/>'),
  tetro:P('<path d="M4 4h5v5H4zM9 4h5v5H9zM9 9h5v5H9zM4 15h5v5H4zM9 15h5v5H9zM14 15h5v5h-5zM14 10h5v5h-5z"/>'),
  mine:P('<circle cx="12" cy="13" r="6"/><path d="M12 3v3M12 20v1M3 13h3M18 13h3M5.6 6.6l2 2M16.4 17.4l1.5 1.5M18.4 6.6l-2 2M7.6 17.4l-1.5 1.5"/><circle cx="10" cy="11" r="1"/>'),
  hand:P('<rect x="2" y="7" width="9" height="13" rx="2" transform="rotate(-12 6.5 13.5)"/><rect x="8" y="5" width="9" height="13" rx="2"/><rect x="13.5" y="6" width="9" height="13" rx="2" transform="rotate(12 18 12.5)"/>')
};
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';

/* ================= challenges ================= */
// video: yt = YouTube, tt = TikTok ; v = vertical, h = horizontal
const BASE=[
  {id:"rubik",kind:"cam",mode:"time",icon:"cube",name:"Rubik's Cube 3×3",desc:"Résous un cube 3×3 mélangé. Montre le cube mélangé à la caméra avant de démarrer.",
   wr:{v:2.76,who:"Teodor Zajder",where:"Pologne",when:"8 février 2026",src:"WCA",url:"https://ruwix.com/the-rubiks-cube/history-of-the-world-record-evolution/",
       video:{type:"yt",id:"aZ3TiMrGpU0",shape:"h",label:"YouTube"}}},
  {id:"claps",kind:"cam",mode:"count",win:60,unit:"claquements",icon:"hands",name:"Claquements de mains en 1 min",desc:"Applaudis le plus de fois possible en 60 secondes. Les mains doivent se toucher à chaque fois.",
   wr:{v:1140,who:"Dalton Meyer",where:"États-Unis",when:"",src:"Guinness World Records",url:"https://laughingsquid.com/most-claps-in-one-minute/",
       video:{type:"tt",id:"7606103649210715414",shape:"v",label:"TikTok · Guinness World Records"}}},
  {id:"snaps",kind:"cam",mode:"count",win:60,unit:"claquements",icon:"snap",name:"Claquements de doigts en 1 min",desc:"Claque des doigts le plus de fois possible en 60 secondes. Chaque claquement doit s'entendre.",
   wr:{v:437,who:"Cory Macellaro",where:"États-Unis",when:"18 avril 2021",src:"Guinness World Records",url:"https://www.guinnessworldrecords.com/world-records/most-finger-snaps-in-a-minute"}},
  {id:"squats",kind:"cam",mode:"count",win:60,unit:"squats",icon:"squat",name:"Squats en 1 min",desc:"Cuisses au moins parallèles au sol à chaque descente, jambes tendues en haut.",
   wr:{v:104,who:"Ravi Kumar",where:"Qatar",when:"29 août 2025",src:"Guinness World Records (homme)",url:"https://www.guinnessworldrecords.com/world-records/690472-most-squats-in-one-minute-male"}},
  {id:"jacks",kind:"cam",mode:"count",win:60,unit:"jumping jacks",icon:"body",name:"Jumping jacks en 1 min",desc:"Bras au-dessus de la tête et jambes écartées, puis retour bras le long du corps.",
   wr:{v:136,who:"Binod Thapa",where:"Népal",when:"28 juillet 2023",src:"Guinness World Records (homme)",url:"https://www.guinnessworldrecords.com/world-records/96911-most-jumping-jacks-in-one-minute"}},
  {id:"rope",kind:"cam",mode:"count",win:30,unit:"sauts",icon:"rope",name:"Sauts à la corde en 30 s",desc:"Sauts simples, pieds joints. On compte un saut par tour de corde.",
   wr:{v:171,who:"Wu Chenjun",where:"Chine",when:"26 mai 2025",src:"Guinness World Records",url:"https://www.guinnessworldrecords.com/world-records/most-skips-in-30-seconds"}},
  {id:"plank",kind:"cam",mode:"hold",icon:"plank",name:"Gainage (planche)",desc:"Sur les avant-bras, corps droit. La tentative s'arrête dès que les genoux ou les hanches touchent le sol.",
   wr:{v:34727,who:"Josef Šálek",where:"Tchéquie",when:"20 mai 2023",src:"Guinness World Records (homme)",url:"https://www.guinnessworldrecords.com/world-records/longest-time-in-an-abdominal-plank-position",
       video:{type:"yt",id:"_gQuHF9i9mo",shape:"v",label:"YouTube · Guinness World Records"}}},
  {id:"stack",kind:"cam",mode:"time",icon:"cups",name:"Sport stacking « cycle »",desc:"Enchaîne 3-6-3, 6-6 puis 1-10-1 avec 12 gobelets et termine en 3-6-3 rangé.",
   wr:{v:4.739,who:"Chan Keng Ian",where:"Malaisie",when:"20 juillet 2024",src:"WSSA",url:"https://www.thewssa.com/records/",
       video:{type:"yt",id:"KMsYKpMFBn8",shape:"h",label:"YouTube · WSSA"}}},
  // ---- défis originaux WorldUltimateRecords (pas de record du monde officiel) ----
  {id:"pyramid",kind:"wur",mode:"time",icon:"cups",name:"Pyramide de 10 gobelets",desc:"Monte une pyramide 4-3-2-1 avec 10 gobelets posés à l'envers, puis redescends-les en une seule pile. Le chrono s'arrête quand la pile est posée."},
  {id:"socks",kind:"wur",mode:"count",win:60,unit:"chaussettes",icon:"socks",name:"Chaussettes enfilées en 1 min",desc:"Enfile une chaussette sur un pied, talon bien en place, puis retire-la. Une chaussette enfilée et retirée = 1. Assis sur une chaise."},
  {id:"coins",kind:"wur",mode:"count",win:30,unit:"pièces",icon:"coins",name:"Tour de pièces en 30 s",desc:"Empile des pièces une par une, d'une seule main, sur une table. Seules les pièces encore empilées à la fin comptent."},
  {id:"balance",kind:"wur",mode:"hold",icon:"balance",name:"Équilibre sur un pied, yeux fermés",desc:"Debout sur un pied, bras libres, yeux fermés. La tentative s'arrête dès que l'autre pied touche le sol ou que tu ouvres les yeux. Fais-le loin des meubles."},
  {id:"tshirts",kind:"wur",mode:"time",icon:"shirt",name:"Plier 5 T-shirts",desc:"Plie 5 T-shirts posés en vrac en carrés propres, empilés. Un T-shirt mal plié ne compte pas : il faut le refaire."},
  {id:"laces",kind:"wur",mode:"time",icon:"lace",name:"Lacer ses deux chaussures",desc:"Pars avec les chaussures aux pieds, lacets défaits. Le chrono s'arrête quand les deux nœuds tiennent. Montre-les à la caméra."},
  {id:"pingpong",kind:"wur",mode:"count",win:60,unit:"rebonds",icon:"ball",name:"Jongles balle de ping-pong",desc:"Fais rebondir une balle de ping-pong sur une raquette (ou un livre). Si la balle tombe, tu continues mais le compte repart à zéro : seule la meilleure série compte."},
  {id:"clips",kind:"wur",mode:"count",win:60,unit:"trombones",icon:"clip",name:"Chaîne de trombones en 1 min",desc:"Accroche des trombones pour former une seule chaîne. Montre la chaîne entière à la fin : chaque maillon décroché ne compte pas."},
  {id:"bin",kind:"wur",mode:"count",win:60,unit:"paniers",icon:"ball",name:"Boulettes dans la corbeille",desc:"Lance des boulettes de papier dans une corbeille placée à 3 mètres (marque la ligne au sol). Seuls les paniers qui restent dans la corbeille comptent."},
  {id:"wallsit",kind:"wur",mode:"hold",icon:"wall",name:"La chaise contre le mur",desc:"Dos contre un mur, cuisses parallèles au sol, mains hors des jambes. La tentative s'arrête dès que tu te relèves ou que tu poses les mains sur les cuisses."},
  {id:"dominos",kind:"wur",mode:"count",win:60,unit:"dominos",icon:"domino",name:"Dominos debout en 1 min",desc:"Aligne des dominos debout, à la suite. À la fin, fais-les tomber : seuls ceux qui tombent dans la chaîne comptent."},
  {id:"backalpha",kind:"wur",mode:"time",icon:"alpha",name:"L'alphabet à l'envers, à voix haute",desc:"Récite l'alphabet de Z à A, à voix haute et distinctement. Une lettre oubliée ou inversée : il faut tout recommencer."},
  {id:"puzzle",kind:"wur",mode:"time",icon:"puzzle",name:"Puzzle de 100 pièces",desc:"Montre la boîte et les pièces en vrac au départ. Le chrono s'arrête quand la dernière pièce est posée et le puzzle entier visible."},
  // ---- anciens défis exclusifs Pass Néon (ouverts à tous) ----
  {id:"cardhouse",kind:"cam",mode:"time",icon:"cups",name:"Château de cartes 3 étages",desc:"Construis un château de 3 étages avec 15 cartes, sans scotch ni colle. Le chrono s'arrête quand la dernière carte tient 3 secondes."},
  {id:"bottleflip",kind:"cam",mode:"count",win:60,unit:"flips réussis",icon:"star",name:"Bouteille flip en 1 min",desc:"Fais un flip avec une bouteille d'eau remplie au tiers. Seuls les flips où la bouteille retombe et reste debout comptent."},
  {id:"onehand",kind:"cam",mode:"time",icon:"cube",name:"Rubik's Cube à une main",desc:"Résous un cube 3×3 mélangé avec une seule main. L'autre main reste derrière le dos pendant toute la résolution."},
  // ---- nouveaux défis navigateur ----
  {id:"mental",kind:"web",mode:"web",better:"high",icon:"calc",name:"Calcul mental 30 s",desc:"Additions, soustractions et multiplications : réponds au plus de calculs possible en 30 secondes.",fmt:v=>v+" bonnes réponses"},
  {id:"stroop",kind:"web",mode:"web",better:"high",icon:"eye",name:"Couleurs piégées",desc:"Clique la couleur de l'encre, pas le mot écrit. 30 secondes, chaque erreur retire un point.",fmt:v=>v+" points"},
  {id:"alphabet",kind:"web",mode:"web",better:"low",icon:"alpha",name:"Taper l'alphabet",desc:"Tape les 26 lettres de a à z au clavier, sans faute, le plus vite possible.",
   wr:{v:3.25,who:"Shashank Katke",where:"Inde",when:"25 février 2024",src:"Guinness World Records",url:"https://www.guinnessworldrecords.com/world-records/fastest-time-to-type-the-alphabet",
       video:{type:"tt",id:"7499871000159374614",shape:"v",label:"TikTok · Guinness World Records"}},fmt:v=>fr(v,2)+" s"},
  {id:"reaction",kind:"web",mode:"web",better:"low",icon:"reaction",name:"Réflexes éclair",desc:"Clique dès que l'écran devient violet. Moyenne de 3 essais.",fmt:v=>Math.round(v)+" ms"},
  {id:"clicks",kind:"web",mode:"web",better:"high",icon:"clicks",name:"Clics en 10 secondes",desc:"Clique le plus vite possible pendant 10 secondes.",fmt:v=>v+" clics"},
  {id:"typing",kind:"web",mode:"web",better:"low",icon:"typing",name:"Frappe express",desc:"Recopie la phrase sans faute, le plus vite possible.",fmt:v=>fr(v,2)+" s"},
  {id:"memory",kind:"web",mode:"web",better:"high",icon:"memory",name:"Mémoire de néon",desc:"Retiens la séquence lumineuse. Elle s'allonge à chaque tour.",fmt:v=>"niveau "+v},
  {id:"aim",kind:"web",mode:"web",better:"low",icon:"aim",name:"20 cibles",desc:"Touche 20 cibles d'affilée. Chaque raté ajoute 0,5 s.",fmt:v=>fr(v,2)+" s"},
  {id:"chrono",kind:"web",mode:"web",better:"low",icon:"chrono",name:"Chrono parfait",desc:"Arrête le chrono pile à 10,000 s. Il disparaît après 3 s.",fmt:v=>"± "+Math.round(v)+" ms"},
  // ---- défis navigateur (série 2) ----
  {id:"steady",kind:"web",mode:"web",better:"low",icon:"path",name:"Main sûre",desc:"Glisse du point vert jusqu'à l'arrivée en suivant le chemin, sans toucher les bords. Si tu sors ou si tu lâches, retour au départ.",fmt:v=>fr(v,2)+" s",gap:d=>fr(d,2)+" s"},
  {id:"alternate",kind:"web",mode:"web",better:"high",icon:"swap",name:"Gauche-droite 10 s",desc:"Touche les deux boutons en alternance, le plus de fois possible en 10 secondes. Deux fois de suite le même bouton ne compte pas.",fmt:v=>v+" touches",gap:d=>Math.round(d)},
  {id:"tower",kind:"web",mode:"web",better:"high",icon:"stack",name:"Tour néon",desc:"Lâche chaque bloc pile sur le précédent. Ce qui dépasse est coupé, et la tour s'arrête quand tu rates complètement.",fmt:v=>v+" étages",gap:d=>Math.round(d)},
  {id:"circle",kind:"web",mode:"web",better:"high",icon:"circle",name:"Cercle parfait",desc:"Dessine un cercle d'un seul trait, le plus rond possible. Il doit faire un tour complet.",fmt:v=>fr(v,1)+" %",gap:d=>fr(d,1)+" %"},
  {id:"digits",kind:"web",mode:"web",better:"high",icon:"digits",name:"Chiffres flash",desc:"Un nombre s'affiche un instant : retape-le. Il gagne un chiffre à chaque bonne réponse.",fmt:v=>v+" chiffres",gap:d=>Math.round(d)},
  {id:"odd",kind:"web",mode:"web",better:"high",icon:"odd",name:"Trouve l'intrus",desc:"Trouve le symbole différent des autres, le plus de fois possible en 30 secondes. Une erreur coûte 2 secondes.",fmt:v=>v+" intrus",gap:d=>Math.round(d)},
  {id:"seq25",kind:"web",mode:"web",better:"low",icon:"grid",name:"Suite 1 à 25",desc:"Touche les nombres de 1 à 25 dans l'ordre, le plus vite possible.",fmt:v=>fr(v,2)+" s",gap:d=>fr(d,2)+" s"},
  {id:"higher",kind:"web",mode:"web",better:"high",icon:"cards",name:"Plus ou moins",desc:"La carte suivante sera-t-elle plus haute ou plus basse ? Enchaîne la plus longue série sans erreur. Une égalité compte comme juste.",fmt:v=>"série de "+v,gap:d=>Math.round(d)},
  {id:"shade",kind:"web",mode:"web",better:"high",icon:"shade",name:"Œil de lynx",desc:"Trouve la case d'une couleur légèrement différente. C'est de plus en plus dur : une erreur et c'est fini.",fmt:v=>v+" cases",gap:d=>Math.round(d)},
  {id:"estimate",kind:"web",mode:"web",better:"low",icon:"dots",name:"Estimation éclair",desc:"Des points s'affichent une demi-seconde : estime combien il y en avait. 10 manches, ton score est ton écart moyen.",fmt:v=>fr(v,1)+" % d'écart",gap:d=>fr(d,1)+" %"},
  {id:"pitch",kind:"web",mode:"web",better:"high",icon:"note",name:"Oreille absolue",desc:"Deux notes sont jouées : dis laquelle est la plus aiguë. L'écart se réduit à chaque bonne réponse. Monte le son !",fmt:v=>"niveau "+v,gap:d=>Math.round(d)},
  {id:"rhythm",kind:"web",mode:"web",better:"high",icon:"beat",name:"Marathon du rythme",desc:"Touche à chaque battement du métronome, ni trop tôt ni trop tard. Le tempo accélère : 3 fautes et c'est fini.",fmt:v=>v+" battements",gap:d=>Math.round(d)},
  // ---- défis navigateur (série 3) ----
  {id:"stars",kind:"web",mode:"web",better:"high",icon:"star",name:"Attrape-étoiles",desc:"Des étoiles tombent de plus en plus vite : touche-les avant qu'elles atteignent le sol. 3 étoiles ratées et c'est fini.",fmt:v=>v+" étoiles",gap:d=>Math.round(d)},
  {id:"mole",kind:"web",mode:"web",better:"high",icon:"mole",name:"Taupe néon",desc:"Touche les cases qui s'allument, le plus possible en 30 secondes. Toucher une case éteinte retire un point.",fmt:v=>v+" points",gap:d=>Math.round(d)},
  {id:"runner",kind:"web",mode:"web",better:"high",icon:"run",name:"Bouton qui fuit",desc:"Attrape le bouton qui se déplace de plus en plus vite, le plus de fois possible en 20 secondes.",fmt:v=>v+" prises",gap:d=>Math.round(d)},
  {id:"tightrope",kind:"web",mode:"web",better:"high",icon:"tilt",name:"Funambule",desc:"Garde la balle sur la barre en l'inclinant : glisse le doigt ou la souris à gauche ou à droite. Le vent se lève peu à peu.",fmt:v=>fr(v,2)+" s",gap:d=>fr(d,2)+" s"},
  {id:"pairs",kind:"web",mode:"web",better:"low",icon:"pairs",name:"Paires néon",desc:"Retourne les cartes deux par deux et retrouve les 8 paires, le plus vite possible.",fmt:v=>fr(v,2)+" s",gap:d=>fr(d,2)+" s"},
  {id:"maze",kind:"web",mode:"web",better:"low",icon:"maze",name:"Labyrinthe éclair",desc:"Sors du labyrinthe le plus vite possible avec les flèches du clavier ou les boutons.",fmt:v=>fr(v,2)+" s",gap:d=>fr(d,2)+" s"},
  {id:"truefalse",kind:"web",mode:"web",better:"high",icon:"check",name:"Vrai ou faux",desc:"Des calculs défilent : réponds vrai ou faux, le plus possible en 30 secondes. Chaque erreur retire un point.",fmt:v=>v+" points",gap:d=>Math.round(d)},
  {id:"slide",kind:"web",mode:"web",better:"low",icon:"slide",name:"Taquin",desc:"Remets les cases de 1 à 8 dans l'ordre en les faisant glisser dans la case vide, le plus vite possible.",fmt:v=>fr(v,2)+" s",gap:d=>fr(d,2)+" s"},
  {id:"duration",kind:"web",mode:"web",better:"low",icon:"hourglass",name:"Quelle durée ?",desc:"Une lumière reste allumée quelques secondes : devine combien de temps. 5 manches, ton score est ton écart moyen.",fmt:v=>fr(v,1)+" % d'écart",gap:d=>fr(d,1)+" %"},
  {id:"angle",kind:"web",mode:"web",better:"low",icon:"angle",name:"Angle parfait",desc:"Trace une ligne à l'angle demandé (90°, 45°…) à partir du point. 5 manches, ton score est ton écart moyen en degrés.",fmt:v=>fr(v,1)+"° d'écart",gap:d=>fr(d,1)+"°"},
  {id:"faces",kind:"web",mode:"web",better:"high",icon:"face",name:"Mémoire des visages",desc:"Retiens les visages affichés, puis retrouve-les parmi d'autres. Il y en a un de plus à chaque niveau : une erreur et c'est fini.",fmt:v=>"niveau "+v,gap:d=>Math.round(d)},
  {id:"steadyclick",kind:"web",mode:"web",better:"high",icon:"metro",name:"Clic régulier",desc:"Clique 30 fois en gardant un rythme le plus régulier possible, à la vitesse que tu veux. Sans métronome !",fmt:v=>fr(v,1)+" %",gap:d=>fr(d,1)+" %"},
  // ---- nouveaux défis de la semaine (lot 1) ----
  {id:"n-juggle",batch:1,kind:"web",mode:"web",better:"high",icon:"ball",name:"Jongle néon",desc:"Touche la balle pour la faire rebondir et garde-la en l'air le plus longtemps possible. Elle tombe de plus en plus vite.",fmt:v=>v+" touches",gap:d=>Math.round(d)},
  {id:"n-guess",batch:1,kind:"web",mode:"web",better:"low",icon:"question",name:"Le nombre mystère",desc:"Trouve le nombre secret entre 1 et 1000. À chaque essai, le site te dit si c'est plus ou moins. Le moins d'essais gagne.",fmt:v=>v+" essais",gap:d=>Math.round(d)},
  {id:"n-snake",batch:1,kind:"web",mode:"web",better:"high",icon:"snake",name:"Serpent néon",desc:"Mange le plus de fruits possible sans toucher les murs ni ta propre queue. Le serpent accélère à chaque fruit.",fmt:v=>v+" fruits",gap:d=>Math.round(d)},
  {id:"n-flappy",batch:1,kind:"web",mode:"web",better:"high",icon:"wing",name:"Envol néon",desc:"Touche l'écran pour voler et passe le plus de portes possible sans rien toucher.",fmt:v=>v+" portes",gap:d=>Math.round(d)},
  {id:"n-breakout",batch:1,kind:"web",mode:"web",better:"high",icon:"bricks",name:"Casse-briques néon",desc:"Renvoie la balle avec la raquette et casse le plus de briques possible. Tu as 3 vies.",fmt:v=>v+" briques",gap:d=>Math.round(d)},
  {id:"n-dodge",batch:1,kind:"web",mode:"web",better:"high",icon:"dodge",name:"Esquive",desc:"Déplace ton point pour éviter les blocs qui tombent de plus en plus vite. Tiens le plus longtemps possible.",fmt:v=>fr(v,2)+" s",gap:d=>fr(d,2)+" s"},
  {id:"n-zone",batch:1,kind:"web",mode:"web",better:"high",icon:"zone",name:"Zone verte",desc:"Arrête le curseur dans la zone verte. Elle rétrécit et le curseur accélère à chaque réussite : une erreur et c'est fini.",fmt:v=>"série de "+v,gap:d=>Math.round(d)},
  {id:"n-clock",batch:1,kind:"web",mode:"web",better:"high",icon:"clock",name:"Lis l'heure",desc:"Une horloge à aiguilles s'affiche : trouve la bonne heure parmi 4 propositions, le plus de fois possible en 30 secondes. Chaque erreur retire un point.",fmt:v=>v+" points",gap:d=>Math.round(d)},
  {id:"n-sum10",batch:1,kind:"web",mode:"web",better:"high",icon:"plus10",name:"Somme 10",desc:"Touche deux nombres qui font 10 ensemble, le plus de paires possible en 45 secondes.",fmt:v=>v+" paires",gap:d=>Math.round(d)},
  {id:"n-chain",batch:1,kind:"web",mode:"web",better:"high",icon:"calc",name:"Calcul à la chaîne",desc:"Un nombre s'affiche, puis des opérations défilent une par une. Calcule de tête et donne le résultat final. Une opération de plus à chaque niveau.",fmt:v=>"niveau "+v,gap:d=>Math.round(d)},
  // ---- lot 2 : 5 grands jeux originaux ----
  {id:"n-moto",batch:2,kind:"web",mode:"web",better:"high",icon:"moto",name:"Moto cascade",desc:"Pilote une moto sur un terrain plein de rampes et de trous. Fais des saltos pour gagner des points, mais retombe bien sur tes roues.",fmt:v=>v+" points",gap:d=>Math.round(d)},
  {id:"n-slide",batch:2,kind:"web",mode:"web",better:"high",icon:"slide",name:"Toboggan fou",desc:"Dévale un toboggan géant contre 7 adversaires. Prends les turbos, pousse les autres dehors et ne t'envole pas dans les virages.",fmt:v=>v+" points",gap:d=>Math.round(d)},
  {id:"n-blocks",batch:2,kind:"web",mode:"web",better:"high",icon:"cube",name:"Parkour de blocs",desc:"Saute de bloc en bloc dans la bonne direction. Les blocs s'effondrent de plus en plus vite et chaque gemme vaut 5 points.",fmt:v=>v+" points",gap:d=>Math.round(d)},
  {id:"n-arena",batch:2,kind:"web",mode:"web",better:"high",icon:"blob",name:"Arène néon",desc:"Mange les points et les boules plus petites, fuis les plus grosses. Deviens la plus grosse boule de l'arène en 90 secondes.",fmt:v=>v+" de masse",gap:d=>Math.round(d)},
  {id:"n-drift",batch:2,kind:"web",mode:"web",better:"high",icon:"car",name:"Drift néon",desc:"Fais glisser ta voiture dans les virages pour enchaîner les drifts et multiplier tes points. Ramasse les pièces pendant 60 secondes.",fmt:v=>v+" points",gap:d=>Math.round(d)},
  // ---- lot 3 : blocs qui tombent, cartes contre des bots, déminage ----
  {id:"n-lines",batch:3,kind:"web",mode:"web",better:"high",icon:"tetro",name:"Lignes néon",desc:"Des pièces de 4 blocs tombent : tourne-les et place-les pour remplir des lignes entières, qui disparaissent. Ça accélère tous les 10 lignes. La partie s'arrête quand la pile touche le haut.",fmt:v=>v+" points",gap:d=>Math.round(d)},
  {id:"n-cards",batch:3,kind:"web",mode:"web",better:"high",icon:"hand",name:"Vide-main",desc:"Jeu de cartes contre 3 bots : pose une carte de la même couleur ou du même symbole, et sois le premier à vider ta main. Chaque manche gagnée rapporte les cartes restées chez les bots. La partie s'arrête dès qu'un bot gagne une manche. Tu peux aussi inviter un ami par son pseudo.",fmt:v=>v+" points",gap:d=>Math.round(d)},
  {id:"n-mines",batch:3,kind:"web",mode:"web",better:"low",icon:"mine",name:"Déminage néon",desc:"Découvre toutes les cases sans mine d'une grille 9×9 qui en cache 10. Chaque chiffre indique combien de mines touchent la case. Le plus rapide gagne.",fmt:v=>fr(v,2)+" s",gap:d=>fr(d,2)+" s"}
];
function decorate(c){
  if(c.mode==="count"){c.better="high";c.fmt=c.fmt||(v=>Number(v).toLocaleString(LOCALE())+" "+(c.unit||""))}
  if(c.mode==="time"){c.better="low";c.fmt=c.fmt||(v=>fr(v,2)+" s")}
  if(c.mode==="hold"){c.better="high";c.fmt=c.fmt||fmtDur}
  return c;
}
BASE.forEach(decorate);
let CH=BASE.slice(), CHM={};
let customs=[];      // [{id,user_id,name,description,mode,win,unit,created_at}]

function rebuildChallenges(){
  const cu=customs.filter(it=>it&&it.id&&["count","time","hold"].includes(it.mode)).map(it=>decorate({
    id:String(it.id),kind:"custom",mode:it.mode,win:[30,60,120].includes(+it.win)?+it.win:60,unit:String(it.unit||"répétitions").slice(0,20),
    icon:"star",name:String(it.name||"Record").slice(0,60),desc:String(it.description||"").slice(0,240),by:it.user_id,t:Date.parse(it.created_at)||0}));
  cu.sort((a,b)=>b.t-a.t);
  const RANK={web:0,cam:1,wur:2,vip:3,custom:4};

  CH=BASE.concat(cu).map((c,i)=>[c,i]).sort((x,y)=>(RANK[x[0].kind]??9)-(RANK[y[0].kind]??9)||x[1]-y[1]).map(x=>x[0]); CHM=Object.fromEntries(CH.map(c=>[c.id,c]));
}
const isBetter=(c,a,b)=>c.better==="low"?a<b:a>b;
const WEB_IDS=BASE.filter(c=>c.kind==="web").map(c=>c.id);

/* ================= data layer ================= */
// attempt in UI: {id, uid, pseudo, c, v, t, vid(url|null), path, code, status: auto|pending|ok|no, hidden}
let attempts=[], myId=null, isAdmin=false, sb=null, live=false, currentTab="defis", profileUid=null;
let myProfile=null, myEmail="", isAnon=true, hasPw=false, reports=[], memberSince={}, colors={}, members=new Set(), mySub=null, usage={}, practice=false, introSkip=false, coins=0, prepaid=null, comments=[], cmtFor=null, cmtScroll=false;
let daily=null,dailyAt=0,dailyForce=false,dailyEnd=0,dailySig="",dailyBusy=null,ghostSel=null,lastRun=null;
const COIN_PRICE=5;
const LIMIT=3;
const parisToday=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Paris"}).format(new Date());
const isMember=()=>true; // Pass Néon retiré : ses avantages sont ouverts à tous (sauf les essais illimités)
const CFG=window.WUR_CONFIG||{};
const LS="wur_gh_v1";
function lsGet(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
const pseudoIn=$("pseudo");
pseudoIn.value=lsGet("wur_pseudo","")||"";
pseudoIn.addEventListener("change",async()=>{
  const p=pseudoIn.value.trim().slice(0,24); pseudoIn.value=p; if(!p)return;
  if(await DB.setPseudo(p)){lsSet("wur_pseudo",p);toast("Pseudo enregistré : "+p)}
});
const pill=$("syncPill"), note=$("syncNote");
function setPill(kind,text,noteText){pill.className="status-pill "+kind;pill.lastElementChild.textContent=text;if(noteText)note.textContent=noteText}
const PSEUDO_RE=/^[A-Za-z0-9À-ÖØ-öø-ÿ_. -]{3,24}$/;
const RESERVED=["admin","administrateur","moderateur","modérateur","worldultimaterecords","wur","anonyme","mr.novyra","novyra"];
function pseudoProblem(p){
  if(!PSEUDO_RE.test(p))return "Ton pseudo doit faire 3 à 24 caractères : lettres, chiffres, espace, point, tiret ou _.";
  if(RESERVED.includes(p.toLowerCase())&&!isAdmin)return "Ce pseudo est réservé : choisis-en un autre.";
  return "";
}

/* ---- anti-robot (Cloudflare Turnstile), only when configured ---- */
function getCaptcha(){
  if(!CFG.turnstileSiteKey)return Promise.resolve(undefined);
  return new Promise((res,rej)=>{
    const box=$("captchaBox"), w=$("captchaWidget"); box.hidden=false; w.innerHTML="";
    const go=()=>{try{window.turnstile.render(w,{sitekey:CFG.turnstileSiteKey,language:"fr",
      callback:t=>{box.hidden=true;res(t)},"error-callback":()=>{box.hidden=true;rej(new Error("la vérification anti-robot a échoué, recharge la page"))}})}catch(e){rej(e)}};
    if(window.turnstile)go();
    else{const s=document.createElement("script");s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";s.async=true;s.onload=go;
      s.onerror=()=>{box.hidden=true;rej(new Error("vérification anti-robot indisponible"))};document.head.appendChild(s)}
  });
}
const withCaptcha=async o=>{const t=await getCaptcha();return t?Object.assign({},o,{captchaToken:t}):o};
const TECH_MAIL="@joueurs.wur.invalid";
function setUserFlags(u){hasPw=!!(u.app_metadata&&u.app_metadata.pw);const em=u.email||"";myEmail=em.endsWith(TECH_MAIL)?"":em;isAnon=!!u.is_anonymous&&!hasPw&&!myEmail}
async function fnError(error){try{const j=await error.context.json();return j.error||error.message}catch(e){return error.message||String(error)}}

function rowToAttempt(r){
  return {id:r.id,uid:r.user_id,pseudo:String(r.pseudo||"Anonyme").slice(0,24),c:r.challenge,v:+r.value,t:Date.parse(r.created_at)||0,
    vid:r.video_path&&sb?sb.storage.from("videos").getPublicUrl(r.video_path).data.publicUrl:null,path:r.video_path||null,code:r.code||"",
    status:r.status||"auto",hidden:!!r.hidden};
}
const DB={
  async init(){
    if(!CFG.supabaseUrl||!CFG.supabaseAnonKey||!window.supabase){return this.local()}
    try{
      sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
      let {data:{session}}=await sb.auth.getSession();
      if(!session){
        setPill("","Vérification…","");
        const r=await sb.auth.signInAnonymously({options:await withCaptcha({})});
        if(r.error)throw r.error; session=r.data.session;
      }
      await this.afterAuth(session.user);
      sb.auth.onAuthStateChange((ev,s)=>{if(s&&s.user&&s.user.id!==myId)this.afterAuth(s.user);else if(s&&s.user&&(ev==="USER_UPDATED"||ev==="TOKEN_REFRESHED")){setUserFlags(s.user);renderAll()}});
      sb.channel("wur").on("postgres_changes",{event:"*",schema:"public",table:"attempts"},()=>this.refreshSoon())
        .on("postgres_changes",{event:"*",schema:"public",table:"challenges"},()=>this.refreshSoon())
        .on("postgres_changes",{event:"*",schema:"public",table:"reports"},()=>this.refreshSoon())
        .on("postgres_changes",{event:"*",schema:"public",table:"aura_posts"},()=>this.refreshSoon())
        .on("postgres_changes",{event:"*",schema:"public",table:"aura_votes"},()=>this.refreshSoon())
        .on("postgres_changes",{event:"*",schema:"public",table:"aura_ideas"},()=>this.refreshSoon())
        .on("postgres_changes",{event:"*",schema:"public",table:"aura_idea_votes"},()=>this.refreshSoon())
        .on("postgres_changes",{event:"*",schema:"public",table:"comments"},()=>this.refreshSoon()).subscribe();
      setInterval(()=>this.refresh(),60000);
    }catch(e){console.warn(e);toast("Connexion au classement impossible : "+(e.message||e));this.local()}
  },
  async afterAuth(user){
    myId=user.id; setUserFlags(user); live=true;
    const [ad,pr]=await Promise.all([
      sb.from("admins").select("user_id").eq("user_id",myId).maybeSingle(),
      sb.from("profiles").select("*").eq("user_id",myId).maybeSingle()]);
    isAdmin=!!ad.data; myProfile=pr.data||null;
    if(myProfile){pseudoIn.value=myProfile.pseudo;lsSet("wur_pseudo",myProfile.pseudo)}
    else if(pseudoIn.value.trim())await this.setPseudo(pseudoIn.value.trim(),true);
    setPill("on","Classement en ligne",isAdmin?"Connecté en tant qu'administrateur.":"Ton pseudo est réservé pour toi. Tes scores apparaissent dans les classements de tous les joueurs.");
    trackVisit();
    await this.refresh();
    duelInit(); useInvite();
  },
  local(){
    live=false; myId="local"; $("setupNote").hidden=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey);
    const st=lsGet(LS,{attempts:[],customs:[]}); usage=Object.fromEntries(Object.entries(lsGet("wur_usage_"+parisToday(),{})).map(([k,n])=>[k,{started:n}]));
    attempts=st.attempts; customs=st.customs; comments=lsGet("wur_comments",[]); auraPosts=(st.aura||[]).map(rowToAura); auraVotes=st.auraVotes||[]; auraIdeas=st.ideas||[]; auraIdeaVotes=st.ideaVotes||[]; rebuildChallenges(); myLeagues=lsGet("wur_leagues",[]);
    setPill("local","Scores sur cet appareil","Le classement en ligne n'est pas disponible : tes scores restent sur cet appareil.");
    renderAll();
  },
  _t:null, refreshSoon(){clearTimeout(this._t);this._t=setTimeout(()=>this.refresh(),400)},
  async refresh(){
    if(!live)return;
    const q=[sb.from("attempts").select("*").order("created_at",{ascending:false}).limit(3000),
             sb.from("challenges").select("*").order("created_at",{ascending:false}).limit(500)];
    q.push(sb.rpc("member_info"),
           sb.from("subscriptions").select("status,current_period_end").eq("user_id",myId).maybeSingle(),
           sb.from("daily_usage").select("challenge,started,saved").eq("user_id",myId).eq("day",parisToday()));
    if(isAdmin)q.push(sb.from("reports").select("attempt_id,reason,created_at").order("created_at",{ascending:false}).limit(1000));
    const [a,c,mi,su,us,r]=await Promise.all(q);
    if(!mi.error){memberSince={};(mi.data||[]).forEach(x=>memberSince[x.user_id]=Date.parse(x.since)||Date.now());members=new Set()}
    const pc=await sb.from("profiles").select("user_id,color").not("color","is",null); if(!pc.error){colors={};pc.data.forEach(p=>colors[p.user_id]=p.color)}
    if(myProfile&&myProfile.color)colors[myId]=myProfile.color;
    await loadMyLeagues();
    mySub=su&&!su.error?su.data:null;
    if(us&&!us.error){usage={};(us.data||[]).forEach(u=>usage[u.challenge]=u)}
    const cm=await sb.from("comments").select("id,challenge,user_id,pseudo,body,created_at").order("created_at",{ascending:false}).limit(3000); if(!cm.error)comments=cm.data||[];
    const wa=await sb.from("wallets").select("coins").eq("user_id",myId).maybeSingle(); if(!wa.error){coins=wa.data?+wa.data.coins||0:0} renderCoins();
    if(!a.error)attempts=a.data.map(rowToAttempt);
    if(!c.error)customs=c.data;
    reports=r&&!r.error?r.data:[];
    const [ap,av,ar]=await Promise.all([sb.from("aura_posts").select("*").order("created_at",{ascending:false}).limit(1000),
      sb.from("aura_votes").select("user_id,target_id,choice_id").limit(20000),
      isAdmin?sb.from("aura_reports").select("post_id,reason,created_at").limit(1000):Promise.resolve({data:[]})]);
    const [ai,aiv]=await Promise.all([sb.from("aura_ideas").select("*").order("created_at",{ascending:false}).limit(1000),sb.from("aura_idea_votes").select("user_id,idea_id").limit(20000)]);
    if(!ai.error)auraIdeas=ai.data; if(!aiv.error)auraIdeaVotes=aiv.data;
    if(!ap.error)auraPosts=ap.data.map(rowToAura); if(!av.error)auraVotes=av.data; auraReports=ar&&!ar.error?ar.data||[]:[];
    rebuildChallenges(); renderAll(); await loadDaily(); notifyNew();
  },
  saveLocal(){lsSet(LS,{attempts,customs,aura:auraPosts.map(p=>({id:p.id,user_id:p.uid,pseudo:p.pseudo,kind:p.kind,parent_id:p.parent,title:p.title,source:p.source,side:p.side,status:p.status,hidden:p.hidden,t:p.t,dec:p.dec,emo:p.emo})),auraVotes,ideas:auraIdeas,ideaVotes:auraIdeaVotes})},
  // consomme un essai officiel (3 par défi et par jour, illimité pour les membres)
  async startAttempt(cid,useCoins){
    if(prepaid===cid){prepaid=null;return {ok:true,remaining:0}}
    if(!live){
      const k="wur_usage_"+parisToday(), u=lsGet(k,{}), n=u[cid]||0;
      if(CHM[cid]&&CHM[cid].kind==="vip")return {ok:false,reason:"vip"};
      if(n>=LIMIT)return {ok:false,reason:"limit"};
      u[cid]=n+1; lsSet(k,u); usage[cid]={started:n+1}; return {ok:true,remaining:LIMIT-n-1};
    }
    const {data,error}=await sb.rpc("start_attempt",{p_challenge:cid,p_use_coins:!!useCoins});
    if(error){toast("Impossible de démarrer : "+error.message);return {ok:false,reason:"error"}}
    if(data&&data.coins!=null){coins=+data.coins||0;renderCoins()}
    if(data&&data.bonus!=null&&daily)daily.bonus=+data.bonus;
    if(data&&data.ok)usage[cid]={started:((usage[cid]||{}).started||0)+1};
    return data||{ok:false,reason:"error"};
  },
  async setPseudo(p,silent){
    const prob=pseudoProblem(p); if(prob){if(!silent)toast(prob);return false}
    if(!live){lsSet("wur_pseudo",p);return true}
    if(myProfile&&myProfile.pseudo===p)return true;
    const {data,error}=await sb.from("profiles").upsert({user_id:myId,pseudo:p},{onConflict:"user_id"}).select().single();
    if(error){
      if(!silent)toast(error.code==="23505"?"Ce pseudo est déjà pris : choisis-en un autre.":error.code==="23514"?pseudoProblem(p)||"Ce pseudo n'est pas autorisé.":"Pseudo non enregistré : "+error.message);
      if(myProfile)pseudoIn.value=myProfile.pseudo; return false;
    }
    myProfile=data; await this.refresh(); return true;
  },
  async ensureProfile(){
    const p=pseudoIn.value.trim();
    if(!p){toast("Choisis d'abord un pseudo.");return false}
    if(!live)return !pseudoProblem(p)||(toast(pseudoProblem(p)),false);
    if(myProfile&&myProfile.pseudo===p)return true;
    return this.setPseudo(p);
  },
  async addAttempt(o){ // {c,v,status,path,code,consent}
    if(!(await this.ensureProfile()))return false;
    const pseudo=pseudoIn.value.trim();
    if(!live){attempts.unshift({id:"l"+Date.now(),uid:"local",pseudo,c:o.c,v:o.v,t:Date.now(),vid:o.localUrl||null,code:o.code||"",status:o.status,hidden:false});this.saveLocal();renderAll();return true}
    const before=coins;
    const {error}=await sb.from("attempts").insert({pseudo,challenge:o.c,value:o.v,status:o.status,video_path:o.path||null,code:o.code||null,consent_at:o.consent||null,better:(CHM[o.c]&&CHM[o.c].better)||null});
    if(error){toast("Enregistrement impossible : "+(/row-level security/.test(error.message)?"limite de 40 tentatives par heure atteinte, ou session expirée. Réessaie plus tard.":error.message));return false}
    track("save",{c:o.c,v:+o.v}); const sn0=daily?daily.streak.n:0; dailyForce=true; await this.refresh(); dailyAfterSave(o,sn0);
    if(coins>before)toast(`Bravo ! +${coins-before} pièces`);
    else if(o.status==="auto"){const last=attempts.filter(x=>x.uid===myId&&x.c===o.c).sort((x,y)=>y.t-x.t)[0];if(last&&last.status==="pending")toast("Score exceptionnel ! Il sera vérifié avant d'entrer au classement.")}
    return true;
  },
  async addComment(cid,body){
    if(!(await this.ensureProfile()))return false;
    if(!live){comments.unshift({id:"lc"+Date.now(),challenge:cid,user_id:myId,pseudo:pseudoIn.value.trim()||"Moi",body,created_at:new Date().toISOString()});lsSet("wur_comments",comments.slice(0,500));renderAll();refreshCmtLists();return true}
    const {error}=await sb.from("comments").insert({challenge:cid,body});
    if(error){toast(/row-level security/.test(error.message)?"Tu commentes trop vite : réessaie dans quelques minutes.":"Commentaire impossible : "+error.message);return false}
    track("comment",{c:/^[av]-/.test(cid)?null:cid}); await this.refresh(); refreshCmtLists(); return true;
  },
  async delComment(id){
    if(live){const {error}=await sb.from("comments").delete().eq("id",id);if(error){toast("Suppression impossible : "+error.message);return}}
    comments=comments.filter(x=>x.id!==id); if(!live)lsSet("wur_comments",comments.slice(0,500));
    toast("Commentaire supprimé."); renderAll(); refreshCmtLists();
  },
  async uploadVideo(blob,ext){
    if(!live)return {path:null,localUrl:URL.createObjectURL(blob)};
    const path=myId+"/"+Date.now()+"."+ext;
    const {error}=await sb.storage.from("videos").upload(path,blob,{contentType:blob.type||"video/webm",upsert:false});
    if(error)throw error;
    return {path};
  },
  async addChallenge(it){
    if(!(await this.ensureProfile()))return false;
    if(!live){customs.unshift(Object.assign({user_id:"local",created_at:new Date().toISOString()},it));this.saveLocal();rebuildChallenges();renderAll();return true}
    const {error}=await sb.from("challenges").insert({id:it.id,name:it.name,description:it.description,mode:it.mode,win:it.win,unit:it.unit});
    if(error){toast(/row-level security/.test(error.message)?(isMember()?"Tu as atteint la limite de 30 records créés.":"Sans Pass Néon, tu peux créer 5 records (30 avec le Pass Néon)."):"Publication impossible : "+error.message);return false}
    await this.refresh(); return true;
  },
  async removeFile(path){if(live&&path){try{await sb.storage.from("videos").remove([path])}catch(e){}}},
  async setStatus(id,status){
    const a=attempts.find(x=>x.id===id);
    if(!live){if(a)a.status=status;this.saveLocal();renderAll();return true}
    const patch={status}; if(status==="no"&&a&&a.path)patch.video_path=null;
    const {error}=await sb.from("attempts").update(patch).eq("id",id);
    if(error){toast("Décision non enregistrée : "+error.message);return false}
    if(status==="no"&&a&&a.path)await this.removeFile(a.path);
    await this.refresh(); return true;
  },
  async setHidden(id,hidden){
    if(!live){const a=attempts.find(x=>x.id===id);if(a)a.hidden=hidden;this.saveLocal();renderAll();return true}
    const {error}=await sb.from("attempts").update({hidden}).eq("id",id);
    if(error){toast("Action impossible : "+error.message);return false}
    if(!hidden)await sb.from("reports").delete().eq("attempt_id",id);
    await this.refresh(); return true;
  },
  async deleteAttempt(id){
    const a=attempts.find(x=>x.id===id); if(!a)return false;
    if(!live){attempts=attempts.filter(x=>x.id!==id);this.saveLocal();renderAll();return true}
    await this.removeFile(a.path);
    const {error}=await sb.from("attempts").delete().eq("id",id);
    if(error){toast("Suppression impossible : "+error.message);return false}
    await this.refresh(); return true;
  },
  async report(id,reason){
    if(!live){toast("Les signalements fonctionnent une fois le site en ligne.");return false}
    const {error}=await sb.from("reports").insert({attempt_id:id,reason});
    if(error){toast(error.code==="23505"?"Tu as déjà signalé cette vidéo.":"Signalement impossible : "+error.message);return false}
    return true;
  },
  async auraAdd(o){
    if(!live){auraPosts.unshift({id:"la"+Date.now(),uid:myId,pseudo:pseudoIn.value.trim(),kind:o.kind,parent:o.parent,title:o.title,vid:URL.createObjectURL(o.blob),path:null,source:o.source,side:o.side||"gain",status:"ok",hidden:false,t:Date.now(),dec:Date.now(),emo:""});this.saveLocal();renderAll();return true}
    const path=myId+"/aura-"+Date.now()+"."+o.ext;
    try{
      const up=await sb.storage.from("videos").upload(path,o.blob,{contentType:o.blob.type||"video/webm",upsert:false}); if(up.error)throw up.error;
      const {error}=await sb.from("aura_posts").insert({kind:o.kind,parent_id:o.parent,title:o.title,video_path:path,source:o.source,side:o.side||"gain",consent_at:new Date().toISOString()});
      if(error){await this.removeFile(path);throw error}
      await this.refresh(); return true;
    }catch(e){toast("Envoi impossible : "+(e.message||e));return false}
  },
  async auraVote(target,choice){
    const cur=auraMyVote(target), before=auraVotes;
    auraVotes=auraVotes.filter(v=>!(v.user_id===myId&&v.target_id===target)); if(cur!==choice)auraVotes=auraVotes.concat({user_id:myId,target_id:target,choice_id:choice});
    if(!live){this.saveLocal();renderAll();return true}
    renderAura();
    if(!(await this.ensureProfile())){auraVotes=before;renderAura();return false}
    const r=cur===choice?await sb.from("aura_votes").delete().eq("user_id",myId).eq("target_id",target)
      :await sb.from("aura_votes").upsert({user_id:myId,target_id:target,choice_id:choice},{onConflict:"user_id,target_id"});
    if(r.error){auraVotes=before;renderAura();toast("Vote impossible : "+(/row-level security/.test(r.error.message)?"les votes sont fermés pour cette battle.":r.error.message));return false}
    this.refreshSoon(); return true;
  },
  async auraSetStatus(id,status){
    const p=auraPosts.find(x=>x.id===id);
    if(!live){if(p)p.status=status;this.saveLocal();renderAll();return true}
    const patch={status}; if(status==="no"&&p&&p.path)patch.video_path=null;
    const {error}=await sb.from("aura_posts").update(patch).eq("id",id);
    if(error){toast("Décision non enregistrée : "+error.message);return false}
    if(status==="no"&&p&&p.path)await this.removeFile(p.path);
    await this.refresh(); return true;
  },
  async auraSetHidden(id,hidden){
    if(!live){const p=auraPosts.find(x=>x.id===id);if(p)p.hidden=hidden;this.saveLocal();renderAll();return true}
    const {error}=await sb.from("aura_posts").update({hidden}).eq("id",id);
    if(error){toast("Action impossible : "+error.message);return false}
    if(!hidden)await sb.from("aura_reports").delete().eq("post_id",id);
    await this.refresh(); return true;
  },
  async auraDelete(id){
    const p=auraPosts.find(x=>x.id===id); if(!p)return false;
    if(!live){auraPosts=auraPosts.filter(x=>x.id!==id&&x.parent!==id);auraVotes=auraVotes.filter(v=>v.target_id!==id&&v.choice_id!==id);this.saveLocal();renderAll();return true}
    await this.removeFile(p.path);
    const {error}=await sb.from("aura_posts").delete().eq("id",id);
    if(error){toast("Suppression impossible : "+error.message);return false}
    await this.refresh(); return true;
  },
  async ideaAdd(text,points){
    if(!live){auraIdeas.unshift({id:"li"+Date.now(),user_id:myId,pseudo:pseudoIn.value.trim()||"Moi",text,points,status:"ok",created_at:new Date().toISOString()});this.saveLocal();renderAll();return true}
    if(!(await this.ensureProfile()))return false;
    const {error}=await sb.from("aura_ideas").insert({text,points});
    if(error){toast(error.code==="23505"?"Cette idée existe déjà.":"Proposition impossible : "+error.message);return false}
    await this.refresh(); return true;
  },
  async ideaVote(id){
    const had=auraIdeaVotes.some(v=>v.idea_id===id&&v.user_id===myId),before=auraIdeaVotes;
    auraIdeaVotes=had?auraIdeaVotes.filter(v=>!(v.idea_id===id&&v.user_id===myId)):auraIdeaVotes.concat({user_id:myId,idea_id:id});
    if(!live){this.saveLocal();renderAura();return true}
    renderAura();
    if(!(await this.ensureProfile())){auraIdeaVotes=before;renderAura();return false}
    const r=had?await sb.from("aura_idea_votes").delete().eq("user_id",myId).eq("idea_id",id):await sb.from("aura_idea_votes").insert({idea_id:id});
    if(r.error){auraIdeaVotes=before;renderAura();toast("Vote impossible : "+r.error.message);return false}
    this.refreshSoon(); return true;
  },
  async ideaSetStatus(id,status){
    if(!live){const i=auraIdeas.find(x=>x.id===id);if(i)i.status=status;this.saveLocal();renderAll();return true}
    const {error}=await sb.from("aura_ideas").update({status}).eq("id",id);
    if(error){toast("Décision non enregistrée : "+error.message);return false}
    await this.refresh(); return true;
  },
  async ideaDelete(id){
    if(!live){auraIdeas=auraIdeas.filter(x=>x.id!==id);auraIdeaVotes=auraIdeaVotes.filter(v=>v.idea_id!==id);this.saveLocal();renderAll();return true}
    const {error}=await sb.from("aura_ideas").delete().eq("id",id);
    if(error){toast("Suppression impossible : "+error.message);return false}
    await this.refresh(); return true;
  },
  async auraReport(id,reason){
    if(!live){toast("Les signalements fonctionnent une fois le site en ligne.");return false}
    const {error}=await sb.from("aura_reports").insert({post_id:id,reason});
    if(error){toast(error.code==="23505"?"Tu as déjà signalé cette vidéo.":"Signalement impossible : "+error.message);return false}
    return true;
  },
  async deleteAccount(){
    if(!live){try{localStorage.removeItem(LS);localStorage.removeItem("wur_pseudo");localStorage.removeItem("wur_seen")}catch(e){};location.reload();return}
    const mine=attempts.filter(a=>a.uid===myId&&a.path).map(a=>a.path).concat(auraPosts.filter(p=>p.uid===myId&&p.path).map(p=>p.path));
    if(mine.length){try{await sb.storage.from("videos").remove(mine)}catch(e){}}
    const {error}=await sb.rpc("delete_my_account");
    if(error){toast("Suppression impossible : "+error.message);return}
    try{await sb.auth.signOut()}catch(e){}
    try{localStorage.removeItem("wur_pseudo");localStorage.removeItem("wur_seen")}catch(e){}
    location.hash="defis"; location.reload();
  },
  async linkEmail(email){
    const {error}=await sb.auth.updateUser({email},{emailRedirectTo:location.origin+location.pathname});
    if(error)throw error;
  },
  async emailLogin(email){
    const {error}=await sb.auth.signInWithOtp({email,options:await withCaptcha({shouldCreateUser:false,emailRedirectTo:location.origin+location.pathname})});
    if(error)throw error;
  },
  async setPassword(password){
    const {error}=await sb.functions.invoke("pseudo-account",{body:{action:"set-password",password}});
    if(error)throw new Error(await fnError(error));
    const r=await sb.auth.refreshSession(); if(r.data&&r.data.user)setUserFlags(r.data.user); else hasPw=true;
    renderAll();
  },
  async pseudoLogin(pseudo,password){
    const t=await getCaptcha();
    const {data,error}=await sb.functions.invoke("pseudo-account",{body:{action:"login",pseudo,password,captchaToken:t}});
    if(error)throw new Error(await fnError(error));
    const r=await sb.auth.setSession({access_token:data.access_token,refresh_token:data.refresh_token});
    if(r.error)throw r.error;
    if(r.data.user&&r.data.user.id!==myId)await this.afterAuth(r.data.user);
  },
  async logout(){
    try{await sb.auth.signOut()}catch(e){}
    try{localStorage.removeItem("wur_pseudo")}catch(e){} location.reload();
  },
  async adminLogin(email,pw){
    const {data,error}=await sb.auth.signInWithPassword({email,password:pw,options:await withCaptcha({})});
    if(error)throw error;
    await this.afterAuth(data.user); return isAdmin;
  }
};

/* ================= statistiques anonymes (page admin.html) ================= */
const STAT_DEVICE=(()=>{try{const ua=navigator.userAgent,w=Math.min(screen.width,screen.height);
  if(/iPad|Tablet/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1))return "tablet";
  if(/Mobi|Android|iPhone|iPod/i.test(ua))return w>=600?"tablet":"mobile";return "desktop"}catch(e){return null}})();
const STAT_REF=(()=>{try{const q=new URLSearchParams(location.search),u=q.get("utm_source")||q.get("ref");if(u)return u.toLowerCase().slice(0,100);
  if(!document.referrer)return null;const h=new URL(document.referrer).hostname.replace(/^www\.|^m\./,"");return h===location.hostname?null:h.slice(0,100)}catch(e){return null}})();
let statQ=[],statT=null,statVisit=false,statLastTab="";
function track(kind,o){
  if(!live||!sb||isAdmin)return; o=o||{};
  statQ.push({kind,challenge:o.c?String(o.c).slice(0,60):null,value:Number.isFinite(o.v)?o.v:null,practice:!!o.p,device:STAT_DEVICE,
    ref:kind==="visit"?STAT_REF:null,lang:kind==="visit"?String(navigator.language||"").slice(0,10)||null:null});
  clearTimeout(statT); statT=setTimeout(flushStats,1200);
}
function flushStats(){
  if(!statQ.length||!sb||!live)return; const rows=statQ.splice(0,50);
  sb.from("events").insert(rows).then(({error})=>{if(error)console.warn("stats :",error.message)},()=>{});
}
addEventListener("pagehide",flushStats);
addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flushStats()});
function trackVisit(){if(statVisit)return;statVisit=true;track("visit");if(currentTab&&currentTab!=="defis")track("tab",{c:currentTab})}

/* ================= derived ================= */
const counts=a=>(a.status==="auto"||a.status==="ok")&&!a.hidden;
const valid=a=>CHM[a.c]&&typeof a.v==="number"&&isFinite(a.v);
function list(){return attempts.filter(valid)}
function boardFor(cid){
  const best={}, c=CHM[cid];
  for(const a of list()){ if(a.c!==cid||!counts(a))continue;
    if(!best[a.uid]||isBetter(c,a.v,best[a.uid].v))best[a.uid]=a; }
  return Object.values(best).sort((a,b)=>c.better==="low"?a.v-b.v:b.v-a.v);
}
function recordFlags(){
  const flags=new Set(),cur={};
  for(const a of list().slice().sort((x,y)=>x.t-y.t)){ if(!counts(a))continue; const c=CHM[a.c];
    if(cur[a.c]===undefined||isBetter(c,a.v,cur[a.c])){cur[a.c]=a.v;flags.add(a.id)} }
  return flags;
}

/* ================= rendering ================= */
function ago(t){if(!t)return"";const s=(Date.now()-t)/1000;
  if(s<60)return"à l'instant";if(s<3600)return"il y a "+Math.floor(s/60)+" min";
  if(s<86400)return"il y a "+Math.floor(s/3600)+" h";if(s<86400*7)return"il y a "+Math.floor(s/86400)+" j";
  return new Date(t).toLocaleDateString(LOCALE(),{day:"numeric",month:"short"})}
const icon=c=>ICONS[c.icon]||ICONS.star;
const vidUrl=v=>v.type==="yt"?"https://www.youtube.com/watch?v="+v.id:"https://www.tiktok.com/@guinnessworldrecords/video/"+v.id;
const embedUrl=(v,autoplay)=>v.type==="yt"
  ?`https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?rel=0&playsinline=1&modestbranding=1${autoplay?"&autoplay=1":""}`
  :`https://www.tiktok.com/player/v1/${encodeURIComponent(v.id)}?music_info=0&description=0${autoplay?"&autoplay=1":""}`;
function card(c){
  const b=boardFor(c.id)[0];
  const kindLbl=c.kind==="web"?"Navigateur":c.kind==="cam"?"Caméra":c.kind==="wur"?"Caméra · WUR":c.kind==="vip"?"Pass Néon":"Caméra · communauté";
  return `<article class="ch">
    <div class="top"><div class="ico">${icon(c)}</div><span class="kind ${c.kind!=="web"?"cam":""}">${kindLbl}</span></div>
    <h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p>
    <span class="cardlinks"><a class="fullrank" href="#c-${esc(c.id)}">Classement complet →</a><a class="fullrank cmtlink" href="#c-${esc(c.id)}" data-cmts="1">${cmtLabel(c.id)}</a></span>
    <div class="lines">
      ${c.wr?`<div class="rec-line wr"><span>Monde : ${esc(c.wr.who)}</span><strong>${esc(c.fmt(c.wr.v))}</strong></div>`:c.kind==="web"?`<div class="rec-line wr"><span>Pas de record du monde officiel</span><strong></strong></div>`:c.kind==="wur"?`<div class="rec-line wr"><span>Défi original WorldUltimateRecords</span><strong></strong></div>`:c.kind==="vip"?`<div class="rec-line wr"><span>Défi exclusif des membres</span><strong></strong></div>`:`<div class="rec-line wr"><span>Record créé par un joueur</span><strong></strong></div>`}
      <div class="rec-line">${b?`<span>Site : ${plink(b)}</span><strong>${esc(c.fmt(b.v))}</strong>`:`<span>Site : aucun record validé</span><strong>—</strong>`}</div>
    </div>
    ${c.wr?(c.wr.video?`<button class="wrlink" style="background:none;border:0;padding:0;cursor:pointer" data-watch="${esc(c.id)}">${PLAY}Voir la vidéo du record du monde</button>`:`<a class="wrlink" href="${esc(c.wr.url)}" target="_blank" rel="noopener">Voir la fiche officielle du record</a>`):""}
    ${c.kind==="vip"&&!isMember()?`<a class="btn solid gold" href="#membre">Réservé au Pass Néon</a>`:`<button class="btn solid" data-play="${esc(c.id)}">${c.kind==="web"?"Tenter le record":"Tenter en vidéo"}</button>`}
  </article>`;
}
/* ================= portail de jeux ================= */
const PCATS=[["all","Tous"],["new","Nouveautés"],["course","Course"],["arcade","Arcade"],["io",".io"],["reflexion","Réflexion"],["reflexes","Réflexes"],["camera","Caméra"]];
const PCAT_OF={};
[["course","n-moto n-slide n-drift runner tightrope"],["arcade","n-lines n-flappy n-breakout n-snake n-dodge n-juggle n-blocks tower mole stars"],["io","n-arena"],
 ["reflexion","n-cards n-mines memory mental n-guess n-chain n-clock n-sum10 odd digits higher truefalse pairs maze slide faces estimate shade pitch"],
 ["reflexes","reaction clicks aim chrono alternate typing alphabet stroop n-zone steady steadyclick circle rhythm duration angle seq25"]]
 .forEach(([k,ids])=>ids.split(" ").forEach(id=>PCAT_OF[id]=k));
const pCatOf=c=>c.kind!=="web"?"camera":PCAT_OF[c.id]||"reflexes";
const PHUES=[275,320,190,45,150,12,225,95,345,170];
const pHue=id=>{let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))>>>0;return PHUES[h%PHUES.length]};
let pCat="all",pQuery="",pSig="",pFeatI=0,pFeatT=null;
function getRecent(){return lsGet("wur_recent",[]).filter(id=>CHM[id]).slice(0,12)}
function pushRecent(cid){const r=lsGet("wur_recent",[]).filter(x=>x!==cid);r.unshift(cid);lsSet("wur_recent",r.slice(0,20));pSig=""}
function playsOf(){const m={};for(const a of attempts)m[a.c]=(m[a.c]||0)+1;return m}
function pTile(c,plays,hot){
  const p=plays[c.id]||0,isNew=c.batch&&c.batch===LATEST_BATCH;
  const badge=isNew?`<span class="pbadge new">Nouveau</span>`:hot?`<span class="pbadge hot">Populaire</span>`:"";
  const meta=c.kind!=="web"?(c.kind==="custom"?"Communauté":"Caméra"):p?(p>1?p+" parties":"1 partie"):"Navigateur";
  return `<button class="ptile" type="button" data-play="${esc(c.id)}" style="--h:${pHue(c.id)}" aria-label="${esc(c.name)}">
    <span class="pthumb"><span class="pglow"></span><span class="picon">${icon(c)}</span><span class="pplay">${PLAY}</span>${badge}</span>
    <span class="pname">${esc(c.name)}</span><span class="pmeta">${esc(meta)}</span></button>`;
}
function pRow(title,list,plays,hot,cat){
  if(!list.length)return "";
  return `<section class="prow"><div class="prow-h"><h3>${title}</h3>${cat?`<button type="button" class="plink2" data-pcat="${cat}">Tout voir →</button>`:""}</div>
    <div class="ptrack">${list.map(c=>pTile(c,plays,hot.has(c.id))).join("")}</div></section>`;
}
function renderFeat(){
  const box=$("pFeat"); if(!box)return;
  const feats=CH.filter(c=>c.batch&&c.batch===LATEST_BATCH); if(!feats.length){box.hidden=true;return}
  pFeatI=(pFeatI+feats.length)%feats.length; const c=feats[pFeatI], b=boardFor(c.id)[0];
  box.style.setProperty("--h",pHue(c.id));
  box.innerHTML=`<div class="pfeat-art" aria-hidden="true"><span class="pring"></span><span class="picon">${icon(c)}</span></div>
    <div class="pfeat-txt"><span class="pbadge new">À la une</span><h2>${esc(c.name)}</h2><p>${esc(c.desc)}</p>
      <div class="row" style="justify-content:flex-start"><button class="btn solid big" type="button" data-play="${esc(c.id)}">${PLAY} Jouer</button>
      ${b?`<span class="msg">Record : <b class="num">${esc(c.fmt(b.v))}</b> par ${plink(b)}</span>`:`<span class="msg">Aucun record : sois le premier !</span>`}</div></div>
    <div class="pdots">${feats.map((f,i)=>`<button type="button" class="${i===pFeatI?"on":""}" data-pfeat="${i}" aria-label="${esc(f.name)}"></button>`).join("")}</div>`;
}
function startFeatTimer(){clearInterval(pFeatT);pFeatT=setInterval(()=>{if(document.hidden||currentTab!=="defis")return;pFeatI++;renderFeat()},6500)}
function renderPortal(force){
  const rows=$("pRows"); if(!rows)return;
  const plays=playsOf(), webAll=CH.filter(c=>c.kind==="web"), recent=getRecent();
  const sig=[pCat,pQuery,recent.join(","),CH.length,Object.entries(plays).map(e=>e.join(":")).join(",")].join("|");
  if(!force&&sig===pSig)return; pSig=sig;
  const top=[...CH].filter(c=>plays[c.id]).sort((a,b)=>plays[b.id]-plays[a.id]), hot=new Set(top.slice(0,5).map(c=>c.id));
  $("pCats").innerHTML=PCATS.map(([k,l])=>`<button type="button" role="tab" aria-selected="${k===pCat}" class="${k===pCat?"on":""}" data-pcat="${k}">${l}</button>`).join("");
  const q=pQuery.trim().toLowerCase();
  if(q||pCat!=="all"){
    let list=pCat==="new"?CH.filter(c=>c.batch).sort((a,b)=>(b.batch||0)-(a.batch||0)):pCat==="all"?[...CH]:CH.filter(c=>pCatOf(c)===pCat);
    if(q)list=list.filter(c=>(c.name+" "+c.desc).toLowerCase().includes(q)||(window.t&&(window.t(c.name)+" "+window.t(c.desc)).toLowerCase().includes(q)));
    rows.innerHTML=list.length?`<div class="pgrid">${list.map(c=>pTile(c,plays,hot.has(c.id))).join("")}</div>`
      :`<div class="empty">Aucun jeu ne correspond à « ${esc(pQuery.trim())} ».</div>`;
    return;
  }
  const byCat=k=>webAll.filter(c=>pCatOf(c)===k);
  rows.innerHTML=pRow("Joués récemment",recent.map(id=>CHM[id]),plays,hot,null)
    +pRow("Nouveautés",CH.filter(c=>c.batch).sort((a,b)=>(b.batch||0)-(a.batch||0)),plays,hot,"new")
    +pRow("Les plus joués",top.slice(0,14),plays,hot,null)
    +pRow("Course",byCat("course"),plays,hot,"course")+pRow("Arcade",byCat("arcade"),plays,hot,"arcade")+pRow(".io",byCat("io"),plays,hot,"io")
    +pRow("Réflexion",byCat("reflexion"),plays,hot,"reflexion")+pRow("Réflexes",byCat("reflexes"),plays,hot,"reflexes")
    +pRow("Caméra",CH.filter(c=>c.kind!=="web"),plays,hot,"camera");
}
document.addEventListener("click",e=>{
  const pc=e.target.closest("[data-pcat]"); if(pc){pCat=pc.dataset.pcat;renderPortal(true);const p=$("portal");if(p&&pc.closest(".prow"))p.scrollIntoView({behavior:"smooth",block:"start"});return}
  const pf=e.target.closest("[data-pfeat]"); if(pf){pFeatI=+pf.dataset.pfeat;renderFeat();startFeatTimer()}
});
{const ps=$("pSearch"); if(ps)ps.addEventListener("input",()=>{pQuery=ps.value;renderPortal(true)})}
startFeatTimer();
function renderVids(){
  $("vids").innerHTML=CH.filter(c=>c.wr&&c.wr.video).map(c=>`<article class="vid">
    <button class="poster" style="width:100%;font:inherit;cursor:pointer;padding:0" data-watch="${esc(c.id)}" aria-label="Regarder ${esc(c.name)} : ${esc(c.wr.who)}">
      <span class="pico">${icon(c)}</span><span class="pval">${esc(c.fmt(c.wr.v))}</span><span class="pplay">${PLAY}</span><span class="psrc">${esc(c.wr.video.label)}</span></button>
    <div class="vmeta"><b>${esc(c.name)}</b><span>${esc(c.wr.who)} · ${esc(c.wr.where)}${c.wr.when?" · "+esc(c.wr.when):""}</span></div>
    <button class="btn sm" data-play="${esc(c.id)}">À toi de jouer</button></article>`).join("");
}
function renderGrids(){
  renderVids();
  $("gridCam").innerHTML=CH.filter(c=>c.kind==="cam").map(card).join("");
  const gw=$("gridWeb"); if(gw)gw.innerHTML=CH.filter(c=>c.kind==="web"&&!(c.batch&&c.batch===LATEST_BATCH)).map(card).join("");
  renderPortal();
  $("gridWur").innerHTML=CH.filter(c=>c.kind==="wur").map(card).join("");
  const gv=$("gridVip"); if(gv)gv.innerHTML=CH.filter(c=>c.kind==="vip").map(card).join("");
  const cu=CH.filter(c=>c.kind==="custom");
  $("gridCustom").innerHTML=cu.length?cu.map(card).join(""):`<div class="empty" style="grid-column:1/-1">Aucun record créé par la communauté pour l'instant. Utilise « Créer un nouveau record » pour lancer le premier.</div>`;
}
let filterC="all";
function wrBox(c){return c.wr?`<div class="wrbox">Record du monde : <b>${esc(c.fmt(c.wr.v))}</b> · ${esc(c.wr.who)} (${esc(c.wr.where)})${c.wr.when?", "+esc(c.wr.when):""} · <a href="${esc(c.wr.url)}" target="_blank" rel="noopener">${esc(c.wr.src)}</a>${c.wr.video?` · <a href="#" data-watch="${esc(c.id)}">voir la vidéo</a>`:""}</div>`:""}
function renderRecords(){
  const q=$("q").value.trim().toLowerCase();
  const chipList=[{id:"all",name:"Tous"},{id:"k:web",name:"Navigateur"},{id:"k:cam",name:"Caméra"},{id:"k:wur",name:"Défis WUR"},{id:"k:custom",name:"Communauté"}];
  $("chips").innerHTML=chipList.map(c=>`<button class="chip" data-chip="${c.id}" aria-pressed="${filterC===c.id}">${esc(c.name)}</button>`).join("")
    +(filterC.startsWith("c:")?`<button class="chip" data-chip="${esc(filterC)}" aria-pressed="true">${esc((CHM[filterC.slice(2)]||{}).name||"")}</button>`:"");
  const matchC=c=>filterC==="all"||(filterC.startsWith("k:")&&c.kind===filterC.slice(2))||(filterC.startsWith("c:")&&c.id===filterC.slice(2));
  const html=CH.filter(matchC).map(c=>{
    let rows=boardFor(c.id); const nameHit=q&&!c.name.toLowerCase().includes(q);
    if(nameHit)rows=rows.filter(r=>r.pseudo.toLowerCase().includes(q));
    if(nameHit&&!rows.length)return"";
    const top=rows[0], rest=rows.slice(1,8);
    return `<article class="board"><header><h3>${esc(c.name)}</h3><span class="unit">${c.better==="low"?"le plus bas gagne":"le plus haut gagne"}</span></header>${wrBox(c)}
      ${top?`<div class="top1"><div class="who"><b>${plink(top)}</b><small>${nameHit?"meilleur score trouvé":"record du site"} · ${esc(ago(top.t))}</small></div><div class="val">${esc(c.fmt(top.v))}</div></div>
      ${rest.length?`<ol class="rest">${rest.map((r,i)=>`<li><span class="rk">${i+2}</span><span class="nm">${plink(r)}</span><span class="num">${esc(c.fmt(r.v))}</span></li>`).join("")}</ol>`:""}`
      :`<div class="empty">Aucun score validé.<br><button class="btn sm" data-play="${esc(c.id)}" style="margin-top:8px">Être le premier</button></div>`}
      ${rows.length?`<a class="fullrank" href="#c-${esc(c.id)}">Classement complet (${boardFor(c.id).length} joueur${boardFor(c.id).length>1?"s":""}) →</a>`:""}
    </article>`}).join("");
  $("boards").innerHTML=html||`<div class="empty">Aucun résultat pour « ${esc(q)} ».</div>`;
  const flags=recordFlags();
  const rows=list().filter(a=>matchC(CHM[a.c])&&(!q||a.pseudo.toLowerCase().includes(q)||CHM[a.c].name.toLowerCase().includes(q))).slice(0,200);
  const st={auto:"",ok:'<span class="badge ok">Vidéo validée</span>',pending:'<span class="badge pend">À vérifier</span>',no:'<span class="badge no">Refusée</span>'};
  $("attemptRows").innerHTML=rows.length?rows.map(a=>`<tr><td>${esc(ago(a.t))}</td><td>${plink(a)}</td><td>${esc(CHM[a.c].name)}</td><td class="r num">${esc(CHM[a.c].fmt(a.v))}</td><td>${flags.has(a.id)?'<span class="badge">Record du site</span> ':""}${statusBadge(a)}${a.vid?` <a href="#" data-pvid="${esc(a.id)}">vidéo</a>`:""}${a.vid&&a.uid!==myId?` · <a href="#" data-report="${esc(a.id)}">signaler</a>`:""}</td></tr>`).join("")
    :`<tr><td colspan="5"><div class="empty" style="border:0">Aucune tentative${q?" pour cette recherche":""}. Les scores apparaissent ici dès qu'un joueur en enregistre un.</div></td></tr>`;
  renderMod();
}
/* ---- shorts ---- */
let feedSig="";
function renderFeed(){
  const flags=recordFlags(), items=[];
  const vids=list().filter(a=>a.vid&&a.status!=="no").sort((x,y)=>(members.has(y.uid)-members.has(x.uid))||(y.t-x.t)).slice(0,20);
  CH.filter(c=>c.kind!=="web").forEach(c=>{
    if(c.wr)items.push({kind:"wr",c}); else items.push({kind:"challenge",c});
    const b=boardFor(c.id)[0]; if(b)items.push({kind:"record",c,a:b});
  });
  CH.filter(c=>c.kind==="web"&&!c.past).forEach(c=>{const b=boardFor(c.id)[0];items.push(b?{kind:"record",c,a:b}:c.wr?{kind:"wr",c}:{kind:"challenge",c})});
  const out=[]; let vi=0;
  items.forEach((it,i)=>{ if(i%2===1&&vi<vids.length)out.push({kind:"video",c:CHM[vids[vi].c],a:vids[vi++]}); out.push(it)});
  while(vi<vids.length)out.push({kind:"video",c:CHM[vids[vi].c],a:vids[vi++]});
  const sig=out.map(it=>it.kind+it.c.id+(it.a?it.a.id+it.a.status:"")).join("|");
  if(sig===feedSig)return; feedSig=sig;
  $("feed").innerHTML=out.map(it=>{
    const c=it.c;
    if(it.kind==="video")return `<article class="short"><video src="${esc(it.a.vid)}" muted loop playsinline preload="metadata"></video><div class="shade"></div>
      <span class="tag ${it.a.status==="ok"?"gold":""}">${it.a.status==="ok"?"Vidéo validée":"En vérification"} · ${esc(ago(it.a.t))}</span>
      <div class="big ${flags.has(it.a.id)?"gold":""}">${esc(c.fmt(it.a.v))}</div><div class="meta"><b>${plink(it.a)}</b> sur <b>${esc(c.name)}</b></div>
      <button class="btn cta" data-play="${esc(c.id)}">À ton tour</button>${side(c.id,it.a.uid!==myId?it.a.id:null,"v-"+it.a.id)}</article>`;
    if(it.kind==="wr")return `<article class="short" data-tone="wr" data-cid="${esc(c.id)}"><canvas></canvas><div class="shade"></div><span class="tag wr">Record du monde</span>
      <div class="big wr">${esc(c.fmt(c.wr.v))}</div><div class="meta"><b>${esc(c.wr.who)}</b> (${esc(c.wr.where)}) détient le record du monde de <b>${esc(c.name)}</b>${c.wr.when?", depuis le "+esc(c.wr.when):""}.</div>
      ${c.wr.video?`<button class="playbig" data-inline="${esc(c.id)}">${PLAY}<span>Regarder le record<small>${esc(c.wr.video.label)}</small></span></button>`:""}
      <div class="row" style="justify-content:flex-start;margin-top:16px"><button class="btn solid" data-play="${esc(c.id)}">Tenter de le battre</button></div>${side(c.id)}</article>`;
    if(it.kind==="record")return `<article class="short" data-tone="gold"><canvas></canvas><div class="shade"></div><span class="tag gold">Record du site</span>
      <div class="big gold">${esc(c.fmt(it.a.v))}</div><div class="meta"><b>${plink(it.a)}</b> détient le record du site sur <b>${esc(c.name)}</b>. Tu peux faire mieux ?</div>
      <button class="btn solid cta" data-play="${esc(c.id)}">Battre ce record</button>${side(c.id)}</article>`;
    return `<article class="short"><canvas></canvas><div class="shade"></div><span class="tag">${c.kind==="custom"?"Défi de la communauté":c.kind==="wur"?"Défi WorldUltimateRecords":c.kind==="vip"?"Exclusif Pass Néon":"Défi"}</span>
      <div class="q">${esc(c.name)}</div><div class="meta">${esc(c.desc)}</div>
      <button class="btn solid cta" data-play="${esc(c.id)}">Relever le défi</button>${side(c.id)}</article>`;
  }).join("");
  setupObserver();
}
function side(cid,aid,ckey){ckey=ckey||cid;return `<div class="side"><button data-cmtopen="${esc(ckey)}" aria-label="Commentaires"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg><small>${cmtCount(ckey)||""}</small></button><small>Avis</small>${aid?`<button data-report="${esc(aid)}" aria-label="Signaler cette vidéo"><svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg></button><small>Signaler</small>`:""}
  <button data-play="${esc(cid)}" aria-label="Jouer"><svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg></button><small>Jouer</small>
  <button data-goto="c-${esc(cid)}" aria-label="Voir le classement complet"><svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/></svg></button><small>Top</small>
  <button data-share="1" aria-label="Partager le site"><svg viewBox="0 0 24 24"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg></button><small>Partager</small></div>`}
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
let visible=new Set(), io=null;
function setupObserver(){
  if(io)io.disconnect(); visible.clear();
  io=new IntersectionObserver(es=>es.forEach(e=>{const s=e.target,v=s.querySelector("video"),cv=s.querySelector("canvas");
    if(e.isIntersecting&&e.intersectionRatio>.6){if(cv)visible.add(cv);if(v&&currentTab==="shorts")v.play().catch(()=>{})}
    else{if(cv)visible.delete(cv);if(v)v.pause();const fr=s.querySelector("iframe");if(fr)fr.remove()}}),{threshold:[0,.6]});
  document.querySelectorAll(".short").forEach(s=>{io.observe(s);const cv=s.querySelector("canvas");if(cv)drawBg(cv,0)});
}
function drawBg(cv,t){
  const r=cv.getBoundingClientRect(); if(!r.width)return;
  const dpr=Math.min(devicePixelRatio||1,2),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);
  if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  const g=cv.getContext("2d"),tone=cv.parentElement.dataset.tone;
  const col=tone==="gold"?"255,201,74":tone==="wr"?"95,208,255":"176,76,255";
  g.fillStyle="#05020a";g.fillRect(0,0,W,H);
  const grd=g.createRadialGradient(W/2,H*.3,0,W/2,H*.3,H*.6);grd.addColorStop(0,`rgba(${col},.3)`);grd.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=grd;g.fillRect(0,0,W,H);
  const hy=H*.6;g.lineWidth=dpr;g.strokeStyle=`rgba(${col},.55)`;g.shadowColor=`rgba(${col},1)`;g.shadowBlur=8*dpr;
  for(let i=-10;i<=10;i++){g.beginPath();g.moveTo(W/2+i*W*.02,hy);g.lineTo(W/2+i*W*.32,H);g.stroke()}
  const off=(t/1600)%1;
  for(let k=0;k<9;k++){const p=Math.pow((k+off)/9,2.2),y=hy+(H-hy)*p;g.globalAlpha=Math.min(1,p*3);g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
  g.globalAlpha=1;g.strokeStyle=`rgba(${col},.9)`;g.lineWidth=2*dpr;g.shadowBlur=16*dpr;g.beginPath();g.moveTo(0,hy);g.lineTo(W,hy);g.stroke();g.shadowBlur=0;
}
(function loop(t){if(!reduce&&currentTab==="shorts")visible.forEach(cv=>drawBg(cv,t));requestAnimationFrame(loop)})(0);
function renderAll(){renderDaily();if(currentTab==="garage")renderGarage();if(currentTab==="membre")renderPass();if(currentTab==="ligue"&&leagueData&&!leagueData.loading)renderLeague();if(currentTab==="classement")renderRanking();renderWeekly();renderChannel();renderGrids();renderRecords();renderFeed();renderAura();renderNotifs();if(currentTab==="profil")renderProfile()}

/* ================= player links ================= */
const plink=a=>a&&a.uid?`<a class="plink" href="#p-${esc(a.uid)}"${pseudoStyle(a.uid)}>${esc(a.pseudo)}</a>${memberBadge(a.uid)}`:esc(a&&a.pseudo||"");

/* ================= moderation (admin) ================= */
const REASONS={choquant:"Contenu choquant",triche:"Triche",mineur:"Mineur sans accord",autre:"Autre"};
function reportsFor(id){return reports.filter(r=>r.attempt_id===id)}
function renderMod(){
  const panel=$("modPanel"); if(!isAdmin){panel.hidden=true;return}
  panel.hidden=false;
  const pend=list().filter(a=>a.status==="pending"&&!a.hidden).sort((x,y)=>(members.has(y.uid)-members.has(x.uid))||(x.t-y.t));
  const flagged=list().filter(a=>a.hidden||reportsFor(a.id).length);
  const sig=pend.map(a=>a.id).join(",")+"|"+flagged.map(a=>a.id+a.hidden+reportsFor(a.id).length).join(",");
  if(panel.dataset.sig===sig)return; panel.dataset.sig=sig;
  const item=(a,extra)=>`<div class="mod-item">
    ${a.vid?`<video src="${esc(a.vid)}" controls playsinline preload="metadata"></video>`:`<div class="empty">Pas de vidéo</div>`}
    <div>${CHM[a.c].kind==="web"?'<span class="badge pend">Score suspect à vérifier</span> ':""}${plink(a)} · ${esc(CHM[a.c].name)}<br><span class="num" style="color:var(--gold)">${esc(CHM[a.c].fmt(a.v))}</span>${a.code?` · code <span class="num">${esc(a.code)}</span>`:""}</div>
    ${extra}</div>`;
  $("modPending").innerHTML=pend.length?pend.map(a=>item(a,`<div class="row" style="justify-content:flex-start">
      <button class="btn sm good" data-verdict="ok" data-id="${esc(a.id)}">Valider</button><button class="btn sm bad" data-verdict="no" data-id="${esc(a.id)}">Refuser</button>${a.vid?`<button class="btn sm gold" data-short="${esc(a.id)}">Créer le Short</button>`:""}</div>`)).join("")
    :`<div class="empty">Aucune vidéo en attente.</div>`;
  $("modFlagged").innerHTML=flagged.length?flagged.map(a=>{const rs=reportsFor(a.id),cnt={};rs.forEach(r=>cnt[r.reason]=(cnt[r.reason]||0)+1);
    return item(a,`<p class="msg">${a.hidden?'<span class="badge no">Masquée</span> ':""}${rs.length} signalement(s) : ${Object.entries(cnt).map(([k,n])=>esc(REASONS[k]||k)+" ×"+n).join(", ")||"aucun"}</p>
      <div class="row" style="justify-content:flex-start">
        ${a.hidden?`<button class="btn sm good" data-unhide="${esc(a.id)}">Rétablir</button>`:`<button class="btn sm" data-hide="${esc(a.id)}">Masquer</button>`}
        <button class="btn sm bad" data-del="${esc(a.id)}">Supprimer</button></div>`)}).join("")
    :`<div class="empty">Aucun signalement.</div>`;
}

/* ================= battles d'aura ================= */
let auraPosts=[], auraVotes=[], auraReports=[], auraSort="top", auraIdeas=[], auraIdeaVotes=[], ideaFilter="all";
const AURA_PTS=100, AURA_DAYS=7;
function rowToAura(r){
  return {id:r.id,uid:r.user_id,pseudo:String(r.pseudo||"Anonyme").slice(0,24),kind:r.kind,parent:r.parent_id||null,title:String(r.title||""),
    vid:r.video_path&&sb?sb.storage.from("videos").getPublicUrl(r.video_path).data.publicUrl:(r.localUrl||null),path:r.video_path||null,
    source:r.source||"camera",side:r.side==="loss"?"loss":"gain",status:r.status||"pending",hidden:!!r.hidden,t:Date.parse(r.created_at)||r.t||0,dec:Date.parse(r.decided_at||"")||r.dec||0,emo:r.emo||""};
}
const AURA_GAIN=[[1000,"Rester calme quand tout le monde panique"],[1000,"Dire « je m'en occupe » et régler le problème en 10 secondes"],[900,"Mettre la balle de papier dans la poubelle sans regarder"],[900,"Retourner une bouteille d'eau du premier coup devant tout le monde"],[800,"Rattraper un objet qui tombe sans le regarder"],[800,"Rattraper sa tartine avant qu'elle touche le sol"],[800,"Retenir le prénom de quelqu'un vu une seule fois"],[800,"Ranger sa chambre avant qu'on te le demande"],[800,"Rattraper ses clés lancées par quelqu'un sans regarder"],[700,"Gagner un débat avec une seule phrase"],[700,"Arriver pile à l'heure pendant que tout le monde court"],[700,"Réussir un créneau du premier coup devant du monde"],[700,"Trouver la réponse d'une devinette avant tout le monde"],[600,"Marquer du premier coup devant tout le monde"],[600,"Remettre son capuchon de stylo en le lançant"],[600,"Finir le Rubik's Cube pendant qu'on te parle"],[600,"Faire un tour de magie que personne ne comprend"],[500,"Se faire applaudir par des inconnus"],[500,"Avoir la bonne réponse quand le prof dit « personne ? »"],[500,"Faire une passe parfaite sans même regarder"],[500,"Garder son sérieux pendant que tout le monde rigole"],[400,"Garder la porte et qu'on te remercie"],[400,"Ouvrir un bocal que personne n'arrivait à ouvrir"],[400,"Savoir réparer la Wi-Fi de la maison"],[300,"Répondre « je sais » et avoir vraiment raison"],[300,"Avoir de la batterie et un chargeur quand tout le monde est à 1 %"],[300,"Avoir toujours un mouchoir quand quelqu'un en a besoin"]];
const AURA_LOSS=[[1000,"Trébucher devant toute la classe"],[1000,"Mettre une vidéo à fond sans faire exprès dans une salle silencieuse"],[1000,"Envoyer un vocal de 3 minutes sans le vouloir"],[900,"Répondre au prof en l'appelant « maman »"],[900,"Se tromper de salle et s'asseoir quand même 5 minutes"],[800,"Saluer quelqu'un qui saluait la personne derrière toi"],[800,"Passer devant tout le monde avec du dentifrice sur le menton"],[800,"Dire « au revoir » à quelqu'un… et partir dans la même direction"],[700,"Pousser une porte marquée « tirer »"],[700,"Faire le geste de « tchek » et que personne ne réponde"],[700,"Chanter avec ses écouteurs… sans se rendre compte que tout le monde entend"],[700,"Se cogner dans une vitre bien propre"],[600,"Répondre « toi aussi » au serveur qui dit « bon appétit »"],[600,"Taper son code de cantine trois fois de travers avec toute la file derrière"],[600,"Tirer la chaise de quelqu'un… et c'est toi qui tombes"],[600,"Avoir le hoquet pile pendant la minute de silence"],[500,"Se faire surprendre en train de parler tout seul"],[500,"Faire tomber son plateau à la cantine"],[500,"Dire « regarde ça ! » et rater complètement le trick"],[500,"Applaudir à la fin d'un film au cinéma, tout seul"],[400,"Rire très fort à une blague que personne n'a comprise"],[400,"Fermer la porte sur son propre sac"],[400,"Trébucher et faire semblant de courir pour cacher la chute"],[400,"Laisser son micro allumé en visio"],[300,"Envoyer un message à la mauvaise personne"],[300,"Mettre son pull à l'envers toute la journée"],[300,"Chercher ses lunettes… qu'on a sur la tête"]];
const auraOk=p=>p&&(p.status==="ok"||(!live&&p.status!=="no"))&&!p.hidden;
const auraShown=()=>auraPosts.filter(auraOk);
const auraReply=id=>auraShown().find(p=>p.parent===id);
function auraTally(target){const c={};auraVotes.forEach(v=>{if(v.target_id===target)c[v.choice_id]=(c[v.choice_id]||0)+1});return c}
const auraMyVote=target=>{const v=auraVotes.find(x=>x.target_id===target&&x.user_id===myId);return v?v.choice_id:null};
const auraSign=p=>p&&p.kind==="solo"&&p.side==="loss"?-1:1;
const auraPostPts=p=>auraVotes.filter(v=>v.choice_id===p.id).length*AURA_PTS*auraSign(p);
const auraFmt=n=>n?(n<0?"−":"+")+Math.abs(n):"0";
function auraPoints(uid){return auraPosts.filter(p=>p.uid===uid&&auraOk(p)).reduce((a,p)=>a+auraPostPts(p),0)}
function auraDuelEnd(reply){return (reply.dec||reply.t)+AURA_DAYS*864e5}
function auraVid(p,cls){return p.vid?`<video class="${cls||""}" src="${esc(p.vid)}" controls playsinline preload="metadata"></video>`
  :`<div class="auraph ${cls||""}"><span>${esc(p.emo||"✦")}</span><small>Vidéo d'exemple</small></div>`}
function auraHead(p){return `<div class="aurameta"><b class="notr">${esc(p.title)}</b><span>${plink(p)} · <span>${esc(ago(p.t))}</span>${p.uid!==myId?` · <a href="#" class="muted" data-aurareport="${esc(p.id)}">signaler</a>`:""}</span>${String(p.id).startsWith("base")||!p.vid?"":`<a href="#" class="cmtlink" data-cmtopen="a-${esc(p.id)}">${cmtLabel("a-"+p.id)}</a>`}</div>`}
function auraSoloCard(p){
  const n=(auraTally(p.id)[p.id]||0),mine=auraMyVote(p.id)===p.id,own=p.uid===myId,loss=p.side==="loss";
  return `<article class="aurapost ${loss?"loss":"gain"}">${auraVid(p)}<span class="sidetag ${loss?"bad":"good"}">${loss?"Perd de l'aura":"Gagne de l'aura"}</span>${auraHead(p)}
    <div class="aurabar"><span class="aurapts num ${loss?"neg":""}">${auraFmt(n*AURA_PTS*(loss?-1:1))} aura</span>
    ${own?`<span class="msg">Ta vidéo</span>`:`<button class="btn sm ${mine?"solid":""}" data-auravote="${esc(p.id)}" data-choice="${esc(p.id)}" aria-pressed="${mine}">${mine?"✓ Ton vote":loss?"− Aura":"+ Aura"}</button>`}</div></article>`;
}
function auraDuelCard(a){
  const b=auraReply(a.id),c=auraTally(a.id),na=c[a.id]||0,nb=c[b.id]||0,tot=na+nb,end=auraDuelEnd(b),open=Date.now()<end,mine=auraMyVote(a.id);
  const part=a.uid===myId||b.uid===myId,pa=tot?Math.round(na/tot*100):50,pb=tot?100-pa:50;
  const lead=na===nb?null:na>nb?a:b;
  const side=(p,n,pc)=>`<div class="duelside ${!open&&lead===p?"win":""}">${auraVid(p)}${auraHead(p)}
    <div class="duelbar"><i style="width:${pc}%"></i></div><div class="aurabar"><span class="num">${pc} % · ${n} vote${n>1?"s":""}</span>
    ${open&&!part?`<button class="btn sm ${mine===p.id?"solid":""}" data-auravote="${esc(a.id)}" data-choice="${esc(p.id)}" aria-pressed="${mine===p.id}">${mine===p.id?"✓ Ton vote":"Voter"}</button>`:""}</div></div>`;
  const left=Math.max(0,end-Date.now()),dLeft=Math.ceil(left/864e5);
  return `<article class="aurapost duel"><div class="duelrow">${side(a,na,pa)}<div class="vs">VS</div>${side(b,nb,pb)}</div>
    <p class="msg duelinfo">${open?(part?`Tu participes à ce duel : tu ne peux pas voter. Votes ouverts encore ${dLeft} j.`:`Votes ouverts encore ${dLeft} j.`)
      :lead?`Battle terminée · ${esc(lead.pseudo)} gagne avec +${(lead===a?na:nb)*AURA_PTS} aura`:"Battle terminée · égalité parfaite"}</p></article>`;
}
function auraOpenCard(p){
  const own=p.uid===myId,pend=auraPosts.some(r=>r.parent===p.id&&r.status==="pending");
  return `<article class="aurapost">${auraVid(p)}${auraHead(p)}
    <div class="aurabar"><span class="msg">${pend?"Une réponse est en vérification":"En attente d'un adversaire"}</span>
    ${own||pend?"":`<button class="btn sm solid" data-auranew="reply" data-parent="${esc(p.id)}">Relever ce duel</button>`}</div></article>`;
}
function renderAura(){
  const gl=$("auraGain"); if(!gl)return;
  renderAuraIdeas();
  const shown=auraShown(),duels=shown.filter(p=>p.kind==="duel"&&!p.parent);
  const live_=duels.filter(a=>auraReply(a.id)),openD=duels.filter(a=>!auraReply(a.id));
  const score=a=>{const c=auraTally(a.id);return Object.values(c).reduce((x,y)=>x+y,0)};
  const running=live_.filter(a=>Date.now()<auraDuelEnd(auraReply(a.id))).sort((x,y)=>score(y)-score(x)||y.t-x.t);
  const ended=live_.filter(a=>Date.now()>=auraDuelEnd(auraReply(a.id))).sort((x,y)=>score(y)-score(x));
  const solos=shown.filter(p=>p.kind==="solo").sort(auraSort==="top"?(x,y)=>(auraTally(y.id)[y.id]||0)-(auraTally(x.id)[x.id]||0)||y.t-x.t:(x,y)=>y.t-x.t);
  const players={};shown.forEach(p=>{if(!players[p.uid])players[p.uid]={uid:p.uid,pseudo:p.pseudo,pts:auraPoints(p.uid),n:0};players[p.uid].n++});
  const hall=Object.values(players).filter(x=>x.pts!==0).sort((x,y)=>y.pts-x.pts).slice(0,10);
  const topB=[...live_].sort((x,y)=>score(y)-score(x)).slice(0,5).filter(a=>score(a)>0);
  $("auraDuels").innerHTML=running.length?running.map(auraDuelCard).join(""):`<div class="empty">Aucun duel en cours. Lance le premier !</div>`;
  $("auraOpen").innerHTML=openD.length?openD.sort((x,y)=>y.t-x.t).map(auraOpenCard).join(""):`<div class="empty">Aucun duel ouvert pour l'instant.</div>`;
  $("auraSolo").innerHTML=solos.length?solos.map(auraSoloCard).join(""):`<div class="empty">Aucun moment d'aura pour l'instant. Poste le premier !</div>`;
  document.querySelectorAll("[data-aurasort]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.aurasort===auraSort)));
  $("auraEnded").innerHTML=ended.length?ended.slice(0,6).map(auraDuelCard).join(""):`<div class="empty">Les battles terminées apparaîtront ici.</div>`;
  $("auraHall").innerHTML=`<div class="tablewrap"><table><thead><tr><th>#</th><th>Joueur</th><th class="r">Aura</th></tr></thead><tbody>
    ${hall.length?hall.map((x,i)=>`<tr><td class="num">${i+1}</td><td>${plink(x)}</td><td class="r num aurapts ${x.pts<0?"neg":""}">${auraFmt(x.pts)}</td></tr>`).join(""):`<tr><td colspan="3" class="msg">Personne n'a encore reçu de vote.</td></tr>`}</tbody></table></div>
    <h3 style="margin-top:18px">Meilleures battles</h3>${topB.length?`<ol class="topbattles">${topB.map(a=>{const b=auraReply(a.id);return `<li><b class="notr">${esc(a.pseudo)}</b> <span class="vsmini">VS</span> <b class="notr">${esc(b.pseudo)}</b> · <span class="num">${score(a)} vote${score(a)>1?"s":""}</span><br><span class="msg notr">${esc(a.title)}</span></li>`}).join("")}</ol>`:`<p class="msg">Aucune battle votée pour l'instant.</p>`}`;
  renderAuraMod();
}
const ideaVotesOf=id=>auraIdeaVotes.filter(v=>v.idea_id===id).length;
function baseIdeas(){return AURA_GAIN.map(([n,t],i)=>({id:"base-g"+i,user_id:null,pseudo:"WorldUltimateRecords",text:t,points:n,status:"ok",official:true,created_at:"2026-01-01T00:00:00Z"}))
  .concat(AURA_LOSS.map(([n,t],i)=>({id:"base-l"+i,user_id:null,pseudo:"WorldUltimateRecords",text:t,points:-n,status:"ok",official:true,created_at:"2026-01-01T00:00:00Z"})))}
function allIdeas(){return auraIdeas.some(i=>i.official)?auraIdeas:baseIdeas().concat(auraIdeas)}
function renderAuraIdeas(){
  const box=$("auraIdeas"),gl=$("auraGain"); if(!box||!gl)return; bindIdeaForm();
  const all=allIdeas(),canVote=live?auraIdeas.some(i=>i.official):true;
  const sorted=f=>all.filter(i=>i.status==="ok"&&f(i)).sort((a,b)=>ideaVotesOf(b.id)-ideaVotesOf(a.id)||Math.abs(b.points)-Math.abs(a.points)||Date.parse(b.created_at)-Date.parse(a.created_at));
  const pts=i=>`<b class="num ideapts ${i.points>0?"good":"bad"}">${i.points>0?"+":"−"}${Math.abs(i.points)}</b>`;
  const row=i=>{const n=ideaVotesOf(i.id),voted=auraIdeaVotes.some(v=>v.idea_id===i.id&&v.user_id===myId),own=!!i.user_id&&i.user_id===myId;
    return `<li class="idea">${pts(i)}<span class="ideatxt"><span${i.official?"":' class="notr"'}>${esc(i.text)}</span>${i.official?"":`<small>${plink({uid:i.user_id,pseudo:i.pseudo})}</small>`}</span>
      <span class="ideaact">${own||!canVote?`<span class="msg num">👍 ${n}</span>`:`<button class="btn sm ${voted?"solid":""}" data-ideavote="${esc(i.id)}" aria-pressed="${voted}" aria-label="Voter pour cette façon">👍 <span class="num">${n}</span></button>`}
      <button class="btn sm ghost" data-auraidea="${esc(i.text)}" data-side="${i.points>0?"gain":"loss"}" aria-label="Filmer cette idée">🎬</button>${(own||isAdmin)&&!i.official?`<button class="btn sm ghost" data-ideadel="${esc(i.id)}" aria-label="Supprimer">✕</button>`:""}</span></li>`};
  gl.innerHTML=sorted(i=>i.points>0).map(row).join("");$("auraLoss").innerHTML=sorted(i=>i.points<0).map(row).join("");
  const mine=auraIdeas.filter(i=>i.user_id===myId&&i.status!=="ok");
  const pend=isAdmin?auraIdeas.filter(i=>i.status==="pending"):[];
  box.innerHTML=(pend.length?`<div class="mod"><h3>Idées à valider (${pend.length})</h3><ul class="idealist">${pend.map(i=>`<li class="idea">${pts(i)}<span class="ideatxt"><span class="notr">${esc(i.text)}</span><small>${plink({uid:i.user_id,pseudo:i.pseudo})}</small></span>
      <span class="ideaact"><button class="btn sm good" data-ideaverdict="ok" data-id="${esc(i.id)}">Valider</button><button class="btn sm bad" data-ideaverdict="no" data-id="${esc(i.id)}">Refuser</button></span></li>`).join("")}</ul></div>`:"")
    +(mine.length?`<p class="msg">Tes idées en attente : ${mine.map(i=>`<span class="notr">« ${esc(i.text)} »</span> (${i.status==="no"?"refusée":"en vérification"})`).join(" · ")}</p>`:"");
}
function bindIdeaForm(){
  const f=$("ideaForm"); if(!f||f.dataset.bound)return; f.dataset.bound="1";
  f.onsubmit=async e=>{e.preventDefault();const t=$("ideaText").value.trim().replace(/\s+/g," "),sign=f.querySelector("[name=ideaSign]:checked").value,pts=+$("ideaPts").value*(sign==="-"?-1:1),m=$("ideaMsg");
    if(t.length<8){m.textContent="Décris ton idée en 8 caractères minimum.";m.className="msg bad";return}
    if(!takePseudo(m))return;
    const b=f.querySelector("button[type=submit]");b.disabled=true;
    const ok=await DB.ideaAdd(t,pts);b.disabled=false;b.blur();
    if(ok){$("ideaText").value="";m.className="msg good";m.textContent=live?"Merci ! Ton idée apparaîtra dès qu'elle sera validée.":"Idée ajoutée (aperçu : visible sur cet appareil seulement)."}};
}
const AURA_REASONS=REASONS;
function renderAuraMod(){
  const panel=$("auraMod"); if(!panel)return; if(!isAdmin){panel.hidden=true;return} panel.hidden=false;
  const pend=auraPosts.filter(p=>p.status==="pending"&&!p.hidden).sort((x,y)=>x.t-y.t);
  const repFor=id=>auraReports.filter(r=>r.post_id===id);
  const flagged=auraPosts.filter(p=>p.hidden||repFor(p.id).length);
  const sig=pend.map(p=>p.id).join()+"|"+flagged.map(p=>p.id+p.hidden+repFor(p.id).length).join();
  if(panel.dataset.sig===sig)return; panel.dataset.sig=sig;
  const kindTxt=p=>p.kind==="solo"?"Moment d'aura":p.parent?"Réponse à un duel":"Nouveau duel";
  const item=(p,extra)=>`<div class="mod-item">${p.vid?`<video src="${esc(p.vid)}" controls playsinline preload="metadata"></video>`:`<div class="empty">Pas de vidéo</div>`}
    <div><span class="badge">${kindTxt(p)}</span> ${plink(p)}<br><b class="notr">${esc(p.title)}</b> · ${p.source==="import"?"vidéo importée":"filmée sur le site"}</div>${extra}</div>`;
  panel.innerHTML=`<h2>Vidéos d'aura à vérifier</h2><p class="msg">Section réservée à l'administrateur. Refuse toute vidéo dangereuse, humiliante, ou qui filme quelqu'un sans son accord. Une vidéo refusée est supprimée.</p>
    <div class="mod-list">${pend.length?pend.map(p=>item(p,`<div class="row" style="justify-content:flex-start"><button class="btn sm good" data-auraverdict="ok" data-id="${esc(p.id)}">Valider</button><button class="btn sm bad" data-auraverdict="no" data-id="${esc(p.id)}">Refuser</button></div>`)).join(""):`<div class="empty">Aucune vidéo d'aura en attente.</div>`}</div>
    <h2 style="margin-top:24px">Signalements d'aura</h2>
    <div class="mod-list">${flagged.length?flagged.map(p=>{const rs=repFor(p.id),cnt={};rs.forEach(r=>cnt[r.reason]=(cnt[r.reason]||0)+1);
      return item(p,`<p class="msg">${p.hidden?'<span class="badge no">Masquée</span> ':""}${rs.length} signalement(s) : ${Object.entries(cnt).map(([k,n])=>esc(AURA_REASONS[k]||k)+" ×"+n).join(", ")||"aucun"}</p>
      <div class="row" style="justify-content:flex-start">${p.hidden?`<button class="btn sm good" data-auraunhide="${esc(p.id)}">Rétablir</button>`:`<button class="btn sm" data-aurahide="${esc(p.id)}">Masquer</button>`}<button class="btn sm bad" data-auradel="${esc(p.id)}">Supprimer</button></div>`)}).join(""):`<div class="empty">Aucun signalement.</div>`}</div>`;
}
function auraProfileHtml(uid,own){
  const mine=auraPosts.filter(p=>p.uid===uid&&(own||auraOk(p)));
  let h=`<h2 style="margin-top:28px">${own?"Mes battles d'aura":"Battles d'aura"} <span class="aurapts num">${auraFmt(auraPoints(uid))} aura</span></h2>`;
  if(!mine.length)return h+`<div class="empty">${own?`Aucune vidéo d'aura. <a href="#aura">Poster un moment d'aura</a>`:"Aucune vidéo d'aura."}</div>`;
  const st=p=>p.status==="ok"?'<span class="badge good">Validée</span>':p.status==="no"?'<span class="badge no">Refusée</span>':'<span class="badge">En vérification</span>';
  return h+`<div class="tablewrap"><table><thead><tr><th>Quand</th><th>Vidéo</th><th>Type</th><th class="r">Aura</th>${own?"<th>Statut</th><th></th>":""}</tr></thead><tbody>
    ${mine.map(p=>`<tr><td>${esc(ago(p.t))}</td><td>${p.vid?`<a href="#" class="notr" data-auraplay="${esc(p.id)}">${esc(p.title)}</a>`:`<span class="notr">${esc(p.title)}</span>`}</td><td>${p.kind==="solo"?"Moment d'aura":p.parent?"Réponse à un duel":"Duel"}</td>
      <td class="r num">${auraFmt(auraPostPts(p))}</td>${own?`<td>${st(p)}</td><td><button class="btn sm ghost" data-auradel="${esc(p.id)}">Supprimer</button></td>`:""}</tr>`).join("")}</tbody></table></div>`;
}

/* ---- envoi d'une vidéo d'aura (import ou caméra) ---- */
const AURA_MAX_S=60, AURA_MAX_MB=48;
function auraExt(type){return /mp4/.test(type)?"mp4":/quicktime|mov/.test(type)?"mov":"webm"}
function auraSubmit(kind,parentId,preTitle,preSide){
  const parent=parentId?auraPosts.find(p=>p.id===parentId):null;
  if(parentId&&!parent)return;
  arena.hidden=false; document.body.style.overflow="hidden"; practice=false;
  $("arenaTitle").textContent=kind==="solo"?"Poster un moment d'aura":kind==="reply"?"Relever un duel":"Lancer un duel d'aura";
  clearGame(); stage.classList.add("top");
  let blob=null, source=null, url=null;
  stage.innerHTML=`<div class="auraform">
    ${parent?`<p class="msg">Tu réponds au duel « <b class="notr">${esc(parent.title)}</b> » de ${plink(parent)}. Montre plus d'aura que lui !</p>`
      :kind==="duel"?`<p class="msg">Poste ta vidéo : le premier joueur qui la relève devient ton adversaire, puis la communauté vote pendant ${AURA_DAYS} jours.</p>`
      :`<p class="msg">Poste une vidéo sur le thème de ton choix, du moment que tu y gagnes ou y perds de l'aura. La communauté vote : chaque vote compte ${AURA_PTS} aura.</p>
    <div class="ideasign" role="radiogroup" aria-label="Dans ta vidéo, tu…"><label><input type="radio" name="auraSide" value="gain" ${preSide==="loss"?"":"checked"}> Je gagne de l'aura</label><label><input type="radio" name="auraSide" value="loss" ${preSide==="loss"?"checked":""}> Je perds de l'aura</label></div>`}
    <label class="msg" for="auraTitle">Titre de ta vidéo</label>
    <input id="auraTitle" class="field" maxlength="80" placeholder="ex. Je rattrape mon téléphone sans regarder">
    <div class="row" style="justify-content:flex-start"><button class="btn" id="auraPick" type="button">Importer une vidéo</button><button class="btn" id="auraCam" type="button">Filmer avec la caméra</button>
      <input type="file" id="auraFile" accept="video/*" hidden></div>
    <p class="msg">${AURA_MAX_S} secondes maximum · ${AURA_MAX_MB} Mo maximum</p>
    <div id="auraPrev"></div>
    ${pseudoField()}
    <div class="consent">
      <label class="check"><input type="checkbox" id="ac1"> J'ai 15 ans ou plus, ou un parent m'a donné son accord pour publier cette vidéo.</label>
      <label class="check"><input type="checkbox" id="ac2"> Toutes les personnes filmées sont d'accord, et la vidéo ne met personne en danger ni ne se moque de quelqu'un.</label>
      <label class="check"><input type="checkbox" id="ac3"> J'accepte que ma vidéo soit visible publiquement sur ce site. Je peux la supprimer à tout moment depuis mon profil.</label>
    </div>
    <button class="btn solid" id="auraSend" disabled>Envoyer</button><p class="msg" id="auraMsg"></p></div>`;
  const m=$("auraMsg"), prev=$("auraPrev");
  if(preTitle){$("auraTitle").value=String(preTitle).slice(0,80)}
  const sync=()=>{$("auraSend").disabled=!(blob&&$("ac1").checked&&$("ac2").checked&&$("ac3").checked)};
  ["ac1","ac2","ac3"].forEach(i=>$(i).onchange=sync);
  const setBlob=(b,src)=>{if(url)URL.revokeObjectURL(url);blob=b;source=src;url=URL.createObjectURL(b);
    prev.innerHTML=`<video src="${url}" controls playsinline class="auraprevv"></video><p class="msg">${(b.size/1048576).toFixed(1)} Mo · ${src==="import"?"vidéo importée":"filmée sur le site"}</p>`;sync()};
  cleanup.push(()=>{if(url)URL.revokeObjectURL(url)});
  $("auraPick").onclick=()=>$("auraFile").click();
  $("auraFile").onchange=async e=>{const f=e.target.files[0];if(!f)return;m.className="msg";m.textContent="";
    if(!/^video\//.test(f.type)){m.textContent="Ce fichier n'est pas une vidéo.";m.className="msg bad";return}
    if(!/^video\/(mp4|webm|quicktime)$/.test(f.type)){m.textContent="Format non accepté : envoie une vidéo MP4, MOV ou WebM.";m.className="msg bad";return}
    if(f.size>AURA_MAX_MB*1048576){m.textContent=`Vidéo trop lourde (plus de ${AURA_MAX_MB} Mo).`;m.className="msg bad";return}
    const d=await new Promise(r=>{const v=document.createElement("video");v.preload="metadata";v.onloadedmetadata=()=>r(v.duration);v.onerror=()=>r(NaN);v.src=URL.createObjectURL(f)});
    if(isFinite(d)&&d>AURA_MAX_S+1){m.textContent=`Vidéo trop longue : ${AURA_MAX_S} secondes maximum.`;m.className="msg bad";return}
    setBlob(f,"import")};
  $("auraCam").onclick=async()=>{
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"){m.textContent="Ton navigateur ne permet pas de filmer depuis une page web. Essaie avec Chrome, Safari ou Firefox à jour.";m.className="msg bad";return}
    let stream;try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:1280},height:{ideal:720}},audio:true})}
    catch(e){m.textContent="Accès à la caméra refusé ou impossible.";m.className="msg bad";return}
    const stop=()=>stream.getTracks().forEach(t=>t.stop());cleanup.push(stop);
    prev.innerHTML=`<video id="auraLive" muted playsinline autoplay class="auraprevv mirror"></video><div class="row"><button class="btn solid" id="auraRec">Lancer l'enregistrement</button></div><p class="msg num notr" id="auraT"></p>`;
    const lv=$("auraLive");lv.srcObject=stream;lv.play().catch(()=>{});
    $("auraRec").onclick=()=>{const mime=pickMime(),rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined),chunks=[],t0=performance.now();
      rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
      rec.onstop=()=>{clearInterval(iv);stop();setBlob(new Blob(chunks,{type:rec.mimeType||mime||"video/webm"}),"camera")};
      rec.start(500);const b=$("auraRec");b.textContent="Arrêter";b.onclick=()=>{if(rec.state!=="inactive")rec.stop()};
      const iv=setInterval(()=>{const s=(performance.now()-t0)/1000;const el=$("auraT");if(el)el.textContent="● REC "+fr(s,1)+" s / "+AURA_MAX_S+" s";if(s>=AURA_MAX_S&&rec.state!=="inactive")rec.stop()},100);
      cleanup.push(()=>{clearInterval(iv);if(rec.state!=="inactive")try{rec.stop()}catch(e){}})};
  };
  $("auraSend").onclick=async()=>{
    const title=$("auraTitle").value.trim();
    if(title.length<3){m.textContent="Donne un titre à ta vidéo (3 caractères minimum).";m.className="msg bad";$("auraTitle").focus();return}
    if(!takePseudo(m))return;
    if(!(await DB.ensureProfile())){m.textContent="Choisis un pseudo disponible pour continuer.";m.className="msg bad";return}
    $("auraSend").disabled=true;m.className="msg";m.textContent="Envoi de la vidéo…";
    const sideEl=stage.querySelector("[name=auraSide]:checked"),side=kind==="solo"&&sideEl?sideEl.value:"gain";
    const ok=await DB.auraAdd({kind:kind==="solo"?"solo":"duel",parent:parentId||null,title,blob,source,side,ext:auraExt(blob.type||"")});
    if(!ok){$("auraSend").disabled=false;m.textContent="";return}
    clearGame();
    stage.innerHTML=`<div class="result"><span class="eyebrow">Vidéo envoyée</span><h2 class="notr">${esc(title)}</h2>
      <p class="msg good">${live?"Elle apparaîtra dans les battles d'aura dès qu'elle sera validée.":"Aperçu : ta vidéo est publiée sur cet appareil seulement."}</p>
      <div class="row"><a class="btn solid" href="#aura" data-close="1">Voir les battles d'aura</a></div></div>`;
  };
}

/* ================= weekly challenges ================= */
function weekInfo(){
  const now=new Date(), d=new Date(now); d.setHours(0,0,0,0); d.setDate(d.getDate()-((d.getDay()+6)%7));
  const end=new Date(d); end.setDate(end.getDate()+7);
  return {start:d.getTime(),end:end.getTime(),n:Math.round((d-new Date(2026,0,5))/(7*864e5))};
}
const LATEST_BATCH=Math.max(0,...BASE.map(c=>c.batch||0));
function weeklyPicks(){return CH.filter(c=>c.batch&&c.batch===LATEST_BATCH)}
function weeklyBoard(cid){
  const st=weekInfo().start, best={}, c=CHM[cid];
  for(const a of list()){if(a.c!==cid||!counts(a)||a.t<st)continue;if(!best[a.uid]||isBetter(c,a.v,best[a.uid].v))best[a.uid]=a}
  return Object.values(best).sort((a,b)=>c.better==="low"?a.v-b.v:b.v-a.v);
}
function renderCta(){const el=$("passCta");if(el)el.hidden=isMember()}
function renderWeekly(){renderCta();renderFeat();
  const wi=weekInfo(), left=wi.end-Date.now(), dd=Math.floor(left/864e5), hh=Math.floor(left%864e5/36e5);
  $("weekLeft").textContent=`Classement de la semaine · se termine dans ${dd} j ${hh} h`;
  $("weekly").innerHTML=weeklyPicks().map(c=>{const b=weeklyBoard(c.id);
    return `<article class="ch week">
      <div class="top"><div class="ico">${icon(c)}</div><span class="kind new">Nouveau</span></div>
      <h3>${esc(c.name)}</h3>
      <ol class="rest">${b.slice(0,3).map((r,i)=>`<li><span class="rk m${i}">${i+1}</span><span class="nm">${plink(r)}</span><span class="num">${esc(c.fmt(r.v))}</span></li>`).join("")||`<li><span class="rk"></span><span class="nm" style="color:var(--muted)">Personne cette semaine</span><span></span></li>`}</ol>
      <a class="fullrank" href="#c-${esc(c.id)}">Classement complet du défi →</a>
      <button class="btn solid" data-play="${esc(c.id)}">Participer</button></article>`}).join("");
}

/* ================= YouTube channel ================= */
function renderChannel(){
  const url=CFG.youtubeChannelUrl||"", ids=(CFG.youtubeShorts||[]).filter(x=>/^[A-Za-z0-9_-]{6,20}$/.test(x));
  const sub=$("subBtn"); sub.hidden=!url; if(url)sub.href=url+(url.includes("?")?"&":"?")+"sub_confirmation=1";
  $("channelSec").hidden=!ids.length&&!url;
  $("channelLink").hidden=!url; if(url)$("channelLink").href=url+(url.includes("?")?"&":"?")+"sub_confirmation=1";
  $("shortsList").innerHTML=ids.map(id=>`<article class="vid"><button class="poster" style="width:100%;font:inherit;cursor:pointer;padding:0" data-yt="${esc(id)}" aria-label="Regarder ce Short">
    <span class="pico">${ICONS.star}</span><span class="pval">Short</span><span class="pplay">${PLAY}</span><span class="psrc">WorldUltimateRecords</span></button></article>`).join("");
}

/* ================= profile ================= */
const MEDALS=["Or","Argent","Bronze"];
function playerStats(uid){
  const med=[0,0,0], best=[];
  for(const c of CH){const b=boardFor(c.id),i=b.findIndex(r=>r.uid===uid);if(i<0)continue;if(i<3)med[i]++;best.push({c,a:b[i],rank:i+1,of:b.length})}
  return {med,best};
}
function renderProfile(){
  const uid=profileUid||myId, own=uid===myId, box=$("profileBox");
  const mineAll=list().filter(a=>a.uid===uid);
  const auraMine=auraPosts.find(p=>p.uid===uid);
  const name=own?(myProfile&&myProfile.pseudo)||pseudoIn.value.trim()||"Toi":(mineAll[0]&&mineAll[0].pseudo)||(auraMine&&auraMine.pseudo)||"Joueur";
  const st=playerStats(uid);
  let html=`<p class="eyebrow">${own?"Mon profil":"Profil de joueur"}</p><h1${pseudoStyle(uid)}>${esc(name)}</h1>${memberBadge(uid)}
    <div class="medals">${st.med.map((n,i)=>`<div class="medal m${i}"><b class="num">${n}</b><span>${MEDALS[i]}</span></div>`).join("")}
      <div class="medal"><b class="num">${mineAll.filter(counts).length}</b><span>Tentatives validées</span></div></div>`;
  html+=`<h2 class="section-gap" style="margin-top:28px">Meilleurs scores</h2>`+(st.best.length?`<div class="tablewrap"><table><thead><tr><th>Défi</th><th class="r">Score</th><th>Classement</th><th></th></tr></thead><tbody>
    ${st.best.sort((x,y)=>x.rank-y.rank).map(r=>`<tr><td>${esc(r.c.name)}</td><td class="r num">${esc(r.c.fmt(r.a.v))}</td><td>${r.rank===1?'<span class="badge">Record du site</span>':r.rank+"<sup>e</sup> sur "+r.of}</td><td>${own?`<button class="btn sm ghost" data-sharecard="${esc(r.a.id)}">Partager</button>`:""}</td></tr>`).join("")}</tbody></table></div>`
    :`<div class="empty">Pas encore de score validé.</div>`);
  if(!own)html+=auraProfileHtml(uid,false);
  if(own){
    html+=`<div class="passline coinline"><span class="coin-ic" aria-hidden="true"></span><span>Mes pièces :</span> <b class="num">${coins}</b><span class="msg">Bats des records pour en gagner : +10 pour un record du site, +2 pour ton record perso. Un essai en plus coûte ${COIN_PRICE} pièces.</span>${daily?`<a class="btn sm gold" href="#garage">Ouvrir le garage</a>`:""}</div>`;
    html+=`<h2 style="margin-top:28px">Mes tentatives</h2>`+(mineAll.length?`<div class="tablewrap"><table><thead><tr><th>Quand</th><th>Défi</th><th class="r">Score</th><th>Statut</th><th></th></tr></thead><tbody>
      ${mineAll.map(a=>`<tr><td>${esc(ago(a.t))}</td><td>${esc(CHM[a.c].name)}</td><td class="r num">${esc(CHM[a.c].fmt(a.v))}</td><td>${statusBadge(a)}${a.vid?` <a href="#" data-pvid="${esc(a.id)}">vidéo</a>`:""}</td>
        <td class="acts">${a.vid&&a.status==="ok"?`<button class="btn sm gold" data-short="${esc(a.id)}">Créer mon Short</button>`:""}<button class="btn sm ghost" data-del="${esc(a.id)}">Supprimer</button></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">Aucune tentative.</div>`);
    html+=auraProfileHtml(uid,true);
    html+=`<h2 style="margin-top:28px">Mes statistiques ${isMember()?"":'<span class="mbadge">PASS</span>'}</h2>`+(isMember()?statsHtml()
      :`<div class="locked"><p class="msg">Courbe de progression sur chaque défi, meilleur score du mois, écart avec le 1er et comparaison avec le record du monde : réservé au Pass Néon.</p><a class="btn solid gold" href="#membre">Débloquer mes statistiques</a></div>`);
    html+=`<h2 style="margin-top:28px">Couleur de mon pseudo ${isMember()?"":'<span class="mbadge">PASS</span>'}</h2>
      <div class="swatches">${Object.entries(COLORS).map(([k,[n,hex]])=>`<button class="swatch ${colors[myId]===k?"on":""}" data-color="${k}" ${isMember()?"":"disabled"} style="--c:${hex}" aria-pressed="${colors[myId]===k}">${n}</button>`).join("")}
        ${isMember()&&colors[myId]?`<button class="btn sm ghost" data-color="">Couleur normale</button>`:""}</div>
      ${isMember()?"":`<p class="msg">Fais briller ton pseudo partout sur le site avec le <a href="#membre">Pass Néon</a>.</p>`}`;
    html+=`<h2 style="margin-top:28px">Mes ligues privées</h2><p class="msg">Un classement rien qu'entre amis, en classe ou en famille.</p>`+leaguesHtml();
    html+=`<h2 style="margin-top:28px">Mon compte</h2><div class="acct">`;
    if(!live)html+=`<p class="msg">Le compte en ligne sera disponible quand le site sera relié à Supabase.</p>`;
    else{
      const pseudoNow=myProfile&&myProfile.pseudo;
      const pwForm=lbl=>`<form class="pwform" id="pwForm"><input class="field" id="pw1" type="password" minlength="8" maxlength="72" required autocomplete="new-password" placeholder="Mot de passe (8 caractères min.)"><input class="field" id="pw2" type="password" minlength="8" maxlength="72" required autocomplete="new-password" placeholder="Confirme le mot de passe"><button class="btn solid" type="submit">${lbl}</button></form>`;
      if(hasPw)html+=`<p class="msg good">Ton pseudo « ${esc(pseudoNow||"")} » est protégé par un mot de passe. Sur un autre appareil, connecte-toi ci-dessous avec ton pseudo et ton mot de passe : tu retrouves tous tes records, tes vidéos et tes pièces.</p>
        <details class="acctmore"><summary>Changer mon mot de passe</summary>${pwForm("Changer le mot de passe")}</details>`;
      else if(pseudoNow)html+=`<p class="msg">Ajoute un mot de passe à ton pseudo « ${esc(pseudoNow)} » pour garder tes records et les retrouver sur n'importe quel appareil.</p>${pwForm("Protéger mon pseudo")}`;
      else html+=`<p class="msg">Choisis d'abord un pseudo (en haut de la page Défis), puis ajoute-lui un mot de passe pour retrouver tes records partout.</p>`;
      html+=`<h3 style="margin-top:18px">${hasPw?"Se connecter avec un autre pseudo":"Déjà un pseudo avec mot de passe ?"}</h3>
        ${pseudoNow&&isAnon?`<p class="msg bad">Attention : le pseudo « ${esc(pseudoNow)} » de cet appareil n'a pas de mot de passe. Si tu te connectes à un autre pseudo, tu ne pourras plus le récupérer.</p>`:""}
        <form class="pwform" id="pwLogin"><input class="field" id="lgPseudo" maxlength="24" required autocomplete="username" placeholder="Ton pseudo"><input class="field" id="lgPw" type="password" maxlength="72" required autocomplete="current-password" placeholder="Mot de passe"><button class="btn" type="submit">Se connecter</button></form>
        ${isAnon?"":`<div class="row" style="justify-content:flex-start;margin-top:8px"><button class="btn sm ghost" id="logoutBtn">Se déconnecter de cet appareil</button></div>`}`;
      html+=`<details class="acctmore"><summary>Autre option : l'e-mail</summary>`+(myEmail?`<p class="msg good">Compte aussi protégé par l'e-mail ${esc(myEmail)}.</p>`
        :`<p class="msg">Tu peux aussi lier ton compte à ton e-mail, pour recevoir un lien de connexion si tu oublies ton mot de passe.</p>
        <form class="row" id="linkForm" style="justify-content:flex-start"><input class="field" id="linkEmail" type="email" placeholder="ton@email.fr" required autocomplete="email"><button class="btn" type="submit">Lier mon e-mail</button></form>`)+`
        <form class="row" id="loginForm" style="justify-content:flex-start"><input class="field" id="loginEmail" type="email" placeholder="ton@email.fr" required autocomplete="email"><button class="btn" type="submit">Recevoir un lien de connexion</button></form></details>`;
    }
    html+=`<div class="row" style="justify-content:flex-start;margin-top:8px"><button class="btn" id="notifBtn">${"Notification" in window&&Notification.permission==="granted"?"Notifications activées":"Activer les notifications"}</button></div>
      <p class="msg">Le site te prévient quand ta vidéo est validée ou quand ton record est battu, tant qu'il est ouvert dans un onglet.</p>
      <div class="danger"><b>Supprimer toutes mes données</b><p class="msg">Efface ton pseudo, tes scores, tes vidéos et les records que tu as créés. Action définitive.</p>
      <div id="delZone"><button class="btn sm bad" id="delAsk">Supprimer mon compte</button></div></div></div>`;
  }
  box.innerHTML=html;
  if(own){bindAccount();bindStats();bindLeagues()}
}
function bindAccount(){
  const pf=$("pwForm"); if(pf)pf.onsubmit=async e=>{e.preventDefault();const a=$("pw1").value,b=$("pw2").value;
    if(a.length<8){toast("Le mot de passe doit faire 8 caractères minimum.");return}
    if(a!==b){toast("Les deux mots de passe ne sont pas identiques.");return}
    const bt=pf.querySelector("button");bt.disabled=true;
    try{await DB.setPassword(a);toast("Mot de passe enregistré : ton pseudo est protégé.");renderProfile()}catch(err){toast("Impossible : "+(err.message||err));bt.disabled=false}};
  const pl=$("pwLogin"); if(pl)pl.onsubmit=async e=>{e.preventDefault();const bt=pl.querySelector("button");bt.disabled=true;
    try{await DB.pseudoLogin($("lgPseudo").value.trim(),$("lgPw").value);toast("Connecté : tes records sont de retour !");showTab("profil")}catch(err){toast(err.message||String(err));bt.disabled=false}};
  const lo=$("logoutBtn"); if(lo)lo.onclick=()=>{lo.disabled=true;DB.logout()};
  const lf=$("linkForm"); if(lf)lf.onsubmit=async e=>{e.preventDefault();try{await DB.linkEmail($("linkEmail").value.trim());toast("E-mail envoyé : clique sur le lien reçu pour confirmer.")}catch(err){toast("Impossible : "+(err.message||err))}};
  const lg=$("loginForm"); if(lg)lg.onsubmit=async e=>{e.preventDefault();try{await DB.emailLogin($("loginEmail").value.trim());toast("Lien envoyé : ouvre-le sur cet appareil pour te connecter.")}catch(err){toast(/not found|signups not allowed/i.test(err.message)?"Aucun compte protégé avec cet e-mail.":"Impossible : "+(err.message||err))}};
  const nb=$("notifBtn"); if(nb)nb.onclick=async()=>{if(!("Notification" in window)){toast("Ton navigateur ne gère pas les notifications.");return}
    const p=await Notification.requestPermission();toast(p==="granted"?"Notifications activées":"Notifications refusées par le navigateur");renderProfile()};
  const da=$("delAsk"); if(da)da.onclick=()=>{$("delZone").innerHTML=`<p class="msg bad">Sûr ? Tout sera effacé, sans retour possible.</p><div class="row" style="justify-content:flex-start"><button class="btn sm bad" id="delYes">Oui, tout supprimer</button><button class="btn sm ghost" id="delNo">Annuler</button></div>`;
    $("delNo").onclick=renderProfile;$("delYes").onclick=()=>{$("delYes").disabled=true;DB.deleteAccount()}};
}

/* ================= notifications ================= */
function notifItems(){
  const out=[]; if(!myId)return out; out.push(...dailyNotifs());
  const mine=list().filter(a=>a.uid===myId), flags=recordFlags();
  for(const a of mine){if(a.status==="ok")out.push({k:"ok-"+a.id,t:`Ta vidéo « ${CHM[a.c].name} » (${CHM[a.c].fmt(a.v)}) a été validée !`,h:"#profil"});
    if(a.status==="no")out.push({k:"no-"+a.id,t:`Ta vidéo « ${CHM[a.c].name} » a été refusée.`,h:"#profil"})}
  for(const c of CH){const top=boardFor(c.id)[0]; if(!top||top.uid===myId)continue;
    if(mine.some(a=>a.c===c.id&&flags.has(a.id)))out.push({k:"beat-"+top.id,t:`${top.pseudo} a battu ton record sur « ${c.name} » : ${c.fmt(top.v)}`,h:"#c-"+c.id})}
  {const myV=new Set(mine.filter(a=>a.vid).map(a=>"v-"+a.id).concat(auraPosts.filter(p=>p.uid===myId).map(p=>"a-"+p.id)));
    for(const x of comments)if(myV.has(x.challenge)&&x.user_id!==myId)out.push({k:"cm-"+x.id,t:`${x.pseudo} a commenté ta vidéo : « ${String(x.body).slice(0,60)} »`,h:x.challenge.startsWith("a-")?"#aura":"#profil"})}
  for(const p of auraPosts.filter(x=>x.uid===myId)){
    if(p.status==="ok")out.push({k:"aok-"+p.id,t:`Ta vidéo d'aura « ${p.title} » a été validée !`,h:"#aura"});
    if(p.status==="no")out.push({k:"ano-"+p.id,t:`Ta vidéo d'aura « ${p.title} » a été refusée.`,h:"#profil"});
    if(p.kind==="duel"&&!p.parent){const r=auraReply(p.id);if(r)out.push({k:"arep-"+r.id,t:`${r.pseudo} a relevé ton duel « ${p.title} » : les votes sont ouverts !`,h:"#aura"})}}
  if(isAdmin){const ap=auraPosts.filter(x=>x.status==="pending"&&!x.hidden).length;if(ap)out.push({k:"adm-a-"+ap+"-"+auraPosts.filter(x=>x.status==="pending").map(x=>x.id).slice(0,1),t:`${ap} vidéo(s) d'aura à vérifier`,h:"#aura"})}
  if(isAdmin){const p=list().filter(a=>a.status==="pending"&&!a.hidden).length, f=list().filter(a=>a.hidden).length;
    if(p)out.push({k:"adm-p-"+p+"-"+list().filter(a=>a.status==="pending").map(a=>a.id).slice(0,1),t:`${p} vidéo(s) à vérifier`,h:"#records"});
    if(f)out.push({k:"adm-f-"+f,t:`${f} vidéo(s) masquée(s) après signalements`,h:"#records"})}
  return out;
}
let notified=new Set(), notifInit=false;
function dailyNotifs(){return (daily?daily.alerts:[]).map(x=>{const c=CHM[x.c],n=c?c.name:"";
  const t=x.kind==="ghost"&&c?`${x.from||"Un joueur"} a battu ton fantôme sur « ${n} » : ${c.fmt(x.v)}`:x.kind==="champion"&&c?`Tu es le champion du jour sur « ${n} » : +20 pièces !`:x.kind==="invite"?`${x.from||"Un joueur"} a joué grâce à ton invitation : +5 essais bonus !`
    :x.kind==="ligue_up"?`Tu montes en ligue ${TIERS[x.v]?TIERS[x.v][0]:""} !`:x.kind==="ligue_down"?`Tu redescends en ligue ${TIERS[x.v]?TIERS[x.v][0]:""}.`:x.kind==="ultime"?"👑 Tu détiens le Record ultime !":x.kind==="ultime_perdu"?`${x.from||"Un joueur"} t'a pris le Record ultime.`:"";
  return t?{k:"dl-"+x.id,t,h:x.kind.startsWith("ultime")?"#records":"#defis"}:null}).filter(Boolean)}
function renderNotifs(){
  const seen=new Set(lsGet("wur_seen",[])), items=notifItems(), unread=items.filter(i=>!seen.has(i.k));
  const b=$("bellCount"); b.textContent=unread.length; b.hidden=!unread.length;
  $("notifList").innerHTML=items.length?items.slice(0,30).map(i=>`<a class="nitem ${seen.has(i.k)?"":"unread"}" href="${i.h}" ${i.cid?`data-goto="records" data-filter="c:${esc(i.cid)}"`:""}>${esc(i.t)}</a>`).join(""):`<p class="msg" style="padding:10px">Rien de nouveau. Les validations de tes vidéos et les records battus apparaîtront ici.</p>`;
  const tabRec=document.querySelector('nav.tabs a[data-tab="records"]'); const pc=isAdmin?list().filter(a=>a.status==="pending"&&!a.hidden).length:0;
  tabRec.textContent=pc?`Records (${pc})`:"Records";
  const tabAura=document.querySelector('nav.tabs a[data-tab="aura"]'),apc=isAdmin?auraPosts.filter(x=>x.status==="pending"&&!x.hidden).length:0;
  if(tabAura)tabAura.textContent=apc?`Aura (${apc})`:"Aura";
}
function notifyNew(){
  const seen=new Set(lsGet("wur_seen",[])), items=notifItems().filter(i=>!seen.has(i.k));
  if(!notifInit){items.forEach(i=>notified.add(i.k));notifInit=true;return}
  for(const i of items){if(notified.has(i.k))continue;notified.add(i.k);
    if("Notification" in window&&Notification.permission==="granted"){try{new Notification("WorldUltimateRecords",{body:i.t,icon:"img/logo.jpg",tag:i.k})}catch(e){}}
    else toast(i.t)}
}
const bell=$("bell"), panelN=$("notifPanel");
bell.onclick=e=>{e.stopPropagation();panelN.hidden=!panelN.hidden;bell.setAttribute("aria-expanded",String(!panelN.hidden));
  if(!panelN.hidden){const ks=notifItems().map(i=>i.k);lsSet("wur_seen",Array.from(new Set(lsGet("wur_seen",[]).concat(ks))).slice(-500));setTimeout(renderNotifs,1500)}};
document.addEventListener("click",e=>{if(!panelN.hidden&&!e.target.closest("#notifPanel")&&!e.target.closest("#bell"))panelN.hidden=true});

/* ================= report dialog ================= */
function openReport(id){
  const a=attempts.find(x=>x.id===id); if(!a)return;
  $("modalTitle").textContent="Signaler cette vidéo"; const f=$("modalFrame"); f.className="frame form";
  f.innerHTML=`<form id="repForm" class="repform"><p class="msg">${plink(a)} · ${esc(CHM[a.c].name)}</p>
    ${Object.entries(REASONS).map(([k,v],i)=>`<label class="radio"><input type="radio" name="reason" value="${k}" ${i?"":"checked"}> ${esc(v)}</label>`).join("")}
    <p class="msg">Après 3 signalements, la vidéo est masquée en attendant la décision de l'administrateur.</p>
    <button class="btn solid" type="submit">Envoyer le signalement</button></form>`;
  $("modalLink").hidden=true; modal.hidden=false;
  $("repForm").onsubmit=async e=>{e.preventDefault();const r=new FormData(e.target).get("reason");if(await DB.report(id,r)){closeVideo();toast("Merci, ton signalement a été envoyé.")}};
}

function openAuraReport(id){
  const p=auraPosts.find(x=>x.id===id); if(!p)return;
  $("modalTitle").textContent="Signaler cette vidéo"; const f=$("modalFrame"); f.className="frame form";
  f.innerHTML=`<form id="repForm" class="repform"><p class="msg">${plink(p)} · ${esc(p.title)}</p>
    ${Object.entries(REASONS).map(([k,v],i)=>`<label class="radio"><input type="radio" name="reason" value="${k}" ${i?"":"checked"}> ${esc(v)}</label>`).join("")}
    <p class="msg">Après 3 signalements, la vidéo est masquée en attendant la décision de l'administrateur.</p>
    <button class="btn solid" type="submit">Envoyer le signalement</button></form>`;
  $("modalLink").hidden=true; modal.hidden=false;
  $("repForm").onsubmit=async e=>{e.preventDefault();const r=new FormData(e.target).get("reason");if(await DB.auraReport(id,r)){closeVideo();toast("Merci, ton signalement a été envoyé.")}};
}
/* ================= legal page ================= */
function renderLegal(){
  const ed=CFG.editorName||"[à compléter dans config.js : ton nom ou pseudo d'éditeur]";
  const mail=CFG.contactEmail||"[à compléter dans config.js : adresse e-mail de contact]";
  document.querySelectorAll("[data-cfg=editor]").forEach(e=>e.textContent=ed);
  document.querySelectorAll("[data-cfg=mail]").forEach(e=>e.textContent=mail);
  document.querySelectorAll("[data-cfg=siret]").forEach(e=>e.textContent=CFG.siret?" (SIRET "+CFG.siret+")":"");
  document.querySelectorAll("[data-cfg=tva]").forEach(e=>e.textContent=CFG.tvaMention?" ("+CFG.tvaMention+")":"");
  document.querySelectorAll("[data-cfg=mediator]").forEach(e=>e.textContent=CFG.mediator||"[à compléter dans config.js : nom et site du médiateur]");
  document.querySelectorAll("[data-cfg=price]").forEach(e=>e.textContent=CFG.passPrice||"2,99 €");
  document.querySelectorAll("[data-cfg=priceY]").forEach(e=>e.textContent=CFG.passPriceYearly||"24,99 €");
  $("footContact").textContent=CFG.contactEmail?"· Contact : "+CFG.contactEmail:"";
}
function statusBadge(a){
  if(a.hidden)return '<span class="badge no">Masquée</span>';
  return {auto:"",ok:'<span class="badge ok">Vidéo validée</span>',pending:'<span class="badge pend">À vérifier</span>',no:'<span class="badge no">Refusée</span>'}[a.status]||"";
}

/* ================= Pass Néon (abonnement) ================= */
const PRICE=CFG.passPrice||"2,99 €";
let plan="year";
const yearlyOn=()=>!!CFG.stripePaymentLinkYearly;
function payUrl(){
  const u=new URL(plan==="year"&&yearlyOn()?CFG.stripePaymentLinkYearly:CFG.stripePaymentLink); u.searchParams.set("client_reference_id",myId);
  if(myEmail&&!myEmail.endsWith(TECH_MAIL))u.searchParams.set("prefilled_email",myEmail); return u.toString();
}
function payBlocker(){
  if(!live)return "Le paiement s'activera quand le site sera relié à son classement en ligne (étapes 1 à 5 du guide).";
  if(!CFG.stripePaymentLink)return "L'abonnement ouvre bientôt : le lien de paiement n'est pas encore configuré.";
  if(isAnon)return "anon";
  return "";
}
function renderPass(){
  document.querySelectorAll("[data-cfg=price]").forEach(e=>e.textContent=PRICE);
  const box=$("passBox"); let h="";
  const until=mySub&&mySub.current_period_end?new Date(mySub.current_period_end).toLocaleDateString(LOCALE(),{day:"numeric",month:"long",year:"numeric"}):"";
  if(isMember()&&live){
    h=`<p class="msg good"><b>Tu es membre du Pass Néon${until?" jusqu'au "+esc(until)+" (renouvellement automatique)":""}.</b> Merci de soutenir WorldUltimateRecords !</p>
    ${CFG.stripePortalLink?`<a class="btn" href="${esc(CFG.stripePortalLink)}" target="_blank" rel="noopener">Gérer ou résilier mon abonnement</a>`:""}`;
    box.innerHTML=h; return;
  }
  const PY=CFG.passPriceYearly||"24,99 €";
  h=`<h2>S'abonner</h2>
    ${yearlyOn()||!live||!CFG.stripePaymentLink?`<div class="plans" role="radiogroup" aria-label="Formule">
      <label class="plan ${plan==="month"?"on":""}"><input type="radio" name="plan" value="month" ${plan==="month"?"checked":""}><b>Mensuel</b><span>${esc(PRICE)} / mois</span><small>Sans engagement</small></label>
      <label class="plan ${plan==="year"?"on":""}"><input type="radio" name="plan" value="year" ${plan==="year"?"checked":""}><b>Annuel <em>−30 %</em></b><span>${esc(PY)} / an</span><small>Soit environ ${esc(fr(parseFloat(PY.replace(",","."))/12,2))} € par mois</small></label>
    </div>`:""}
    <div class="consent">
      <label class="check"><input type="checkbox" id="pc1"> J'ai lu et j'accepte les <a href="#legal" target="_blank">conditions de l'abonnement</a>.</label>
      <label class="check"><input type="checkbox" id="pc2"> Je veux profiter du Pass tout de suite et je renonce à mon droit de rétractation de 14 jours.</label>
      <label class="check"><input type="checkbox" id="pc3"> J'ai 18 ans ou plus, ou c'est un parent qui paie et qui accepte l'abonnement.</label>
    </div>
    <a class="btn solid gold big off" id="payBtn" href="#" target="_blank" rel="noopener" aria-disabled="true">Payer ${plan==="year"&&(yearlyOn()||!live||!CFG.stripePaymentLink)?esc(PY)+" / an":esc(PRICE)+" / mois"}</a>
    <p class="msg" id="payMsg">Coche les trois cases pour accéder au paiement.</p>
    <p class="msg">Paiement sécurisé par Stripe (carte bancaire, Apple Pay, Google Pay). Ton Pass s'active quelques secondes après le paiement : reviens ensuite sur cet onglet. Résiliable à tout moment.</p>
    ${CFG.stripePortalLink?`<p class="msg">Déjà abonné ? <a href="${esc(CFG.stripePortalLink)}" target="_blank" rel="noopener">Gérer mon abonnement</a></p>`:""}`;
  box.innerHTML=h;
  const pay=$("payBtn"), msg=$("payMsg");
  const sync=()=>{
    const checked=$("pc1").checked&&$("pc2").checked&&$("pc3").checked, bl=payBlocker(), ok=checked&&!bl;
    pay.setAttribute("aria-disabled",String(!ok)); pay.classList.toggle("off",!ok); pay.href=ok?payUrl():"#";
    msg.className="msg"+(checked&&bl?" bad":"");
    msg.innerHTML=!checked?"Coche les trois cases pour accéder au paiement."
      :bl==="anon"?`Dernière étape : <a href="#profil">protège ton pseudo avec un mot de passe</a> pour garder ton Pass sur tous tes appareils.`
      :bl?esc(bl):"Tout est prêt : clique pour payer sur la page sécurisée de Stripe.";
  };
  ["pc1","pc2","pc3"].forEach(i=>$(i).onchange=sync); sync();
  document.querySelectorAll('input[name=plan]').forEach(r=>r.onchange=()=>{const k=[$("pc1").checked,$("pc2").checked,$("pc3").checked];plan=r.value;renderPass();["pc1","pc2","pc3"].forEach((i,j)=>$(i).checked=k[j]);$("pc1").dispatchEvent(new Event("change"))});
  pay.onclick=e=>{
    if(pay.getAttribute("aria-disabled")==="true"){e.preventDefault();sync();msg.classList.add("bad");return}
    let n=0;const iv=setInterval(()=>{DB.refresh();if(++n>24||isMember())clearInterval(iv)},5000);
  };
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&live)DB.refresh()});

/* ================= full ranking ================= */
let rankCid=null;
function renderRanking(){
  const c=CHM[rankCid], box=$("rankBox");
  if(!c){box.innerHTML=`<div class="empty">Ce défi n'existe pas ou a été supprimé. <a href="#records">Voir tous les classements</a></div>`;renderComments(null);return}
  const q=($("rankQ")&&$("rankQ").value||"").trim().toLowerCase();
  const all=boardFor(c.id), top=all[0];
  const rows=all.map((a,i)=>({a,rank:i+1})).filter(r=>!q||r.a.pseudo.toLowerCase().includes(q));
  const me=all.findIndex(a=>a.uid===myId);
  const gap=a=>{if(!top||a===top)return"—";const d=Math.abs(a.v-top.v);return (c.better==="low"?"+":"−")+(c.gap?c.gap(d):c.mode==="count"||c.id==="clicks"||c.id==="memory"||c.id==="mental"||c.id==="stroop"?Math.round(d):c.id==="reaction"||c.id==="chrono"?Math.round(d)+" ms":fr(d,2)+(c.mode==="hold"?" s":" s"))};
  const keep=$("rankQ")?$("rankQ").value:"";
  box.innerHTML=`<p class="eyebrow"><a href="#records">Classements</a> › ${esc(c.name)}</p>
    <h1>${esc(c.name)}</h1>
    <p class="lede">${all.length} joueur${all.length>1?"s":""} classé${all.length>1?"s":""} · ${c.better==="low"?"le plus bas gagne":"le plus haut gagne"} · meilleur score validé de chaque joueur${me>=0?` · <b>tu es ${me+1}<sup>${me?"e":"er"}</sup></b>`:""}</p>
    ${wrBox(c)}
    <div class="row" style="justify-content:flex-start;margin:16px 0">
      ${c.kind==="vip"&&!isMember()?`<a class="btn solid gold" href="#membre">Réservé au Pass Néon</a>`:`<button class="btn solid" data-play="${esc(c.id)}">Tenter ce record</button>`}
      <input id="rankQ" class="field" type="search" placeholder="Chercher un joueur…" aria-label="Chercher un joueur dans ce classement" value="${esc(keep)}" style="flex:1;min-width:180px;max-width:320px">
    </div>
    ${all.length?`<div class="tablewrap"><table class="ranking"><thead><tr><th>Rang</th><th>Joueur</th><th class="r">Score</th><th class="r">Écart avec le 1<sup>er</sup></th><th>Date</th><th>Preuve</th></tr></thead><tbody>
      ${rows.map(({a,rank})=>`<tr class="${a.uid===myId?"me":""}"><td><span class="rk m${rank-1} num">${rank}</span></td><td>${plink(a)}${a.uid===myId?' <span class="badge ok">toi</span>':""}</td>
        <td class="r num">${esc(c.fmt(a.v))}</td><td class="r num">${esc(gap(a))}</td><td>${esc(new Date(a.t).toLocaleDateString(LOCALE(),{day:"numeric",month:"short",year:"numeric"}))}</td>
        <td>${a.vid?`<a href="#" data-pvid="${esc(a.id)}">vidéo</a>`:c.kind==="web"?'<span class="msg">navigateur</span>':""}${a.vid&&(isAdmin||a.uid===myId)?` · <a href="#" data-short="${esc(a.id)}">Short</a>`:""}${a.uid===myId?` · <a href="#" data-sharecard="${esc(a.id)}">partager</a>`:""}</td></tr>`).join("")||`<tr><td colspan="6"><div class="empty" style="border:0">Aucun joueur ne correspond à « ${esc(q)} ».</div></td></tr>`}
      </tbody></table></div>`:`<div class="empty">Personne n'est encore classé sur ce défi. Le premier score validé prend la 1<sup>re</sup> place.</div>`}`;
  const rq=$("rankQ"); rq.oninput=()=>{const pos=rq.selectionStart;renderRanking();const n=$("rankQ");n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}};
  renderComments(c);
}

/* ================= commentaires (défis, vidéos de records, vidéos d'aura) ================= */
// clé : id du défi, « v-<id tentative> » pour une vidéo de record, « a-<id vidéo d'aura> » pour une vidéo d'aura
function cmtCount(key){let k=0;for(const x of comments)if(x.challenge===key)k++;return k}
function cmtLabel(key){const k=cmtCount(key);return k?(k>1?k+" commentaires":"1 commentaire"):"Commenter"}
function cmtBlock(key,big){
  return `<div class="cmtwrap" data-cmtkey="${esc(key)}"><${big?'h2 id="cmts" style="margin-top:32px"':'h3'}>Commentaires</${big?"h2":"h3"}>
    <form class="cmtform" data-cmtform="${esc(key)}"><textarea class="field" maxlength="400" rows="3" required placeholder="Écris un commentaire…"></textarea>
      <div class="row cmtrow"><span class="msg">Sois sympa : les commentaires méchants ou insultants sont supprimés.</span><button class="btn solid" type="submit">Publier</button></div></form>
    <div class="cmtlist" data-cmtlist="${esc(key)}">${cmtListHtml(key)}</div></div>`;
}
function cmtListHtml(key){
  const list=comments.filter(x=>x.challenge===key);
  return list.length?`<ul class="cmts">${list.slice(0,200).map(x=>`<li><div class="cmt-h">${plink({uid:x.user_id,pseudo:x.pseudo})}<span class="msg">${esc(ago(Date.parse(x.created_at)))}</span>${x.user_id===myId||isAdmin?`<button class="btn sm ghost" type="button" data-cmtdel="${esc(x.id)}">Supprimer</button>`:""}</div><p class="notr">${esc(x.body)}</p></li>`).join("")}</ul>`
    :`<div class="empty">${/^[av]-/.test(key)?"Sois le premier à commenter cette vidéo.":"Sois le premier à commenter ce défi."}</div>`;
}
// met à jour toutes les listes affichées (sans toucher aux textes en cours d'écriture)
function refreshCmtLists(){document.querySelectorAll("[data-cmtlist]").forEach(el=>{el.innerHTML=cmtListHtml(el.dataset.cmtlist)});
  document.querySelectorAll("[data-cmtopen]").forEach(el=>{const s=el.querySelector("small");if(s)s.textContent=cmtCount(el.dataset.cmtopen)||"";else el.textContent=cmtLabel(el.dataset.cmtopen)})}
function renderComments(c){
  const box=$("cmtBox"); if(!box)return;
  if(!c){box.innerHTML="";cmtFor=null;return}
  if(cmtFor!==c.id||!box.querySelector("[data-cmtlist]")){cmtFor=c.id;box.innerHTML=cmtBlock(c.id,true)}
  else refreshCmtLists();
  if(cmtScroll){cmtScroll=false;setTimeout(()=>{const h=$("cmts");if(h)h.scrollIntoView({behavior:"smooth",block:"start"})},60)}
}
// fenêtre : une vidéo (facultative) et ses commentaires
function openComments(key,title){
  $("modalTitle").textContent=title||"Commentaires";
  const f=$("modalFrame"); f.innerHTML=""; f.hidden=true; $("modalLink").hidden=true;
  const mc=$("modalCmts"); mc.innerHTML=cmtBlock(key,false); mc.hidden=false; $("modal").querySelector(".modal-box").classList.add("withcmts");
  $("modal").hidden=false; document.querySelectorAll(".short video").forEach(v=>v.pause());
}
function addVideoComments(key){const mc=$("modalCmts");mc.innerHTML=cmtBlock(key,false);mc.hidden=false;$("modal").querySelector(".modal-box").classList.add("withcmts")}
document.addEventListener("submit",async e=>{
  const fm=e.target.closest&&e.target.closest("form[data-cmtform]"); if(!fm)return; e.preventDefault();
  const ta=fm.querySelector("textarea"),b=fm.querySelector("button[type=submit]"),body=ta.value.trim(); if(!body)return;
  b.disabled=true; const ok=await DB.addComment(fm.dataset.cmtform,body); b.disabled=false;
  if(ok){ta.value="";toast("Commentaire publié.");refreshCmtLists()}
});

/* ================= partage : carte de score + Short automatique ================= */
const siteUrl=()=>location.origin+location.pathname;
const siteHost=()=>(location.host+location.pathname).replace(/\/$/,"").replace(/^www\./,"")||"WorldUltimateRecords";
let logoImg=null;
function loadLogo(){if(logoImg)return Promise.resolve(logoImg);return new Promise(r=>{const i=new Image();i.onload=()=>{logoImg=i;r(i)};i.onerror=()=>r(null);i.src=document.querySelector(".brand img").src})}
function glowText(g,txt,x,y,font,color,glow,blur){txt=T(txt);g.save();g.font=font;g.fillStyle=color;g.shadowColor=glow;g.shadowBlur=blur;g.fillText(txt,x,y);g.shadowBlur=blur/2;g.fillText(txt,x,y);g.restore()}
function fitFont(g,txt,maxW,size,tpl){txt=T(txt);let s=size;g.font=tpl(s);while(g.measureText(txt).width>maxW&&s>14){s-=2;g.font=tpl(s)}return tpl(s)}
function neonBg(g,W,H,col){
  g.fillStyle="#05020a";g.fillRect(0,0,W,H);
  const r=g.createRadialGradient(W/2,H*.35,0,W/2,H*.35,H*.7);r.addColorStop(0,`rgba(${col},.35)`);r.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=r;g.fillRect(0,0,W,H);
  const hy=H*.72;g.save();g.strokeStyle=`rgba(${col},.5)`;g.lineWidth=2;g.shadowColor=`rgba(${col},1)`;g.shadowBlur=10;
  for(let i=-12;i<=12;i++){g.beginPath();g.moveTo(W/2+i*W*.02,hy);g.lineTo(W/2+i*W*.3,H);g.stroke()}
  for(let k=0;k<9;k++){const p=Math.pow((k+.5)/9,2.2),y=hy+(H-hy)*p;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
  g.strokeStyle=`rgba(${col},.95)`;g.lineWidth=3;g.shadowBlur=22;g.beginPath();g.moveTo(0,hy);g.lineTo(W,hy);g.stroke();g.restore();
}
function rankInfo(a){const c=CHM[a.c],b=boardFor(c.id),i=b.findIndex(r=>r.id===a.id||(r.uid===a.uid&&r.v===a.v));
  return {rank:i>=0?i+1:null,of:b.length,isRec:i===0}}

/* ---- 1. carte de score (image 1080×1350) ---- */
async function makeScoreCard(a){
  try{await document.fonts.ready}catch(e){}
  const c=CHM[a.c], W=1080, H=1350, cv=document.createElement("canvas"); cv.width=W; cv.height=H; const g=cv.getContext("2d");
  const ri=rankInfo(a), pend=a.status==="pending", gold=ri.isRec&&!pend, col=gold?"255,201,74":"176,76,255";
  neonBg(g,W,H,col); g.textAlign="center"; g.textBaseline="middle";
  const lg=await loadLogo(); if(lg){g.save();g.beginPath();g.arc(W/2,150,78,0,Math.PI*2);g.clip();g.drawImage(lg,W/2-78,72,156,156);g.restore();
    g.save();g.strokeStyle=`rgba(${col},1)`;g.lineWidth=4;g.shadowColor=`rgba(${col},1)`;g.shadowBlur=20;g.beginPath();g.arc(W/2,150,80,0,Math.PI*2);g.stroke();g.restore()}
  glowText(g,"WorldUltimateRecords",W/2,275,'400 44px "Tilt Neon","Chakra Petch",sans-serif',"#fff","#b04cff",18);
  const tag=pend?"TENTATIVE EN VÉRIFICATION":gold?"NOUVEAU RECORD DU SITE":ri.rank?`${ri.rank}${ri.rank===1?"ER":"E"} SUR ${ri.of} JOUEURS`:"MON SCORE";
  g.font='700 34px "Chakra Petch",sans-serif'; const tw=g.measureText(tag).width+60;
  g.save();g.strokeStyle=`rgba(${col},1)`;g.lineWidth=3;g.shadowColor=`rgba(${col},1)`;g.shadowBlur=14;g.beginPath();g.roundRect(W/2-tw/2,345,tw,64,32);g.stroke();g.restore();
  g.fillStyle=gold?"#ffc94a":"#fff";g.fillText(T(tag),W/2,378);
  glowText(g,c.name,W/2,490,fitFont(g,c.name,W-120,64,s=>`700 ${s}px "Chakra Petch",sans-serif`),"#fff","#b04cff",12);
  const sc=c.fmt(a.v);
  glowText(g,sc,W/2,650,fitFont(g,sc,W-100,150,s=>`400 ${s}px "Tilt Neon","Chakra Petch",sans-serif`),"#fff",gold?"#ffc94a":"#b04cff",46);
  glowText(g,"par "+a.pseudo,W/2,790,fitFont(g,"par "+a.pseudo,W-160,56,s=>`700 ${s}px "Chakra Petch",sans-serif`),"#efe7fb","#7d3cff",10);
  if(c.wr){g.font='500 34px "JetBrains Mono",monospace';g.fillStyle="#5fd0ff";g.fillText(T("Record du monde : "+c.fmt(c.wr.v)),W/2,870)}
  glowText(g,"Bats-moi si tu peux !",W/2,1130,'700 54px "Chakra Petch",sans-serif',"#fff","#ff4d6d",16);
  g.font='500 32px "JetBrains Mono",monospace';g.fillStyle="#d8cdea";g.fillText(siteHost(),W/2,1205);
  return new Promise(r=>cv.toBlob(b=>r(b),"image/png"));
}
async function openShareCard(a){
  const c=CHM[a.c]; if(!c)return; track("share",{c:a.c});
  $("modalTitle").textContent="Partager mon score"; const f=$("modalFrame"); f.className="frame form";
  f.innerHTML=`<p class="msg">Création de l'image…</p>`; $("modalLink").hidden=true; modal.hidden=false;
  const blob=await makeScoreCard(a); const url=URL.createObjectURL(blob);
  const link=siteUrl()+"#c-"+c.id, text=`J'ai fait ${c.fmt(a.v)} sur « ${c.name} ». Bats-moi si tu peux !`;
  const file=new File([blob],`score-${c.id}.png`,{type:"image/png"});
  const canFile=!!(navigator.canShare&&navigator.canShare({files:[file]}));
  f.innerHTML=`<img src="${url}" alt="Carte de score : ${esc(c.name)}, ${esc(c.fmt(a.v))}" style="width:100%;border-radius:12px;border:1px solid var(--line)">
    <div class="row" style="justify-content:flex-start">
      ${canFile?`<button class="btn solid" id="shImg">Partager l'image</button>`:""}
      <a class="btn ${canFile?"":"solid"}" href="${url}" download="worldultimaterecords-${esc(c.id)}.png">Télécharger l'image</a>
      <button class="btn ghost" id="shLink">Copier le message et le lien</button></div>
    <p class="msg">Publie l'image en story ou en post avec le lien : tes amis arrivent directement sur ce défi.</p>`;
  if(canFile)$("shImg").onclick=()=>navigator.share({files:[file],text:text+" "+link}).catch(()=>{});
  $("shLink").onclick=()=>{const t=text+" "+link;if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast("Message copié"),()=>toast(t));else toast(t)};
}

/* ---- 2. Short vertical automatique (vidéo 720×1280) ---- */
async function makeShort(a,canvas,onProgress){
  try{await document.fonts.ready}catch(e){}
  const c=CHM[a.c], W=720, H=1280; canvas.width=W; canvas.height=H; const g=canvas.getContext("2d");
  if(typeof MediaRecorder==="undefined"||!canvas.captureStream)throw new Error("ton navigateur ne sait pas créer de vidéo (essaie Chrome ou Edge sur ordinateur)");
  const v=document.createElement("video"); v.crossOrigin="anonymous"; v.playsInline=true; v.preload="auto"; v.src=a.vid;
  await new Promise((r,j)=>{v.onloadedmetadata=r;v.onerror=()=>j(new Error("vidéo inaccessible"))});
  // les vidéos enregistrées dans le navigateur n'indiquent pas toujours leur durée : on la force
  if(!isFinite(v.duration)){await new Promise(r=>{const done=()=>{v.ontimeupdate=null;r()};v.ontimeupdate=()=>{if(isFinite(v.duration))done()};setTimeout(done,4000);v.currentTime=1e7});
    v.currentTime=0; await new Promise(r=>{v.onseeked=r;setTimeout(r,1500)})}
  const ri=rankInfo(a), gold=ri.isRec&&a.status==="ok", col=gold?"255,201,74":"176,76,255", lg=await loadLogo();
  const tag=gold?"NOUVEAU RECORD !":ri.rank?`${ri.rank}${ri.rank===1?"er":"e"} du classement`:"Tentative validée";
  const dur=isFinite(v.duration)?v.duration:180, INTRO=1.8, OUTRO=2.6, start=Math.max(0,dur-170), clip=Math.max(.1,dur-start);
  const stream=canvas.captureStream(30);
  try{const AC=window.AudioContext||window.webkitAudioContext,ac=new AC(),src=ac.createMediaElementSource(v),dst=ac.createMediaStreamDestination();src.connect(dst);dst.stream.getAudioTracks().forEach(t=>stream.addTrack(t));cleanup.push(()=>ac.close())}catch(e){}
  const mime=pickMime(); const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:3500000}:{videoBitsPerSecond:3500000});
  const chunks=[]; rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  const header=()=>{g.fillStyle="rgba(5,2,10,.78)";g.fillRect(0,0,W,190);
    if(lg){g.save();g.beginPath();g.arc(70,95,44,0,Math.PI*2);g.clip();g.drawImage(lg,26,51,88,88);g.restore()}
    g.textAlign="left";glowText(g,"WorldUltimateRecords",132,72,'400 38px "Tilt Neon",sans-serif',"#fff","#b04cff",14);
    g.font=fitFont(g,c.name,W-150,32,s=>`700 ${s}px "Chakra Petch",sans-serif`);g.fillStyle="#d8cdea";g.fillText(T(c.name),132,124)};
  const footer=()=>{g.fillStyle="rgba(5,2,10,.82)";g.fillRect(0,H-300,W,300);g.textAlign="center";
    glowText(g,tag,W/2,H-250,'700 40px "Chakra Petch",sans-serif',gold?"#ffc94a":"#fff",gold?"#ffc94a":"#b04cff",18);
    glowText(g,c.fmt(a.v),W/2,H-165,fitFont(g,c.fmt(a.v),W-60,96,s=>`400 ${s}px "Tilt Neon",sans-serif`),"#fff",gold?"#ffc94a":"#b04cff",34);
    g.font=fitFont(g,a.pseudo,W-80,40,s=>`700 ${s}px "Chakra Petch",sans-serif`);g.fillStyle="#efe7fb";g.fillText(a.pseudo,W/2,H-85);
    if(c.wr){g.font='500 24px "JetBrains Mono",monospace';g.fillStyle="#5fd0ff";g.fillText(T("Record du monde : "+c.fmt(c.wr.v)),W/2,H-38)}};
  const title=(p)=>{neonBg(g,W,H,col);g.textAlign="center";const s=1+.06*Math.sin(p*Math.PI);
    if(lg){g.save();g.beginPath();g.arc(W/2,330,110,0,Math.PI*2);g.clip();g.drawImage(lg,W/2-110,220,220,220);g.restore()}
    g.save();g.translate(W/2,560);g.scale(s,s);glowText(g,T(tag).toUpperCase(),0,0,fitFont(g,T(tag).toUpperCase(),W-60,64,z=>`400 ${z}px "Tilt Neon",sans-serif`),"#fff",gold?"#ffc94a":"#b04cff",40);g.restore();
    glowText(g,c.name,W/2,650,fitFont(g,c.name,W-80,44,z=>`700 ${z}px "Chakra Petch",sans-serif`),"#efe7fb","#7d3cff",10);
    glowText(g,a.pseudo,W/2,730,fitFont(g,a.pseudo,W-80,48,z=>`700 ${z}px "Chakra Petch",sans-serif`),"#fff","#b04cff",14)};
  const outro=(p)=>{neonBg(g,W,H,col);g.textAlign="center";
    glowText(g,c.fmt(a.v),W/2,420,fitFont(g,c.fmt(a.v),W-60,110,z=>`400 ${z}px "Tilt Neon",sans-serif`),"#fff",gold?"#ffc94a":"#b04cff",40);
    glowText(g,"À TOI DE LE BATTRE !",W/2,570,'700 54px "Chakra Petch",sans-serif',"#fff","#ff4d6d",20);
    g.font='500 30px "JetBrains Mono",monospace';g.fillStyle="#d8cdea";g.fillText(siteHost(),W/2,660);
    glowText(g,"Abonne-toi pour plus de records",W/2,760,'700 34px "Chakra Petch",sans-serif',"#fff","#b04cff",10)};
  const frame=()=>{const vw=v.videoWidth||W,vh=v.videoHeight||H;
    neonBg(g,W,H,col);
    // fond : la vidéo agrandie et assombrie
    const sc2=Math.max(W/vw,H/vh);g.save();try{g.filter="blur(18px) brightness(.45)"}catch(e){};g.drawImage(v,(W-vw*sc2)/2,(H-vh*sc2)/2,vw*sc2,vh*sc2);g.restore();
    if(!("filter" in g)){g.fillStyle="rgba(0,0,0,.55)";g.fillRect(0,0,W,H)}
    // premier plan : la vidéo entière
    const zoneT=200,zoneH=H-200-310,sc1=Math.min(W/vw,zoneH/vh),dw=vw*sc1,dh=vh*sc1;
    g.save();g.shadowColor=`rgba(${col},.9)`;g.shadowBlur=30;g.drawImage(v,(W-dw)/2,zoneT+(zoneH-dh)/2,dw,dh);g.restore();
    header();footer()};
  return new Promise((resolve,reject)=>{
    let phase="intro",t0=performance.now(),stopped=false,raf;
    const stop=()=>{if(stopped)return;stopped=true;cancelAnimationFrame(raf);try{v.pause()}catch(e){};setTimeout(()=>rec.state!=="inactive"&&rec.stop(),200)};
    cleanup.push(()=>{if(!stopped){stopped=true;cancelAnimationFrame(raf);try{v.pause();rec.state!=="inactive"&&rec.stop()}catch(e){}}});
    rec.onstop=()=>{const type=(rec.mimeType||mime||"video/webm").split(";")[0];resolve(new Blob(chunks,{type}))};
    const total=INTRO+clip+OUTRO;
    const tick=async()=>{if(stopped)return;const el=(performance.now()-t0)/1000;
      if(phase==="intro"){title(Math.min(1,el/INTRO));onProgress(el/total);
        if(el>=INTRO){phase="video";v.currentTime=start;try{await v.play()}catch(e){stop();reject(new Error("lecture impossible"));return}}}
      else if(phase==="video"){frame();onProgress((INTRO+v.currentTime-start)/total);if(v.ended||v.currentTime>=dur-.05){phase="outro";t0=performance.now()-INTRO*1000-clip*1000}}
      else{const p=(el-INTRO-clip)/OUTRO;outro(p);onProgress((INTRO+clip+Math.min(p,1)*OUTRO)/total);if(p>=1){stop();return}}
      raf=requestAnimationFrame(tick)};
    try{rec.start(1000)}catch(e){reject(e);return}
    tick();
  });
}
async function openShortMaker(a){
  const c=CHM[a.c]; if(!c||!a.vid)return;
  arena.hidden=false; document.body.style.overflow="hidden"; $("arenaTitle").textContent="Short : "+c.name; clearGame(); stage.classList.add("top");
  stage.innerHTML=`<p class="hint">Création d'un Short vertical prêt pour YouTube, TikTok et Instagram : intro néon, la vidéo de ${plink(a)}, puis un appel à battre le record. Garde cet onglet ouvert pendant la création (environ la durée de la vidéo).</p>
    <canvas id="shCv" style="width:min(100%,300px);aspect-ratio:9/16;border-radius:14px;background:#000;border:1px solid var(--neon-soft)"></canvas>
    <div class="progress"><i id="shPg"></i></div><p class="msg" id="shMsg">Préparation…</p>`;
  try{
    const blob=await makeShort(a,$("shCv"),p=>{$("shPg").style.width=Math.round(Math.min(1,p)*100)+"%";$("shMsg").textContent="Création du Short… "+Math.round(Math.min(1,p)*100)+" %"});
    const ext=blob.type.includes("mp4")?"mp4":"webm", url=URL.createObjectURL(blob), name=`short-${c.id}-${a.pseudo.replace(/[^A-Za-z0-9_-]/g,"")}.${ext}`;
    const file=new File([blob],name,{type:blob.type}), canFile=!!(navigator.canShare&&navigator.canShare({files:[file]}));
    const caption=`${c.name} : ${c.fmt(a.v)} par ${a.pseudo} ! Tente de battre ce record sur ${siteUrl()}#c-${c.id} #record #defi #shorts`;
    clearGame(); stage.classList.add("top");
    stage.innerHTML=`<p class="eyebrow">Ton Short est prêt</p>
      <video src="${url}" controls playsinline style="width:min(100%,320px);aspect-ratio:9/16;border-radius:14px;background:#000"></video>
      <div class="row">${canFile?`<button class="btn solid" id="shShare">Partager</button>`:""}<a class="btn ${canFile?"":"solid"}" href="${url}" download="${esc(name)}">Télécharger le Short (${(blob.size/1048576).toFixed(1)} Mo)</a><button class="btn ghost" id="shCap">Copier une description</button></div>
      <p class="msg">Sur YouTube : Créer → Importer des vidéos. Une vidéo verticale de moins de 3 minutes est publiée comme Short.${a.uid!==myId?" Pense à prévenir le joueur avant de publier sa vidéo sur ta chaîne.":""}</p>`;
    if(canFile)$("shShare").onclick=()=>navigator.share({files:[file],text:caption}).catch(()=>{});
    $("shCap").onclick=()=>{if(navigator.clipboard)navigator.clipboard.writeText(caption).then(()=>toast("Description copiée"),()=>toast(caption));else toast(caption)};
  }catch(e){$("shMsg").textContent="Création impossible : "+(e.message||e);$("shMsg").className="msg bad"}
}

/* ================= avantages Pass Néon : couleur, ancienneté, stats, ligues ================= */
const COLORS={violet:["Violet","#c77dff"],cyan:["Cyan","#5fd0ff"],rose:["Rose","#ff6fb5"],or:["Or","#ffc94a"],vert:["Vert","#5ee6a8"]};
function seniority(uid){const s=memberSince[uid];if(!s)return {label:"PASS",tier:0};const m=Math.floor((Date.now()-s)/(30.44*864e5));
  return m>=12?{label:"PASS · 1 AN",tier:4}:m>=6?{label:"PASS · 6 MOIS",tier:3}:m>=3?{label:"PASS · 3 MOIS",tier:2}:m>=1?{label:"PASS · 1 MOIS",tier:1}:{label:"PASS",tier:0}}
function memberBadge(uid){return crown(uid);const s=seniority(uid);return `<span class="mbadge t${s.tier}" title="Membre Pass Néon">${s.label}</span>`}
function pseudoStyle(uid){const c=colors[uid];return c&&COLORS[c]?` style="color:${COLORS[c][1]};text-shadow:0 0 10px ${COLORS[c][1]}80"`:""}

/* ---- statistiques détaillées (graphique de progression) ---- */
let statCid=null;
function statsHtml(){
  const mine=list().filter(a=>a.uid===myId&&counts(a));
  const cids=[...new Set(mine.map(a=>a.c))].filter(id=>CHM[id]);
  if(!cids.length)return `<div class="empty">Tes statistiques apparaîtront après ton premier score validé.</div>`;
  if(!cids.includes(statCid))statCid=cids[0];
  const c=CHM[statCid], pts=mine.filter(a=>a.c===statCid).sort((a,b)=>a.t-b.t), best=boardFor(c.id).find(r=>r.uid===myId);
  const board=boardFor(c.id), rank=board.findIndex(r=>r.uid===myId)+1, top=board[0];
  const mStart=new Date();mStart.setDate(1);mStart.setHours(0,0,0,0);
  const monthPts=pts.filter(a=>a.t>=mStart.getTime()), monthBest=monthPts.reduce((b,a)=>!b||isBetter(c,a.v,b.v)?a:b,null);
  const pctWR=c.wr&&best?(c.better==="low"?c.wr.v/best.v:best.v/c.wr.v)*100:null;
  // graphique : ↑ = meilleur, quelle que soit la règle du défi
  const W=640,H=230,L=58,R=18,T=18,B=34, vals=pts.map(a=>a.v).concat(top?[top.v]:[]);
  let lo=Math.min(...vals),hi=Math.max(...vals); if(lo===hi){lo-=1;hi+=1} const pad=(hi-lo)*.12; lo-=pad; hi+=pad;
  const y=v=>c.better==="low"?T+(v-lo)/(hi-lo)*(H-T-B):T+(hi-v)/(hi-lo)*(H-T-B);
  const x=i=>pts.length===1?(L+W-R)/2:L+i*(W-L-R)/(pts.length-1);
  const ticks=[0,.5,1].map(f=>lo+(hi-lo)*f), ints=pts.every(a=>Number.isInteger(a.v));
  const tf=v=>Number(v).toLocaleString(LOCALE(),{maximumFractionDigits:ints?0:2});
  const line=pts.map((a,i)=>`${i?"L":"M"}${x(i).toFixed(1)} ${y(a.v).toFixed(1)}`).join(" ");
  const bestIdx=pts.indexOf(pts.reduce((b,a)=>isBetter(c,a.v,b.v)?a:b,pts[0]));
  const svg=`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Progression sur ${esc(c.name)} : ${pts.length} scores, meilleur ${esc(c.fmt(pts[bestIdx].v))}">
    ${ticks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L-8}" y="${y(v)+4}" class="ax" text-anchor="end">${esc(tf(v))}</text>`).join("")}
    ${top&&top.uid!==myId?`<line x1="${L}" x2="${W-R}" y1="${y(top.v)}" y2="${y(top.v)}" class="recl"/><text x="${W-R}" y="${y(top.v)-6}" class="recl-t" text-anchor="end">Record du site · ${esc(c.fmt(top.v))}</text>`:""}
    <path d="${line}" class="ln"/>
    ${pts.map((a,i)=>`<circle cx="${x(i)}" cy="${y(a.v)}" r="${i===bestIdx?6:4.5}" class="pt${i===bestIdx?" best":""}" data-tip="${esc(c.fmt(a.v))} · ${esc(new Date(a.t).toLocaleDateString(LOCALE(),{day:"numeric",month:"short"}))}"/><circle cx="${x(i)}" cy="${y(a.v)}" r="14" class="hit" data-tip="${esc(c.fmt(a.v))} · ${esc(new Date(a.t).toLocaleDateString(LOCALE(),{day:"numeric",month:"short"}))}"/>`).join("")}
    <text x="${x(bestIdx)}" y="${y(pts[bestIdx].v)-12}" class="lab" text-anchor="${x(bestIdx)>W-R-60?"end":x(bestIdx)<L+60?"start":"middle"}">${esc(c.fmt(pts[bestIdx].v))}</text>
    <text x="${L}" y="${H-8}" class="ax">1re tentative</text><text x="${W-R}" y="${H-8}" class="ax" text-anchor="end">aujourd'hui</text>
  </svg>`;
  return `<div class="row" style="justify-content:flex-start"><label class="msg" for="statSel">Défi</label>
      <select id="statSel" class="field">${cids.map(id=>`<option value="${esc(id)}" ${id===statCid?"selected":""}>${esc(CHM[id].name)}</option>`).join("")}</select>
      <span class="msg">↑ plus haut = meilleur score</span></div>
    <div class="tiles">
      <div class="tile"><span>Meilleur score</span><b class="num">${best?esc(c.fmt(best.v)):"—"}</b></div>
      <div class="tile"><span>Classement</span><b class="num">${rank?rank+(rank===1?"er":"e")+" / "+board.length:"—"}</b></div>
      <div class="tile"><span>Écart avec le 1er</span><b class="num">${rank===1?"Tu es 1er":top&&best?esc(c.fmt(Math.abs(top.v-best.v)).replace(/^0,00 s$/,"—")):"—"}</b></div>
      <div class="tile"><span>Meilleur ce mois-ci</span><b class="num">${monthBest?esc(c.fmt(monthBest.v)):"—"}</b></div>
      ${pctWR!=null?`<div class="tile"><span>Record du monde</span><b class="num">${fr(pctWR,1)} %</b></div>`:""}
      <div class="tile"><span>Scores validés</span><b class="num">${pts.length}</b></div>
    </div>
    <div class="chartwrap">${svg}<div class="ctip" id="ctip" hidden></div></div>`;
}
function bindStats(){
  const sel=$("statSel"); if(sel)sel.onchange=()=>{statCid=sel.value;renderProfile()};
  const wrap=document.querySelector(".chartwrap"); if(!wrap)return; const tip=$("ctip");
  wrap.onpointermove=e=>{const t=e.target.closest("[data-tip]");if(!t){tip.hidden=true;return}
    tip.textContent=t.dataset.tip;tip.hidden=false;const r=wrap.getBoundingClientRect();
    tip.style.left=Math.min(r.width-140,Math.max(0,e.clientX-r.left+12))+"px";tip.style.top=(e.clientY-r.top-34)+"px"};
  wrap.onpointerleave=()=>tip.hidden=true;
}

/* ---- ligues privées ---- */
let myLeagues=[], leagueCode=null, leagueData=null, leagueCid="clicks";
async function loadMyLeagues(){
  if(!live){myLeagues=lsGet("wur_leagues",[]);return}
  const {data}=await sb.from("leagues").select("id,name,code,owner").order("created_at",{ascending:false}); myLeagues=data||[];
}
async function loadLeague(code){
  leagueData={loading:true};
  if(!live){const l=lsGet("wur_leagues",[]).find(x=>x.code===code);leagueData=l?{league:l,members:[myId]}:{preview:null};return}
  const {data:l}=await sb.from("leagues").select("id,name,code,owner").eq("code",code).maybeSingle();
  if(!l){const {data:p}=await sb.rpc("league_preview",{p_code:code});leagueData={preview:p||null};return}
  const {data:m}=await sb.from("league_members").select("user_id").eq("league_id",l.id);
  leagueData={league:l,members:(m||[]).map(x=>x.user_id)};
}
function leaguesHtml(){
  const can=isMember();
  return `${myLeagues.length?`<div class="leagues">${myLeagues.map(l=>`<a class="league" href="#l-${esc(l.code)}"><b>${esc(l.name)}</b><span class="num">code ${esc(l.code)}</span></a>`).join("")}</div>`:`<p class="msg">Tu ne fais partie d'aucune ligue.</p>`}
    <form class="row" id="joinForm" style="justify-content:flex-start"><input class="field" id="joinCode" maxlength="6" placeholder="Code d'invitation" style="text-transform:uppercase;max-width:200px" required><button class="btn" type="submit">Rejoindre</button></form>
    ${can?`<form class="row" id="newLeague" style="justify-content:flex-start"><input class="field" id="leagueName" maxlength="40" placeholder="ex. Classe de 4e B, Famille Martin" required><button class="btn solid gold" type="submit">Créer une ligue</button></form>`
      :`<p class="msg">Créer une ligue est réservé au <a href="#membre">Pass Néon</a>. Rejoindre une ligue est gratuit pour tout le monde.</p>`}`;
}
function bindLeagues(){
  const jf=$("joinForm"); if(jf)jf.onsubmit=e=>{e.preventDefault();location.hash="l-"+$("joinCode").value.trim().toUpperCase()};
  const nf=$("newLeague"); if(nf)nf.onsubmit=async e=>{e.preventDefault();const name=$("leagueName").value.trim();if(name.length<3){toast("Le nom doit faire au moins 3 caractères.");return}
    if(!live){const code=Math.random().toString(36).slice(2,8).toUpperCase(),l={id:code,name,code,owner:myId},ls=lsGet("wur_leagues",[]);ls.unshift(l);lsSet("wur_leagues",ls);myLeagues=ls;location.hash="l-"+code;return}
    const {data,error}=await sb.rpc("create_league",{p_name:name}); if(error){toast(error.message);return}
    await loadMyLeagues(); location.hash="l-"+data.code};
}
async function renderLeague(){
  const box=$("leagueBox");
  if(!leagueData||leagueData.code!==leagueCode){box.innerHTML=`<p class="msg">Chargement de la ligue…</p>`;await loadLeague(leagueCode);leagueData.code=leagueCode}
  const d=leagueData;
  if(d.preview!==undefined){
    box.innerHTML=d.preview?`<p class="eyebrow">Ligue privée</p><h1>${esc(d.preview.name)}</h1><p class="lede">${d.preview.members} membre${d.preview.members>1?"s":""}. Rejoins la ligue pour voir son classement et défier ses membres.</p>
      <div class="row" style="justify-content:flex-start"><button class="btn solid" id="joinBtn">Rejoindre la ligue</button></div>`
      :`<p class="eyebrow">Ligue privée</p><h1>Ligue introuvable</h1><p class="lede">Le code « ${esc(leagueCode)} » ne correspond à aucune ligue. Vérifie-le auprès de la personne qui t'a invité.</p>`;
    const jb=$("joinBtn"); if(jb)jb.onclick=async()=>{if(!(await DB.ensureProfile()))return;const {error}=await sb.rpc("join_league",{p_code:leagueCode});if(error){toast(error.message);return}
      leagueData=null;await loadMyLeagues();toast("Bienvenue dans la ligue !");renderLeague()};
    return;
  }
  const l=d.league, mem=new Set(d.members), owner=l.owner===myId;
  const cand=CH.filter(c=>list().some(a=>a.c===c.id&&mem.has(a.uid)&&counts(a)));
  if(!CHM[leagueCid]||(cand.length&&!cand.some(c=>c.id===leagueCid)))leagueCid=(cand[0]||CH[0]).id;
  const c=CHM[leagueCid], rows=boardFor(c.id).filter(a=>mem.has(a.uid));
  const invite=siteUrl()+"#l-"+l.code;
  box.innerHTML=`<p class="eyebrow">Ligue privée · ${d.members.length} membre${d.members.length>1?"s":""}</p><h1>${esc(l.name)}</h1>
    <div class="invite"><span>Invite tes amis avec le code <b class="num">${esc(l.code)}</b> ou ce lien :</span><code>${esc(invite)}</code><button class="btn sm" id="copyInv">Copier le lien</button></div>
    <div class="chips">${(cand.length?cand:CH.slice(0,6)).map(x=>`<button class="chip" data-lc="${esc(x.id)}" aria-pressed="${x.id===leagueCid}">${esc(x.name)}</button>`).join("")}</div>
    <h2 style="margin-top:18px">${esc(c.name)}</h2>
    ${rows.length?`<div class="tablewrap"><table class="ranking"><thead><tr><th>Rang</th><th>Joueur</th><th class="r">Score</th><th>Date</th></tr></thead><tbody>
      ${rows.map((a,i)=>`<tr class="${a.uid===myId?"me":""}"><td><span class="rk m${i} num">${i+1}</span></td><td>${plink(a)}</td><td class="r num">${esc(c.fmt(a.v))}</td><td>${esc(new Date(a.t).toLocaleDateString(LOCALE(),{day:"numeric",month:"short"}))}</td></tr>`).join("")}</tbody></table></div>`
      :`<div class="empty">Aucun membre de la ligue n'a encore de score validé sur ce défi.</div>`}
    <div class="row" style="justify-content:flex-start;margin-top:16px">${c.kind==="vip"&&!isMember()?"":`<button class="btn solid" data-play="${esc(c.id)}">Tenter ce défi</button>`}
      ${owner?`<button class="btn sm bad" id="delLeague">Supprimer la ligue</button>`:`<button class="btn sm ghost" id="leaveLeague">Quitter la ligue</button>`}</div>`;
  $("copyInv").onclick=()=>{if(navigator.clipboard)navigator.clipboard.writeText(invite).then(()=>toast("Lien copié"),()=>toast(invite));else toast(invite)};
  box.querySelectorAll("[data-lc]").forEach(b=>b.onclick=()=>{leagueCid=b.dataset.lc;renderLeague()});
  const lv=$("leaveLeague"); if(lv)lv.onclick=async()=>{if(!live)return;await sb.from("league_members").delete().eq("league_id",l.id).eq("user_id",myId);await loadMyLeagues();location.hash="profil"};
  const dl=$("delLeague"); if(dl)dl.onclick=async()=>{if(dl.dataset.c!=="1"){dl.dataset.c="1";dl.textContent="Confirmer la suppression ?";return}
    if(live)await sb.from("leagues").delete().eq("id",l.id);else lsSet("wur_leagues",lsGet("wur_leagues",[]).filter(x=>x.code!==l.code));
    await loadMyLeagues();location.hash="profil"};
}

/* ================= tabs ================= */
function showTab(id){
  profileUid=null;
  {const m=/^i-([A-Za-z0-9]{6,16})$/.exec(id);if(m){lsSet("wur_invite",m[1].toUpperCase());id="defis";try{history.replaceState(null,"",location.pathname+location.search+"#defis")}catch(e){}if(live)useInvite()}}
  if(/^p-[0-9a-f-]{36}$/.test(id)){profileUid=id.slice(2);id="profil"}
  if(/^c-[a-z0-9-]{2,60}$/.test(id)){rankCid=id.slice(2);id="classement";renderRanking()}
  if(/^l-[A-Za-z0-9]{6}$/.test(id)){leagueCode=id.slice(2).toUpperCase();id="ligue";renderLeague()}
  if(!["defis","records","aura","shorts","profil","legal","classement","garage","ligue"].includes(id))id="defis";
  if(id==="aura")renderAura();
  if(id==="garage")renderGarage();
  if(id==="membre")renderPass();
  if(id==="profil")renderProfile();
  currentTab=id; if(statVisit&&id!==statLastTab)track("tab",{c:id}); statLastTab=id; if(id!=="classement")renderComments(null);
  document.querySelectorAll(".view").forEach(v=>v.hidden=v.id!==id);
  document.querySelectorAll("nav.tabs a").forEach(a=>a.setAttribute("aria-current",a.dataset.tab===id&&!(id==="profil"&&profileUid&&profileUid!==myId)?"page":"false"));
  document.querySelector(".foot").hidden=id==="shorts";
  if(id!=="shorts"){document.querySelectorAll(".short video").forEach(v=>v.pause());document.querySelectorAll(".short iframe").forEach(f=>f.remove())}
  else requestAnimationFrame(()=>{document.querySelectorAll(".short canvas").forEach(cv=>drawBg(cv,0));setupObserver()});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",()=>showTab(location.hash.slice(1)));
showTab(location.hash.slice(1)||"defis");

/* ================= video modal ================= */
const modal=$("modal");
function openVideo(title,src,shape,link){
  $("modalTitle").textContent=title; const mc0=$("modalCmts"); if(mc0){mc0.innerHTML="";mc0.hidden=true} modal.querySelector(".modal-box").classList.remove("withcmts");
  const f=$("modalFrame"); f.hidden=false; f.className="frame"+(shape==="h"?" wide":"");
  f.innerHTML=src.kind==="iframe"
    ?`<iframe src="${esc(src.url)}" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
    :`<video src="${esc(src.url)}" controls autoplay playsinline></video>`;
  const l=$("modalLink"); l.hidden=!link; if(link)l.href=link;
  modal.hidden=false; document.querySelectorAll(".short video").forEach(v=>v.pause());
}
function closeVideo(){modal.hidden=true;$("modalFrame").innerHTML="";$("modalFrame").hidden=false;const mc=$("modalCmts");if(mc){mc.innerHTML="";mc.hidden=true}modal.querySelector(".modal-box").classList.remove("withcmts")}
$("modalClose").onclick=closeVideo;
modal.addEventListener("click",e=>{if(e.target===modal)closeVideo()});

/* ================= global clicks ================= */
document.addEventListener("click",async e=>{
  const w=e.target.closest("[data-watch]"); if(w){e.preventDefault();const c=CHM[w.dataset.watch];if(c&&c.wr&&c.wr.video)openVideo(c.wr.who+" · "+c.fmt(c.wr.v),{kind:"iframe",url:embedUrl(c.wr.video,true)},c.wr.video.shape,vidUrl(c.wr.video));return}
  const il=e.target.closest("[data-inline]"); if(il){const c=CHM[il.dataset.inline],s=il.closest(".short");
    if(c&&s&&!s.querySelector("iframe")){const f=document.createElement("iframe");f.src=embedUrl(c.wr.video,true);f.title=c.name;f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;s.appendChild(f)}return}
  const col=e.target.closest("[data-color]"); if(col&&!col.disabled){const v=col.dataset.color||null;
    if(!live){colors[myId]=v;renderAll();return}
    const {data,error}=await sb.from("profiles").update({color:v}).eq("user_id",myId).select().single();
    if(error){toast(error.message);return} myProfile=data; if(v)colors[myId]=v; else delete colors[myId]; renderAll(); toast(v?"Couleur appliquée":"Couleur retirée"); return}
  const cml=e.target.closest("[data-cmts]"); if(cml){cmtScroll=true;if(location.hash===cml.getAttribute("href")){e.preventDefault();renderComments(CHM[rankCid])}}
  const cmd=e.target.closest("[data-cmtdel]"); if(cmd){e.preventDefault();cmd.disabled=true;DB.delComment(cmd.dataset.cmtdel);return}
  const scd=e.target.closest("[data-sharecard]"); if(scd){e.preventDefault();const a=attempts.find(x=>x.id===scd.dataset.sharecard);if(a)openShareCard(a);return}
  const sho=e.target.closest("[data-short]"); if(sho){e.preventDefault();const a=attempts.find(x=>x.id===sho.dataset.short);if(a){closeVideo();openShortMaker(a)}return}
  const aid=e.target.closest("[data-auraidea]"); if(aid){e.preventDefault();auraSubmit("solo",null,aid.dataset.auraidea,aid.dataset.side);return}
  const ivt=e.target.closest("[data-ideavote]"); if(ivt){e.preventDefault();ivt.disabled=true;await DB.ideaVote(ivt.dataset.ideavote);return}
  const ivd=e.target.closest("[data-ideaverdict]"); if(ivd){ivd.disabled=true;if(await DB.ideaSetStatus(ivd.dataset.id,ivd.dataset.ideaverdict))toast(ivd.dataset.ideaverdict==="ok"?"Idée validée":"Idée refusée");else ivd.disabled=false;return}
  const idl=e.target.closest("[data-ideadel]"); if(idl){if(idl.dataset.confirm!=="1"){idl.dataset.confirm="1";idl.textContent="Confirmer ?";setTimeout(()=>{if(idl.isConnected){idl.dataset.confirm="";idl.textContent="✕"}},4000);return}
    idl.disabled=true;if(await DB.ideaDelete(idl.dataset.ideadel))toast("Idée supprimée");return}
    const an=e.target.closest("[data-auranew]"); if(an){e.preventDefault();auraSubmit(an.dataset.auranew,an.dataset.parent||null);return}
  const av=e.target.closest("[data-auravote]"); if(av){e.preventDefault();av.disabled=true;await DB.auraVote(av.dataset.auravote,av.dataset.choice);av.disabled=false;return}
  const as=e.target.closest("[data-aurasort]"); if(as){auraSort=as.dataset.aurasort;renderAura();return}
  const ar=e.target.closest("[data-aurareport]"); if(ar){e.preventDefault();openAuraReport(ar.dataset.aurareport);return}
  const ap=e.target.closest("[data-auraplay]"); if(ap){e.preventDefault();const p=auraPosts.find(x=>x.id===ap.dataset.auraplay);if(p&&p.vid)openVideo(p.title,{kind:"video",url:p.vid},"v",null);return}
  const avd=e.target.closest("[data-auraverdict]"); if(avd){avd.disabled=true;if(await DB.auraSetStatus(avd.dataset.id,avd.dataset.auraverdict))toast(avd.dataset.auraverdict==="ok"?"Vidéo validée":"Vidéo refusée");else avd.disabled=false;return}
  const ahd=e.target.closest("[data-aurahide]"); if(ahd){ahd.disabled=true;if(await DB.auraSetHidden(ahd.dataset.aurahide,true))toast("Vidéo masquée");return}
  const auh=e.target.closest("[data-auraunhide]"); if(auh){auh.disabled=true;if(await DB.auraSetHidden(auh.dataset.auraunhide,false))toast("Vidéo rétablie");return}
  const adl=e.target.closest("[data-auradel]"); if(adl){if(adl.dataset.confirm!=="1"){adl.dataset.confirm="1";adl.textContent="Confirmer ?";setTimeout(()=>{if(adl.isConnected){adl.dataset.confirm="";adl.textContent="Supprimer"}},4000);return}
    adl.disabled=true;if(await DB.auraDelete(adl.dataset.auradel))toast("Vidéo supprimée");return}
  const rp=e.target.closest("[data-report]"); if(rp){e.preventDefault();openReport(rp.dataset.report);return}
  const yt=e.target.closest("[data-yt]"); if(yt){openVideo("WorldUltimateRecords",{kind:"iframe",url:embedUrl({type:"yt",id:yt.dataset.yt},true)},"v","https://www.youtube.com/shorts/"+yt.dataset.yt);return}
  const dl=e.target.closest("[data-del]"); if(dl){if(dl.dataset.confirm!=="1"){dl.dataset.confirm="1";dl.textContent="Confirmer ?";setTimeout(()=>{if(dl.isConnected){dl.dataset.confirm="";dl.textContent="Supprimer"}},4000);return}
    dl.disabled=true;if(await DB.deleteAttempt(dl.dataset.del))toast("Tentative supprimée");return}
  const hd=e.target.closest("[data-hide]"); if(hd){hd.disabled=true;if(await DB.setHidden(hd.dataset.hide,true))toast("Vidéo masquée");return}
  const uh=e.target.closest("[data-unhide]"); if(uh){uh.disabled=true;if(await DB.setHidden(uh.dataset.unhide,false))toast("Vidéo rétablie");return}
  const co=e.target.closest("[data-cmtopen]"); if(co){e.preventDefault();const k=co.dataset.cmtopen;openComments(k,/^v-/.test(k)?"Commentaires de la vidéo":/^a-/.test(k)?"Commentaires de la vidéo d'aura":"Commentaires du défi");return}
  const pv=e.target.closest("[data-pvid]"); if(pv){e.preventDefault();const a=attempts.find(x=>x.id===pv.dataset.pvid);if(a&&a.vid){openVideo(a.pseudo+" · "+CHM[a.c].fmt(a.v),{kind:"video",url:a.vid},"v",null);addVideoComments("v-"+a.id)}return}
  const cl=e.target.closest("[data-close]"); if(cl){closeArena()}
  const p=e.target.closest("[data-play]"); if(p){openArena(p.dataset.play);return}
  const ch=e.target.closest("[data-chip]"); if(ch){filterC=ch.dataset.chip;renderRecords();return}
  const g=e.target.closest("[data-goto]"); if(g){filterC=g.dataset.filter||"all";location.hash=g.dataset.goto;renderRecords();return}
  const sv=e.target.closest(".short video"); if(sv){sv.muted=!sv.muted;toast(sv.muted?"Son coupé":"Son activé");return}
  const vd=e.target.closest("[data-verdict]"); if(vd){vd.disabled=true;if(await DB.setStatus(vd.dataset.id,vd.dataset.verdict))toast(vd.dataset.verdict==="ok"?"Tentative validée":"Tentative refusée");else vd.disabled=false;return}
  const sh=e.target.closest("[data-share]"); if(sh){ track("share");
    const url=location.href.split("#")[0];
    if(navigator.share){navigator.share({title:"WorldUltimateRecords",text:"Viens battre des records !",url}).catch(()=>{});return}
    if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>toast("Lien copié"),()=>toast("Lien : "+url)); else toast("Lien : "+url);
  }
});
$("q").addEventListener("input",renderRecords);
/* ---------- barre de recherche tout en haut : records (défis) et joueurs ---------- */
{const tq=$("topQ"),tr=$("topRes");
  const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  const close=()=>{tr.hidden=true;tq.setAttribute("aria-expanded","false")};
  const goAll=()=>{const v=tq.value.trim();$("q").value=v;close();tq.blur();renderRecords();if(location.hash!=="#records")location.hash="records"};
  const draw=()=>{const q=norm(tq.value.trim());if(!q){close();return}
    const tName=c=>norm(c.name)+" "+norm(window.t?window.t(c.name):c.name);
    const chs=CH.filter(c=>tName(c).includes(q)).slice(0,6);
    const seen=new Set(),pls=[];for(const a of list()){if(!a.uid||seen.has(a.uid)||!norm(a.pseudo).includes(q))continue;seen.add(a.uid);pls.push(a);if(pls.length>=4)break}
    let h="";
    if(chs.length)h+=`<p class="topres-h">Records</p>`+chs.map(c=>{const top=boardFor(c.id)[0];return `<a class="topres-i" href="#c-${esc(c.id)}"><span class="topres-ic">${icon(c)}</span><span class="topres-t"><b>${esc(c.name)}</b><small>${top?`Record du site : <span class="num">${esc(c.fmt(top.v))}</span> · <span class="notr">${esc(top.pseudo)}</span>`:"Aucun record : sois le premier !"}</small></span></a>`}).join("");
    if(pls.length)h+=`<p class="topres-h">Joueurs</p>`+pls.map(a=>`<a class="topres-i" href="#p-${esc(a.uid)}"><span class="topres-ic topres-av notr">${esc((a.pseudo||"?").slice(0,1).toUpperCase())}</span><span class="topres-t"><b class="notr">${esc(a.pseudo)}</b><small>Voir le profil</small></span></a>`).join("");
    if(!h)h=`<p class="topres-none">Aucun résultat.</p>`;
    h+=`<button type="button" class="topres-all" id="topAll">Voir tous les résultats dans Records →</button>`;
    tr.innerHTML=h;tr.hidden=false;tq.setAttribute("aria-expanded","true");$("topAll").onclick=goAll};
  tq.addEventListener("input",draw);tq.addEventListener("focus",draw);
  tq.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();goAll()}else if(e.key==="Escape"){close();tq.blur()}});
  tr.addEventListener("click",e=>{if(e.target.closest("a.topres-i")){close();tq.blur()}});
  document.addEventListener("pointerdown",e=>{if(!e.target.closest(".topsearch"))close()})}
let toastT; function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3600)}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!modal.hidden)closeVideo();else if(!arena.hidden)closeArena()}});

/* ================= create a record ================= */
const form=$("createForm"), openBtn=$("openCreate");
openBtn.onclick=()=>{form.hidden=!form.hidden;openBtn.setAttribute("aria-expanded",String(!form.hidden));if(!form.hidden)$("cName").focus()};
const topCreate=$("openCreateTop"); if(topCreate)topCreate.onclick=()=>{if(form.hidden)openBtn.click();form.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>$("cName").focus({preventScroll:true}),450)};
$("cCancel").onclick=()=>{form.hidden=true;openBtn.setAttribute("aria-expanded","false")};
const syncMode=()=>{const m=$("cMode").value;$("cWinWrap").hidden=m!=="count";$("cUnitWrap").hidden=m!=="count"};
$("cMode").onchange=syncMode; syncMode();
form.addEventListener("submit",async e=>{
  e.preventDefault(); const msg=$("cMsg");
  const name=$("cName").value.trim(), desc=$("cDesc").value.trim();
  if(name.length<4||desc.length<10){msg.textContent="Donne un nom (4 caractères min.) et des règles claires (10 caractères min.).";msg.className="msg bad";return}
  if(CH.some(c=>c.name.toLowerCase()===name.toLowerCase())){msg.textContent="Ce record existe déjà : cherche-le dans la liste.";msg.className="msg bad";return}
  const m=$("cMode").value;
  const it={id:"x-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,6),name,description:desc,mode:m,win:+$("cWin").value,unit:$("cUnit").value.trim()||"répétitions"};
  $("cSubmit").disabled=true; const ok=await DB.addChallenge(it); $("cSubmit").disabled=false;
  if(ok){form.reset();syncMode();form.hidden=true;openBtn.setAttribute("aria-expanded","false");msg.textContent="";toast("Record publié. À toi de poser le premier score !")}
  else{msg.textContent="La publication a échoué. Réessaie.";msg.className="msg bad"}
});

/* ================= admin ================= */
$("adminBtn").onclick=()=>{
  if(!live){toast("L'espace admin fonctionne une fois Supabase configuré.");return}
  if(isAdmin){location.href="admin.html";return}
  arena.hidden=false; document.body.style.overflow="hidden"; $("arenaTitle").textContent="Espace admin"; clearGame();
  stage.innerHTML=`<form class="login" id="lf"><input class="field" id="le" type="email" placeholder="E-mail administrateur" autocomplete="username" required>
    <input class="field" id="lp" type="password" placeholder="Mot de passe" autocomplete="current-password" required>
    <button class="btn solid" type="submit">Se connecter</button><p class="msg" id="lm"></p></form>`;
  $("lf").onsubmit=async ev=>{ev.preventDefault();const m=$("lm");m.textContent="Connexion…";
    try{const ok=await DB.adminLogin($("le").value.trim(),$("lp").value);
      if(ok){closeArena();location.href="admin.html"}
      else{m.textContent="Ce compte n'est pas administrateur.";m.className="msg bad"}}
    catch(err){m.textContent="Connexion refusée : "+(err.message||err);m.className="msg bad"}};
};

/* ================= arena ================= */
const arena=$("arena"), stage=$("stage");
let cleanup=[];
function clearGame(){cleanup.forEach(f=>{try{f()}catch(e){}});cleanup=[];stage.className="stage";stage.onpointerdown=null}
const later=(f,ms)=>{const id=setTimeout(f,ms);cleanup.push(()=>clearTimeout(id));return id};
function openArena(cid){
  const c=CHM[cid]; if(!c)return;
  arena.hidden=false; document.body.style.overflow="hidden";
  document.querySelectorAll(".short video").forEach(v=>v.pause());
  $("arenaTitle").textContent=c.name; practice=false; introSkip=false; track("open",{c:cid}); pushRecent(cid);
  arena.style.setProperty("--gh",pHue(cid)); const ai=$("arenaIco"); if(ai)ai.innerHTML=icon(c);
  if(c.kind==="vip"&&!isMember()){showLimit(c,"vip");return}
  if(c.kind==="web")GAMES[c.game||cid](c); else camIntro(c);
}
function closeArena(){ghostSel=null;clearGame();arena.hidden=true;document.body.style.overflow=""}
$("arenaClose").onclick=closeArena;
function remaining(cid){return isAdmin?Infinity:Math.max(0,LIMIT-((usage[cid]||{}).started||0))}
function renderCoins(){const el=$("coinCount");if(el)el.textContent=String(coins);const p=$("coinPill");if(p)p.hidden=!live}
function remainingText(cid){const r=remaining(cid);return r===Infinity?"Essais illimités (administrateur)":`Essais officiels restants aujourd'hui : ${r}/${LIMIT}`}
function showLimit(c,reason){
  clearGame(); track("limit",{c:c.id});
  const web=c.kind==="web", bon=daily?daily.bonus:0, can=bon>0||coins>=COIN_PRICE;
  stage.innerHTML=`<div class="result"><span class="eyebrow">Plus d'essais aujourd'hui</span><h2>Tu as utilisé tes ${LIMIT} essais sur « ${esc(c.name)} »</h2>
     <p class="hint">Tes essais gratuits reviennent demain à minuit. Avec tes pièces, tu peux rejouer tout de suite.</p>
     <p class="coinline big"><span class="coin-ic" aria-hidden="true"></span><span>Mes pièces :</span> <b class="num">${coins}</b></p>
     ${bon>0?`<p class="msg good"><span>Essais bonus :</span> <b class="num">${bon}</b></p>`:""}${can?"":`<p class="msg">Il te faut ${COIN_PRICE} pièces pour un essai en plus. Bats des records pour en gagner : +10 pour un record du site, +2 pour ton record perso.</p>`}
     <div class="row">${can?`<button class="btn solid gold" id="buyBtn">${bon>0?"Utiliser 1 essai bonus":`1 essai en plus · ${COIN_PRICE} pièces`}</button>`:""}${daily?`<button class="btn" type="button" data-invite="1">Inviter un ami : +5 essais</button>`:""}${web?`<button class="btn" id="pracBtn">S'entraîner sans enregistrer</button>`:""}</div></div>`;
  const pb=$("pracBtn"); if(pb)pb.onclick=()=>{practice=true;introSkip=true;GAMES[c.game||c.id](c)};
  const bb=$("buyBtn"); if(bb)bb.onclick=async()=>{bb.disabled=true;
    const r=await DB.startAttempt(c.id,true);
    if(!r.ok){if(r.reason==="coins"){toast("Pas assez de pièces.");showLimit(c,"limit")}else bb.disabled=false;return}
    prepaid=c.id; toast(r.used==="bonus"?`Essai bonus utilisé : il t'en reste ${r.bonus}`:`Essai acheté : il te reste ${coins} pièces`);
    if(web)GAMES[c.game||c.id](c); else camIntro(c)};
}
function intro(c,startLabel,onStart){
  if(introSkip){introSkip=false;return onStart()}
  clearGame(); const b=boardFor(c.id)[0], me=boardFor(c.id).find(r=>r.uid===myId);
  stage.innerHTML=`<div class="gintro">
    <div class="gart" aria-hidden="true"><span class="pglow"></span><span class="picon">${icon(c)}</span></div>
    <p class="hint">${esc(c.desc)}</p>
    <div class="gstats">
      ${c.wr?`<div class="gstat wr"><span>Record du monde</span><b class="num">${esc(c.fmt(c.wr.v))}</b><small>${esc(c.wr.who)}</small></div>`:""}
      <div class="gstat site"><span>Record du site</span><b class="num">${b?esc(c.fmt(b.v)):"—"}</b><small>${b?plink(b):"Sois le premier !"}</small></div>
      ${me?`<div class="gstat me"><span>Ton record</span><b class="num">${esc(c.fmt(me.v))}</b><small>${remaining(c.id)===Infinity?"":remaining(c.id)+"/"+LIMIT}</small></div>`:""}
    </div>
    <p class="gtries">${remainingText(c.id)}</p>
    <div class="row"><button class="btn solid big" id="startBtn">${PLAY} ${esc(startLabel)}</button>${remaining(c.id)!==Infinity?`<button class="btn ghost" id="pracBtn">S'entraîner (sans enregistrer)</button>`:""}</div></div>`;
  $("startBtn").onclick=async e=>{e.stopPropagation();const bt=$("startBtn");bt.disabled=true;
    if(!(await DB.ensureProfile())){bt.disabled=false;return}
    const r=await DB.startAttempt(c.id); if(!r.ok){if(r.reason!=="error")showLimit(c,r.reason);else bt.disabled=false;return}
    practice=false; onStart()};
  const pb=$("pracBtn"); if(pb)pb.onclick=e=>{e.stopPropagation();practice=true;onStart()};
  $("startBtn").focus(); ghostPicker(c);
}
function confetti(cols){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const cv=document.createElement("canvas");cv.className="confetti";const r=stage.getBoundingClientRect();cv.width=r.width;cv.height=r.height;stage.appendChild(cv);
  const g=cv.getContext("2d"),P=[];for(let i=0;i<90;i++)P.push({x:r.width/2,y:r.height*.35,vx:(Math.random()-.5)*620,vy:-Math.random()*520-120,a:Math.random()*6,va:(Math.random()-.5)*12,s:4+Math.random()*5,c:cols[i%cols.length]});
  let last=performance.now(),tt=0;const f=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;tt+=dt;g.clearRect(0,0,cv.width,cv.height);
    for(const p of P){p.vy+=900*dt;p.vx*=.99;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=Math.max(0,1-tt/2.4);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore()}
    if(tt<2.5&&cv.isConnected)requestAnimationFrame(f);else cv.remove()};requestAnimationFrame(f);
}
function makeParts(){const a=[];return {
  add(x,y,vx,vy,life,col,size){if(a.length<500)a.push({x,y,vx,vy,life,max:life,col,size:size||3})},
  burst(x,y,n,sp,col,life,size){for(let i=0;i<n;i++){const an=Math.random()*6.283,v=sp*(.3+Math.random()*.7);this.add(x,y,Math.cos(an)*v,Math.sin(an)*v,(life||.6)*(.6+Math.random()*.6),col,size)}},
  draw(g,dt,ox,oy,grav){ox=ox||0;oy=oy||0;for(let i=a.length-1;i>=0;i--){const p=a[i];p.life-=dt;if(p.life<=0){a.splice(i,1);continue}
    p.vy+=(grav||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const k=p.life/p.max;g.globalAlpha=k;if(p.size>6){puff(g,p.x-ox,p.y-oy,p.size*(2.6-k*1.2),p.col);continue}
    g.fillStyle=p.col;g.beginPath();g.arc(p.x-ox,p.y-oy,p.size*(.4+.6*k),0,7);g.fill()}g.globalAlpha=1}}}
function compare(c,v){
  const board=boardFor(c.id), rec=board[0], mine=board.find(r=>r.uid===myId);
  return {rec,isRec:!rec||isBetter(c,v,rec.v),isPB:!mine||isBetter(c,v,mine.v),rank:board.filter(r=>r.uid!==myId&&isBetter(c,r.v,v)).length+1,
    beatsWR:c.wr?(c.better==="low"?v<c.wr.v:v>c.wr.v):false};
}
function pseudoField(){return pseudoIn.value.trim()?"":`<input id="pseudo2" class="field" maxlength="24" placeholder="Ton pseudo">`}
function takePseudo(msgEl){const p2=$("pseudo2");if(!p2)return true;const n=p2.value.trim().slice(0,24);
  if(!n){p2.focus();msgEl.textContent="Choisis d'abord un pseudo.";msgEl.className="msg bad";return false}
  pseudoIn.value=n;lsSet("wur_pseudo",n);return true}
function finish(c,v,extra){
  clearGame(); const k=compare(c,v); track("finish",{c:c.id,v:+v,p:practice});
  stage.innerHTML=`<div class="result gres ${k.isRec?"isrec":k.isPB?"ispb":""}">
    <div class="gart sm" aria-hidden="true"><span class="pglow"></span><span class="picon">${icon(c)}</span></div>
    <span class="gbadge">${k.isRec?"Nouveau record du site !":k.isPB?"Record personnel !":"Ton score"}</span>
    <div class="mega ${k.isRec?"gold":""}">${esc(c.fmt(v))}</div>
    ${extra?`<p class="msg">${extra}</p>`:""}${ghostExtra(c,v)}
    ${c.wr?`<p class="msg">${k.beatsWR?"Mieux que le record du monde officiel ! (non homologué)":"Record du monde : "+esc(c.fmt(c.wr.v))}</p>`:""}
    ${k.rec&&!k.isRec?`<p class="msg">Record du site : ${esc(c.fmt(k.rec.v))} par ${plink(k.rec)} · tu serais ${k.rank}<sup>e</sup></p>`:""}
    ${practice?"":pseudoField()}
    <div class="row">${practice?"":`<button class="btn solid" id="saveBtn">Enregistrer ma tentative</button>`}<button class="btn" id="againBtn">Rejouer</button></div>
    <p class="msg" id="saveMsg">${practice?"Mode entraînement : ce score n'est pas enregistré.":pseudoIn.value.trim()?"Enregistrée sous « "+esc(pseudoIn.value.trim())+" ».":"Ajoute un pseudo pour apparaître au classement."}</p>
    <p class="msg">${remainingText(c.id)}</p></div>`;
  if(k.isRec||k.isPB)confetti(k.isRec?["#ffc94a","#ff4fd8","#5fd0ff","#5ee6a8"]:["#5fd0ff","#b04cff","#ffffff"]);
  if(practice){$("againBtn").onclick=()=>{introSkip=remaining(c.id)===0;GAMES[c.game||c.id](c)};return}
  $("againBtn").onclick=()=>GAMES[c.game||c.id](c);
  const sb_=$("saveBtn"), m=$("saveMsg");
  sb_.onclick=async()=>{ if(!takePseudo(m))return; sb_.disabled=true;sb_.textContent="Enregistrement…";
    if(await DB.addAttempt({c:c.id,v:Math.round(v*1000)/1000,status:"auto"})){sb_.textContent="Enregistrée";
      const mine=list().filter(x=>x.uid===myId&&x.c===c.id).sort((x,y)=>y.t-x.t)[0];
      if(mine&&!$("shareBtn")){const b=document.createElement("button");b.className="btn solid gold";b.id="shareBtn";b.textContent="Partager mon score";b.onclick=()=>openShareCard(mine);sb_.after(b)}m.textContent=k.isRec?"Tu détiens le record du site.":"Ta tentative est dans le classement.";m.className="msg good"}
    else{sb_.disabled=false;sb_.textContent="Enregistrer ma tentative";m.className="msg bad";m.textContent="L'enregistrement a échoué. Réessaie."}};
}

/* ================= live camera challenge ================= */
const CODE_CHARS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function newCode(){const a=new Uint32Array(6);crypto.getRandomValues(a);return "W-"+Array.from(a,x=>CODE_CHARS[x%CODE_CHARS.length]).join("")}
function pickMime(){
  const o=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm","video/mp4"];
  for(const m of o){try{if(MediaRecorder.isTypeSupported(m))return m}catch(e){}} return "";
}
function camIntro(c){
  clearGame(); stage.classList.add("top");
  const what=c.mode==="count"?`le plus de ${esc(c.unit)} en ${c.win} secondes`:c.mode==="time"?"le temps le plus court":"tenir le plus longtemps possible";
  const b=boardFor(c.id)[0];
  stage.innerHTML=`<p class="hint">${esc(c.desc)}</p>
    <div class="row">${c.wr?`<span class="badge wr">Monde : ${esc(c.fmt(c.wr.v))} · ${esc(c.wr.who)}</span>`:""}${b?`<span class="badge">Site : ${esc(c.fmt(b.v))} · ${plink(b)}</span>`:""}</div>
    ${c.wr&&c.wr.video?`<button class="wrlink" style="background:none;border:0;cursor:pointer" data-watch="${esc(c.id)}">${PLAY}Regarder le record du monde avant de te lancer</button>`:""}
    <ol class="steps">
      <li><span class="n">1</span><span><b>Autorise la caméra</b> et place-toi pour qu'on te voie en entier. Objectif : ${what}.</span></li>
      <li><span class="n">2</span><span><b>Lance l'enregistrement</b> : un compte à rebours de 3 secondes démarre, puis le chrono tourne. Le code de ta tentative et le chrono sont incrustés dans la vidéo.</span></li>
      <li><span class="n">3</span><span>${c.mode==="count"?`<b>L'enregistrement s'arrête seul</b> après ${c.win} secondes. Indique ensuite ton total.`:`<b>Appuie sur STOP</b> dès que tu as fini${c.mode==="hold"?" ou que tu lâches":""}.`}</span></li>
      <li><span class="n">4</span><span><b>Envoie ta vidéo</b>. Elle entre au classement une fois vérifiée.</span></li>
    </ol>
    ${pseudoField()}
    <div class="consent">
      <label class="check"><input type="checkbox" id="cs1"> J'ai 15 ans ou plus, ou un parent m'a donné son accord pour publier cette vidéo.</label>
      <label class="check"><input type="checkbox" id="cs2"> J'accepte que ma vidéo soit visible publiquement sur ce site. Je peux la supprimer à tout moment depuis mon profil. <a href="#legal" target="_blank">En savoir plus</a></label>
    </div>
    <button class="btn solid" id="camOn" disabled>Ouvrir la caméra</button><p class="msg bad" id="camErr"></p>`;
  const syncCs=()=>{$("camOn").disabled=!($("cs1").checked&&$("cs2").checked)};$("cs1").onchange=syncCs;$("cs2").onchange=syncCs;
  $("camOn").onclick=async()=>{
    const m=$("camErr"); if(!takePseudo(m))return;
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==="undefined"){m.textContent="Ton navigateur ne permet pas de filmer depuis une page web. Essaie avec Chrome, Safari ou Firefox à jour.";return}
    if(!(await DB.ensureProfile())){m.textContent="Choisis un pseudo disponible pour continuer.";return}
    consentAt=new Date().toISOString();
    camRun(c,"user");
  };
}
let consentAt=null;
async function camRun(c,facing){
  clearGame(); stage.classList.add("top");
  let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:1280},height:{ideal:720}},audio:true})}
  catch(e){stage.innerHTML=`<p class="msg bad">Accès à la caméra refusé ou impossible (${esc(e.name||"erreur")}). Autorise la caméra et le micro pour ce site dans les réglages du navigateur, puis réessaie.</p><button class="btn" id="rb">Réessayer</button>`;$("rb").onclick=()=>camIntro(c);return}
  cleanup.push(()=>stream.getTracks().forEach(t=>t.stop()));
  const code=newCode();
  const v=document.createElement("video"); v.srcObject=stream; v.muted=true; v.playsInline=true; await v.play().catch(()=>{});
  await new Promise(r=>{if(v.videoWidth)r();else v.onloadedmetadata=r});
  const vw=v.videoWidth||1280, vh=v.videoHeight||720, sc=Math.min(1,960/Math.max(vw,vh));
  const W=Math.round(vw*sc/2)*2, H=Math.round(vh*sc/2)*2;
  stage.innerHTML=`<div class="cam"><canvas id="cc"></canvas><span class="rec" id="recTag" hidden>● REC</span><div class="count3" id="c3" hidden></div></div>
    <div class="row" id="ctl"><button class="btn solid" id="go">Lancer l'enregistrement</button><button class="btn ghost" id="flip">Changer de caméra</button></div>
    <p class="msg">Code de cette tentative : <b class="num">${code}</b></p>`;
  const cv=$("cc"); cv.width=W; cv.height=H; const g=cv.getContext("2d");
  const state={phase:"preview",t0:0,tEnd:0,elapsed:0};
  const F=Math.max(14,Math.round(H/20));
  const mirror=facing==="user";
  function draw(){
    if(mirror){g.save();g.translate(W,0);g.scale(-1,1);g.drawImage(v,0,0,W,H);g.restore()}else g.drawImage(v,0,0,W,H);
    const now=performance.now();
    let el=0; if(state.phase==="run")el=(now-state.t0)/1000; else if(state.phase==="done"||state.phase==="tail")el=state.elapsed;
    g.fillStyle="rgba(5,2,10,.72)"; g.fillRect(0,0,W,F*2.2); g.fillRect(0,H-F*3.4,W,F*3.4);
    g.textBaseline="middle"; g.shadowColor="#b04cff"; g.shadowBlur=F*.6;
    g.fillStyle="#efe7fb"; g.font=`700 ${F*.9}px "Chakra Petch",sans-serif`; g.textAlign="left"; g.fillText("WorldUltimateRecords · "+T(c.name),F*.6,F*1.1);
    g.textAlign="right"; g.font=`700 ${F}px "JetBrains Mono",monospace`; g.fillStyle="#fff"; g.fillText(code,W-F*.6,F*1.1);
    const d=new Date(); g.font=`500 ${F*.6}px "JetBrains Mono",monospace`; g.fillStyle="#d8cdea"; g.fillText(d.toLocaleDateString(LOCALE())+" "+d.toLocaleTimeString(LOCALE()),W-F*.6,H-F*.7);
    let txt,lbl,fin=state.phase==="done"||state.phase==="tail";
    if(c.mode==="count"){const rem=Math.max(0,c.win-el);txt=rem.toFixed(2);lbl=fin?"TERMINÉ":state.phase==="run"?"TEMPS RESTANT":"PRÊT"}
    else if(c.mode==="time"){txt=el.toFixed(2)+" s";lbl=fin?"ARRIVÉE":state.phase==="run"?"CHRONO":"PRÊT"}
    else{const m=Math.floor(el/60),s=el%60;txt=String(m).padStart(2,"0")+":"+s.toFixed(1).padStart(4,"0");lbl=fin?"FIN":state.phase==="run"?"TENUE":"PRÊT"}
    g.textAlign="left"; g.font=`700 ${F*.7}px "Chakra Petch",sans-serif`; g.fillStyle=fin?"#ffc94a":"#b04cff"; g.fillText(T(lbl),F*.6,H-F*2.5);
    g.font=`700 ${F*1.8}px "JetBrains Mono",monospace`; g.fillStyle=fin?"#ffc94a":"#fff"; g.fillText(txt,F*.6,H-F*1.15);
    g.shadowBlur=0;
    if(state.phase==="run"&&c.mode==="count"&&el>=c.win)endRun();
  }
  let raf; const loop=()=>{draw();raf=requestAnimationFrame(loop)}; loop(); cleanup.push(()=>cancelAnimationFrame(raf));
  // keep drawing when tab is backgrounded (rAF pauses): fallback timer
  const iv=setInterval(()=>{if(document.hidden)draw()},100); cleanup.push(()=>clearInterval(iv));
  $("flip").onclick=()=>camRun(c,facing==="user"?"environment":"user");
  let rec=null, chunks=[], mime="";
  function endRun(){
    if(state.phase!=="run")return;
    state.elapsed=(performance.now()-state.t0)/1000; if(c.mode==="count")state.elapsed=c.win;
    state.phase="tail"; $("ctl").innerHTML=`<p class="msg">Fin de l'enregistrement…</p>`;
    later(()=>{state.phase="done";if(rec&&rec.state!=="inactive")rec.stop()},2000);
  }
  $("go").onclick=async()=>{
    $("go").disabled=true;
    const st=await DB.startAttempt(c.id);
    if(!st.ok){if(st.reason==="error"){$("go").disabled=false;return}showLimit(c,st.reason);return}
    const out=cv.captureStream(30); stream.getAudioTracks().forEach(t=>out.addTrack(t));
    mime=pickMime();
    const bps=c.mode==="hold"?350000:1200000;
    try{rec=new MediaRecorder(out,mime?{mimeType:mime,videoBitsPerSecond:bps,audioBitsPerSecond:64000}:{videoBitsPerSecond:bps})}
    catch(e){toast("Enregistrement impossible sur ce navigateur.");return}
    chunks=[]; rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    rec.onstop=()=>{const type=(rec.mimeType||mime||"video/webm").split(";")[0];review(c,new Blob(chunks,{type}),type,code,state.elapsed)};
    cleanup.push(()=>{if(rec&&rec.state!=="inactive"){rec.onstop=null;rec.stop()}});
    rec.start(1000); $("recTag").hidden=false; $("flip").remove();
    $("ctl").innerHTML=`<p class="msg">Prépare-toi…</p>`;
    const c3=$("c3"); c3.hidden=false; let n=3; c3.textContent=n;
    const tick=()=>{n--; if(n>0){c3.textContent=n;later(tick,1000)} else {c3.hidden=true; state.phase="run"; state.t0=performance.now();
      $("ctl").innerHTML=c.mode==="count"?`<p class="msg">C'est parti ! Arrêt automatique après ${c.win} secondes.</p>`:`<button class="btn solid bigstop" id="stopBtn">STOP</button>`;
      if($("stopBtn"))$("stopBtn").onclick=endRun;
      if(c.mode==="hold"){const maxMs=25*60*1000;later(()=>{if(state.phase==="run"){toast("Durée maximale de vidéo atteinte (25 min).");endRun()}},maxMs)}
    }};
    later(tick,1000);
  };
}
function review(c,blob,type,code,elapsed){
  clearGame(); stage.classList.add("top");
  const url=URL.createObjectURL(blob);
  const ext=type.includes("mp4")?"mp4":"webm";
  stage.innerHTML=`<p class="eyebrow">Ta tentative</p>
    <video src="${url}" controls playsinline style="width:100%;max-width:520px;max-height:46vh;border-radius:12px;background:#000"></video>
    ${c.mode==="count"?`<label class="msg" for="cnt">Combien de ${esc(c.unit)} as-tu faits en ${c.win} s ?</label><input id="cnt" class="field" type="number" min="1" max="100000" inputmode="numeric" style="max-width:200px">`
      :`<div class="mega">${esc(c.fmt(elapsed))}</div>`}
    <div class="row"><button class="btn solid" id="send">Envoyer pour vérification</button><button class="btn" id="redo">Recommencer</button></div>
    <p class="msg" id="sm">${(blob.size/1048576).toFixed(1)} Mo · code ${code}</p>`;
  $("redo").onclick=()=>{URL.revokeObjectURL(url);camIntro(c)};
  $("send").onclick=async()=>{
    const m=$("sm"); let value=elapsed;
    if(c.mode==="count"){value=Math.round(+$("cnt").value);if(!(value>0)){m.textContent="Indique ton total.";m.className="msg bad";return}}
    if(blob.size>48*1048576){m.textContent="Vidéo trop lourde (plus de 48 Mo). Recommence avec une tentative plus courte.";m.className="msg bad";return}
    $("send").disabled=true; m.className="msg"; m.textContent="Envoi de la vidéo…";
    try{
      const up=await DB.uploadVideo(blob,ext);
      const ok=await DB.addAttempt({c:c.id,v:Math.round(value*1000)/1000,status:"pending",path:up.path,localUrl:up.localUrl,code,consent:consentAt||new Date().toISOString()});
      if(!ok)throw new Error("score non enregistré");
      const k=compare(c,value);
      clearGame();
      stage.innerHTML=`<div class="result"><span class="eyebrow">Tentative envoyée</span><div class="mega">${esc(c.fmt(value))}</div>
        ${c.wr?`<p class="msg">${k.beatsWR?"Mieux que le record du monde officiel ! Contacte Guinness World Records pour une homologation.":"Record du monde : "+esc(c.fmt(c.wr.v))}</p>`:""}
        <p class="msg good">Elle apparaîtra au classement dès qu'elle sera validée.</p>
        <div class="row"><button class="btn solid gold" id="shareBtn">Partager mon score</button><button class="btn" id="again">Nouvelle tentative</button></div>
        <p class="msg">Une fois ta vidéo validée, tu pourras créer ton Short depuis ton profil.</p></div>`;
      $("again").onclick=()=>camIntro(c);
      $("shareBtn").onclick=()=>{const mine=list().filter(x=>x.uid===myId&&x.c===c.id).sort((x,y)=>y.t-x.t)[0];if(mine)openShareCard(mine)};
    }catch(e){$("send").disabled=false;m.textContent="Envoi impossible : "+(e.message||e)+". Réessaie.";m.className="msg bad"}
  };
}

/* ================= browser games ================= */
function gameCanvas(w,h,st){const k=LITE?1:Math.min(2,Math.max(1.5,window.devicePixelRatio||1));return `<canvas id="cv" class="gamecv" width="${Math.round(w*k)}" height="${Math.round(h*k)}" data-k="${k}" style="max-width:min(100%,${w}px);${st||""}"></canvas>`}
function cvPoint(cv,e){const r=cv.getBoundingClientRect();const k=+cv.dataset.k||1;return {x:(e.clientX-r.left)*cv.width/k/r.width,y:(e.clientY-r.top)*cv.height/k/r.height}}
let AC=null;
function ac(){if(!AC){const A=window.AudioContext||window.webkitAudioContext;if(A)AC=new A()}if(AC&&AC.state==="suspended")AC.resume();return AC}
function tone(f,dur,at,type,vol){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),v=vol||.25;o.type=type||"sine";o.frequency.value=f;o.connect(g);g.connect(a.destination);
  const t=Math.max(a.currentTime,at||0);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.setValueAtTime(v,t+Math.max(.02,dur-.03));g.gain.linearRampToValueAtTime(0,t+dur);o.start(t);o.stop(t+dur+.02)}
const GAMES={
  mental(c){
    const D=(c.p&&c.p.secs)||30;
    intro(c,"Commencer",()=>{
      clearGame(); let ok=0,ans=0,start=0,iv;
      const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
      const next=()=>{const t=rnd(0,2);let a,b,q;
        if(t===0){a=rnd(2,60);b=rnd(2,60);ans=a+b;q=a+" + "+b}
        else if(t===1){a=rnd(10,99);b=rnd(2,a);ans=a-b;q=a+" − "+b}
        else{a=rnd(2,12);b=rnd(2,12);ans=a*b;q=a+" × "+b}
        $("mq").textContent=q+" = ?";$("mi").value=""};
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:36px">${fr(D,2)}</div><div class="mega num" id="mq">…</div>
        <input id="mi" class="typeIn num" type="text" inputmode="numeric" autocomplete="off" aria-label="Ta réponse" style="max-width:220px;text-align:center;font-size:28px">
        <p class="msg"><span class="num" id="mc">0</span> bonne(s) réponse(s). La réponse est validée dès qu'elle est juste.</p>`;
      next(); const inp=$("mi"); inp.focus();
      inp.addEventListener("input",()=>{
        if(!start){start=performance.now();iv=setInterval(()=>{const r=Math.max(0,D-(performance.now()-start)/1000);$("tm").textContent=fr(r,2);
          if(r<=0){clearInterval(iv);inp.disabled=true;later(()=>finish(c,ok),300)}},50);cleanup.push(()=>clearInterval(iv))}
        if(inp.value.trim()!==""&&+inp.value===ans){ok++;$("mc").textContent=ok;next()}
      });
    });
  },
  stroop(c){
    const COLS=[["ROUGE","#ff4d6d"],["BLEU","#4d8dff"],["VERT","#3ddc84"],["JAUNE","#ffd23f"],["VIOLET","#b04cff"]];
    const D=(c.p&&c.p.secs)||30;
    intro(c,"Commencer",()=>{
      clearGame(); let score=0,ink=0,start=0,iv,done=false;
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:36px">${fr(D,2)}</div><div class="mega" id="sw" style="font-family:var(--display)">…</div>
        <div class="row" id="sb">${COLS.map((k,i)=>`<button class="btn" data-ink="${i}" style="border-color:${k[1]};min-width:96px">${k[0].charAt(0)+k[0].slice(1).toLowerCase()}</button>`).join("")}</div>
        <p class="msg">Score : <span class="num" id="sc">0</span> · clique la couleur de l'encre</p>`;
      const next=()=>{const w=Math.floor(Math.random()*5);do{ink=Math.floor(Math.random()*5)}while(ink===w&&Math.random()<.85);
        const el=$("sw");el.textContent=COLS[w][0];el.style.color=COLS[ink][1];el.style.textShadow="0 0 18px "+COLS[ink][1]};
      next();
      $("sb").addEventListener("click",e=>{const b=e.target.closest("[data-ink]");if(!b||done)return;
        if(!start){start=performance.now();iv=setInterval(()=>{const r=Math.max(0,D-(performance.now()-start)/1000);$("tm").textContent=fr(r,2);
          if(r<=0){clearInterval(iv);done=true;later(()=>finish(c,Math.max(0,score)),300)}},50);cleanup.push(()=>clearInterval(iv))}
        score+=(+b.dataset.ink===ink)?1:-1;$("sc").textContent=score;next()});
    });
  },
  alphabet(c){
    const A="abcdefghijklmnopqrstuvwxyz";
    intro(c,"Commencer",()=>{
      clearGame(); let start=0,iv;
      stage.innerHTML=`<div class="typing-target num notr" id="tt" style="letter-spacing:.12em;text-align:center"></div><input id="ti" class="typeIn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Tape l'alphabet"><div class="mega num" style="font-size:36px" id="tm">0,00 s</div><p class="msg">Le chrono démarre à la première lettre. Une faute remet la saisie à zéro.</p>`;
      const tt=$("tt"),inp=$("ti"),tm=$("tm");
      const paint=n=>{tt.innerHTML=`<span class="ok">${A.slice(0,n)}</span><span class="rest">${A.slice(n)}</span>`};paint(0);inp.focus();
      inp.addEventListener("paste",e=>{e.preventDefault();toast("Le copier-coller n'est pas autorisé.")});
      inp.addEventListener("input",()=>{
        const val=inp.value.toLowerCase().replace(/\s/g,"");
        if(!A.startsWith(val)){inp.value="";paint(0);toast("Faute : recommence à a");return}
        if(!start&&val.length){start=performance.now();iv=setInterval(()=>tm.textContent=fr((performance.now()-start)/1000,2)+" s",30);cleanup.push(()=>clearInterval(iv))}
        paint(val.length);
        if(val===A){clearInterval(iv);finish(c,(performance.now()-start)/1000)}
      });
    });
  },
  reaction(c){
    intro(c,"Commencer",()=>{
      const times=[],K=(c.p&&c.p.k)||3;
      const round=()=>{
        clearGame(); stage.classList.add("wait");
        stage.innerHTML=`<div class="mega" style="font-size:40px">Attends…</div><p class="hint">Essai ${times.length+1} sur ${K}. Clique dès que l'écran devient violet.</p>`;
        let go=0;
        later(()=>{stage.classList.remove("wait");stage.classList.add("go");stage.innerHTML=`<div class="mega">CLIQUE !</div>`;go=performance.now()},1400+Math.random()*2600);
        stage.onpointerdown=()=>{
          if(!go){clearGame();stage.innerHTML=`<div class="mega" style="font-size:40px;color:var(--bad)">Trop tôt</div><p class="hint">Attends que l'écran devienne violet.</p><button class="btn" id="rt">Reprendre cet essai</button>`;$("rt").onclick=round;return}
          const ms=performance.now()-go; times.push(ms); clearGame();
          if(times.length<K){stage.innerHTML=`<div class="mega">${Math.round(ms)} ms</div><button class="btn solid" id="nx">Essai suivant</button>`;$("nx").onclick=round}
          else finish(c,times.reduce((a,b)=>a+b,0)/K,"Essais : "+times.map(t=>Math.round(t)+" ms").join(" · "));
        };
      };
      round();
    });
  },
  clicks(c){
    const D=(c.p&&c.p.secs)||10;
    intro(c,"Prêt",()=>{
      clearGame(); let n=0,start=0,iv;
      stage.innerHTML=`<div class="mega num" id="tm">${D.toFixed(2)}</div><button class="clickbtn" id="cb">Clique pour démarrer</button><div class="msg"><span class="num" id="cn">0</span> clics</div>`;
      const cb=$("cb"),tm=$("tm"),cn=$("cn");
      cb.onpointerdown=e=>{e.preventDefault();
        if(!start){start=performance.now();cb.textContent="CLIQUE !";
          iv=setInterval(()=>{const r=Math.max(0,D-(performance.now()-start)/1000);tm.textContent=r.toFixed(2);if(r<=0){clearInterval(iv);cb.disabled=true;later(()=>finish(c,n,fr(n/D,1)+" clics par seconde"),300)}},30);
          cleanup.push(()=>clearInterval(iv))}
        if(performance.now()-start<D*1000){n++;cn.textContent=n}};
    });
  },
  typing(c){
    const S=(c.p&&c.p.text)||"A record is never broken by chance, it is prepared every single day.";
    intro(c,"Commencer",()=>{
      clearGame(); let start=0,iv;
      stage.innerHTML=`<div class="typing-target notr" id="tt"></div><input id="ti" class="typeIn" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Recopie la phrase"><div class="mega num" style="font-size:36px" id="tm">0,00 s</div>`;
      const tt=$("tt"),inp=$("ti"),tm=$("tm");
      const paint=v=>{let i=0;while(i<v.length&&v[i]===S[i])i++;
        tt.innerHTML=`<span class="ok">${esc(S.slice(0,i))}</span>${v.length>i?`<span class="ko">${esc(S.slice(i,Math.min(v.length,S.length))||" ")}</span>`:""}<span class="rest">${esc(S.slice(Math.max(i,v.length)))}</span>`};
      paint("");inp.focus();
      inp.addEventListener("paste",e=>{e.preventDefault();toast("Le copier-coller n'est pas autorisé.")});
      inp.addEventListener("input",()=>{
        if(!start){start=performance.now();iv=setInterval(()=>tm.textContent=fr((performance.now()-start)/1000,2)+" s",50);cleanup.push(()=>clearInterval(iv))}
        paint(inp.value);
        if(inp.value===S){clearInterval(iv);const s=(performance.now()-start)/1000;finish(c,s,Math.round(S.length/5/(s/60))+" mots par minute")}
      });
    });
  },
  memory(c){
    intro(c,"Commencer",()=>{
      clearGame(); const seq=[]; let pos=0,accept=false;
      stage.innerHTML=`<div class="msg" id="lv">Niveau 1</div><div class="pads">${Array.from({length:9},(_,i)=>`<button class="pad" data-p="${i}" aria-label="Case ${i+1}"></button>`).join("")}</div><div class="msg" id="st">Regarde bien…</div>`;
      const pads=[...stage.querySelectorAll(".pad")],lv=$("lv"),st=$("st");
      const flash=(i,ms)=>{pads[i].classList.add("lit");later(()=>pads[i].classList.remove("lit"),ms)};
      const next=()=>{seq.push(Math.floor(Math.random()*9));pos=0;accept=false;lv.textContent="Niveau "+seq.length;st.textContent="Regarde bien…";
        const sp=Math.max(260,620-seq.length*25);
        seq.forEach((p,k)=>later(()=>flash(p,sp*.7),600+k*sp));
        later(()=>{accept=true;st.textContent="À toi : reproduis la séquence"},600+seq.length*sp)};
      pads.forEach(pd=>pd.onpointerdown=e=>{e.preventDefault();if(!accept)return;const i=+pd.dataset.p;flash(i,160);
        if(i!==seq[pos]){accept=false;pd.style.background="var(--bad)";later(()=>finish(c,seq.length-1,"Erreur au niveau "+seq.length),500);return}
        pos++;if(pos===seq.length){accept=false;st.textContent="Bravo !";later(next,650)}});
      next();
    });
  },
  aim(c){
    intro(c,"Commencer",()=>{
      clearGame(); let hit=0,miss=0,start=0; const N=(c.p&&c.p.n)||20;
      stage.innerHTML=`<div class="msg" style="position:absolute;top:12px;left:0;right:0;pointer-events:none"><span class="num" id="cnt">0</span> / ${N} · ratés <span class="num" id="ms">0</span></div>`;
      const place=()=>{const old=stage.querySelector(".target");if(old)old.remove();
        const r=stage.getBoundingClientRect(),b=document.createElement("button");b.className="target";b.setAttribute("aria-label","Cible");
        b.style.left=(40+Math.random()*(r.width-80))+"px";b.style.top=(60+Math.random()*(r.height-100))+"px";
        b.onpointerdown=e=>{e.stopPropagation();e.preventDefault();if(!start)start=performance.now();hit++;$("cnt").textContent=hit;
          if(hit>=N){finish(c,(performance.now()-start)/1000+miss*.5,miss?miss+" raté(s), +"+fr(miss*.5,1)+" s":"Aucun raté")}else place()};
        stage.appendChild(b)};
      stage.onpointerdown=()=>{if(start){miss++;$("ms").textContent=miss}};
      place();
    });
  },
  chrono(c){
    const T=(c.p&&c.p.t)||10,H=(c.p&&c.p.hide)||3;
    intro(c,"Lancer le chrono",()=>{
      clearGame(); const start=performance.now(); let iv;
      stage.innerHTML=`<div class="mega num" id="tm">0.000</div><p class="hint">Le chrono disparaît après ${H} secondes. Arrête-le pile à ${fr(T,3)}.</p><button class="btn solid" id="stop" style="font-size:20px;padding:16px 34px">STOP</button>`;
      const tm=$("tm");
      iv=setInterval(()=>{const s=(performance.now()-start)/1000;tm.textContent=s<H?s.toFixed(3):"?.???"},16);cleanup.push(()=>clearInterval(iv));
      $("stop").onclick=()=>{const s=(performance.now()-start)/1000;clearInterval(iv);finish(c,Math.abs(s-T)*1000,"Arrêté à "+fr(s,3)+" s")};
      $("stop").focus();
    });
  },
  steady(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const W=700,H=360,HW=17,N=700,pts=[];
      for(let i=0;i<=N;i++){const t=i/N;pts.push([40+t*620,180+105*Math.sin(t*Math.PI*3)+38*Math.sin(t*Math.PI*8+.7)])}
      const S=pts[0],E=pts[N];
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:32px">${fr(0,2)} s</div>${gameCanvas(W,H)}<p class="msg" id="st">Pose le doigt ou la souris sur le point vert, puis glisse jusqu'au point doré.</p>`;
      const cv=$("cv"),g=gctx(cv),tm=$("tm"),st=$("st");
      let run=false,t0=0,iv,trail=[],hurt=0;
      const draw=()=>{g.clearRect(0,0,W,H);g.lineCap="round";g.lineJoin="round";
        const path=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))};
        path();g.strokeStyle=hurt?"#ff6b8a":"#b04cff";g.lineWidth=HW*2+6;g.shadowColor=g.strokeStyle;g.shadowBlur=18;g.stroke();g.shadowBlur=0;
        path();g.strokeStyle="#1a1029";g.lineWidth=HW*2;g.stroke();
        if(trail.length>1){g.beginPath();trail.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.strokeStyle="rgba(255,255,255,.75)";g.lineWidth=3;g.stroke()}
        g.fillStyle="#5ee6a8";g.beginPath();g.arc(S[0],S[1],13,0,7);g.fill();
        g.fillStyle="#ffc94a";g.beginPath();g.arc(E[0],E[1],13,0,7);g.fill()};
      const inside=p=>{let m=1e9;for(let i=0;i<=N;i+=2){const dx=pts[i][0]-p.x,dy=pts[i][1]-p.y,d=dx*dx+dy*dy;if(d<m)m=d}return Math.sqrt(m)<=HW};
      const fail=msg=>{run=false;clearInterval(iv);trail=[];hurt=1;draw();st.textContent=msg;st.className="msg bad";tm.textContent=fr(0,2)+" s";
        later(()=>{hurt=0;draw()},350)};
      draw();
      cv.onpointerdown=e=>{e.preventDefault();const p=cvPoint(cv,e);
        if(Math.hypot(p.x-S[0],p.y-S[1])>20)return;
        try{cv.setPointerCapture(e.pointerId)}catch(_){}
        run=true;t0=performance.now();trail=[p];st.textContent="Vas-y, sans toucher les bords !";st.className="msg";
        clearInterval(iv);iv=setInterval(()=>{tm.textContent=fr((performance.now()-t0)/1000,2)+" s"},40);cleanup.push(()=>clearInterval(iv))};
      cv.onpointermove=e=>{if(!run)return;const p=cvPoint(cv,e);trail.push(p);
        if(!inside(p)){fail("Sorti ! Retourne au point vert pour recommencer.");return}
        if(Math.hypot(p.x-E[0],p.y-E[1])<HW){run=false;clearInterval(iv);finish(c,(performance.now()-t0)/1000);return}
        draw()};
      const up=()=>{if(run)fail("Tu as lâché ! Retourne au point vert pour recommencer.")};
      cv.onpointerup=up;cv.onpointercancel=up;
    });
  },
  alternate(c){
    const D=(c.p&&c.p.secs)||10;
    intro(c,"Commencer",()=>{
      clearGame(); let n=0,last=-1,start=0,iv,done=false;
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:36px">${fr(D,2)}</div>
        <div class="altrow"><button class="altbtn" data-s="0">◀</button><button class="altbtn" data-s="1">▶</button></div>
        <div class="msg"><span class="num" id="cn">0</span> touches · alterne gauche et droite</div>`;
      stage.querySelectorAll(".altbtn").forEach(b=>b.onpointerdown=e=>{e.preventDefault();if(done)return;const s=+b.dataset.s;
        if(!start){start=performance.now();iv=setInterval(()=>{const r=Math.max(0,D-(performance.now()-start)/1000);$("tm").textContent=fr(r,2);
          if(r<=0){clearInterval(iv);done=true;later(()=>finish(c,n),300)}},30);cleanup.push(()=>clearInterval(iv))}
        if(s!==last){n++;last=s;$("cn").textContent=n;b.classList.add("hit");later(()=>b.classList.remove("hit"),80)}
        else{b.classList.add("miss");later(()=>b.classList.remove("miss"),150)}});
    });
  },
  tower(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const W=360,H=520,BH=26;
      stage.innerHTML=`<div class="msg"><span class="mega num" id="fl" style="font-size:34px">0</span> étages</div>${gameCanvas(W,H,"max-height:62vh")}<p class="msg">Touche l'écran ou appuie sur Espace pour lâcher le bloc.</p>`;
      const cv=$("cv"),g=gctx(cv);
      const tower=[{x:80,w:200}];let cur={x:0,w:200,dir:1},floors=0,over=false,raf,last=performance.now(),born=performance.now(),cut=null;
      const hue=i=>`hsl(${(275+i*9)%360} 90% ${58+(i%2)*6}%)`;
      const brick=(b,y,i,a)=>{const D=9,h=BH-1,hu=(275+i*9)%360,x=b.x,w=b.w;g.globalAlpha=a==null?1:a;g.fillStyle=`hsl(${hu} 85% 26%)`;poly(g,[x+w,y,x+w+D,y-D*.7,x+w+D,y+h-D*.7,x+w,y+h]);g.fill();g.fillStyle=`hsl(${hu} 95% 80%)`;poly(g,[x,y,x+D,y-D*.7,x+w+D,y-D*.7,x+w,y]);g.fill();
        const m=g.createLinearGradient(0,y,0,y+h);m.addColorStop(0,`hsl(${hu} 90% 66%)`);m.addColorStop(1,`hsl(${hu} 85% 40%)`);g.fillStyle=m;g.fillRect(x,y,w,h);g.fillStyle="rgba(255,255,255,.55)";g.fillRect(x,y,w,1.4);
        for(let k=0;k*16+12<w;k++){g.fillStyle=hsh(i*31+k)>.4?"#fff1b8":"rgba(12,4,34,.55)";g.fillRect(x+7+k*16,y+8,8,10)}g.globalAlpha=1};
      const draw=()=>{const top=H-BH*(tower.length+1);const off=Math.max(0,160-top);arcBg(g,W,H,250);tileX(g,skyline("tC",420,200,3,["#1c1450","#120a34"],["#ffd36b","#5fd0ff","#ff8be6"]),0,H-200+off*.35,420,200,W);
        tower.forEach((b,i)=>{const y=H-BH*(i+1)+off;if(y<H+10)brick(b,y,i)});
        if(!over){const y=H-BH*(tower.length+1)+off,p=tower[tower.length-1];g.fillStyle="rgba(255,255,255,.05)";g.fillRect(p.x,0,p.w,y+BH);glow(g,cur.x+cur.w/2,y+BH/2,Math.max(40,cur.w*.6),"#ff8be6",.35);brick(cur,y,tower.length)}
        if(cut)brick(cut,cut.y+off,tower.length,Math.max(0,cut.a))};
      const loop=now=>{const dt=Math.min(50,now-last)/1000;last=now;
        if(!over){const sp=150+floors*14;cur.x+=cur.dir*sp*dt;if(cur.x+cur.w>W){cur.x=W-cur.w;cur.dir=-1}if(cur.x<0){cur.x=0;cur.dir=1}}
        if(cut){cut.y+=260*dt;cut.a-=dt*1.6;if(cut.a<=0)cut=null}
        draw();raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>cancelAnimationFrame(raf));
      const drop=()=>{if(over||performance.now()-born<250)return;const p=tower[tower.length-1];
        let l=Math.max(p.x,cur.x),r=Math.min(p.x+p.w,cur.x+cur.w);
        if(r-l<=0){over=true;cut={x:cur.x,y:H-BH*(tower.length+1),w:cur.w,a:1};later(()=>finish(c,floors),900);return}
        if(Math.abs(cur.x-p.x)<4){l=p.x;r=p.x+p.w}
        else{const cx=cur.x<p.x?cur.x:r,cw=cur.x<p.x?p.x-cur.x:cur.x+cur.w-r;cut={x:cx,y:H-BH*(tower.length+1),w:cw,a:1}}
        tower.push({x:l,w:r-l});floors++;$("fl").textContent=floors;
        cur={x:cur.dir>0?0:W-(r-l),w:r-l,dir:cur.dir}};
      stage.onpointerdown=e=>{if(e.target.closest("button"))return;e.preventDefault();drop()};
      const kd=e=>{if(e.code==="Space"){e.preventDefault();drop()}};document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
    });
  },
  circle(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const W=500,H=500;
      stage.innerHTML=`<div class="mega num" id="pc" style="font-size:40px">—</div>${gameCanvas(W,H,"max-height:60vh")}<p class="msg" id="st">Dessine un cercle d'un seul trait autour du point.</p>`;
      const cv=$("cv"),g=gctx(cv),st=$("st");let pts=[],down=false,done=false;
      const base=()=>{g.clearRect(0,0,W,H);g.fillStyle="#a495bd";g.beginPath();g.arc(W/2,H/2,4,0,7);g.fill()};
      const line=(col)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.strokeStyle=col;g.lineWidth=5;g.lineCap="round";g.lineJoin="round";g.shadowColor=col;g.shadowBlur=14;g.stroke();g.shadowBlur=0};
      base();
      cv.onpointerdown=e=>{if(done)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}down=true;pts=[cvPoint(cv,e)];base();st.className="msg";st.textContent="…"};
      cv.onpointermove=e=>{if(!down)return;pts.push(cvPoint(cv,e));base();line("#b04cff")};
      const up=()=>{if(!down)return;down=false;
        if(pts.length<20){st.textContent="Trop court : dessine un cercle entier.";st.className="msg bad";return}
        let cx=0,cy=0;pts.forEach(p=>{cx+=p.x;cy+=p.y});cx/=pts.length;cy/=pts.length;
        const rs=pts.map(p=>Math.hypot(p.x-cx,p.y-cy)),r=rs.reduce((a,b)=>a+b,0)/rs.length;
        let turn=0;for(let i=1;i<pts.length;i++){let d=Math.atan2(pts[i].y-cy,pts[i].x-cx)-Math.atan2(pts[i-1].y-cy,pts[i-1].x-cx);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;turn+=d}
        if(r<60){st.textContent="Trop petit : dessine un cercle plus grand.";st.className="msg bad";return}
        if(Math.abs(turn)<Math.PI*1.9){st.textContent="Fais un tour complet, sans t'arrêter avant.";st.className="msg bad";return}
        const mad=rs.reduce((a,b)=>a+Math.abs(b-r),0)/rs.length,close=Math.hypot(pts[0].x-pts[pts.length-1].x,pts[0].y-pts[pts.length-1].y)/r;
        const score=Math.max(0,Math.min(100,100-mad/r*200-Math.max(0,close-.25)*20));
        done=true;base();g.setLineDash([6,8]);g.strokeStyle="rgba(255,255,255,.45)";g.lineWidth=2;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();g.setLineDash([]);
        line(score>=90?"#5ee6a8":score>=75?"#ffc94a":"#ff6b8a");$("pc").textContent=fr(score,1)+" %";
        later(()=>finish(c,Math.round(score*10)/10),1300)};
      cv.onpointerup=up;cv.onpointercancel=up;
    });
  },
  digits(c){
    intro(c,"Commencer",()=>{
      let L=3;
      const round=()=>{clearGame();let num="";for(let i=0;i<L;i++)num+=Math.floor(Math.random()*10);
        stage.innerHTML=`<div class="msg">Niveau ${L-2}</div><div class="mega num" style="letter-spacing:.08em;font-size:clamp(28px,8vw,72px);word-break:break-all">${num}</div><div class="barwrap"><div class="bar" id="bar"></div></div>`;
        const ms=900+L*400;const bar=$("bar");bar.style.transition=`width ${ms}ms linear`;requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width="0%"));
        later(()=>{stage.innerHTML=`<div class="msg">Quel était le nombre ?</div>
          <input id="di" class="typeIn num" type="text" inputmode="numeric" autocomplete="off" aria-label="Ta réponse" style="max-width:420px;text-align:center;font-size:28px">
          <button class="btn solid" id="dv">Valider</button>`;
          const inp=$("di");inp.focus();
          const go=()=>{const v=inp.value.replace(/\D/g,"");if(!v)return;
            if(v===num){L++;round()}else finish(c,L-1,"Le nombre était "+num+", tu as tapé "+v)};
          $("dv").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()};
          inp.addEventListener("paste",e=>e.preventDefault())},ms)};
      round();
    });
  },
  odd(c){
    const PAIRS=[["O","Q"],["b","d"],["p","q"],["6","9"],["M","N"],["E","F"],["8","B"],["C","G"],["5","S"],["V","U"],["m","n"],["2","Z"],["0","D"],["R","P"],["Ж","Х"],["⊂","⊃"],["◐","◑"],["▲","▼"]];
    intro(c,"Commencer",()=>{
      clearGame(); let found=0,end=performance.now()+30000,done=false,iv;
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(30,2)}</div><div class="oddgrid notr" id="og"></div><div class="msg"><span class="num" id="oc">0</span> trouvé(s)</div>`;
      const og=$("og");
      const next=()=>{const n=Math.min(3+Math.floor(found/3),8),pr=PAIRS[Math.floor(Math.random()*PAIRS.length)],sw=Math.random()<.5,a=sw?pr[1]:pr[0],b=sw?pr[0]:pr[1],k=Math.floor(Math.random()*n*n);
        og.style.gridTemplateColumns=`repeat(${n},1fr)`;og.style.fontSize=Math.max(16,Math.round(40-n*3))+"px";
        og.innerHTML=Array.from({length:n*n},(_,i)=>`<button class="oddcell" data-k="${i===k?1:0}">${i===k?b:a}</button>`).join("")};
      og.onpointerdown=e=>{const b=e.target.closest(".oddcell");if(!b||done)return;e.preventDefault();
        if(b.dataset.k==="1"){found++;$("oc").textContent=found;next()}else{end-=2000;b.classList.add("miss");stage.classList.add("flash");later(()=>stage.classList.remove("flash"),200)}};
      next();
      iv=setInterval(()=>{const r=Math.max(0,(end-performance.now())/1000);$("tm").textContent=fr(r,2);if(r<=0){clearInterval(iv);done=true;later(()=>finish(c,found),300)}},50);cleanup.push(()=>clearInterval(iv));
    });
  },
  seq25(c){
    const M=(c.p&&c.p.m)||5,TOT=M*M;
    intro(c,"Commencer",()=>{
      clearGame(); let nx=1,start=0,iv;
      const nums=Array.from({length:TOT},(_,i)=>i+1);for(let i=TOT-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[nums[i],nums[j]]=[nums[j],nums[i]]}
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(0,2)} s</div><div class="seqgrid" style="grid-template-columns:repeat(${M},1fr)">${nums.map(n=>`<button class="seqcell num" data-n="${n}">${n}</button>`).join("")}</div><div class="msg">Prochain : <b class="num" id="nx">1</b></div>`;
      stage.querySelector(".seqgrid").onpointerdown=e=>{const b=e.target.closest(".seqcell");if(!b||b.disabled)return;e.preventDefault();
        if(+b.dataset.n!==nx){b.classList.add("miss");later(()=>b.classList.remove("miss"),180);return}
        if(nx===1){start=performance.now();iv=setInterval(()=>$("tm").textContent=fr((performance.now()-start)/1000,2)+" s",30);cleanup.push(()=>clearInterval(iv))}
        b.disabled=true;b.classList.add("done");nx++;$("nx").textContent=nx>TOT?"✓":nx;
        if(nx>TOT){clearInterval(iv);finish(c,(performance.now()-start)/1000)}};
    });
  },
  higher(c){
    const NAMES=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],SUITS=["♠","♥","♦","♣"];
    const draw=()=>({v:1+Math.floor(Math.random()*13),s:SUITS[Math.floor(Math.random()*4)]});
    const card=k=>`<div class="pcard notr ${k.s==="♥"||k.s==="♦"?"red":""}"><span>${NAMES[k.v-1]}</span><b>${k.s}</b></div>`;
    intro(c,"Commencer",()=>{
      clearGame(); let cur=draw(),streak=0,lock=false;
      const show=()=>{stage.innerHTML=`<div class="msg">Série : <b class="num" id="sk">${streak}</b></div><div class="cardrow">${card(cur)}<div class="pcard back notr" id="nxc">?</div></div>
        <div class="row"><button class="btn solid" id="hi">▲ Plus haut</button><button class="btn solid" id="lo">▼ Plus bas</button></div><p class="msg">A = 1, J = 11, Q = 12, K = 13 · une égalité compte comme juste</p>`;
        $("hi").onclick=()=>pick(true);$("lo").onclick=()=>pick(false)};
      const pick=up=>{if(lock)return;lock=true;const n=draw(),ok=up?n.v>=cur.v:n.v<=cur.v;
        $("nxc").outerHTML=card(n);
        if(ok){streak++;$("sk").textContent=streak;later(()=>{cur=n;lock=false;show()},650)}
        else later(()=>finish(c,streak,"La carte était "+NAMES[n.v-1]+" "+n.s),900)};
      show();
    });
  },
  shade(c){
    intro(c,"Commencer",()=>{
      clearGame(); let lvl=0;
      const next=()=>{const n=Math.min(2+Math.floor(lvl/3),8),h=Math.floor(Math.random()*360),s=60+Math.floor(Math.random()*25),l=45+Math.floor(Math.random()*12);
        const d=Math.max(1.2,22*Math.pow(.86,lvl))*(Math.random()<.5?-1:1),k=Math.floor(Math.random()*n*n);
        stage.innerHTML=`<div class="msg">Trouvées : <b class="num">${lvl}</b></div><div class="shadegrid" style="grid-template-columns:repeat(${n},1fr)">${Array.from({length:n*n},(_,i)=>`<button class="shadecell" data-k="${i===k?1:0}" style="background:hsl(${h} ${s}% ${i===k?l+d:l}%)" aria-label="Case ${i+1}"></button>`).join("")}</div>`;
        stage.querySelector(".shadegrid").onpointerdown=e=>{const b=e.target.closest(".shadecell");if(!b)return;e.preventDefault();
          if(b.dataset.k==="1"){lvl++;next()}else{const t=stage.querySelector('[data-k="1"]');t.classList.add("reveal");stage.querySelector(".shadegrid").onpointerdown=null;later(()=>finish(c,lvl),1100)}}};
      next();
    });
  },
  estimate(c){
    intro(c,"Commencer",()=>{
      const W=480,H=320,ROUNDS=(c.p&&c.p.rounds)||10,LO=(c.p&&c.p.lo)||8,HI=(c.p&&c.p.hi)||60;let r=0,errs=[];
      const round=()=>{clearGame();stage.classList.add("top");const N=LO+Math.floor(Math.random()*(HI-LO+1));
        stage.innerHTML=`<div class="msg">Manche ${r+1} / ${ROUNDS}</div>${gameCanvas(W,H)}<div id="ea" class="row" style="min-height:52px"></div>`;
        const cv=$("cv"),g=gctx(cv),dots=[];let guard=0;
        while(dots.length<N&&guard++<5000){const p={x:14+Math.random()*(W-28),y:14+Math.random()*(H-28)};if(dots.every(q=>Math.hypot(q.x-p.x,q.y-p.y)>17))dots.push(p)}
        const n=dots.length;g.fillStyle="#b04cff";g.shadowColor="#b04cff";g.shadowBlur=8;dots.forEach(p=>{g.beginPath();g.arc(p.x,p.y,6,0,7);g.fill()});
        later(()=>{g.clearRect(0,0,W,H);g.shadowBlur=0;g.fillStyle="#a495bd";g.font="22px sans-serif";g.textAlign="center";g.fillText("?",W/2,H/2);
          $("ea").innerHTML=`<input id="eg" class="typeIn num" type="text" inputmode="numeric" autocomplete="off" aria-label="Ta réponse" style="max-width:140px;text-align:center;font-size:24px"><button class="btn solid" id="ev">Valider</button>`;
          const inp=$("eg");inp.focus();
          const go=()=>{const v=parseInt(inp.value,10);if(!(v>=0))return;const e=Math.abs(v-n)/n*100;errs.push(e);r++;
            g.clearRect(0,0,W,H);g.fillStyle="#b04cff";dots.forEach(p=>{g.beginPath();g.arc(p.x,p.y,6,0,7);g.fill()});
            $("ea").innerHTML=`<p class="msg ${e<=10?"good":e>30?"bad":""}">Il y en avait ${n} · écart ${fr(e,1)} %</p><button class="btn solid" id="enx">${r<ROUNDS?"Manche suivante":"Voir mon score"}</button>`;
            const nb=$("enx");nb.focus();nb.onclick=()=>{if(r<ROUNDS)round();else{const m=errs.reduce((a,b)=>a+b,0)/errs.length;finish(c,Math.round(m*10)/10)}}};
          $("ev").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()}},500)};
      round();
    });
  },
  pitch(c){
    intro(c,"Commencer",()=>{
      clearGame(); let lvl=0,cents=100;
      if(!ac()){stage.innerHTML=`<p class="msg bad">Ton navigateur ne peut pas jouer de son.</p>`;return}
      const round=()=>{const f=260+Math.random()*340,up=Math.random()<.5,f2=f*Math.pow(2,(up?1:-1)*cents/1200);let lock=true;
        stage.innerHTML=`<div class="msg">Niveau <b class="num">${lvl+1}</b> · écart ${fr(cents,1)} cents</div><div class="mega" id="pn" style="font-size:44px">♪</div>
          <div class="row"><button class="btn solid" id="p1" disabled>1re note</button><button class="btn solid" id="p2" disabled>2e note</button></div>
          <button class="btn ghost" id="pr">Réécouter</button><p class="msg">Laquelle est la plus aiguë ?</p>`;
        const play=()=>{const a=ac(),t=a.currentTime+.08;tone(f,.45,t);tone(f2,.45,t+.65);
          $("pn").textContent="♪ 1";later(()=>{$("pn").textContent="♪ 2"},650);later(()=>{$("pn").textContent="♪";lock=false;$("p1").disabled=false;$("p2").disabled=false},1250)};
        const ans=second=>{if(lock)return;lock=true;const ok=second===(f2>f);
          if(ok){lvl++;cents=Math.max(1,cents*.8);$("pn").textContent="✓";later(round,500)}
          else{$("pn").textContent="✗";later(()=>finish(c,lvl,"Plus petit écart réussi : "+(lvl?fr(cents/.8,1):"—")+" cents"),700)}};
        $("p1").onclick=()=>ans(false);$("p2").onclick=()=>ans(true);$("pr").onclick=()=>{if(!lock){lock=true;$("p1").disabled=true;$("p2").disabled=true;play()}};
        play()};
      round();
    });
  },
  rhythm(c){
    intro(c,"Commencer",()=>{
      clearGame(); const a=ac();
      stage.innerHTML=`<div class="msg"><span class="mega num" id="rh" style="font-size:34px">0</span> battements · fautes <span class="num" id="rf">0</span> / 3</div>
        <div class="beat" id="bt">4</div><p class="msg" id="rs">Écoute le tempo… tu commences à « Go ».</p>`;
      const bt=$("bt"),WIN=110,LEAD=4;let iv0=(c.p&&c.p.ms)||600,beats=[],t=performance.now()+700,hits=0,faults=0,over=false,raf,sched=0;
      for(let i=0;i<4000&&beats.length<4000;i++){beats.push({t,hit:false,miss:false});t+=iv0;iv0=Math.max(300,iv0*.993)}
      const audioOff=a?a.currentTime*1000-performance.now():0;
      const fault=()=>{faults++;$("rf").textContent=faults;bt.classList.add("bad");later(()=>bt.classList.remove("bad"),180);if(faults>=3&&!over){over=true;later(()=>finish(c,hits),500)}};
      const loop=now=>{if(over)return;
        while(sched<beats.length&&beats[sched].t<now+150){if(a)tone(sched<LEAD?660:sched%4===0?990:880,.06,(beats[sched].t+audioOff)/1000,"square",.12);sched++}
        for(let i=LEAD;i<beats.length;i++){const b=beats[i];if(b.t>now)break;if(!b.hit&&!b.miss&&now-b.t>WIN){b.miss=true;fault()}}
        let k=0;while(k<beats.length-1&&beats[k+1].t<=now)k++;
        const ph=Math.max(0,1-(now-beats[k].t)/250);bt.style.transform=`scale(${1+ph*.18})`;bt.style.boxShadow=`0 0 ${10+ph*50}px var(--neon)`;
        if(beats[k].t<=now)bt.textContent=k<LEAD?(k<LEAD-1?String(LEAD-1-k):"Go"):"";
        raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>{over=true;cancelAnimationFrame(raf)});
      const tap=()=>{if(over)return;const now=performance.now();let best=null,bd=1e9;
        for(let i=LEAD;i<beats.length;i++){const d=Math.abs(beats[i].t-now);if(d<bd){bd=d;best=beats[i]}if(beats[i].t>now+1000)break}
        if(best&&bd<=WIN&&!best.hit&&!best.miss){best.hit=true;hits++;$("rh").textContent=hits;bt.classList.add("good");later(()=>bt.classList.remove("good"),120)}
        else if(now>beats[LEAD].t-WIN)fault()};
      stage.onpointerdown=e=>{if(e.target.closest("button"))return;e.preventDefault();tap()};
      const kd=e=>{if(e.code==="Space"){e.preventDefault();if(!e.repeat)tap()}};document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
    });
  },
  stars(c){
    const LIVES=(c.p&&c.p.lives)||3;
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const W=400,H=560;
      stage.innerHTML=`<div class="msg"><span class="mega num" id="sc" style="font-size:34px">0</span> étoiles · ratées <span class="num" id="sm">0</span> / ${LIVES}</div>${gameCanvas(W,H,"max-height:64vh")}`;
      const cv=$("cv"),g=gctx(cv);let stars=[],caught=0,missed=0,over=false,raf,last=performance.now(),t0=last,nextSpawn=t0+400,pops=[];
      const star=(x,y,r,col)=>{glow(g,x,y,r*2.1,col,.7);g.drawImage(sprite("star"+col,48,48,q=>{q.lineJoin="round";q.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?10:20;q.lineTo(24+k*Math.cos(a),25+k*Math.sin(a))}q.closePath();const m=q.createLinearGradient(0,4,0,44);m.addColorStop(0,"#fff");m.addColorStop(.35,col);m.addColorStop(1,col==="#fff"?"#cfe6ff":"#ef8a1a");q.strokeStyle="#7a3b00";q.lineWidth=5;q.stroke();q.fillStyle=m;q.fill();q.strokeStyle=m;q.lineWidth=2.5;q.stroke();q.fillStyle="#3a1600";q.beginPath();q.ellipse(20,24,1.8,3,0,0,7);q.ellipse(28,24,1.8,3,0,0,7);q.fill();q.strokeStyle="#3a1600";q.lineWidth=1.6;q.beginPath();q.arc(24,27.5,3.4,.4,2.7);q.stroke()}),x-r*1.2,y-r*1.2,r*2.4,r*2.4)};
      const loop=now=>{const dt=Math.min(50,now-last)/1000;last=now;const el=(now-t0)/1000;
        if(!over&&now>=nextSpawn){stars.push({x:30+Math.random()*(W-60),y:-20,v:120+el*9+Math.random()*60});nextSpawn=now+Math.max(260,900-el*22)}
        arcBg(g,W,H,238);{const f=g.createLinearGradient(0,H-46,0,H);f.addColorStop(0,"rgba(255,80,120,0)");f.addColorStop(1,"rgba(255,80,120,.55)");g.fillStyle=f;g.fillRect(0,H-46,W,46)}
        stars.forEach(s=>{if(!over)s.y+=s.v*dt;const f=g.createLinearGradient(0,s.y-90,0,s.y);f.addColorStop(0,"rgba(255,201,74,0)");f.addColorStop(1,"rgba(255,201,74,.45)");g.fillStyle=f;poly(g,[s.x,s.y-90,s.x+10,s.y,s.x-10,s.y]);g.fill();star(s.x,s.y,20,"#ffc94a")});
        const fell=stars.filter(s=>s.y>H+10);if(fell.length&&!over){missed+=fell.length;$("sm").textContent=Math.min(LIVES,missed);stage.classList.add("flash");later(()=>stage.classList.remove("flash"),200);
          if(missed>=LIVES){over=true;later(()=>finish(c,caught),700)}}
        stars=stars.filter(s=>s.y<=H+10);
        pops=pops.filter(p=>(p.a-=dt*2.5)>0);pops.forEach(p=>{g.globalAlpha=p.a;star(p.x,p.y,20+(1-p.a)*20,"#fff");g.globalAlpha=1});
        raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>cancelAnimationFrame(raf));
      cv.onpointerdown=e=>{e.preventDefault();if(over)return;const p=cvPoint(cv,e);let best=-1,bd=34;
        stars.forEach((s,i)=>{const d=Math.hypot(s.x-p.x,s.y-p.y);if(d<bd){bd=d;best=i}});
        if(best>=0){const s=stars.splice(best,1)[0];pops.push({x:s.x,y:s.y,a:1});caught++;$("sc").textContent=caught}};
    });
  },
  mole(c){
    const D=(c.p&&c.p.secs)||30;
    intro(c,"Commencer",()=>{
      clearGame(); let score=0,end=performance.now()+D*1000,lit=-1,litUntil=0,done=false,iv,hits=0;
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(D,2)}</div><div class="molegrid">${Array.from({length:9},(_,i)=>`<button class="molecell" data-i="${i}" aria-label="Case ${i+1}"></button>`).join("")}</div><div class="msg">Score : <b class="num" id="sc">0</b></div>`;
      const cells=[...stage.querySelectorAll(".molecell")];
      const light=()=>{if(lit>=0)cells[lit].classList.remove("on");let n;do{n=Math.floor(Math.random()*9)}while(n===lit);lit=n;cells[n].classList.add("on");litUntil=performance.now()+Math.max(420,1100-hits*22)};
      stage.querySelector(".molegrid").onpointerdown=e=>{const b=e.target.closest(".molecell");if(!b||done)return;e.preventDefault();
        if(+b.dataset.i===lit){score++;hits++;b.classList.add("hit");later(()=>b.classList.remove("hit"),120);light()}
        else{score--;b.classList.add("miss");later(()=>b.classList.remove("miss"),150)}
        $("sc").textContent=score};
      light();
      iv=setInterval(()=>{const now=performance.now(),r=Math.max(0,(end-now)/1000);$("tm").textContent=fr(r,2);
        if(now>litUntil&&!done)light();
        if(r<=0){clearInterval(iv);done=true;if(lit>=0)cells[lit].classList.remove("on");later(()=>finish(c,Math.max(0,score)),300)}},30);cleanup.push(()=>clearInterval(iv));
    });
  },
  runner(c){
    const D=(c.p&&c.p.secs)||20;
    intro(c,"Commencer",()=>{
      clearGame(); let n=0,start=0,done=false,raf,iv,last=performance.now();
      stage.innerHTML=`<div class="msg" style="position:absolute;top:10px;left:0;right:0;pointer-events:none"><span class="num" id="tm">${fr(D,2)}</span> · <b class="num" id="cn">0</b> prise(s)</div><button class="runbtn" id="rb">Attrape-moi !</button>`;
      const rb=$("rb");let x=0,y=0,tx=0,ty=0;
      const box=()=>{const r=stage.getBoundingClientRect();return {w:r.width-rb.offsetWidth-20,h:r.height-rb.offsetHeight-60}};
      const target=()=>{const b=box();tx=10+Math.random()*Math.max(10,b.w);ty=50+Math.random()*Math.max(10,b.h)};
      {const b=box();x=10+b.w/2;y=50+b.h/2}target();
      const loop=now=>{const dt=Math.min(50,now-last)/1000;last=now;
        if(!done&&start){const sp=180+n*35,dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);if(d<sp*dt){x=tx;y=ty;target()}else{x+=dx/d*sp*dt;y+=dy/d*sp*dt}}
        rb.style.left=x+"px";rb.style.top=y+"px";raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>cancelAnimationFrame(raf));
      rb.onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(done)return;
        if(!start){start=performance.now();iv=setInterval(()=>{const r=Math.max(0,D-(performance.now()-start)/1000);$("tm").textContent=fr(r,2);
          if(r<=0){clearInterval(iv);done=true;later(()=>finish(c,n),300)}},30);cleanup.push(()=>clearInterval(iv));return}
        n++;$("cn").textContent=n;const b=box();x=10+Math.random()*Math.max(10,b.w);y=50+Math.random()*Math.max(10,b.h);target()};
    });
  },
  tightrope(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const W=600,H=360,HALF=230,CX=300,CY=220;
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(0,2)} s</div>${gameCanvas(W,H)}<p class="msg" id="st">Garde le doigt ou la souris sur la zone et glisse à gauche ou à droite pour incliner la barre.</p>`;
      const cv=$("cv"),g=gctx(cv);let ang=0,targetAng=0,pos=0,vel=0,wind=0,t0=0,over=false,raf,last=performance.now(),started=false;
      const draw=()=>{arcBg(g,W,H,256);glow(g,CX,CY+30,150,"#b04cff",.3);
        g.fillStyle="#1b0f3a";poly(g,[CX-34,H,CX-14,CY+12,CX+14,CY+12,CX+34,H]);g.fill();g.strokeStyle="#8a5cff";g.lineWidth=2;g.stroke();
        g.save();g.translate(CX,CY);g.rotate(ang);const bm=g.createLinearGradient(0,-6,0,8);bm.addColorStop(0,"#f0dcff");bm.addColorStop(.35,"#b04cff");bm.addColorStop(1,"#4a1690");g.fillStyle=bm;rr(g,-HALF-6,-6,HALF*2+12,13,6);g.fill();for(let i=-4;i<=4;i++){g.fillStyle=i?"rgba(255,255,255,.35)":"#ffc94a";g.fillRect(i*50-1,-3,2,7)}for(const s of [-1,1])glow(g,s*HALF,0,30,"#ff5f7a",.9);
        ballAt(g,pos,-20,14,"#ffc94a","#d9760a",pos/14);g.restore();g.fillStyle="#fff";g.beginPath();g.arc(CX,CY+3,5,0,7);g.fill();
        if(started&&!over){g.fillStyle="rgba(95,208,255,.8)";g.font="16px sans-serif";g.textAlign="center";g.fillText(wind>0?"→".repeat(Math.min(5,1+Math.floor(Math.abs(wind)/40))):"←".repeat(Math.min(5,1+Math.floor(Math.abs(wind)/40))),CX,40)}};
      const loop=now=>{const dt=Math.min(40,now-last)/1000;last=now;
        if(started&&!over){const el=(now-t0)/1000;ang+=(targetAng-ang)*Math.min(1,dt*10);
          wind+=(Math.random()-.5)*dt*(120+el*12);wind*=.995;const wmax=30+el*7;if(Math.abs(wind)>wmax)wind=Math.sign(wind)*wmax;
          vel+=(900*Math.sin(ang)+wind+pos*.9)*dt;vel*=.995;pos+=vel*dt;
          $("tm").textContent=fr(el,2)+" s";
          if(Math.abs(pos)>HALF){over=true;const s=el;$("st").textContent="La balle est tombée !";$("st").className="msg bad";later(()=>finish(c,Math.round(s*100)/100),900)}}
        draw();raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>{over=true;cancelAnimationFrame(raf)});
      const aim=e=>{const p=cvPoint(cv,e);targetAng=Math.max(-.45,Math.min(.45,(p.x-CX)/CX*.45))};
      cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}aim(e);if(!started){started=true;t0=performance.now();vel=(Math.random()-.5)*20}};
      cv.onpointermove=e=>{if(started)aim(e)};
    });
  },
  pairs(c){
    const SYM=[["★","#ffc94a"],["●","#5fd0ff"],["▲","#5ee6a8"],["■","#ff6b8a"],["◆","#b04cff"],["♥","#ff4fa3"],["♣","#9dff4f"],["☀","#ff9a3d"],["✚","#ffffff"],["☾","#9fb4ff"],["✿","#ff7ad9"],["⬢","#3fe0d0"]];
    const NP=(c.p&&c.p.pairs)||8;
    intro(c,"Commencer",()=>{
      clearGame(); const deck=[...Array(NP).keys(),...Array(NP).keys()];for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
      let open=[],found=0,start=0,iv,lock=false,tries=0;
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(0,2)} s</div><div class="pairgrid notr" style="grid-template-columns:repeat(${NP>8?(NP>10?6:5):4},1fr);width:min(92vw,${NP>8?520:380}px)">${deck.map((k,i)=>`<button class="paircard" data-i="${i}"><span style="color:${SYM[k][1]}">${SYM[k][0]}</span></button>`).join("")}</div><div class="msg">Paires : <b class="num" id="pf">0</b> / 8</div>`;
      stage.querySelector(".pairgrid").onpointerdown=e=>{const b=e.target.closest(".paircard");if(!b||lock||b.classList.contains("up"))return;e.preventDefault();
        if(!start){start=performance.now();iv=setInterval(()=>$("tm").textContent=fr((performance.now()-start)/1000,2)+" s",30);cleanup.push(()=>clearInterval(iv))}
        b.classList.add("up");open.push(b);
        if(open.length===2){tries++;const [a,d]=open;open=[];
          if(deck[a.dataset.i]===deck[d.dataset.i]){a.classList.add("ok");d.classList.add("ok");found++;$("pf").textContent=found;
            if(found===NP){clearInterval(iv);const s=(performance.now()-start)/1000;later(()=>finish(c,s,tries+" coups"),400)}}
          else{lock=true;later(()=>{a.classList.remove("up");d.classList.remove("up");lock=false},600)}}};
    });
  },
  maze(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const N=(c.p&&c.p.n)||12,CS=Math.round(408/N),W=N*CS+8,H=W;const walls=Array.from({length:N*N},()=>[1,1,1,1]),seen=new Uint8Array(N*N);
      const stack=[0];seen[0]=1;
      while(stack.length){const cur=stack[stack.length-1],x=cur%N,y=Math.floor(cur/N),nb=[];
        if(y>0&&!seen[cur-N])nb.push([cur-N,0,2]);if(x<N-1&&!seen[cur+1])nb.push([cur+1,1,3]);if(y<N-1&&!seen[cur+N])nb.push([cur+N,2,0]);if(x>0&&!seen[cur-1])nb.push([cur-1,3,1]);
        if(!nb.length){stack.pop();continue}const [n,w1,w2]=nb[Math.floor(Math.random()*nb.length)];walls[cur][w1]=0;walls[n][w2]=0;seen[n]=1;stack.push(n)}
      let px=0,py=0,start=0,iv,done=false;const trail=[[0,0]];
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:32px">${fr(0,2)} s</div>${gameCanvas(W,H,"max-height:52vh")}
        <div class="dpad"><button data-d="0" aria-label="Haut">▲</button><button data-d="3" aria-label="Gauche">◀</button><button data-d="2" aria-label="Bas">▼</button><button data-d="1" aria-label="Droite">▶</button></div>`;
      const cv=$("cv"),g=gctx(cv);
      const draw=()=>{arcBg(g,W,H,250);g.save();g.translate(4,4);
        glow(g,(N-.5)*CS,(N-.5)*CS,CS*1.1,"#ffb52e",1);coinAt(g,(N-.5)*CS,(N-.5)*CS,CS*.3,0);
        g.strokeStyle="rgba(176,76,255,.35)";g.lineWidth=4;g.lineCap="round";g.beginPath();trail.forEach(([x,y],i)=>{const X=x*CS+CS/2,Y=y*CS+CS/2;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke();
        g.strokeStyle="#b04cff";g.lineWidth=3;g.shadowColor="#b04cff";g.shadowBlur=6;g.beginPath();
        for(let i=0;i<N*N;i++){const x=(i%N)*CS,y=Math.floor(i/N)*CS,w=walls[i];
          if(w[0]){g.moveTo(x,y);g.lineTo(x+CS,y)}if(w[1]){g.moveTo(x+CS,y);g.lineTo(x+CS,y+CS)}if(w[2]){g.moveTo(x,y+CS);g.lineTo(x+CS,y+CS)}if(w[3]){g.moveTo(x,y);g.lineTo(x,y+CS)}}
        g.stroke();g.shadowBlur=0;glow(g,px*CS+CS/2,py*CS+CS/2,CS*.9,"#5ee6a8",.8);ballAt(g,px*CS+CS/2,py*CS+CS/2,CS*.3,"#7dffc9","#138a5c",0);g.restore()};
      const move=d=>{if(done)return;const i=py*N+px;if(walls[i][d])return;
        if(!start){start=performance.now();iv=setInterval(()=>$("tm").textContent=fr((performance.now()-start)/1000,2)+" s",30);cleanup.push(()=>clearInterval(iv))}
        if(d===0)py--;else if(d===1)px++;else if(d===2)py++;else px--;
        const lt=trail[trail.length-2];if(lt&&lt[0]===px&&lt[1]===py)trail.pop();else trail.push([px,py]);draw();
        if(px===N-1&&py===N-1){done=true;clearInterval(iv);later(()=>finish(c,(performance.now()-start)/1000),250)}};
      draw();
      stage.querySelector(".dpad").onpointerdown=e=>{const b=e.target.closest("[data-d]");if(!b)return;e.preventDefault();move(+b.dataset.d)};
      const K={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,KeyW:0,KeyD:1,KeyS:2,KeyA:3,KeyZ:0,KeyQ:3};
      const kd=e=>{if(K[e.code]!=null){e.preventDefault();move(K[e.code])}};document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
      let sx=0,sy=0;cv.onpointerdown=e=>{sx=e.clientX;sy=e.clientY};cv.onpointerup=e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;move(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0))};
    });
  },
  truefalse(c){
    const D=(c.p&&c.p.secs)||30;
    intro(c,"Commencer",()=>{
      clearGame(); let score=0,truth=true,start=0,iv,done=false;
      const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(D,2)}</div><div class="mega num notr" id="eq" style="font-size:clamp(30px,8vw,60px)">…</div>
        <div class="row"><button class="btn solid tfbtn good" id="tv">Vrai</button><button class="btn solid tfbtn bad" id="tf">Faux</button></div>
        <p class="msg">Score : <b class="num" id="sc">0</b> · ou touches ← et →</p>`;
      const next=()=>{const t=rnd(0,2);let a,b,r,q;
        if(t===0){a=rnd(2,50);b=rnd(2,50);r=a+b;q=a+" + "+b}else if(t===1){a=rnd(10,90);b=rnd(2,a);r=a-b;q=a+" − "+b}else{a=rnd(2,12);b=rnd(2,12);r=a*b;q=a+" × "+b}
        truth=Math.random()<.5;let shown=r;if(!truth){const k=rnd(0,2);shown=k===0?r+(Math.random()<.5?-1:1)*rnd(1,3):k===1?r+(Math.random()<.5?-10:10):(t===2?r+(Math.random()<.5?-a:a):r+(Math.random()<.5?-2:2));if(shown===r||shown<0)shown=r+1}
        $("eq").textContent=q+" = "+shown;$("eq").style.color=""};
      const ans=v=>{if(done)return;
        if(!start){start=performance.now();iv=setInterval(()=>{const r=Math.max(0,D-(performance.now()-start)/1000);$("tm").textContent=fr(r,2);if(r<=0){clearInterval(iv);done=true;later(()=>finish(c,Math.max(0,score)),300)}},50);cleanup.push(()=>clearInterval(iv))}
        const ok=v===truth;score+=ok?1:-1;$("sc").textContent=score;if(!ok){stage.classList.add("flash");later(()=>stage.classList.remove("flash"),180)}next()};
      $("tv").onclick=()=>ans(true);$("tf").onclick=()=>ans(false);
      const kd=e=>{if(e.code==="ArrowLeft"){e.preventDefault();ans(true)}else if(e.code==="ArrowRight"){e.preventDefault();ans(false)}};document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
      next();
    });
  },
  slide(c){
    intro(c,"Commencer",()=>{
      clearGame(); let b=[1,2,3,4,5,6,7,8,0],moves=0,start=0,iv,done=false;
      const nbrs=i=>[i-3,i+3,i%3?i-1:-1,i%3<2?i+1:-1].filter(j=>j>=0&&j<9);
      let e0=8,prev=-1;for(let k=0;k<160;k++){const ns=nbrs(e0).filter(j=>j!==prev);const j=ns[Math.floor(Math.random()*ns.length)];b[e0]=b[j];b[j]=0;prev=e0;e0=j}
      if(b.join()==="1,2,3,4,5,6,7,8,0"){[b[0],b[1]]=[b[1],b[0]];[b[3],b[4]]=[b[4],b[3]]}
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(0,2)} s</div><div class="slidegrid" id="sg"></div><div class="msg"><b class="num" id="mv">0</b> coups · ou flèches du clavier</div>`;
      const sg=$("sg");
      const render=()=>{sg.innerHTML=b.map((v,i)=>v?`<button class="slidecell num ${v===i+1?"ok":""}" data-i="${i}">${v}</button>`:`<div class="slidecell empty"></div>`).join("")};
      const tryMove=i=>{if(done)return;const e=b.indexOf(0);if(!nbrs(e).includes(i))return;
        if(!start){start=performance.now();iv=setInterval(()=>$("tm").textContent=fr((performance.now()-start)/1000,2)+" s",30);cleanup.push(()=>clearInterval(iv))}
        b[e]=b[i];b[i]=0;moves++;$("mv").textContent=moves;render();
        if(b.join()==="1,2,3,4,5,6,7,8,0"){done=true;clearInterval(iv);later(()=>finish(c,(performance.now()-start)/1000,moves+" coups"),300)}};
      sg.onpointerdown=e=>{const x=e.target.closest("[data-i]");if(!x)return;e.preventDefault();tryMove(+x.dataset.i)};
      const kd=e=>{const em=b.indexOf(0),m={ArrowUp:em+3,ArrowDown:em-3,ArrowLeft:em%3<2?em+1:-1,ArrowRight:em%3?em-1:-1}[e.code];if(m!=null){e.preventDefault();if(m>=0&&m<9)tryMove(m)}};
      document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
      render();
    });
  },
  duration(c){
    intro(c,"Commencer",()=>{
      const ROUNDS=5;let r=0,errs=[];
      const round=()=>{clearGame();const dur=1.5+Math.random()*6.5;
        stage.innerHTML=`<div class="msg">Manche ${r+1} / ${ROUNDS}</div><div class="lamp" id="lp"></div><div id="da" class="row" style="min-height:52px"><p class="msg">Prépare-toi…</p></div>`;
        later(()=>{$("lp").classList.add("on");$("da").innerHTML=`<p class="msg">…</p>`;if(ac())tone(440,dur,null,"sine",.08);
          later(()=>{$("lp").classList.remove("on");
            $("da").innerHTML=`<input id="dg" class="typeIn num" type="text" inputmode="decimal" autocomplete="off" aria-label="Ta réponse" placeholder="s" style="max-width:120px;text-align:center;font-size:24px"><button class="btn solid" id="dv">Valider</button>`;
            const inp=$("dg");inp.focus();
            const go=()=>{const v=parseFloat(inp.value.replace(",","."));if(!(v>=0))return;const e=Math.abs(v-dur)/dur*100;errs.push(e);r++;
              $("da").innerHTML=`<p class="msg ${e<=10?"good":e>30?"bad":""}">Ça durait ${fr(dur,2)} s · écart ${fr(e,1)} %</p><button class="btn solid" id="dnx">${r<ROUNDS?"Manche suivante":"Voir mon score"}</button>`;
              const nb=$("dnx");nb.focus();nb.onclick=()=>{if(r<ROUNDS)round();else finish(c,Math.round(errs.reduce((a,b)=>a+b,0)/errs.length*10)/10)}};
            $("dv").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()}},dur*1000)},1200+Math.random()*1200)};
      round();
    });
  },
  angle(c){
    const TARGETS=[90,45,135,30,60];
    intro(c,"Commencer",()=>{
      let r=0,errs=[];const W=520,H=360,CX=260,CY=300;
      const round=()=>{clearGame();stage.classList.add("top");const tgt=TARGETS[r];let p1=null,done=false;
        stage.innerHTML=`<div class="msg">Manche ${r+1} / ${TARGETS.length}</div><div class="mega num" style="font-size:44px">${tgt}°</div>${gameCanvas(W,H)}<div id="aa" class="row" style="min-height:52px"><p class="msg" id="as">Trace une ligne vers le haut à partir du point, à ${tgt}° de la ligne de base.</p></div>`;
        const cv=$("cv"),g=gctx(cv);
        const base=()=>{g.clearRect(0,0,W,H);g.strokeStyle="#a495bd";g.lineWidth=3;g.beginPath();g.moveTo(CX,CY);g.lineTo(W-20,CY);g.stroke();
          g.fillStyle="#fff";g.beginPath();g.arc(CX,CY,6,0,7);g.fill()};
        const ray=(deg,col,len,dash)=>{const a=-deg*Math.PI/180;g.setLineDash(dash||[]);g.strokeStyle=col;g.lineWidth=4;g.shadowColor=col;g.shadowBlur=dash?0:12;g.beginPath();g.moveTo(CX,CY);g.lineTo(CX+len*Math.cos(a),CY+len*Math.sin(a));g.stroke();g.setLineDash([]);g.shadowBlur=0};
        const angOf=p=>{let a=Math.atan2(CY-p.y,p.x-CX)*180/Math.PI;return a};
        base();
        cv.onpointerdown=e=>{if(done)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}p1=cvPoint(cv,e);base();ray(angOf(p1),"#b04cff",Math.hypot(p1.x-CX,p1.y-CY))};
        cv.onpointermove=e=>{if(!p1||done)return;p1=cvPoint(cv,e);base();ray(angOf(p1),"#b04cff",Math.hypot(p1.x-CX,p1.y-CY))};
        cv.onpointerup=e=>{if(!p1||done)return;const p=cvPoint(cv,e),len=Math.hypot(p.x-CX,p.y-CY),a=angOf(p);p1=null;
          if(len<90||a<0||a>180){base();$("as").textContent="Trace une ligne plus longue, vers le haut, en partant du point.";$("as").className="msg bad";return}
          done=true;const err=Math.abs(a-tgt);errs.push(err);r++;base();ray(tgt,"rgba(255,255,255,.6)",220,[6,8]);ray(a,err<=2?"#5ee6a8":err<=6?"#ffc94a":"#ff6b8a",len);
          $("aa").innerHTML=`<p class="msg">Ton angle : ${fr(a,1)}° · écart ${fr(err,1)}°</p><button class="btn solid" id="anx">${r<TARGETS.length?"Manche suivante":"Voir mon score"}</button>`;
          const nb=$("anx");nb.focus();nb.onclick=()=>{if(r<TARGETS.length)round();else finish(c,Math.round(errs.reduce((x,y)=>x+y,0)/errs.length*10)/10)}};
      };
      round();
    });
  },
  faces(c){
    const POOL=[..."😀😃😄😁😆😅🤣😂🙂🙃😉😊😇🥰😍🤩😘😋😛😜🤪😝🤑🤗🤭🤫🤔🤐🤨😐😑😶😏😒🙄😬😌😔😪🤤😴😷🤒🤕🤢🤮🥵🥶🥴😵🤯🤠🥳😎🤓🧐😕😟🙁😮😯😲😳🥺😦😧😨😰😥😢😭😱😖😣😞😓😩😫🥱😤😡😠🤬"].filter(s=>s.trim());
    intro(c,"Commencer",()=>{
      let lvl=1;
      const round=()=>{clearGame();const k=lvl+2,sh=[...POOL].sort(()=>Math.random()-.5),show=sh.slice(0,k),others=sh.slice(k,k+Math.max(4,k));
        stage.innerHTML=`<div class="msg">Niveau ${lvl} · retiens ${k} visages</div><div class="facegrid notr">${show.map(f=>`<span class="face">${f}</span>`).join("")}</div><div class="barwrap"><div class="bar" id="bar"></div></div>`;
        const ms=900+k*700,bar=$("bar");bar.style.transition=`width ${ms}ms linear`;requestAnimationFrame(()=>requestAnimationFrame(()=>bar.style.width="0%"));
        later(()=>{const all=[...show,...others].sort(()=>Math.random()-.5);let got=0;
          stage.innerHTML=`<div class="msg">Touche les ${k} visages que tu as vus · <b class="num" id="fg">0</b> / ${k}</div><div class="facegrid pick notr">${all.map(f=>`<button class="face" data-f="${f}">${f}</button>`).join("")}</div>`;
          stage.querySelector(".facegrid").onpointerdown=e=>{const b=e.target.closest(".face");if(!b||b.disabled)return;e.preventDefault();b.disabled=true;
            if(show.includes(b.dataset.f)){b.classList.add("ok");got++;$("fg").textContent=got;if(got===k){lvl++;later(round,500)}}
            else{b.classList.add("ko");stage.querySelectorAll(".face").forEach(x=>{if(show.includes(x.dataset.f)&&!x.disabled)x.classList.add("reveal")});stage.querySelector(".facegrid").onpointerdown=null;later(()=>finish(c,lvl-1),1300)}}},ms)};
      round();
    });
  },
  steadyclick(c){
    intro(c,"Commencer",()=>{
      clearGame(); const N=30,ts=[];
      stage.innerHTML=`<div class="msg"><b class="num" id="cn">0</b> / ${N} clics</div><button class="clickbtn" id="cb">Clique</button><div class="ticks" id="tk"></div><p class="msg">Garde le même rythme du début à la fin.</p>`;
      const cb=$("cb"),tk=$("tk");
      cb.onpointerdown=e=>{e.preventDefault();if(ts.length>=N)return;ts.push(performance.now());$("cn").textContent=ts.length;
        if(ts.length>1){const iv=ts[ts.length-1]-ts[ts.length-2],d=document.createElement("span");d.style.height=Math.min(60,6+iv/20)+"px";tk.appendChild(d)}
        cb.classList.add("hit");later(()=>cb.classList.remove("hit"),70);
        if(ts.length===N){const ivs=ts.slice(1).map((t,i)=>t-ts[i]),m=ivs.reduce((a,b)=>a+b,0)/ivs.length,sd=Math.sqrt(ivs.reduce((a,b)=>a+(b-m)*(b-m),0)/ivs.length);
          const sc=Math.max(0,Math.min(100,100*(1-sd/m)));later(()=>finish(c,Math.round(sc*10)/10,"Tempo moyen : "+Math.round(60000/m)+" clics par minute"),300)}};
    });
  },
  "n-juggle"(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const W=360,H=520,R=28;
      stage.innerHTML=`<div class="msg"><span class="mega num" id="jh" style="font-size:34px">0</span> touches</div>${gameCanvas(W,H,"max-height:64vh")}<p class="msg" id="js">Touche la balle pour la faire rebondir. Elle ne doit pas tomber !</p>`;
      const cv=$("cv"),g=gctx(cv);let b={x:W/2,y:H*.45,vx:0,vy:0},hits=0,started=false,over=false,raf,last=performance.now(),grav=900;
      const draw=()=>{arcBg(g,W,H,222,true);const k=Math.max(.15,b.y/H);g.fillStyle=`rgba(3,0,14,${.55*k})`;g.beginPath();g.ellipse(b.x,H-20,R*(1.7-k*.7),7,0,0,7);g.fill();ballAt(g,b.x,b.y,R,"#ffc94a","#d9760a",b.x*.035,true)};
      const loop=now=>{const dt=Math.min(32,now-last)/1000;last=now;
        if(started&&!over){b.vy+=grav*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
          if(b.x<R){b.x=R;b.vx=Math.abs(b.vx)}if(b.x>W-R){b.x=W-R;b.vx=-Math.abs(b.vx)}if(b.y<R){b.y=R;b.vy=Math.abs(b.vy)*.5}
          if(b.y>H+R){over=true;$("js").textContent="La balle est tombée !";$("js").className="msg bad";later(()=>finish(c,hits),700)}}
        draw();raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>{over=true;cancelAnimationFrame(raf)});
      cv.onpointerdown=e=>{e.preventDefault();if(over)return;const p=cvPoint(cv,e);
        if(Math.hypot(p.x-b.x,p.y-b.y)>R*1.7)return;
        started=true;hits++;$("jh").textContent=hits;b.vy=-(560+Math.min(220,hits*4));b.vx=(b.x-p.x)*9+(Math.random()-.5)*120;grav=900+hits*14;
        if(ac())tone(520+Math.min(600,hits*12),.05,null,"sine",.1)};
    });
  },
  "n-guess"(c){
    intro(c,"Commencer",()=>{
      clearGame(); const secret=1+Math.floor(Math.random()*1000);let tries=0,lo=1,hi=1000;
      stage.innerHTML=`<p class="msg">J'ai choisi un nombre entre <b class="num">1</b> et <b class="num">1000</b>. Trouve-le avec le moins d'essais possible.</p>
        <div class="row"><input id="gi" class="typeIn num" type="text" inputmode="numeric" autocomplete="off" aria-label="Ta réponse" style="max-width:160px;text-align:center;font-size:28px"><button class="btn solid" id="gv">Valider</button></div>
        <div class="mega num" id="gh" style="font-size:30px">?</div><p class="msg">Entre <b class="num" id="glo">1</b> et <b class="num" id="ghi">1000</b> · <span class="num" id="gt">0</span> essai(s)</p><div class="guesslog" id="gl"></div>`;
      const inp=$("gi");inp.focus();
      const go=()=>{const v=parseInt(inp.value,10);if(!(v>=1&&v<=1000))return;tries++;$("gt").textContent=tries;inp.value="";inp.focus();
        if(v===secret){$("gh").textContent="🎯 "+v;later(()=>finish(c,tries,"Le nombre était "+secret),600);return}
        const up=v<secret;if(up)lo=Math.max(lo,v+1);else hi=Math.min(hi,v-1);$("glo").textContent=lo;$("ghi").textContent=hi;
        $("gh").textContent=up?"C'est plus ▲":"C'est moins ▼";$("gh").style.color=up?"var(--good)":"var(--bad)";
        $("gl").insertAdjacentHTML("afterbegin",`<span class="num">${v} ${up?"▲":"▼"}</span>`)};
      $("gv").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()};
    });
  },
  "n-snake"(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const N=18,CS=22,W=N*CS,H=W;let snake=[{x:8,y:9},{x:7,y:9},{x:6,y:9}],dir=1,nextDir=1,food=null,eaten=0,over=false,tm,step=150;
      stage.innerHTML=`<div class="msg"><span class="mega num" id="sn" style="font-size:34px">0</span> fruits</div>${gameCanvas(W,H,"max-height:52vh")}
        <div class="dpad"><button data-d="0" aria-label="Haut">▲</button><button data-d="3" aria-label="Gauche">◀</button><button data-d="2" aria-label="Bas">▼</button><button data-d="1" aria-label="Droite">▶</button></div>`;
      const cv=$("cv"),g=gctx(cv);
      const place=()=>{do{food={x:Math.floor(Math.random()*N),y:Math.floor(Math.random()*N)}}while(snake.some(s=>s.x===food.x&&s.y===food.y))};place();
      const draw=()=>{g.drawImage(sprite("snB",W,H,q=>{q.fillStyle="#0d1a2e";q.fillRect(0,0,W,H);for(let y=0;y<N;y++)for(let x=0;x<N;x++){q.fillStyle=(x+y)%2?"#12253d":"#0f1f35";q.fillRect(x*CS,y*CS,CS,CS)}}),0,0,W,H);
        const fx=food.x*CS+CS/2,fy=food.y*CS+CS/2+1;glow(g,fx,fy,24,"#ff5f7a",.7);const m=g.createRadialGradient(fx-3,fy-3,1,fx,fy,9);m.addColorStop(0,"#ffc3cd");m.addColorStop(.4,"#ff4d6d");m.addColorStop(1,"#a3123a");g.fillStyle=m;g.beginPath();g.arc(fx-2.6,fy,6.6,0,7);g.arc(fx+2.6,fy,6.6,0,7);g.fill();g.strokeStyle="#7a4a1c";g.lineWidth=2;g.beginPath();g.moveTo(fx,fy-5);g.lineTo(fx+1.5,fy-10);g.stroke();g.fillStyle="#5ee6a8";g.beginPath();g.ellipse(fx+5,fy-9,4,2,-.5,0,7);g.fill();
        const C=s=>[s.x*CS+CS/2,s.y*CS+CS/2];g.lineCap=g.lineJoin="round";for(const [w,col] of [[CS-3,"#06331f"],[CS-6,"#23b877"],[CS-14,"#7dffc0"]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();snake.forEach((s,i)=>{const p=C(s);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke()}
        snake.forEach((s,i)=>{if(i%2)return;const p=C(s);g.fillStyle="rgba(6,60,38,.55)";g.beginPath();g.arc(p[0],p[1],3,0,7);g.fill()});g.lineCap="butt";
        const [hx,hy]=C(snake[0]),a=[-Math.PI/2,0,Math.PI/2,Math.PI][dir];g.save();g.translate(hx,hy);g.rotate(a);g.strokeStyle="#ff5f7a";g.lineWidth=1.8;g.beginPath();g.moveTo(9,0);g.lineTo(16,0);g.stroke();g.fillStyle="#06331f";g.beginPath();g.ellipse(1,0,12,10.4,0,0,7);g.fill();g.fillStyle="#3fdc96";g.beginPath();g.ellipse(1,0,10.6,9,0,0,7);g.fill();for(const s of [-1,1]){g.fillStyle="#fff";g.beginPath();g.arc(4,s*4.6,3.1,0,7);g.fill();g.fillStyle="#0c0520";g.beginPath();g.arc(5.2,s*4.6,1.6,0,7);g.fill()}g.restore()};
      const tick=()=>{if(over)return;if((nextDir+2)%4!==dir)dir=nextDir;const h=snake[0],nh={x:h.x+(dir===1?1:dir===3?-1:0),y:h.y+(dir===2?1:dir===0?-1:0)};
        if(nh.x<0||nh.y<0||nh.x>=N||nh.y>=N||snake.some(s=>s.x===nh.x&&s.y===nh.y)){over=true;stage.classList.add("flash");later(()=>finish(c,eaten),700);return}
        snake.unshift(nh);if(nh.x===food.x&&nh.y===food.y){eaten++;$("sn").textContent=eaten;step=Math.max(70,step-4);place();if(ac())tone(660,.06,null,"square",.08)}else snake.pop();
        draw();tm=setTimeout(tick,step)};
      cleanup.push(()=>{over=true;clearTimeout(tm)});draw();tm=setTimeout(tick,700);
      stage.querySelector(".dpad").onpointerdown=e=>{const b=e.target.closest("[data-d]");if(!b)return;e.preventDefault();nextDir=+b.dataset.d};
      const K={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3,KeyW:0,KeyD:1,KeyS:2,KeyA:3,KeyZ:0,KeyQ:3};
      const kd=e=>{if(K[e.code]!=null){e.preventDefault();nextDir=K[e.code]}};document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
      let sx=0,sy=0;cv.onpointerdown=e=>{sx=e.clientX;sy=e.clientY};cv.onpointerup=e=>{const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;nextDir=Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0)};
    });
  },
  "n-flappy"(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const W=360,H=520,BX=90,BR=14,GAP=150,PW=56;let y=H/2,vy=0,pipes=[],passed=0,scr2=0,started=false,over=false,raf,last=performance.now(),spawn=0;
      stage.innerHTML=`<div class="msg"><span class="mega num" id="fp" style="font-size:34px">0</span> portes</div>${gameCanvas(W,H,"max-height:64vh")}<p class="msg">Touche l'écran ou appuie sur Espace pour voler.</p>`;
      const cv=$("cv"),g=gctx(cv);
      const flap=()=>{if(over)return;started=true;vy=-400;if(ac())tone(780,.04,null,"sine",.06)};
      const loop=now=>{const dt=Math.min(32,now-last)/1000;last=now;
        if(started&&!over){vy+=1350*dt;y+=vy*dt;spawn-=dt;if(spawn<=0){spawn=1.45;pipes.push({x:W+PW,gy:90+Math.random()*(H-180-GAP),done:false})}
          pipes.forEach(p=>p.x-=165*dt);pipes=pipes.filter(p=>p.x>-PW);
          pipes.forEach(p=>{if(!p.done&&p.x+PW<BX-BR){p.done=true;passed++;$("fp").textContent=passed}
            if(BX+BR>p.x&&BX-BR<p.x+PW&&(y-BR<p.gy||y+BR>p.gy+GAP))over=true});
          if(y>H-BR||y<BR)over=true;if(over){stage.classList.add("flash");later(()=>finish(c,passed),700)}}
        if(started&&!over)scr2+=165*dt;arcBg(g,W,H,240);tileX(g,ridge("fR",620,150,3.4,"#3a2f8e","#1a1450","rgba(140,170,255,.5)"),scr2*.12,H-250,620,150,W);g.fillStyle="#1a1450";g.fillRect(0,H-101,W,101);tileX(g,skyline("fC",520,170,6,["#2a1a66","#140a38"],["#ffd36b","#5fd0ff","#ff8be6"]),scr2*.3,H-168,520,170,W);
        const col=(x,y,h,up)=>{if(h<=0)return;const m=g.createLinearGradient(x,0,x+PW,0);m.addColorStop(0,"#4a1ea8");m.addColorStop(.3,"#c08bff");m.addColorStop(.55,"#8a45f0");m.addColorStop(1,"#2f0f78");g.fillStyle=m;g.fillRect(x+3,y,PW-6,h);const cy=up?y+h-20:y;rr(g,x,cy,PW,20,4);g.fill();g.strokeStyle="#12052e";g.lineWidth=1.6;g.stroke();g.fillStyle="#5fd0ff";g.fillRect(x+4,up?y+h-3.5:y+1.5,PW-8,2);glow(g,x+PW/2,up?y+h:y,40,"#5fd0ff",.45)};
        pipes.forEach(p=>{col(p.x,0,p.gy,true);col(p.x,p.gy+GAP,H-p.gy-GAP,false)});
        drawBird(g,BX,y,BR,Math.max(-.5,Math.min(1.1,vy/620)),started?now/1000*(vy<0?26:9):now/1000*9);
        raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>{over=true;cancelAnimationFrame(raf)});
      cv.onpointerdown=e=>{e.preventDefault();flap()};
      const kd=e=>{if(e.code==="Space"||e.code==="ArrowUp"){e.preventDefault();flap()}};document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
    });
  },
  "n-breakout"(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const W=400,H=520,PWd=80,R=8,COLS=8,ROWS=5,BW=W/COLS,BH=20;let px=W/2,ball={x:W/2,y:H-60,vx:180,vy:-260},bricks=[],broken=0,lives=3,run=false,over=false,tr2=[],raf,last=performance.now();
      const fill=()=>{bricks=[];for(let r=0;r<ROWS;r++)for(let k=0;k<COLS;k++)bricks.push({x:k*BW+2,y:50+r*(BH+4),h:`hsl(${270+r*18} 90% 62%)`})};fill();
      stage.innerHTML=`<div class="msg"><span class="mega num" id="bk" style="font-size:34px">0</span> briques · vies <span class="num" id="bl">3</span></div>${gameCanvas(W,H,"max-height:62vh")}<p class="msg">Déplace la raquette avec le doigt, la souris ou les flèches. Touche pour lancer.</p>`;
      const cv=$("cv"),g=gctx(cv);const keys={};
      const reset=()=>{run=false;ball={x:px,y:H-60,vx:(Math.random()<.5?-1:1)*180,vy:-260}};
      const loop=now=>{const dt=Math.min(32,now-last)/1000;last=now;
        if(keys.l)px-=420*dt;if(keys.r)px+=420*dt;px=Math.max(PWd/2,Math.min(W-PWd/2,px));
        if(!run){ball.x=px;ball.y=H-40-R}
        else if(!over){ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
          if(ball.x<R||ball.x>W-R){ball.vx*=-1;ball.x=Math.max(R,Math.min(W-R,ball.x))}if(ball.y<R){ball.vy=Math.abs(ball.vy)}
          if(ball.y>H-40-R&&ball.y<H-28&&Math.abs(ball.x-px)<PWd/2+R&&ball.vy>0){const off=(ball.x-px)/(PWd/2);const sp=Math.hypot(ball.vx,ball.vy)*1.02;ball.vx=sp*off*.8;ball.vy=-Math.sqrt(Math.max(1,sp*sp-ball.vx*ball.vx))}
          for(const b of bricks){if(!b.dead&&ball.x>b.x-R&&ball.x<b.x+BW-4+R&&ball.y>b.y-R&&ball.y<b.y+BH+R){b.dead=true;broken++;$("bk").textContent=broken;ball.vy*=-1;if(ac())tone(520+broken*6,.04,null,"square",.06);break}}
          if(bricks.every(b=>b.dead)){fill();ball.vx*=1.1;ball.vy*=1.1}
          if(ball.y>H+R){lives--;$("bl").textContent=lives;stage.classList.add("flash");later(()=>stage.classList.remove("flash"),200);if(lives<=0){over=true;later(()=>finish(c,broken),600)}else reset()}}
        arcBg(g,W,H,236,true);bricks.forEach(b=>{if(b.dead)return;const w=BW-4;g.fillStyle="rgba(3,0,14,.5)";rr(g,b.x+2,b.y+3,w,BH,5);g.fill();g.fillStyle=b.h;rr(g,b.x,b.y,w,BH,5);g.fill();const m=g.createLinearGradient(0,b.y,0,b.y+BH);m.addColorStop(0,"rgba(255,255,255,.55)");m.addColorStop(.45,"rgba(255,255,255,.05)");m.addColorStop(1,"rgba(0,0,0,.4)");g.fillStyle=m;g.fill();g.fillStyle="rgba(255,255,255,.8)";rr(g,b.x+5,b.y+3,w*.35,2,1);g.fill()});
        glow(g,px,H-34,70,"#5fd0ff",.6);const pm=g.createLinearGradient(0,H-41,0,H-28);pm.addColorStop(0,"#e8fbff");pm.addColorStop(.4,"#5fd0ff");pm.addColorStop(1,"#1a62b0");g.fillStyle=pm;rr(g,px-PWd/2,H-40,PWd,12,6);g.fill();g.fillStyle="#ff4fd8";rr(g,px-PWd/2,H-40,12,12,6);g.fill();rr(g,px+PWd/2-12,H-40,12,12,6);g.fill();
        tr2.push([ball.x,ball.y]);if(tr2.length>12)tr2.shift();tr2.forEach((p,i)=>glow(g,p[0],p[1],R*(.5+i/9),"#ff8be6",i/22));glow(g,ball.x,ball.y,26,"#bfe6ff",.9);ballAt(g,ball.x,ball.y,R,"#fff","#8fb6e8",0);raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>{over=true;cancelAnimationFrame(raf)});
      cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}px=cvPoint(cv,e).x;run=true};
      cv.onpointermove=e=>{px=cvPoint(cv,e).x};
      const kd=e=>{if(e.code==="ArrowLeft"){keys.l=1;e.preventDefault()}if(e.code==="ArrowRight"){keys.r=1;e.preventDefault()}if(e.code==="Space"){run=true;e.preventDefault()}};
      const ku=e=>{if(e.code==="ArrowLeft")keys.l=0;if(e.code==="ArrowRight")keys.r=0};
      document.addEventListener("keydown",kd);document.addEventListener("keyup",ku);cleanup.push(()=>{document.removeEventListener("keydown",kd);document.removeEventListener("keyup",ku)});
    });
  },
  "n-dodge"(c){
    intro(c,"Commencer",()=>{
      clearGame(); stage.classList.add("top");
      const W=400,H=520,PR=14;let p={x:W/2,y:H-60},rocks=[],t0=0,over=false,raf,last=performance.now(),spawn=0,started=false;const keys={};
      stage.innerHTML=`<div class="mega num" id="dt" style="font-size:34px">${fr(0,2)} s</div>${gameCanvas(W,H,"max-height:62vh")}<p class="msg">Garde le doigt ou la souris sur la zone pour déplacer ton point, ou utilise les flèches. Évite les blocs !</p>`;
      const cv=$("cv"),g=gctx(cv);
      const loop=now=>{const dt=Math.min(32,now-last)/1000;last=now;
        if(keys.l)p.x-=300*dt;if(keys.r)p.x+=300*dt;if(keys.u)p.y-=300*dt;if(keys.d)p.y+=300*dt;p.x=Math.max(PR,Math.min(W-PR,p.x));p.y=Math.max(PR,Math.min(H-PR,p.y));
        if(started&&!over){const el=(now-t0)/1000;$("dt").textContent=fr(el,2)+" s";spawn-=dt;
          if(spawn<=0){spawn=Math.max(.18,.8-el*.025);const s=18+Math.random()*34;rocks.push({x:Math.random()*(W-s),y:-s,s,v:150+el*9+Math.random()*90})}
          rocks.forEach(r=>r.y+=r.v*dt);rocks=rocks.filter(r=>r.y<H+60);
          if(rocks.some(r=>p.x+PR>r.x&&p.x-PR<r.x+r.s&&p.y+PR>r.y&&p.y-PR<r.y+r.s)){over=true;stage.classList.add("flash");const s=(now-t0)/1000;later(()=>finish(c,Math.round(s*100)/100),700)}}
        arcBg(g,W,H,230);rocks.forEach(r=>{const {x,y,s}=r;const f=g.createLinearGradient(0,y-s*1.6,0,y);f.addColorStop(0,"rgba(255,110,90,0)");f.addColorStop(1,"rgba(255,110,90,.45)");g.fillStyle=f;g.fillRect(x+s*.12,y-s*1.6,s*.76,s*1.6);glow(g,x+s/2,y+s/2,s*1.1,"#ff5f7a",.5);const m=g.createLinearGradient(x,y,x+s,y+s);m.addColorStop(0,"#ffb3a0");m.addColorStop(.4,"#ff5f7a");m.addColorStop(1,"#7a1238");g.fillStyle=m;rr(g,x,y,s,s,s*.18);g.fill();g.strokeStyle="rgba(60,4,28,.6)";g.lineWidth=1.5;g.stroke();g.fillStyle="rgba(70,6,34,.45)";for(let k=0;k<3;k++){g.beginPath();g.arc(x+s*(.28+hsh(s*9+k)*.5),y+s*(.28+hsh(s*5+k)*.5),s*(.07+hsh(s+k)*.06),0,7);g.fill()}});
        drawShip(g,p.x,p.y,PR,now/1000);raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>{over=true;cancelAnimationFrame(raf)});
      const start=()=>{if(!started){started=true;t0=performance.now()}};
      cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const q=cvPoint(cv,e);p.x=q.x;p.y=q.y;start()};
      cv.onpointermove=e=>{if(e.buttons||e.pointerType==="mouse"){const q=cvPoint(cv,e);if(started||e.buttons){p.x=q.x;p.y=q.y}}};
      const M={ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d"};
      const kd=e=>{if(M[e.code]){keys[M[e.code]]=1;e.preventDefault();start()}};const ku=e=>{if(M[e.code])keys[M[e.code]]=0};
      document.addEventListener("keydown",kd);document.addEventListener("keyup",ku);cleanup.push(()=>{document.removeEventListener("keydown",kd);document.removeEventListener("keyup",ku)});
    });
  },
  "n-zone"(c){
    intro(c,"Commencer",()=>{
      clearGame(); let streak=0,pos=0,dir=1,speed=.55,zw=.3,zx=.35,over=false,raf,last=performance.now(),lock=false;
      stage.innerHTML=`<div class="msg">Série : <b class="mega num" id="zs" style="font-size:34px">0</b></div><div class="zonebar"><div class="zonegreen" id="zg"></div><div class="zonecur" id="zc"></div></div>
        <button class="btn solid" id="zb" style="font-size:20px;padding:16px 34px">STOP</button><p class="msg">Arrête le curseur dans la zone verte. Elle rétrécit à chaque réussite.</p>`;
      const zg=$("zg"),zc=$("zc");
      const setZone=()=>{zx=Math.random()*(1-zw);zg.style.left=(zx*100)+"%";zg.style.width=(zw*100)+"%"};setZone();
      const loop=now=>{const dt=Math.min(32,now-last)/1000;last=now;if(!over&&!lock){pos+=dir*speed*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}zc.style.left=(pos*100)+"%"}raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);cleanup.push(()=>{over=true;cancelAnimationFrame(raf)});
      const stop=()=>{if(over||lock)return;
        if(pos>=zx&&pos<=zx+zw){streak++;$("zs").textContent=streak;zg.classList.add("hit");lock=true;
          later(()=>{zg.classList.remove("hit");zw=Math.max(.035,zw*.86);speed=Math.min(2.2,speed*1.07);setZone();lock=false},300)}
        else{over=true;zc.classList.add("miss");later(()=>finish(c,streak),800)}};
      $("zb").onclick=stop;
      const kd=e=>{if(e.code==="Space"){e.preventDefault();stop()}};document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
    });
  },
  "n-clock"(c){
    intro(c,"Commencer",()=>{
      clearGame(); let score=0,start=0,iv,done=false,ans="";
      const pad=n=>String(n).padStart(2,"0");
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(30,2)}</div><svg id="clk" viewBox="0 0 200 200" class="clocksvg"></svg>
        <div class="clockopts notr" id="co"></div><p class="msg">Score : <b class="num" id="sc">0</b> · quelle heure est-il ?</p>`;
      const next=()=>{const h=1+Math.floor(Math.random()*12),m=Math.floor(Math.random()*12)*5;ans=pad(h)+":"+pad(m);
        const ha=((h%12)+m/60)*30,ma=m*6,hand=(a,l,w,col)=>`<line x1="100" y1="100" x2="${100+l*Math.sin(a*Math.PI/180)}" y2="${100-l*Math.cos(a*Math.PI/180)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
        $("clk").innerHTML=`<circle cx="100" cy="100" r="92" fill="#110a1d" stroke="#b04cff" stroke-width="5"/>`+Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return `<line x1="${100+78*Math.sin(a)}" y1="${100-78*Math.cos(a)}" x2="${100+88*Math.sin(a)}" y2="${100-88*Math.cos(a)}" stroke="#efe7fb" stroke-width="${i%3?2:4}"/>`}).join("")+hand(ha,48,7,"#ffc94a")+hand(ma,74,4,"#5fd0ff")+`<circle cx="100" cy="100" r="5" fill="#fff"/>`;
        const opts=new Set([ans]);while(opts.size<4){const t=Math.random();let hh=h,mm=m;if(t<.35)hh=((h+(Math.random()<.5?1:-1)+11)%12)+1;else if(t<.7)mm=(m+(Math.random()<.5?5:-5)*(1+Math.floor(Math.random()*2))+60)%60;else{hh=(m/5)||12;mm=(h%12)*5}opts.add(pad(hh)+":"+pad(mm))}
        $("co").innerHTML=[...opts].sort(()=>Math.random()-.5).map(o=>`<button class="btn" data-o="${o}">${o}</button>`).join("")};
      $("co").onclick=e=>{const b=e.target.closest("[data-o]");if(!b||done)return;
        if(!start){start=performance.now();iv=setInterval(()=>{const r=Math.max(0,30-(performance.now()-start)/1000);$("tm").textContent=fr(r,2);if(r<=0){clearInterval(iv);done=true;later(()=>finish(c,Math.max(0,score)),300)}},50);cleanup.push(()=>clearInterval(iv))}
        const ok=b.dataset.o===ans;score+=ok?1:-1;$("sc").textContent=score;if(!ok){stage.classList.add("flash");later(()=>stage.classList.remove("flash"),180)}next()};
      next();
    });
  },
  "n-sum10"(c){
    intro(c,"Commencer",()=>{
      clearGame(); let score=0,start=0,iv,done=false,sel=-1,grid=[];
      const rnd=()=>1+Math.floor(Math.random()*9);
      const hasPair=()=>{for(let i=0;i<16;i++)for(let j=i+1;j<16;j++)if(grid[i]+grid[j]===10)return true;return false};
      stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(45,2)}</div><div class="sumgrid notr" id="sg"></div><p class="msg">Touche deux nombres qui font <b>10</b> ensemble · <b class="num" id="sc">0</b> paire(s)</p>`;
      const render=()=>{$("sg").innerHTML=grid.map((v,i)=>`<button class="sumcell num ${i===sel?"sel":""}" data-i="${i}">${v}</button>`).join("")};
      do{grid=Array.from({length:16},rnd)}while(!hasPair());render();
      $("sg").onpointerdown=e=>{const b=e.target.closest("[data-i]");if(!b||done)return;e.preventDefault();const i=+b.dataset.i;
        if(!start){start=performance.now();iv=setInterval(()=>{const r=Math.max(0,45-(performance.now()-start)/1000);$("tm").textContent=fr(r,2);if(r<=0){clearInterval(iv);done=true;later(()=>finish(c,score),300)}},50);cleanup.push(()=>clearInterval(iv))}
        if(sel<0||sel===i){sel=sel===i?-1:i;render();return}
        if(grid[sel]+grid[i]===10){score++;$("sc").textContent=score;grid[sel]=rnd();grid[i]=rnd();let guard=0;while(!hasPair()&&guard++<50)grid[Math.floor(Math.random()*16)]=rnd();if(!hasPair())grid=Array.from({length:16},rnd);sel=-1;render()}
        else{sel=i;stage.classList.add("flash");later(()=>stage.classList.remove("flash"),150);render()}};
    });
  },
  "n-chain"(c){
    intro(c,"Commencer",()=>{
      let lvl=1;
      const round=()=>{clearGame();const ops=[];let v=2+Math.floor(Math.random()*9);const startV=v;
        for(let k=0;k<lvl+1;k++){const t=Math.random();let op;
          if(t<.4){const n=1+Math.floor(Math.random()*9);op=["+",n];v+=n}
          else if(t<.75&&v>3){const n=1+Math.floor(Math.random()*Math.min(9,v-1));op=["−",n];v-=n}
          else if(v<=30){const n=2+Math.floor(Math.random()*2);op=["×",n];v*=n}
          else{const n=1+Math.floor(Math.random()*9);op=["−",n];v-=n}ops.push(op)}
        stage.innerHTML=`<div class="msg">Niveau ${lvl} · retiens le résultat</div><div class="mega num" id="ch">${startV}</div><div class="barwrap"><div class="bar" id="bar"></div></div>`;
        const SP=Math.max(650,1300-lvl*60);let k=0;
        const show=()=>{if(k<ops.length){$("ch").textContent=ops[k][0]+" "+ops[k][1];$("ch").classList.remove("pop");void $("ch").offsetWidth;$("ch").classList.add("pop");k++;later(show,SP)}
          else{stage.innerHTML=`<div class="msg">Quel est le résultat ?</div><input id="ci" class="typeIn num" type="text" inputmode="numeric" autocomplete="off" aria-label="Ta réponse" style="max-width:180px;text-align:center;font-size:28px"><button class="btn solid" id="cv">Valider</button>`;
            const inp=$("ci");inp.focus();const go=()=>{const a=parseInt(inp.value.replace("−","-"),10);if(isNaN(a))return;
              if(a===v){lvl++;round()}else finish(c,lvl-1,"Le résultat était "+v)};$("cv").onclick=go;inp.onkeydown=e=>{if(e.key==="Enter")go()}}};
        later(show,SP)};
      round();
    });
  },
  "n-moto"(c){intro(c,"Démarrer",()=>runMoto(c))},
  "n-slide"(c){intro(c,"Démarrer",()=>runSlide(c))},
  "n-blocks"(c){intro(c,"Démarrer",()=>runBlocks(c))},
  "n-arena"(c){intro(c,"Démarrer",()=>runArena(c))},
  "n-drift"(c){intro(c,"Démarrer",()=>runDrift(c))},
  "n-lines"(c){intro(c,"Démarrer",()=>runLines(c))},
  "n-cards"(c){intro(c,"Jouer contre les bots",()=>runCards(c));addDuelButton(c)},
  "n-mines"(c){intro(c,"Commencer",()=>runMines(c))}
};
/* ================= lot 2 : 5 grands jeux originaux (moto, toboggan, blocs, arène, drift) ================= */
// boutons à maintenir (tactile) + touches du clavier → keys[k]=1 tant que c'est appuyé
function holdPad(btns){return `<div class="holdpad">${btns.map(([k,l,a])=>`<button type="button" data-hold="${k}" aria-label="${a||l}">${l}</button>`).join("")}</div>`}
function bindHold(keys,map){
  const kd=e=>{const k=map[e.code];if(k){keys[k]=1;e.preventDefault()}};
  const ku=e=>{const k=map[e.code];if(k)keys[k]=0};
  document.addEventListener("keydown",kd);document.addEventListener("keyup",ku);
  cleanup.push(()=>{document.removeEventListener("keydown",kd);document.removeEventListener("keyup",ku)});
  stage.querySelectorAll("[data-hold]").forEach(b=>{const k=b.dataset.hold;
    const on=e=>{e.preventDefault();keys[k]=1;b.classList.add("on");try{b.setPointerCapture(e.pointerId)}catch(_){}};
    const off=()=>{keys[k]=0;b.classList.remove("on")};
    b.addEventListener("pointerdown",on);b.addEventListener("pointerup",off);b.addEventListener("pointercancel",off);b.addEventListener("lostpointercapture",off)});
}
function gameLoop(step){let last=performance.now(),raf,stop=false;
  let slow=0,seen=0;const f=now=>{if(stop)return;const ms=now-last,dt=Math.min(.05,ms/1000);last=now;
    if(++seen>40&&seen<400&&ms<200){slow+=ms>26?1:-.5;if(slow<0)slow=0;if(slow>40){seen=999;LITE=true;const cv=$("cv"),k=cv&&+cv.dataset.k;if(k>1){cv.width=Math.round(cv.width/k);cv.height=Math.round(cv.height/k);cv.dataset.k=1;gctx(cv)}}}
    step(dt,now);raf=requestAnimationFrame(f)};
  raf=requestAnimationFrame(f);cleanup.push(()=>{stop=true;cancelAnimationFrame(raf)});}
const TT=s=>window.t?window.t(s):s;
function popText(list,t,x,y,col){list.push({t:TT(t),x,y,col:col||"#ffc94a",life:1.2})}
/* ================= dessin des jeux : outils communs (aucun effet sur les règles ni les scores) ================= */
// canevas net sur tous les écrans : on dessine en unités « jeu », le navigateur affiche en haute définition
function gctx(cv){const g=cv.getContext("2d"),k=+cv.dataset.k||1;g.setTransform(k,0,0,k,0,0);return g}
let LITE=false; // appareil lent : on garde le dessin, sans les grands effets de lumière
const SPR={};
function sprite(key,w,h,fn){let s=SPR[key];if(!s){s=document.createElement("canvas");s.width=Math.ceil(w*2);s.height=Math.ceil(h*2);const q=s.getContext("2d");q.scale(2,2);fn(q,w,h);SPR[key]=s}return s}
const hsh=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
function rr(g,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function poly(g,p){g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.closePath()}
function glow(g,x,y,r,col,a){const s=sprite("glow"+col,64,64,q=>{const m=q.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,255,255,1)");m.addColorStop(.3,"rgba(255,255,255,.42)");m.addColorStop(.65,"rgba(255,255,255,.1)");m.addColorStop(1,"rgba(255,255,255,0)");
    q.fillStyle=m;q.fillRect(0,0,64,64);q.globalCompositeOperation="source-in";q.fillStyle=col;q.fillRect(0,0,64,64)});
  if(LITE&&r>34)return;const b=g.globalAlpha;g.globalAlpha=b*Math.min(1,a==null?1:a);g.drawImage(s,x-r,y-r,r*2,r*2);g.globalAlpha=b}
function coinAt(g,x,y,r,t){const c=Math.cos(t),w=Math.max(.12,Math.abs(c));glow(g,x,y,r*2.4,"#ffb52e",.55);
  const s=sprite("coin",40,40,q=>{const m=q.createLinearGradient(6,4,34,36);m.addColorStop(0,"#fff3b8");m.addColorStop(.45,"#ffc94a");m.addColorStop(1,"#d98512");q.fillStyle=m;q.beginPath();q.arc(20,20,19,0,7);q.fill();
    q.strokeStyle="#a85f08";q.lineWidth=1.6;q.beginPath();q.arc(20,20,14,0,7);q.stroke();q.fillStyle="#b86d0c";q.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?4:9;q.lineTo(20+Math.cos(a)*k,20+Math.sin(a)*k)}q.fill();q.strokeStyle="rgba(255,255,255,.8)";q.lineWidth=2;q.beginPath();q.arc(20,20,17,3.5,4.6);q.stroke()});
  g.fillStyle="#8f4f05";g.beginPath();g.ellipse(x+(c>0?1.6:-1.6)*(1-w),y,r*w,r,0,0,7);g.fill();g.drawImage(s,x-r*w,y-r,r*2*w,r*2)}
function vignette(g,W,H,a){if(LITE)return;g.globalAlpha=a==null?1:a;g.drawImage(sprite("vig"+W+"x"+H,W,H,q=>{const m=q.createRadialGradient(W/2,H/2,Math.min(W,H)*.42,W/2,H/2,Math.hypot(W,H)*.56);m.addColorStop(0,"rgba(4,1,12,0)");m.addColorStop(1,"rgba(4,1,12,.62)");q.fillStyle=m;q.fillRect(0,0,W,H)}),0,0,W,H);g.globalAlpha=1}
// image répétée à l'infini vers la droite (décors en parallaxe)
function tileX(g,s,off,y,w,h,W){for(let x=-(((off%w)+w)%w);x<W;x+=w)g.drawImage(s,x,y,w+.6,h)}
function starField(q,W,H,n,seed){for(let i=0;i<n;i++){const a=.2+hsh(i*3+seed)*.7,r=hsh(i*5+seed)*1.1+.35;q.fillStyle=hsh(i*7+seed)>.8?`rgba(160,215,255,${a})`:`rgba(255,255,255,${a})`;q.beginPath();q.arc(hsh(i+seed)*W,hsh(i*2+.5+seed)*H,r,0,7);q.fill()}}
// chaîne de montagnes qui se raccorde sur ses deux bords
function ridge(key,w,h,seed,top,bot,edge){return sprite(key,w,h,q=>{const f=x=>{const k=x/w*Math.PI*2;return h*(.42+.17*Math.sin(k*2+seed)+.1*Math.sin(k*5+seed*2)+.07*Math.sin(k*9+seed*3)+.03*Math.sin(k*23+seed))};
  const m=q.createLinearGradient(0,h*.1,0,h);m.addColorStop(0,top);m.addColorStop(1,bot);q.fillStyle=m;q.beginPath();q.moveTo(0,h);for(let x=0;x<=w;x+=3)q.lineTo(x,f(x));q.lineTo(w,h);q.fill();
  if(edge){q.strokeStyle=edge;q.lineWidth=1.4;q.beginPath();for(let x=0;x<=w;x+=3)x?q.lineTo(x,f(x)):q.moveTo(x,f(x));q.stroke()}})}
function skyline(key,w,h,seed,col,lit){return sprite(key,w,h,q=>{let x=0,i=0;while(x<w-20){const bw=Math.min(w-x,22+hsh(i+seed)*34),bh=h*(.3+hsh(i*3+seed)*.62),y=h-bh;const m=q.createLinearGradient(0,y,0,h);m.addColorStop(0,col[0]);m.addColorStop(1,col[1]);q.fillStyle=m;q.fillRect(x,y,bw-2,bh);
    if(hsh(i*9+seed)>.6){q.fillRect(x+bw/2-1.5,y-14,2,14);q.fillStyle="#ff4f6a";q.fillRect(x+bw/2-2,y-16,3,3)}
    for(let wy=y+7;wy<h-8;wy+=9)for(let wx=x+5;wx<x+bw-8;wx+=7)if(hsh(wx*1.7+wy*3.1+seed)>.58){q.fillStyle=lit[Math.floor(hsh(wx+wy)*lit.length)];q.globalAlpha=.25+hsh(wx*2+wy)*.55;q.fillRect(wx,wy,3,4)}q.globalAlpha=1;
    q.fillStyle=lit[i%lit.length];q.globalAlpha=.55;q.fillRect(x,y,bw-2,1.4);q.globalAlpha=1;x+=bw;i++}})}
// soleil rayé façon « synthwave »
function neonSun(g,x,y,r){glow(g,x,y,r*2.5,"#ff3fae",.55);g.drawImage(sprite("sun",160,160,q=>{const m=q.createLinearGradient(0,4,0,156);m.addColorStop(0,"#ffe27a");m.addColorStop(.45,"#ff8a4c");m.addColorStop(1,"#ff2fa8");q.fillStyle=m;q.beginPath();q.arc(80,80,78,0,7);q.fill();q.globalCompositeOperation="destination-out";for(let i=0;i<7;i++)q.fillRect(0,82+i*11,160,1.6+i*1.05)}),x-r,y-r,r*2,r*2)}
// fond commun des petits jeux : dégradé, halos, étoiles et grille en perspective
function arcBg(g,W,H,hue,floor){const t=performance.now()/1000;
  g.drawImage(sprite("arc"+W+"x"+H+"_"+hue+(floor?"f":""),W,H,q=>{const m=q.createLinearGradient(0,0,0,H);m.addColorStop(0,`hsl(${hue} 60% 7%)`);m.addColorStop(.6,`hsl(${hue+18} 58% 12%)`);m.addColorStop(1,`hsl(${hue+40} 60% 17%)`);q.fillStyle=m;q.fillRect(0,0,W,H);
    [[.2,.24,.55,0],[.86,.5,.6,50],[.4,.95,.6,95]].forEach(([x,y,r,d])=>{const R=r*W,b=q.createRadialGradient(x*W,y*H,0,x*W,y*H,R);b.addColorStop(0,`hsl(${hue+d} 90% 55% / .24)`);b.addColorStop(1,`hsl(${hue+d} 90% 55% / 0)`);q.fillStyle=b;q.fillRect(0,0,W,H)});
    starField(q,W,H*.9,70,hue);
    if(floor){const y0=H*.84;const f=q.createLinearGradient(0,y0,0,H);f.addColorStop(0,`hsl(${hue+40} 70% 8%)`);f.addColorStop(1,`hsl(${hue+30} 70% 20%)`);q.fillStyle=f;q.fillRect(0,y0,W,H-y0);q.strokeStyle=`hsl(${hue+60} 95% 68% / .5)`;q.lineWidth=1;q.beginPath();for(let i=-14;i<=14;i++){q.moveTo(W/2+i*14,y0);q.lineTo(W/2+i*64,H)}for(let i=0;i<6;i++){const y=y0+(H-y0)*Math.pow(i/6,1.8);q.moveTo(0,y);q.lineTo(W,y)}q.stroke()}}),0,0,W,H);
  for(let i=0;i<6;i++){const a=.5+.5*Math.sin(t*(1+hsh(i)*2)+i*2);glow(g,hsh(i+hue)*W,hsh(i*4+hue)*H*.8,5+4*a,"#bfe6ff",.55*a)}}
function drawPops(g,list,dt,ox,oy){for(const p of list){p.life-=dt;p.y-=40*dt;popDraw(g,p,p.x-(ox||0),p.y-(oy||0))}
  g.globalAlpha=1;for(let i=list.length-1;i>=0;i--)if(list[i].life<=0)list.splice(i,1)}
function popDraw(g,p,x,y){const k=p.life>1?1+(p.life-1)*3:1;g.save();g.globalAlpha=Math.max(0,Math.min(1,p.life*1.6));g.translate(x,y);g.scale(k,k);g.font="800 20px Chakra Petch, sans-serif";g.textAlign="center";g.lineJoin="round";g.strokeStyle="rgba(10,3,26,.9)";g.lineWidth=5;g.strokeText(p.t,0,0);g.fillStyle=p.col;g.fillText(p.t,0,0);g.restore()}
// texte du tableau de bord, toujours lisible sur le décor
function hudText(g,t,x,y,font,col,al){g.font=font;g.textAlign=al||"left";g.lineJoin="round";g.strokeStyle="rgba(8,3,22,.8)";g.lineWidth=3.5;g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y)}

/* ---------- la moto et son pilote (roue arrière en 0,0 ; roue avant en 46,0 ; y négatif = vers le haut) ---------- */
function drawBike(g,o){const sk=o.skin||mySkin(),mc=MOTO_SKINS[sk.moto]||MOTO_SKINS.base,hc=HELMETS[sk.casque]||HELMETS.base;
  const HR=o.HR,ln=o.lean,t=o.t,limb=(p,w,c)=>{g.lineCap=g.lineJoin="round";for(const [lw,col] of [[w+2.2,"#0a0418"],[w,c]]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.stroke()}};
  const wheel=x=>{g.save();g.translate(x,0);g.fillStyle="#0d0819";g.beginPath();g.arc(0,0,HR,0,7);g.fill();g.rotate(o.spin);
    g.strokeStyle="#3a2d55";g.lineWidth=2.4;g.beginPath();for(let k=0;k<14;k++){const a=k*Math.PI/7,c=Math.cos(a),s=Math.sin(a);g.moveTo(c*(HR-2.4),s*(HR-2.4));g.lineTo(c*(HR+.5),s*(HR+.5))}g.stroke();
    g.strokeStyle="rgba(255,232,170,.8)";g.lineWidth=.8;g.beginPath();for(let k=0;k<9;k++){const a=k*Math.PI*2/9;g.moveTo(0,0);g.lineTo(Math.cos(a)*(HR-4),Math.sin(a)*(HR-4))}g.stroke();
    g.strokeStyle="#ffc94a";g.lineWidth=1.9;g.beginPath();g.arc(0,0,HR-3.8,0,7);g.stroke();g.rotate(-o.spin);
    g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=1.2;g.beginPath();g.arc(0,0,HR-1.3,3.6,5);g.stroke();g.fillStyle="#d9d2ea";g.beginPath();g.arc(0,0,2.7,0,7);g.fill();g.fillStyle="#4a3d66";g.beginPath();g.arc(0,0,1.2,0,7);g.fill();g.restore()};
  // faisceau du phare
  g.globalCompositeOperation="lighter";const hl=g.createLinearGradient(42,0,175,0);hl.addColorStop(0,"rgba(255,244,200,.42)");hl.addColorStop(1,"rgba(255,244,200,0)");g.fillStyle=hl;poly(g,o.ghost?[0,0,0,0,0,0]:[43,-21,175,-52,175,24,43,-15]);g.fill();g.globalCompositeOperation="source-over";
  // flammes d'échappement
  if(o.turbo||o.gas){const n=o.turbo?30:11,f=n*(.75+Math.random()*.5);glow(g,-10-f*.4,-15,o.turbo?26:12,o.turbo?"#ff8a2b":"#ff5fd0",.9);g.fillStyle=o.turbo?"#ff7a2b":"#ff6bdc";poly(g,[-8,-18,-8-f,-15.5+Math.random()*2,-8,-12.5]);g.fill();g.fillStyle="#fff3c4";poly(g,[-8,-16.8,-8-f*.5,-15.2,-8,-13.7]);g.fill()}
  // bras oscillant, échappement, roues
  limb([0,0,19,-6],2.8,"#8d84a8");limb([22,-5,12,-9,2,-14,-7,-15],3.4,"#cfc8e2");wheel(0);wheel(46);limb([0,0,19,-6],1.6,"#b9b0d2");
  // fourche et garde-boue avant
  limb([46,0,37.5,-23],3,"#e6e0f5");g.strokeStyle="#ffc94a";g.lineWidth=2.4;g.beginPath();g.moveTo(42,-11);g.lineTo(38,-22);g.stroke();
  g.strokeStyle="#0a0418";g.lineWidth=5;g.beginPath();g.arc(46,0,HR+3.4,3.75,5.5);g.stroke();g.strokeStyle=mc[1];g.lineWidth=3;g.beginPath();g.arc(46,0,HR+3.4,3.75,5.5);g.stroke();
  // moteur
  g.fillStyle="#0a0418";poly(g,[13,-15,31,-16,34,-6,27,0,16,-1]);g.fill();const en=g.createLinearGradient(0,-15,0,0);en.addColorStop(0,"#8f86ad");en.addColorStop(1,"#3b3155");g.fillStyle=en;poly(g,[14.5,-14,30,-15,32.5,-6.5,26.5,-1.2,17,-2]);g.fill();
  g.strokeStyle="rgba(10,4,24,.75)";g.lineWidth=1;g.beginPath();for(let k=0;k<4;k++){g.moveTo(16,-12.5+k*2.2);g.lineTo(29,-13.2+k*2.2)}g.stroke();g.fillStyle="#ffc94a";g.beginPath();g.arc(22,-4,2.6,0,7);g.fill();
  // carénage : garde-boue arrière, selle, réservoir
  g.fillStyle="#0a0418";poly(g,[-12,-25,4,-22,20,-22.5,28,-27,38,-25,40,-19,31,-13,15,-13.5,3,-17]);g.fill();
  const bd=g.createLinearGradient(0,-26,0,-13);bd.addColorStop(0,mc[0]);bd.addColorStop(.45,mc[1]);bd.addColorStop(1,mc[2]);g.fillStyle=bd;poly(g,[-10,-24,4,-20.6,19,-21,28,-25.5,37,-23.8,38.4,-19.4,30.4,-14.4,15.5,-14.8,4,-18]);g.fill();
  if(sk.moto==="m-galaxie"){g.fillStyle="#fff";for(const [x,y,r] of [[-6,-22.4,.7],[2,-19.6,.6],[9,-18.6,.9],[16,-17.4,.6],[20,-19.8,.8],[35.5,-22.6,.7]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
  if(sk.moto==="m-feu"){g.fillStyle="#ffe08a";poly(g,[38,-20,24,-23.5,27,-21,14,-20.5,18,-18.6,6,-18,20,-15.6,31,-15]);g.fill()}
  g.fillStyle="#fff";poly(g,[24,-21.5,36,-21.3,31,-16.4,26,-16]);g.fill();g.fillStyle="#5fd0ff";poly(g,[27,-20.4,34.4,-20.2,30.8,-17.2,28,-17]);g.fill();
  g.fillStyle="#1b0f33";poly(g,[1,-22.5,21,-23.2,20,-20.6,3,-19.8]);g.fill();
  g.fillStyle="#ff3355";g.fillRect(-11.5,-24.4,3,2.2);glow(g,-10,-23,o.brake?13:7,"#ff3355",o.brake?1:.6);
  // plaque avant et phare
  g.fillStyle="#0a0418";poly(g,[36,-29,42,-27,43.5,-16,38,-16]);g.fill();g.fillStyle="#f6f1ff";poly(g,[37.2,-27.5,41,-26.2,42.2,-17.4,39,-17.4]);g.fill();g.fillStyle="#fff6cf";g.beginPath();g.arc(42.4,-18.5,2.4,0,7);g.fill();glow(g,43,-18.5,12,"#ffe9a0",.9);
  // pilote
  const hip=[13-ln*2.4,-23.5],sh=[21+ln*3.4,-35],hx=23.5+ln*4,hy=-43.5,hb=[34,-29.5];
  limb([hip[0],hip[1],26-ln*1.2,-24.5,21,-9],4.6,"#2374c9");g.fillStyle="#0a0418";rr(g,17,-9.5,10,4.6,2);g.fill();g.fillStyle="#fff";g.fillRect(18,-6.6,8,1.2);
  limb([hip[0],hip[1],(hip[0]+sh[0])/2-1.6,(hip[1]+sh[1])/2,sh[0],sh[1]],7.6,"#2f8fe8");g.strokeStyle="#fff";g.lineWidth=1.5;g.beginPath();g.moveTo(hip[0]+1.5,hip[1]-3);g.lineTo(sh[0]-.4,sh[1]+2.5);g.stroke();
  limb([33,-26,34.5,-31],2.2,"#b9b0d2");limb([sh[0],sh[1]+1,(sh[0]+hb[0])/2-1.4,-28.4,hb[0],hb[1]],3.8,"#5fd0ff");g.fillStyle="#ffc94a";g.beginPath();g.arc(hb[0],hb[1],2.5,0,7);g.fill();
  // foulard qui flotte + casque
  g.strokeStyle="#ffc94a";g.lineWidth=2.6;g.beginPath();g.moveTo(hx-5,hy+6);g.quadraticCurveTo(hx-13,hy+4+Math.sin(t*14)*3,hx-20-o.vel*.006,hy+5+Math.sin(t*14-1.6)*5);g.stroke();
  g.fillStyle="#0a0418";g.beginPath();g.arc(hx,hy,9.4,0,7);g.fill();const hm=g.createRadialGradient(hx-3,hy-4,1,hx,hy,9);hm.addColorStop(0,hc[0]);hm.addColorStop(.4,hc[1]);hm.addColorStop(1,hc[2]);g.fillStyle=hm;g.beginPath();g.arc(hx,hy,8.2,0,7);g.fill();
  g.fillStyle="#0a0418";poly(g,[hx+1,hy-4.6,hx+14,hy-6.4,hx+8.4,hy-2.4]);g.fill();g.fillStyle="#ff4fd8";poly(g,[hx+1,hy-5,hx+12,hy-6.6,hx+7.6,hy-3.4]);g.fill();
  g.fillStyle="#160a2b";poly(g,[hx+1.5,hy-3.2,hx+8.4,hy-2.4,hx+8.2,hy+2.2,hx+2,hy+2.6]);g.fill();g.fillStyle="#ffd36b";poly(g,[hx+2.6,hy-2.2,hx+7.6,hy-1.7,hx+7.4,hy+.2,hx+3,hy+.2]);g.fill();
  if(sk.casque==="c-cornes"){g.fillStyle="#fff3dc";g.strokeStyle="#0a0418";g.lineWidth=1;for(const [x,d] of [[-5,-1],[3,1]]){g.beginPath();g.moveTo(hx+x-d*2,hy-6.5);g.quadraticCurveTo(hx+x+d*1.5,hy-12,hx+x+d*5,hy-15);g.quadraticCurveTo(hx+x+d*4.5,hy-9,hx+x+d*2.4,hy-6);g.closePath();g.fill();g.stroke()}}
  if(sk.casque==="c-couronne"){g.fillStyle="#ffd45a";g.strokeStyle="#7a4a00";g.lineWidth=1;poly(g,[hx-7.5,hy-6,hx-8.5,hy-15,hx-4,hy-11,hx-.5,hy-16.5,hx+3,hy-11,hx+7.5,hy-15,hx+6.5,hy-6]);g.fill();g.stroke();g.fillStyle="#ff4fd8";g.beginPath();g.arc(hx-.5,hy-8.6,1.5,0,7);g.fill();glow(g,hx,hy-11,16,"#ffc94a",.5)}
  g.lineCap="butt";g.lineJoin="miter"}

/* ---------- la voiture de drift, vue de dessus (avant vers la droite) ---------- */
function drawRacer(g,o){const cs=CAR_SKINS[(o.skin||mySkin()).voiture]||CAR_SKINS.base;
  g.save();g.scale(1.12,1.12);
  g.globalCompositeOperation="lighter";const cone=g.createRadialGradient(20,0,4,30,0,165);cone.addColorStop(0,"rgba(255,246,205,.5)");cone.addColorStop(1,"rgba(255,246,205,0)");g.fillStyle=cone;for(const s of [-1,1]){poly(g,o.ghost?[0,0,0,0,0,0]:[18,s*6.5,170,s*6.5-34,170,s*6.5+34]);g.fill()}g.globalCompositeOperation="source-over";
  glow(g,0,0,38,o.hot?"#ff9a3d":cs.s,.75);g.fillStyle="rgba(0,0,0,.5)";rr(g,-19,-8,42,20,7);g.fill();
  if(o.boost)for(const s of [-1,1]){const f=20+Math.random()*16;glow(g,-26,s*4.5,17,"#ff8a2b",.95);g.fillStyle="#ff7a2b";poly(g,[-20,s*4.5-2.8,-20-f,s*4.5,-20,s*4.5+2.8]);g.fill();g.fillStyle="#d9f4ff";poly(g,[-20,s*4.5-1.5,-20-f*.5,s*4.5,-20,s*4.5+1.5]);g.fill()}
  // roues (celles de devant tournent)
  for(const s of [-1,1]){g.fillStyle="#07040f";rr(g,-16,s*9.2-2.2,9,4.4,1.4);g.fill();g.save();g.translate(12.5,s*9);g.rotate(o.steer*.5);rr(g,-4.5,-2.2,9,4.4,1.4);g.fill();g.restore()}
  const body=e=>{g.beginPath();g.moveTo(-20.5-e,-6);g.quadraticCurveTo(-20.5-e,-9.8-e,-16,-9.9-e);g.lineTo(-8,-9.7-e);g.quadraticCurveTo(2,-7.9-e,9,-9.3-e);g.quadraticCurveTo(19,-9-e,21+e,-4);g.quadraticCurveTo(22.4+e,0,21+e,4);g.quadraticCurveTo(19,9+e,9,9.3+e);g.quadraticCurveTo(2,7.9+e,-8,9.7+e);g.lineTo(-16,9.9+e);g.quadraticCurveTo(-20.5-e,9.8+e,-20.5-e,6);g.closePath()};
  body(1.2);g.fillStyle="#060212";g.fill();const m=g.createLinearGradient(0,-10,0,10);m.addColorStop(0,cs.b[0]);m.addColorStop(.28,cs.b[1]);m.addColorStop(.5,cs.b[2]);m.addColorStop(.72,cs.b[1]);m.addColorStop(1,cs.b[0]);body(0);g.fillStyle=m;g.fill();
  g.fillStyle=cs.s;g.fillRect(-20,-2.6,41,2);g.fillRect(-20,.6,41,2);g.strokeStyle="rgba(6,2,18,.4)";g.lineWidth=.8;g.beginPath();g.moveTo(11,-8);g.quadraticCurveTo(16,-6,20,-5.4);g.moveTo(11,8);g.quadraticCurveTo(16,6,20,5.4);g.moveTo(13,-4.6);g.lineTo(17,-4.2);g.moveTo(13,4.6);g.lineTo(17,4.2);g.stroke();
  // vitres et toit
  g.fillStyle="#0b0720";poly(g,[3,-6.6,10,-7.4,11.6,0,10,7.4,3,6.6]);g.fill();poly(g,[-8,-6.3,-13.5,-6.9,-14.4,0,-13.5,6.9,-8,6.3]);g.fill();poly(g,[-8,-7.6,4,-7.4,3,-6.6,-8,-6.6]);g.fill();poly(g,[-8,7.6,4,7.4,3,6.6,-8,6.6]);g.fill();
  g.fillStyle="rgba(150,220,255,.55)";poly(g,[4.4,-5.4,8.6,-6,9.6,-2.6,4.8,-1.6]);g.fill();const rf=g.createLinearGradient(0,-6,0,6);rf.addColorStop(0,cs.r[0]);rf.addColorStop(.5,cs.r[1]);rf.addColorStop(1,cs.r[0]);g.fillStyle=rf;rr(g,-8.6,-6.1,12,12.2,2.6);g.fill();g.fillStyle=cs.s;g.fillRect(-8.4,-2.6,11.4,2);g.fillRect(-8.4,.6,11.4,2);
  // rétroviseurs, aileron, feux
  g.fillStyle=cs.r[0];g.fillRect(5,-11,2.6,2.4);g.fillRect(5,8.6,2.6,2.4);g.fillStyle="#060212";rr(g,-23.6,-10.6,4.6,21.2,1.4);g.fill();g.fillStyle=cs.s;rr(g,-22.8,-9.8,2.6,19.6,1);g.fill();
  for(const s of [-1,1]){g.fillStyle="#fffbe0";g.beginPath();g.ellipse(19.2,s*6.2,2.2,1.7,s*.5,0,7);g.fill();glow(g,20,s*6.2,9,"#fff0b0",.9);g.fillStyle="#ff2f4f";g.fillRect(-19.4,s*7-1.7,2.2,3.4);glow(g,-20,s*7,o.brake?17:8,"#ff2f4f",o.brake?1:.6)}
  g.restore()}

/* ---------- petits personnages et objets des autres jeux ---------- */
function ballAt(g,x,y,r,c1,c2,rot,seams){glow(g,x,y,r*2,c1,.45);g.save();g.translate(x,y);const m=g.createRadialGradient(-r*.35,-r*.4,r*.08,0,0,r);m.addColorStop(0,"#fff");m.addColorStop(.35,c1);m.addColorStop(1,c2);g.fillStyle=m;g.beginPath();g.arc(0,0,r,0,7);g.fill();
  g.save();g.clip();g.rotate(rot);if(seams){g.fillStyle="rgba(70,20,90,.85)";const pent=(cx,cy,k,a0)=>{g.beginPath();for(let i=0;i<5;i++){const a=a0+i*Math.PI*.4;g.lineTo(cx+Math.cos(a)*k,cy+Math.sin(a)*k)}g.closePath();g.fill()};pent(0,0,r*.36,-Math.PI/2);g.strokeStyle="rgba(70,20,90,.75)";g.lineWidth=r*.07;for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*.4;g.beginPath();g.moveTo(Math.cos(a)*r*.36,Math.sin(a)*r*.36);g.lineTo(Math.cos(a)*r*.75,Math.sin(a)*r*.75);g.stroke();pent(Math.cos(a)*r*1.02,Math.sin(a)*r*1.02,r*.32,a+Math.PI)}}
  else if(rot){g.strokeStyle="rgba(120,50,0,.5)";g.lineWidth=r*.16;g.beginPath();g.moveTo(-r,0);g.lineTo(r,0);g.moveTo(0,-r);g.lineTo(0,r);g.stroke()}
  g.restore();g.fillStyle="rgba(255,255,255,.55)";g.beginPath();g.ellipse(-r*.35,-r*.48,r*.28,r*.16,-.6,0,7);g.fill();g.restore()}
function drawBird(g,x,y,r,a,t){glow(g,x,y,r*2.6,"#ffb52e",.6);g.save();g.translate(x,y);g.rotate(a);g.fillStyle="#d9760a";poly(g,[-r*.7,-2,-r*1.5,-r*.5,-r*1.25,1,-r*1.5,r*.4]);g.fill();
  const m=g.createRadialGradient(-3,-6,1,0,0,r*1.1);m.addColorStop(0,"#fff3b8");m.addColorStop(.45,"#ffc94a");m.addColorStop(1,"#e0800f");g.fillStyle="#3a1600";g.beginPath();g.arc(0,0,r+1.2,0,7);g.fill();g.fillStyle=m;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.fillStyle="#fff6dc";g.beginPath();g.ellipse(2,r*.45,r*.6,r*.4,0,0,7);g.fill();
  const w=Math.sin(t)*7;g.fillStyle="#ff4fd8";g.strokeStyle="#5a0f4a";g.lineWidth=1.2;g.beginPath();g.moveTo(1,0);g.quadraticCurveTo(-8,-4-w,-14,-w*1.1);g.quadraticCurveTo(-8,5-w*.3,1,4);g.closePath();g.fill();g.stroke();
  g.fillStyle="#fff";g.beginPath();g.arc(6,-5,4.4,0,7);g.fill();g.fillStyle="#0c0520";g.beginPath();g.arc(7.4,-5,2.1,0,7);g.fill();g.fillStyle="#ff6b3d";poly(g,[11,-2,20,1.4,11,5]);g.fill();g.restore()}
function drawShip(g,x,y,r,t){glow(g,x,y,r*2.6,"#5ee6a8",.6);g.save();g.translate(x,y);const f=6+Math.sin(t*40)*3;glow(g,0,r+3,12,"#5fd0ff",.9);g.fillStyle="#5fd0ff";poly(g,[-4,r*.65,0,r+f,4,r*.65]);g.fill();g.fillStyle="#073323";poly(g,[0,-r-1.5,r+1,r*.75,0,r*.5,-r-1,r*.75]);g.fill();
  const m=g.createLinearGradient(-r,0,r,0);m.addColorStop(0,"#1f9a68");m.addColorStop(.5,"#b6ffe0");m.addColorStop(1,"#1f9a68");g.fillStyle=m;poly(g,[0,-r,r-1,r*.62,0,r*.34,-r+1,r*.62]);g.fill();g.fillStyle="#0c2a4a";g.beginPath();g.ellipse(0,-1,3,5,0,0,7);g.fill();g.fillStyle="#9fe8ff";g.beginPath();g.ellipse(-.8,-2.4,1.2,2,0,0,7);g.fill();g.restore()}
// petit robot du parkour (pieds en x,y)
function drawBot(g,x,y,sq,col,t){glow(g,x,y-13,30,col,.6);g.save();g.translate(x,y);g.scale(1/sq,sq);g.fillStyle="#12052e";rr(g,-7,-5,5,6,2);g.fill();rr(g,2,-5,5,6,2);g.fill();g.strokeStyle="#12052e";g.lineWidth=2;g.beginPath();g.moveTo(0,-25);g.lineTo(0,-31);g.stroke();g.fillStyle="#fff";g.beginPath();g.arc(0,-32,2.6,0,7);g.fill();glow(g,0,-32,9,"#5fd0ff",.6+.4*Math.sin(t*6));
  rr(g,-11.5,-27.5,23,25,7);g.fillStyle="#12052e";g.fill();rr(g,-10,-26,20,22,6);g.fillStyle=col;g.fill();const m=g.createLinearGradient(0,-26,0,-4);m.addColorStop(0,"rgba(255,255,255,.6)");m.addColorStop(.5,"rgba(255,255,255,0)");m.addColorStop(1,"rgba(60,0,60,.4)");g.fillStyle=m;g.fill();
  rr(g,-7.5,-22,15,10,4);g.fillStyle="#12052e";g.fill();const bl=Math.sin(t*1.7)>.985?.8:3.6;g.fillStyle="#7dffff";g.beginPath();g.ellipse(-3.2,-17,1.7,bl/1.6,0,0,7);g.ellipse(3.2,-17,1.7,bl/1.6,0,0,7);g.fill();g.restore()}
// bouée et glisseur vus de dos (centre de la bouée en x,y ; s = demi-largeur)
function drawTube(g,x,y,s,col,suit,tilt,t,air){const f=Math.floor(t*7)%6,tl=Math.round(tilt),k=s/36,far=s<=8;if(!air){g.fillStyle="rgba(4,0,24,.35)";g.beginPath();g.ellipse(x,y+12*k,40*k,12*k,0,0,7);g.fill()}
  g.drawImage(sprite("tube"+col+suit+f+tl+far,100,84,q=>tubeArt(q,50,58,36,col,suit,tl,f/6*Math.PI*2/7,true,far)),x-50*k,y-58*k,100*k,84*k)}
function tubeArt(g,x,y,s,col,suit,tilt,t,air,far){g.save();g.translate(x,y);const k=s/36;g.scale(k,k);if(!air){g.fillStyle="rgba(4,0,24,.35)";g.beginPath();g.ellipse(0,12,40,12,0,0,7);g.fill()}
  // jambes et bouée arrière
  g.fillStyle="#12052e";g.beginPath();g.ellipse(0,0,37.5,20.5,0,0,7);g.fill();g.fillStyle=col;g.beginPath();g.ellipse(0,0,36,19,0,0,7);g.fill();
  g.save();g.beginPath();g.ellipse(0,0,36,19,0,0,7);g.clip();g.fillStyle="#fff";for(let i=0;i<6;i++){const a=i*Math.PI/3+.3;poly(g,[0,0,Math.cos(a)*60,Math.sin(a)*34,Math.cos(a+.36)*60,Math.sin(a+.36)*34]);g.fill()}const m=g.createLinearGradient(0,-19,0,19);m.addColorStop(0,"rgba(255,255,255,.55)");m.addColorStop(.45,"rgba(255,255,255,0)");m.addColorStop(1,"rgba(40,0,60,.55)");g.fillStyle=m;g.fillRect(-40,-20,80,40);g.restore();
  g.fillStyle="#150a33";g.beginPath();g.ellipse(0,-3,19,9,0,0,7);g.fill();
  if(!far){// corps, bras levés, casque
    g.lineCap="round";for(const [w,c] of [[8.4,"#12052e"],[5.6,suit]]){g.strokeStyle=c;g.lineWidth=w;const w1=Math.sin(t*7)*3;g.beginPath();g.moveTo(-9,-17);g.lineTo(-20-tilt*5,-27+w1);g.moveTo(9,-17);g.lineTo(20-tilt*5,-27-w1);g.stroke()}g.lineCap="butt";
    g.fillStyle="#12052e";rr(g,-12.5,-25,25,25,9);g.fill();g.fillStyle=suit;rr(g,-11,-23.5,22,22,8);g.fill();g.fillStyle="rgba(20,0,60,.25)";g.fillRect(2,-22,8,20);g.fillStyle="#ff4fd8";g.fillRect(-11,-13,22,4)}
  const hy=!far?-33:-22;g.fillStyle="#12052e";g.beginPath();g.arc(-tilt*2,hy,12,0,7);g.fill();const h=g.createRadialGradient(-4-tilt*2,hy-5,1,-tilt*2,hy,11);h.addColorStop(0,"#fff");h.addColorStop(.45,suit==="#fff"?col:suit);h.addColorStop(1,"#2a2a7a");g.fillStyle=h;g.beginPath();g.arc(-tilt*2,hy,10.6,0,7);g.fill();g.strokeStyle="#ff4fd8";g.lineWidth=3;g.beginPath();g.moveTo(-tilt*2,hy-10.4);g.lineTo(-tilt*2,hy+8);g.stroke();
  // avant de la bouée devant le corps
  g.save();g.beginPath();g.rect(-40,1,80,22);g.clip();g.strokeStyle=col;g.lineWidth=9;g.beginPath();g.ellipse(0,1,29,12.5,0,0,Math.PI);g.stroke();g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=2;g.beginPath();g.ellipse(0,0,29,12,0,.5,1.6);g.stroke();g.restore();g.restore()}
// créature de l'arène : bord ondulant, reflet et yeux
function drawCell(g,o,r,t){const h=o.x*.01;glow(g,o.x,o.y,r*1.75,o.me?"#ffb52e":o.col,o.me?.75:.45);g.beginPath();const n=28;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,k=r*(1+.025*Math.sin(a*5+t*1.6+h));i?g.lineTo(o.x+Math.cos(a)*k,o.y+Math.sin(a)*k):g.moveTo(o.x+Math.cos(a)*k,o.y+Math.sin(a)*k)}g.closePath();
  g.fillStyle=o.col;g.fill();const m=g.createRadialGradient(o.x-r*.3,o.y-r*.35,r*.05,o.x,o.y,r*1.02);m.addColorStop(0,"rgba(255,255,255,.75)");m.addColorStop(.4,"rgba(255,255,255,.08)");m.addColorStop(.8,"rgba(20,0,50,.12)");m.addColorStop(1,"rgba(20,0,50,.5)");g.fillStyle=m;g.fill();g.strokeStyle="rgba(255,255,255,.65)";g.lineWidth=Math.max(1.4,r*.06);g.stroke();
  const px=o.px==null?o.x:o.px,py=o.py==null?o.y:o.py,dx=o.x-px,dy=o.y-py,d=Math.hypot(dx,dy);if(d>.05){o.ex=(o.ex||0)*.9+dx/d*.1;o.ey=(o.ey||0)*.9+dy/d*.1}o.px=o.x;o.py=o.y;const ex=(o.ex||0)*r*.2,ey=(o.ey||0)*r*.2;
  for(const s of [-1,1]){g.fillStyle="#fff";g.beginPath();g.ellipse(o.x+s*r*.32+ex,o.y-r*.08+ey,r*.21,r*.26,0,0,7);g.fill();g.fillStyle="#12052e";g.beginPath();g.arc(o.x+s*r*.32+ex*1.7,o.y-r*.06+ey*1.7,r*.115,0,7);g.fill()}
  g.strokeStyle="#12052e";g.lineWidth=Math.max(1,r*.06);g.beginPath();g.arc(o.x+ex,o.y+r*.24+ey,r*.18,.3,2.84);g.stroke()}
function puff(g,x,y,r,col){g.drawImage(sprite("puff"+col,64,64,q=>{const m=q.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"#fff");m.addColorStop(.5,"rgba(255,255,255,.6)");m.addColorStop(1,"rgba(255,255,255,0)");q.fillStyle=m;q.fillRect(0,0,64,64);q.globalCompositeOperation="source-in";q.fillStyle=col;q.fillRect(0,0,64,64)}),x-r,y-r,r*2,r*2)}

/* ---------- outils communs des grands jeux : compte à rebours, record affiché ---------- */
function countdown(after){
  const box=document.createElement("div");box.className="gcount";stage.appendChild(box);
  const steps=["3","2","1",TT("GO !")];let i=0;
  const show=()=>{if(!box.isConnected)return;box.textContent=steps[i];box.classList.remove("pop");void box.offsetWidth;box.classList.add("pop");
    if(ac())tone(i<3?520:1046,i<3?.12:.25,null,"triangle",.14);
    i++;if(i<steps.length)later(show,650);else later(()=>{box.remove();after()},450)};
  show();
}
function bestOf(c){const m=boardFor(c.id).find(r=>r.uid===myId);return m?m.v:null}
function drawBest(g,c,best,x,y){if(best==null)return;hudText(g,TT("Record :")+" "+c.fmt(best),x,y,"700 12px Chakra Petch, sans-serif","rgba(255,255,255,.8)")}

/* ---------- 1. Moto cascade : physique, rampes, trous, saltos, pièces et turbos ---------- */
function runMoto(c){
  clearGame(); stage.classList.add("top");
  const W=420,H=520,SEG=24,GRAV=1150,HR=12,L=46,LH=Math.hypot(L/2,36),STEP=1/120,best=bestOf(c);
  stage.innerHTML=`<div class="msg"><span class="mega num" id="mm" style="font-size:34px">0</span> points · <span class="num" id="md">0</span> m · saltos <span class="num" id="mf">0</span></div>
    ${gameCanvas(W,H,"max-height:56vh")}${holdPad([["l","◀","Freiner / backflip en l'air"],["r","▶","Accélérer / frontflip en l'air"]])}
    <p class="msg">▶ (ou flèche droite) : accélérer, et en l'air tourner en avant (frontflip). ◀ (ou flèche gauche) : freiner, et en l'air tourner en arrière (backflip). Prends les grands tremplins à fond pour voler au-dessus des trous, enchaîne plusieurs flips dans un même saut pour un énorme bonus, et retombe sur les deux roues pour un atterrissage parfait !</p>`;
  const cv=$("cv"),g=gctx(cv),keys={},GH=ghostFor(c),seed=GH?GH.seed:newSeed(),RND=seeded(seed),rec=ghostRec();let gT=0,trT=0;lastRun=null;
  bindHold(keys,{ArrowRight:"r",KeyD:"r",ArrowUp:"r",ArrowLeft:"l",KeyA:"l",KeyQ:"l",ArrowDown:"l"});
  // terrain : une hauteur tous les SEG pixels (NaN = trou), pièces et turbos
  const gr=[],coins=[],pads=[];for(let i=0;i<26;i++)gr.push(0);
  const lastY=()=>{for(let i=gr.length-1;i>=0;i--)if(!isNaN(gr[i]))return gr[i];return 0};
  const rowCoins=(i0,n,lift)=>{for(let k=0;k<n;k++){const i=i0+k;if(!isNaN(gr[i]))coins.push({x:i*SEG+SEG/2,y:gr[i]-(lift||38)})}};
  const gen=()=>{const d=Math.min(1,gr.length/1400),b=lastY(),t=RND(),start=gr.length;
    if(gr.length>50&&t<.2){// grand saut : turbo, grande descente pour prendre de la vitesse, tremplin, trou, longue réception en pente
      pads.push({x:(start+1)*SEG,used:false});for(let i=1;i<=2;i++)gr.push(b);
      const dn=170+RND()*40;for(let i=1;i<=18;i++)gr.push(b+dn*(1-Math.cos(Math.PI*i/18))/2);for(let i=0;i<3;i++)gr.push(b+dn);
      const kick=50+RND()*15;for(let i=1;i<=7;i++)gr.push(b+dn-kick*(i/7)*(i/7));const lip=b+dn-kick,top=gr.length,gap=5+(d*2|0);for(let i=0;i<gap;i++)gr.push(NaN);
      const l0=lip+45,drop=420+RND()*120;for(let i=0;i<28;i++)gr.push(l0+drop*Math.pow(i/28,1.1));for(let i=1;i<=6;i++)gr.push(l0+drop+i*2);
      for(let k=0;k<gap+8;k++){const f=(k+.5)/(gap+8);coins.push({x:(top+k)*SEG+SEG/2,y:lip-90-Math.sin(f*Math.PI)*90+f*f*drop*.45})}}
    else if(t<.36){const n=8+RND()*10|0,a=(25+RND()*55*(.6+d))*(RND()<.6?-1:1);for(let i=1;i<=n;i++)gr.push(b+a*Math.sin(Math.PI*i/n));if(RND()<.6)rowCoins(start+2,Math.min(5,n-3),44)}
    else if(t<.62){const n=5+RND()*3|0,rise=55+RND()*45+60*d;if(RND()<.5)pads.push({x:(start+1)*SEG,used:false});
      for(let i=1;i<=n;i++)gr.push(b-rise*i/n);
      const top=gr.length,gap=3+Math.round(RND()*2+d*4);for(let i=0;i<gap;i++)gr.push(NaN);
      const land=b-rise*.35+RND()*30;for(let i=0;i<8;i++)gr.push(land+i*5);
      for(let k=0;k<gap;k++){const f=(k+.5)/gap;coins.push({x:(top+k)*SEG+SEG/2,y:b-rise-60-Math.sin(f*Math.PI)*60})}}
    else if(t<.74){for(let i=1;i<=10;i++)gr.push(b+(i%2?-(8+d*14):0))}
    else{const dy=(RND()-.45)*(110+80*d),n=10;for(let i=1;i<=n;i++)gr.push(b+dy*i/n);if(RND()<.35)pads.push({x:(start+2)*SEG,used:false});else rowCoins(start+3,5,36)}};
  // adoucit les creux en V au début de chaque morceau (sinon la moto s'y coince ou s'y écrase)
  const smooth=s0=>{for(let p=0;p<3;p++)for(let i=Math.max(1,s0-3);i<=Math.min(gr.length-2,s0+3);i++){const a=gr[i-1],b=gr[i],c2=gr[i+1];if(!isNaN(a)&&!isNaN(b)&&!isNaN(c2))gr[i]=(a+2*b+c2)/4}};
  const need=i=>{while(gr.length<i+3){const s0=gr.length;gen();smooth(s0)}};
  const P=(x,y)=>({x,y,px:x,py:y});
  let rw=P(70,-HR),fw=P(70+L,-HR),hd=P(70+L/2,-HR-36);
  let over=false,go=false,maxX=rw.x,bonus=0,flips=0,acc=0,prevA=0,airT=0,camX=0,camY=-H*.55,shake=0,spin=0,acu=0,turbo=0,coinN=0,stuck=0;const pops=[],fx=makeParts();
  const stars=Array.from({length:60},()=>({x:Math.random()*W,y:Math.random()*H*.6,s:Math.random()*1.6+.4}));
  const ZONES=["#5fd0ff","#ff4fd8","#5ee6a8","#ffc94a","#b48cff"];let leanV=0;
  const cons=(a,b,len)=>{const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,k=(d-len)/d*.5;a.x+=dx*k;a.y+=dy*k;b.x-=dx*k;b.y-=dy*k};
  const collide=w=>{let hit=null;const i0=Math.floor(w.x/SEG);need(i0+2);
    for(let i=i0-1;i<=i0+1;i++){if(i<0)continue;const a=gr[i],b=gr[i+1];if(isNaN(a)||isNaN(b))continue;
      const x1=i*SEG,x2=x1+SEG,sx=x2-x1,sy=b-a,l2=sx*sx+sy*sy;let t=((w.x-x1)*sx+(w.y-a)*sy)/l2;t=Math.max(0,Math.min(1,t));
      const cx=x1+sx*t,cy=a+sy*t,dx=w.x-cx,dy=w.y-cy,d=Math.hypot(dx,dy);
      if(d<HR&&(dy<0||d<HR*.5)){const nx=d?dx/d:0,ny=d?dy/d:-1;w.x=cx+nx*HR;w.y=cy+ny*HR;
        let vx=w.x-w.px,vy=w.y-w.py;const vn=vx*nx+vy*ny;if(vn<0){vx-=nx*vn*1.15;vy-=ny*vn*1.15}
        w.px=w.x-vx;w.py=w.y-vy;hit={nx,ny}}}
    return hit};
  const groundAt=x=>{const i=Math.floor(x/SEG);need(i+2);const a=gr[i],b=gr[i+1];if(isNaN(a)||isNaN(b))return NaN;return a+(b-a)*(x/SEG-i)};
  const total=()=>Math.floor((maxX-70)/30)+bonus;
  const crash=why=>{if(over)return;over=true;shake=12;fx.burst(hd.x,hd.y,30,320,"#ff4fd8",.8,3);fx.burst(hd.x,hd.y,16,200,"#5fd0ff",.7,2.5);stage.classList.add("flash");if(ac())tone(110,.25,null,"sawtooth",.15);
    $("mm").parentElement.insertAdjacentHTML("beforeend",` · <b style="color:var(--bad)">${TT(why)}</b>`);lastRun={c:c.id,v:total(),seed,data:rec.data,gh:GH};later(()=>finish(c,total()),1100)};
  const physics=()=>{
    for(const p of [rw,fw,hd]){const vx=(p.x-p.px)*.9995,vy=(p.y-p.py)*.9995;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+GRAV*STEP*STEP}
    for(let k=0;k<5;k++){cons(rw,fw,L);cons(rw,hd,LH);cons(fw,hd,LH)}
    const hr=collide(rw),hf=collide(fw);const ax=fw.x-rw.x,ay=fw.y-rw.y,al=Math.hypot(ax,ay)||1,ux=ax/al,uy=ay/al,pxv=-uy,pyv=ux;
    if(!over&&go&&(keys.r||turbo>0)){if(hr){const tx=-hr.ny,ty=hr.nx,sp=Math.hypot(rw.x-rw.px,rw.y-rw.py)/STEP,mx=turbo>0?760:560,ac2=turbo>0?1700:950;
        if(sp<mx){rw.px-=tx*ac2*STEP*STEP;rw.py-=ty*ac2*STEP*STEP}}
      if(keys.r){const s=(hr&&hf?0:hr||hf?.3:1.75)*300*STEP*STEP;fw.px-=pxv*s;fw.py-=pyv*s;rw.px+=pxv*s;rw.py+=pyv*s}}
    // ◀ : freine seulement quand les deux roues touchent le sol (au décollage on peut déjà lancer le backflip)
    if(!over&&go&&keys.l){if(hr&&hf){for(const w of [rw,fw]){w.px+=(w.x-w.px)*.025;w.py+=(w.y-w.py)*.025}}
      const s=(hr&&hf?.25:hr||hf?.7:2.5)*300*STEP*STEP;fw.px+=pxv*s;fw.py+=pyv*s;rw.px-=pxv*s;rw.py-=pyv*s}
    // en l'air sans toucher aux flèches : la rotation ralentit doucement (atterrir est plus facile)
    if(!hr&&!hf&&!keys.l&&!keys.r){const vr=((fw.x-fw.px)-(rw.x-rw.px))*pxv+((fw.y-fw.py)-(rw.y-rw.py))*pyv,k=vr*.012;fw.px+=pxv*k;fw.py+=pyv*k;rw.px-=pxv*k;rw.py-=pyv*k}
    return {g:!!(hr||hf),both:!!(hr&&hf)}};
  countdown(()=>{go=true});
  gameLoop(dt=>{
    acu+=dt;let ground=true;turbo=Math.max(0,turbo-dt);
    while(acu>=STEP){acu-=STEP;const st=physics();ground=st.g;
      const a=Math.atan2(fw.y-rw.y,fw.x-rw.x);let da=a-prevA;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;prevA=a;
      if(!ground){acc+=da;airT+=STEP}else{if(airT>.25&&!over){const n=Math.floor((Math.abs(acc)+.7)/(2*Math.PI));
          fx.burst((rw.x+fw.x)/2,(rw.y+fw.y)/2+HR,14,260,"#ffc94a",.5,2.5);
          if(n>0){const front=acc>0,pts=(front?150:100)*n*n;flips+=n;bonus+=pts;$("mf").textContent=flips;popText(pops,(n>1?n+"× ":"")+(front?"FRONTFLIP !":"BACKFLIP !")+" +"+pts,rw.x,rw.y-60,front?"#5fd0ff":"#ffc94a");shake=4+n*2;if(ac())tone(660+n*220,.15,null,"triangle",.13)}
          if(st.both&&airT>.5){bonus+=50;popText(pops,TT("Parfait !")+" +50",rw.x,rw.y-(n>0?90:60),"#5ee6a8");if(ac())tone(1318,.08,null,"sine",.1)}}acc=0;airT=0}
      if(!over){const gh=groundAt(hd.x);if(!isNaN(gh)&&hd.y>gh-6)crash("Chute !");
        const lo=Math.max(...gr.slice(Math.max(0,Math.floor(rw.x/SEG)-30),Math.floor(rw.x/SEG)+5).filter(v=>!isNaN(v)));if(rw.y>lo+420)crash("Tombé dans le trou !")}}
    if(!over){
      for(const k of coins){if(!k.t&&Math.hypot(k.x-(rw.x+fw.x)/2,k.y-(rw.y+fw.y)/2+10)<30){k.t=1;bonus+=10;coinN++;fx.burst(k.x,k.y,10,160,"#ffc94a",.4,2.5);popText(pops,"+10",k.x,k.y-14);if(ac())tone(1175+Math.random()*200,.05,null,"square",.05)}}
      for(const p of pads){if(!p.used&&ground&&Math.abs(rw.x-p.x-SEG)<SEG*1.2){p.used=true;turbo=1.3;bonus+=10;popText(pops,TT("TURBO !"),rw.x,rw.y-70,"#ffc94a");shake=5;if(ac())tone(440,.25,null,"sawtooth",.1)}}}
    if(!over&&(keys.r||turbo>0)&&ground&&go&&Math.random()<.8)fx.add(rw.x-6,rw.y+HR-3,-80-Math.random()*90,-20-Math.random()*60,.45,turbo>0?"rgba(255,201,74,.7)":"rgba(190,160,255,.55)",3);
    if(!over&&go){gT+=dt;rec.tick(dt,rw.x,rw.y,Math.atan2(fw.y-rw.y,fw.x-rw.x),total());trT+=dt;const sk=mySkin();if(sk.trainee&&Math.hypot(rw.x-rw.px,rw.y-rw.py)/STEP>70)addTrail(fx,sk.trainee,rw.x-10,rw.y-12,0,0,trT)}
    if(!over){maxX=Math.max(maxX,rw.x);const m=Math.floor((maxX-70)/30);$("md").textContent=m;$("mm").textContent=total()}
    spin+=(Math.hypot(rw.x-rw.px,rw.y-rw.py))/HR;
    const vel=Math.hypot(rw.x-rw.px,rw.y-rw.py)/STEP;
    // anti-blocage : coincé au fond d'un creux en accélérant -> petite poussée vers l'avant
    if(!over&&go&&keys.r&&ground&&vel<30){stuck+=dt;if(stuck>.8){stuck=0;for(const w of [rw,fw,hd]){w.px-=2.2;w.py+=1.6}}}else stuck=0;
    // caméra
    const tx=(rw.x+fw.x)/2-W*.36,ty=(rw.y+fw.y)/2-H*.58;camX+=(tx-camX)*Math.min(1,dt*6);camY+=(ty-camY)*Math.min(1,dt*4);
    const sx=camX+(shake?(Math.random()-.5)*shake:0),sy=camY+(shake?(Math.random()-.5)*shake:0);shake=Math.max(0,shake-dt*30);
    // décor : ciel, soleil, montagnes et ville en parallaxe
    const T=performance.now()/1000,zone=ZONES[Math.floor(Math.max(0,sx)/12000)%ZONES.length];
    g.drawImage(sprite("mSky",W,H,q=>{const m=q.createLinearGradient(0,0,0,H*.8);m.addColorStop(0,"#0a0424");m.addColorStop(.38,"#2b0d52");m.addColorStop(.68,"#7a1c78");m.addColorStop(.88,"#e0487f");m.addColorStop(1,"#ff8a5c");q.fillStyle=m;q.fillRect(0,0,W,H);starField(q,W,H*.45,90,3)}),0,0,W,H);
    for(let i=0;i<8;i++){const a=.5+.5*Math.sin(T*2+i*1.7);glow(g,stars[i].x,stars[i].y*.6,4+4*a,"#d5ecff",.7*a)}
    neonSun(g,W*.68,H*.36,66);
    g.fillStyle="rgba(255,170,190,.16)";for(let i=0;i<4;i++){const x=((i*170-sx*.02-T*4)%(W+240)+W+240)%(W+240)-120,y=60+i*34;rr(g,x,y,90+i*16,7,4);g.fill();rr(g,x+22,y-6,48,7,4);g.fill()}
    tileX(g,ridge("mR1",840,190,1.2,"#5a1c74","#a8347e","rgba(255,150,210,.4)"),sx*.04,H*.36,840,190,W);
    tileX(g,skyline("mCity",900,170,5,["#2a1050","#5c1c66"],["#ffd36b","#5fd0ff","#ff8be6"]),sx*.09,H*.45,900,170,W);
    g.fillStyle="#5c1c66";g.fillRect(0,H*.45+168,W,120);
    tileX(g,ridge("mR2",760,200,4.1,"#260b45","#14062c","rgba(176,76,255,.55)"),sx*.18,H*.55,760,200,W);
    g.fillStyle="#14062c";g.fillRect(0,H*.55+199,W,H);
    {const f=g.createLinearGradient(0,H*.5,0,H*.9);f.addColorStop(0,"rgba(255,95,190,0)");f.addColorStop(1,"rgba(120,40,190,.28)");g.fillStyle=f;g.fillRect(0,H*.5,W,H*.5)}
    if(vel>480||turbo>0){g.lineWidth=2;for(let i=0;i<11;i++){const y=Math.random()*H,x=Math.random()*W,l=50+Math.random()*90;const q=g.createLinearGradient(x-l,0,x,0);q.addColorStop(0,"rgba(255,255,255,0)");q.addColorStop(1,turbo>0?"rgba(255,211,107,.6)":"rgba(255,255,255,.28)");g.strokeStyle=q;g.beginPath();g.moveTo(x,y);g.lineTo(x-l,y);g.stroke()}}
    // sol : terre en couches, quadrillage lumineux et bord néon
    const i0=Math.max(0,Math.floor(sx/SEG)-2),i1=Math.floor((sx+W)/SEG)+3;need(i1);
    // lueur au fond des trous
    for(let i=i0;i<=i1;i++)if(isNaN(gr[i])&&!isNaN(gr[i-1])){let j=i;while(isNaN(gr[j])&&j<i1+40){j++;need(j)}const x1=(i-1)*SEG-sx,x2=j*SEG-sx,y=Math.max(0,Math.min(H,gr[i-1]-sy+30)),f=g.createLinearGradient(0,y,0,H+40);f.addColorStop(0,"rgba(10,3,24,0)");f.addColorStop(.35,"rgba(10,3,24,.92)");f.addColorStop(1,"#8e1f44");g.fillStyle=f;g.fillRect(x1,y,x2-x1,H+40-y);i=j}
    let run=[];const trace=dy=>{g.beginPath();run.forEach((p,k)=>k?g.lineTo(p[0],p[1]+dy):g.moveTo(p[0],p[1]+dy))};
    const flush=()=>{if(run.length>1){const a=run[0],z=run[run.length-1],mn=Math.min(...run.map(p=>p[1])),gf=g.createLinearGradient(0,mn,0,mn+240);gf.addColorStop(0,"#3a1764");gf.addColorStop(.35,"#220c43");gf.addColorStop(1,"#0c0420");
        g.beginPath();g.moveTo(a[0],H+20);run.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(z[0],H+20);g.closePath();g.fillStyle=gf;g.fill();
        g.lineJoin="round";g.lineWidth=2;for(const [d,al] of [[26,.3],[52,.2],[84,.12],[122,.07]]){trace(d);g.strokeStyle=`rgba(200,140,255,${al})`;g.stroke()}
        g.lineWidth=1;g.strokeStyle="rgba(200,140,255,.13)";g.beginPath();run.forEach(p=>{if(Math.round((p[0]+sx)/SEG)%2)return;g.moveTo(p[0],p[1]+4);g.lineTo(p[0],p[1]+122)});g.stroke();
        // parois au bord des trous
        g.fillStyle=zone;g.globalAlpha=.5;g.fillRect(a[0]-1,a[1],2,60);g.fillRect(z[0]-1,z[1],2,60);g.globalAlpha=1;
        trace(4);g.strokeStyle="#12052a";g.lineWidth=9;g.stroke();trace(0);g.globalAlpha=.25;g.strokeStyle=zone;g.lineWidth=13;g.stroke();g.globalAlpha=.55;g.lineWidth=7;g.stroke();g.globalAlpha=1;g.strokeStyle="#f4fdff";g.lineWidth=2.2;g.stroke()}run=[]};
    // palmiers néon et lampadaires plantés sur le terrain
    for(let i=i0-2;i<=i1+2;i++){if(i<4||i%9!==4||isNaN(gr[i])||isNaN(gr[i+1])||isNaN(gr[i-1]))continue;const x=i*SEG-sx,y=gr[i]-sy,k=hsh(i);
      if(k<.45){const h=46+hsh(i*2)*26,b=(k-.2)*30;g.lineCap="round";g.strokeStyle="#3b1666";g.lineWidth=5;g.beginPath();g.moveTo(x,y+3);g.quadraticCurveTo(x+b*.2,y-h*.5,x+b,y-h);g.stroke();glow(g,x+b,y-h,34,"#5ee6a8",.35);
        for(let q=0;q<7;q++){const a=-Math.PI*(q/6),sw=Math.sin(T*1.6+i+q)*2;g.strokeStyle=q%2?"#2fb98a":"#7dffc9";g.lineWidth=3;g.beginPath();g.moveTo(x+b,y-h);g.quadraticCurveTo(x+b+Math.cos(a)*15,y-h+Math.sin(a)*15-5,x+b+Math.cos(a)*26,y-h+Math.sin(a)*12+9+sw);g.stroke()}g.lineCap="butt"}
      else if(k<.72){g.strokeStyle="#4a2c78";g.lineWidth=3;g.beginPath();g.moveTo(x,y+2);g.lineTo(x,y-52);g.lineTo(x+13,y-58);g.stroke();g.fillStyle="#fff2c0";rr(g,x+8,y-60,12,4,2);g.fill();glow(g,x+14,y-55,30,"#ffd36b",.75)}}
    for(let i=i0;i<=i1;i++){if(isNaN(gr[i]))flush();else run.push([i*SEG-sx,gr[i]-sy])}flush();
    for(let i=i0;i<=i1;i++)if(!isNaN(gr[i])&&(isNaN(gr[i+1])||(i&&isNaN(gr[i-1])))){const x=i*SEG-sx,y=gr[i]-sy,on=Math.sin(T*9)>0;g.fillStyle="#2a1248";g.fillRect(x-1.5,y-13,3,13);g.fillStyle=on?"#ff4f6a":"#7a1c34";g.beginPath();g.arc(x,y-15,3,0,7);g.fill();if(on)glow(g,x,y-15,15,"#ff4f6a",.9)}
    for(let m=Math.max(1,Math.ceil(sx/3000))*100;m*30<sx+W;m+=100){const x=m*30+70,gy=groundAt(x);if(isNaN(gy))continue;const X=x-sx,Y=gy-sy;
      g.fillStyle="#d9d2ea";g.fillRect(X-1.5,Y-52,3,52);g.fillStyle="#0a0418";rr(g,X-27,Y-72,54,22,5);g.fill();g.strokeStyle="#ffc94a";g.lineWidth=2;g.stroke();g.fillStyle="#ffc94a";g.font="800 13px Chakra Petch, sans-serif";g.textAlign="center";g.fillText(m+" m",X,Y-56)}
    // turbos et pièces
    for(const p of pads){if(p.x-sx<-60||p.x-sx>W+60)continue;const gy=groundAt(p.x+SEG),gy2=groundAt(p.x+SEG+6);if(isNaN(gy)||isNaN(gy2))continue;g.save();g.translate(p.x+SEG-sx,gy-sy);g.rotate(Math.atan2(gy2-gy,6));g.globalAlpha=p.used?.3:1;
      if(!p.used)glow(g,0,-4,46,"#ffb52e",.6+.25*Math.sin(T*8));g.fillStyle="#241038";rr(g,-28,-5,56,7,3);g.fill();g.strokeStyle="#ffc94a";g.lineWidth=1.6;g.stroke();
      for(let k=0;k<4;k++){const on=(Math.floor(T*10)+4-k)%4===0;g.fillStyle=on?"#fff6cf":"#ffc94a";poly(g,[-22+k*13,-14,-15+k*13,-9.5,-22+k*13,-5,-17+k*13,-5,-10+k*13,-9.5,-17+k*13,-14]);g.fill()}g.restore()}
    for(const k of coins){if(k.t||k.x-sx<-20||k.x-sx>W+20)continue;coinAt(g,k.x-sx,k.y-sy+Math.sin(T*3+k.x*.02)*2,9,T*4+k.x*.01)}
    // ombre, poussière, moto et pilote
    {const mx=(rw.x+fw.x)/2,gy=groundAt(mx);if(!isNaN(gy)){const h=Math.max(0,gy-(rw.y+fw.y)/2-HR),k=Math.max(0,1-h/320);g.fillStyle=`rgba(4,0,14,${.5*k})`;g.beginPath();g.ellipse(mx-sx,gy-sy+1,34*(.55+.45*k),5*k+1,0,0,7);g.fill()}}
    fx.draw(g,dt,sx,sy,500);
    leanV+=(((keys.r?1:0)-(keys.l?1:0))-leanV)*Math.min(1,dt*9);
    const gp=GH?GH.pose(gT):null;if(gp&&gp.x-sx>-90&&gp.x-sx<W+60)drawGhost(g,gp.x-sx,gp.y-sy,gp.a,ghostName(GH),q=>drawBike(q,{ghost:1,HR,lean:0,t:T,spin:gp.x/HR,vel:200,skin:GH.skin}));
    g.save();g.translate(rw.x-sx,rw.y-sy);g.rotate(Math.atan2(fw.y-rw.y,fw.x-rw.x));drawBike(g,{HR,lean:leanV,t:T,spin,turbo:turbo>0&&!over,gas:keys.r&&ground&&!over,brake:keys.l&&ground,vel});g.restore();
    vignette(g,W,H,.8);
    drawPops(g,pops,dt,sx,sy);
    if(!ground&&!over&&Math.abs(acc)>.9){const deg=Math.round(Math.abs(acc)*180/Math.PI),col=acc<0?"#ffc94a":"#5fd0ff",a0=-Math.PI/2;glow(g,W/2,76,64,col,.35);g.lineWidth=6;g.strokeStyle="rgba(255,255,255,.16)";g.beginPath();g.arc(W/2,76,28,0,7);g.stroke();g.strokeStyle=col;g.beginPath();g.arc(W/2,76,28,a0,a0+acc%(Math.PI*2),acc<0);g.stroke();
      hudText(g,deg+"°",W/2,81,"800 15px Chakra Petch, sans-serif","#fff","center");hudText(g,acc<0?"BACKFLIP":"FRONTFLIP",W/2,126,"800 19px Chakra Petch, sans-serif",col,"center")}
    drawBest(g,c,best,10,18);if(gp){const ah=Math.round((rw.x-gp.x)/30);hudText(g,`👻 ${ghostName(GH)} : ${gp.s}`,10,36,"700 12px Chakra Petch, sans-serif","#d9f4ff");hudText(g,(ah>=0?"+":"")+ah+" m",10,53,"800 13px Chakra Petch, sans-serif",ah>=0?"#5ee6a8":"#ff6b8a")}if(turbo>0){hudText(g,TT("TURBO !"),W-12,20,"800 15px Chakra Petch, sans-serif","#ffc94a","right");g.fillStyle="rgba(8,3,22,.7)";rr(g,W-92,27,80,6,3);g.fill();g.fillStyle="#ffc94a";rr(g,W-92,27,Math.max(4,80*Math.min(1,turbo/1.3)),6,3);g.fill()}
  });
}

/* ---------- 2. Toboggan fou : descente en pseudo-3D, relief, tremplins et adversaires ---------- */
function runSlide(c){
  clearGame(); stage.classList.add("top");
  const W=420,H=520,SEGL=200,ROADW=1100,CAMH=1000,DEPTH=.84,DRAW=120,N=1500,MAXS=SEGL*36,best=bestOf(c);
  const PZ=DEPTH*CAMH*(H/2)/(H/2-78);
  stage.innerHTML=`<div class="msg"><span class="mega num" id="sp" style="font-size:34px">0</span> points · <span class="num" id="sm">0</span> m · position <span class="num" id="sr">–</span></div>
    ${gameCanvas(W,H,"max-height:56vh")}${holdPad([["l","◀","Aller à gauche"],["r","▶","Aller à droite"]])}
    <p class="msg">Glisse jusqu'en bas ! ◀ ▶ ou les flèches pour te diriger. Dans les virages, la vitesse te pousse vers le bord : ne sors pas du toboggan. Les flèches jaunes donnent un turbo. Les tremplins roses te font sauter par-dessus le vide jusqu'au morceau de toboggan suivant, plus bas : arrive vite et bien au centre pour ne pas tomber ! Tu peux pousser les autres dehors, et les 3 premiers à l'arrivée gagnent un gros bonus !</p>`;
  const cv=$("cv"),g=gctx(cv),keys={};
  bindHold(keys,{ArrowLeft:"l",KeyA:"l",KeyQ:"l",ArrowRight:"r",KeyD:"r"});
  let dragX=null;cv.onpointerdown=e=>{e.preventDefault();dragX=cvPoint(cv,e).x;try{cv.setPointerCapture(e.pointerId)}catch(_){}};
  cv.onpointermove=e=>{if(dragX==null)return;const x=cvPoint(cv,e).x;px+=(x-dragX)/150;dragX=x};cv.onpointerup=cv.onpointercancel=()=>{dragX=null};
  // piste : virages, relief, turbos, tremplins
  const segs=[];
  while(segs.length<N){const d=Math.min(1,segs.length/N);
    const st=12+Math.random()*30|0;for(let i=0;i<st&&segs.length<N;i++)segs.push({curve:0,st:true});
    const len=30+Math.random()*40|0,cu=(2.2+Math.random()*3+d*3.5)*(Math.random()<.5?-1:1);
    for(let i=0;i<len&&segs.length<N;i++){const e=Math.min(1,i/8,(len-i)/8);segs.push({curve:cu*e})}}
  let yy=0,ph=0;segs.forEach((s,i)=>{ph+=.035+.02*Math.sin(i*.013);yy+=Math.sin(ph)*28-6;s.y=yy;
    s.boost=(i>40&&i%37===0)?(Math.random()*1.2-.6):null;s.finish=i>=N-6;s.ramp=false});
  // tremplins ; la plupart sont suivis d'un trou : on saute jusqu'au morceau de toboggan suivant, plus bas
  const straight=(a,b)=>{for(let j=a;j<=b;j++)if(!segs[j]||!segs[j].st)return false;return true};
  {let nextR=70;for(let i=0;i<N;i++){const s=segs[i];if(i<nextR||i>=N-60||!s.st||!straight(i-3,i+2))continue;
    s.ramp=true;nextR=i+75+Math.random()*35|0;
    if(Math.random()<.75){const G=7+Math.random()*4+Math.min(1,i/N)*4|0,DROP=900+Math.random()*900;
      for(let k=1;k<=G;k++){segs[i+k].gap=true;segs[i+k].boost=null}segs[i+G+1].land=true;
      for(let j=i+1;j<N;j++)segs[j].y-=DROP*Math.min(1,(j-i)/(G+1))}}}
  segs.forEach((s,i)=>{if(s.ramp)for(let k=1;k<4;k++)if(segs[i-k])segs[i-k].rampIn=true});
  let pos=0,px=0,speed=0,boost=0,over=false,go=false,bonus=0,shake=0,jy=0,jv=0,air=0,airT=0,gapJ=false,lastBi=0,bgX=0,tiltV=0;const pops=[],fx=makeParts();const FOG=Array.from({length:9},(_,i)=>{const k=.12+i*.08,mix=(a,b,c2)=>`rgb(${Math.round(a+(150-a)*k)},${Math.round(b+(70-b)*k)},${Math.round(c2+(170-c2)*k)})`;return [mix(138,53,221),mix(214,47,180),mix(224,243,255),mix(22,146,205),mix(26,163,220)]});
  const NAMES=["Zorg","Nova","Blip","Kiwi","Turbo","Mochi","Vega"],COLS=["#ff6b8a","#5ee6a8","#ffc94a","#5fd0ff","#ff9f43","#ff4fd8","#a78bfa"];
  const bots=NAMES.map((n,i)=>({n,col:COLS[i],z:PZ+SEGL*(1+(i%4)*1.2),x:[-.6,.6,-.2,.2,-.75,.75,0][i],sp:MAXS*(.86+Math.random()*.12),out:false,lane:Math.random()*1.4-.7,done:false}));
  const segAt=z=>segs[Math.floor(z/SEGL)%N];
  const place=()=>1+bots.filter(b=>!b.out&&(b.done?b.doneT:b.z)>(pos+PZ)).length;
  const end=(why,good)=>{if(over)return;over=true;if(!good){shake=14;stage.classList.add("flash");if(ac())tone(140,.3,null,"sawtooth",.15)}
    else if(ac())tone(990,.3,null,"triangle",.15);
    $("sp").parentElement.insertAdjacentHTML("beforeend",` · <b style="color:var(--${good?"good":"bad"})">${TT(why)}</b>`);later(()=>finish(c,Math.floor(pos/(SEGL*2))+bonus),1300)};
  countdown(()=>{go=true});
  gameLoop(dt=>{
    if(!over&&go){
      const ps=segAt(pos+PZ),pct=speed/MAXS;
      speed=Math.min(MAXS*(1+boost),speed+MAXS*.35*dt);boost=Math.max(0,boost-dt*.4);
      const steer=dt*2.4*Math.max(.35,pct);if(keys.l)px-=steer;if(keys.r)px+=steer;
      if(air){jv-=2600*dt;jy+=jv*dt;airT+=dt;px-=dt*2*pct*pct*ps.curve*.08;
        if(jy<=0&&ps.gap){if(jy<-900)end("Tombé dans le vide !",false)}
        else if(jy<=0&&jy<-250)end("Tombé dans le vide !",false);
        else if(jy<=0){jy=0;air=0;fx.burst(W/2,H-50,22,260,"rgba(191,230,255,.9)",.5,3);shake=6;
          if(Math.abs(px)>1.2)end("Sorti du toboggan !",false);else{const b=Math.round(airT*(gapJ?90:40))+(gapJ?50:0);bonus+=b;popText(pops,TT(gapJ?"Atterrissage !":"SAUT !")+" +"+b,W/2,H-170,gapJ?"#5ee6a8":"#ff4fd8");gapJ=false}}}
      else{px-=dt*2*pct*pct*ps.curve*.1;
        if(Math.abs(px)>1){speed*=1-dt*.9;if(Math.random()<dt*20&&ac())tone(200,.03,null,"square",.03)}
        if(Math.abs(px)>1.32)end(ps.curve?"Éjecté dans le virage !":"Sorti du toboggan !",false);
        const cbi=Math.floor((pos+PZ)/SEGL);let hitR=false;for(let j=Math.max(lastBi+1,cbi-3);j<=cbi;j++)if(segs[j%N].ramp)hitR=true;lastBi=cbi;
        if(ps.gap&&!hitR){air=1;airT=0;jv=0;jy=-1;gapJ=true}
        if(hitR){air=1;airT=0;jv=650+pct*750;jy=1;gapJ=!!segAt(pos+PZ+SEGL*2).gap;popText(pops,TT(gapJ?"SAUTE !":"TREMPLIN !"),W/2,H-150,"#ff4fd8");if(ac())tone(330,.3,null,"triangle",.12)}}
      const bi=Math.floor((pos+PZ)/SEGL);for(let j=bi-1;j<=bi;j++){const s=segs[(j+N)%N];if(!air&&s.boost!=null&&Math.abs(px-s.boost)<.28&&!s.used){s.used=true;boost=.45;speed=Math.min(MAXS*1.45,speed+MAXS*.25);bonus+=10;popText(pops,TT("TURBO !"),W/2,H-150,"#ffc94a");if(ac())tone(660,.15,null,"triangle",.12)}}
      pos+=speed*dt;
      // adversaires
      for(const b of bots){if(b.out||b.done)continue;const s=segAt(b.z),bp=b.sp/MAXS,rel0=b.z-(pos+PZ);
        const rub=rel0<-SEGL*12?1.12:rel0>SEGL*25?.95:1;b.cur=Math.min(b.sp,(b.cur||0)+MAXS*(.28+Math.random()*.06)*dt);b.z+=b.cur*rub*dt;b.x+=(b.lane-b.x)*dt*.8-dt*2*bp*bp*s.curve*.06;if(Math.random()<dt*.4)b.lane=Math.random()*1.4-.7;
        if(b.z/SEGL>=N-8){b.done=true;b.doneT=1e12-bots.filter(o=>o.done).length}
        const rel=b.z-(pos+PZ);if(!air&&Math.abs(rel)<150&&Math.abs(b.x-px)<.3){const side=b.x>=px?1:-1;b.x+=side*.55;px-=side*.12;speed*=.94;shake=4;if(ac())tone(300,.06,null,"square",.08);
          if(Math.abs(b.x)>1.2){b.out=true;bonus+=50;popText(pops,b.n+" · "+TT("éjecté !")+" +50",W/2,H-170,"#5ee6a8")}}}
      const pl=place();$("sr").textContent=pl+"/"+(bots.filter(b=>!b.out).length+1);
      if(!over&&pos/SEGL>=N-8){const prize=pl===1?500:pl===2?300:pl===3?150:0;bonus+=300+prize;
        end(TT("Arrivée !")+" #"+pl+" · +"+(300+prize),true);if(pl<=3)confetti(["#ffc94a","#5fd0ff","#ff4fd8"])}
      const m=Math.floor(pos/(SEGL*2));$("sm").textContent=m;$("sp").textContent=m+bonus}
    // rendu
    const sk=shake?(Math.random()-.5)*shake:0;shake=Math.max(0,shake-dt*30);
    const T=performance.now()/1000,cvx=segAt(pos).curve;bgX+=cvx*speed/MAXS*dt*14;
    g.drawImage(sprite("sSky",W,H,q=>{const m=q.createLinearGradient(0,0,0,H*.52);m.addColorStop(0,"#050b2c");m.addColorStop(.45,"#1d2a78");m.addColorStop(.8,"#8a3aa0");m.addColorStop(1,"#ff8f9d");q.fillStyle=m;q.fillRect(0,0,W,H);starField(q,W,H*.34,80,9);const s=q.createLinearGradient(0,H*.5,0,H);s.addColorStop(0,"#6a2f8f");s.addColorStop(.25,"#2a1c66");s.addColorStop(1,"#070a26");q.fillStyle=s;q.fillRect(0,H*.5,W,H*.5)}),0,0,W,H);
    neonSun(g,W/2-cvx*9-20,H*.36,58);
    tileX(g,ridge("sR1",700,150,2.3,"#4a2f8e","#a04a9e","rgba(255,190,220,.5)"),bgX,H*.26,700,150,W);
    tileX(g,skyline("sC",760,90,8,["#241a5c","#5a2a80"],["#ffd36b","#5fd0ff","#ff8be6"]),bgX*1.7,H*.5-88,760,90,W);
    // nuages lumineux sous le toboggan
    g.fillStyle="rgba(255,170,225,.10)";for(let i=0;i<5;i++){const k=((i/5+pos/90000)%1),y=H*.52+k*k*H*.5,w=40+k*230,x=(hsh(i*3+1)-.5)*W*(1+k*2)+W/2-bgX%60*k;g.beginPath();g.ellipse(x,y,w,5+k*20,0,0,7);g.fill()}
    const base=Math.floor(pos/SEGL),off=pos%SEGL,camX=px*ROADW,ps0=segs[base%N],ps1=segs[(base+1)%N],camY=ps0.y+(ps1.y-ps0.y)*(off/SEGL)+CAMH+jy*.6;
    let x=0,dx=-(ps0.curve*(off/SEGL));const proj=[],qs=[];
    for(let n=0;n<DRAW;n++){const s=segs[(base+n)%N],s2=segs[(base+n+1)%N],z1=n*SEGL-off+1,z2=z1+SEGL;if(z1<=0)continue;
      const k1=DEPTH/z1,k2=DEPTH/z2,X1=W/2+k1*(x-camX)*W/2+sk,X2=W/2+k2*(x+dx-camX)*W/2+sk,Y1=H/2-k1*(s.y-camY)*H/2,Y2=H/2-k2*(s2.y-camY)*H/2,R1=k1*ROADW*W/2,R2=k2*ROADW*W/2;
      proj[n]={X:X1,Y:Y1,s:k1};x+=dx;dx+=s.curve;
      if(!s.gap&&!(Y1>H+4&&Y2>H+4)&&!(Y2>Y1+1)){const l=qs[qs.length-1],sp=s.boost!=null||s.finish||s.ramp||s.rampIn||s.land;
        if(n>18&&l&&!l.sp&&!sp&&l.e===n-1&&(base+n)>>2===(base+l.n)>>2){l.X2=X2;l.Y2=Y2;l.R2=R2;l.e=n}else qs.push({n,s,X1,X2,Y1,Y2,R1,R2,e:n,sp})}}
    // peint du plus loin au plus proche : les morceaux plus bas, après un trou, restent visibles
    for(let qi=qs.length-1;qi>=0;qi--){const {n,s,X1,X2,Y1,Y2,R1,R2}=qs[qi];const alt=((base+n)>>2)%2;
      if(s.land&&R1<W*3){const f=g.createLinearGradient(0,Y1,0,Y1+R1*2.4);f.addColorStop(0,"rgba(214,130,255,.85)");f.addColorStop(1,"rgba(90,40,190,0)");g.fillStyle=f;g.fillRect(X1-R1*.95,Y1,R1*.16,R1*2.4);g.fillRect(X1+R1*.79,Y1,R1*.16,R1*2.4)}
      if((base+n)%14===0&&!s.land&&R1<W*1.3){const ph=R1*.95;for(const sd of [-1,1]){const lx=X1+sd*R1*1.62;g.fillStyle="#3a2a78";g.fillRect(lx-R1*.025,Y1-ph,Math.max(1,R1*.05),ph+R1*.3);glow(g,lx,Y1-ph,Math.max(3,R1*.36),((base+n)/14|0)%2?"#5fd0ff":"#ff8be6",.95);g.fillStyle="#fff";g.beginPath();g.arc(lx,Y1-ph,Math.max(.6,R1*.05),0,7);g.fill()}}
      const quad=(a,b,c2,d,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(a,Y1);g.lineTo(b,Y1);g.lineTo(d,Y2-.6);g.lineTo(c2,Y2-.6);g.fill()};
      if(segs[(base+n+1)%N].gap){g.fillStyle="#2a1160";g.fillRect(X1-R1*1.42,Y1,R1*2.84,R1*.2)}
      const fz=n>45?FOG[Math.min(8,(n-45)/9|0)]:null;
      quad(X1-R1*1.42,X1+R1*1.42,X2-R2*1.42,X2+R2*1.42,fz?fz[alt]:alt?"#d62fb4":"#8a35dd");
      if(n<30)quad(X1-R1*1.3,X1+R1*1.3,X2-R2*1.3,X2+R2*1.3,alt?"#ff6bdc":"#b765ff");
      if(n<64)quad(X1-R1*1.14,X1+R1*1.14,X2-R2*1.14,X2+R2*1.14,fz?fz[2]:alt?"#f3fbff":"#cdeaff");
      quad(X1-R1,X1+R1,X2-R2,X2+R2,fz?fz[3+alt]:alt?"#1487c4":"#127cb6");
      if(n<30)quad(X1-R1*.8,X1+R1*.8,X2-R2*.8,X2+R2*.8,alt?"#1ba3dc":"#1998d0");
      if(n<46)quad(X1-R1*.45,X1+R1*.45,X2-R2*.45,X2+R2*.45,alt?"#3cc4f6":"#33b7ea");
      if(n<34&&(base+n)%3===0){const o=hsh(base+n)*1.5-.75,w=.05+hsh((base+n)*3)*.08;quad(X1+R1*(o-w),X1+R1*(o+w),X2+R2*(o-w*.4),X2+R2*(o+w*.4),"rgba(255,255,255,.5)")}
      if(s.finish)quad(X1-R1,X1+R1,X2-R2,X2+R2,alt?"#ffffff":"#111");
      if(s.rampIn||s.ramp)quad(X1-R1*.7,X1+R1*.7,X2-R2*.7,X2+R2*.7,s.ramp?"#ff4fd8":(alt?"#ff8be6":"#ff6bdc"));
      if(s.boost!=null&&!s.used){const bx1=X1+s.boost*R1,bx2=X2+s.boost*R2;const hh=Y1-Y2;if(R1<W)glow(g,bx1,Y1-hh*.5,R1*.5,"#ffb52e",.8);for(let k=0;k<2;k++){const y=Y1-hh*k*.9;g.fillStyle=(Math.floor(T*8)+k)%2?"#fff6cf":"#ffc94a";poly(g,[bx1-R1*.22,y,bx1,y-hh*1.1,bx1+R1*.22,y,bx1+R1*.22,y-hh*.55,bx1,y-hh*1.65,bx1-R1*.22,y-hh*.55]);g.fill()}}
      }
    // adversaires (du plus loin au plus proche)
    bots.filter(b=>!b.out).map(b=>({b,rel:b.z-pos})).filter(o=>o.rel>SEGL&&o.rel<SEGL*(DRAW-2)).sort((a,b2)=>b2.rel-a.rel).forEach(({b,rel})=>{
      const p=proj[Math.floor(rel/SEGL)];if(!p)return;const sx=p.X+p.s*b.x*ROADW*W/2,sz=Math.max(3,p.s*W/2*260);
      drawTube(g,sx,p.Y-sz*.35,sz,b.col,"#fff",0,T+b.x);
      if(sz>9){g.fillStyle="#fff";g.font=`700 ${Math.min(14,sz*.8)|0}px Chakra Petch, sans-serif`;g.textAlign="center";hudText(g,b.n,sx,p.Y-sz*1.95,g.font,"#fff","center")}});
    // joueur
    const lift=Math.min(150,jy*.12);
    if(!over&&speed>MAXS*.3&&!air)for(let i=0;i<2;i++)fx.add(W/2+(Math.random()-.5)*60,H-48,(Math.random()-.5)*160,-60-Math.random()*120*(speed/MAXS),.45,Math.random()<.5?"rgba(191,230,255,.8)":"rgba(255,255,255,.7)",2.5);
    fx.draw(g,dt,0,0,500);
    if(air){g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.ellipse(W/2+sk,H-56,30-lift*.08,9,0,0,7);g.fill()}
    tiltV+=((keys.l?-1:0)+(keys.r?1:0)-tiltV)*Math.min(1,dt*10);g.save();g.translate(W/2+sk,H-62-lift);g.rotate(tiltV*.15+(air?Math.sin(airT*6)*.15:0));if(boost>0)glow(g,0,10,62,"#ff9a3d",.9);drawTube(g,0,0,36,"#ffc94a","#5fd0ff",tiltV,T,air);g.restore();
    if(boost>0||speed>MAXS*.92){g.lineWidth=2;for(let i=0;i<14;i++){const a=Math.random()*6.283,r1=170+Math.random()*70,r2=r1+40+Math.random()*70;g.strokeStyle=boost>0?"rgba(255,220,150,.45)":"rgba(255,255,255,.2)";g.beginPath();g.moveTo(W/2+Math.cos(a)*r1,H*.48+Math.sin(a)*r1);g.lineTo(W/2+Math.cos(a)*r2,H*.48+Math.sin(a)*r2);g.stroke()}}
    vignette(g,W,H,.75);
    // barre de progression
    const prog=Math.min(1,pos/SEGL/(N-8));g.fillStyle="rgba(8,3,22,.7)";rr(g,10,H-15,W-20,8,4);g.fill();g.fillStyle="#ffc94a";rr(g,10,H-15,Math.max(8,(W-20)*prog),8,4);g.fill();glow(g,10+(W-20)*prog,H-11,14,"#ffb52e",1);
    drawPops(g,pops,dt);drawBest(g,c,best,10,18);
  });
}

/* ---------- 3. Parkour de blocs : sauts en 3D isométrique, combos, ralenti et bouclier ---------- */
function runBlocks(c){
  clearGame(); stage.classList.add("top");
  const W=420,H=520,TW=60,TH=30,CH=26,best=bestOf(c);
  stage.innerHTML=`<div class="msg"><span class="mega num" id="bp" style="font-size:34px">0</span> points · blocs <span class="num" id="bb">0</span> · gemmes <span class="num" id="bg">0</span> · combo <span class="num" id="bc">×1</span></div>
    ${gameCanvas(W,H,"max-height:56vh")}${holdPad([["l","↖","Sauter à gauche"],["r","↗","Sauter à droite"]])}
    <p class="msg">Saute de bloc en bloc : ↖ (ou flèche gauche) et ↗ (ou flèche droite), ou touche la moitié gauche ou droite de l'écran. Enchaîne vite pour monter le combo ! Le sablier ralentit le temps, le bouclier te sauve d'une erreur. Ne traîne pas : le bloc sous tes pieds s'effondre !</p>`;
  const cv=$("cv"),g=gctx(cv);
  const path=[{i:0,j:0,h:0,gem:false}];
  let cur=0,over=false,go=false,gems=0,hop=0,timer=0,limit=1.7,camX=0,camY=0,fall=0,started=false,pts=0,streak=0,lastHop=0,slow=0,shield=0,mult=1;const pops=[],fx=[],sp2=makeParts();
  const grow=()=>{while(path.length<14+cur+12){const p=path[path.length-1],n=path.length;let dir;
    const prev=n>1?(p.i!==path[n-2].i?"r":"l"):"r";dir=Math.random()<(n<20?.55:.4)?prev:(prev==="r"?"l":"r");
    let h=p.h;if(n>8&&Math.random()<.18)h=Math.max(0,Math.min(4,h+(Math.random()<.6?1:-1)));
    const r=Math.random(),pw=n>15&&r<.045?"slow":n>15&&r<.085?"shield":null;
    path.push({i:p.i+(dir==="r"?1:0),j:p.j+(dir==="l"?1:0),h,gem:!pw&&n>5&&Math.random()<.12,pw,dir})}};
  grow();
  const deco=Array.from({length:14},()=>({x:Math.random()*W,y:Math.random()*H,s:6+Math.random()*16,v:6+Math.random()*14,h:Math.random()*360}));
  const scr=(i,j,h)=>({x:(i-j)*TW/2,y:-(i+j)*TH/2-h*CH});
  const score=()=>pts+gems*5;
  const lose=why=>{if(over)return;over=true;fall=.001;stage.classList.add("flash");if(ac())tone(160,.3,null,"sawtooth",.14);
    $("bp").parentElement.insertAdjacentHTML("beforeend",` · <b style="color:var(--bad)">${TT(why)}</b>`);later(()=>finish(c,score()),1200)};
  const saveMe=()=>{shield--;timer=0;popText(pops,TT("Bouclier !"),scr(path[cur].i,path[cur].j,path[cur].h).x,scr(path[cur].i,path[cur].j,path[cur].h).y-50,"#5fd0ff");
    const s=scr(path[cur].i,path[cur].j,path[cur].h);sp2.burst(s.x,s.y-20,20,220,"#5fd0ff",.6,3);if(ac())tone(784,.2,null,"triangle",.12)};
  const move=d=>{if(over||!go||hop>.45)return;started=true;const nx=path[cur+1];
    if(nx.dir!==d){if(shield>0){saveMe();streak=0;return}const p=path[cur];fx.push({wrong:d,from:p});lose("Raté !");return}
    const now=performance.now();streak=(now-lastHop<520)?streak+1:0;lastHop=now;mult=1+Math.min(3,Math.floor(streak/8));
    cur++;hop=1;timer=0;limit=Math.max(.42,1.7-cur*.016)*(slow>0?1.8:1);if(slow>0)slow--;pts+=mult;
    {const s0=scr(nx.i,nx.j,nx.h);sp2.burst(s0.x,s0.y,8+mult*3,140,`hsl(${(260+(cur+1)*9)%360} 90% 70%)`,.45,2.5)}
    if(streak>0&&streak%8===0){const s=scr(nx.i,nx.j,nx.h);popText(pops,TT("COMBO")+" ×"+mult,s.x,s.y-56,"#ff4fd8");if(ac())tone(988,.12,null,"triangle",.12)}
    if(nx.gem){{const s1=scr(nx.i,nx.j,nx.h);sp2.burst(s1.x,s1.y-18,16,200,"#5ee6a8",.6,3)}nx.gem=false;gems++;$("bg").textContent=gems;const s=scr(nx.i,nx.j,nx.h);popText(pops,"+5",s.x,s.y-40,"#5ee6a8");if(ac())tone(1046,.08,null,"triangle",.1)}
    else if(nx.pw){const s=scr(nx.i,nx.j,nx.h);if(nx.pw==="slow"){slow=8;popText(pops,TT("Ralenti !"),s.x,s.y-50,"#ffc94a")}else{shield=1;popText(pops,TT("Bouclier !"),s.x,s.y-50,"#5fd0ff")}nx.pw=null;sp2.burst(s.x,s.y-18,18,200,"#ffc94a",.6,3);if(ac())tone(659,.15,null,"triangle",.12)}
    else if(ac())tone(440+Math.min(500,cur*6),.05,null,"square",.06);
    $("bb").textContent=cur;$("bp").textContent=score();$("bc").textContent="×"+mult;grow()};
  stage.querySelectorAll("[data-hold]").forEach(b=>b.addEventListener("pointerdown",e=>{e.preventDefault();move(b.dataset.hold)}));
  cv.onpointerdown=e=>{e.preventDefault();move(cvPoint(cv,e).x<W/2?"l":"r")};
  const kd=e=>{if(["ArrowLeft","KeyA","KeyQ"].includes(e.code)){e.preventDefault();move("l")}if(["ArrowRight","KeyD"].includes(e.code)){e.preventDefault();move("r")}};
  document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
  const cube=(x,y,hue,a,on)=>{const B=CH+14;g.globalAlpha=a;const gl=(c0,c1)=>{const q=g.createLinearGradient(0,y,0,y+TH/2+B);q.addColorStop(0,c0);q.addColorStop(1,c1);return q};
    g.fillStyle=gl(`hsl(${hue} 78% 46%)`,`hsl(${hue+20} 70% 14%)`);poly(g,[x-TW/2,y,x,y+TH/2,x,y+TH/2+B,x-TW/2,y+B]);g.fill();
    g.fillStyle=gl(`hsl(${hue} 80% 34%)`,`hsl(${hue+20} 70% 9%)`);poly(g,[x+TW/2,y,x,y+TH/2,x,y+TH/2+B,x+TW/2,y+B]);g.fill();
    const tp=g.createLinearGradient(x-TW/2,y-TH/2,x+TW/2,y+TH/2);tp.addColorStop(0,`hsl(${hue} 95% 78%)`);tp.addColorStop(1,`hsl(${hue} 88% 58%)`);g.fillStyle=tp;poly(g,[x,y-TH/2,x+TW/2,y,x,y+TH/2,x-TW/2,y]);g.fill();
    g.strokeStyle="rgba(255,255,255,.75)";g.lineWidth=1.3;g.stroke();g.strokeStyle=`hsl(${hue} 90% 40% / .8)`;g.lineWidth=1.2;poly(g,[x,y-TH/2+6,x+TW/2-12,y,x,y+TH/2-6,x-TW/2+12,y]);g.stroke();
    g.strokeStyle="rgba(255,255,255,.35)";g.beginPath();g.moveTo(x,y+TH/2);g.lineTo(x,y+TH/2+B*.7);g.stroke();if(on)glow(g,x,y,46,`hsl(${Math.round(hue/30)*30} 95% 65%)`,.55);g.globalAlpha=1};
  countdown(()=>{go=true});
  gameLoop(dt=>{
    if(started&&!over){timer+=dt;if(timer>limit){if(shield>0)saveMe();else lose("Le bloc s'est effondré !")}}
    hop=Math.max(0,hop-dt*7);if(fall)fall+=dt;
    const p=path[cur],sp=scr(p.i,p.j,p.h);camX+=(sp.x-camX)*Math.min(1,dt*8);camY+=(sp.y-camY)*Math.min(1,dt*8);
    const ox=W/2-camX,oy=H*.62-camY;
    arcBg(g,W,H,slow>0?28:246);
    for(const d of deco){d.y-=d.v*dt;if(d.y<-30)d.y=H+30;const x=(d.x-camX*.1%W+W)%W;g.save();g.globalAlpha=.3;g.translate(x,d.y);g.scale(d.s/60,d.s/60);const h=d.h;g.fillStyle=`hsl(${h} 80% 66%)`;poly(g,[0,-15,30,0,0,15,-30,0]);g.fill();g.fillStyle=`hsl(${h} 70% 38%)`;poly(g,[-30,0,0,15,0,50,-30,35]);g.fill();g.fillStyle=`hsl(${h} 70% 26%)`;poly(g,[30,0,0,15,0,50,30,35]);g.fill();g.restore()}g.globalAlpha=1;
    // blocs : du plus loin au plus proche
    const from=Math.max(0,cur-6),to=Math.min(path.length-1,cur+12);
    for(let k=to;k>=from;k--){const b=path[k],s=scr(b.i,b.j,b.h);let a=1,dy=0;
      if(k<cur){a=Math.max(0,1-(cur-k)*.3);dy=(cur-k)*12}
      if(k===cur&&started&&!over){dy=Math.max(0,(timer/limit-.6))*20}
      if(k===cur&&fall&&!fx.length){dy=fall*fall*600;a=Math.max(0,1-fall)}
      const hue=(260+k*9)%360;cube(s.x+ox,s.y+oy+dy,hue,a,k===cur+1);
      const bx=s.x+ox,by=s.y+oy-18+Math.sin(performance.now()/200+k)*3;
      if(b.gem){glow(g,bx,by,24,"#5ee6a8",.8);g.fillStyle="#1fa873";poly(g,[bx-8,by-3,bx,by+10,bx+8,by-3]);g.fill();g.fillStyle="#7dffc9";poly(g,[bx-8,by-3,bx-4,by-9,bx+4,by-9,bx+8,by-3]);g.fill();g.fillStyle="#d8fff0";poly(g,[bx-3,by-3,bx,by+10,bx+3,by-3,bx,by-9]);g.fill()}
      if(b.pw==="slow"){g.strokeStyle="#ffc94a";g.shadowColor="#ffc94a";g.shadowBlur=14;g.lineWidth=2.5;g.beginPath();g.moveTo(bx-6,by-9);g.lineTo(bx+6,by-9);g.lineTo(bx-6,by+9);g.lineTo(bx+6,by+9);g.closePath();g.stroke();g.shadowBlur=0}
      if(b.pw==="shield"){g.fillStyle="#5fd0ff";g.shadowColor="#5fd0ff";g.shadowBlur=14;g.beginPath();g.moveTo(bx,by-10);g.lineTo(bx+8,by-6);g.lineTo(bx+6,by+4);g.lineTo(bx,by+10);g.lineTo(bx-6,by+4);g.lineTo(bx-8,by-6);g.closePath();g.fill();g.shadowBlur=0}}
    // minuterie du bloc
    if(started&&!over){const s=scr(p.i,p.j,p.h);const r=1-timer/limit;g.strokeStyle=r>.35?"#5ee6a8":"#ff6b8a";g.lineWidth=4;g.beginPath();g.arc(s.x+ox,s.y+oy-50,10,-Math.PI/2,-Math.PI/2+Math.PI*2*r);g.stroke()}
    // joueur
    let px=sp.x+ox,py=sp.y+oy-14;const prev=path[Math.max(0,cur-1)],sp0=scr(prev.i,prev.j,prev.h);
    if(hop>0&&cur>0&&!fx.length){px=sp0.x+(sp.x-sp0.x)*(1-hop)+ox;py=sp0.y+(sp.y-sp0.y)*(1-hop)+oy-14-Math.sin((1-hop)*Math.PI)*26}
    if(fx.length){const w=fx[0].wrong,t=Math.min(1,fall*2);px+=(w==="r"?1:-1)*TW/2*t;py+=-TH/2*t+fall*fall*700}
    else if(fall)py+=fall*fall*600;
    if(shield>0){g.strokeStyle="rgba(95,208,255,.8)";g.shadowColor="#5fd0ff";g.shadowBlur=14;g.lineWidth=2;g.beginPath();g.arc(px,py-11,18,0,7);g.stroke();g.shadowBlur=0}
    const squash=hop>0?1+Math.sin((1-hop)*Math.PI)*.15:1;
    if(!fall){g.fillStyle="rgba(5,0,18,.4)";g.beginPath();g.ellipse(px,sp.y+oy+2-(hop>0?0:0),13,6,0,0,7);g.fill()}drawBot(g,px,py+6,squash,mult>1?"#ff4fd8":"#ffc94a",performance.now()/1000);
    sp2.draw(g,dt,-ox,-oy,300);drawPops(g,pops,dt,camX-W/2,camY-H*.62);
    drawBest(g,c,best,10,18);if(slow>0){g.fillStyle="#ffc94a";g.font="800 13px Chakra Petch, sans-serif";g.textAlign="right";g.fillText(TT("Ralenti !")+" "+slow,W-10,18)}
  });
}

/* ---------- 4. Arène néon : grossis en mangeant, dash et bonus (style .io) ---------- */
function runArena(c){
  clearGame(); stage.classList.add("top");
  const W=420,H=520,WORLD=2400,DUR=90,best0=bestOf(c),NAMES=["Zorg","Pixel","Nova","Blip","Kiwi","Turbo","Mochi","Glitch","Vega","Bolt","Fizz","Orion"];
  stage.innerHTML=`<div class="msg"><span class="mega num" id="am" style="font-size:34px">20</span> de masse · <span class="num" id="at">90</span> s · meilleure masse <span class="num" id="ab">20</span></div>
    ${gameCanvas(W,H,"max-height:56vh")}${holdPad([["k","⚡","Accélérer (dash)"]])}
    <p class="msg">Ta boule suit ton doigt ou ta souris (ou les flèches). Mange les points et les boules plus petites, fuis les plus grosses. ⚡ (ou Espace) : accélération éclair, qui coûte un peu de masse. Ramasse les bonus : aimant, bouclier et vitesse. 90 secondes pour devenir la plus grosse !</p>`;
  const cv=$("cv"),g=gctx(cv),keys={};bindHold(keys,{ArrowLeft:"l",KeyA:"l",KeyQ:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",KeyZ:"u",ArrowDown:"d",KeyS:"d",Space:"k"});
  const rad=m=>6+Math.sqrt(m)*3.2,rnd=n=>Math.random()*n;
  const me={x:WORLD/2,y:WORLD/2,m:20,col:"#ffc94a",n:TT("Toi"),me:true,alive:true};
  const food=[];const addFood=()=>food.push({x:rnd(WORLD),y:rnd(WORLD),h:rnd(360)|0});for(let i=0;i<700;i++)addFood();
  const mkBot=(n,i)=>({x:rnd(WORLD),y:rnd(WORLD),m:8+rnd(20),col:`hsl(${i*30} 85% 62%)`,n,alive:true,tx:0,ty:0,think:0,respawn:0});
  const trail=makeParts();const bots=NAMES.map(mkBot);
  let target=null,t=0,best=20,over=false,go=false,safe=4,camX=me.x,camY=me.y,zoom=1,dash=0,cool=0,mag=0,shieldT=0,fast=0,pwT=4,streak=0,lastKill=-9;const pops=[],pws=[];
  cv.onpointerdown=cv.onpointermove=e=>{const p=cvPoint(cv,e);target={x:(p.x-W/2)/zoom,y:(p.y-H/2)/zoom}};
  const speed=m=>230*Math.pow(20/Math.max(20,m),.38);
  const eat=(a,b)=>a.alive&&b.alive&&!(b.me&&(safe>0||shieldT>0))&&a.m>b.m*1.15&&Math.hypot(a.x-b.x,a.y-b.y)<rad(a.m)-rad(b.m)*.4;
  const end=(why,good)=>{if(over)return;over=true;if(!good){stage.classList.add("flash");if(ac())tone(130,.3,null,"sawtooth",.14)}else if(ac())tone(880,.25,null,"triangle",.14);
    $("am").parentElement.insertAdjacentHTML("beforeend",` · <b style="color:var(--${good?"good":"bad"})">${TT(why)}</b>`);later(()=>finish(c,Math.round(best)),1100)};
  const PWN={mag:["Aimant !","#ff4fd8"],shield:["Bouclier !","#5fd0ff"],fast:["Vitesse !","#5ee6a8"]};
  countdown(()=>{go=true});
  gameLoop(dt=>{
    if(!over&&go){t+=dt;safe=Math.max(0,safe-dt);dash=Math.max(0,dash-dt);cool=Math.max(0,cool-dt);mag=Math.max(0,mag-dt);shieldT=Math.max(0,shieldT-dt);fast=Math.max(0,fast-dt);
      $("at").textContent=Math.max(0,Math.ceil(DUR-t));if(t>=DUR)end("Temps écoulé !",true);
      if(keys.k&&cool<=0&&me.m>14){dash=.35;cool=1.6;me.m=Math.max(14,me.m*.97);trail.burst(me.x,me.y,14,240,"#ffc94a",.4,3);if(ac())tone(392,.12,null,"sawtooth",.08)}
      pwT-=dt;if(pwT<=0&&pws.length<4){pwT=7+rnd(5);const ty=["mag","shield","fast"][Math.floor(rnd(3))];pws.push({ty,x:Math.max(80,Math.min(WORLD-80,me.x+(rnd(1)-.5)*900)),y:Math.max(80,Math.min(WORLD-80,me.y+(rnd(1)-.5)*900))})}
      let dx=0,dy=0;if(keys.l)dx-=1;if(keys.r)dx+=1;if(keys.u)dy-=1;if(keys.d)dy+=1;
      if(!dx&&!dy&&target){dx=target.x;dy=target.y}const d=Math.hypot(dx,dy);
      if(d>4){const s=speed(me.m)*Math.min(1,d/60||1)*(dash>0?2.6:1)*(fast>0?1.5:1);me.x+=dx/d*s*dt;me.y+=dy/d*s*dt}
      me.x=Math.max(0,Math.min(WORLD,me.x));me.y=Math.max(0,Math.min(WORLD,me.y));
      for(let i=pws.length-1;i>=0;i--){const p=pws[i];if(Math.hypot(p.x-me.x,p.y-me.y)<rad(me.m)+16){pws.splice(i,1);if(p.ty==="mag")mag=7;else if(p.ty==="shield")shieldT=6;else fast=6;
        popText(pops,TT(PWN[p.ty][0]),me.x,me.y-rad(me.m)-14,PWN[p.ty][1]);trail.burst(p.x,p.y,20,220,PWN[p.ty][1],.6,3);if(ac())tone(784,.15,null,"triangle",.12)}}
      if(mag>0)for(const f of food){const fx2=me.x-f.x,fy2=me.y-f.y,dd=Math.hypot(fx2,fy2);if(dd<190&&dd>1){f.x+=fx2/dd*260*dt;f.y+=fy2/dd*260*dt}}
      for(const b of bots){if(!b.alive){b.respawn-=dt;if(b.respawn<=0)Object.assign(b,mkBot(b.n,NAMES.indexOf(b.n)),{m:10+rnd(20)});continue}
        b.think-=dt;if(b.think<=0){b.think=.25+rnd(.3);let best2=null,bd=1e9,flee=null,fd=1e9;
          for(const o of [me,...bots]){if(o===b||!o.alive)continue;const dd=Math.hypot(o.x-b.x,o.y-b.y);
            if(o.m>b.m*1.15&&dd<260&&dd<fd&&!(o.me&&false)){fd=dd;flee=o}if(b.m>o.m*1.15&&dd<320&&dd<bd&&!(o.me&&shieldT>0)){bd=dd;best2=o}}
          if(flee){b.tx=b.x-(flee.x-b.x);b.ty=b.y-(flee.y-b.y)}else if(best2&&Math.random()<.8){b.tx=best2.x;b.ty=best2.y}
          else{let fb=null,fd2=1e9;for(const f of food){const dd=Math.abs(f.x-b.x)+Math.abs(f.y-b.y);if(dd<fd2){fd2=dd;fb=f}}if(fb){b.tx=fb.x;b.ty=fb.y}}}
        const ddx=b.tx-b.x,ddy=b.ty-b.y,dd=Math.hypot(ddx,ddy)||1,s=speed(b.m)*.78;b.x=Math.max(0,Math.min(WORLD,b.x+ddx/dd*s*dt));b.y=Math.max(0,Math.min(WORLD,b.y+ddy/dd*s*dt))}
      const all=[me,...bots];
      for(const a of all){if(!a.alive)continue;const r=rad(a.m);
        for(let i=food.length-1;i>=0;i--){const f=food[i];if(Math.abs(f.x-a.x)<r&&Math.abs(f.y-a.y)<r&&Math.hypot(f.x-a.x,f.y-a.y)<r){food.splice(i,1);addFood();a.m+=1;if(a.me&&ac()&&Math.random()<.3)tone(700+rnd(300),.03,null,"sine",.04)}}}
      for(const a of all)for(const b of all){if(a!==b&&eat(a,b)){a.m+=b.m*.8;b.alive=false;b.respawn=3;
        if(a.me){streak=t-lastKill<6?streak+1:1;lastKill=t;popText(pops,b.n+" · "+TT("mangé !"),me.x,me.y-rad(me.m)-10,"#5ee6a8");trail.burst(b.x,b.y,24,260,b.col,.6,3.5);
          if(streak>1){popText(pops,TT("Série de")+" "+streak+" !",me.x,me.y-rad(me.m)-36,"#ff4fd8");me.m+=streak*3}if(ac())tone(523+streak*80,.12,null,"triangle",.14)}
        if(b.me){end("Mangé par "+a.n+" !",false)}}}
      for(const a of all)if(a.m>60)a.m-=a.m*.004*dt;
      best=Math.max(best,me.m);$("am").textContent=Math.round(me.m);$("ab").textContent=Math.round(best)}
    // rendu
    zoom+=(Math.max(.5,Math.min(1,1.15-me.m/500))-zoom)*Math.min(1,dt*2);camX+=(me.x-camX)*Math.min(1,dt*8);camY+=(me.y-camY)*Math.min(1,dt*8);
    arcBg(g,W,H,232);g.save();g.translate(W/2,H/2);g.scale(zoom,zoom);g.translate(-camX,-camY);
    g.lineWidth=1/zoom;const x0=Math.max(0,Math.floor((camX-W/zoom)/60)*60),y0=Math.max(0,Math.floor((camY-H/zoom)/60)*60),x9=Math.min(WORLD,camX+W/zoom),y9=Math.min(WORLD,camY+H/zoom);
    g.strokeStyle="rgba(120,150,255,.16)";g.beginPath();for(let x=x0;x<=x9;x+=60){g.moveTo(x,y0);g.lineTo(x,y9)}for(let y=y0;y<=y9;y+=60){g.moveTo(x0,y);g.lineTo(x9,y)}g.stroke();
    for(const [lw,al] of [[26,.14],[14,.3],[4,1]]){g.strokeStyle=`rgba(255,79,216,${al})`;g.lineWidth=lw;g.strokeRect(0,0,WORLD,WORLD)}
    const pul=performance.now()/300;for(const f of food){if(Math.abs(f.x-camX)>W/zoom||Math.abs(f.y-camY)>H/zoom)continue;const fr2=3.5+Math.sin(pul+f.h)*.9;glow(g,f.x,f.y,fr2*3.4,`hsl(${Math.round(f.h/30)*30%360} 95% 62%)`,.85);g.fillStyle=`hsl(${f.h} 95% 76%)`;g.beginPath();g.arc(f.x,f.y,fr2,0,7);g.fill()}
    for(const p of pws){const [,col]=PWN[p.ty],r=14+Math.sin(pul*2)*2;g.strokeStyle=col;g.shadowColor=col;g.shadowBlur=18;g.lineWidth=3;g.beginPath();g.arc(p.x,p.y,r,0,7);g.stroke();g.fillStyle=col;g.font="800 14px Chakra Petch, sans-serif";g.textAlign="center";g.fillText(p.ty==="mag"?"U":p.ty==="shield"?"◆":"»",p.x,p.y+5)}g.shadowBlur=0;
    if(!over&&Math.random()<.8)trail.add(me.x+(Math.random()-.5)*rad(me.m),me.y+(Math.random()-.5)*rad(me.m),0,0,.6,dash>0?"rgba(255,255,255,.6)":"rgba(255,201,74,.35)",rad(me.m)*.25);trail.draw(g,dt);
    [...bots,me].filter(o=>o.alive).sort((a,b)=>a.m-b.m).forEach(o=>{const r=rad(o.m);g.globalAlpha=o.me&&safe>0?.45+.4*Math.abs(Math.sin(t*8)):1;
      drawCell(g,o,r,pul);
      if(o.me&&shieldT>0){g.strokeStyle="#5fd0ff";g.lineWidth=4/zoom;g.beginPath();g.arc(o.x,o.y,r+8,0,7);g.stroke()}
      if(o.me&&mag>0){g.strokeStyle="rgba(255,79,216,.35)";g.lineWidth=1.5/zoom;g.beginPath();g.arc(o.x,o.y,190,0,7);g.stroke()}
      hudText(g,o.n,o.x,o.y+r+13/zoom,`700 ${Math.max(11,11/zoom)|0}px Chakra Petch, sans-serif`,o.me?"#ffe9a0":"#fff","center");g.globalAlpha=1});
    drawPops(g,pops,dt);g.restore();vignette(g,W,H,.8);
    // mini-carte, classement, recharge du dash
    g.fillStyle="rgba(8,3,22,.75)";rr(g,W-88,H-88,82,82,8);g.fill();g.strokeStyle="rgba(95,208,255,.7)";g.lineWidth=1.4;g.stroke();
    for(const o of [...bots,me])if(o.alive){g.fillStyle=o.me?"#ffc94a":"rgba(255,255,255,.6)";g.fillRect(W-86+o.x/WORLD*78-1.5,H-86+o.y/WORLD*78-1.5,o.me?4:3,o.me?4:3)}
    for(const p of pws){g.fillStyle=PWN[p.ty][1];g.fillRect(W-86+p.x/WORLD*78-1.5,H-86+p.y/WORLD*78-1.5,3,3)}
    const top=[...bots,me].filter(o=>o.alive).sort((a,b)=>b.m-a.m).slice(0,5);g.font="600 12px Chakra Petch, sans-serif";g.textAlign="left";
    top.forEach((o,i)=>{hudText(g,`${i+1}. ${o.n} · ${Math.round(o.m)}`,10,20+i*16,"700 12px Chakra Petch, sans-serif",o.me?"#ffc94a":"#e8e0ff")});
    g.strokeStyle="rgba(255,255,255,.15)";g.lineWidth=5;g.beginPath();g.arc(30,H-30,16,0,7);g.stroke();g.strokeStyle=cool>0?"#ffc94a":"#5ee6a8";g.beginPath();g.arc(30,H-30,16,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-cool/1.6));g.stroke();
    g.fillStyle="#fff";g.font="800 14px Chakra Petch, sans-serif";g.textAlign="center";g.fillText("⚡",30,H-25);
    drawBest(g,c,best0,60,H-25);
  });
}

/* ---------- 5. Drift néon : circuit vu de dessus, drifts, nitro, plots et chrono ---------- */
function runDrift(c){
  clearGame(); stage.classList.add("top");
  const W=420,H=520,DUR=60,TRW=78,best=bestOf(c);
  stage.innerHTML=`<div class="msg"><span class="mega num" id="dp" style="font-size:34px">0</span> points · <span class="num" id="dt2">60</span> s · drift <span class="num" id="dm">×1</span></div>
    ${gameCanvas(W,H,"max-height:56vh")}${holdPad([["l","◀","Tourner à gauche"],["n","🔥","Nitro"],["b","■","Freiner"],["r","▶","Tourner à droite"]])}
    <p class="msg">La voiture accélère toute seule. ◀ ▶ (ou les flèches) pour tourner : prends les virages en glissant pour enchaîner les drifts et faire monter le multiplicateur. Les drifts remplissent la nitro : 🔥 (ou flèche haut) pour foncer. Évite les plots, ramasse les pièces, bats ton meilleur tour. 60 secondes !</p>`;
  const cv=$("cv"),g=gctx(cv),keys={},GH=ghostFor(c),rec=ghostRec();let trT=0;lastRun=null;bindHold(keys,{ArrowLeft:"l",KeyA:"l",KeyQ:"l",ArrowRight:"r",KeyD:"r",ArrowDown:"b",KeyS:"b",Space:"b",ArrowUp:"n",KeyW:"n",KeyZ:"n"});
  // circuit : boucle lissée (Catmull-Rom)
  const C=[[0,0],[420,-60],[760,40],[900,320],[760,560],[980,820],[760,1080],[380,1000],[240,760],[-60,860],[-280,600],[-180,300]];
  const pts=[];for(let i=0;i<C.length;i++){const p0=C[(i-1+C.length)%C.length],p1=C[i],p2=C[(i+1)%C.length],p3=C[(i+2)%C.length];
    for(let k=0;k<20;k++){const t=k/20,t2=t*t,t3=t2*t;pts.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
      .5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)])}}
  const nearest=(x,y)=>{let bd=1e9,bi=0;for(let i=0;i<pts.length;i++){const d=(pts[i][0]-x)**2+(pts[i][1]-y)**2;if(d<bd){bd=d;bi=i}}return {i:bi,d:Math.sqrt(bd)}};
  const side=(i,o)=>{const a=pts[i],b=pts[(i+1)%pts.length],nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny)||1;return {x:a[0]+nx/l*o,y:a[1]+ny/l*o}};
  const coins=[],cones=[];const placeCoins=()=>{coins.length=0;for(let i=10;i<pts.length;i+=12)coins.push(side(i,(Math.random()*2-1)*TRW*.6))};placeCoins();
  for(let i=22;i<pts.length;i+=27){const o=(Math.random()<.5?-1:1)*(20+Math.random()*35);for(let k=0;k<2;k++){const p=side(i+k,o+(k?14:0));cones.push({x:p.x,y:p.y,vx:0,vy:0,hit:0})}}
  const s0=pts[0],s1=pts[1];const car={x:s0[0],y:s0[1],a:Math.atan2(s1[1]-s0[1],s1[0]-s0[0]),vx:0,vy:0};
  let t=0,pts2=0,chain=0,mult=1,driftT=0,calm=0,over=false,go=false,lastIdx=0,laps=0,camX=car.x,camY=car.y,camA=car.a,nitro=30,lapT=0,bestLap=null;const marks=[],pops=[],smoke=makeParts();
  const end=()=>{if(over)return;over=true;const fin=Math.round(pts2+chain*mult);pts2=fin;chain=0;$("dp").textContent=fin;if(ac())tone(880,.25,null,"triangle",.14);
    $("dp").parentElement.insertAdjacentHTML("beforeend",` · <b style="color:var(--good)">${TT("Temps écoulé !")}</b>`);lastRun={c:c.id,v:fin,seed:0,data:rec.data,gh:GH};later(()=>finish(c,fin),1100)};
  const bank=()=>{if(chain>0){const v=Math.round(chain*mult);pts2+=v;popText(pops,"+"+v+(mult>1?" (×"+mult.toFixed(1)+")":""),car.x,car.y-30,"#ffc94a");if(ac())tone(660+mult*60,.1,null,"triangle",.1)}chain=0;mult=1;driftT=0};
  // décor de la ville (placé une fois, loin de la route : aucun effet sur la course)
  const TP=new Path2D(),TP2=new Path2D();pts.forEach((p,i)=>{if(i){TP.lineTo(p[0],p[1]);TP2.lineTo(p[0]*2,p[1]*2)}else{TP.moveTo(p[0],p[1]);TP2.moveTo(p[0]*2,p[1]*2)}});TP.closePath();TP2.closePath();
  const dirAt=i=>{const a=pts[i%pts.length],b=pts[(i+1)%pts.length];return Math.atan2(b[1]-a[1],b[0]-a[0])},signs=[],lamps=[],props=[],NC=["#5fd0ff","#ff4fd8","#ffc94a","#8a7dff","#5ee6a8"];let steerV=0;
  for(let i=0;i<pts.length;i+=5){let d=dirAt(i+5)-dirAt(i);while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;if(Math.abs(d)>.28){const p=side(i,(d>0?-1:1)*(TRW+26));if(nearest(p.x,p.y).d>TRW+16)signs.push({x:p.x,y:p.y,a:dirAt(i+2),k:i})}}
  for(let i=3,k=0;i<pts.length;i+=9,k++){const s=k%2?1:-1,p=side(i,s*(TRW+20)),q=side(i,0);if(nearest(p.x,p.y).d<TRW+12)continue;const l=Math.hypot(q.x-p.x,q.y-p.y)||1;lamps.push({x:p.x,y:p.y,nx:(q.x-p.x)/l,ny:(q.y-p.y)/l,c:k%3?"#ffd36b":"#8fd8ff"})}
  for(let gx=-760,k=0;gx<1480;gx+=104)for(let gy=-520;gy<1560;gy+=104,k++){const x=gx+hsh(k)*34,y=gy+hsh(k*2)*34,d=nearest(x,y).d,w=28+hsh(k*3)*16;if(d<TRW+44)continue;
    if(d>TRW+w*1.42+34&&hsh(k*5)>.25)props.push({x,y,w,h:.1+hsh(k*7)*.24,c:NC[k%NC.length]});else props.push({x,y,t:true,r:13+hsh(k*4)*9,pink:hsh(k*6)>.7})}
  // la route est dessinée une seule fois, puis copiée à chaque image (fluide sur téléphone)
  const TB=[Math.min(...pts.map(p=>p[0]))-150,Math.min(...pts.map(p=>p[1]))-150,0,0],TS=Math.min(1.5,+cv.dataset.k||1),trackCv=document.createElement("canvas");TB[2]=Math.max(...pts.map(p=>p[0]))+150-TB[0];TB[3]=Math.max(...pts.map(p=>p[1]))+150-TB[1];trackCv.width=TB[2]*TS;trackCv.height=TB[3]*TS;
  {const g=trackCv.getContext("2d");g.scale(TS,TS);g.translate(-TB[0],-TB[1]);
    // circuit : lueur, vibreurs rouges et blancs, bitume, lignes
    g.lineJoin="round";g.strokeStyle="rgba(255,79,216,.10)";g.lineWidth=TRW*2+84;g.stroke(TP);g.strokeStyle="rgba(255,79,216,.20)";g.lineWidth=TRW*2+46;g.stroke(TP);
    g.strokeStyle="#f7f2ff";g.lineWidth=TRW*2+18;g.stroke(TP);g.setLineDash([18,18]);g.strokeStyle="#ff2f78";g.stroke(TP);g.setLineDash([]);
    g.strokeStyle="#2a2540";g.lineWidth=TRW*2;g.stroke(TP);g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=TRW*2-8;g.stroke(TP);g.strokeStyle="#262139";g.lineWidth=TRW*2-13;g.stroke(TP);
    g.save();g.scale(.5,.5);g.strokeStyle=g.createPattern(sprite("dRoad",128,128,q=>{for(let i=0;i<620;i++){const v=hsh(i*7);q.fillStyle=v>.5?`rgba(255,255,255,${(v-.5)*.13})`:`rgba(0,0,0,${v*.4})`;q.fillRect(hsh(i)*128,hsh(i*3)*128,1.6,1.6)}}),"repeat");g.lineWidth=(TRW*2-13)*2;g.stroke(TP2);g.restore();
    g.strokeStyle="rgba(0,0,0,.2)";g.lineWidth=58;g.stroke(TP);g.setLineDash([22,26]);g.strokeStyle="rgba(255,255,255,.32)";g.lineWidth=3;g.stroke(TP);g.setLineDash([]);
    // ligne de départ en damier
    {const a=pts[0],b=pts[1];g.save();g.translate(a[0],a[1]);g.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));for(let i=0;i<3;i++)for(let k=-6;k<6;k++){g.fillStyle=(i+k)%2?"#fff":"#0b0720";g.fillRect(i*12-18,k*12,12,12)}g.restore()}
  }
  const groundPat=g.createPattern(sprite("dGround",120,120,q=>{q.fillStyle="#0e0a28";q.fillRect(0,0,120,120);for(let i=0;i<4;i++){q.fillStyle=i%3?"#120d31":"#150f39";q.fillRect((i%2)*60+1,(i>>1)*60+1,58,58)}for(let i=0;i<90;i++){q.fillStyle=`rgba(190,170,255,${hsh(i)*.07})`;q.fillRect(hsh(i*2)*120,hsh(i*3)*120,2,2)}q.strokeStyle="rgba(95,208,255,.16)";q.lineWidth=1.2;q.strokeRect(0,0,120,120)}),"repeat");
  countdown(()=>{go=true});
  gameLoop(dt=>{
    if(!over&&go){t+=dt;lapT+=dt;$("dt2").textContent=Math.max(0,Math.ceil(DUR-t));if(t>=DUR)end();
      const fx=Math.cos(car.a),fy=Math.sin(car.a),fwd=car.vx*fx+car.vy*fy,lat=-car.vx*fy+car.vy*fx,sp=Math.hypot(car.vx,car.vy);
      const n=nearest(car.x,car.y),off=n.d>TRW,boosting=keys.n&&nitro>0&&!off;
      if(boosting){nitro=Math.max(0,nitro-38*dt);if(Math.random()<.9)smoke.add(car.x-fx*20,car.y-fy*20,-fx*120+(Math.random()-.5)*40,-fy*120+(Math.random()-.5)*40,.35,Math.random()<.5?"#ffc94a":"#ff6b3d",4)}
      const steer=(keys.l?-1:0)+(keys.r?1:0);car.a+=steer*dt*2.8*Math.min(1,sp/140)*(fwd<0?-1:1);
      const acc=keys.b?-420:off?140:boosting?720:330,maxF=off?150:boosting?620:430;let nf=fwd+acc*dt;nf=Math.max(-80,Math.min(Math.max(maxF,Math.min(fwd,620)),nf));if(!boosting&&nf>maxF)nf-=(nf-maxF)*Math.min(1,dt*2);
      const grip=keys.b?2.2:(Math.abs(steer)&&sp>230?1.1:5.5);let nl=lat*Math.exp(-grip*dt);
      car.vx=fx*nf-fy*nl;car.vy=fy*nf+fx*nl;if(off){car.vx*=1-dt*1.5;car.vy*=1-dt*1.5}
      car.x+=car.vx*dt;car.y+=car.vy*dt;
      const drifting=Math.abs(nl)>70&&sp>180&&!off;
      if(drifting){driftT+=dt;calm=0;chain+=Math.abs(nl)*dt*.5;nitro=Math.min(100,nitro+Math.abs(nl)*dt*.06);mult=Math.min(5,1+Math.floor(driftT/1.2)*.5);
        marks.push({x:car.x-fx*14-fy*8,y:car.y-fy*14+fx*8,l:2.5},{x:car.x-fx*14+fy*8,y:car.y-fy*14-fx*8,l:2.5});
        if(Math.random()<.8)smoke.add(car.x-fx*16+(Math.random()-.5)*14,car.y-fy*16+(Math.random()-.5)*14,(Math.random()-.5)*40,(Math.random()-.5)*40,.9,mult>=3?"rgba(255,79,216,.35)":"rgba(220,220,255,.28)",7+Math.random()*6);if(Math.random()<dt*14&&ac())tone(180+Math.random()*40,.02,null,"sawtooth",.02)}
      else{calm+=dt;if(calm>.45)bank()}
      if(off&&chain>0){chain=0;mult=1;driftT=0;popText(pops,"Drift perdu !",car.x,car.y-30,"#ff6b8a")}
      for(const k of cones){if(!k.hit&&Math.hypot(k.x-car.x,k.y-car.y)<20){k.hit=1;k.vx=car.vx*1.2+(Math.random()-.5)*120;k.vy=car.vy*1.2+(Math.random()-.5)*120;car.vx*=.6;car.vy*=.6;
        if(chain>0){chain=0;mult=1;driftT=0}popText(pops,TT("Plot touché !"),car.x,car.y-34,"#ff9f43");if(ac())tone(220,.08,null,"square",.08)}
        if(k.hit){k.x+=k.vx*dt;k.y+=k.vy*dt;k.vx*=1-dt*2;k.vy*=1-dt*2}}
      for(let i=coins.length-1;i>=0;i--){const k=coins[i];if(Math.hypot(k.x-car.x,k.y-car.y)<24){coins.splice(i,1);smoke.burst(k.x,k.y,14,180,"#ffc94a",.5,2.5);pts2+=50;popText(pops,"+50",k.x,k.y-10,"#5ee6a8");if(ac())tone(1175,.06,null,"square",.06)}}
      if(n.i<lastIdx-pts.length/2){laps++;pts2+=200;const rec=bestLap==null||lapT<bestLap;if(rec&&bestLap!=null){pts2+=100;popText(pops,TT("Meilleur tour")+" ! +100",car.x,car.y-70,"#ff4fd8")}
        if(rec)bestLap=lapT;lapT=0;popText(pops,TT("Tour")+" "+laps+" ! +200",car.x,car.y-50,"#5fd0ff");placeCoins();cones.forEach(k=>{if(k.hit){k.hit=0;k.vx=k.vy=0}})}lastIdx=n.i;
      $("dp").textContent=Math.round(pts2+chain*mult);$("dm").textContent="×"+mult.toFixed(1).replace(".0","")}
    if(!over&&go){rec.tick(dt,car.x,car.y,car.a,pts2+chain*mult);trT+=dt;const sk=mySkin();if(sk.trainee&&Math.hypot(car.vx,car.vy)>90)addTrail(smoke,sk.trainee,car.x-Math.cos(car.a)*22,car.y-Math.sin(car.a)*22,0,0,trT)}
    for(const m of marks)m.l-=dt;while(marks.length&&marks[0].l<=0)marks.shift();if(marks.length>600)marks.splice(0,marks.length-600);
    // caméra derrière la voiture : la route tourne, la voiture pointe toujours vers le haut (gauche = gauche)
    camX+=(car.x+car.vx*.12-camX)*Math.min(1,dt*6);camY+=(car.y+car.vy*.12-camY)*Math.min(1,dt*6);
    {let da=car.a-camA;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;camA+=da*Math.min(1,dt*5)}
    const rot=-camA-Math.PI/2,rc=Math.cos(rot),rs=Math.sin(rot),PY=H*.68,proj=(x,y)=>{const dx=x-camX,dy=y-camY;return [W/2+dx*rc-dy*rs,PY+dx*rs+dy*rc]};
    const T=performance.now()/1000,spd=Math.hypot(car.vx,car.vy),boostOn=!over&&go&&keys.n&&nitro>0&&spd>150;
    g.fillStyle="#0b0820";g.fillRect(0,0,W,H);g.save();g.translate(W/2,PY);g.rotate(rot);g.translate(-camX,-camY);
    const near=(o,m)=>Math.abs(o.x-camX)<m&&Math.abs(o.y-camY)<m&&Math.hypot(o.x-camX,o.y-camY)<m;
    // sol de la ville : dalles et quadrillage lumineux
    g.fillStyle=groundPat;
    g.save();g.scale(.5,.5);g.fillRect((camX-560)*2,(camY-560)*2,2240,2240);g.restore();
    // circuit déjà dessiné : on ne copie que la partie visible
    {const vx=Math.max(TB[0],camX-430),vy=Math.max(TB[1],camY-430),vw=Math.min(TB[0]+TB[2],camX+430)-vx,vh=Math.min(TB[1]+TB[3],camY+430)-vy;if(vw>1&&vh>1)g.drawImage(trackCv,(vx-TB[0])*TS,(vy-TB[1])*TS,vw*TS,vh*TS,vx,vy,vw,vh)}
    // traces de pneus
    g.lineCap="round";g.lineWidth=4.6;for(let i=2;i<marks.length;i++){const m=marks[i],p=marks[i-2];if(Math.abs(m.x-p.x)+Math.abs(m.y-p.y)>40)continue;g.strokeStyle=`rgba(5,2,14,${Math.min(.6,m.l/3)})`;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(m.x,m.y);g.stroke()}g.lineCap="butt";
    // flèches lumineuses dans les virages
    for(const s of signs){if(!near(s,460))continue;g.save();g.translate(s.x,s.y);g.rotate(s.a);glow(g,0,0,26,"#ffb52e",.5);g.fillStyle="#1a0d33";rr(g,-15,-8,30,16,4);g.fill();g.strokeStyle="#ffc94a";g.lineWidth=1.6;g.stroke();const on=Math.floor(T*6+s.k)%3;for(let k=0;k<3;k++){g.fillStyle=k===on?"#fff6cf":"#ffc94a";const x=-10+k*8;poly(g,[x,-5,x+5,0,x,5,x+2.6,5,x+7.6,0,x+2.6,-5]);g.fill()}g.restore()}
    for(const l of lamps)if(near(l,480))glow(g,l.x+l.nx*22,l.y+l.ny*22,74,l.c,.3);
    for(const k of coins)if(near(k,460)){g.save();g.translate(k.x,k.y);g.rotate(-rot);coinAt(g,0,0,9.5,T*4+k.x);g.restore()}
    for(const k of cones){if(!near(k,460))continue;g.fillStyle="rgba(0,0,0,.4)";g.beginPath();g.ellipse(k.x+3,k.y+3,10,9,0,0,7);g.fill();g.save();g.translate(k.x,k.y);g.rotate(k.hit?T*9:-rot);g.fillStyle="#c9500c";rr(g,-9,-9,18,18,3);g.fill();g.fillStyle="#ff8a2b";g.beginPath();g.arc(0,0,7.4,0,7);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(0,0,5.2,0,7);g.fill();g.fillStyle="#ff9f43";g.beginPath();g.arc(0,0,3.4,0,7);g.fill();g.fillStyle="#ffe0b8";g.beginPath();g.arc(-.8,-.8,1.4,0,7);g.fill();g.restore()}
    smoke.draw(g,dt);
    steerV+=(((keys.r?1:0)-(keys.l?1:0))-steerV)*Math.min(1,dt*12);
    const gp=GH?GH.pose(t):null;if(gp&&near(gp,460)){drawGhost(g,gp.x,gp.y,gp.a,"",q=>drawRacer(q,{ghost:1,steer:0,skin:GH.skin}));g.save();g.translate(gp.x,gp.y);g.rotate(-rot);hudText(g,"👻 "+ghostName(GH),0,-34,"700 12px Chakra Petch, sans-serif","#d9f4ff","center");g.restore()}
    g.save();g.translate(car.x,car.y);g.rotate(car.a);drawRacer(g,{steer:steerV,brake:!!keys.b,boost:boostOn,hot:mult>=3});g.restore();
    // relief : arbres, lampadaires et immeubles penchent en s'éloignant de la caméra
    const up=(x,y,h)=>[x+(x-camX)*h,y+(y-camY)*h];
    const vis=props.filter(p=>near(p,LITE?430:500)).sort((a,b)=>Math.hypot(b.x-camX,b.y-camY)-Math.hypot(a.x-camX,a.y-camY));
    for(const p of vis){
      if(p.t){const r=p.r;g.fillStyle="rgba(0,0,0,.35)";g.beginPath();g.arc(p.x+5,p.y+5,r,0,7);g.fill();const a=up(p.x,p.y,.05),b=up(p.x,p.y,.09);g.fillStyle=p.pink?"#7a1c78":"#0f5a4c";g.beginPath();g.arc(p.x,p.y,r,0,7);g.fill();g.fillStyle=p.pink?"#c23bb0":"#1f9a78";g.beginPath();g.arc(a[0],a[1],r*.8,0,7);g.fill();g.fillStyle=p.pink?"#ff8be6":"#6df0be";g.beginPath();g.arc(b[0]-2,b[1]-2,r*.45,0,7);g.fill();continue}
      const w=p.w,h=p.h,P=[[p.x-w,p.y-w],[p.x+w,p.y-w],[p.x+w,p.y+w],[p.x-w,p.y+w]],R=P.map(q=>up(q[0],q[1],h));
      const face=[camY<p.y-w,camX>p.x+w,camY>p.y+w,camX<p.x-w];
      for(let i=0;i<4;i++){if(!face[i])continue;const j=(i+1)%4;g.fillStyle=i%2?"#241a52":"#1b1342";poly(g,[...P[i],...P[j],...R[j],...R[i]]);g.fill();g.strokeStyle=p.c;g.globalAlpha=.5;g.lineWidth=2;g.setLineDash([5,7]);for(const f of [.5]){g.beginPath();g.moveTo(P[i][0]+(R[i][0]-P[i][0])*f,P[i][1]+(R[i][1]-P[i][1])*f);g.lineTo(P[j][0]+(R[j][0]-P[j][0])*f,P[j][1]+(R[j][1]-P[j][1])*f);g.stroke()}g.setLineDash([]);g.globalAlpha=1}
      g.fillStyle="#150e38";poly(g,R.flat());g.fill();g.strokeStyle=p.c;g.globalAlpha=.3;g.lineWidth=6;g.stroke();g.globalAlpha=1;g.lineWidth=1.8;g.stroke();
      const rx=(R[0][0]+R[2][0])/2,ry=(R[0][1]+R[2][1])/2;g.fillStyle="#2b2060";g.fillRect(rx-w*.55,ry-w*.5,w*.5,w*.4);g.fillRect(rx+w*.1,ry+w*.05,w*.45,w*.45);g.fillStyle=p.c;g.beginPath();g.arc(rx+w*.32,ry+w*.27,w*.12,0,7);g.fill()}
    for(const l of lamps){if(!near(l,500))continue;const a=up(l.x,l.y,.1),b=[a[0]+l.nx*16,a[1]+l.ny*16];g.strokeStyle="#6a5a9a";g.lineWidth=2.6;g.beginPath();g.moveTo(l.x,l.y);g.lineTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.fillStyle="#fff";g.beginPath();g.arc(b[0],b[1],2.8,0,7);g.fill();glow(g,b[0],b[1],16,l.c,.9)}
    // arche de départ
    {const l=side(0,-TRW-16),r=side(0,TRW+16);if(near({x:pts[0][0],y:pts[0][1]},480)){g.globalAlpha=Math.max(.12,Math.min(1,(Math.hypot(pts[0][0]-camX,pts[0][1]-camY)-50)/130));const a=up(l.x,l.y,.12),b=up(r.x,r.y,.12);g.strokeStyle="#cfc8e2";g.lineWidth=5;g.beginPath();g.moveTo(l.x,l.y);g.lineTo(a[0],a[1]);g.moveTo(r.x,r.y);g.lineTo(b[0],b[1]);g.stroke();g.lineWidth=17;g.strokeStyle="#0b0720";g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();g.lineWidth=12;g.setLineDash([12,12]);g.strokeStyle="#ff4fd8";g.stroke();g.strokeStyle="#fff";g.lineDashOffset=12;g.stroke();g.lineDashOffset=0;g.setLineDash([]);g.globalAlpha=1}}
    g.restore();
    // effet de vitesse sous nitro
    if(boostOn){g.lineWidth=2;for(let i=0;i<16;i++){const a=Math.random()*6.283,r1=190+Math.random()*60,r2=r1+50+Math.random()*60;g.strokeStyle=`rgba(255,220,150,${.15+Math.random()*.3})`;g.beginPath();g.moveTo(W/2+Math.cos(a)*r1,H*.5+Math.sin(a)*r1);g.lineTo(W/2+Math.cos(a)*r2,H*.5+Math.sin(a)*r2);g.stroke()}}
    vignette(g,W,H);
    for(const p of pops){p.life-=dt;const q=proj(p.x,p.y);popDraw(g,p,q[0],q[1]-30-(1.2-p.life)*40)}
    for(let i=pops.length-1;i>=0;i--)if(pops[i].life<=0)pops.splice(i,1);
    // tableau de bord : nitro, compteur de vitesse, mini-carte, drift
    const FB="800 12px Chakra Petch, sans-serif";
    hudText(g,"NITRO",12,H-32,FB,nitro>=99?"#fff6cf":"#ffc94a");g.fillStyle="rgba(8,3,22,.75)";rr(g,10,H-27,150,15,5);g.fill();
    for(let k=0;k<12;k++){const on=nitro>k*100/12;g.fillStyle=on?`hsl(${18+k*3} 100% ${56+k}%)`:"rgba(255,255,255,.1)";g.fillRect(14+k*12,H-23.5,9.5,8)}if(boostOn)glow(g,14+nitro*1.44,H-19,24,"#ff8a2b",.9);
    {const cx=W-52,cy=H-44,a0=Math.PI*.78,a1=Math.PI*2.22,f=Math.min(1,spd/640);g.fillStyle="rgba(8,3,22,.72)";g.beginPath();g.arc(cx,cy,41,0,7);g.fill();g.lineWidth=6;g.strokeStyle="rgba(255,255,255,.13)";g.beginPath();g.arc(cx,cy,34,a0,a1);g.stroke();g.strokeStyle=f>.72?"#ff6b3d":"#5fd0ff";g.beginPath();g.arc(cx,cy,34,a0,a0+(a1-a0)*f);g.stroke();
      const an=a0+(a1-a0)*f;glow(g,cx+Math.cos(an)*34,cy+Math.sin(an)*34,12,f>.72?"#ff6b3d":"#5fd0ff",.9);g.fillStyle="#fff";g.textAlign="center";g.font="800 21px Chakra Petch, sans-serif";g.fillText(Math.round(spd*.42),cx,cy+6);g.fillStyle="rgba(255,255,255,.65)";g.font="700 9px Chakra Petch, sans-serif";g.fillText("km/h",cx,cy+19)}
    {g.save();g.fillStyle="rgba(8,3,22,.6)";rr(g,8,28,86,82,8);g.fill();g.translate(28,35);g.scale(.059,.059);g.lineWidth=90;g.strokeStyle="rgba(255,79,216,.55)";g.stroke(TP);g.lineWidth=46;g.strokeStyle="#f4eeff";g.stroke(TP);g.restore();const X=28+car.x*.059,Y=35+car.y*.059;glow(g,X,Y,11,"#5fd0ff",1);g.fillStyle="#fff";g.beginPath();g.arc(X,Y,3,0,7);g.fill()}
    if(chain>0){const col=mult>=4?"#ff5a3d":mult>=2.5?"#ff4fd8":mult>=1.5?"#ffc94a":"#5fd0ff",z=1+Math.min(.35,(mult-1)*.09)+Math.sin(T*18)*.02;g.save();g.translate(W/2,52);g.scale(z,z);glow(g,0,-4,90,col,.35);hudText(g,"DRIFT ×"+mult.toFixed(1).replace(".0",""),0,-6,"800 17px Chakra Petch, sans-serif",col,"center");hudText(g,String(Math.round(chain)),0,18,"800 24px Chakra Petch, sans-serif","#fff","center");g.restore();
      const f=mult>=5?1:(driftT%1.2)/1.2;g.fillStyle="rgba(8,3,22,.7)";rr(g,W/2-50,84,100,6,3);g.fill();g.fillStyle=col;rr(g,W/2-50,84,Math.max(4,100*f),6,3);g.fill()}
    hudText(g,TT("Tour")+" "+lapT.toFixed(1)+" s",W-12,20,"700 12px Chakra Petch, sans-serif","#fff","right");
    if(bestLap!=null)hudText(g,TT("Meilleur tour")+" "+bestLap.toFixed(1)+" s",W-12,37,"700 12px Chakra Petch, sans-serif","#5ee6a8","right");
    drawBest(g,c,best,10,18);if(gp){const mine=Math.round(pts2+chain*mult);hudText(g,`👻 ${ghostName(GH)} : ${gp.s}`,W-12,54,"700 12px Chakra Petch, sans-serif",mine>=gp.s?"#5ee6a8":"#ff9fb4","right")}
  });
}

/* ================= tous les jours : défi du jour, série, missions, garage, fantômes, ligue, invitations, Record ultime ================= */
const TIERS=[["Bronze","🥉"],["Argent","🥈"],["Or","🥇"]];
const MOTO_SKINS={base:["#ff9aec","#ff4fd8","#a3169a"],"m-cyan":["#d2f7ff","#3fc8ff","#0b5fb0"],"m-feu":["#ffe08a","#ff6a2b","#a3140f"],"m-or":["#fff6cf","#ffc94a","#a86a08"],"m-galaxie":["#c8a4ff","#5b2bd6","#12063a"]};
const CAR_SKINS={base:{b:["#0f62b8","#4cc6ff","#a9ecff"],r:["#1c7ed0","#7fdcff"],s:"#ff4fd8"},"v-rouge":{b:["#8e0f22","#ff3d55","#ffb0b8"],r:["#b5162d","#ff7a88"],s:"#ffffff"},"v-vert":{b:["#0c6b3f","#37e08b","#c2ffdf"],r:["#12874f","#7bf2b6"],s:"#10241a"},
  "v-or":{b:["#9a6206","#ffc94a","#fff2c0"],r:["#b87a10","#ffe08a"],s:"#3a1d00"},"v-nuit":{b:["#0b0718","#2b2148","#6a5aa0"],r:["#120c26","#40336b"],s:"#b04cff"}};
const HELMETS={base:["#e4fbff","#5fd0ff","#1c6fc0"],"c-vert":["#e2ffe9","#5ee6a8","#158a58"],"c-cornes":["#ffd0d0","#ff4f5e","#8c1020"],"c-couronne":["#fff8dc","#ffd45a","#b57a10"]};
const SHOP={"m-cyan":["Éclair bleu"],"m-feu":["Flamme"],"m-or":["Or massif"],"m-galaxie":["Galaxie"],"v-rouge":["Bolide rouge"],"v-vert":["Vipère"],"v-or":["Lingot"],"v-nuit":["Nuit noire"],
  "c-vert":["Casque vert"],"c-cornes":["Casque à cornes"],"c-couronne":["Couronne royale"],"t-etoiles":["Étincelles d'or"],"t-rose":["Traînée rose"],"t-arc":["Arc-en-ciel"]};
const SHOP_SLOTS=[["moto","Motos","Moto de départ"],["voiture","Voitures","Voiture de départ"],["casque","Casques","Casque de départ"],["trainee","Traînées","Aucune traînée"]];
const mySkin=()=>daily&&daily.garage||{};
function crown(uid){return daily&&daily.ultimate[0]&&daily.ultimate[0].uid===uid?'<span class="crown notr" aria-hidden="true">👑</span>':""}
async function loadDaily(force){
  if(!live||!sb)return;
  if(dailyBusy){await dailyBusy;if(!force&&!dailyForce)return}
  if(!force&&!dailyForce&&Date.now()-dailyAt<90000)return;
  dailyForce=false;dailyAt=Date.now();
  dailyBusy=(async()=>{try{const {data,error}=await sb.rpc("daily_state");if(error)throw error;
    if(data&&data.game){const was=crownUid();daily=data;dailyEnd=Date.now()+data.seconds_left*1000;if(was!==crownUid()&&typeof renderAll==="function"){pSig="";renderAll()}else renderDaily()}}
    catch(e){console.warn("défi du jour :",e.message||e)}})();
  await dailyBusy;dailyBusy=null;
}
const crownUid=()=>daily&&daily.ultimate[0]?daily.ultimate[0].uid:null;
function dailyLeft(){const m=Math.max(0,Math.round((dailyEnd-Date.now())/60000)),h=Math.floor(m/60);return h?`Termine dans ${h} h ${m%60} min`:`Termine dans ${m} min`}
setInterval(()=>{const el=$("dLeft");if(el&&daily)el.textContent=dailyLeft();if(daily&&live&&!document.hidden&&Date.now()>dailyEnd+3000)loadDaily()},30000);
function missionLabel(m){
  if(m.code==="parties")return "Enregistre 3 scores";if(m.code==="defi")return "Joue au défi du jour";if(m.code==="jeux")return "Joue à 3 jeux différents";
  if(m.code==="perso")return "Bats un de tes records";if(m.code==="comment")return "Écris un commentaire sous un défi";
  const c=CHM[m.c];if(!c)return "";return c.better==="low"?`${c.name} : fais ${c.fmt(m.target)} ou moins`:`${c.name} : atteins ${c.fmt(m.target)}`}
const dRow=(r,val,cls)=>`<li class="${r.uid===myId?"me":""} ${cls||""}"><span class="rk num">${r.rank}</span><span class="nm">${plink(r)}</span><span class="num">${val}</span></li>`;
function renderDaily(){
  const b1=$("dailyBox"),b2=$("dailyBox2"),ub=$("ultBox");if(!b1||!b2)return;
  if(!daily||!CHM[daily.game]){b1.hidden=b2.hidden=true;if(ub)ub.hidden=true;return}
  const d=daily,sig=JSON.stringify([d,coins,myId,isAdmin],(k,v)=>k==="seconds_left"?undefined:v);
  if(sig===dailySig&&!b1.hidden)return;dailySig=sig;
  const c=CHM[d.game],s=d.streak,tom=CHM[d.tomorrow],yc=d.champions[0],yest=yc&&CHM[yc.c];
  const inWeek=s.n?((s.n-1)%7)+1:0;
  b1.hidden=b2.hidden=false;
  b1.innerHTML=`<article class="dcard dgame" style="--h:${pHue(c.id)}">
      <div class="dgame-top"><span class="picon" aria-hidden="true">${icon(c)}</span><div><span class="pbadge new">Défi du jour</span><h2>${esc(c.name)}</h2><p class="msg" id="dLeft">${dailyLeft()}</p></div></div>
      ${d.board.length?`<ol class="dlist">${d.board.map(r=>dRow(r,esc(c.fmt(r.v)))).join("")}</ol>`:`<p class="msg">Personne n'a encore joué aujourd'hui : prends la première place !</p>`}
      <div class="row" style="justify-content:flex-start"><button class="btn solid big" type="button" data-play="${esc(c.id)}">${PLAY} Relever le défi</button></div>
      <p class="msg">+3 pièces en y jouant, +20 pour le champion du jour.</p>
      ${yest?`<p class="dchamp"><span>Champion d'hier :</span> 🏆 ${plink(yc)} <span class="msg">${esc(yest.name)} · ${esc(yest.fmt(yc.v))}</span></p>`:""}
      ${tom?`<p class="msg"><span>Demain :</span> <b>${esc(tom.name)}</b></p>`:""}
    </article>
    <article class="dcard dstreak"><div class="dhead"><span class="dflame ${s.today?"on":""}" aria-hidden="true">🔥</span><div><b class="dbig num">${s.n}</b> <span>${s.n>1?"jours d'affilée":"jour d'affilée"}</span></div></div>
      <div class="ddots" aria-hidden="true">${[1,2,3,4,5,6,7].map(i=>`<span class="${i<=inWeek?"on":""}">${i===7?"🎁":"+"+Math.min(7,s.n>=7?7:i)}</span>`).join("")}</div>
      <p class="msg ${s.today?"good":""}">${s.today?"C'est bon pour aujourd'hui ! Reviens demain pour continuer.":s.n?"Enregistre un score aujourd'hui pour garder ta série.":"Enregistre un score aujourd'hui pour démarrer une série."}</p>
      <p class="msg"><span>Jokers :</span> <b class="num">${s.jokers}</b> · <span>Meilleure série :</span> <b class="num">${s.best}</b></p>
      <p class="msg">Un joker sauve ta série si tu rates un jour. Tu en gagnes un tous les 7 jours.</p></article>
    <article class="dcard dmis"><h3>Missions du jour</h3><ul>${d.missions.map(m=>{const goal=m.code==="score"?1:m.target,ok=m.done>=goal;
        return `<li class="${m.claimed?"got":ok?"ok":""}"><div><span>${esc(missionLabel(m))}</span><span class="dbar"><i style="width:${Math.min(100,m.done/goal*100)}%"></i></span></div>
          ${m.claimed?`<span class="dok" aria-label="Mission réussie">✓</span>`:ok?`<button type="button" class="btn sm gold" data-claim="${m.slot}">Récupérer +${m.reward}</button>`:`<span class="drew num"><span class="coin-ic" aria-hidden="true"></span>${m.reward}</span>`}</li>`}).join("")}</ul>
      <p class="msg">Réussis les 3 missions pour gagner 1 essai bonus.</p>
      ${d.bonus?`<p class="msg good"><span>Essais bonus :</span> <b class="num">${d.bonus}</b></p>`:""}</article>`;
  const u=d.ultimate,l=d.league,top=u[0],me=u.find(x=>x.uid===myId),g=d.garage,iv=d.invite;
  b2.innerHTML=`<article class="dcard dult"><h3><span aria-hidden="true">👑</span> <span>Record ultime</span></h3><p class="msg">Le joueur qui détient le plus de records du site.</p>
      ${top?`<div class="dultop"><b>${plink(top)}</b><span class="num">${top.n>1?top.n+" records":"1 record"}</span></div>
      <ol class="dlist">${u.slice(1,4).map(r=>dRow(r,r.n)).join("")}${me&&me.rank>4?dRow(me,me.n):""}</ol>`:`<p class="msg">Personne pour l'instant.</p>`}
      <p class="msg">${!me?"Bats un record du site pour entrer dans la course.":me.rank===1?"La couronne est à toi. Défends-la !":`Il te manque ${Math.max(1,top.n-me.n+1)} record(s) pour prendre la couronne.`}</p>
      <a class="fullrank" href="#records">Voir tous les records →</a></article>
    <article class="dcard dleague t${l.tier}"><h3><span aria-hidden="true">${TIERS[l.tier][1]}</span> <span>Ligue de la semaine</span></h3><p><span>Ta ligue :</span> <b>${TIERS[l.tier][0]}</b> · <b class="num">${l.points}</b> <span>points</span></p>
      ${l.board.length?`<ol class="dlist">${l.board.map((r,i)=>dRow(Object.assign({rank:i+1},r),r.points)).join("")}${l.rank>5?dRow({uid:myId,pseudo:myProfile&&myProfile.pseudo||"Toi",rank:l.rank},l.points):""}</ol>`:`<p class="msg">Aucun point cette semaine pour l'instant.</p>`}
      <p class="msg">Chaque pièce gagnée vaut 1 point. Les meilleurs montent de ligue dimanche à minuit.</p><p class="msg">${d.week_days_left>1?`Encore ${d.week_days_left} jours`:"Dernier jour !"}</p></article>
    <article class="dcard dgar"><h3><span aria-hidden="true">🏍️</span> <span>Ton garage</span></h3><canvas class="gprev" width="440" height="200" data-gp="both" aria-hidden="true"></canvas>
      <p class="msg">Dépense tes pièces en motos, voitures, casques et traînées. C'est juste pour le style : tout le monde garde les mêmes chances.</p>
      <a class="btn solid" href="#garage">Ouvrir le garage</a></article>
    <article class="dcard dinv"><h3><span aria-hidden="true">👥</span> <span>Invite tes amis</span></h3><p class="dbigline">+5 essais bonus par ami</p>
      <p class="msg">Ton ami ouvre ton lien et enregistre 3 scores : tu gagnes 5 essais en plus. Lui en reçoit 2 dès son arrivée.</p>
      <div class="row" style="justify-content:flex-start"><button type="button" class="btn solid gold" data-invite="1">Inviter un ami</button></div><code class="dlink">${esc(inviteUrl())}</code>
      <p class="msg"><span>Amis invités :</span> <b class="num">${iv.friends}</b> · <span>Récompenses reçues :</span> <b class="num">${iv.done}</b></p><p class="msg">5 amis récompensés par jour au maximum.</p></article>`;
  if(ub){ub.hidden=!top;ub.innerHTML=top?`<h2><span aria-hidden="true">👑</span> <span>Record ultime</span></h2><p class="msg">Le joueur qui détient le plus de records du site. En cas d'égalité, c'est le premier à avoir atteint ce nombre.</p>
    <ol class="dlist big">${u.map(r=>dRow(r,r.n>1?r.n+" records":"1 record",r.rank===1?"first":"")).join("")}</ol>`:""}
  paintGarage(b2);
}
const inviteUrl=()=>siteUrl()+"#i-"+(daily?daily.invite.code:"");
async function shareInvite(){
  if(!daily)return;const url=inviteUrl(),text=T("Viens battre mes records sur WorldUltimateRecords ! Tu reçois 2 essais bonus :");track("invite");
  if(navigator.share&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({title:"WorldUltimateRecords",text,url});return}catch(e){if(e&&e.name==="AbortError")return}}
  try{await navigator.clipboard.writeText(text+" "+url);toast("Lien d'invitation copié : envoie-le à ton ami !")}catch(e){toast(url)}
}
async function useInvite(){
  const code=lsGet("wur_invite","");if(!code||!live)return;
  const {data,error}=await sb.rpc("use_invite",{p_code:code});if(error){console.warn(error.message);return}
  try{localStorage.removeItem("wur_invite")}catch(e){}
  if(data&&data.ok){toast("Bienvenue ! Ton ami t'offre 2 essais bonus.");loadDaily(true)}
}
/* après chaque score enregistré : fantôme et nouvelle de la série */
async function dailyAfterSave(o,streakBefore){
  const r=lastRun;
  if(daily&&daily.streak.n>streakBefore&&daily.streak.n>1)setTimeout(()=>toast(`🔥 Série de ${daily.streak.n} jours !`),3800);
  if(!r||r.sent||r.c!==o.c||Math.abs(r.v-o.v)>.01)return;r.sent=true;
  try{await sb.rpc("save_ghost",{p_challenge:r.c,p_value:o.v,p_seed:r.seed,p_data:r.data});
    if(r.gh&&!r.gh.me&&o.v>r.gh.value)await sb.rpc("beat_ghost",{p_challenge:r.c,p_owner:r.gh.uid})}catch(e){console.warn("fantôme :",e.message||e)}
}
document.addEventListener("click",async e=>{
  const iv=e.target.closest("[data-invite]");if(iv){shareInvite();return}
  const cl=e.target.closest("[data-claim]");if(cl){cl.disabled=true;const {data,error}=await sb.rpc("claim_mission",{p_slot:+cl.dataset.claim});
    if(error||!data||!data.ok){toast("Mission pas encore réussie.");loadDaily(true);return}
    coins+=data.reward;renderCoins();toast(data.extra?`+${data.reward} pièces, et 1 essai bonus pour tes 3 missions !`:`Mission réussie : +${data.reward} pièces`);if(ac())tone(1046,.15,null,"triangle",.1);loadDaily(true);return}
  const gb=e.target.closest("[data-gbuy]");if(gb){gb.disabled=true;const {data,error}=await sb.rpc("buy_item",{p_item:gb.dataset.gbuy});
    if(error||!data||!data.ok){toast(data&&data.reason==="coins"?"Pas assez de pièces.":"Achat impossible pour le moment.");gb.disabled=false;return}
    coins=data.coins;renderCoins();if(ac())tone(1318,.15,null,"triangle",.1);toast("Nouvel objet débloqué et équipé !");await loadDaily(true);renderGarage();return}
  const ge=e.target.closest("[data-gequip]");if(ge){const [slot,id]=ge.dataset.gequip.split("|");ge.disabled=true;const {data,error}=await sb.rpc("equip_item",{p_slot:slot,p_item:id||null});
    if(error||!data||!data.ok){toast("Changement impossible pour le moment.");ge.disabled=false;return}daily.garage[slot]=id||null;renderGarage();renderDaily()}
});

/* ---------- garage ---------- */
function paintGarage(root){root.querySelectorAll("canvas[data-gp]").forEach(cv=>{
  const g=cv.getContext("2d"),k=cv.dataset.gp,W=cv.width,H=cv.height,sk=cv.dataset.sk?JSON.parse(cv.dataset.sk):mySkin();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
  const moto=(x,y,z)=>{g.save();g.translate(x,y);g.scale(z,z);drawBike(g,{HR:12,lean:.4,t:1,spin:.4,vel:200,skin:sk});g.restore()},car=(x,y,z,a)=>{g.save();g.translate(x,y);g.rotate(a||0);g.scale(z,z);drawRacer(g,{steer:.3,skin:sk});g.restore()};
  const trail=(x,y,w)=>{for(let i=0;i<26;i++){const c=trailCol(sk.trainee,i*.05);if(!c)return;g.globalAlpha=1-i/28;g.fillStyle=c;g.beginPath();g.arc(x-i*w/26,y+Math.sin(i*1.7)*7,5-i*.13,0,7);g.fill()}g.globalAlpha=1};
  if(k==="both"){trail(54,150,54);moto(72,160,2.3);trail(300,110,60);car(355,110,2.5)}else if(k==="moto")moto(62,122,1.95);else if(k==="voiture")car(110,75,2.7);else if(k==="casque"){g.save();g.beginPath();g.rect(0,0,W,H);g.clip();moto(-12,312,5);g.restore()}else if(k==="trainee"){trail(190,75,160)}})}
function renderGarage(){
  const box=$("garageBox");if(!box)return;
  if(!daily){box.innerHTML=`<p class="eyebrow">Boutique</p><h1>Ton garage</h1><div class="empty">${live?"Chargement du garage…":"Le garage est disponible quand le site est en ligne."}</div>`;if(live)loadDaily().then(()=>{if(daily&&currentTab==="garage")renderGarage()});return}
  const g=daily.garage,own=new Set(g.owned);
  const item=(slot,id,name,price)=>{const on=(g[slot]||"")===id,has=!id||own.has(id),sk=Object.assign({},g,{[slot]:id||null});delete sk.shop;delete sk.owned;
    return `<article class="gitem ${on?"on":""}"><canvas width="220" height="150" data-gp="${slot}" data-sk="${esc(JSON.stringify(sk))}" aria-hidden="true"></canvas><b>${esc(name)}</b>
      ${on?`<span class="msg good">Équipé</span>`:has?`<button type="button" class="btn sm" data-gequip="${slot}|${id}">Équiper</button>`:coins>=price?`<button type="button" class="btn sm gold" data-gbuy="${id}"><span>Acheter</span> · <span class="num">${price}</span> <span class="coin-ic" aria-hidden="true"></span></button>`
        :`<span class="msg"><b class="num">${price}</b> <span class="coin-ic" aria-hidden="true"></span> · <span>Il te manque ${price-coins} pièces</span></span>`}</article>`};
  box.innerHTML=`<p class="eyebrow">Boutique</p><h1>Ton garage</h1><p class="lede">Achète des objets avec tes pièces. Ils se voient dans Moto cascade et Drift néon, et sur ton fantôme quand tes amis courent contre toi.</p>
    <div class="gtop"><canvas class="gprev" width="440" height="200" data-gp="both" aria-hidden="true"></canvas><div><p class="coinline big"><span class="coin-ic" aria-hidden="true"></span><span>Mes pièces :</span> <b class="num">${coins}</b></p>
      <div class="row"><button class="btn" type="button" data-play="n-moto">Essayer la moto</button><button class="btn" type="button" data-play="n-drift">Essayer la voiture</button></div></div></div>
    ${SHOP_SLOTS.map(([slot,title,base])=>`<h2 class="section-gap">${title}</h2><div class="ggrid">${item(slot,"",base,0)}${g.shop.filter(x=>x.slot===slot).map(x=>item(slot,x.id,(SHOP[x.id]||[x.id])[0],x.price)).join("")}</div>`).join("")}`;
  paintGarage(box);
}
/* traînée colorée derrière la moto ou la voiture */
function trailCol(id,t){return id==="t-etoiles"?(Math.floor(t*40)%3?"#ffc94a":"#fff6cf"):id==="t-rose"?(Math.floor(t*30)%2?"#ff4fd8":"#ffb3ec"):id==="t-arc"?`hsl(${Math.round(t*420)%360} 100% 65%)`:null}
function addTrail(parts,id,x,y,vx,vy,t){const c=trailCol(id,t);if(c)parts.add(x+(Math.random()-.5)*5,y+(Math.random()-.5)*7,vx*.12+(Math.random()-.5)*20,vy*.12+(Math.random()-.5)*20,.95,c,4)}

/* ---------- fantômes : même terrain, même départ, trace de la meilleure partie ---------- */
function seeded(a){a=a>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const newSeed=()=>1+Math.floor(Math.random()*4294967290);
const ghostFor=c=>ghostSel&&ghostSel.c===c.id?ghostSel:null;
function ghostRec(){let acc=.1,n=0,last=[0,0,0,0];const out=[];return {tick(dt,x,y,a,s){acc+=dt;while(acc>=.1){acc-=.1;if(n>=1800)return;n++;const v=[Math.round(x),Math.round(y),Math.round(a*100),Math.round(s)];for(let i=0;i<4;i++)out.push(v[i]-last[i]);last=v}},get data(){return out.join(",")}}}
function ghostTrack(txt){const n=String(txt).split(",").map(Number),p=[],l=[0,0,0,0];for(let i=0;i+3<n.length;i+=4){for(let k=0;k<4;k++)l[k]+=n[i+k]||0;p.push(l.slice())}
  return t=>{if(!p.length)return null;const f=t/.1,i=Math.min(p.length-1,Math.floor(f)),j=Math.min(p.length-1,i+1),k=Math.min(1,f-i),a=p[i],b=p[j];let da=(b[2]-a[2])/100;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
    return {x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,a:a[2]/100+da*k,s:a[3],end:i>=p.length-1}}}
let ghostCv=null;
// dessine le fantôme à part, puis le pose en transparence
function drawGhost(g,x,y,a,name,fn){const S=200,cv=ghostCv||(ghostCv=document.createElement("canvas"));if(cv.width!==S*2)cv.width=cv.height=S*2;const q=cv.getContext("2d");q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,S*2,S*2);q.setTransform(2,0,0,2,S,S);q.rotate(a);fn(q);
  g.save();g.globalAlpha=.5;g.drawImage(cv,x-S/2,y-S/2,S,S);g.globalAlpha=.9;if(name)hudText(g,"👻 "+name,x,y-62,"700 12px Chakra Petch, sans-serif","#d9f4ff","center");g.restore()}
function ghostName(gh){return gh.me?TT("Toi"):gh.pseudo}
function ghostExtra(c,v){const gh=ghostFor(c);if(!gh)return "";return `<span class="ghres ${v>gh.value?"good":""}">👻 <span>${v>gh.value?"Fantôme battu !":"Le fantôme gagne cette fois."}</span> <b class="notr">${esc(gh.pseudo)}</b> · ${esc(c.fmt(gh.value))}</span>`}
function ghostPicker(c){
  if(c.id!=="n-moto"&&c.id!=="n-drift"||!live||!daily)return;const row=stage.querySelector(".gintro .row");if(!row)return;
  const box=document.createElement("div");box.className="ghbox";row.after(box);
  const closed=()=>{const s=ghostFor(c);box.innerHTML=s?`<p class="ghsel"><span>👻</span> <span>Tu cours contre</span> <b class="notr">${esc(s.pseudo)}</b> · <b class="num">${esc(c.fmt(s.value))}</b> <button type="button" class="btn sm ghost" data-g="off">Retirer</button></p>`:`<button type="button" class="btn" data-g="open"><span aria-hidden="true">👻</span> <span>Courir contre un fantôme</span></button>`};
  const pick=async p=>{const {data,error}=await sb.rpc("get_ghost",{p_challenge:c.id,p_pseudo:p});if(!box.isConnected)return;
    if(error||!data){const m=box.querySelector(".msg.st");if(m){m.textContent="Pas de fantôme pour ce joueur sur ce jeu.";m.className="msg st bad"}return}
    ghostSel={c:c.id,uid:data.uid,pseudo:data.pseudo,value:+data.value,seed:+data.seed,skin:data.skin||{},pose:ghostTrack(data.data),me:data.uid===myId};closed()};
  const open=async()=>{box.innerHTML=`<p class="msg st">Recherche des fantômes…</p>`;const {data}=await sb.rpc("list_ghosts",{p_challenge:c.id});if(!box.isConnected)return;const l=data||[];
    box.innerHTML=`<p class="msg st">${l.length?"Choisis un fantôme : tu joues en même temps que sa meilleure partie.":"Aucun fantôme pour l'instant : bats ton record pour créer le tien."}</p>
      <div class="ghlist">${l.map(x=>`<button type="button" class="chip" data-gp2="${esc(x.pseudo)}">${x.me?"⭐ ":x.friend?"👥 ":""}<b class="notr">${esc(x.pseudo)}</b> <span class="num">${esc(c.fmt(+x.value))}</span></button>`).join("")}</div>
      <form class="row"><input class="field" maxlength="24" placeholder="Pseudo de ton ami" aria-label="Pseudo de ton ami" autocomplete="off"><button class="btn sm" type="submit">Chercher</button><button class="btn sm ghost" type="button" data-g="close">Fermer</button></form>`;
    box.querySelector("form").onsubmit=e=>{e.preventDefault();const v=e.target.querySelector("input").value.trim();if(v)pick(v)}};
  box.onclick=e=>{e.stopPropagation();const p=e.target.closest("[data-gp2]");if(p){pick(p.dataset.gp2);return}const b=e.target.closest("[data-g]");if(!b)return;if(b.dataset.g==="open")open();else{if(b.dataset.g==="off")ghostSel=null;closed()}};
  closed();
}

/* ================= lot 3 : Lignes néon, Vide-main (cartes), Déminage néon ================= */
/* ---------- Lignes néon : pièces de 4 blocs qui tombent ---------- */
function runLines(c){
  clearGame(); stage.classList.add("top");
  const COLS=10,ROWS=20,CS=24,BW=COLS*CS,SIDE=110,W=BW+SIDE,H=ROWS*CS,best=bestOf(c);
  const SH={I:[[0,1],[1,1],[2,1],[3,1]],O:[[0,0],[1,0],[0,1],[1,1]],T:[[1,0],[0,1],[1,1],[2,1]],S:[[1,0],[2,0],[0,1],[1,1]],Z:[[0,0],[1,0],[1,1],[2,1]],J:[[0,0],[0,1],[1,1],[2,1]],L:[[2,0],[0,1],[1,1],[2,1]]};
  const SZ={I:4,O:2,T:3,S:3,Z:3,J:3,L:3};
  const COL={I:"#5fd0ff",O:"#ffc94a",T:"#b04cff",S:"#5ee6a8",Z:"#ff6b8a",J:"#4f7dff",L:"#ff9f43"};
  stage.innerHTML=`<div class="lhud"><div><small>Points</small><b class="num" id="lp">0</b></div><div><small>Lignes</small><b class="num" id="ll">0</b></div><div><small>Niveau</small><b class="num" id="lv">1</b></div></div>
    ${gameCanvas(W,H,"max-height:54vh")}
    <div class="tpad"><button type="button" data-a="l" aria-label="Gauche">◀</button><button type="button" data-a="rot" aria-label="Tourner">⟳</button><button type="button" data-a="r" aria-label="Droite">▶</button><button type="button" data-a="d" aria-label="Descendre plus vite">▼</button><button type="button" data-a="drop" aria-label="Lâcher d'un coup">⤓</button></div>
    <p class="msg">◀ ▶ : déplacer · ⟳ ou flèche du haut : tourner · ▼ : descendre plus vite · ⤓ ou Espace : lâcher d'un coup. Sur l'écran : glisse pour déplacer, touche pour tourner.</p>`;
  const cv=$("cv"),g=gctx(cv),parts=makeParts(),pops=[];
  const grid=Array.from({length:ROWS},()=>Array(COLS).fill(0));
  let bag=[],next=null,cur=null,score=0,lines=0,level=1,fall=0,lockT=0,lockMoves=0,over=false,started=false,flash=[];
  const take=()=>{if(!bag.length){bag="IOTSZJL".split("");for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}}return bag.pop()};
  const fits=(cells,x,y)=>cells.every(([cx,cy])=>{const X=x+cx,Y=y+cy;return X>=0&&X<COLS&&Y<ROWS&&(Y<0||!grid[Y][X])});
  const hud=()=>{$("lp").textContent=score;$("ll").textContent=lines;$("lv").textContent=level};
  const end=()=>{if(over)return;over=true;stage.classList.add("flash");if(ac())tone(160,.4,null,"sawtooth",.1);later(()=>finish(c,score,lines+" lignes"),900)};
  const spawn=()=>{const k=next||take();next=take();cur={k,cells:SH[k].map(p=>p.slice()),x:k==="O"?4:3,y:k==="I"?-1:0};lockT=0;lockMoves=0;fall=0;if(!fits(cur.cells,cur.x,cur.y))end()};
  const move=(dx,dy)=>{if(!cur||over||!started)return false;if(fits(cur.cells,cur.x+dx,cur.y+dy)){cur.x+=dx;cur.y+=dy;if(dx&&lockMoves<15){lockT=0;lockMoves++}return true}return false};
  const rotate=()=>{if(!cur||over||!started||cur.k==="O")return;const n=SZ[cur.k],rc=cur.cells.map(([x,y])=>[n-1-y,x]);
    for(const [kx,ky] of [[0,0],[-1,0],[1,0],[0,-1],[-2,0],[2,0],[-1,-1],[1,-1]])if(fits(rc,cur.x+kx,cur.y+ky)){cur.cells=rc;cur.x+=kx;cur.y+=ky;if(lockMoves<15){lockT=0;lockMoves++}if(ac())tone(660,.03,null,"triangle",.05);return}};
  const ghostY=()=>{let y=cur.y;while(fits(cur.cells,cur.x,y+1))y++;return y};
  const lock=()=>{let top=false;for(const [cx,cy] of cur.cells){const X=cur.x+cx,Y=cur.y+cy;if(Y<0){top=true;continue}grid[Y][X]=COL[cur.k]}
    if(top){end();return}
    const full=[];for(let y=0;y<ROWS;y++)if(grid[y].every(v=>v))full.push(y);
    if(full.length){for(const y of full){for(let x=0;x<COLS;x++)parts.burst(x*CS+CS/2,y*CS+CS/2,3,170,grid[y][x],.55,3);flash.push({y,t:.3})}
      for(const y of full){grid.splice(y,1);grid.unshift(Array(COLS).fill(0))}
      score+=[0,100,300,500,800][full.length]*level;lines+=full.length;
      if(full.length>1)popText(pops,["","","Double !","Triple !","4 LIGNES !"][full.length],BW/2,H/2,full.length===4?"#ffc94a":"#5fd0ff");
      const nl=1+Math.floor(lines/10);if(nl>level){level=nl;popText(pops,"Niveau supérieur !",BW/2,H/2+30,"#5ee6a8")}
      if(ac())tone(520+full.length*120,.12,null,"square",.08)}
    else if(ac())tone(220,.04,null,"triangle",.06);
    hud();spawn()};
  const soft=()=>{if(move(0,1)){score+=1;fall=0;hud()}};
  const hard=()=>{if(!cur||over||!started)return;const y=ghostY();score+=2*(y-cur.y);cur.y=y;lock()};
  const cell=(x,y,col,a)=>{g.globalAlpha=a==null?1:a;g.drawImage(sprite("cell"+col,CS,CS,q=>{q.fillStyle="#07031a";rr(q,.6,.6,CS-1.2,CS-1.2,5);q.fill();q.fillStyle=col;rr(q,1.4,1.4,CS-2.8,CS-2.8,4.4);q.fill();const m=q.createLinearGradient(0,1,0,CS);m.addColorStop(0,"rgba(255,255,255,.65)");m.addColorStop(.45,"rgba(255,255,255,.06)");m.addColorStop(1,"rgba(0,0,0,.45)");q.fillStyle=m;q.fill();
      q.fillStyle=col;rr(q,5.5,5.5,CS-11,CS-11,3);q.fill();q.fillStyle="rgba(255,255,255,.18)";q.fill();q.fillStyle="rgba(255,255,255,.85)";rr(q,4,3.2,CS*.36,2,1);q.fill()}),x,y,CS,CS);g.globalAlpha=1};
  gameLoop(dt=>{
    if(started&&!over&&cur){fall+=dt;const iv=Math.max(.06,.8*Math.pow(.83,level-1));
      if(fall>=iv){fall=0;move(0,1)}
      if(!fits(cur.cells,cur.x,cur.y+1)){lockT+=dt;if(lockT>.5)lock()}else lockT=0}
    arcBg(g,W,H,262);g.fillStyle="rgba(8,3,24,.62)";g.fillRect(0,0,BW,H);
    g.strokeStyle="rgba(176,76,255,.10)";g.lineWidth=1;g.beginPath();for(let x=1;x<COLS;x++){g.moveTo(x*CS+.5,0);g.lineTo(x*CS+.5,H)}for(let y=1;y<ROWS;y++){g.moveTo(0,y*CS+.5);g.lineTo(BW,y*CS+.5)}g.stroke();
    for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(grid[y][x])cell(x*CS,y*CS,grid[y][x]);
    for(let i=flash.length-1;i>=0;i--){const f=flash[i];f.t-=dt;if(f.t<=0){flash.splice(i,1);continue}g.fillStyle=`rgba(255,255,255,${f.t*2})`;g.fillRect(0,f.y*CS,BW,CS)}
    if(cur&&!over){const gy=ghostY();g.strokeStyle=COL[cur.k];g.globalAlpha=.45;g.lineWidth=2;for(const [cx,cy] of cur.cells)if(gy+cy>=0)g.strokeRect((cur.x+cx)*CS+2,(gy+cy)*CS+2,CS-4,CS-4);g.globalAlpha=1;
      for(const [cx,cy] of cur.cells)if(cur.y+cy>=0)glow(g,(cur.x+cx)*CS+CS/2,(cur.y+cy)*CS+CS/2,CS*1.25,COL[cur.k],.38);for(const [cx,cy] of cur.cells)if(cur.y+cy>=0)cell((cur.x+cx)*CS,(cur.y+cy)*CS,COL[cur.k]);g.shadowBlur=0}
    g.strokeStyle="#b04cff";g.lineWidth=2;g.strokeRect(1,1,BW-2,H-2);
    g.fillStyle="rgba(12,5,32,.7)";g.fillRect(BW+6,0,SIDE-6,H);
    g.fillStyle="rgba(255,255,255,.7)";g.font="700 12px Chakra Petch, sans-serif";g.textAlign="center";g.fillText(TT("Suivante"),BW+SIDE/2+3,22);
    if(next){const s=SH[next],n=SZ[next],k=.8,cs=CS*k,ox=BW+3+SIDE/2-n*cs/2,oy=40+(next==="I"?-cs/2:0);g.save();g.translate(ox,oy);g.scale(k,k);for(const [x,y] of s)cell(x*CS,y*CS,COL[next]);g.restore()}
    if(best!=null){g.fillStyle="rgba(255,255,255,.55)";g.font="700 12px Chakra Petch, sans-serif";g.fillText(TT("Record :"),BW+SIDE/2+3,H-34);g.fillStyle="#ffc94a";g.fillText(String(best),BW+SIDE/2+3,H-16)}
    parts.draw(g,dt);drawPops(g,pops,dt);
  });
  // clavier
  const kd=e=>{const k=e.code;
    if(k==="ArrowLeft"||k==="KeyA"||k==="KeyQ"){e.preventDefault();move(-1,0)}
    else if(k==="ArrowRight"||k==="KeyD"){e.preventDefault();move(1,0)}
    else if(k==="ArrowDown"||k==="KeyS"){e.preventDefault();soft()}
    else if(k==="ArrowUp"||k==="KeyW"||k==="KeyZ"||k==="KeyX"){e.preventDefault();if(!e.repeat)rotate()}
    else if(k==="Space"){e.preventDefault();if(!e.repeat)hard()}};
  document.addEventListener("keydown",kd);cleanup.push(()=>document.removeEventListener("keydown",kd));
  // boutons tactiles (maintenir ◀ ▶ ▼ pour répéter)
  const ACT={l:()=>move(-1,0),r:()=>move(1,0),d:soft,rot:rotate,drop:hard};
  stage.querySelectorAll(".tpad [data-a]").forEach(b=>{let t1,t2;const stop=()=>{clearTimeout(t1);clearInterval(t2);b.classList.remove("on")};cleanup.push(stop);
    b.addEventListener("pointerdown",e=>{e.preventDefault();const a=b.dataset.a;b.classList.add("on");ACT[a]();if(a==="l"||a==="r"||a==="d"){t1=setTimeout(()=>{t2=setInterval(ACT[a],a==="d"?40:60)},170)}});
    ["pointerup","pointercancel","pointerleave"].forEach(ev=>b.addEventListener(ev,stop))});
  // gestes sur la grille : glisser = déplacer, toucher = tourner, glisser vite vers le bas = lâcher
  let sx=0,sy=0,lx=0,ly=0,st0=0,dragged=false;
  cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=cvPoint(cv,e);sx=lx=p.x;sy=ly=p.y;st0=performance.now();dragged=false};
  cv.onpointermove=e=>{if(!e.buttons&&e.pointerType==="mouse")return;if(!st0)return;const p=cvPoint(cv,e);
    while(p.x-lx>CS*.9){move(1,0);lx+=CS*.9;dragged=true}while(lx-p.x>CS*.9){move(-1,0);lx-=CS*.9;dragged=true}
    while(p.y-ly>CS*1.1&&performance.now()-st0>220){soft();ly+=CS*1.1;dragged=true}};
  cv.onpointerup=e=>{if(!st0)return;const p=cvPoint(cv,e),dt=performance.now()-st0;st0=0;
    if(!dragged&&Math.hypot(p.x-sx,p.y-sy)<12)rotate();else if(p.y-sy>90&&dt<260)hard()};
  next=take();
  countdown(()=>{started=true;spawn()});
}

/* ---------- Déminage néon : 9×9, 10 mines ---------- */
function runMines(c){
  clearGame(); stage.classList.add("top");
  const N=9,M=10;let mines=null,open=new Set(),flags=new Set(),start=0,iv=null,over=false,flagMode=false,boom=-1;
  stage.innerHTML=`<div class="mega num" id="tm" style="font-size:34px">${fr(0,2)} s</div>
    <div class="mhud"><span class="num"><span aria-hidden="true">⚑</span> <b id="mf">${M}</b></span><button type="button" class="btn" id="mfm" aria-pressed="false"><span aria-hidden="true">⚑</span> <span>Mode drapeau</span></button></div>
    <div class="minegrid notr" id="mg" style="--n:${N}"></div><div id="mEnd"></div>
    <p class="msg">Touche une case pour la découvrir. Pose un drapeau sur les mines avec un clic droit, un appui long ou le mode drapeau. Touche un chiffre déjà entouré de ses drapeaux pour ouvrir les cases autour.</p>`;
  const nb=i=>{const x=i%N,y=(i/N)|0,o=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<N&&Y<N)o.push(Y*N+X)}return o};
  const cnt=i=>nb(i).filter(j=>mines&&mines.has(j)).length;
  const render=()=>{$("mg").innerHTML=Array.from({length:N*N},(_,i)=>{
      if(open.has(i)){const n=cnt(i);return `<button type="button" class="mc op n${n}" data-i="${i}">${n||""}</button>`}
      if(over&&mines&&mines.has(i))return `<button type="button" class="mc mine ${i===boom?"boom":""}" data-i="${i}">✹</button>`;
      return `<button type="button" class="mc ${flags.has(i)?"fl":""}" data-i="${i}">${flags.has(i)?"⚑":""}</button>`}).join("");
    $("mf").textContent=M-flags.size};
  const tick=()=>{$("tm").textContent=fr((performance.now()-start)/1000,2)+" s"};
  const win=()=>{over=true;clearInterval(iv);const t=(performance.now()-start)/1000;$("tm").textContent=fr(t,2)+" s";render();if(ac())tone(880,.25,null,"triangle",.1);later(()=>finish(c,Math.round(t*100)/100),700)};
  const lose=i=>{over=true;boom=i;clearInterval(iv);render();stage.classList.add("flash");if(ac())tone(110,.5,null,"sawtooth",.12);
    $("mEnd").innerHTML=`<p class="msg bad">Boum ! Tu as touché une mine.</p><button type="button" class="btn solid" id="mAgain">Réessayer</button>`;
    $("mAgain").onclick=()=>{if(practice)introSkip=true;GAMES[c.id](c)}};
  const reveal=i=>{if(over||flags.has(i)||open.has(i))return;
    if(!mines){const ban=new Set([i,...nb(i)]);mines=new Set();while(mines.size<M){const j=Math.floor(Math.random()*N*N);if(!ban.has(j))mines.add(j)}
      start=performance.now();iv=setInterval(tick,30);cleanup.push(()=>clearInterval(iv))}
    if(mines.has(i)){lose(i);return}
    const stack=[i];while(stack.length){const j=stack.pop();if(open.has(j)||flags.has(j))continue;open.add(j);if(cnt(j)===0)nb(j).forEach(k=>{if(!open.has(k)&&!mines.has(k))stack.push(k)})}
    if(ac())tone(600,.03,null,"triangle",.05);
    if(open.size===N*N-M)win();else render()};
  const chord=i=>{if(!open.has(i))return;const n=cnt(i);if(!n)return;const around=nb(i);if(around.filter(j=>flags.has(j)).length!==n)return;
    for(const j of around){if(over)return;if(!flags.has(j)&&!open.has(j))reveal(j)}};
  const toggle=i=>{if(over||open.has(i))return;if(flags.has(i))flags.delete(i);else flags.add(i);if(ac())tone(440,.03,null,"square",.05);render()};
  const mg=$("mg");let lp=null,lpDone=false;
  mg.oncontextmenu=e=>e.preventDefault();
  mg.onpointerdown=e=>{const b=e.target.closest("[data-i]");if(!b||over)return;e.preventDefault();const i=+b.dataset.i;
    if(e.button===2){toggle(i);lpDone=true;return}
    lpDone=false;clearTimeout(lp);lp=setTimeout(()=>{lpDone=true;toggle(i);if(navigator.vibrate)try{navigator.vibrate(25)}catch(_){}},420)};
  mg.onpointerup=e=>{clearTimeout(lp);if(lpDone||over){lpDone=false;return}const b=e.target.closest("[data-i]");if(!b)return;const i=+b.dataset.i;
    if(open.has(i))chord(i);else if(flagMode)toggle(i);else reveal(i)};
  mg.onpointerleave=()=>clearTimeout(lp);
  cleanup.push(()=>clearTimeout(lp));
  $("mfm").onclick=()=>{flagMode=!flagMode;$("mfm").classList.toggle("solid",flagMode);$("mfm").setAttribute("aria-pressed",String(flagMode))};
  render();
}

/* ---------- Vide-main : jeu de cartes (moteur commun bots + partie entre amis) ---------- */
const VM_COLS=["v","c","r","j"],VM_HEX={v:"#b04cff",c:"#22c3f0",r:"#ff4f8b",j:"#f5b400"},VM_NAMES={v:"Violet",c:"Cyan",r:"Rose",j:"Jaune"};
const vmShuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const vmWild=k=>k==="W"||k==="X";
const vmVal=k=>k==="X"?25:k==="W"?20:/\d/.test(k[1])?+k[1]:10;
const vmTop=st=>st.pile[st.pile.length-1];
const vmSym=k=>k==="W"?"★":k==="X"?"★+1":({S:"⦸",R:"⇄",P:"+2"})[k[1]]||k[1];
function vmDeck(){const d=[];for(const c of VM_COLS){for(let k=0;k<2;k++)for(let n=1;n<=9;n++)d.push(c+n);d.push(c+"S",c+"R",c+"P")}d.push("W","W","W","W","X","X");return vmShuffle(d)}
function vmDeal(names,first){const deck=vmDeck(),st={p:names.map(n=>({n:String(n).slice(0,24),h:[]})),deck,pile:[],color:"",dir:1,turn:first||0,drew:false,win:-1,mv:0};
  for(let r=0;r<7;r++)for(const p of st.p)p.h.push(deck.pop());
  let top=null;while(!top){const k=deck.pop();if(!vmWild(k)&&/\d/.test(k[1]))top=k;else deck.unshift(k)}
  st.pile.push(top);st.color=top[0];return st}
function vmCan(st,k){if(vmWild(k))return true;const t=vmTop(st);return k[0]===st.color||(!vmWild(t)&&k.slice(1)===t.slice(1))}
const vmNext=(st,from,steps)=>{const n=st.p.length;return ((from+st.dir*(steps||1))%n+n)%n};
function vmDraw1(st,i){if(!st.deck.length&&st.pile.length>1){const top=st.pile.pop();st.deck=vmShuffle(st.pile);st.pile=[top]}if(st.deck.length)st.p[i].h.push(st.deck.pop())}
function vmPlay(st,i,j,col){const k=st.p[i].h.splice(j,1)[0];st.pile.push(k);st.color=vmWild(k)?(VM_COLS.includes(col)?col:"v"):k[0];st.drew=false;st.mv++;st.last=i+":"+k;
  if(!st.p[i].h.length){st.win=i;return st}
  const t=k.slice(1),n=st.p.length;
  if(k==="X"){for(let o=0;o<n;o++)if(o!==i)vmDraw1(st,o);st.turn=vmNext(st,i)}
  else if(t==="S")st.turn=vmNext(st,i,2);
  else if(t==="R"){st.dir*=-1;st.turn=n===2?i:vmNext(st,i)}
  else if(t==="P"){const v=vmNext(st,i);vmDraw1(st,v);vmDraw1(st,v);st.turn=vmNext(st,i,2)}
  else st.turn=vmNext(st,i);
  return st}
function vmDrawTurn(st,i){vmDraw1(st,i);st.mv++;st.last=i+":D";const h=st.p[i].h,k=h[h.length-1];if(k&&vmCan(st,k))st.drew=true;else{st.drew=false;st.turn=vmNext(st,i)}return st}
function vmPass(st,i){st.drew=false;st.mv++;st.last=i+":-";st.turn=vmNext(st,i);return st}
function vmBot(st,i){const h=st.p[i].h;let opts=h.map((k,j)=>[k,j]).filter(([k])=>vmCan(st,k));
  if(st.drew)opts=opts.filter(o=>o[1]===h.length-1);
  if(!opts.length)return st.drew?vmPass(st,i):vmDrawTurn(st,i);
  const danger=st.p[vmNext(st,i)].h.length<=2;
  const sc=([k])=>{const t=k.slice(1);let s;if(vmWild(k))s=danger?6:(h.length<=2?5:-4);else if(t==="P")s=danger?9:2;else if(t==="S"||t==="R")s=danger?8:1.5;else s=3+(+t)/10;if(!vmWild(k)&&k[0]===st.color)s+=.5;return s+Math.random()*.4};
  opts.sort((a,b)=>sc(b)-sc(a));const [k,j]=opts[0];let col="";
  if(vmWild(k)){const n={};h.forEach((x,y)=>{if(y!==j&&!vmWild(x))n[x[0]]=(n[x[0]]||0)+1});col=Object.keys(n).sort((a,b)=>n[b]-n[a])[0]||VM_COLS[Math.floor(Math.random()*4)]}
  return vmPlay(st,i,j,col)}
function vmCard(k,attrs,cls){const w=vmWild(k);return `<button type="button" class="vmc ${w?"wild":""} ${cls||""}" style="--cc:${w?"#2a1f3d":VM_HEX[k[0]]}" ${attrs||""}><span>${vmSym(k)}</span></button>`}
function vmView(st,me,o){
  const n=st.p.length,my=st.p[me],myTurn=st.turn===me&&st.win<0&&!o.busy,opp=[];for(let s=1;s<n;s++)opp.push((me+s)%n);
  const can=new Set();if(myTurn)my.h.forEach((k,j)=>{if(vmCan(st,k)&&(!st.drew||j===my.h.length-1))can.add(j)});
  return `<div class="vmtable">
    <div class="vmopp">${opp.map(i=>`<div class="vmo ${st.turn===i&&st.win<0?"turn":""}"><b class="notr">${esc(st.p[i].n)}</b><div class="vmbacks">${Array.from({length:Math.min(st.p[i].h.length,9)},()=>`<span class="vmc back"></span>`).join("")}</div><small class="num">${st.p[i].h.length}</small></div>`).join("")}</div>
    <div class="vmmid"><button type="button" class="vmc back deck ${myTurn&&!st.drew?"can":""}" id="vmDraw" aria-label="Piocher une carte"></button>
      <div class="vmpile notr">${vmCard(vmTop(st),"disabled tabindex=\"-1\"","top")}</div>
      <div class="vmcol" style="--cc:${VM_HEX[st.color]}" title="${esc(VM_NAMES[st.color])}"><span class="dot"></span><span class="dir" aria-hidden="true">${st.dir>0?"↻":"↺"}</span></div></div>
    <p class="msg vmmsg">${o.msg||""}</p>
    <div class="vmhand notr ${myTurn?"myturn":""}">${my.h.map((k,j)=>vmCard(k,`data-j="${j}" ${can.has(j)?"":"disabled"}`,can.has(j)?"can":"")).join("")}</div>
    <div class="row">${myTurn&&st.drew?`<button type="button" class="btn" id="vmPass">Garder la carte et passer</button>`:""}${o.extra||""}</div></div>`;
}
function vmPickColor(cb){const box=document.createElement("div");box.className="vmpick";
  box.innerHTML=`<p>Choisis la nouvelle couleur</p><div class="row">${VM_COLS.map(k=>`<button type="button" data-k="${k}" style="--cc:${VM_HEX[k]}" aria-label="${VM_NAMES[k]}"></button>`).join("")}</div>`;
  stage.appendChild(box);box.onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;box.remove();cb(b.dataset.k)}}
function vmBind(st,me,act){
  const h=stage.querySelector(".vmhand");if(h)h.onclick=e=>{const b=e.target.closest("[data-j]");if(!b||b.disabled)return;const j=+b.dataset.j;
    if(vmWild(st.p[me].h[j]))vmPickColor(col=>act("play",j,col));else act("play",j)};
  const d=$("vmDraw");if(d)d.onclick=()=>{if(st.turn===me&&!st.drew&&st.win<0)act("draw")};
  const p=$("vmPass");if(p)p.onclick=()=>act("pass")}
const vmSound=k=>{if(!ac())return;if(k==="D")tone(300,.05,null,"triangle",.06);else if(vmWild(k))tone(990,.12,null,"triangle",.09);else if(/\d/.test(k[1]))tone(560,.04,null,"square",.05);else tone(780,.08,null,"square",.07)};
const vmTurnMsg=(st,me)=>st.turn===me?`<span>À toi de jouer !</span>`:`<b class="notr">${esc(st.p[st.turn].n)}</b> <span>joue…</span>`;

function runCards(c){
  clearGame(); stage.classList.add("top");
  const BOTS=["Bot Néo","Bot Lila","Bot Zed"];let total=0,round=0,st=null;
  stage.innerHTML=`<div id="vmHud"></div><div id="vmRoot"></div>`;
  const hud=()=>{$("vmHud").innerHTML=`<div class="lhud"><div><small>Points</small><b class="num">${total}</b></div><div><small>Manche</small><b class="num">${round}</b></div></div>`};
  const draw=()=>{hud();$("vmRoot").innerHTML=vmView(st,0,{msg:st.win<0?vmTurnMsg(st,0):""});vmBind(st,0,act)};
  const act=(t,j,col)=>{if(st.turn!==0||st.win>=0)return;
    if(t==="play"){const k=st.p[0].h[j];vmPlay(st,0,j,col);vmSound(k)}else if(t==="draw"){vmDrawTurn(st,0);vmSound("D")}else vmPass(st,0);
    draw();step()};
  const step=()=>{if(st.win>=0){later(endRound,500);return}
    if(st.turn!==0)later(()=>{const before=st.pile.length;vmBot(st,st.turn);if(st.pile.length>before)vmSound(vmTop(st));draw();step()},650+Math.random()*450)};
  const endRound=()=>{
    if(st.win===0){const pts=st.p.slice(1).reduce((s,p)=>s+p.h.reduce((a,k)=>a+vmVal(k),0),0);total+=pts;hud();
      if(ac())tone(1046,.3,null,"triangle",.12);confetti(["#ffc94a","#5fd0ff","#b04cff"]);
      $("vmRoot").innerHTML=`<div class="result"><span class="gbadge">Manche gagnée !</span><div class="mega num gold">+${pts}</div><p class="msg">Les cartes restées chez les bots te rapportent des points.</p><button type="button" class="btn solid" id="vmNext">Manche suivante</button></div>`;
      $("vmNext").onclick=newRound;$("vmNext").focus()}
    else{$("vmRoot").innerHTML=`<div class="result"><span class="gbadge">Fin de la partie</span><p class="msg"><b class="notr">${esc(st.p[st.win].n)}</b> <span>a vidé sa main en premier.</span></p></div>`;
      if(ac())tone(180,.4,null,"sawtooth",.1);later(()=>finish(c,total,(round-1)+" manche(s) gagnée(s)"),1600)}};
  const newRound=()=>{round++;st=vmDeal([pseudoIn.value.trim()||"Toi",...BOTS],(round-1)%4);draw();step()};
  newRound();
}

/* ---------- Vide-main entre amis : invitation par pseudo, partie synchronisée par Supabase ---------- */
let duel=null,duelChan=null;const duelSeen=new Set();
const likeEsc=s=>s.replace(/[\\%_*]/g,m=>"\\"+m);
function addDuelButton(c){const row=stage.querySelector(".gintro .row");if(!row)return;
  const b=document.createElement("button");b.type="button";b.className="btn gold";b.id="duelBtn";b.innerHTML=`<span aria-hidden="true">👥</span> <span>Inviter un ami</span>`;
  row.appendChild(b);b.onclick=e=>{e.stopPropagation();duelForm(c)};
  // parties entre amis en cours : on peut les reprendre
  if(live)sb.from("duels").select("*").eq("status","playing").gt("updated_at",new Date(Date.now()-6*3600e3).toISOString()).order("updated_at",{ascending:false}).limit(3)
    .then(({data})=>{if(!data||!row.isConnected)return;data.forEach(r=>{const o=r.host===myId?r.guest_pseudo:r.host_pseudo,b2=document.createElement("button");
      b2.type="button";b2.className="btn";b2.innerHTML=`<span>Reprendre la partie contre</span> <b class="notr">${esc(o||"")}</b>`;b2.onclick=e=>{e.stopPropagation();duelOpen(r)};row.appendChild(b2)})},()=>{})}
function duelForm(c){
  clearGame();
  stage.innerHTML=`<div class="result"><span class="eyebrow">Partie entre amis</span><h2>Inviter un ami</h2>
    <p class="hint">Tape le pseudo exact de ton ami sur WorldUltimateRecords. Il reçoit l'invitation s'il a le site ouvert.</p>
    ${pseudoField()}<input id="duelWho" class="field" maxlength="24" placeholder="Pseudo de ton ami" autocomplete="off" style="max-width:280px">
    <div class="row"><button type="button" class="btn solid" id="duelSend">Envoyer l'invitation</button><button type="button" class="btn" id="duelBack">Retour</button></div>
    <p class="msg" id="duelMsg">Partie à 2 joueurs, pour le plaisir : elle ne compte pas pour le record.</p></div>`;
  $("duelBack").onclick=()=>GAMES[c.id](c);
  const inp=$("duelWho");inp.focus();
  const bad=t=>{const m=$("duelMsg");m.textContent=t;m.className="msg bad";$("duelSend").disabled=false};
  const send=async()=>{const m=$("duelMsg");if(!takePseudo(m))return;const who=inp.value.trim();if(!who){inp.focus();return}
    if(!live)return bad("Le jeu en ligne n'est pas disponible pour le moment.");
    $("duelSend").disabled=true;m.className="msg";m.textContent="Recherche du joueur…";
    try{
      if(!(await DB.ensureProfile()))return bad("Choisis d'abord un pseudo.");
      const {data:ps,error:e1}=await sb.from("profiles").select("user_id,pseudo").ilike("pseudo",likeEsc(who)).limit(5);if(e1)throw e1;
      const f=(ps||[]).find(p=>String(p.pseudo).toLowerCase()===who.toLowerCase());
      if(!f)return bad("Aucun joueur avec ce pseudo. Vérifie l'orthographe.");
      if(f.user_id===myId)return bad("Tu ne peux pas t'inviter toi-même.");
      const st=vmDeal([pseudoIn.value.trim(),f.pseudo],Math.random()<.5?0:1);
      const {data:row,error}=await sb.from("duels").insert({game:"n-cards",guest:f.user_id,state:st}).select().single();if(error)throw error;
      track("duel_invite",{c:c.id});duelWait(row)}
    catch(e){bad(T("Invitation impossible : {0}").replace("{0}",e.message||e))}};
  $("duelSend").onclick=send;inp.onkeydown=e=>{if(e.key==="Enter")send()};
}
function duelWait(row){
  clearGame();duel={id:row.id,v:row.version,row,me:0,waiting:true};const d=duel;
  stage.innerHTML=`<div class="result"><span class="eyebrow">Invitation envoyée</span><h2 class="notr">${esc(row.guest_pseudo||"")}</h2>
    <p class="hint">En attente de sa réponse… Garde cette page ouverte.</p><div class="vmwait" aria-hidden="true"><span></span><span></span><span></span></div>
    <button type="button" class="btn" id="duelCancel">Annuler l'invitation</button><p class="msg" id="duelMsg"></p></div>`;
  $("duelCancel").onclick=async()=>{await sb.from("duels").update({status:"cancelled",version:d.v+1}).eq("id",d.id).eq("status","invited");closeArena()};
  const poll=setInterval(()=>duelPoll(),4000);cleanup.push(()=>{clearInterval(poll);if(duel===d)duel=null});
}
function duelOpen(row){
  const c=CHM["n-cards"];if(!c||!row||!row.state||!row.state.p)return;
  document.querySelectorAll(".duelinv").forEach(x=>{if(x.id==="inv-"+row.id)x.remove()});
  arena.hidden=false;document.body.style.overflow="hidden";$("arenaTitle").textContent="Vide-main entre amis";
  arena.style.setProperty("--gh",pHue(c.id));const ai=$("arenaIco");if(ai)ai.innerHTML=icon(c);
  clearGame();stage.classList.add("top");
  duel={id:row.id,v:row.version,row,me:row.host===myId?0:1,busy:false};const d=duel;
  stage.innerHTML=`<div id="vmHud"></div><div id="vmRoot"></div>`;
  const poll=setInterval(()=>duelPoll(),3000);cleanup.push(()=>{clearInterval(poll);if(duel===d)duel=null});
  duelRender();
}
function duelRender(){
  const d=duel;if(!d||d.waiting||!$("vmRoot"))return;const row=d.row,st=row.state,me=d.me,other=1-me;
  $("vmHud").innerHTML=`<div class="lhud"><div><small>Toi</small><b class="notr">${esc(st.p[me].n)}</b><small class="num">${st.p[me].h.length}</small></div><div><small>Adversaire</small><b class="notr">${esc(st.p[other].n)}</b><small class="num">${st.p[other].h.length}</small></div></div>`;
  if(row.status==="cancelled"||row.status==="declined"){$("vmRoot").innerHTML=`<div class="result"><p class="msg">Cette partie est terminée.</p><button type="button" class="btn" id="duelQuit">Quitter</button></div>`;$("duelQuit").onclick=closeArena;return}
  if(row.status==="done"||st.win>=0){const won=st.win===me;
    $("vmRoot").innerHTML=`<div class="result"><span class="gbadge">${won?"Tu as gagné !":"Tu as perdu…"}</span>
      ${st.quit!=null?`<p class="msg">${st.quit===me?"Tu as abandonné la partie.":"Ton adversaire a abandonné la partie."}</p>`:""}
      <div class="row"><button type="button" class="btn solid" id="duelRe">Revanche</button><button type="button" class="btn" id="duelQuit">Quitter</button></div></div>`;
    $("duelRe").onclick=()=>duelPush(vmDeal([st.p[0].n,st.p[1].n],st.win===0?1:0),"playing");
    $("duelQuit").onclick=closeArena;
    if(won&&d.cf!==row.version){d.cf=row.version;confetti(["#ffc94a","#ff4fd8","#5fd0ff"])}return}
  $("vmRoot").innerHTML=vmView(st,me,{msg:vmTurnMsg(st,me),busy:d.busy,extra:`<button type="button" class="btn ghost" id="duelGiveUp">Abandonner</button>`});
  vmBind(st,me,(t,j,col)=>{if(d.busy||st.turn!==me||st.win>=0)return;const ns=JSON.parse(JSON.stringify(st));
    if(t==="play"){vmSound(ns.p[me].h[j]);vmPlay(ns,me,j,col)}else if(t==="draw"){vmSound("D");vmDrawTurn(ns,me)}else vmPass(ns,me);
    duelPush(ns,ns.win>=0?"done":"playing")});
  const gu=$("duelGiveUp");if(gu)gu.onclick=()=>{if(!gu.dataset.ok){gu.dataset.ok="1";gu.textContent="Confirmer l'abandon";return}
    const ns=JSON.parse(JSON.stringify(st));ns.win=other;ns.quit=me;duelPush(ns,"done")};
}
async function duelPush(ns,status){
  const d=duel;if(!d||d.busy)return;const v0=d.v;d.busy=true;
  d.row=Object.assign({},d.row,{state:ns,status,version:v0+1});d.v=v0+1;duelRender();
  const {data,error}=await sb.from("duels").update({state:ns,status,version:v0+1}).eq("id",d.id).eq("version",v0).select().maybeSingle();
  if(duel!==d)return;d.busy=false;
  if(error||!data){toast(error?T("Coup non envoyé : {0}").replace("{0}",error.message):"La partie a changé : mise à jour…");d.v=-1;await duelPoll();return}
  duelApply(data);
}
async function duelPoll(){const d=duel;if(!d||!live)return;
  const {data}=await sb.from("duels").select("*").eq("id",d.id).maybeSingle();if(!data||duel!==d)return;
  if(data.version!==d.v||d.waiting)duelApply(data)}
function duelApply(row){
  const d=duel;if(!d||row.id!==d.id)return;
  if(d.waiting){if(row.status==="playing")duelOpen(row);
    else if(row.status==="declined"||row.status==="cancelled"){const m=$("duelMsg");if(m){m.textContent="Ton ami a refusé l'invitation.";m.className="msg bad"}const b=$("duelCancel");if(b)b.remove()}return}
  if(row.version<d.v||d.busy)return;
  const wasMine=d.row&&d.row.state&&d.row.state.turn===d.me;
  d.v=row.version;d.row=row;
  if(row.state&&row.state.turn===d.me&&!wasMine&&row.status==="playing"&&ac())tone(880,.1,null,"triangle",.08);
  duelRender();
}
function duelBanner(row,kind){
  const id="inv-"+row.id;if($(id))return;const who=kind==="acc"?row.guest_pseudo:row.host_pseudo;
  const box=document.createElement("div");box.className="duelinv";box.id=id;box.setAttribute("role","alert");
  box.innerHTML=`<span class="ic" aria-hidden="true">🃏</span><div class="tx"><b class="notr">${esc(who||"")}</b> <span>${kind==="acc"?"a accepté ta partie de Vide-main !":"t'invite à une partie de Vide-main."}</span></div>
    <div class="row"><button type="button" class="btn solid" data-a="ok">${kind==="acc"?"Jouer":"Accepter"}</button><button type="button" class="btn ghost" data-a="no">${kind==="acc"?"Plus tard":"Refuser"}</button></div>`;
  document.body.appendChild(box);
  if(ac())tone(880,.12,null,"triangle",.1);
  if(document.hidden&&"Notification" in window&&Notification.permission==="granted"){try{new Notification("WorldUltimateRecords",{body:(who||"")+" · Vide-main",tag:id})}catch(_){}}
  box.onclick=async e=>{const a=e.target.closest("[data-a]");if(!a)return;box.remove();
    if(kind==="acc"){if(a.dataset.a==="ok"){const {data}=await sb.from("duels").select("*").eq("id",row.id).maybeSingle();if(data&&data.status==="playing")duelOpen(data);else toast("Cette partie n'est plus disponible.")}return}
    if(a.dataset.a==="no"){await sb.from("duels").update({status:"declined",version:row.version+1}).eq("id",row.id).eq("status","invited");return}
    const {data,error}=await sb.from("duels").update({status:"playing",version:row.version+1}).eq("id",row.id).eq("status","invited").select().maybeSingle();
    if(error||!data){toast("Cette invitation n'est plus valable.");return}
    duelOpen(data)};
}
function onDuelRow(row){
  if(!row||!row.id||!myId)return;
  if(duel&&duel.id===row.id){duelApply(row);return}
  if(row.status!=="invited"){const b=$("inv-"+row.id);if(b&&b.dataset.k!=="acc")b.remove()}
  if(row.guest===myId&&row.status==="invited"&&!duelSeen.has(row.id)){duelSeen.add(row.id);duelBanner(row,"inv")}
  if(row.host===myId&&row.status==="playing"&&row.version<=1&&!duelSeen.has("acc-"+row.id)){duelSeen.add("acc-"+row.id);duelBanner(row,"acc");const b=$("inv-"+row.id);if(b)b.dataset.k="acc"}
  if(row.host===myId&&row.status==="declined"&&!duelSeen.has("dec-"+row.id)){duelSeen.add("dec-"+row.id);toast(T("{0} a refusé ta partie de Vide-main.").replace("{0}",row.guest_pseudo||""))}
}
async function duelInit(){
  if(!live||!sb||duelChan)return;
  duelChan=sb.channel("duels").on("postgres_changes",{event:"*",schema:"public",table:"duels"},p=>onDuelRow(p.new)).subscribe();
  const since=new Date(Date.now()-20*60000).toISOString();
  const {data,error}=await sb.from("duels").select("*").eq("guest",myId).eq("status","invited").gt("created_at",since);
  if(!error)(data||[]).forEach(onDuelRow);
}

window.addEventListener("wurlang",()=>{feedSig="";const mp=$("modPanel");if(mp)mp.dataset.sig="";renderAll();if(currentTab==="ligue")renderLeague()});
renderLegal(); rebuildChallenges(); renderAll(); DB.init();
})();
