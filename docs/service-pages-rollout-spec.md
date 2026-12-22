# Rolling out the Websites pattern to the other 12 service pages (Codex, draft only)

**STARTED Dec 22, drafts only** (coordinator's call after Blaine asked for more running in parallel; he has not yet approved the Websites pattern page, draft PR 25). If he marks up the pattern, those notes apply to every page below, so keep shared styling in service-story.css.

Device captures live on branch codex/portfolio-devices. Bring in only the 7 approved clients: `git checkout origin/codex/portfolio-devices -- assets/img/portfolio/devices/<name>-computer.jpg assets/img/portfolio/devices/<name>-phone.jpg`.

Leave the 13 vs 12 question alone: prepare every service page that is on the live site menu today.

## What Blaine asked for

- Dec 21 2026, 6:40 PM PT: every service page follows one formula:
  1. a full-screen, immersive opening
  2. a cool presentation
  3. the service explainer, with nice animations
  4. a video block
  5. the portfolio
- 6:15 PM PT: nothing is tied to scrolling. Each part plays through on its own when it comes into view. Keep it real and professional, not sci-fi.
- 8:01 PM PT: no random pictures or videos that have nothing to do with the business. Nothing may block scrolling or need a play press.
- 8:04 PM PT: the openings will be Flow scenes about our services, each still approved by him first. Until a still is approved, the opening uses real client work.

## Copy from the approved Websites page

Use the same files and the same build:
- services/branding/websites-landing-pages.html
- assets/css/websites-story.css
- assets/js/websites-story.js

Shared files (already built, do not fork them): every page links /assets/css/service-story.css and /assets/js/service-story.js, plus its own /assets/css/<slug>-story.css for that page's artwork only. Copy the Websites markup structure (.svc-includes > .svc-build with h2, ul of five li, .svc-control, .svc-demo; .svc-process > .svc-walk with .walk-heading, ol of li > button.walk-step + .walk-panel > .walk-scene). On .svc-build set data-name (for example "brand build") and data-done = the name of your page's last artwork keyframe animation, so the stage knows when it has finished. The five checks are timed by --c1..--c5 on .svc-build; your artwork uses the same variables. Shared keyframes you can reuse: build-line, build-type, walk-show, walk-pulse. If Blaine marks up the pattern, the change is made once in service-story.css, so keep page files to artwork only.

**Every page has these parts, top to bottom:**

1. **The opening.** Full screen. It shows a real-work still (`.svc-hero__still`) with a slow push-in, plus an empty `<video class="svc-hero__video">` slot for the Flow clip that comes later.
   - The still is made from that service's real client pieces listed below, set on the right on the dark red-glow background, the same way as assets/img/services/websites/real-work-hero.webp.
   - Words: "We help with marketing and sales", then the headline, the line under it, and the two buttons.
2. **What you get.** A full-width dark stage. The five lines on the left light up one by one, in time with a 6-second build story on the right (the beats are given per page below). Use real client pieces in the story, never drawn stand-ins, where they exist.
3. **How it goes.** The guided step walk, with numbered steps across the top, one big picture panel and "Play it again". The steps come from his real Revelation app steps, given below. Each step's panel is a simple, real-looking HTML/CSS picture of what the customer sees at that point. Use no numbers, results or made-up names.
4. **"[Service] in 60 seconds."** The poster is the real-work still, with "Video coming soon" and no play button.
5. **"Real clients, real work."**
   - Client websites go in the laptop-and-phone device tour, using the captures in assets/img/portfolio/devices/ (portfolio PR 23).
   - Other real pieces (brand guides, cards, ads, brochures, posts) go in a calm gallery of framed real files from assets/img/portfolio/<client>/, with a slow fade between them. Each piece is labelled with the client's name.
   - Add a "See the full portfolio" link.
6. **The closing block and the local block,** using the shared words from docs/service-pages-words.md. Add the local block only where it says yes.

**Words:** use docs/service-pages-words.md exactly, for the headline, the line under it, What you get, the client names and the local block. The "How it goes" steps come from this file. They are his real steps and they replace the words file's steps. Never use prices, made-up results, numbers, reviews or quotes, and never "Brand, Demand, Revenue".

**Rules:**
- Every path starts with /, because the site uses clean addresses.
- With reduced motion turned on, each section shows its finished picture.
- Check every page at 390 and 1440 wide: no sideways scroll, no text over busy pictures, and the page always scrolls.
- Keep each page's address, title tag and search details.
- Draft PRs only. Never merge.


**Proven work only (rule, Dec 22):** show a client WEBSITE on a laptop or phone only if it is one of these 7, which we can prove we built: Whole Vine, Net Metering Systems, Excel Sign Company, Ivory Pool Services, Risen Sun, Shepherd Cleaning, Plan Grow Lead. Never show the Mason Street / Fresno Financial, Highlands Energy or Infinite Heating websites: for those we made videos, ads or branding, so show only those pieces (video thumbnails, ad files) and label them as what they are. Never invent a record (meeting, plan, invoice, message) that carries a real client's name.

**No empty gaps:** Blaine circles big empty bands between sections. Each section's padding must be tight enough that no screen at 390 or 1440 shows a band of plain background taller than about 120 px between two sections. Check this in the screenshots.

**Done means**, for each page:
1. Screenshots at 1440 and 390, plus 390 and 1280 mp4s of 10 MB or less, in docs/service-pages/<slug>/.
2. One report to Reviii (tenant revagency, project "Revelation Agency website") per job.
3. Then stop.

## Four jobs that run at the same time

Each job gets its own branch from codex/service-websites-pattern after it is approved, and its own draft PR.

- **Job A (codex/service-pages-branding):** Apps, Brand Identity, Design, Video
- **Job B (codex/service-pages-marketing):** SEO / AI Answers, Social Media, Digital Advertising, Customer Nurture
- **Job C (codex/service-pages-sales):** Outreach, Lead Gen Ads, CRMs / Sales Tools, AI Automation Systems
- **Job D: DONE by Claude (Dec 22).** assets/css/service-story.css and assets/js/service-story.js now exist on codex/service-websites-pattern. Jobs A, B and C all start from that branch at the same time. Websites itself is not switched over yet: leave websites-landing-pages.html and websites-story.* untouched.

---

## The pages

### Apps: services/branding/apps-digital-products.html
- **Story beats:**
  1. A sticky-note style list of one job ("Book a service visit").
  2. A clickable sample with three phone screens appearing.
  3. A screen being tapped through.
  4. The ReservWise dashboard (assets/img/portfolio/reservwise/desktop.png) on a laptop.
  5. Access rules: two avatars with "can see" and "can't see".
- **How it goes:**
  1. We plan every screen first.
  2. You see the whole look before we build.
  3. We build it and connect your tools.
  4. You check it, then it goes live.
  5. We keep it fast, safe and up to date.
- **Real work:** ReservWise (desktop.png, mobile.png) and Wealth Coach 360 (desktop.png, mobile.png) in device tours, labelled "Built in-house" where the words file says so (ReservWise, Revelation Portal, Life OS).
- **Opening still:** ReservWise on a laptop and phone.

### Brand Identity: services/branding/brand-strategy-identity.html
- **Story beats:**
  1. Notes about the business.
  2. Three logo directions.
  3. The chosen mark settles onto Ivory's real brand guide (ivory-pools/brand-guide.png).
  4. Colors and lettering swatches.
  5. The mark shown on the real signage, apparel and business cards (ivory-pools/signage.jpg, apparel.jpg, business-cards.jpg).
- **How it goes:**
  1. We learn your business and set the direction.
  2. You see the full look in one place.
  3. You get every file and a simple guide.
  4. You approve it, we hand it over.
  5. We put it on your site, signs, socials and print.
- **Real work:** a gallery of Ivory Pool Services (brand-guide, brand-mockups, signage, apparel, hat), AMS Energy Solutions (brand-guide, business cards) and Trust Energy (brand-guide).
- **Opening still:** the Ivory brand guide, signage and apparel.

### Design: services/branding/design.html
- **Story beats:**
  1. A blank proposal page.
  2. The brand applied.
  3. A trifold brochure folds open (infinite-roofing-solutions/trifold-brochure.png).
  4. An ad (infinite-heating-cooling/hvac-ad.png).
  5. A print-ready check: "Files ready for the printer".
- **How it goes:** use the same branding steps as Brand Identity.
- **Real work:** a gallery of Infinite Roofing (bifold and trifold brochures, ads-campaign), Hope Now (trifold-brochure), Whole Vine (event-collateral) and AMS (business cards).
- **Opening still:** brochures and the ad laid out.

### Video: services/branding/video-visual-content.html
- **Story beats:**
  1. A one-line idea card.
  2. A scene-by-scene board of six frames.
  3. A timeline with clips and a music bar.
  4. Phone, square and wide versions popping out.
  5. Posting to a website, social and ads.

  Use the real video thumbnails (thumbnail-video.png from NMS, Highlands, Whole Vine, Trust Energy) as the frames.
- **How it goes:**
  1. We pick the type of video and the idea.
  2. You see every scene before we make it.
  3. We make it, with music and voice.
  4. You review the cut.
  5. You get the files, and we can post it.
- **Real work:** a gallery of the real video thumbnails, labelled by client, with NO play buttons and NO autoplaying video. If an approved real client video file exists, link it as "Watch on YouTube" only.
- **Opening still:** the video thumbnails on a laptop and phone.

### SEO / AI Answers: services/marketing/seo-ai-visibility.html
- **Story beats:**
  1. A question typed into a phone ("solar company near me").
  2. A plain search result card for the client's real site (NMS) appears.
  3. A plain AI-answer card names the business, with no made-up ranking or numbers.
  4. A page being fixed: a heading and an FAQ added.
  5. A fresh check mark: "Checked again".
- **How it goes:**
  1. We check where you show up today.
  2. You see the plan.
  3. We write and fix pages in batches.
  4. You check the facts.
  5. It goes live.
  6. We check again and report.
- **Real work:** device tours of Shepherd Cleaning (its live card names AI answer visibility) and Net Metering Systems.
- **Opening still:** NMS on a laptop with a phone showing a search.

### Social Media: services/marketing/social-media.html
- **Story beats:**
  1. A goals card.
  2. The post look: three templates.
  3. A month grid filling with real thumbnails (thumbnail-social.png from NMS, Whole Vine, Trust Energy, Ekklesia).
  4. An "Approved" stamp.
  5. A phone feed scrolling the posts.
- **How it goes:**
  1. We set your goals and what to post.
  2. You approve how your posts look.
  3. A whole month laid out at once.
  4. You approve before anything posts.
  5. We post on a set schedule.
  6. We help answer people.
  7. You see what worked.
- **Real work:** a gallery of the real social thumbnails by client.
- **Opening still:** a phone feed with real posts.

### Digital Advertising: services/marketing/digital-ads.html
- **Story beats:**
  1. A "who we reach" card.
  2. The landing page (a real client site on a phone).
  3. Real ads lined up for approval (infinite-roofing-solutions/ads-campaign.png, infinite-heating-cooling/hvac-ad.png).
  4. A switch flips to "On" when you say go.
  5. A daily-check card with three ticks and no numbers.
- **How it goes:**
  1. We plan who to reach and where they land.
  2. You see every ad first.
  3. We build it ready to go.
  4. It starts when you say go.
  5. We watch it every day.
  6. You get a wrap-up.
- **Real work:** the real ad pieces, plus device tours of NMS and Whole Vine.
- **Opening still:** the real ads beside a phone.

### Customer Nurture: services/marketing/email-lifecycle-marketing.html
- **Story beats:**
  1. A "who hears from you and when" timeline.
  2. Three emails in the brand look (drawn simply, with no made-up offers).
  3. A phone and an inbox preview check.
  4. A "Send" tap.
  5. A reply landing with "A real person answers".
- **How it goes:**
  1. We plan who hears from you and when.
  2. You see every message first.
  3. We test on phones and inboxes.
  4. It goes out when you say.
  5. Replies come to a real person.
- **Real work:** device tours of Risen Sun and NMS. Wealth Coach 360's site is offline, so use its desktop.png in the gallery only if Blaine keeps it.
- **Opening still:** a phone showing an email next to the Risen Sun site.

### Outreach: services/sales/lead-generation-outreach.html
- **Story beats:**
  1. A "who to reach" list card with no real names.
  2. A message draft in plain words.
  3. A sending set-up check: "Warmed up".
  4. A first small batch of five dots going out.
  5. A "Runs every day" switch.
- **How it goes:**
  1. We agree who to reach and what to say.
  2. You see the plan and the messages.
  3. We set up your sending so it lands.
  4. We send a first small batch together.
  5. You approve how it sounds.
  6. It runs every day.
- **Real work:** keep the honest line from the words file, with no case study yet. Show no clients.
- **Opening still:** the RA studio desk with real screens is not available, so use the plan-and-message board in brand colors (HTML, not a picture) until the Flow still is approved.

### Lead Gen Ads: services/sales/lead-gen-ads.html
- **Story beats:** the same story as Digital Advertising, ending on a lead card arriving in a pipeline ("New lead").
- **How it goes:** use the same steps as Digital Advertising.
- **Real work:** the real ad pieces and NMS.
- **Opening still:** the ads and a phone showing a lead form.

### CRMs / Sales Tools: services/sales/crm-sales-infrastructure.html
- **Story beats:**
  1. A messy contact list gets cleaned.
  2. Pipeline columns appear.
  3. A card slides from "New" to "Booked".
  4. A team training card.
  5. A "Switched on" check.
- **How it goes:**
  1. We map how you sell today.
  2. You see every stage of your pipeline.
  3. We build it and clean up your contacts.
  4. We show your team how to use it.
  5. It goes live.
  6. We check it's being used.
- **Real work:** NMS, plus "Built in-house": ReservWise and Revelation Portal (thumbnail-sales-infra.png, thumbnail-app.png).
- **Opening still:** the ReservWise dashboard on a laptop.

### AI Automation Systems: services/sales/ai-automation-systems.html
- **Story beats:**
  1. A map of the work that eats your time (three boxes).
  2. The full map of steps.
  3. A practice customer message answered and tested.
  4. A team view.
  5. An "On" switch and a calendar filling, with no numbers.
- **How it goes:**
  1. We find the work that eats your time.
  2. You see every step it will take.
  3. We build it and test it with practice customers.
  4. We set up what your team sees.
  5. It starts when you say.
  6. We watch it closely, then tune it monthly.
- **Real work:** NMS, plus "Built in-house": ReservWise.
- **Opening still:** a phone answering a message beside the ReservWise dashboard.

## Gaps for Blaine (don't guess)
- Trust Energy and Wealth Coach 360 have no fresh device captures. Wealth Coach 360's site is offline. Use only their existing real files, or leave them out.
- Outreach has no case study yet, so it shows the honest line only.
