// Workout 4-Day Split: page behaviour
//   1. Fill in the exercise cards on the Day pages
//   2. Link Exercises-page items to their card in the plan
//   3. Show one page at a time (tabs)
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

// 3. Tabs: show one page at a time
// -----------------------------------------------------------------------------
// The address decides the page:
//   #day-N   shows page N (0 = Start, 5 = Exercises)
//   #dN-I    shows Day N and scrolls to card I

const tabs = [...document.querySelectorAll('.tabs a')];
const pages = [...document.querySelectorAll('.page')];

function showPage() {
  const match = location.hash.match(/^#d(?:ay-)?(\d+)/);
  const current = match && +match[1] < pages.length ? +match[1] : 0;

  // Show only the current page and mark its tab
  pages.forEach((page, i) => {
    page.hidden = i !== current;
  });
  tabs.forEach((tab, i) => {
    if (i === current) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  });

  // Scroll to a linked card, otherwise to the top
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target && !location.hash.startsWith('#day-')) {
    target.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

addEventListener('hashchange', showPage);
showPage();
