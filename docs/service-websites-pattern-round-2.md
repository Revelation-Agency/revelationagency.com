# Websites pattern page, round 2: make the middle immersive (Codex, draft only)

Round 1 (commits e731452, d063069) is clean, and the hero, video block, work, closing and local parts are right. Keep them as they are.

The problem: "What you get" is still a tick list beside a small card, and "How it goes" is still six plain white cards in a column. Blaine said the current service pages "kind of suck", so clean is not enough. These two parts must feel like the demo sites he likes: big, full-width, dark, with depth, and with motion that plays a little story. Same rules as round 1: every animation plays through on its own when about 35% of it is in view, holds the finished picture, and replays on the next visit. Never tie motion to scrolling. Keep it real and professional, not sci-fi. Use the words from docs/service-pages-words.md exactly. No numbers, prices, results or quotes that aren't there.

## 1. "What you get" becomes a full-width stage
- A dark charcoal section, full width and at least 90svh on computer, with a soft red light from one side.
- Big stage on the right (about 60% wide on computer, full width on phone): the build story about 6 seconds long, larger and richer than now. Use the real Excel Sign Company capture (samples/excel-computer.jpg, samples/excel-phone.jpg) for the finished site, not drawn shapes.
  1. A page plan sketch, as wireframe boxes drawing in.
  2. Real words typing into the headline box.
  3. The sketch turns into the real Excel site inside a browser frame, with a slow push-in.
  4. A phone slides in showing the real phone capture.
  5. A thumb taps "Call now", and a "New call" note pops in.
- The five "What you get" lines sit on the left in large type, about 28-34px on computer. Each line lights up (white with a red tick) at the moment its matching beat plays, and the others stay dim until then: plan, then words, then design that works on any phone, then landing pages, then forms and tracking. At the end, all five are lit.
- On phone the stage comes first, then the lines light up underneath it in the same timing.

## 2. "How it goes" becomes a guided walk, not a list
- A full-width section on a slightly lighter dark tone, or the warm off-white the site already uses, whichever reads better with the sections around it. White text never goes on a light area.
- Computer: a horizontal track of the six numbered steps across the top, with a red progress line that draws from step to step. Under it is one large panel (16:9, rounded) showing the CURRENT step's picture. The steps play one after another, about 1.6 seconds each. The active step's number grows and turns red, and its panel picture swaps with a soft cross-fade and slight push-in. After step 6 the track stays complete and a small "Play it again" text button appears.
- Phone: the same story upright. The numbered steps run in a vertical rail on the left, with the panel beside or under the active step.
- Each step's panel is a simple, real-looking picture built in HTML/CSS, using the Excel capture where it fits:
  1. Plan every page first: a page map of boxes (Home, About, Services, Contact) joined by lines.
  2. See the whole look before we build: the Excel site shown as a design board with color dots and the font name.
  3. Build it and hook up forms, calls and tracking: the site with a contact form filling in and a "Call" button wired with a small pulse.
  4. Set it up to be found and shared: a plain search result card and a link-preview card for the site. No made-up rankings.
  5. You check it, then it goes live: a browser address bar with a green "Live" tick.
  6. We keep it fast, safe and up to date: a calm status panel with three green ticks (fast, safe, up to date). No numbers.
- Keep the step words exactly as in round 1.

## Rules
- Touch only services/branding/websites-landing-pages.html, and new files under assets/ that this page uses. Every path is absolute (starts with /), because the site uses clean addresses.
- prefers-reduced-motion shows each finished picture with no movement.
- Check 390 and 1440 wide: no sideways scroll, nothing covering text, and no text that is hard to read.
- Draft PR 25 only, never merge.

## Done means
- Fresh screenshots at 1440 and 390 in docs/service-websites-pattern/, and fresh 390 and 1280 mp4s (10 MB or less each). Let each of these two sections play all the way through in the video.
- Report to Reviii (tenant revagency, project "Revelation Agency website"), then stop.
