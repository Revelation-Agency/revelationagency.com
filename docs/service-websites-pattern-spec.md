# Websites service page: the pattern page (Codex, draft only)

Blaine, Dec 21 2026 6:40 PM PT: "I want the same kind of thing for all the service pages. The service pages are very thin right now and now you have outlined processes so we should kind of show kind of the same formula like a hero. That's like an immersive full screen animation that plays through and then like a cool presentation and then you scroll down to a [service explainer] with nice animations, good scrolls, [video block] showing the portfolio, etc."
6:15 PM PT: no animation tied to scrolling ("when you scroll them slowly, it looks like junk"). Every part plays through on its own when it comes into view. Real and professional, not sci-fi.

Read first: docs/service-page-plan.md (the five parts and his real steps in customer words) and docs/service-pages-words.md (section "1. Websites" and "Shared parts"). Use those words exactly. No prices, no made-up results, numbers, reviews or quotes.

## Build: rebuild services/branding/websites-landing-pages.html ONLY
Keep the site's nav, footer, fonts, colors and the /assets/css/ra-refresh-2026.css look. Keep the page's address, title tag and search details.

1. **Hero placeholder (full screen).** 100svh section, dark charcoal with a soft red glow, holding the words: small line "We help with marketing and sales", the Websites headline and the line under it, buttons "Book a strategy session" (/booking) and "See the work" (#work). Put a clearly marked empty `<video class="svc-hero__video">` slot with a poster frame area behind the words and a left-side dark fade so words stay readable. Blaine's Google Flow clip goes in later. Do NOT put any stock video in.
2. **The presentation.** Left: "What you get" list from the words file. Right: a card animation (HTML/CSS/JS, about 5 seconds, plays once when 35% visible, holds the finished picture, replays on next visit) in the same style as /assets/motion/idea-plan-done/ (draft PR 24): a page plan sketch (wireframe boxes) becomes a styled layout, then a phone showing the live site with a "Call now" button being tapped and a small "New call" notification. Brand red #C91C1D, charcoal, white card.
3. **How it goes (the service explainer).** His website steps in customer words (six cards; "Coming soon" and "Live" share one) from docs/service-page-plan.md ("Websites, Apps" line): Plan every page first · See the whole look before we build · Build it and hook up forms, calls and tracking · Set it up to be found and shared · You check it, then it goes live · We keep it fast, safe and up to date. One after another when the section comes into view: a red line draws down the left joining numbered dots, each step's card fades up in turn (about 0.6 s apart), each card with a small simple icon. Timed, not scroll-scrubbed.
4. **Video block.** Heading "Websites in 60 seconds." A 16:9 rounded frame showing a poster frame (use a still from the existing page art) with NO play button and the small line "Video coming soon". 
5. **The work.** Heading "Real clients, real work." plus the line under it from the words file. Two or three real website clients (Ivory Pool Services, Excel Sign Company, The Whole Vine Festival, as named in the words file) in the approved laptop-and-phone device style from samples/portfolio-excel-signs.html + samples/excel.css (on branch codex/site-flow-samples, copy them in): laptop and phone side by side, screens auto-scroll the full page on a timed loop. Use the existing portfolio screenshots for now. Link "See the full portfolio" to /portfolio.
6. Then the shared closing block ("Tell us what isn't working." …) and the Clovis/Fresno local block, words from the file, then the footer.

Lazy-load everything below the first screen. Respect prefers-reduced-motion (finished pictures, no movement). Check 390 and 1440 wide: no sideways scroll, nothing covering text, white text never on light areas.

## Rules
Touch no other page. Draft PR only, never merge. Do not change prices, add claims, or use "Brand, Demand, Revenue".

## Done means
The page rebuilt on this branch's Vercel preview. Screenshots at 1440 and 390 in docs/service-websites-pattern/, plus one 390-wide and one 1280-wide mp4 (10 MB or less) scrolling top to bottom with a pause at each section so its animation plays through. Report to Reviii (tenant revagency, project "Revelation Agency website"), then stop.
