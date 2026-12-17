# Revelation Agency site: motion sections + video spots (bounded spec for Codex)

Reviii 251975 (Blaine's ask, his words), plan 251563. Written by the Web Developer PM (Claude), Dec 17 2026.
Branch: codex/site-motion (this branch). DRAFT PULL REQUEST ONLY. Never merge, never deploy to revelationagency.com.

## Blaine's bound, in his words
"maintain the integrity of what it has in the information. However, incorporate more dramatic motion sections ...
some of them be graphics that are made ... and some of it be flow clips ... with scroll animations."

## KEEP exactly
Every word, heading, link, form, booking and chat script, analytics script, page, URL, nav and footer.
Colours stay the brand: ink #171717, paper #f6f3ee, red #c91c1d / #ed2a31 / #780a0e. No new fonts.

## Media (already on this branch: assets/media/gemini/)
- clip-1.mp4 (8 s): dark tech room, a glowing sphere of light assembles out of particles and rings ("intelligence forming").
- clip-2.mp4 (8 s): flight down a dark circuit-city street as light lines connect every building ("the system connecting").
- ra-bg-1..5.webp (1600x900) section backgrounds; ra-bg-6.webp is the tall phone version. frames.webp shows the clips.
The clips are CYAN. Bring them into the brand: grade them red/ink with a CSS duotone overlay (mix-blend-mode color over
#c91c1d, plus a dark scrim) so they read as Revelation red. Show a before/after note in the report.

## PART 1: homepage motion (index.html only in this pass)
1. ra-hero: clip-1 behind the hero, scrubbed by scroll (ScrollTrigger drives video.currentTime; re-encode all-keyframe
   so seeking is smooth). The sphere assembles as the visitor scrolls the first screen. Text stays on top, readable.
2. ra-system: pinned section; clip-2 scrubs as the system steps reveal one by one beside it.
3. ra-process: made graphic (SVG/CSS, no video): the steps draw in along a red line as you scroll.
4. ra-work: cards rise and scale in with a slight parallax using ra-bg images behind.
Libraries: GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.13 from jsdelivr exact versions. Respect reduced motion
(show posters, no scrub). Videos lazy-load. Phone (390 px): use ra-bg-6 and lighter motion; nothing covers text.
Contrast rule: no light text on light picture; dark scrim under any text on video.

## PART 2: video spots
Add one video spot on every service page (all .html files under services/, about 32) and one "brand video" spot on the
homepage near ra-founder. Each spot: 16:9 frame, poster image (ra-bg image), a play button, a small label naming the
video (for example "How we build websites, 90 seconds"), and data-video="" left empty so a real video drops in later.
Spot sits after the first section of each page. Do not move or remove anything else. The existing founder video stays.

## Done means
Draft PR on Revelation-Agency/revelationagency.com from codex/site-motion. Vercel preview link for the branch.
Screens at 390 and 1440 of the homepage and two service pages. No console errors. A list of every page touched.
File the report in Reviii (tenant revagency) linked to record 251975 with the PR link and preview link.
