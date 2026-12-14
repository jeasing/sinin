# GLUTE LAB — Cinematic redesign of the existing 4-day workout site

> Revised against the current build of `sinin` (branch `cheasing`, served at sinin.site via GitHub Pages).
> This is a **redesign of a working site**, not a new build. The workout content, data and routing already exist and must be kept.

## 0. What exists today (keep it working)

| Part | Where | Keep |
|---|---|---|
| Static site, no build step, GitHub Pages + `CNAME` | repo root | Yes: stays plain HTML/CSS/JS, no bundler, no npm |
| Hash routing, one page shown at a time (`#day-0` … `#day-5`, `#dN-I` deep-links to a card) | `script.js` §3 | Yes: old links must keep working |
| Exercise data: name, image, main/support muscles, how-to steps, tip, avoid, video search terms | `exercises.js` (`MUSCLES`, `EXERCISES`) | Yes: single source of truth |
| Cards built from `<template id="ex-card">` | `index.html`, `script.js` §1 | Yes |
| SVG front/back muscle map per card (`#body`, `#m-KEY`) | `index.html` | Yes |
| Day header: summary chips, Warm up / Effort / Progress | `index.html` | Yes |
| Exercise library by glute muscle, with "In your plan · Day N" links | `#day-5`, `script.js` §2 | Yes |
| Start page "Know your glutes" (3 muscle cards) | `#day-0` | Becomes the anatomy section of the scroll story |
| Footer personal message ("Nham bay oy ban 3 phel phg, Khunyab." / sign-off) | `<footer>` | Yes, unchanged text |
| `prefers-reduced-motion` handling | `styles.css` | Yes, extend it |

Do not rewrite the program content to match a generic template. The program below is the real one.

---

## 1. Project overview

Restyle the site as a premium, dark, cinematic fitness experience focused on women's glute and leg training. Add a scroll-driven story on the Start page that leads into the existing four-day program.

Design direction:
- Dark, premium, modern; black, charcoal, deep crimson.
- Red only for highlights, active states and muscle activation.
- Editorial headlines, minimal UI, smooth reversible transitions.
- Responsive desktop, tablet and mobile.

---

## 2. Scroll story (Start page, `#day-0`)

A tall story container with a sticky full-screen stage. Scroll progress drives the timeline. Everything reverses when scrolling up.

| Scroll progress | Experience |
|---|---|
| 0–30% | Hero: headline + hero visual |
| 30–60% | Anatomy: the three glute muscles, labels with leader lines |
| 60–100% | Program: the four day cards slide in; each opens its Day page |

### Section 1 — Hero
- Eyebrow: `STRENGTH • FORM • PROGRESSION`
- Headline: `BUILD YOUR GLUTES. STRENGTHEN YOUR LEGS.`
- Description: `A structured four-day training program designed to develop stronger glutes, powerful legs, and a balanced physique through purposeful resistance training.`
- Primary button `EXPLORE THE PROGRAM →` scrolls to the program part of the story.
- Secondary button `VIEW EXERCISES` goes to `#day-5`.
- Hero visual: see §6 Assets. Until a female-model photo or video is supplied, use a dark typographic hero with red ambient lighting and a scroll-driven zoom into `images/glute-anatomy.jpg`. Do not use the current white-background exercise illustrations in the hero.

### Section 2 — Anatomy
- Eyebrow: `UNDERSTAND YOUR BODY`
- Headline: `KNOW THE MUSCLES. MASTER THE MOVEMENT.`
- Description: `Understanding your glute and leg muscles helps you select the right exercises, improve technique, and train with purpose.`
- Visual: `images/glute-anatomy.jpg` (already dark background, posterior view, pelvis and sacrum).
- That image already has the labels 1 maximus, 2 medius, 3 minimus baked in. Either show it as-is and animate the three existing muscle cards (maximus, medius, minimus, with their movement text from the current Start page) in sync with scroll, or use an unlabelled version if one is supplied and draw HTML/SVG leader lines over it. Do not draw a second set of labels on top of the baked-in ones.
- Quadriceps and hamstrings: no anatomy image exists for them. Use the existing SVG muscle map (`#m-quads`, `#m-ham`) as a small supporting visual, or add a leg anatomy image only once the user supplies one.
- No layer-separation animation of the image itself (it is a single flat picture); the animation is zoom, pan, highlight and label reveal.

### Section 3 — Your training program
- Eyebrow: `YOUR TRAINING PLAN`
- Headline: `FOUR DAYS. ONE STRONGER YOU.`
- Description: `A balanced split: two glute-and-leg days and two upper-body days for back, shoulders and posture.`
- Four cards, content from the existing Day pages:

| Card | Title | Exercises (from `index.html`) | Count | Duration |
|---|---|---|---|---|
| DAY 01 | Maximus & quads | Barbell hip thrust, Bulgarian split squat, Hip abduction machine, 45° leg press (feet high), Leg extension | 5 | 50–60 min |
| DAY 02 | Back & shoulders | Lat pulldown, Seated cable row, Dumbbell lateral raise, Face pull, Dumbbell biceps curl, Cable triceps pushdown | 6 | 60–70 min |
| DAY 03 | Maximus & hamstrings | Romanian deadlift, Hip thrust machine, Lying leg curl, Cable glute kickback, Single-leg glute bridge | 5 | 50–60 min |
| DAY 04 | Shoulders & back | Dumbbell shoulder press, One-arm dumbbell row, Dumbbell lateral raise, Bent-over reverse fly, Face pull, 45° back extension | 6 | 60–70 min |

- Each card: thumbnail (the day's first exercise image), title, one-line summary (from the Day header paragraph), exercise count, duration, and `VIEW WORKOUT` linking to `#day-N`.
- Read counts and names from the DOM or `EXERCISES` so the cards can't drift from the Day pages.

---

## 3. Day pages and exercise detail (existing, restyle only)

The Day pages already work. Restyle them to the new design; keep their structure:
- Header: title, summary, chips (count, duration, rest), Warm up / Effort / Progress.
- Exercise cards: image, number, name, sets × reps (`data-rx`), muscle map with main/support, how-to steps, Tip, Avoid, YouTube and TikTok links.
- Rest is shown per day (60–120 s), not per exercise. Keep it that way unless asked.
- Equipment: the library lists equipment per exercise, but `EXERCISES` has no equipment field. Add an `equipment` field to `EXERCISES` and show it on the card (taking values from the library where it exists).
- Exercise detail view: the existing card already is the detail view; no modal or separate page needed.

Exercises page (`#day-5`): restyle the three-column library (maximus / medius / minimus) and keep the "In your plan · Day N" links.

---

## 4. Navigation

Fixed bar, transparent over the hero, dark once scrolled.
- Left: `GLUTE LAB` wordmark (links to `#day-0`).
- Right: `PROGRAM` (Start page, program section), `DAY 1`–`DAY 4` (compact), `EXERCISES` (`#day-5`).
- Primary button: `START TRAINING` → `#day-1`.
- No ABOUT link: there is no About content.
- Mobile: wordmark, `START TRAINING`, and a menu button that opens the day links. The current tab bar's `aria-current` behaviour carries over.
- Browser tab title: `GLUTE LAB` (currently `Kut Thom`).

---

## 5. Typography and colour

Fonts (Google Fonts, replacing Archivo):
| Font | Usage |
|---|---|
| Cormorant Garamond | Wordmark, major headlines, editorial lines |
| Inter | Navigation, buttons, labels, body, exercise data |

Uppercase for eyebrows and small labels; italic sparingly; `clamp()` sizing.

Colour tokens (dark only; replaces the current light/dark raspberry `light-dark()` palette):
| Token | Value | Usage |
|---|---|---|
| `--bg` | `#0B0B0D` | Background |
| `--surface` | `#151518` | Cards |
| `--surface-light` | `#202024` | Hover, raised surfaces |
| `--ink` | `#F5F5F5` | Text |
| `--muted` | `#A3A3A8` | Supporting text |
| `--primary` | `#B51226` | Accent |
| `--primary-light` | `#E3263D` | Active, highlights |
| `--border` | `rgba(255,255,255,.12)` | Borders |

Map old names to new so existing rules keep working (`--rasp` → `--primary`, `--line` → `--border`, `--card` → `--surface`, `--mut` → `--muted`). The muscle-map highlight colours and the per-muscle colours (`.mus-max`, `.mus-med`, `.mus-min`) move to red shades that still tell the three glute muscles apart.

Exercise images are illustrations on white backgrounds. On dark cards, show them on a light rounded plate (as `--plate` does now) rather than inverting or recolouring them.

---

## 6. Assets

What exists in `images/`:
- `glute-anatomy.jpg`: posterior glute anatomy, dark background, labelled 1–3. Fits the new look.
- `barbell-hip-thrust.jpg`, `bulgarian-split-squat.jpg`, `abd.jpg`: anatomical exercise illustrations on white, male figure.
- 20 SVG exercise illustrations on white.
- No photographs of a female model, no video, no leg (quads/hamstrings) anatomy image.

Rules:
- Use only existing images, or new ones the user supplies. Claude cannot generate photos or video.
- **Any image regeneration, replacement, editing, retouching or adjustment needs explicit user confirmation first.** CSS presentation (crop via `object-fit`, plate background, scroll zoom) is not an edit, but must not alter the files.
- When the user supplies a hero photo or video, the hero switches to it (see §7 for video).
- Check the licence of `barbell-hip-thrust.jpg` / `abd.jpg` / `bulgarian-split-squat.jpg` before featuring them prominently: they look like third-party stock anatomy illustrations.

---

## 7. Technical implementation

- HTML5, CSS3, vanilla JS. Keep the file layout: `index.html`, `styles.css`, `script.js`, `exercises.js`. A new `story.js` for the scroll story is fine.
- Scroll progress: `s = clamp((scrollY - storyTop) / (storyHeight - innerHeight), 0, 1)`; all story properties derive from `s` with interpolation and easing, updated in `requestAnimationFrame` only when `s` changes.
- Lenis for smooth scrolling, loaded from a pinned CDN URL or vendored as a file (no npm). Only on the Start page story; off under reduced motion.
- Web Animations API for entrance transitions.
- Story only runs on `#day-0`. Hash routing (show/hide pages, scroll to top or to a `#dN-I` card) must keep working, and Lenis must be told about the jumps.
- Video: none yet. If a hero video is supplied later, use a muted, `playsinline` `<video>` scrubbed by `currentTime`, or pre-extracted frames drawn on a canvas if reverse scrubbing is choppy. No WebCodecs or MP4 demuxer unless that proves necessary.

---

## 8. Responsive

Test at 1440 × 810, 1024 × 768, 768 × 1024, 390 × 844.
- Desktop: text left, visual right; four program cards in a row.
- Tablet: two-by-two program cards; smaller anatomy.
- Mobile: portrait stage, text above visual, simplified anatomy (muscle cards instead of leader lines), full-width cards, touch-size buttons, fixed nav never covers content (`scroll-padding-top` updated to the new bar height).
- Day page exercise grid: two columns, one on phones (as now).
- No overlap, clipping or horizontal overflow.

---

## 9. Performance and accessibility

- Lazy-load images below the fold; `glute-anatomy.jpg` (680 KB) and `abd.jpg` (680 KB) can be served as WebP alongside the JPG only with user confirmation (it's a new file, the original stays).
- Semantic HTML, keep existing alt text, contrast AA on dark backgrounds, keyboard access for nav, cards and menu, visible focus.
- Reduced motion: no Lenis, no scroll-scrubbed animation; the Start page shows hero, anatomy and program as ordinary stacked sections.
- Site stays usable with JavaScript disabled? No: cards are filled by JS today; keep that, but the story must not be the only way to reach the Day pages.

---

## 10. Acceptance checklist

- All four Day pages show the same exercises, sets × reps, warm-up and tips as before.
- Old links (`#day-1`, `#d3-4`, etc.) still open the right page and card.
- Library "In your plan" links still work.
- Story reverses cleanly; nothing flashes or disappears.
- Anatomy labels match the muscles (no duplicate labels over the baked-in ones).
- Program cards show correct counts and durations and open their Day page.
- Footer message unchanged.
- No image file added, changed or replaced without user confirmation.
- Works at all four test sizes, with reduced motion, and with no horizontal overflow.
