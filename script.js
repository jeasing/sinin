// Workout 4-Day Split: page behaviour
//   1. Fill in the exercise cards on the Day pages
//   2. Link Exercises-page items to their card in the plan
//   3. Show one page at a time (tabs)
//   4. Mobile menu
//
// The markup lives in index.html (card layout: <template id="ex-card">,
// muscle-map drawing: <svg class="svg-defs">). Exercise data lives in exercises.js.
"use strict";
/* global MUSCLES, EXERCISES */ // from exercises.js, loaded first

const SVG_NS = 'http://www.w3.org/2000/svg';
const YOUTUBE_SEARCH = 'https://www.youtube.com/results?search_query=';
const TIKTOK_SEARCH = 'https://www.tiktok.com/search?q=';

// Muscle keys to readable names, e.g. ['glute', 'ham'] -> "Gluteus maximus, Hamstrings"
function muscleNames(keys) {
  return keys.map(key => MUSCLES[key]).join(', ');
}

// 1. Exercise cards
// -----------------------------------------------------------------------------

const cardTemplate = document.getElementById('ex-card');

// Fill one empty <article class="ex" data-ex="ID" data-rx="sets × reps"> with its exercise
function fillCard(card, number) {
  const id = card.dataset.ex;
  const exercise = EXERCISES[id];

  // Copy the card layout in, then find its parts by their data-slot name
  card.append(cardTemplate.content.cloneNode(true));
  const slot = name => card.querySelector(`[data-slot="${name}"]`);

  // Picture, number, name, sets × reps
  const picture = slot('pic');
  picture.src = 'images/' + (exercise.img || id + '.svg');
  picture.alt = 'Illustration: ' + exercise.name;
  slot('num').textContent = number;
  slot('name').textContent = exercise.name;
  slot('rx').textContent = card.dataset.rx;
  slot('eq').textContent = exercise.equipment;

  // Muscle map: faint support muscles first, then the main muscles on top
  const map = slot('map');
  map.setAttribute('aria-label', 'Muscle map: ' + muscleNames(exercise.main));
  exercise.support.forEach(key => map.append(muscleHighlight(key, 'hit soft')));
  exercise.main.forEach(key => map.append(muscleHighlight(key, 'hit')));

  // Muscle names beside the map (drop the "Support" line when there are none)
  slot('main').textContent = muscleNames(exercise.main);
  if (exercise.support.length) {
    slot('support').textContent = muscleNames(exercise.support);
  } else {
    slot('support-row').remove();
  }

  // How-to steps, tip and mistake to avoid
  for (const step of exercise.how) {
    const item = document.createElement('li');
    item.textContent = step;
    slot('how').append(item);
  }
  slot('tip').textContent = exercise.tip;
  slot('avoid').textContent = exercise.avoid;

  // Video search links
  slot('youtube').href = YOUTUBE_SEARCH + encodeURIComponent(exercise.search);
  slot('tiktok').href = TIKTOK_SEARCH + encodeURIComponent(exercise.search);
}

// One muscle highlight: a copy of the #m-KEY shapes from the drawing in index.html
function muscleHighlight(key, className) {
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', '#m-' + key);
  use.setAttribute('class', className);
  return use;
}

// Fill every card, numbering them 1, 2, 3... within each day
document.querySelectorAll('.grid').forEach(grid => {
  [...grid.children].forEach((card, index) => fillCard(card, index + 1));
});

// 2. "In your plan" links on the Exercises page
// -----------------------------------------------------------------------------

// Each library item with data-ex="ID" gets a link to the first card for that exercise
document.querySelectorAll('li[data-ex]').forEach(item => {
  const card = document.querySelector(`.ex[data-ex="${item.dataset.ex}"]`);
  if (!card) return;

  const day = card.closest('.page').id.replace('day-', '');
  const link = document.createElement('a');
  link.className = 'inplan';
  link.href = '#' + card.id;
  link.textContent = `In your plan · Day ${day}`;
  item.querySelector('.lib-l').prepend(link);
});

// 3. Pages: show one page at a time
// -----------------------------------------------------------------------------
// The address decides the page:
//   #day-N    shows page N (0 = Start, 5 = Exercises)
//   #dN-I     shows Day N and scrolls to card I
//   #program  shows the Start page and scrolls to the four-day program
// Links with data-page="N" (header) get aria-current on page N.
// story.js listens for the "pagechange" event and may set window.siteScroll
// (Lenis) so jumps go through the smooth scroller.

const navLinks = [...document.querySelectorAll('a[data-page]')];
const pages = [...document.querySelectorAll('.page')];
const bar = document.getElementById('bar');

// Jump to an element (just below the nav), or to the top. The position is
// worked out here because the browser may already have jumped to the anchor
// itself, which would throw off Lenis's own element lookup.
function jumpTo(target) {
  const y = target ? target.getBoundingClientRect().top + scrollY - bar.offsetHeight - 12 : 0;
  if (window.siteScroll) {
    window.siteScroll.scrollTo(y, { immediate: true, force: true });
  } else {
    window.scrollTo(0, y);
  }
}

function showPage() {
  const match = location.hash.match(/^#d(?:ay-)?(\d+)/);
  const current = match && +match[1] < pages.length ? +match[1] : 0;

  // Show only the current page and mark its links
  pages.forEach((page, i) => {
    page.hidden = i !== current;
  });
  navLinks.forEach(link => {
    if (+link.dataset.page === current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.body.dataset.page = current;
  closeMenu();
  dispatchEvent(new CustomEvent('pagechange', { detail: current }));

  // Scroll to a linked card or section, otherwise to the top
  const target = location.hash && document.getElementById(location.hash.slice(1));
  jumpTo(target && !location.hash.startsWith('#day-') ? target : null);
}

// 4. Mobile menu: the button shows and hides the nav links on small screens
// -----------------------------------------------------------------------------

const menuButton = document.querySelector('.menu-btn');

function closeMenu() {
  bar.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const open = !bar.classList.contains('open');
  bar.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
});

addEventListener('keydown', event => {
  if (event.key === 'Escape' && bar.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

// Clicking a link to the hash already in the address doesn't fire hashchange:
// handle it here so "Explore the program" works twice in a row
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.getAttribute('href') === location.hash) {
    event.preventDefault();
    showPage();
  }
});

// Nav bar: transparent over the top of the Start page, solid once scrolled
function updateBar() {
  bar.classList.toggle('solid', scrollY > 24);
}
addEventListener('scroll', updateBar, { passive: true });
updateBar();

addEventListener('hashchange', showPage);
showPage();
