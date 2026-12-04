/* Road to 5: the 8-week plan (round 1 runs 7 December to 31 January).
   One mentor: Jordan Syatt and Mike Vacanti. Help first, one honest offer, only talk to people who come to you.
   Placeholders filled from Settings: {OF} {OS} online founding/standard price, {HF} {HS} hybrid founding/standard,
   {HI} what hybrid adds, {HOPEN} when hybrid opens, {START} online start date, {BOOK} booking link,
   {PAY} payment link, {APP} client app link, {PLAN} free plan link, {FORM} waitlist form link, {NAME} coach name.
   [Brackets] are for Ben to change by hand. */

var MENTOR = {
  name: 'Jordan Syatt & Mike Vacanti',
  who: 'Coaches who built their own online coaching businesses and now teach other coaches to do the same, on their podcast How To Become A Personal Trainer.',
  rules: [
    'Help people for free, every day. Useful first, entertaining second.',
    'Make one honest offer, and mention it often.',
    'Only talk to people who come to you. No cold messages, no pushy sales.',
    'Start before you feel ready.',
    'Over-deliver for your first clients, so they tell their friends.'
  ],
  free: [
    'Their free manual: "30 Ways To Build A Successful Online Coaching Business" (link on their podcast pages)',
    'Podcast: How To Become A Personal Trainer, on Spotify, Apple Podcasts and YouTube'
  ]
};

var SCRIPTS = [
  { id: 'news', group: 'Your news (sent once)', label: 'News message to an old client or contact',
    text: "Hey [name], it's {NAME} from Trainsmart! Hope you've been keeping well.\n\nJust a quick bit of news: from {START} I'm coaching people online. Your own strength programme and meal plan in my app, with me checking in every week, so you can train at your own gym or at home.\n\nIf it's ever something you or anyone you know fancies, just give me a shout. No pressure at all. Have a great Christmas!" },
  { id: 'coach', group: 'Replies to people who get in touch', label: 'They commented or messaged "COACH"',
    text: "Hey [name], thanks for getting in touch! Here's how it works: you get your own strength programme and meal plan in my app, you log your sessions and see your progress, and I check in with you every week.\n\nIt's £{OF} a month as one of my 5 founding clients, starting {START}.\n\nWant to book a free 20-minute call to see if it's right for you? {BOOK}" },
  { id: 'plan', group: 'Replies to people who get in touch', label: 'They commented "PLAN" (free January plan)',
    text: "Hey [name], here's your free 4-week January plan: {PLAN}\n\nAre you training at the moment, or getting back into it?" },
  { id: 'story', group: 'Replies to people who get in touch', label: 'They replied to a story',
    text: "Thanks for replying! [Answer their question or comment properly.]\n\nWhat are you hoping to change this year?" },
  { id: 'waitlist', group: 'Replies to people who get in touch', label: 'They filled in your waitlist form',
    text: "Hey [name], thanks for joining the waitlist! I've had a read of your answers. Want to book a free 20-minute call so I can tell you how I'd help? {BOOK}" },
  { id: 'nudge', group: 'Replies to people who get in touch', label: 'One friendly nudge (only once, 3+ days after you last spoke)',
    text: "Hey [name], just checking in after our chat. No pressure at all. If you'd like to give it a go, I've still got a founding spot for {START}." },
  { id: 'no', group: 'Replies to people who get in touch', label: 'Not for them right now',
    text: "No worries at all, thanks for getting back to me! The offer's there whenever you're ready." },
  { id: 'share', group: 'Asking for help', label: 'Ask a current client to share your post',
    text: "Would you mind sharing my online coaching post to your story? It might help someone you know who can't get to the gym." },
  { id: 'call', group: 'Calls', label: 'Your 20-minute call script',
    text: "1. Their goal (3 min): \"What made you want to chat? If we fast-forward 12 weeks, what would you love to have changed?\"\n\n2. Where they are now (4 min): \"What does your training and eating look like at the moment? Any injuries I should know about?\"\n\n3. Why now (3 min): \"What's got in the way before? What happens if nothing changes?\"\n\n4. How it works (5 min): share your screen and show the app. \"You'd get your own strength programme and meal plan in here, log your sessions, see your PBs and progress, and I check in every week.\"\n\n5. Price and ask (5 min): say this, then stop talking and wait:\n\"It's £{OF} a month as one of my 5 founding clients, starting {START}. Want me to save you a spot?\"\n\nIf they're local and want sessions at Trainsmart too: \"Hybrid opens in {HOPEN}: the same online coaching plus {HI}, for £{HF} a month. I can put you down for that instead.\"" },
  { id: 'think', group: 'Calls', label: 'If they say "I need to think about it"',
    text: "Totally fair. What's the main thing you're weighing up?" },
  { id: 'welcome', group: 'Calls', label: 'Welcome message (after they pay)',
    text: "Welcome aboard! Here's your private app link: {APP}\n\nI'll have your plan in there before {START}. Have a look round and message me once you've logged in." },
  { id: 'day1', group: 'Your clients', label: 'Voice note the day before they start (say this)',
    text: "Tomorrow's day 1! Your plan's ready in the app. Do your first session whenever suits you, log it, and message me how it went. Really looking forward to this." },
  { id: 'testimonial', group: 'Your clients', label: 'Ask for a testimonial',
    text: "Quick favour: could you send me 2-3 sentences on how the first couple of weeks have gone? What's changed for you? I'd love to share it (first name only, if you prefer)." },
  { id: 'referral', group: 'Your clients', label: 'Ask an online client for a referral',
    text: "You've smashed it so far. If you know anyone who'd want the same, send them my way, and you'll get a free month when they join." },
  { id: 'pb', group: 'Your clients', label: 'Client hit a PB or goal',
    text: "Just seen your [PB / step goal] come through. Brilliant work, that's the consistency paying off!" }
];

function S(id) { for (var i = 0; i < SCRIPTS.length; i++) { if (SCRIPTS[i].id === id) { return { label: SCRIPTS[i].label, text: SCRIPTS[i].text }; } } return null; }

var INBOX_TEXT = 'Reply to everyone who commented, replied to a story, messaged you or joined the waitlist. Add each new person to People so nobody gets forgotten. Only reply; never message anyone who hasn\'t got in touch.';

var WEEKS = [
  { n: 1, name: 'Get set up', dates: '7-13 Dec', goal: 'Everything ready to launch next Monday: your offer, bio, waitlist form, free January plan and your old-client list.',
    days: [
      { d: 'Monday', date: '7 Dec', mins: 30, steps: [
        { t: 'do', title: 'Block your hour', text: 'In your phone calendar, add "Online coaching hour" every weekday until the end of January. Skip 24-27 December and 1 January: those are rest days.' },
        { t: 'do', title: 'Read how this works (1 minute)', text: 'Your mentors are Jordan Syatt and Mike Vacanti. Their way: help people for free, make one honest offer, and only talk to people who come to you. No cold messages, ever.\n\nYou\'ll post helpful things, people will get in touch, and you\'ll reply. That\'s the whole plan.', m: 1 },
        { t: 'do', title: 'Listen this week', text: 'On your drive or at the gym, listen to their podcast How To Become A Personal Trainer, episode "The Top 10 Ways To Get New Online Personal Training Clients (Part 1)".' },
        { t: 'post', screen: "10 years coaching. Here's what I've learned.", film: '3-4 clips of you coaching clients and lifting at Trainsmart, 3 seconds each.',
          caption: '10+ years coaching in Shadingfield. The biggest lesson? Consistency beats intensity, every time. Follow Trainsmart Gym for simple training tips that work.' }
      ] },
      { d: 'Tuesday', date: '8 Dec', mins: 30, steps: [
        { t: 'do', title: 'Check your offer', text: 'Online Coaching: your own strength programme and meal plan in the app, session logging, PBs and progress charts, a weekly check-in and message support. £{OF} a month for your first 5 clients, starting {START}. After that, £{OS}.\n\nHybrid Coaching opens in {HOPEN}: the same, plus {HI}, for £{HF} a month. That keeps January free of new in-person clients.\n\nBoxing stays in person only. Change anything in Settings.', settings: true },
        { t: 'do', title: 'Save your one-liner', text: 'You\'ll use this in your bio and on calls.',
          copy: [{ label: 'One-liner', text: 'I help busy adults get fit, strong and confident with strength training and a simple meal plan that fit around work and family.' }] },
        { t: 'story', text: 'A poll: "Gym or home workouts?"' }
      ] },
      { d: 'Wednesday', date: '9 Dec', mins: 40, steps: [
        { t: 'list', target: 20, title: 'Add your old clients to People', text: 'Everyone who trained with you before but doesn\'t now, plus any friends or contacts who\'d want to hear your news. Aim for 20 or more. Leave out current clients.' },
        { t: 'post', screen: '3 dumbbell moves for a full-body home workout.', film: 'You doing goblet squats, dumbbell rows and dumbbell presses, 5 seconds each.',
          caption: 'Save this for a busy day. 3 rounds of 10-12 reps of each, with 1 minute rest between rounds. Which one would you add?' }
      ] },
      { d: 'Thursday', date: '10 Dec', mins: 45, steps: [
        { t: 'do', title: 'Make your free January plan', text: 'A simple 4-week beginner strength plan: 3 sessions a week, with dumbbells or in a gym. Write it in a Google Doc (or build it from your Hub) and paste the link here and in Settings. People will ask for it by commenting "PLAN".', m: 1,
          inputs: [{ id: 'freeplan', type: 'text', label: 'Link to your free plan', setting: 'PLAN' }] },
        { t: 'do', title: 'Check your waitlist form', text: 'Use your enquiry form. Make sure it asks these 5 questions, then paste its link in Settings.', settings: true,
          copy: [{ label: 'The 5 questions', text: "1. Your name and phone number or Instagram\n2. What's your main goal for the next 12 weeks?\n3. What's got in the way before?\n4. How many days a week can you train, and where (gym or home)?\n5. Would you like a free 20-minute call to see if coaching is right for you?" }] },
        { t: 'story', text: 'A 10-second clip of tonight\'s group session.' }
      ] },
      { d: 'Friday', date: '11 Dec', mins: 45, steps: [
        { t: 'do', title: 'Change your Instagram bio', text: 'Copy this in, and put your waitlist form as your bio link:',
          copy: [{ label: 'Bio', text: 'Strength & boxing coach | Trainsmart Gym, Shadingfield\nOnline coaching from 4 January\nComment or DM "COACH" for details' }] },
        { t: 'do', title: 'Save your links', text: 'Make a £{OF} monthly payment link with your bank or card payment app. Paste it and your call booking link into Settings, so they fill into your replies automatically.', settings: true },
        { t: 'do', title: 'Optional: automatic replies', text: 'If you want, set up the free ManyChat plan so anyone who comments "COACH" or "PLAN" gets your reply automatically (the free plan covers 25 people a month). Or just reply by hand. Tick this either way.' },
        { t: 'post', screen: 'What online coaching with me actually looks like.', film: 'A screen recording scrolling through the app (use your test client).',
          caption: 'Your programme, meal plan, PBs and progress charts, all in one place, with me checking in every week. Something new is coming in January. Watch this space.' }
      ] },
      { d: 'Sunday check-in', date: '13 Dec', mins: 10, steps: [
        { t: 'do', title: 'Is everything ready?', text: 'Offer checked, bio changed, free plan made, waitlist form and links in Settings, old clients in People.' },
        { t: 'do', title: 'Anything not done?', text: 'Write it here and finish it on Monday morning before your launch post.', inputs: [{ id: 'w1_todo', type: 'textarea', label: 'Still to do' }] }
      ] }
    ] },

  { n: 2, name: 'Launch', dates: '14-20 Dec', goal: 'Tell people. Post your launch, send your old clients your news once, and reply to everyone who gets in touch.',
    days: [
      { d: 'Monday', date: '14 Dec', mins: 40, steps: [
        { t: 'post', screen: "I don't take new clients in January. Here's what I'm doing instead.", film: 'You talking to camera for 30-45 seconds: "I don\'t take on new in-person clients in January. But January is when most people want to start. So this year, for the first time, I\'m launching online coaching. Your own strength programme and meal plan in my app, with me checking in every week, so you can start in January from anywhere."',
          caption: 'Can\'t get a spot at Trainsmart, or live too far away? This is for you. 5 founding online spots, starting {START}. Comment or DM me "COACH".' },
        { t: 'story', text: 'Share the launch Reel to your story with the text "Comment or DM COACH".' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT, copy: [S('coach')] },
        { t: 'do', title: 'Listen this week', text: '"The Top 10 Ways To Get New Online Personal Training Clients (Part 2)".' }
      ] },
      { d: 'Tuesday', date: '15 Dec', mins: 40, steps: [
        { t: 'news', title: 'Send your news to your old clients', text: 'Send it once, to half of them today. It\'s news, not a sales pitch: no follow-ups. Tap "Copy", paste and send, then tap "Sent".', m: 1 },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'story', text: 'A question box: "What\'s your goal for January?" Everyone who answers has messaged you first, so reply to each one.' }
      ] },
      { d: 'Wednesday', date: '16 Dec', mins: 40, steps: [
        { t: 'post', screen: 'Want my free 4-week January strength plan?', film: 'You talking to camera for 20 seconds: who it\'s for, 3 sessions a week, dumbbells or gym. Then show the plan on your phone.',
          caption: 'Comment "PLAN" and I\'ll send it to you. Free, no catch. 3 sessions a week to start the year strong.', m: 1 },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT, copy: [S('plan')] }
      ] },
      { d: 'Thursday', date: '17 Dec', mins: 40, steps: [
        { t: 'news', title: 'Send your news to the rest of your old clients', text: 'Once each. Copy, send, tap "Sent".' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'do', title: 'Ask 2 current clients to share your launch post', text: 'They\'re not being sold to, just asked to share:', copy: [S('share')] }
      ] },
      { d: 'Friday', date: '18 Dec', mins: 45, steps: [
        { t: 'post', screen: "Here's what my online clients get.", film: 'Scroll through the app: programme, meal plan, PBs, progress chart.',
          caption: 'Your own strength programme and meal plan, your PBs and progress in one app, plus me checking in every week. 5 founding spots, starting {START}. Comment "COACH".' },
        { t: 'inbox', title: 'Reply to everyone, and send any nudges', text: INBOX_TEXT },
        { t: 'nudge', title: 'One friendly nudge', text: 'These people chatted with you but have gone quiet for 3+ days. Send each one nudge, once, then leave it.' }
      ] },
      { d: 'Sunday check-in', date: '20 Dec', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', inputs: [{ id: 'w2_in', type: 'number', label: 'People who got in touch' }, { id: 'w2_calls', type: 'number', label: 'Calls booked' }, { id: 'w2_clients', type: 'number', label: 'Clients signed' }] }
      ] }
    ] },

  { n: 3, name: 'Christmas week', dates: '21-27 Dec', goal: 'A light week. Run any calls Monday to Wednesday, post twice, then switch off for Christmas.',
    days: [
      { d: 'Monday', date: '21 Dec', mins: 40, steps: [
        { t: 'do', title: 'Read your call script', text: 'Read it out loud once before your first call. It\'s also in Scripts.', copy: [S('call'), S('think')] },
        { t: 'do', title: 'Run any calls booked today', text: 'Then update the person in People.' },
        { t: 'post', screen: 'How not to undo your progress over Christmas.', film: 'You talking to camera with 3 tips: keep moving every day, have protein with every meal, and enjoy Christmas Day without guilt.',
          caption: 'Christmas doesn\'t ruin progress. A whole month of "I\'ll start in January" does. Want a plan for January? Comment "COACH".' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT }
      ] },
      { d: 'Tuesday', date: '22 Dec', mins: 40, steps: [
        { t: 'do', title: 'Run any calls booked today' },
        { t: 'do', title: 'Anyone who signs: welcome them', text: 'Send your payment link, then this. You\'ll build their plan next week, ready for {START}.', copy: [S('welcome')], m: 1 },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT }
      ] },
      { d: 'Wednesday', date: '23 Dec', mins: 40, steps: [
        { t: 'post', screen: '20-minute Christmas week workout. Save this.', film: 'You doing 4 moves at home (squats, push-ups, reverse lunges, dumbbell rows), 5 seconds each, with a timer on screen.',
          caption: '4 moves, 5 rounds: 10 reps each, rest when you need it. Do it on Boxing Day and thank me later. Comment "PLAN" for my free January plan.' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'nudge', title: 'One friendly nudge', text: 'Anyone who chatted and went quiet: one nudge, then leave it.' }
      ] },
      { d: 'Christmas: 24-27 Dec', date: '', mins: 0, steps: [
        { t: 'do', title: 'Rest. Nothing to do.', text: 'Enjoy Christmas. Reply to messages only if you want to. Tick this when you\'re back on Monday.' }
      ] }
    ] },

  { n: 4, name: 'New Year', dates: '28 Dec-3 Jan', goal: 'The last push before your {START} start. Everyone who signs has their plan ready by Sunday.',
    days: [
      { d: 'Monday', date: '28 Dec', mins: 40, steps: [
        { t: 'post', screen: "Don't start January with a crash diet.", film: 'You talking to camera with 3 points: big cuts don\'t last, you lose strength, and you end up back where you started by February.',
          caption: 'Start with something you can keep doing in March. Want a plan built around your life? Comment "COACH".' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'do', title: 'Run any calls booked today' }
      ] },
      { d: 'Tuesday', date: '29 Dec', mins: 40, steps: [
        { t: 'do', title: 'Listen this week', text: '"How to Get More Online Coaching Clients (Part 1)".' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'do', title: 'Run any calls and welcome anyone who signs', copy: [S('welcome')] }
      ] },
      { d: 'Wednesday', date: '30 Dec', mins: 40, steps: [
        { t: 'post', screen: 'My 3 rules for a new year that actually sticks.', film: 'You talking to camera: train 3 times a week, eat protein at every meal, and track one thing (steps or sessions).',
          caption: 'Simple beats perfect. 5 founding online spots, starting {START}. Comment "COACH".' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'nudge', title: 'One friendly nudge', text: 'One nudge each, then leave it.' }
      ] },
      { d: 'Thursday', date: '31 Dec', mins: 20, steps: [
        { t: 'story', text: '"Last chance to start online coaching on {START}. Comment or DM COACH." (Only if you still have spots.)' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT }
      ] },
      { d: 'New Year\'s Day', date: '1 Jan', mins: 0, steps: [
        { t: 'do', title: 'Rest. Nothing to do.', text: 'Happy New Year. Tick this when you\'re back.' }
      ] },
      { d: 'Sunday: get ready', date: '3 Jan', mins: 60, steps: [
        { t: 'do', title: 'Build every new client\'s plan', text: 'Set each one up in the Hub and app so their programme and meal plan are ready to go.' },
        { t: 'do', title: 'Send each one a voice note', text: 'Say this:', copy: [S('day1')] },
        { t: 'do', title: 'Write your numbers', inputs: [{ id: 'w4_in', type: 'number', label: 'People who got in touch (since launch)' }, { id: 'w4_calls', type: 'number', label: 'Calls held' }, { id: 'w4_clients', type: 'number', label: 'Clients signed' }] }
      ] }
    ] },

  { n: 5, name: 'First week', dates: '4-10 Jan', goal: 'Your first online clients start. Look after them brilliantly, and keep replying to everyone who gets in touch.',
    days: [
      { d: 'Monday', date: '4 Jan', mins: 45, steps: [
        { t: 'do', title: 'Check every client has logged in', text: 'Message anyone who hasn\'t, to help them get in.' },
        { t: 'post', screen: 'Day 1 with my first online clients.', film: 'Quick clips: you checking the app, recording a voice note, your own training.',
          caption: 'Today my first online clients started. Proud of this one. A few founding spots are still open. Comment "COACH".' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT }
      ] },
      { d: 'Tuesday', date: '5 Jan', mins: 40, steps: [
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'do', title: 'Run any calls and welcome anyone who signs', copy: [S('welcome')] },
        { t: 'story', text: 'A question box: "What\'s your biggest training question for 2027?"' }
      ] },
      { d: 'Wednesday', date: '6 Jan', mins: 45, steps: [
        { t: 'do', title: 'Message every online client', text: 'A quick personal check-in: how did their first sessions go? In week 1, over-deliver.', m: 1 },
        { t: 'post', screen: 'A client asked me: [their question].', film: 'You answering it to camera in under 45 seconds (use a question from yesterday\'s question box).',
          caption: 'Great question, and loads of people wonder the same. Got a question about your training? Drop it below.' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT }
      ] },
      { d: 'Thursday', date: '7 Jan', mins: 30, steps: [
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'do', title: 'Run any calls booked today' }
      ] },
      { d: 'Friday', date: '8 Jan', mins: 45, steps: [
        { t: 'do', title: 'Review every client\'s week', text: 'Open the app\'s review tab for each client and leave feedback. Then send each one a voice note: one thing they did well, one thing to focus on next week.' },
        { t: 'post', screen: "Why you're not getting fitter (it's not effort).", film: 'You talking to camera with 3 points: no plan, no progression, nobody checking in.',
          caption: "Working hard isn't the problem. Working without a plan is. Want one built around your week? Comment \"COACH\"." },
        { t: 'nudge', title: 'One friendly nudge', text: 'One nudge each, then leave it.' }
      ] },
      { d: 'Sunday check-in', date: '10 Jan', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', inputs: [{ id: 'w5_in', type: 'number', label: 'People who got in touch this week' }, { id: 'w5_calls', type: 'number', label: 'Calls held' }, { id: 'w5_clients', type: 'number', label: 'Online clients now' }] }
      ] }
    ] },

  { n: 6, name: 'Proof', dates: '11-17 Jan', goal: 'Your clients\' first wins become your best posts, and they tell their friends.',
    days: [
      { d: 'Monday', date: '11 Jan', mins: 40, steps: [
        { t: 'do', title: 'Ask every online client for a testimonial', copy: [S('testimonial')], m: 1 },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT }
      ] },
      { d: 'Tuesday', date: '12 Jan', mins: 40, steps: [
        { t: 'post', screen: '[Client\'s first name]\'s first week.', film: 'Ask permission first. Screenshots of their logged sessions, PBs or progress from the app.',
          caption: '[Name] started online coaching last week and already [their win]. This is what a plan and a bit of accountability does. Comment "COACH".' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'do', title: 'Listen this week', text: '"Online Personal Training: 10 Things We Wish We Knew When We Started Online Coaching (Part 1)".' }
      ] },
      { d: 'Wednesday', date: '13 Jan', mins: 40, steps: [
        { t: 'do', title: 'Ask every online client for a referral', copy: [S('referral')], m: 1 },
        { t: 'post', screen: 'Strength training does more for fat loss than you think.', film: 'You talking to camera with 3 points: muscle keeps your metabolism up, it shapes how you look, and you\'ll stick with something you enjoy.',
          caption: "Cardio has its place, but don't skip the weights. Want a plan that mixes both? Comment \"COACH\"." },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT }
      ] },
      { d: 'Thursday', date: '14 Jan', mins: 30, steps: [
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'story', text: 'A client\'s progress chart or PB from the app (with permission).' }
      ] },
      { d: 'Friday', date: '15 Jan', mins: 45, steps: [
        { t: 'do', title: 'Review every client\'s week', text: 'Feedback in the review tab, plus a voice note each.' },
        { t: 'post', screen: 'What [client\'s first name] said after 2 weeks.', film: 'Their testimonial as text on screen over a clip of you coaching or training.',
          caption: 'Messages like this are why I do it. Want to be next? Comment "COACH".' },
        { t: 'nudge', title: 'One friendly nudge', text: 'One nudge each, then leave it.' }
      ] },
      { d: 'Sunday check-in', date: '17 Jan', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', inputs: [{ id: 'w6_in', type: 'number', label: 'People who got in touch this week' }, { id: 'w6_calls', type: 'number', label: 'Calls held' }, { id: 'w6_clients', type: 'number', label: 'Online clients now' }] }
      ] }
    ] },

  { n: 7, name: 'Fill the last spots', dates: '18-24 Jan', goal: 'Fill your last founding spots without chasing anyone.',
    days: [
      { d: 'Monday', date: '18 Jan', mins: 40, steps: [
        { t: 'post', screen: '15-minute dumbbell finisher. Save this.', film: 'You doing 5 moves (thrusters, renegade rows, reverse lunges, push-ups, dumbbell swings), 5 seconds each, with a timer on screen.',
          caption: '5 moves, 40 seconds on, 20 seconds off, 3 rounds. Tag someone who needs this. Want a full plan? Comment "COACH".' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT }
      ] },
      { d: 'Tuesday', date: '19 Jan', mins: 40, steps: [
        { t: 'do', title: 'Optional: a small paid boost', text: 'Boost your best post so far for £5 a day for 5 days, aimed at people aged 30-50 in the UK. It only puts your post in front of more people; it never messages anyone. Skip it if you\'d rather not. Tick this either way.' },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'do', title: 'Run any calls and welcome anyone who signs', copy: [S('welcome')] }
      ] },
      { d: 'Wednesday', date: '20 Jan', mins: 40, steps: [
        { t: 'do', title: 'Celebrate every client PB and goal', copy: [S('pb')] },
        { t: 'post', screen: 'A week of coaching my online clients.', film: 'Quick clips: checking the app, writing feedback, recording a voice note, your own training.',
          caption: 'What online coaching looks like behind the scenes: weekly reviews, plan tweaks and lots of voice notes. Comment "COACH" for the details.' },
        { t: 'nudge', title: 'One friendly nudge', text: 'One nudge each, then leave it.' }
      ] },
      { d: 'Thursday', date: '21 Jan', mins: 30, steps: [
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT },
        { t: 'do', title: 'Run any calls booked today' }
      ] },
      { d: 'Friday', date: '22 Jan', mins: 45, steps: [
        { t: 'do', title: 'Review every client\'s week', text: 'Feedback in the review tab, plus a voice note each.' },
        { t: 'post', screen: '[Number] founding online spots left.', film: 'You talking to camera: who it\'s for, what they get, and that the price goes up after these spots go. Use your real number.',
          caption: "Once these go, the price goes up to £{OS}. If you've been thinking about it, now's the time. Comment \"COACH\"." }
      ] },
      { d: 'Sunday check-in', date: '24 Jan', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', inputs: [{ id: 'w7_in', type: 'number', label: 'People who got in touch this week' }, { id: 'w7_calls', type: 'number', label: 'Calls held' }, { id: 'w7_clients', type: 'number', label: 'Online clients now' }] }
      ] }
    ] },

  { n: 8, name: 'Review and next intake', dates: '25-31 Jan', goal: 'Check what worked, set your new prices, and open your February intake with Hybrid.',
    days: [
      { d: 'Monday', date: '25 Jan', mins: 30, steps: [
        { t: 'do', title: 'Check your systems', text: 'Is each one working? Call booking links. Monthly payments with reminders in the Hub. Your waitlist form feeding the Hub. The Trainsmart app.',
          inputs: [{ id: 'w8_broken', type: 'textarea', label: 'Anything not working?' }] },
        { t: 'inbox', title: 'Reply to everyone who gets in touch', text: INBOX_TEXT }
      ] },
      { d: 'Tuesday', date: '26 Jan', mins: 30, steps: [
        { t: 'do', title: 'Look at your numbers', text: 'Open Progress. Not many people getting in touch? Post more helpful content and repeat your offer more often. Calls not signing? Practise the call script.' },
        { t: 'do', title: 'Pick one thing to improve', inputs: [{ id: 'w8_fix', type: 'text', label: 'Your one improvement for February' }] },
        { t: 'do', title: 'Read their free manual', text: '"30 Ways To Build A Successful Online Coaching Business" by Jordan Syatt and Mike Vacanti. Note 3 ideas to try.', inputs: [{ id: 'w8_ideas', type: 'textarea', label: 'Your 3 ideas' }] }
      ] },
      { d: 'Wednesday', date: '27 Jan', mins: 30, steps: [
        { t: 'do', title: 'Set your prices for February', text: 'If you\'ve signed 5, change the Online founding price to £{OS} in Settings and update your payment link. Your founding clients keep their price. Set up a Hybrid payment link too.', settings: true },
        { t: 'do', title: 'Plan your perfect week', text: 'Gym sessions, group classes, online coaching time, your daily hour, and time off. Put it in your calendar as repeating blocks.', inputs: [{ id: 'w8_week', type: 'textarea', label: 'Your perfect week' }] }
      ] },
      { d: 'Friday', date: '29 Jan', mins: 30, steps: [
        { t: 'post', screen: 'February intake: online and hybrid coaching.', film: 'You talking to camera: what January\'s clients achieved, and that Hybrid (online plus sessions at Trainsmart) now opens too.',
          caption: 'January\'s online clients smashed it. February spots are open for online and hybrid coaching. Comment "COACH".' },
        { t: 'restart', title: 'Get ready to go again', text: 'Tap the button to untick the Launch week and weeks 5-8, so you can run them again for February. The Christmas weeks stay ticked, and your people, numbers and notes are kept. Ignore the dates from here on: just follow the order.' }
      ] },
      { d: 'Sunday', date: '31 Jan', mins: 5, steps: [
        { t: 'do', title: 'Celebrate', text: 'You\'ve built an online coaching business. Tomorrow, start the next round with your new prices and your one improvement.' }
      ] }
    ] }
];
