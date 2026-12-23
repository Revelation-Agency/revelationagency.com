# Spec: Free ad audit page (private draft)

Owner: Web Developer PM (Claude). Builder: Codex. Reviii: see the report filed Dec 22 2026, "Build the free ad audit form page for Revelation Agency".
Draft only. Open a DRAFT pull request into main. Never merge. Never publish.

## What it is
One page, `free-ad-audit.html` at the site root, where a local business owner asks for a free review of their ads. This is the landing page for the 16 free ad audit ads, which are already designed.

## Hard rules
1. Plain words a business owner understands. No jargon. Never use "Brand, Demand, Revenue".
2. No prices, no promised results, no made-up clients, numbers, reviews or quotes.
3. Copy the site's existing header, footer, fonts, colors (ink #171717, paper #f6f3ee, red #c91c1d) and the form styling from `contact.html`. Same look as the live site.
4. Not linked from the menu, not in `sitemap.xml`, and `<meta name="robots" content="noindex">` while it is a draft.
5. **The form must not send anything while it's a draft.** Add `data-live="false"` to the form. When it is false, submitting shows the thank-you state and sends nothing. When Blaine approves go-live, flipping it to `true` makes it post to the same webhook `contact.html` uses (`data-webhook` on `#ra-contact-form`), with a hidden field `source=free-ad-audit`. Reuse the contact form's script and keep the hidden spam-trap field.
6. Works at 390 wide (phone) and 1280 wide (computer). Big tap targets, one column on a phone.
7. Change no other page.

## Words (use as written)
Small line: Free ad audit, from Revelation Agency.
Headline: Find out what your ads are really doing.
Under it: Send us a few details and we'll review your ads and tell you, in plain words, what's working, what's wasting money and what we'd change first. Free, with no obligation.

What you get (3 short items):
- A look at your current ads, where they run and who they reach.
- The top things to fix first, in plain words.
- A short call to walk through it, if you want one.

Form heading: Request your free audit
Fields (required *):
- Your name *
- Business name *
- Email *
- Phone
- Website
- Where you run ads now * (checkboxes: Facebook / Instagram, Google, Other, Not running ads yet)
- About how much you spend on ads each month (dropdown: Not sure, Under $500, $500 to $2,000, Over $2,000). This only describes the owner's own budget. Revelation's prices are not shown anywhere.
- Anything else we should know? (text box)
Button: Request my free audit
Small line under the button: We'll reply within one business day. No spam, ever.

Thank-you state: "Got it. We'll look over your ads and reach out within one business day." Plus a button: "Book a strategy session" linking to /booking.

Bottom block: "Rather talk now? Call (559) 201-7039."

## Done when
- The draft PR has the page, before-and-after notes, and screenshots at 390 and 1280 wide taken with the real fonts loaded.
- The form shows the thank-you state and sends nothing (check it in the browser network tab, and say so in the PR).
- Report back in Reviii (tenant revagency, marketing) and stop.
