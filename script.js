// Workout 4-Day Split: exercise data, illustrations and day tabs
"use strict";
const MN={chest:'Chest',glute:'Gluteus maximus',gmed:'Side glutes (medius & minimus)',abd:'Outer hip',quads:'Quadriceps',ham:'Hamstrings',add:'Inner thigh (adductors)',calf:'Calves',core:'Abs & core',lats:'Lats',ubk:'Upper back & traps',delt:'Shoulders (front & side delts)',rdelt:'Rear delts',bi:'Biceps',tri:'Triceps',back:'Lower back'};
const RG={chest:[[25,26,5,4],[35,26,5,4]],delt:[[15,23,3.2,4.5],[45,23,3.2,4.5]],bi:[[15,35,2.2,6],[45,35,2.2,6]],rdelt:[[75,23,3.2,4.5],[105,23,3.2,4.5]],tri:[[75,35,2.2,6],[105,35,2.2,6]],lats:[[83.5,35,4,9],[96.5,35,4,9]],ubk:[[90,23,7,4]],quads:[[23.5,70,5,14],[36.5,70,5,14]],add:[[28.3,63,1.8,8],[31.7,63,1.8,8]],abd:[[18.6,57,2,5],[41.4,57,2,5]],core:[[30,40,6,9]],calf:[[83.5,100,3.6,9],[96.5,100,3.6,9]],glute:[[85,59,5.5,5.5],[95,59,5.5,5.5]],gmed:[[80.5,51,3.5,3],[99.5,51,3.5,3]],ham:[[83.5,77,4.6,11],[96.5,77,4.6,11]],back:[[90,42,3.5,8]]};
const sil=cx=>`<circle cx="${cx}" cy="10" r="6"/><rect x="${cx-12}" y="18" width="24" height="36" rx="6"/><rect x="${cx-17}" y="20" width="4" height="30" rx="2"/><rect x="${cx+13}" y="20" width="4" height="30" rx="2"/><rect x="${cx-12}" y="52" width="11" height="62" rx="5"/><rect x="${cx+1}" y="52" width="11" height="62" rx="5"/>`;
const reg=(k,o)=>RG[k].map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="var(--rasp)" fill-opacity="${o}"/>`).join('');
const mmap=(p,s)=>`<svg viewBox="0 0 120 130" role="img" aria-label="Muscle map: ${p.map(k=>MN[k]).join(', ')}"><g fill="var(--line)" stroke="var(--mut)" stroke-width=".6">${sil(30)}${sil(90)}</g>${s.map(k=>reg(k,.35)).join('')}${p.map(k=>reg(k,1)).join('')}<text x="30" y="126" font-size="8" text-anchor="middle" fill="var(--mut)">Front</text><text x="90" y="126" font-size="8" text-anchor="middle" fill="var(--mut)">Back</text></svg>`;

const ST={h:[101,14],n:[100,26],hp:[100,62],k:[102,94],a:[100,124],t:[112,124]};
const SEAT={h:[85,52],n:[84,64],hp:[86,94],k:[118,94],a:[122,124],t:[130,124]};
const SEATSH=[['l',76,98,116,98,8],['l',96,98,96,122,4],['r',60,122,80,5]];
const THA={h:[54,80],n:[68,86],hp:[98,114],k:[120,90],a:[134,124],t:[146,124],e:[84,98],w:[98,106]},THB={h:[54,79],n:[68,86],hp:[104,82],k:[134,86],a:[134,124],t:[146,124],e:[86,78],w:[104,74]};
const FA={h:[100,14],n:[100,26],hp:[100,62],k:[94,94],a:[92,124],k2:[106,94],a2:[108,124]};

const X={
thrust:{name:'Barbell hip thrust',q:'barbell hip thrust form',p:['glute'],s:['ham','quads','gmed'],
how:['Sit with your upper back against a bench, padded bar over the hip crease, feet flat and shoulder-width','Tuck your chin, brace your ribs down and drive through your heels','Lift until your body is flat from shoulders to knees, squeeze 1 second, lower with control'],tip:'Shins vertical at the top: if not, move your feet.',bad:'Arching your lower back to get the hips higher.',
A:THA,B:THB,sh:[['r',22,88,46,34]],plate:11},
bss:{name:'Bulgarian split squat',q:'bulgarian split squat glute focus',p:['glute','quads'],s:['add','ham','gmed'],
how:['Rear foot laces-down on a bench, front foot a long step forward, dumbbells at your sides','Lean your torso slightly forward','Lower until the back knee nearly touches the floor, then push up through the front heel'],tip:'Longer stance + forward lean = more glutes.',bad:'Front knee caving inward.',
A:{h:[99,14],n:[98,26],hp:[98,62],k:[114,90],a:[118,124],t:[130,124],k2:[84,88],a2:[56,100],t2:[46,96],e:[98,44],w:[98,62]},B:{h:[95,42],n:[94,54],hp:[92,90],k:[122,92],a:[118,124],t:[130,124],k2:[78,118],a2:[56,100],t2:[46,96],e:[94,72],w:[94,90]},sh:[['r',22,100,40,22]],plate:5},
press45:{name:'45° leg press (feet high)',q:'leg press feet high glutes',p:['glute','quads'],s:['add','ham'],
how:['Sit with back and hips flat on the pad, feet high and shoulder-width on the platform','Release the safety handles and lower the sled until your knees reach about 90°','Press through your heels without locking your knees'],tip:'Feet high and wide shifts the work toward glutes and inner thighs.',bad:'Going so deep your tailbone lifts off the pad.',
A:{h:[36,78],n:[46,84],hp:[74,108],k:[90,80],a:[118,84],t:[124,76],e:[60,104],w:[72,114]},B:{h:[36,78],n:[46,84],hp:[74,108],k:[98,86],a:[124,64],t:[130,56],e:[60,104],w:[72,114]},sh:[['l',34,74,70,112,8],['r',30,118,150,6],['l',100,118,170,58,3],['fl','a',2,-12,14,4,5]]},
legext:{name:'Leg extension',q:'leg extension machine form',p:['quads'],s:[],
how:['Adjust the back pad so your knees line up with the machine\'s pivot point','Set the ankle pad just above your feet and hold the side handles','Straighten your legs, squeeze the thighs 1 second, lower in 2–3 seconds'],tip:'Toes pointed up; no swinging.',bad:'Kicking the weight up with momentum.',
A:{h:[85,52],n:[84,64],hp:[86,94],k:[118,94],a:[122,124],t:[130,124],e:[86,78],w:[96,92]},B:{h:[85,52],n:[84,64],hp:[86,94],k:[118,94],a:[150,90],t:[152,82],e:[86,78],w:[96,92]},sh:[['l',76,56,76,96,8],['l',78,98,116,98,8],['l',96,98,96,122,4],['r',60,122,80,5],['fc','a',0,5,5]]},
abd:{name:'Hip abduction machine',q:'hip abduction machine lean forward glutes',p:['gmed','abd'],s:['glute'],
how:['Sit with the pads on the outside of your knees','Lean your chest forward and hold the handles','Push your knees out as wide as you can, pause, return slowly'],tip:'Leaning forward puts more work on the glutes.',bad:'Letting the weight slam back between reps.',
A:{h:[100,34],n:[100,46],hp:[100,76],k:[92,88],a:[92,114],k2:[108,88],a2:[108,114],e:[86,60],w:[84,76],e2:[114,60],w2:[116,76]},B:{h:[100,34],n:[100,46],hp:[100,76],k:[76,86],a:[82,114],k2:[124,86],a2:[118,114],e:[86,60],w:[84,76],e2:[114,60],w2:[116,76]},sh:[['r',80,78,40,8],['l',100,86,100,124,4],['r',70,122,60,5],['fc','k',-6,0,4],['fc','k2',6,0,4]]},
rdl:{name:'Romanian deadlift',q:'romanian deadlift form women',p:['glute','ham'],s:['back','add'],
how:['Stand tall holding a barbell or dumbbells at your thighs, knees soft','Push your hips straight back, sliding the weight down your thighs with a flat back','Stop when your hamstrings stretch (around mid-shin), then squeeze glutes to stand'],tip:'Think "hips back", not "bend down".',bad:'Rounding your back or squatting the weight down.',
A:{h:[101,12],n:[100,24],hp:[100,58],k:[102,91],a:[100,124],t:[112,124],e:[101,42],w:[103,60]},B:{h:[124,40],n:[112,44],hp:[80,62],k:[101,91],a:[100,124],t:[112,124],e:[113,62],w:[114,80]},sh:[],plate:10},
booty:{name:'Hip thrust machine (booty builder)',q:'hip thrust machine booty builder form',p:['glute'],s:['ham','quads','gmed'],
how:['Upper back on the pad, belt or pad across your hips, feet flat','Tuck your chin and ribs, then drive through your heels','Lift until hips are level with knees, squeeze 1 second, lower'],tip:'Pause 1–2 seconds at the top for an extra burn.',bad:'Arching the lower back instead of squeezing the glutes.',
A:THA,B:THB,sh:[['r',22,88,46,34],['l',60,124,170,124,4],['fl','hp',-10,-9,10,-9,6]]},
curl:{name:'Lying leg curl',q:'lying leg curl form',p:['ham'],s:['calf','glute'],
how:['Lie face down with knees just off the end of the bench, pad on the back of your ankles','Hold the handles and press your hips into the bench','Curl your heels toward your glutes, pause, lower slowly'],tip:'Pull your toes toward your shins for a stronger curl.',bad:'Lifting your hips off the bench.',
A:{h:[150,86],n:[138,94],hp:[100,94],k:[66,94],a:[34,96],t:[28,90],e:[146,104],w:[158,102]},B:{h:[150,86],n:[138,94],hp:[100,94],k:[66,94],a:[60,62],t:[68,56],e:[146,104],w:[158,102]},sh:[['l',40,100,160,100,6],['l',60,100,60,124,4],['l',140,100,140,124,4],['fc','a',0,6,5]]},
kick:{name:'Cable glute kickback',q:'cable glute kickback form',p:['glute'],s:['ham','gmed'],
how:['Strap a cuff to one ankle, hold the machine and hinge forward slightly (or kneel on all fours with a band)','Kick the leg back and up, keeping the knee slightly bent','Stop before your lower back arches, squeeze, return slowly'],tip:'Keep hips square to the floor; don\'t twist.',bad:'Swinging the leg with momentum.',
A:{h:[148,84],n:[136,90],hp:[92,90],k:[92,124],a:[64,124],t:[58,122],k2:[96,120],a2:[70,112],t2:[64,112],e:[136,108],w:[136,124]},B:{h:[148,84],n:[136,90],hp:[92,90],k:[92,124],a:[64,124],t:[58,122],k2:[62,84],a2:[60,52],t2:[52,50],e:[136,108],w:[136,124]},sh:[]},
bridge:{name:'Single-leg glute bridge',q:'single leg glute bridge form',p:['glute'],s:['ham','core'],
how:['Lie on your back, one foot flat close to your glutes, other leg raised','Push through the heel of the planted foot to lift your hips','Hold 2 seconds at the top, lower slowly; finish all reps, then switch'],tip:'Keep hips level; don\'t let one side drop.',bad:'Pushing through your toes, which shifts work to the thigh.',
A:{h:[30,116],n:[44,118],hp:[80,120],k:[104,96],a:[116,124],t:[126,124],e:[60,122],w:[76,122]},B:{h:[30,116],n:[44,118],hp:[82,100],k:[108,92],a:[116,124],t:[126,124],e:[60,122],w:[76,122]},sh:[]},
pulldown:{name:'Lat pulldown',q:'lat pulldown form',p:['lats'],s:['bi','ubk','rdelt'],
how:['Lock your thighs under the pad and grip the bar a little wider than your shoulders','Lean back slightly with your chest up','Pull the bar to your upper chest by driving your elbows down, then let it rise slowly'],tip:'Think "elbows to back pockets" to feel your back, not your arms.',bad:'Swinging your torso back to move the weight.',
A:{...SEAT,e:[92,46],w:[96,28]},B:{...SEAT,e:[82,78],w:[98,66]},sh:[...SEATSH,['r',110,84,18,6],['fk','w',97,2],['fl','w',-16,0,16,0,4]]},
row:{name:'Seated cable row',q:'seated cable row form',p:['lats','ubk'],s:['bi','rdelt'],
how:['Feet on the footplate, knees soft, sit tall with arms straight on the handle','Pull the handle to your belly button, elbows close to your sides','Squeeze shoulder blades 1 second, then reach forward slowly'],tip:'Chest stays proud; only arms and shoulder blades move.',bad:'Rocking your whole torso back and forth.',
A:{h:[81,56],n:[80,68],hp:[80,104],k:[106,84],a:[132,98],t:[136,90],e:[98,74],w:[116,78]},B:{h:[79,56],n:[78,68],hp:[80,104],k:[106,84],a:[132,98],t:[136,90],e:[64,82],w:[82,88]},sh:[['l',50,108,100,108,6],['l',140,80,140,104,5],['r',40,122,148,5],['l',182,30,182,124,6],['fk','w',180,92],['fc','w',2,0,3]]},
dbrow:{name:'One-arm dumbbell row',q:'one arm dumbbell row form',p:['lats','ubk'],s:['rdelt','bi'],
how:['Put one knee and the same-side hand on a bench, back flat','Hold a dumbbell in the other hand, arm hanging straight','Row the dumbbell toward your hip, pause, lower slowly; switch sides'],tip:'Pull toward your hip, not your armpit, for more lat.',bad:'Twisting your torso to lift heavier.',
A:{h:[118,64],n:[106,70],hp:[70,74],k:[76,100],a:[72,124],t:[84,124],k2:[70,88],a2:[46,88],e:[102,88],w:[102,106],e2:[110,80],w2:[112,88]},B:{h:[118,64],n:[106,70],hp:[70,74],k:[76,100],a:[72,124],t:[84,124],k2:[70,88],a2:[46,88],e:[88,60],w:[92,78],e2:[110,80],w2:[112,88]},sh:[['r',40,90,82,7],['l',50,96,50,124,4],['l',114,96,114,124,4]],plate:5},
face:{name:'Face pull',q:'face pull form',p:['rdelt','ubk'],s:['delt'],
how:['Set a rope at face height and step back until your arms are straight','Pull the rope toward your forehead, splitting the ends apart','Finish with elbows high and hands beside your ears, return slowly'],tip:'Great for posture: pulls rounded shoulders back.',bad:'Pulling down to your chin instead of toward your face.',
A:{...ST,e:[116,30],w:[132,28]},B:{...ST,e:[86,22],w:[98,10]},sh:[['l',184,8,184,124,6],['fk','w',182,22],['fc','w',0,0,3]]},
lateral:{name:'Dumbbell lateral raise',q:'dumbbell lateral raise form',p:['delt'],s:['ubk'],
how:['Stand tall with light dumbbells at your sides, elbows slightly bent','Raise your arms out to the sides until they reach shoulder height','Lower slowly over 2–3 seconds'],tip:'Lead with the elbows. Rounder shoulders make the waist look narrower.',bad:'Shrugging or swinging weights that are too heavy.',
A:{...FA,e:[90,42],w:[88,58],e2:[110,42],w2:[112,58]},B:{...FA,e:[84,30],w:[68,30],e2:[116,30],w2:[132,30]},sh:[['fc','w',0,0,4],['fc','w2',0,0,4]]},
ohp:{name:'Dumbbell shoulder press',q:'seated dumbbell shoulder press form',p:['delt'],s:['tri','ubk'],
how:['Sit on an upright bench, back against the pad, dumbbells at shoulder height','Brace your core and press straight up overhead','Lower until the dumbbells are level with your ears'],tip:'Palms forward or slightly turned in, whichever feels better.',bad:'Arching your lower back off the pad.',
A:{...SEAT,e:[88,80],w:[92,62]},B:{...SEAT,e:[86,46],w:[86,28]},sh:[['l',76,40,76,96,8],...SEATSH],plate:5},
knee:{name:'Hanging knee raise (captain\'s chair)',q:'captains chair knee raise form',p:['core'],s:[],
how:['Back against the pad, forearms on the arm pads, legs hanging','Curl your knees up toward your chest by tilting your pelvis','Lower slowly until legs are straight again, without swinging'],tip:'Think "curl", not "lift": roll your hips up at the top.',bad:'Swinging the legs and using momentum.',
A:{h:[101,14],n:[100,26],hp:[100,62],k:[104,92],a:[106,118],t:[114,118],e:[100,46],w:[118,46]},B:{h:[101,14],n:[100,26],hp:[100,62],k:[130,52],a:[134,84],t:[142,84],e:[100,46],w:[118,46]},sh:[['l',92,14,92,74,8],['l',96,48,124,48,6],['l',88,6,88,124,5],['r',70,122,40,5]]},
bug:{name:'Dead bug',q:'dead bug exercise form',p:['core'],s:[],
how:['Lie on your back, arms pointing to the ceiling, knees bent at 90° above your hips','Press your lower back into the floor','Slowly extend one arm overhead and the opposite leg out, return, switch sides'],tip:'Exhale as you extend; go only as low as you can keep your back flat.',bad:'Letting your lower back lift off the floor.',
A:{h:[122,108],n:[110,112],hp:[70,112],k:[70,82],a:[94,82],t:[98,76],k2:[70,82],a2:[94,82],t2:[98,76],e:[110,94],w:[110,76],e2:[110,94],w2:[110,76]},B:{h:[122,108],n:[110,112],hp:[70,112],k:[70,82],a:[94,82],t:[98,76],k2:[44,106],a2:[16,108],t2:[12,102],e:[110,94],w:[110,76],e2:[130,110],w2:[150,108]},sh:[]},
side:{name:'Side plank',q:'side plank proper form',p:['core'],s:['gmed'],
how:['Lie on your side, elbow directly under your shoulder, feet stacked','Lift your hips until your body is one straight line','Hold while breathing steadily, then switch sides'],tip:'Too hard? Bend your knees and support on them.',bad:'Letting your hips sag toward the floor.',
A:{h:[136,76],n:[126,86],hp:[90,110],k:[60,116],a:[30,122],t:[24,120],e:[126,122],w:[146,122],e2:[112,98],w2:[98,108]},B:{h:[136,76],n:[126,86],hp:[90,99],k:[60,111],a:[30,122],t:[24,120],e:[126,122],w:[146,122],e2:[112,90],w2:[96,96]},sh:[]},
bench:{name:'Dumbbell bench press',q:'dumbbell bench press form',p:['chest'],s:['delt','tri'],
how:['Lie on a flat bench, feet flat on the floor, dumbbells over your chest with straight arms','Pull your shoulder blades back and down into the bench','Lower the dumbbells to the sides of your chest, elbows about 45° from your body, then press back up'],tip:'Keep a small arch and your shoulder blades pinned; it protects the shoulders.',bad:'Flaring the elbows straight out to the sides.',
A:{h:[50,86],n:[62,92],hp:[118,92],k:[146,84],a:[156,124],t:[168,124],e:[72,104],w:[74,82]},B:{h:[50,86],n:[62,92],hp:[118,92],k:[146,84],a:[156,124],t:[168,124],e:[66,70],w:[68,48]},sh:[['r',40,96,110,8],['l',60,104,60,124,4],['l',136,104,136,124,4]],plate:5},
pushup:{name:'Incline push-up',q:'incline push up form',p:['chest','tri'],s:['delt','core'],
how:['Hands on a bench or bar a little wider than your shoulders, walk your feet back','Brace your core and squeeze your glutes so your body is one straight line','Lower your chest to the edge, then push the bench away to straighten your arms'],tip:'Lower the bench as you get stronger, until you reach the floor.',bad:'Letting your hips sag or pike up.',
A:{h:[142,68],n:[130,74],hp:[84,97],k:[58,110],a:[34,122],t:[26,124],e:[116,86],w:[142,84]},B:{h:[146,50],n:[134,56],hp:[84,89],k:[58,106],a:[34,122],t:[26,124],e:[138,70],w:[142,84]},sh:[['r',130,86,50,8],['l',136,94,136,124,4],['l',174,94,174,124,4]]},
bicurl:{name:'Dumbbell biceps curl',q:'dumbbell bicep curl form',p:['bi'],s:[],
how:['Stand tall with dumbbells at your sides, palms facing forward','Keep your elbows pinned to your sides and curl the weights up','Squeeze at the top, then lower slowly over 2–3 seconds'],tip:'Only the forearms move; upper arms stay still.',bad:'Swinging your body to lift the weight.',
A:{...ST,e:[100,44],w:[102,62]},B:{...ST,e:[100,44],w:[112,30]},sh:[],plate:5},
pushdown:{name:'Cable triceps pushdown',q:'cable tricep pushdown form',p:['tri'],s:[],
how:['Set a rope or bar on a high pulley and stand close, elbows at your sides','Lean forward slightly and brace your core','Push down until your arms are straight, squeeze, then let your hands rise to chest height'],tip:'Spread the rope ends apart at the bottom for a stronger squeeze.',bad:'Letting the elbows drift forward and turning it into a press.',
A:{...ST,e:[104,44],w:[118,34]},B:{...ST,e:[104,44],w:[108,62]},sh:[['l',150,8,150,124,6],['fk','w',148,12],['fc','w',0,0,3]]},
rfly:{name:'Bent-over reverse fly',q:'bent over reverse dumbbell fly form',p:['rdelt','ubk'],s:['delt'],
how:['Hold light dumbbells, hinge forward with a flat back until your chest is nearly parallel to the floor','Let the arms hang with a slight bend in the elbows','Raise the arms out to the sides to shoulder height, squeeze your shoulder blades, lower slowly'],tip:'Go light: rear delts are small and tire fast.',bad:'Jerking the weights up by lifting your torso.',
A:{h:[122,44],n:[110,48],hp:[78,58],k:[90,90],a:[88,124],t:[100,124],e:[110,64],w:[111,80]},B:{h:[122,44],n:[110,48],hp:[78,58],k:[90,90],a:[88,124],t:[100,124],e:[104,40],w:[98,30]},sh:[],plate:4},
backext:{name:'45° back extension',q:'45 degree back extension glute form',p:['back'],s:['glute','ham'],
how:['Set the pad just below your hip bones, heels against the foot plate, arms crossed on your chest','Bend at the hips and lower your torso with a flat back','Lift until your body is a straight line, squeezing glutes and lower back, without leaning past straight'],tip:'Hold a plate on your chest once bodyweight feels easy.',bad:'Arching hard past a straight line at the top.',
A:{h:[114,118],n:[110,108],hp:[92,78],k:[70,92],a:[50,104],t:[44,98],e:[100,96],w:[108,100]},B:{h:[146,44],n:[134,52],hp:[92,78],k:[70,92],a:[50,104],t:[44,98],e:[116,72],w:[124,62]},sh:[['l',40,124,96,84,5],['l',84,88,100,76,8],['l',42,112,56,102,6]]}
};

const DAYS=[
{t:'Glutes & quads',k:'Day 1 · Monday',hero:'thrust',time:'50–60 min',intro:'Build the glutes and the front of the thighs. Start with the heaviest lift while you\'re fresh, finish with the burners.',
r:[['thrust','4 × 8–12'],['bss','3 × 8–12 per leg'],['press45','3 × 10–12'],['legext','2 × 12–15'],['abd','3 × 12–15']]},
{t:'Upper-body strength',k:'Day 2 · Tuesday',hero:'bench',time:'60–70 min',intro:'Push and pull for the whole upper body: chest, back and arms. Heavy compound lifts first while you\'re fresh, arms to finish.',
r:[['bench','4 × 8–10'],['pulldown','4 × 8–12'],['row','4 × 10–12'],['pushup','3 × 8–12'],['bicurl','3 × 10–12'],['pushdown','4 × 12–15']]},
{t:'Glutes & hamstrings',k:'Day 3 · Thursday',hero:'rdl',time:'50–60 min',intro:'The back of the legs and glutes. Hip hinges and thrusts lift and round the glutes.',
r:[['rdl','4 × 8–10'],['booty','3 × 10–12'],['curl','3 × 10–12'],['kick','3 × 12–15 per leg'],['bridge','2 × 12–15 per leg']]},
{t:'Shoulders & back',k:'Day 4 · Friday',hero:'ohp',time:'60–70 min',intro:'Rounded shoulders and a strong back from top to bottom. Presses and raises shape the delts; rows and back extensions build posture.',
r:[['ohp','4 × 8–10'],['dbrow','4 × 10 per arm'],['lateral','4 × 12–15'],['rfly','3 × 12–15'],['face','4 × 12–15'],['backext','3 × 10–12']]}
];

const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const tt=q=>'https://www.tiktok.com/search?q='+encodeURIComponent(q);
const card=(id,sr,d,i)=>{const m=X[id];return `<article class="ex" id="d${d}-${i}"><div class="fig"><svg data-ex="${id}" viewBox="0 0 200 140" role="img" aria-label="Illustration: ${m.name}"></svg></div><div class="exh"><span class="num">${i}</span><h3>${m.name}</h3></div><p class="rx">${sr}</p><div class="tg">${mmap(m.p,m.s)}<div><p><span class="key"></span><b>Main:</b> ${m.p.map(k=>MN[k]).join(', ')}</p>${m.s.length?`<p><span class="key" style="opacity:.35"></span><b>Support:</b> ${m.s.map(k=>MN[k]).join(', ')}</p>`:''}</div></div><ol>${m.how.map(x=>`<li>${x}</li>`).join('')}</ol><p class="cue"><b>Tip:</b> ${m.tip}</p><p class="cue"><b>Avoid:</b> ${m.bad}</p><div class="vids"><a href="${yt(m.q)}" target="_blank" rel="noopener">Watch on YouTube</a><a href="${tt(m.q)}" target="_blank" rel="noopener">Watch on TikTok</a></div></article>`};
document.getElementById('pages').innerHTML=DAYS.map((d,j)=>`<section class="page" id="day-${j+1}" ${j?'hidden':''}><div class="head"><div><p class="k">${d.k}</p><h1>${d.t}</h1><p>${d.intro}</p><ul class="chips"><li>${d.r.length} exercises</li><li>${d.time}</li><li>Rest 60–120 s between sets</li></ul><div class="steps"><div><b>Warm up</b>5 min brisk walk + 2 light sets of exercise 1</div><div><b>Effort</b>Finish each set with 1–3 reps left in the tank</div><div><b>Progress</b>All sets at the top of the range? Add weight next time</div></div></div><div class="hero fig"><svg data-ex="${d.hero}" data-hero="1" viewBox="0 0 200 140" role="img" aria-label="Illustration: ${X[d.hero].name}"></svg></div></div><div class="grid">${d.r.map(([id,sr],i)=>card(id,sr,j+1,i+1)).join('')}</div>${j<3?`<div class="next"><a href="#day-${j+2}">Next: Day ${j+2} · ${DAYS[j+1].t}</a></div>`:''}</section>`).join('');

const L=(a,b,t)=>a+(b-a)*t, P=(e,k,t)=>{const a=e.A[k],b=e.B[k];return a&&b?[L(a[0],b[0],t),L(a[1],b[1],t)]:null};
const seg=(pts,c,w)=>{const p=pts.filter(Boolean);return p.length>1?`<polyline points="${p.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`:''};
function draw(svg,e,t){
  const g=k=>P(e,k,t),ink='var(--ink)',far='var(--mut)',acc='var(--rasp)',fr='var(--line)',fol=[];
  let s=`<line x1="4" y1="126" x2="196" y2="126" stroke="${far}" stroke-width="1.5" stroke-dasharray="2 4"/>`;
  e.sh.forEach(q=>{
    if(q[0]==='r')s+=`<rect x="${q[1]}" y="${q[2]}" width="${q[3]}" height="${q[4]}" rx="3" fill="${fr}"/>`;
    else if(q[0]==='l')s+=`<line x1="${q[1]}" y1="${q[2]}" x2="${q[3]}" y2="${q[4]}" stroke="${fr}" stroke-width="${q[5]||4}" stroke-linecap="round"/>`;
    else if(q[0]==='fk'){const p=g(q[1]);if(p)s+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[2]}" y2="${q[3]}" stroke="${far}" stroke-width="1.5"/>`}
    else{const p=g(q[1]);if(!p)return;fol.push(q[0]==='fl'?`<line x1="${p[0]+q[2]}" y1="${p[1]+q[3]}" x2="${p[0]+q[4]}" y2="${p[1]+q[5]}" stroke="${acc}" stroke-width="${q[6]||5}" stroke-linecap="round"/>`:`<circle cx="${p[0]+q[2]}" cy="${p[1]+q[3]}" r="${q[4]}" fill="${acc}"/>`)}
  });
  s+=seg([g('hp'),g('k2'),g('a2'),g('t2')],far,5)+seg([g('n'),g('e2'),g('w2')],far,4);
  s+=seg([g('n'),g('hp')],ink,6)+seg([g('hp'),g('k'),g('a'),g('t')],ink,5)+seg([g('n'),g('e'),g('w')],ink,4);
  const h=g('h');s+=`<circle cx="${h[0]}" cy="${h[1]}" r="7" fill="${ink}"/>`;
  const w=g('w');if(e.plate&&w)s+=`<circle cx="${w[0]}" cy="${w[1]}" r="${e.plate}" fill="none" stroke="${acc}" stroke-width="4"/><circle cx="${w[0]}" cy="${w[1]}" r="2" fill="${acc}"/>`;
  svg.innerHTML=s+fol.join('');
}
const figs=[...document.querySelectorAll('svg[data-ex]')].map(s=>({s,e:X[s.dataset.ex],on:false}));
const io=new IntersectionObserver(es=>es.forEach(x=>{const f=figs.find(f=>f.s===x.target);if(f)f.on=x.isIntersecting}));
figs.forEach(f=>io.observe(f.s));
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
figs.forEach(f=>draw(f.s,f.e,still?1:0));
if(!still){const loop=ms=>{const t=(1-Math.cos(ms/1500*Math.PI))/2;figs.forEach(f=>{if(f.on)draw(f.s,f.e,t)});requestAnimationFrame(loop)};requestAnimationFrame(loop)}

const tabs=[...document.querySelectorAll('.tabs a')],pages=[...document.querySelectorAll('.page')];
const show=()=>{const m=(location.hash||'').match(/^#d(?:ay-)?(\d)/);const n=m&&+m[1]>=1&&+m[1]<=4?+m[1]:1;
  pages.forEach((p,i)=>p.hidden=i!==n-1);
  tabs.forEach((a,i)=>{if(i===n-1)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  const tgt=location.hash&&document.getElementById(location.hash.slice(1));if(tgt&&!/^#day-/.test(location.hash))tgt.scrollIntoView();else window.scrollTo(0,0)};
addEventListener('hashchange',show);show();
