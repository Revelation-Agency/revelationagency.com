# Portfolio: every live client shown on a laptop and phone (Blaine APPROVED the style)

Blaine, Dec 21 2026 6:39 PM PT, on the Excel Signs sample: "I approve that portfolio. That looks really good. I like that."
Earlier ask (6:09 PM PT): "on the portfolio, better display is like showing it side by side with website, with a device, and then having those better animated."

The approved look is `samples/portfolio-excel-signs.html` + `samples/excel.css` (copied onto this branch). Use it exactly: laptop and phone side by side, each screen auto-scrolls the FULL real homepage on a timed loop (no scroll-tied animation, no pause button), devices slide in once when the entry comes into view, then the text.

## Build
1. Rebuild the client entries on `portfolio.html` in that style. Keep the page's nav, footer, hero and look. Keep each client's existing words, tags and case-study links. No new claims, numbers or quotes.
2. Fresh captures for EVERY client below from the live site today (the August pictures are out of date): one full-length computer screenshot at 1440 wide and one full-length phone screenshot at 390 wide (device scale 2), saved as `assets/img/portfolio/devices/<slug>-computer.jpg` and `<slug>-phone.jpg`, JPEG, under 900 KB each. Wait for fonts and images; close pop-ups. Never use an old picture.
3. Clients with a live site (device display): The Whole Vine Festival thewholevine.com · Excel Sign Company excelsigncompany.com · Net Metering Systems netmeteringsystems.com · Ivory Pool Services ivorypoolservices.com · Risen Sun Solar & Roofing gorisensun.com · Infinite Heating & Cooling infheatingcooling.com · Shepherd Cleaning Solutions shepherdcleaningsolutions.com · Wealth Coach 360 wealthcoach360.com · Highlands Energy highlandsenergy.com · Hope Now for Youth hopenowforyouth.org · Bill Gerard Coaching billgerardcoaching.com · Plan Grow Lead plangrowlead.com · Fresno Financial Advisors fresnofinancialadvisors.com · 4 C's Trucking & Excavation 4csconstruction.com. Net Metering Systems and Ivory Pool Services are only on the homepage today: add them to portfolio.html too. If a site does not load, is parked, or now belongs to someone else, keep that client's current card unchanged and list it in your report.
4. No live site address (Infinite Roofing Solutions, Trust Energy, AMS Energy Solutions, Evergreen Island, El Camino Del Mar) and our own products (ReservWise, Revelation Portal, Life OS): keep their current cards exactly as they are, after the device entries.
5. Order: Whole Vine, Net Metering Systems, Excel Sign Company, Ivory Pool Services, Risen Sun, then the rest as today.
6. Lazy-load every screenshot after the first two entries; keep the page fast on a phone. Respect prefers-reduced-motion (screens stay still at the top).
7. Touch no other page. Draft PR only.

## Done means
- portfolio.html rebuilt with fresh captures, on this branch's Vercel preview.
- Screenshots of the finished page at 1440 and 390 wide in `docs/portfolio-devices/`, plus one 390-wide and one 1280-wide mp4 (10 MB or less) scrolling the page top to bottom.
- Report to Reviii (tenant revagency, project "Revelation Agency website") listing clients shown on devices and any skipped, then STOP.

## Update, Dec 21 evening: the captures are already here
The ten sites below were captured for you and are in `assets/img/portfolio/devices/<slug>-computer.jpg` and `-phone.jpg`. You don't need any network access, so do not try to capture anything.
excel-sign-company, fresno-financial, highlands-energy, infinite-heating-cooling, ivory-pool-services, net-metering-systems, plan-grow-lead, risen-sun, shepherd-cleaning, whole-vine.
Keep the current card for bill-gerard, hope-now, wealth-coach-360 and 4cs-construction: their sites were blocked, blank, offline or not our design. Captures under 1100 px tall don't scroll: hold them still on the screen.
Look at every device at 390 and 1440 wide, moving, before you finish.
