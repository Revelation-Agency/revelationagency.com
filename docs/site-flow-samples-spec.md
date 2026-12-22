# Revelation site: three moving samples to set the look (draft only)

Blaine's words (Dec 21 2026, 6:09 PM PT, Reviii 257106):
"my current homepage is better than anything you made. If we could just add some stuff to it that just shows ... from an idea to a plan to actual execution, incorporated with what's already there. And then we need to show that same flow motion on the service pages. The service pages kind of suck right now ... on the portfolio, better display is like showing it side by side with website, with a device, and then having those better animated."

Goal: ONE real moving sample of each piece so Blaine can set the look before anything else is made.
Do not change any live page. Build only the three new sample pages below, on this branch, as a draft pull request.

## Rules
- Use the live site's own look: its fonts, red/charcoal colors, logo, nav and footer, buttons and spacing. Copy what the site already does. Do NOT invent a new style, no sci-fi or "high tech" effects (Blaine rejected that Dec 18). Real, clean, professional.
- Tagline is "We help with Marketing & Sales" (LIVE Dec 21). Never write "Brand, Demand, Revenue".
- No prices, no made-up numbers, stats or client quotes. Use only words already on the site or in the Websites words copied at the bottom of this file.
- Every sample page: `<meta name="robots" content="noindex,nofollow">`, not in the menu, not in sitemap.xml.
- Motion must work on phone (390 wide) and computer (1440 wide), respect prefers-reduced-motion, and never cover text or put white text on white.
- MOTION STYLE (Blaine, Dec 21 6:15 PM PT, his words): "a lot of these animations look very low quality, because when you scroll them slowly, it looks like junk. But if they were to play as an animation, it would actually look cool." So: NO animation tied to scroll position (no scrub). When a section comes into view, its animation plays through on its own at a set speed (about 0.6 to 1.6 seconds, smooth easing) and finishes even if the visitor stops scrolling. Device screens may auto-scroll on a timed loop. Aim: real and high quality, not sci-fi.
- Plain HTML/CSS/JS like the rest of the site. GSAP/ScrollTrigger only if the site already loads it; otherwise small vanilla JS with IntersectionObserver.

## Sample 1: Homepage with the idea, plan, execution sequence
File: `samples/home-flow.html` = an exact copy of the live `index.html` plus ONE new section.
- Put the new section right after the hero (before the founder section).
- Three steps that play in turn once the section comes into view: 1 Idea (a rough sketch/notes card), 2 Plan (the same thing becomes a clean plan: steps, timeline), 3 Execution (it becomes the finished real thing: a website on a laptop and phone, a social post, an ad). One continuous object that transforms, not three separate cards.
- For the finished stage use a REAL client asset already in the repo (portfolio thumbnails in assets/img). Never a fake brand.
- Short plain words for each step. Headline idea: "From idea to plan to done." Keep everything else on the page unchanged.

## Sample 2: One service page with the same flow
File: `samples/service-websites.html`, based on the live `services/branding/websites-landing-pages.html`.
- Keep its nav, footer and look. Rebuild the body so the same idea, plan, execution motion runs through it:
  1. Idea: the problem in their words (from "You probably need this if").
  2. Plan: "How it goes" steps that draw on, played as a timed animation when they come into view.
  3. Execution: "What you get" shown as a finished real website (on a device), then the real work, then the call to action (30-minute strategy session, (559) 201-7039).
- Words: use the Websites block from the service page words doc (copied at the bottom of this file).

## Sample 3: One portfolio entry, website side by side with a device
File: `samples/portfolio-excel-signs.html`.
- Excel Sign Company (real client). Left: the live website in a laptop frame that scrolls through the real homepage (a tall screenshot animating inside the screen). Right: the same site in a phone frame, scrolling in step. Short text: who they are, what we did, link to the live site.
- When it comes into view, play once: devices slide in, then both screens scroll the site on a timed loop, then the text.
- Get the real screenshot from the live site (excelsigns.com or the address on portfolio.html). If you cannot capture it, use the existing Excel image in assets/img and say so in the report.

## Done means
- Three pages built, open on the Vercel preview of this branch.
- Two short screen recordings per page (phone 390 wide, computer 1280 wide), mp4, 10 MB or less each, in `samples/recordings/`, so they can load into Blaine's Websites planner.
- Report to Reviii (tenant revagency, project "Revelation Agency website", record 257106) with the preview links, then STOP. Do not merge. Do not touch live pages.

## Websites words (from service-pages-words-dec22.md)
## 1. Websites
**Headline:** A website that tells people what you do and gets them to call.
**Under it:** We plan, write, design and build your site around the questions your customers actually ask. It's fast, easy to use on a phone, and built so you own it.
**What you get**
- A plan for every page before anything is designed
- The words written for you, in plain language
- A custom design that works on any phone
- Landing pages for ads and special offers
- Forms, tracking and search basics set up at launch
**How it goes**
1. We get your message clear before we make anything pretty.
2. We build fast pages with one obvious next step.
3. We tell you up front who owns the site, where it lives and what happens after launch.
4. We connect it to your follow-up and marketing tools.
**You probably need this if:** your site is old, slow or hard to use on a phone; people call and ask things your site should already answer; or you're running ads to a page that doesn't turn visits into calls.
**Real work:** Ivory Pool Services · Net Metering Systems · Infinite Roofing Solutions
**Local block:** yes

