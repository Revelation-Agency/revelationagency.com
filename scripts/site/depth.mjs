// What sits behind each step of a service: what lands in the client's hands, and the one thing we
// need from them. "yes" marks a step that waits for the client's okay. It follows the way each
// service is actually run, so change it here when a process changes.
const s = (get, you, yes = 0) => ({ get, you, yes });
export default {
  websites: {
    road: 'Seven steps, and three of them wait for your yes: the plan, the layout and going live.',
    steps: [
      s('A map of the pages, a brief for each one, and a sample of how it could look.', 'Tell us who the site is for and the one thing a visitor should do.', 1),
      s('Every page laid out for phone and computer, with real pictures in place.', 'Tap through it. Leave a dot, a drawing or a voice note where something should change.', 1),
      s('Every form, chat and booking tested, with proof of where each lead lands.', 'Tell us who should get the leads.'),
      s('A title, a description and a sharing picture for each page.', 'Text yourself the link and see how it looks.'),
      s('A private copy of the finished site, and a coming soon page on your real address.', 'Read it like a customer would and mark anything that is off.'),
      s('Your site on your address, checked the same day and again about a week later.', 'Say the word. Nothing goes up without it.', 1),
      s('Edits that stay ready, updates and backups, and a note of where everything lives.', 'Send changes as they come up.')],
    more: ['video', 'seo', 'digital-ads'] },
  apps: {
    road: 'We settle the one job first. Then you click it, try it and approve it before anyone else gets in.',
    steps: [
      s('One plain sentence for the job, the main screens, and a line between now and later.', 'Tell us who will use it and what it replaces.', 1),
      s('Clickable screens, shown empty, full and when something goes wrong.', 'Tap through every screen and settle who can see what.', 1),
      s('Working pieces, each one checked by a second reviewer.', 'Try each piece as it lands and tell us what feels off.'),
      s('Sign-in, payments and messages connected and proven with made-up records.', 'Open the accounts in your name. You own them.'),
      s('Your real records copied over and checked before the real move.', 'Walk the finished app with us, screen by screen.'),
      s('A check right after launch and a week later, and a backup we have restored once to be sure.', 'One yes: the launch time, the real records and who gets a sign-in.', 1)],
    more: ['websites', 'ai', 'crm'] },
  brand: {
    road: 'You pick the direction, then choose between real versions. Nothing gets printed without your yes.',
    steps: [
      s('A list of everything that needs making, one line that says who you are, and two or three moods.', 'Tell us your story, then pick the mood that feels like you.', 1),
      s('Two or three versions of every piece, side by side.', 'Choose, mix and mark up what you see.', 1),
      s('Files that work big, small, on light, on dark and in one color, plus the guide.', 'Share the guide with anyone who makes things for you.'),
      s('The whole brand walked through like a presentation, then handed over as a kit.', 'Ask for changes, then give the final yes.', 1),
      s('A rollout list with dates, and a proof before anything is printed.', 'Okay each order before it goes to print.', 1)],
    more: ['design', 'websites', 'video'] },
  design: {
    road: 'Every piece starts on one list and ends with a proof in front of you.',
    steps: [
      s('A list of every piece, who will hold it and where they will see it.', 'Tell us what you hand out, hang up and send today.', 1),
      s('Two or three versions of each piece, laid out together.', 'Pick the ones that work and mark up the rest.', 1),
      s('Print-ready files in the right size, plus templates your team can reuse.', 'Tell us who on your team will use them.'),
      s('A proof of the real thing before anything prints.', 'Check names, numbers and spelling, then say yes.', 1),
      s('Printing, signs, vehicle graphics and apparel delivered on set dates.', 'Okay each order before it is placed.', 1)],
    more: ['brand', 'social', 'websites'] },
  video: {
    road: 'Changes are easy on paper and hard after a shoot. So you see every scene first.',
    steps: [
      s('A short brief and the idea shown in words and pictures.', 'Tell us who will watch it, where, and what they should do next.', 1),
      s('A layout of every scene: what we see, what we hear and how long it runs.', 'Change anything while it is still on paper.', 1),
      s('Clips, voice and music matched up one scene at a time.', 'Show up for the shoot, or send us what you have.'),
      s('A full cut with captions, sound and brand checked.', 'Leave a note on the exact second it belongs to.', 1),
      s('Wide, upright and square versions. The files are yours.', 'Give a separate yes before anything is published.', 1)],
    more: ['social', 'digital-ads', 'websites'] },
  seo: {
    road: 'It starts with a dated reading of where you stand, and it ends with the same reading again.',
    steps: [
      s('A dated reading of Google, the map and AI answers, for you and your competitors.', 'Tell us the jobs you want more of and where you work.'),
      s('The topics, the pages, the site fixes, listings, links, reviews and plain facts for AI.', 'Move anything up, down or off the list.', 1),
      s('A batch of finished pages and fixes each month.', 'Answer the few questions only you can answer.'),
      s('Every claim laid out so you can check it fast.', 'Correct what is wrong. You know your work better than we do.', 1),
      s('The new reading beside the first one, and a clear list of what is next.', 'Look at the two side by side with us.')],
    more: ['websites', 'social', 'digital-ads'] },
  social: {
    road: 'You see a whole month at once, and it goes out only after your yes.',
    steps: [
      s('Who you want to reach, which channels, and the kinds of post worth repeating.', 'Tell us what customers ask and what you are proud of.', 1),
      s('The style, the templates and finished profile pages.', 'Say whether it looks like you.', 1),
      s('A full month laid out: every post, picture and caption.', 'Read it the way a customer would scroll it.'),
      s('One place to approve the month, or flag a single post.', 'Yes, no, or change this.', 1),
      s('Posts on schedule, with comments and messages checked a couple of times a day.', 'Okay the replies we draft.'),
      s('A plain report on what people liked and asked about.', 'Tell us what turned into real business.')],
    more: ['video', 'digital-ads', 'design'] },
  'digital-ads': {
    road: 'Everything is built and checked with the ads switched off. Your yes is what turns them on.',
    steps: [
      s('What success looks like, a tracking checklist, the follow-up plan and a look at competitors.', 'Tell us what a good customer is worth to you.', 1),
      s('Every ad, every version, who sees it and the page it lands on.', 'Approve the campaign as a whole or flag one ad.', 1),
      s('The campaign in the ad account, switched off, with every connection confirmed.', 'Give us access to the ad account. It stays yours.'),
      s('A start date, a daily spend and an account, all in one place.', 'One clear yes. Nothing spends before it.', 1),
      s('A daily check and a plain note with what we would change.', 'Decide on budget moves. We never move money without you.'),
      s('What we spent, what came in, and what we would do next.', 'Tell us which leads turned into work.')],
    more: ['leadgen', 'websites', 'video'] },
  nurture: {
    road: 'Only people who agreed to hear from you. Every message has a reason to go out and a rule that stops it.',
    steps: [
      s('Your list sorted into groups, with a goal for each one.', 'Tell us how people joined the list and how you like to sound.', 1),
      s('The whole program, message by message, with when it goes and what stops it.', 'Change any word that does not sound like you.', 1),
      s('Tests sent to our own inboxes and phones first.', 'Open the test on your phone.'),
      s('A clear send plan, and printed mailers when they fit.', 'Say which group and when. Print and postage need their own yes.', 1),
      s('Replies in front of a named person, and a count of who comes back.', 'Choose who on your team answers.')],
    more: ['crm', 'ai', 'social'] },
  outreach: {
    road: 'Slow on purpose at the start, so your messages land and sound like you.',
    steps: [
      s('Who to reach, the offer, the proof, and a short deck that lays it out.', 'Tell us about the best customer you ever had.', 1),
      s('Who is in, who is out, sample messages and how many go out a day.', 'Take off anyone you would rather call yourself.', 1),
      s('A separate address, warmed up slowly and tested on made-up prospects.', 'Tell us where replies should land.'),
      s('A first real batch, written and waiting, not sent.', 'Read them the way your prospects will.'),
      s('Messages rewritten until they sound like you.', 'Approve the voice. Nothing runs before that.', 1),
      s('Outreach every day, with good replies sorted and handed over.', 'Set the start date and the daily number, then take the calls.', 1)],
    more: ['crm', 'ai', 'leadgen'] },
  leadgen: {
    road: 'The ad, the page and the follow-up are one path. We test the whole thing before your money is on the line.',
    steps: [
      s('A plain description of a good lead, and an offer worth raising a hand for.', 'Tell us who wastes your time and who never does.', 1),
      s('The ad, the form and the page laid out as one path.', 'Walk it from the first click.', 1),
      s('One pretend lead run through every stop, with the campaign switched off.', 'Tell us who gets the alert.'),
      s('A start date, a daily spend and an account.', 'One yes turns it on.', 1),
      s('Instant alerts, a few sorting questions, and an owner for each lead.', 'Call them back while they still have the phone in their hand.'),
      s('Cost, lead quality, speed and sales, side by side.', 'Tell us which leads closed.')],
    more: ['digital-ads', 'crm', 'ai'] },
  crm: {
    road: 'We map how you already sell, then build around it. Then we make sure it gets used.',
    steps: [
      s('Your path from first call to paid, with the leaks marked.', 'Walk us through your last few sales, good and bad.', 1),
      s('Every stage, the calendar, the dashboard and what moves over from the old list.', 'Rename, add or cut stages until it matches how you talk.', 1),
      s('Clean contacts, and one made-up lead run all the way through.', 'Send us the lists you have, even the messy ones.'),
      s('Training on your real board and short how-to notes.', 'Bring the people who will use it every day.'),
      s('A switch-on date, everyone signed in, and a check on what gets used.', 'Say when, then tell us which step feels like a chore.', 1)],
    more: ['ai', 'outreach', 'nurture'] },
  ai: {
    road: 'Clear rules first, then practice, then real customers. A person can step in at any point.',
    steps: [
      s('A simple map of what is done by hand today and what is worth handing off.', 'Show us the work you repeat every day.', 1),
      s('Every step it takes, the exact words, and a list of things it must never do.', 'Add to the never list. It is the most important page.', 1),
      s('Practice conversations with made-up people, read by two separate reviewers.', 'Read the samples and mark what you would say differently.'),
      s('Alerts, one place to read conversations, and a pause button.', 'Choose who gets the alert when it needs a person.'),
      s('A close watch the first week and a tune-up every month.', 'One yes: when it starts, who it talks to, and what it must ask you first.', 1)],
    more: ['crm', 'outreach', 'nurture'] },
};
