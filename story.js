// GLUTE LAB: Start page story and program cards
//   1. Program cards: one per Day page, read from that page (always)
//   2. Scroll story: progress s (0–1) through the tall #story track drives
//      the hero, the anatomy zoom, the muscle rings and the muscle list
//   3. Program card entrances, driven by their own scroll position
//   4. Hero entrance (Web Animations API) and Lenis smooth scrolling
//
// Motion only runs when the visitor hasn't asked for reduced motion: it adds
// class "story-on" to <html>. Without it (or without JavaScript) the Start
// page is a plain stacked layout with everything visible.
// Runs after script.js, which has already filled the exercise cards.
"use strict";

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2); // ease-in-out
const range = (s, from, to) => clamp((s - from) / (to - from)); // 0 before, 1 after

// 1. Program cards
// -----------------------------------------------------------------------------

const programGrid = document.getElementById('prog-grid');

for (const page of document.querySelectorAll('.page[id^="day-"]')) {
  const n = +page.id.slice(4);
  const grid = page.querySelector('.grid');
  if (!grid) continue; // Start and Exercises pages

  const summary = page.querySelector('.head p').textContent.split('. ')[0].replace(/\.$/, '') + '.';
  const chips = [...page.querySelectorAll('.chips li')].map(li => li.textContent);
  const thumb = grid.querySelector('.pic');

  const card = document.createElement('a');
  card.className = 'prog-card';
  card.href = '#day-' + n;
  card.innerHTML = `
    <div class="pc-fig"><img loading="lazy" alt="" width="200" height="140"></div>
    <div class="pc-body">
      <p class="pc-day">Day 0${n}</p>
      <h3></h3>
      <p class="pc-sum"></p>
      <ul class="pc-meta"><li>${grid.children.length} exercises</li><li></li></ul>
      <span class="pc-go">View workout <span aria-hidden="true">→</span></span>
    </div>`;
  card.querySelector('img').src = thumb.src;
  card.querySelector('h3').textContent = page.querySelector('.head h1').textContent;
  card.querySelector('.pc-sum').textContent = summary;
  card.querySelector('.pc-meta li:last-child').textContent = chips[1] || '';
  programGrid.append(card);
}

// 2. Scroll story
// -----------------------------------------------------------------------------

const story = document.getElementById('story');
const hero = document.getElementById('st-hero');
const anatomy = document.getElementById('st-anat');
const image = document.getElementById('st-img');
const progressBar = document.getElementById('st-bar');
const rings = [...story.querySelectorAll('.ring')];
const anatomyPicture = image.querySelector('img');

// Two versions of the same picture: clean for the story (the rings and the
// muscle list do the explaining), labelled for the static layout
const PICTURES = {
  clean: {
    src: 'images/glute-anatomy-clean.jpg',
    alt: anatomyPicture.alt,
  },
  labelled: {
    src: 'images/glute-anatomy.jpg',
    alt: 'Muscle view of the hips from behind, with the pelvis and sacrum, labelling 1 gluteus maximus, the largest glute muscle forming the bulk of the buttock; 2 gluteus medius on the upper outer buttock; 3 gluteus minimus, the deep layer under the medius',
  },
};

function usePicture(motion) {
  const picture = motion ? PICTURES.clean : PICTURES.labelled;
  if (anatomyPicture.getAttribute('src') !== picture.src) {
    anatomyPicture.src = picture.src;
    anatomyPicture.alt = picture.alt;
  }
}
const muscles = [...story.querySelectorAll('.mus')];
const programCards = [...programGrid.children];

// Image poses: zoom, focus point (% of the image), brightness, saturation.
// Focus points are the centres of the rings in index.html.
const POSE = {
  hero:  { z: 1.06, x: 80,   y: 55,   b: .92, c: 1 },
  whole: { z: 1,    x: 50,   y: 50,   b: 1,  c: 1 },
  max:   { z: 1.45, x: 44.6, y: 56.9, b: 1,  c: 1 },
  med:   { z: 1.6,  x: 40.2, y: 25.1, b: 1,  c: 1 },
  min:   { z: 1.75, x: 69.6, y: 38.4, b: 1,  c: 1 },
  legs:  { z: 1.35, x: 50,   y: 100,  b: .9, c: 1 },
};

// [progress, pose]: the image eases from each pose to the next
const TIMELINE = [
  [0, POSE.hero], [.12, POSE.hero], [.32, POSE.whole],
  [.40, POSE.max], [.51, POSE.max],
  [.56, POSE.med], [.66, POSE.med],
  [.71, POSE.min], [.80, POSE.min],
  [.86, POSE.legs], [1, POSE.legs],
];

// Which muscle-list item is open: [from progress, item number]
const ACTIVE = [[.37, 1], [.535, 2], [.685, 3], [.83, 4]];

function poseAt(s) {
  let i = 0;
  while (i < TIMELINE.length - 2 && s > TIMELINE[i + 1][0]) i++;
  const [s0, a] = TIMELINE[i];
  const [s1, b] = TIMELINE[i + 1];
  const t = ease(range(s, s0, s1));
  const pose = {};
  for (const key in a) pose[key] = lerp(a[key], b[key], t);
  return pose;
}

let lastStory = -1;
let lastActive = -1;

function renderStory() {
  const top = story.getBoundingClientRect().top;
  const travel = story.offsetHeight - innerHeight;
  const s = travel > 0 ? clamp(-top / travel) : 0;
  if (Math.abs(s - lastStory) < 1e-4) return;
  lastStory = s;

  // Image
  const p = poseAt(s);
  image.style.transformOrigin = `${p.x}% ${p.y}%`;
  image.style.transform = `scale(${p.z.toFixed(4)})`;
  image.style.filter = `brightness(${p.b.toFixed(3)}) saturate(${p.c.toFixed(3)})`;

  // Hero text out, anatomy text in
  const heroOut = ease(range(s, .1, .24));
  hero.style.opacity = 1 - heroOut;
  hero.style.transform = `translateY(${(-48 * heroOut).toFixed(1)}px)`;
  hero.style.visibility = heroOut >= 1 ? 'hidden' : 'visible';

  const anatIn = ease(range(s, .24, .36));
  anatomy.style.opacity = anatIn;
  anatomy.style.transform = `translateY(${(40 * (1 - anatIn)).toFixed(1)}px)`;
  anatomy.style.visibility = anatIn <= 0 ? 'hidden' : 'visible';

  // Open muscle and its ring
  let active = 0;
  for (const [from, n] of ACTIVE) if (s >= from) active = n;
  if (active !== lastActive) {
    lastActive = active;
    muscles.forEach(m => m.classList.toggle('on', +m.dataset.m === active));
    rings.forEach(r => r.classList.toggle('on', +r.dataset.m === active));
    story.dataset.active = active;
  }

  // Red light warms up through the anatomy part
  story.style.setProperty('--heat', (.35 + .65 * range(s, .2, .45)).toFixed(3));
  progressBar.style.transform = `scaleX(${s.toFixed(4)})`;
}

// 3. Program cards slide in as each one enters the screen (and back out)
// -----------------------------------------------------------------------------

function renderCards() {
  const vh = innerHeight;
  programCards.forEach((card, i) => {
    const top = card.getBoundingClientRect().top;
    const t = ease(range(vh - top, vh * .02 + i * 30, vh * .3 + i * 30));
    card.style.opacity = t.toFixed(3);
    card.style.transform = `translateY(${(48 * (1 - t)).toFixed(1)}px)`;
  });
}

// Frame loop: render once per animation frame after a scroll or resize
let queued = false;

function render() {
  queued = false;
  if (!root.classList.contains('story-on') || document.body.dataset.page !== '0') return;
  renderStory();
  renderCards();
}

function queueRender() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(render);
  }
}

addEventListener('scroll', queueRender, { passive: true });
addEventListener('resize', () => { lastStory = -1; queueRender(); });

// 4. Motion on and off: Lenis, hero entrance, static fallback
// -----------------------------------------------------------------------------

let lenis = null;
let lenisFrame = 0;

function startLenis() {
  if (lenis || !window.Lenis || reduceMotion.matches) return;
  lenis = new window.Lenis({ lerp: .1, smoothWheel: true });
  window.siteScroll = lenis;
  const loop = time => {
    lenis.raf(time);
    lenisFrame = requestAnimationFrame(loop);
  };
  lenisFrame = requestAnimationFrame(loop);
}

function stopLenis() {
  if (!lenis) return;
  cancelAnimationFrame(lenisFrame);
  lenis.destroy();
  lenis = null;
  window.siteScroll = null;
}

// Lenis only on the Start page, where the story is
function onPage(page) {
  if (page === 0 && !reduceMotion.matches) startLenis();
  else stopLenis();
  lastStory = -1;
  queueRender();
}

function clearStoryStyles() {
  for (const el of [hero, anatomy, image, ...programCards]) el.removeAttribute('style');
  muscles.forEach(m => m.classList.remove('on'));
  rings.forEach(r => r.classList.remove('on'));
  lastStory = lastActive = -1;
}

function applyMotionSetting() {
  const motion = !reduceMotion.matches;
  root.classList.toggle('story-on', motion);
  usePicture(motion);
  clearStoryStyles();
  onPage(+document.body.dataset.page);
  render();
}

// Hero entrance: each part fades up in turn. fill "backwards" only holds the
// start state before each delay, so the scroll styles take over afterwards.
function heroEntrance() {
  if (reduceMotion.matches || document.body.dataset.page !== '0' || scrollY > 0) return;
  const parts = [image, ...hero.children];
  image.animate(
    [{ opacity: 0, transform: 'scale(1.2)' }, { opacity: 1, transform: image.style.transform || 'scale(1.06)' }],
    { duration: 1600, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
  );
  parts.slice(1).forEach((el, i) => {
    el.animate(
      [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
      { duration: 900, delay: 250 + i * 120, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
    );
  });
}

addEventListener('pagechange', event => onPage(event.detail));
reduceMotion.addEventListener('change', applyMotionSetting);

root.classList.toggle('story-on', !reduceMotion.matches);
usePicture(!reduceMotion.matches);
render();
heroEntrance();

// Lenis loads with "defer": start it once it's there, then redo any jump to
// #program or a card, since the story track changed the page height
document.addEventListener('DOMContentLoaded', () => {
  onPage(+document.body.dataset.page);
  if (location.hash && !location.hash.startsWith('#day-')) showPage(); // from script.js
});
