// Workout 4-Day Split: exercise data, day pages, exercise library and tabs
"use strict";
const MN={chest:'Chest',glute:'Gluteus maximus',gmed:'Side glutes (medius & minimus)',abd:'Outer hip',quads:'Quadriceps',ham:'Hamstrings',add:'Inner thigh (adductors)',calf:'Calves',core:'Abs & core',lats:'Lats',ubk:'Upper back & traps',delt:'Shoulders (front & side delts)',rdelt:'Rear delts',bi:'Biceps',tri:'Triceps',back:'Lower back'};
const RG={chest:[[25,26,5,4],[35,26,5,4]],delt:[[15,23,3.2,4.5],[45,23,3.2,4.5]],bi:[[15,35,2.2,6],[45,35,2.2,6]],rdelt:[[75,23,3.2,4.5],[105,23,3.2,4.5]],tri:[[75,35,2.2,6],[105,35,2.2,6]],lats:[[83.5,35,4,9],[96.5,35,4,9]],ubk:[[90,23,7,4]],quads:[[23.5,70,5,14],[36.5,70,5,14]],add:[[28.3,63,1.8,8],[31.7,63,1.8,8]],abd:[[18.6,57,2,5],[41.4,57,2,5]],core:[[30,40,6,9]],calf:[[83.5,100,3.6,9],[96.5,100,3.6,9]],glute:[[85,59,5.5,5.5],[95,59,5.5,5.5]],gmed:[[80.5,51,3.5,3],[99.5,51,3.5,3]],ham:[[83.5,77,4.6,11],[96.5,77,4.6,11]],back:[[90,42,3.5,8]]};
const sil=cx=>`<circle cx="${cx}" cy="10" r="6"/><rect x="${cx-12}" y="18" width="24" height="36" rx="6"/><rect x="${cx-17}" y="20" width="4" height="30" rx="2"/><rect x="${cx+13}" y="20" width="4" height="30" rx="2"/><rect x="${cx-12}" y="52" width="11" height="62" rx="5"/><rect x="${cx+1}" y="52" width="11" height="62" rx="5"/>`;
const reg=(k,o)=>RG[k].map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="var(--rasp)" fill-opacity="${o}"/>`).join('');
const mmap=(p,s)=>`<svg viewBox="0 0 120 130" role="img" aria-label="Muscle map: ${p.map(k=>MN[k]).join(', ')}"><g fill="var(--line)" stroke="var(--mut)" stroke-width=".6">${sil(30)}${sil(90)}</g>${s.map(k=>reg(k,.35)).join('')}${p.map(k=>reg(k,1)).join('')}<text x="30" y="126" font-size="8" text-anchor="middle" fill="var(--mut)">Front</text><text x="90" y="126" font-size="8" text-anchor="middle" fill="var(--mut)">Back</text></svg>`;


const X={
thrust:{name:'Barbell hip thrust',q:'barbell hip thrust form',p:['glute'],s:['ham','quads','gmed'],
how:['Sit with your upper back against a bench, padded bar over the hip crease, feet flat and shoulder-width','Tuck your chin, brace your ribs down and drive through your heels','Lift until your body is flat from shoulders to knees, squeeze 1 second, lower with control'],tip:'Shins vertical at the top: if not, move your feet.',bad:'Arching your lower back to get the hips higher.',
},
bss:{name:'Bulgarian split squat',q:'bulgarian split squat glute focus',p:['glute','quads'],s:['add','ham','gmed'],
how:['Rear foot laces-down on a bench, front foot a long step forward, dumbbells at your sides','Lean your torso slightly forward','Lower until the back knee nearly touches the floor, then push up through the front heel'],tip:'Longer stance + forward lean = more glutes.',bad:'Front knee caving inward.',
},
press45:{name:'45° leg press (feet high)',q:'leg press feet high glutes',p:['glute','quads'],s:['add','ham'],
how:['Sit with back and hips flat on the pad, feet high and shoulder-width on the platform','Release the safety handles and lower the sled until your knees reach about 90°','Press through your heels without locking your knees'],tip:'Feet high and wide shifts the work toward glutes and inner thighs.',bad:'Going so deep your tailbone lifts off the pad.',
},
legext:{name:'Leg extension',q:'leg extension machine form',p:['quads'],s:[],
how:['Adjust the back pad so your knees line up with the machine\'s pivot point','Set the ankle pad just above your feet and hold the side handles','Straighten your legs, squeeze the thighs 1 second, lower in 2–3 seconds'],tip:'Toes pointed up; no swinging.',bad:'Kicking the weight up with momentum.',
},
abd:{name:'Hip abduction machine',q:'hip abduction machine lean forward glutes',p:['gmed','abd'],s:['glute'],
how:['Sit with the pads on the outside of your knees','Lean your chest forward and hold the handles','Push your knees out as wide as you can, pause, return slowly'],tip:'Leaning forward puts more work on the glutes.',bad:'Letting the weight slam back between reps.',
},
rdl:{name:'Romanian deadlift',q:'romanian deadlift form women',p:['glute','ham'],s:['back','add'],
how:['Stand tall holding a barbell or dumbbells at your thighs, knees soft','Push your hips straight back, sliding the weight down your thighs with a flat back','Stop when your hamstrings stretch (around mid-shin), then squeeze glutes to stand'],tip:'Think "hips back", not "bend down".',bad:'Rounding your back or squatting the weight down.',
},
booty:{name:'Hip thrust machine (booty builder)',q:'hip thrust machine booty builder form',p:['glute'],s:['ham','quads','gmed'],
how:['Upper back on the pad, belt or pad across your hips, feet flat','Tuck your chin and ribs, then drive through your heels','Lift until hips are level with knees, squeeze 1 second, lower'],tip:'Pause 1–2 seconds at the top for an extra burn.',bad:'Arching the lower back instead of squeezing the glutes.',
},
curl:{name:'Lying leg curl',q:'lying leg curl form',p:['ham'],s:['calf','glute'],
how:['Lie face down with knees just off the end of the bench, pad on the back of your ankles','Hold the handles and press your hips into the bench','Curl your heels toward your glutes, pause, lower slowly'],tip:'Pull your toes toward your shins for a stronger curl.',bad:'Lifting your hips off the bench.',
},
kick:{name:'Cable glute kickback',q:'cable glute kickback form',p:['glute'],s:['ham','gmed'],
how:['Strap a cuff to one ankle, hold the machine and hinge forward slightly (or kneel on all fours with a band)','Kick the leg back and up, keeping the knee slightly bent','Stop before your lower back arches, squeeze, return slowly'],tip:'Keep hips square to the floor; don\'t twist.',bad:'Swinging the leg with momentum.',
},
bridge:{name:'Single-leg glute bridge',q:'single leg glute bridge form',p:['glute'],s:['ham','core'],
how:['Lie on your back, one foot flat close to your glutes, other leg raised','Push through the heel of the planted foot to lift your hips','Hold 2 seconds at the top, lower slowly; finish all reps, then switch'],tip:'Keep hips level; don\'t let one side drop.',bad:'Pushing through your toes, which shifts work to the thigh.',
},
pulldown:{name:'Lat pulldown',q:'lat pulldown form',p:['lats'],s:['bi','ubk','rdelt'],
how:['Lock your thighs under the pad and grip the bar a little wider than your shoulders','Lean back slightly with your chest up','Pull the bar to your upper chest by driving your elbows down, then let it rise slowly'],tip:'Think "elbows to back pockets" to feel your back, not your arms.',bad:'Swinging your torso back to move the weight.',
},
row:{name:'Seated cable row',q:'seated cable row form',p:['lats','ubk'],s:['bi','rdelt'],
how:['Feet on the footplate, knees soft, sit tall with arms straight on the handle','Pull the handle to your belly button, elbows close to your sides','Squeeze shoulder blades 1 second, then reach forward slowly'],tip:'Chest stays proud; only arms and shoulder blades move.',bad:'Rocking your whole torso back and forth.',
},
dbrow:{name:'One-arm dumbbell row',q:'one arm dumbbell row form',p:['lats','ubk'],s:['rdelt','bi'],
how:['Put one knee and the same-side hand on a bench, back flat','Hold a dumbbell in the other hand, arm hanging straight','Row the dumbbell toward your hip, pause, lower slowly; switch sides'],tip:'Pull toward your hip, not your armpit, for more lat.',bad:'Twisting your torso to lift heavier.',
},
face:{name:'Face pull',q:'face pull form',p:['rdelt','ubk'],s:['delt'],
how:['Set a rope at face height and step back until your arms are straight','Pull the rope toward your forehead, splitting the ends apart','Finish with elbows high and hands beside your ears, return slowly'],tip:'Great for posture: pulls rounded shoulders back.',bad:'Pulling down to your chin instead of toward your face.',
},
lateral:{name:'Dumbbell lateral raise',q:'dumbbell lateral raise form',p:['delt'],s:['ubk'],
how:['Stand tall with light dumbbells at your sides, elbows slightly bent','Raise your arms out to the sides until they reach shoulder height','Lower slowly over 2–3 seconds'],tip:'Lead with the elbows. Rounder shoulders make the waist look narrower.',bad:'Shrugging or swinging weights that are too heavy.',
},
ohp:{name:'Dumbbell shoulder press',q:'seated dumbbell shoulder press form',p:['delt'],s:['tri','ubk'],
how:['Sit on an upright bench, back against the pad, dumbbells at shoulder height','Brace your core and press straight up overhead','Lower until the dumbbells are level with your ears'],tip:'Palms forward or slightly turned in, whichever feels better.',bad:'Arching your lower back off the pad.',
},
knee:{name:'Hanging knee raise (captain\'s chair)',q:'captains chair knee raise form',p:['core'],s:[],
how:['Back against the pad, forearms on the arm pads, legs hanging','Curl your knees up toward your chest by tilting your pelvis','Lower slowly until legs are straight again, without swinging'],tip:'Think "curl", not "lift": roll your hips up at the top.',bad:'Swinging the legs and using momentum.',
},
bug:{name:'Dead bug',q:'dead bug exercise form',p:['core'],s:[],
how:['Lie on your back, arms pointing to the ceiling, knees bent at 90° above your hips','Press your lower back into the floor','Slowly extend one arm overhead and the opposite leg out, return, switch sides'],tip:'Exhale as you extend; go only as low as you can keep your back flat.',bad:'Letting your lower back lift off the floor.',
},
side:{name:'Side plank',q:'side plank proper form',p:['core'],s:['gmed'],
how:['Lie on your side, elbow directly under your shoulder, feet stacked','Lift your hips until your body is one straight line','Hold while breathing steadily, then switch sides'],tip:'Too hard? Bend your knees and support on them.',bad:'Letting your hips sag toward the floor.',
},
bench:{name:'Dumbbell bench press',q:'dumbbell bench press form',p:['chest'],s:['delt','tri'],
how:['Lie on a flat bench, feet flat on the floor, dumbbells over your chest with straight arms','Pull your shoulder blades back and down into the bench','Lower the dumbbells to the sides of your chest, elbows about 45° from your body, then press back up'],tip:'Keep a small arch and your shoulder blades pinned; it protects the shoulders.',bad:'Flaring the elbows straight out to the sides.',
},
pushup:{name:'Incline push-up',q:'incline push up form',p:['chest','tri'],s:['delt','core'],
how:['Hands on a bench or bar a little wider than your shoulders, walk your feet back','Brace your core and squeeze your glutes so your body is one straight line','Lower your chest to the edge, then push the bench away to straighten your arms'],tip:'Lower the bench as you get stronger, until you reach the floor.',bad:'Letting your hips sag or pike up.',
},
bicurl:{name:'Dumbbell biceps curl',q:'dumbbell bicep curl form',p:['bi'],s:[],
how:['Stand tall with dumbbells at your sides, palms facing forward','Keep your elbows pinned to your sides and curl the weights up','Squeeze at the top, then lower slowly over 2–3 seconds'],tip:'Only the forearms move; upper arms stay still.',bad:'Swinging your body to lift the weight.',
},
pushdown:{name:'Cable triceps pushdown',q:'cable tricep pushdown form',p:['tri'],s:[],
how:['Set a rope or bar on a high pulley and stand close, elbows at your sides','Lean forward slightly and brace your core','Push down until your arms are straight, squeeze, then let your hands rise to chest height'],tip:'Spread the rope ends apart at the bottom for a stronger squeeze.',bad:'Letting the elbows drift forward and turning it into a press.',
},
rfly:{name:'Bent-over reverse fly',q:'bent over reverse dumbbell fly form',p:['rdelt','ubk'],s:['delt'],
how:['Hold light dumbbells, hinge forward with a flat back until your chest is nearly parallel to the floor','Let the arms hang with a slight bend in the elbows','Raise the arms out to the sides to shoulder height, squeeze your shoulder blades, lower slowly'],tip:'Go light: rear delts are small and tire fast.',bad:'Jerking the weights up by lifting your torso.',
},
backext:{name:'45° back extension',q:'45 degree back extension glute form',p:['back'],s:['glute','ham'],
how:['Set the pad just below your hip bones, heels against the foot plate, arms crossed on your chest','Bend at the hips and lower your torso with a flat back','Lift until your body is a straight line, squeezing glutes and lower back, without leaning past straight'],tip:'Hold a plate on your chest once bodyweight feels easy.',bad:'Arching hard past a straight line at the top.',
}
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

// Exercise picture: images/<exercise id>.svg
const pic=id=>`<img class="pic" src="images/${id}.svg" alt="Illustration: ${X[id].name}" width="200" height="140">`;
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const tt=q=>'https://www.tiktok.com/search?q='+encodeURIComponent(q);
const card=(id,sr,d,i)=>{const m=X[id];return `<article class="ex" id="d${d}-${i}"><div class="fig">${pic(id)}</div><div class="exh"><span class="num">${i}</span><h3>${m.name}</h3></div><p class="rx">${sr}</p><div class="tg">${mmap(m.p,m.s)}<div><p><span class="key"></span><b>Main:</b> ${m.p.map(k=>MN[k]).join(', ')}</p>${m.s.length?`<p><span class="key" style="opacity:.35"></span><b>Support:</b> ${m.s.map(k=>MN[k]).join(', ')}</p>`:''}</div></div><ol>${m.how.map(x=>`<li>${x}</li>`).join('')}</ol><p class="cue"><b>Tip:</b> ${m.tip}</p><p class="cue"><b>Avoid:</b> ${m.bad}</p><div class="vids"><a href="${yt(m.q)}" target="_blank" rel="noopener">Watch on YouTube</a><a href="${tt(m.q)}" target="_blank" rel="noopener">Watch on TikTok</a></div></article>`};
document.getElementById('pages').insertAdjacentHTML('beforeend',DAYS.map((d,j)=>`<section class="page" id="day-${j+1}" hidden><div class="head"><div><p class="k">${d.k}</p><h1>${d.t}</h1><p>${d.intro}</p><ul class="chips"><li>${d.r.length} exercises</li><li>${d.time}</li><li>Rest 60–120 s between sets</li></ul><div class="steps"><div><b>Warm up</b>5 min brisk walk + 2 light sets of exercise 1</div><div><b>Effort</b>Finish each set with 1–3 reps left in the tank</div><div><b>Progress</b>All sets at the top of the range? Add weight next time</div></div></div><div class="hero fig">${pic(d.hero)}</div></div><div class="grid">${d.r.map(([id,sr],i)=>card(id,sr,j+1,i+1)).join('')}</div>${j<3?`<div class="next"><a href="#day-${j+2}">Next: Day ${j+2} · ${DAYS[j+1].t}</a></div>`:''}</section>`).join(''));


// Glute muscles (colour + name), shared with the Start page in index.html
const IG=[{id:'max',c:'#c9302c',t:'Gluteus maximus'},{id:'med',c:'#e2762b',t:'Gluteus medius'},{id:'min',c:'#e4a72d',t:'Gluteus minimus'}];

// Exercise library page: several exercises for each glute muscle, linked to the plan where they appear
const LIB={
 max:[['thrust','Barbell','Drive through heels, squeeze hard at the top.'],
  ['rdl','Barbell','Push hips back, soft knees, feel the stretch.'],
  ['bss','Dumbbells','Lean torso slightly forward to load the glute.'],
  [null,'Barbell','Sit deep, knees track over toes.','Back squat'],
  [null,'Dumbbells','Long step, front heel pushes you up.','Walking lunge'],
  [null,'Box + dumbbells','Step onto a knee-high box, don\'t push off the back foot.','Step-up'],
  [null,'Cable','Hinge between the legs, snap hips forward.','Cable pull-through'],
  ['kick','Cable','Kick back and slightly out, no lower-back arch.'],
  ['bridge','Bodyweight','Hips level, pause one second at the top.']],
 med:[['abd','Machine','Push knees out slowly, control the return.'],
  [null,'Band','Stay low in a half squat, small side steps.','Banded lateral walk'],
  [null,'Bodyweight','Lie on your side, lift the top leg straight up and slightly back.','Side-lying leg raise'],
  [null,'Band','Heels together, open the top knee like a book.','Clamshell'],
  [null,'Cable','Ankle strap, sweep the leg out to the side.','Standing cable hip abduction'],
  [null,'Dumbbell','Balance on one leg, keep the pelvis level as you hinge.','Single-leg Romanian deadlift'],
  [null,'Dumbbells','Step back and across behind you, hips square.','Curtsy lunge']],
 min:[['abd','Machine','Lean forward slightly to bias the deeper fibres.'],
  [null,'Bodyweight','On hands and knees, lift the bent knee out to the side.','Fire hydrant'],
  [null,'Bodyweight','Side-lying, toes turned slightly down as you lift.','Side-lying hip abduction (toes in)'],
  [null,'Band','Stay low, keep tension on the band every step.','Banded lateral walk'],
  [null,'Bodyweight','Hold a side plank and raise the top leg.','Side plank with leg lift'],
  [null,'Step or box','Lower the free heel slowly, keep the knee in line.','Lateral step-down']]
};
function libPage(){
  const at={};DAYS.forEach((d,j)=>d.r.forEach(([id],i)=>{at[id]=at[id]||{day:j+1,i:i+1}}));
  const sec=IG.map((g,n)=>`<section class="lib" style="--c:${g.c}"><div class="exh"><span class="num">${n+1}</span><h2>${g.t}</h2></div><ol>${LIB[g.id].map(([id,eq,cue,nm])=>{const name=id?X[id].name:nm,q=id?X[id].q:nm+' form';return `<li><div class="lib-h"><b>${name}</b><span class="eq">${eq}</span></div><p>${cue}</p><div class="lib-l">${id?`<a class="inplan" href="#d${at[id].day}-${at[id].i}">In your plan · Day ${at[id].day}</a>`:''}<a href="${yt(q)}" target="_blank" rel="noopener">Video</a></div></li>`}).join('')}</ol></section>`).join('');
  return `<section class="page intro" id="day-5" hidden><p class="k">Exercise library</p><h1>Exercises by muscle</h1><p class="lead">More options for each glute muscle. Swap one in when equipment is busy or you want variety.</p><div class="lib-grid">${sec}</div></section>`;
}
document.getElementById('pages').insertAdjacentHTML('beforeend',libPage());

const tabs=[...document.querySelectorAll('.tabs a')],pages=[...document.querySelectorAll('.page')];
const show=()=>{const m=(location.hash||'').match(/^#d(?:ay-)?(\d)/);const n=m&&+m[1]<=5?+m[1]:0;
  pages.forEach((p,i)=>p.hidden=i!==n);
  tabs.forEach((a,i)=>{if(i===n)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  const tgt=location.hash&&document.getElementById(location.hash.slice(1));if(tgt&&!/^#day-/.test(location.hash))tgt.scrollIntoView();else window.scrollTo(0,0)};
addEventListener('hashchange',show);show();
