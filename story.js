// Sinin: Start page story and program cards (GSAP)
//   1. Program cards: one per Day page, read from that page (always)
//   2. Scroll story: a GSAP timeline scrubbed by ScrollTrigger across the
//      tall #story track drives the hero, the anatomy zoom, the label fade,
//      the headlines and the muscle list; GSAP pops the spotlight rings
//   3. Hero entrance on load, and the program heading and cards on scroll
//   4. Lenis smooth scrolling, driven by GSAP's ticker
//
// Motion only runs when the visitor hasn't asked for reduced motion and the
// screen is tall enough (gsap.matchMedia, STORY_MEDIA below). The class "story-on" on <html> switches the stacked
// static layout into the pinned stage; a small script in <head> sets it
// early to avoid a flash. If GSAP can't load, the static layout stays.
// Loaded with "defer" after GSAP, so script.js has filled the exercise cards.
"use strict";
/* global gsap, ScrollTrigger, SplitText, Lenis, showPage */

const root = document.documentElement;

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

// Without GSAP (blocked or offline) keep the static layout
if (!window.gsap || !window.ScrollTrigger) {
  root.classList.remove('story-on', 'pre-intro');
} else {
  setUpMotion();
}

function setUpMotion() {
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  const story = document.getElementById('story');
  const figure = document.getElementById('st-fig');
  const image = document.getElementById('st-img');
  const cleanPicture = document.getElementById('st-clean');
  const hero = document.getElementById('st-hero');
  const anatomy = document.getElementById('st-anat');
  const progressBar = document.getElementById('st-bar');
  const rings = [...story.querySelectorAll('.ring')];
  const muscles = [...story.querySelectorAll('.mus')];
  const program = document.getElementById('program');
  const programCards = [...programGrid.children];

  // Image poses: zoom and focus point (% of the image). The focus points are
  // the centres of the rings in index.html.
  const POSE = {
    hero:  { scale: 1.06, transformOrigin: '80% 55%',     filter: 'brightness(0.92)' },
    whole: { scale: 1,    transformOrigin: '50% 50%',     filter: 'brightness(1)' },
    max:   { scale: 1.45, transformOrigin: '44.6% 56.9%' },
    med:   { scale: 1.6,  transformOrigin: '40.2% 25.1%' },
    min:   { scale: 1.75, transformOrigin: '69.6% 38.4%' },
  };

  // Which muscle-list item is open: [from timeline progress, item number]
  const ACTIVE = [[.37, 1], [.59, 2], [.80, 3]];

  // Split a headline into words that rise out of a mask (screen readers
  // still read the whole heading)
  const splitWords = el => (window.SplitText ? new SplitText(el, { type: 'words', mask: 'words' }).words : [el]);

  let lenis = null;
  const lenisTick = time => lenis && lenis.raf(time * 1000);

  function startLenis() {
    if (lenis || !window.Lenis) return;
    lenis = new Lenis({ lerp: .1, smoothWheel: true, autoRaf: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(lenisTick);
    gsap.ticker.lagSmoothing(0);
    window.siteScroll = lenis;
  }

  function stopLenis() {
    if (!lenis) return;
    gsap.ticker.remove(lenisTick);
    lenis.destroy();
    lenis = null;
    window.siteScroll = null;
  }

  const mm = gsap.matchMedia();

  // Story mode needs motion allowed and a screen tall enough for the pinned
  // stage: 540px on wide screens, 620px on phones and tablets, where the
  // text sits under the picture. Shorter screens (phones turned sideways,
  // small phones) get the stacked layout.
  // Keep this the same as the query in the <head> script of index.html.
  const STORY_MEDIA = '(prefers-reduced-motion: no-preference) and (min-width: 901px) and (min-height: 540px), '
    + '(prefers-reduced-motion: no-preference) and (min-height: 620px)';

  // "narrow": picture across the top of the screen, shown whole (see the
  // tablets and phones part of styles.css), so the opening view isn't zoomed
  mm.add({ story: STORY_MEDIA, narrow: '(max-width: 900px)' }, context => {
    if (!context.conditions.story) return;
    root.classList.add('story-on');
    const heroPose = context.conditions.narrow ? { ...POSE.whole, filter: 'brightness(0.92)' } : POSE.hero;

    // ---- Muscle list and spotlight rings ----------------------------------
    let active = -1;

    function setActive(n) {
      if (n === active) return;
      active = n;
      story.dataset.active = n;
      muscles.forEach(item => {
        const on = +item.dataset.m === n;
        item.classList.toggle('on', on);
        if (on) {
          gsap.fromTo(item.querySelectorAll('.mus-body > *'),
            { y: 14, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: .55, stagger: .08, delay: .12, ease: 'power3.out', overwrite: true });
        }
      });
      rings.forEach(ring => {
        const on = +ring.dataset.m === n;
        ring.classList.toggle('on', on);
        gsap.to(ring, on
          ? { autoAlpha: 1, scale: 1, duration: .8, ease: 'back.out(2.2)', overwrite: true }
          : { autoAlpha: 0, scale: .6, duration: .3, ease: 'power2.in', overwrite: true });
      });
    }

    gsap.set(rings, { autoAlpha: 0, scale: .6 });
    setActive(0);

    // ---- Scroll story timeline (positions are progress, 0–1) --------------
    const anatomyWords = splitWords(anatomy.querySelector('.display'));
    gsap.set(image, heroPose);
    gsap.set(story, { '--heat': .35 });

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: {
        trigger: story,
        start: 'top top',
        end: 'bottom bottom',
        scrub: .6,
        invalidateOnRefresh: true,
      },
      onUpdate() {
        const p = tl.progress();
        let n = 0;
        for (const [from, item] of ACTIVE) if (p >= from) n = item;
        setActive(n);
      },
    });

    tl.to(progressBar, { scaleX: 1, ease: 'none', duration: 1 }, 0)

      // Hero out, picture pulls back to the whole view, labels fade away
      .to(hero, { autoAlpha: 0, y: -60, duration: .14, ease: 'power1.in' }, .10)
      .to(image, { ...POSE.whole, duration: .20 }, .12)
      .to(cleanPicture, { opacity: 1, duration: .16, ease: 'none' }, .18)
      .to(story, { '--heat': 1, duration: .25, ease: 'none' }, .20)

      // Anatomy text in, headline words rise in turn
      .fromTo(anatomy, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .10, ease: 'power2.out' }, .24)
      .from(anatomyWords, { yPercent: 110, duration: .06, stagger: .008, ease: 'power3.out' }, .25)

      // Zoom to each muscle in turn, holding while it is explained
      .to(image, { ...POSE.max, duration: .08 }, .32)
      .to(image, { ...POSE.med, duration: .06 }, .56)
      .to(image, { ...POSE.min, duration: .06 }, .77);

    // ---- Program heading and cards ----------------------------------------
    const programWords = splitWords(program.querySelector('.display'));
    gsap.from(programWords, {
      yPercent: 110,
      stagger: .05,
      ease: 'power3.out',
      scrollTrigger: { trigger: program, start: 'top 85%', end: 'top 45%', scrub: .6 },
    });
    gsap.from(programCards, {
      y: 70,
      autoAlpha: 0,
      stagger: .12,
      ease: 'power2.out',
      scrollTrigger: { trigger: programGrid, start: 'top 95%', end: 'top 50%', scrub: .6 },
    });

    // ---- Hero entrance (only when the page opens at the top) --------------
    if (document.body.dataset.page === '0' && scrollY < 10) {
      const heroWords = splitWords(hero.querySelector('.display'));
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from(figure, { autoAlpha: 0, scale: 1.12, duration: 2, clearProps: 'transform,opacity,visibility' }, 0)
        .from(hero.querySelector('.eyebrow'), { autoAlpha: 0, x: -24, duration: 1.1 }, .3)
        .from(heroWords, { yPercent: 110, duration: 1.2, stagger: .06 }, .35)
        .from(hero.querySelector('.scroll-hint'), { autoAlpha: 0, duration: 1 }, 1.1);
    }
    root.classList.remove('pre-intro');

    // ---- Lenis on the Start page only -------------------------------------
    function onPage(page) {
      if (page === 0) {
        startLenis();
        ScrollTrigger.refresh(); // the story's size is 0 while its page is hidden
      } else {
        stopLenis();
      }
    }
    const pageListener = event => onPage(event.detail);
    addEventListener('pagechange', pageListener);
    onPage(+document.body.dataset.page);

    // Redo a jump to #program or a card now that the story has its height
    if (location.hash && !location.hash.startsWith('#day-')) showPage(); // from script.js

    // Reduced motion switched on or screen turned sideways: GSAP reverts
    // every tween and split above; this puts back the rest and the static layout
    return () => {
      removeEventListener('pagechange', pageListener);
      stopLenis();
      muscles.forEach(item => item.classList.remove('on'));
      rings.forEach(ring => ring.classList.remove('on'));
      delete story.dataset.active;
      root.classList.remove('story-on', 'pre-intro');
    };
  });
}
