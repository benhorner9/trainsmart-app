/* Road to 5: the 8-week programme.
   Placeholders filled from Settings: {OF} {OS} online founding/standard price, {HF} {HS} hybrid founding/standard,
   {HI} what hybrid adds, {BOOK} booking link, {PAYO} {PAYH} payment links, {APP} client app link, {NAME} coach name.
   [Brackets] are for Ben to change by hand. */

var MENTORS = [
  { id: 'hormozi', name: 'Alex Hormozi', status: 'Active', best: 'Getting leads and building offers. Started out running gyms.',
    uses: 'Message everyone you know. The "Do you know anyone?" message. Raise your price every 5 clients.',
    free: '$100M Leads audiobook, free on his podcast The Game (Part 3: Warm Outreach)' },
  { id: 'goodman', name: 'Jonathan Goodman', status: 'Active', best: 'Taking trainers online. Founder of the Online Trainer Academy.',
    uses: 'A short 5-question interest form. Lead with help, not a pitch. Over-deliver to your first clients.',
    free: 'YouTube: "How to Get 1-5 New Online Training Clients in Just 7 Days"' },
  { id: 'syatt', name: 'Jordan Syatt & Mike Vacanti', status: 'Active', best: 'Building online coaching with content.',
    uses: 'Start before you feel ready. Useful content first. Over-deliver so clients refer.',
    free: 'Podcast: How To Become A Personal Trainer, "The Top 10 Ways To Get New Online Personal Training Clients"' },
  { id: 'hayley', name: 'Adam Hayley', status: 'Active', best: 'Moving gym-floor PTs online.',
    uses: 'Fix your biggest problem first. Honest offers. Clear beats viral.',
    free: 'The Content Capitalists podcast episode with Adam Hayley' },
  { id: 'velocity', name: 'Craig Rimmer & David Miller (Velocity)', status: 'Active', best: 'Getting in-person PTs fully booked.',
    uses: 'Post ideas from client questions. Follow up by voice note. Plan the client journey. Plan your perfect week.',
    free: 'The Velocity Podcast, episodes 69, 70 and 74' },
  { id: 'smith', name: 'James Smith', status: 'Active', best: 'Pricing mindset and blunt, honest content.',
    uses: 'Your price is a belief. Raise prices at milestones.',
    free: 'His interviews and podcast' },
  { id: 'mcgrath', name: 'Ste McGrath', status: 'Free advice only', best: 'DMs and 90-day packages.',
    uses: 'Give before you ask. Read the conversation. Sell 90-day packages.',
    free: 'Fit Founders podcast (his paid programme has poor reviews)' },
  { id: 'rayner', name: 'Jack Rayner', status: 'Removed', best: 'Online coaching business mentor.',
    uses: 'Nothing yet: too little free material to learn from.', free: 'Re-add him if he publishes more.' }
];

var SCRIPTS = [
  { id: 'warm_old', group: 'Messages', label: 'Message to an old client',
    text: "Hey [name], it's {NAME} from Trainsmart! Hope you've been keeping well.\n\nRandom one: I've started coaching people online. Your own strength programme and meal plan in my app, with me checking in every week, so you can train at your own gym or at home. There's a hybrid option too if you fancy the odd session back at Trainsmart.\n\nI'm opening 5 founding spots. Do you know anyone who'd be up for it? Or is it something you'd fancy yourself?" },
  { id: 'warm_friend', group: 'Messages', label: 'Message to a friend or contact',
    text: "Hey [name]! [One personal line, e.g. \"Hope the new job's going well.\"]\n\nRandom one: I've started coaching people online. Your own strength programme and meal plan in my app, with me checking in every week, so you can train anywhere. I'm opening 5 founding spots for busy people who want to get fit and strong in 12 weeks.\n\nDo you know anyone who'd be up for that? Or is it something you'd fancy yourself?" },
  { id: 'reply_yes', group: 'Replies', label: 'They\'re interested',
    text: "Amazing! Here's a link to book a free 20-minute call: {BOOK}\n\nIt's just a relaxed chat about your goals, no pressure." },
  { id: 'reply_someone', group: 'Replies', label: 'They know someone',
    text: "Legend, thank you! Could you send them my Instagram, or pop me their number and I'll drop them a message?" },
  { id: 'reply_no', group: 'Replies', label: 'Not for them',
    text: "No worries at all, thanks for getting back to me!" },
  { id: 'voice', group: 'Messages', label: 'Follow-up voice note (say this)',
    text: "Hey, it's {NAME}. Just following up on my message about online coaching. No pressure at all. If you or anyone you know wants a hand getting fit and strong this year, give me a shout." },
  { id: 'referral_current', group: 'Messages', label: 'Ask a current in-person client for a referral',
    text: "Random one: do you know anyone who'd love to train with me but can't get to the gym? I've opened a few online coaching spots." },
  { id: 'follower', group: 'Messages', label: 'Someone liked or commented on your post',
    text: "Hey [name], thanks for the like on my post! Are you training at the moment, or getting back into it?" },
  { id: 'follower_steps', group: 'Messages', label: 'Then, one message at a time',
    text: "1. Their goal: \"What would you love to achieve this year?\"\n2. What's stopped them: \"What's got in the way before?\"\n3. Give something free: \"I've got a free 20-minute home strength workout. Want me to send it over?\"\n4. Invite: \"Sounds like I could really help. Fancy a free 20-minute call this week?\"" },
  { id: 'call', group: 'Call', label: 'Your 20-minute call script',
    text: "1. Their goal (3 min): \"What made you want to chat? If we fast-forward 12 weeks, what would you love to have changed?\"\n\n2. Where they are now (4 min): \"What does your training and eating look like at the moment? Any injuries I should know about?\"\n\n3. Why now (3 min): \"What's got in the way before? What happens if nothing changes?\"\n\n4. How it works (5 min): share your screen and show the app. \"You'd get your own strength programme and meal plan in here, log your sessions, see your PBs and progress, and I check in every week.\"\n\n5. Options and price (5 min): say this, then stop talking and wait:\n\"There are two ways to do it. Online Coaching is £{OF} a month: everything through the app, with weekly check-ins. Hybrid is £{HF} a month: the same, plus {HI}. Those are founding prices for your first 3 months. Which sounds better for you?\"" },
  { id: 'think', group: 'Call', label: 'If they say "I need to think about it"',
    text: "Totally fair. What's the main thing you're weighing up?" },
  { id: 'welcome', group: 'Call', label: 'Welcome message (after they pay)',
    text: "Welcome aboard! Here's your private app link: {APP}\n\nYour plan will be in there within 24 hours. Have a look round and message me once you've logged in." },
  { id: 'testimonial', group: 'Clients', label: 'Ask for a testimonial',
    text: "Quick favour: could you send me 2-3 sentences on how the first few weeks have gone? What's changed for you? I'd love to share it (first name only, if you prefer)." },
  { id: 'referral_client', group: 'Clients', label: 'Ask an online client for a referral',
    text: "You've smashed it so far. If you know anyone who'd want the same, send them my way, and you'll get a free month when they join." },
  { id: 'pb', group: 'Clients', label: 'Client hit a PB or goal',
    text: "Just seen your [PB / step goal] come through. Brilliant work, that's the consistency paying off!" }
];

function S(id) { for (var i = 0; i < SCRIPTS.length; i++) { if (SCRIPTS[i].id === id) { return { label: SCRIPTS[i].label, text: SCRIPTS[i].text }; } } return null; }

var POWER = 'Power hour: send the "liked your post" message to 10 people who engaged with your posts, reply to every DM and comment, post 1 story, then spend 15 minutes liking and commenting on local people\'s posts.';

var WEEKS = [
  { n: 1, name: 'Set up your offer', goal: 'Your bio, interest form, payment links and a list of 50 names are ready. No selling yet.',
    days: [
      { d: 'Monday', mins: 30, steps: [
        { t: 'do', title: 'Block your hour', text: 'In your phone calendar, add "Online coaching hour" every weekday for the next 8 weeks. Pick a time before your first client.' },
        { t: 'do', title: 'Read this (1 minute)', text: 'James Smith set his first prices by copying other trainers, and calls it herd instinct. Ste McGrath says wanting to earn well is normal. Your price isn\'t a fact; it\'s a decision.', m: 'smith' },
        { t: 'do', title: 'Say this out loud 5 times', text: '"It\'s £{OF} a month."' },
        { t: 'do', title: 'Write it down', text: 'What\'s the most you think someone would pay for online coaching, and why?', inputs: [{ id: 'w1_price_belief', type: 'textarea', label: 'Your answer' }] },
        { t: 'post', screen: "10 years coaching. Here's what I've learned.", film: '3-4 clips of you coaching clients and lifting at Trainsmart, 3 seconds each.',
          caption: '10+ years coaching in Shadingfield. The biggest lesson? Consistency beats intensity, every time. Follow for no-nonsense training tips.' }
      ] },
      { d: 'Tuesday', mins: 40, steps: [
        { t: 'do', title: 'Find your old clients', text: 'Open your Hub and your phone. Look for people who trained with you before but don\'t now.' },
        { t: 'list', target: 25, title: 'Add 25 names to Contacts', text: 'Old clients first, then friends, family and old gym contacts. Leave out your current in-person clients: you\'ll ask them for referrals instead.', m: 'hormozi' },
        { t: 'story', text: 'A poll: "Gym or home workouts?"' }
      ] },
      { d: 'Wednesday', mins: 40, steps: [
        { t: 'list', target: 50, title: 'Add 25 more names (50 in total)', text: 'Still old clients first. Then anyone else you know who isn\'t a current client.' },
        { t: 'do', title: 'Star your best bets', text: 'In Contacts, tap the star next to anyone who lives too far to train at Trainsmart, or who you know wants to get fit. They get messaged first.' },
        { t: 'post', screen: '3 dumbbell moves for a full-body home workout.', film: 'You doing goblet squats, dumbbell rows and dumbbell presses, 5 seconds each.',
          caption: 'Save this for a busy day. 3 rounds of 10-12 reps of each, with 1 minute rest between rounds. Which one would you add?' },
        { t: 'story', text: 'A question box: "What\'s your biggest struggle with training?"' }
      ] },
      { d: 'Thursday', mins: 30, steps: [
        { t: 'do', title: 'Pick your person', text: 'Who are you mainly talking to online?', inputs: [{ id: 'w1_person', type: 'select', label: 'Your person', options: ['Busy adults aged 30-50', 'Hyrox beginners'] }] },
        { t: 'do', title: 'Save your one-liner', text: 'You\'ll use this in your bio and on calls (swap the words if you picked Hyrox).',
          copy: [{ label: 'One-liner', text: 'I help busy adults get fit, strong and confident in 12 weeks with strength training and a simple meal plan that fit around work and family.' }] },
        { t: 'do', title: 'Check your two online options', text: 'Online Coaching: your own strength programme and meal plan in the app, session logging, PBs and progress charts, a weekly check-in and message support. £{OF} a month for the first 5 clients, then £{OS}.\n\nOnline Hybrid Coaching: everything in Online Coaching, plus {HI}. £{HF} a month for the first 5 clients, then £{HS}.\n\nBoxing stays in person only. Change any of this in Settings.', m: 'hormozi', settings: true },
        { t: 'story', text: 'A 10-second clip of tonight\'s group session.' }
      ] },
      { d: 'Friday', mins: 45, steps: [
        { t: 'do', title: 'Change your Instagram bio', text: 'Copy this into your bio:',
          copy: [{ label: 'Bio', text: 'Strength & boxing coach | Trainsmart Gym, Shadingfield\nOnline & hybrid coaching: fit and strong in 12 weeks\n5 founding spots: DM "COACH"' }] },
        { t: 'do', title: 'Check your enquiry form', text: 'Make sure it asks these 5 questions (Jonathan Goodman\'s short interest form). Add any that are missing.', m: 'goodman',
          copy: [{ label: 'The 5 questions', text: "1. Your name and phone number or Instagram\n2. What's your main goal for the next 12 weeks?\n3. What's got in the way before?\n4. How many days a week can you train, and where (gym or home)?\n5. Would you like a free 20-minute call to see if coaching is right for you?" }] },
        { t: 'do', title: 'Set up your payment links', text: 'Make two monthly payment links with your bank or card payment app: one for Online (£{OF}) and one for Hybrid (£{HF}). Paste both into Settings.', settings: true },
        { t: 'do', title: 'Save your booking link', text: 'Paste the link people use to book a call into Settings, so it fills into your messages automatically.', settings: true },
        { t: 'post', screen: 'What online coaching with me actually looks like.', film: 'A screen recording scrolling through the app (use your test client).',
          caption: 'Your programme, meal plan, PBs and progress charts, all in one place, with me checking in every week. Something new is coming. Watch this space.' }
      ] },
      { d: 'Sunday check-in', mins: 10, steps: [
        { t: 'do', title: 'Is everything ready?', text: 'Bio changed, form checked, payment links and booking link in Settings, 50 names in Contacts.' },
        { t: 'do', title: 'Anything not done?', text: 'Write it here and finish it on Monday before starting Week 2.', inputs: [{ id: 'w1_todo', type: 'textarea', label: 'Still to do' }] }
      ] }
    ] },

  { n: 2, name: 'Warm launch', goal: '5 calls booked. You message 10 people a day from your Contacts, old clients first. This is the most important week.',
    days: [
      { d: 'Monday', mins: 30, steps: [
        { t: 'do', title: 'Record your follow-up voice note', text: 'Record it now and save it, so it\'s ready to send on Friday. Say this:', copy: [S('voice')], m: 'velocity' },
        { t: 'do', title: 'Read your 3 replies', text: 'You\'ll use these all week. They\'re also in the Scripts tab.', copy: [S('reply_yes'), S('reply_someone'), S('reply_no')] },
        { t: 'post', screen: "I'm opening 5 online coaching spots.", film: 'You talking to camera for 30 seconds: who it\'s for, the two options, and why only 5.',
          caption: "For the first time, I'm taking on 5 founding online clients. Your own strength programme and meal plan in my app, with weekly check-ins, so you can train anywhere. Local? There's a hybrid option with sessions at Trainsmart too. DM me \"COACH\" for the details." },
        { t: 'story', text: 'Share the Reel to your story with the text "DM COACH".' }
      ] },
      { d: 'Tuesday', mins: 40, steps: [
        { t: 'msg', n: 10, title: 'Message 10 people', text: 'Tap "Copy message", paste it into WhatsApp or Instagram, send it, then tap "Sent". Starred names and old clients come first.', m: 'hormozi' },
        { t: 'do', title: 'Reply to anyone who answers', text: 'Use your 3 replies (Scripts tab). Then update them in Contacts: Replied, Call booked or Not now.' },
        { t: 'story', text: 'A poll: "Would you try online coaching?" with the options "Yes" and "Tell me more".' }
      ] },
      { d: 'Wednesday', mins: 40, steps: [
        { t: 'msg', n: 10, title: 'Message the next 10 people', text: 'Same as yesterday: copy, send, tap "Sent".' },
        { t: 'do', title: 'Reply to everyone who answered', text: 'And update them in Contacts.' },
        { t: 'post', screen: "You don't need to train 6 days a week.", film: 'You talking to camera with 3 quick points: 3 good sessions beat 6 rushed ones, progress comes from a plan, and rest is when you get stronger.',
          caption: '3 sessions a week done properly beats 6 half-hearted ones. Want a plan that fits your week? DM me "COACH".' }
      ] },
      { d: 'Thursday', mins: 40, steps: [
        { t: 'msg', n: 10, title: 'Message the next 10 people', text: 'Copy, send, tap "Sent".' },
        { t: 'do', title: 'Ask 2 current in-person clients for a referral', text: 'Don\'t sell to them; just ask who they know. Say or send this:', copy: [S('referral_current')], m: 'hormozi' },
        { t: 'story', text: '"[Number] of my 5 online spots left. DM COACH" (use your real number).' }
      ] },
      { d: 'Friday', mins: 45, steps: [
        { t: 'msg', n: 10, title: 'Message the last 10 people', text: 'Copy, send, tap "Sent".' },
        { t: 'follow', title: 'Send your voice note', text: 'These people were messaged 3 or more days ago and haven\'t replied. Send each one your voice note, then tap "Followed up".', m: 'velocity' },
        { t: 'post', screen: "Here's what my online clients get.", film: 'Scroll through the app: programme, meal plan, PBs, progress chart.',
          caption: 'Your own strength programme and meal plan, your PBs and progress in one app, plus me checking in every week. 5 founding spots. DM me "COACH".' }
      ] },
      { d: 'Sunday check-in', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', text: 'Your target this week was 5 calls booked. Fewer is fine: Week 3 keeps messaging.',
          inputs: [{ id: 'w2_msgs', type: 'number', label: 'Messages sent' }, { id: 'w2_replies', type: 'number', label: 'Replies' }, { id: 'w2_calls', type: 'number', label: 'Calls booked' }] }
      ] }
    ] },

  { n: 3, name: 'Calls and first sign-ups', goal: '2 online clients. You run your calls, sign people up, and keep messaging.',
    days: [
      { d: 'Monday', mins: 40, steps: [
        { t: 'do', title: 'Read your call script out loud', text: 'Once, start to finish. It\'s also in the Scripts tab for your calls.', copy: [S('call'), S('think')] },
        { t: 'do', title: 'Practise it', text: 'Run through it with a friend, partner or client. 10 minutes.' },
        { t: 'msg', n: 10, title: 'Message 10 more people', text: 'Add new names to Contacts first if you run out (old clients, people your clients suggested).' },
        { t: 'post', screen: "Why you're not getting fitter (it's not effort).", film: 'You talking to camera with 3 points: no plan, no progression, nobody checking in.',
          caption: "Working hard isn't the problem. Working without a plan is. Want one built around your week? DM me \"COACH\"." }
      ] },
      { d: 'Tuesday', mins: 45, steps: [
        { t: 'do', title: 'Run today\'s calls', text: 'Use the script. After each call, update the person in Contacts.' },
        { t: 'do', title: 'Anyone who signs: onboard them', text: 'Send the payment link for their option, then this message. Set them up in the app within 24 hours.', copy: [S('welcome')], m: 'goodman' },
        { t: 'msg', n: 10, title: 'Message 10 more people', text: 'Copy, send, tap "Sent".' },
        { t: 'do', title: 'Ask one of tonight\'s group for a referral', copy: [S('referral_current')] }
      ] },
      { d: 'Wednesday', mins: 45, steps: [
        { t: 'do', title: 'Run today\'s calls', text: 'Then update Contacts.' },
        { t: 'do', title: 'Onboard anyone who signed', text: 'Payment link, welcome message, app set up within 24 hours.' },
        { t: 'post', screen: 'Why I started coaching.', film: 'You talking to camera for 30-45 seconds about how you got into training and why you love coaching.',
          caption: "10+ years in and I still love it. Now I'm coaching online too, so you can train with me from anywhere. DM me \"COACH\"." },
        { t: 'do', title: 'Reply to every DM and comment' }
      ] },
      { d: 'Thursday', mins: 45, steps: [
        { t: 'do', title: 'Run today\'s calls', text: 'Then update Contacts.' },
        { t: 'do', title: 'Onboard anyone who signed' },
        { t: 'msg', n: 10, title: 'Message 10 more people', text: 'Copy, send, tap "Sent".' },
        { t: 'do', title: 'Ask one of tonight\'s group for a referral', copy: [S('referral_current')] }
      ] },
      { d: 'Friday', mins: 45, steps: [
        { t: 'do', title: 'Run today\'s calls', text: 'Then update Contacts.' },
        { t: 'follow', title: 'Follow up with your voice note', text: 'Everyone who went quiet or said "I\'ll think about it".' },
        { t: 'post', screen: '[Client\'s first name] just hit a new PB.', film: 'Ask a client\'s permission first. Film their lift, plus 5 seconds of them celebrating.',
          caption: 'Proud of this one. [What they achieved, in one line]. This is what consistent training does. Want results like this? DM me "COACH".' }
      ] },
      { d: 'Sunday check-in', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', text: 'Your target was 2 online clients by now.',
          inputs: [{ id: 'w3_msgs', type: 'number', label: 'Messages sent' }, { id: 'w3_held', type: 'number', label: 'Calls held' }, { id: 'w3_clients', type: 'number', label: 'Clients signed' }] }
      ] }
    ] },

  { n: 4, name: 'Content that sells', goal: '3 online clients. Your posts now start conversations, and you message the people who engage with them.',
    days: [
      { d: 'Monday', mins: 45, steps: [
        { t: 'do', title: 'Make your free workout', text: 'Film yourself doing a 20-minute home strength workout (dumbbells or bodyweight), or write it in a Google Doc. Paste the link here.', m: 'syatt',
          inputs: [{ id: 'w4_freebie', type: 'text', label: 'Link to your free workout' }] },
        { t: 'do', title: 'Write 10 post ideas', text: 'Each one from a question a client has asked you this month.', m: 'velocity',
          inputs: [{ id: 'w4_ideas', type: 'textarea', label: 'Your 10 ideas' }] },
        { t: 'post', screen: 'A client asked me: [their question].', film: 'You answering it to camera in under 45 seconds.',
          caption: 'Great question, and loads of people wonder the same. Got a question about your training? Drop it below or DM me "COACH".' }
      ] },
      { d: 'Tuesday', mins: 40, steps: [
        { t: 'do', title: 'Message 10 people who liked or commented', text: 'Give before you ask: never pitch in the first message. Send this, then follow the 4 steps.', m: 'mcgrath', copy: [S('follower'), S('follower_steps')],
          inputs: [{ id: 'w4_tue_dms', type: 'number', label: 'How many did you send?' }] },
        { t: 'do', title: 'Run any calls and onboard anyone who signs' },
        { t: 'story', text: 'A question box: "Ask me anything about training".' }
      ] },
      { d: 'Wednesday', mins: 40, steps: [
        { t: 'do', title: 'Message 10 more people who engaged', copy: [S('follower')], inputs: [{ id: 'w4_wed_dms', type: 'number', label: 'How many did you send?' }] },
        { t: 'post', screen: '[X] weeks of coaching with [client\'s first name].', film: 'Ask permission first (no online client yet? Use an in-person client). Screenshots of their progress chart and PBs from the app, plus a clip of them training.',
          caption: '[Name] trains around a busy job, and look at the progress. Coaching works when it\'s built around your life. DM me "COACH".' }
      ] },
      { d: 'Thursday', mins: 40, steps: [
        { t: 'do', title: 'Message 10 more people who engaged', copy: [S('follower')], inputs: [{ id: 'w4_thu_dms', type: 'number', label: 'How many did you send?' }] },
        { t: 'story', text: 'Answer the questions from Tuesday\'s question box.' },
        { t: 'do', title: 'Run any calls and onboard anyone who signs' }
      ] },
      { d: 'Friday', mins: 40, steps: [
        { t: 'do', title: 'Reply to every DM and comment' },
        { t: 'post', screen: 'A week of coaching my online clients.', film: 'Quick clips: checking the app, writing feedback, recording a voice note, your own training.',
          caption: 'What online coaching looks like behind the scenes: weekly reviews, plan tweaks and lots of voice notes. A few founding spots left. DM me "COACH".' }
      ] },
      { d: 'Sunday check-in', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', text: 'Your target was 3 online clients by now.',
          inputs: [{ id: 'w4_msgs', type: 'number', label: 'Messages sent' }, { id: 'w4_convos', type: 'number', label: 'Conversations' }, { id: 'w4_calls', type: 'number', label: 'Calls' }, { id: 'w4_clients', type: 'number', label: 'Clients signed' }] }
      ] }
    ] },

  { n: 5, name: 'Outreach', goal: '4 online clients. Every day is the same power hour, plus a post on Monday, Wednesday and Friday.',
    days: [
      { d: 'Monday', mins: 60, steps: [
        { t: 'do', title: 'Power hour', text: POWER, copy: [S('follower')], m: 'mcgrath' },
        { t: 'story', text: 'A poll: "Lifting weights or cardio for fat loss?"' },
        { t: 'post', screen: 'Strength training does more for fat loss than you think.', film: 'You talking to camera with 3 points: muscle keeps your metabolism up, it shapes how you look, and you\'ll stick with something you enjoy.',
          caption: "Cardio has its place, but don't skip the weights. Want a plan that mixes both? DM me \"COACH\"." }
      ] },
      { d: 'Tuesday', mins: 60, steps: [
        { t: 'do', title: 'Power hour', text: POWER },
        { t: 'story', text: 'A clip from tonight\'s group session.' },
        { t: 'do', title: 'Run any calls and onboard anyone who signs' }
      ] },
      { d: 'Wednesday', mins: 60, steps: [
        { t: 'do', title: 'Power hour', text: POWER },
        { t: 'follow', title: 'Follow up every "maybe"', text: 'Send your voice note, then tap "Followed up".' },
        { t: 'post', screen: '15-minute dumbbell finisher. Save this.', film: 'You doing 5 moves (thrusters, renegade rows, reverse lunges, push-ups, dumbbell swings), 5 seconds each, with a timer on screen.',
          caption: '5 moves, 40 seconds on, 20 seconds off, 3 rounds. Tag someone who needs this. Want a full plan? DM me "COACH".' }
      ] },
      { d: 'Thursday', mins: 60, steps: [
        { t: 'do', title: 'Power hour', text: POWER },
        { t: 'story', text: 'A question box: "What\'s stopping you training consistently?"' },
        { t: 'do', title: 'Run any calls and onboard anyone who signs' }
      ] },
      { d: 'Friday', mins: 60, steps: [
        { t: 'do', title: 'Power hour', text: POWER },
        { t: 'post', screen: '[Number] founding online spots left.', film: 'You talking to camera: who it\'s for, the two options, and that the price goes up after these spots go.',
          caption: "Once these go, the price goes up to £{OS}. If you've been thinking about it, now's the time. DM me \"COACH\"." }
      ] },
      { d: 'Sunday check-in', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', inputs: [{ id: 'w5_msgs', type: 'number', label: 'Messages sent' }, { id: 'w5_convos', type: 'number', label: 'Conversations' }, { id: 'w5_calls', type: 'number', label: 'Calls' }, { id: 'w5_clients', type: 'number', label: 'Clients signed' }] },
        { t: 'do', title: 'Find your weak spot', text: 'Few conversations? Send more messages next week. Calls not signing? Practise the call script. Few calls booked? Ask for the call sooner.', m: 'hayley',
          inputs: [{ id: 'w5_fix', type: 'text', label: 'What you\'ll fix next week' }] }
      ] }
    ] },

  { n: 6, name: 'Proof and referrals', goal: '5 online clients. Your first clients\' results now do the selling, and they bring friends.',
    days: [
      { d: 'Monday', mins: 60, steps: [
        { t: 'do', title: 'Ask every online client for a testimonial', copy: [S('testimonial')], m: 'syatt' },
        { t: 'do', title: 'Power hour', text: POWER },
        { t: 'post', screen: 'What [client\'s first name] said after [X] weeks.', film: 'Ask permission first. Their testimonial as text on screen over a clip of them training.',
          caption: 'Messages like this are why I do it. Want to be next? DM me "COACH".' }
      ] },
      { d: 'Tuesday', mins: 60, steps: [
        { t: 'do', title: 'Power hour', text: POWER },
        { t: 'story', text: 'A client\'s PB or a screenshot of their progress chart (with permission).' },
        { t: 'do', title: 'Run any calls and onboard anyone who signs' }
      ] },
      { d: 'Wednesday', mins: 60, steps: [
        { t: 'do', title: 'Ask every online client for a referral', copy: [S('referral_client')], m: 'syatt' },
        { t: 'do', title: 'Power hour', text: POWER },
        { t: 'post', screen: 'What 6 weeks of online coaching looks like.', film: 'Week-by-week clips or screenshots: plan set up, first PB, weekly feedback, progress chart.',
          caption: 'No guesswork, a plan that fits your week, and someone checking in every week. DM me "COACH".' }
      ] },
      { d: 'Thursday', mins: 60, steps: [
        { t: 'do', title: 'Tell tonight\'s group about online and hybrid', text: 'Don\'t sell to them. Just ask who they know:', copy: [S('referral_current')] },
        { t: 'do', title: 'Power hour', text: POWER }
      ] },
      { d: 'Friday', mins: 60, steps: [
        { t: 'follow', title: 'Follow up every open conversation', text: 'Voice note, then tap "Followed up".' },
        { t: 'do', title: 'Book any final calls' },
        { t: 'post', screen: 'Last founding spot.', film: 'You talking to camera: "I\'ve got one founding online spot left. After that, the price goes up."',
          caption: 'Last one at the founding price. DM me "COACH" if you want it.' }
      ] },
      { d: 'Sunday check-in', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', text: 'Not at 5 yet? Keep doing the power hour alongside Week 7.',
          inputs: [{ id: 'w6_msgs', type: 'number', label: 'Messages sent' }, { id: 'w6_convos', type: 'number', label: 'Conversations' }, { id: 'w6_calls', type: 'number', label: 'Calls' }, { id: 'w6_clients', type: 'number', label: 'Clients signed' }] }
      ] }
    ] },

  { n: 7, name: 'Deliver and keep', goal: 'Every online client feels looked after, and your price goes up for new sign-ups. Keeping clients matters more than finding new ones.',
    days: [
      { d: 'Monday', mins: 45, steps: [
        { t: 'do', title: 'Review every online client', text: 'Open the app\'s review tab for each client and leave feedback on their week.', m: 'velocity' },
        { t: 'do', title: 'Send each client a voice note', text: 'One thing they did well, and one thing to focus on this week.' },
        { t: 'post', screen: 'PB week.', film: 'Clips or screenshots of this week\'s client PBs (with permission).',
          caption: 'Huge week for my clients, online and in the gym. This is what turning up does. DM me "COACH".' }
      ] },
      { d: 'Tuesday', mins: 30, steps: [
        { t: 'do', title: 'Save your 12-week review questions', text: 'You\'ll ask these on each client\'s review call in week 11.',
          copy: [{ label: 'Review questions', text: "1. What's changed for you since we started?\n2. What are you proudest of?\n3. What do you want the next 12 weeks to do for you?" }] },
        { t: 'do', title: 'Power hour', text: POWER }
      ] },
      { d: 'Wednesday', mins: 45, steps: [
        { t: 'do', title: 'Celebrate every PB and goal', text: 'Message every client who hit one this week:', copy: [S('pb')] },
        { t: 'do', title: 'Power hour', text: POWER },
        { t: 'post', screen: 'How to stay on track at the weekend.', film: 'You talking to camera with 3 tips: plan one session, keep your protein up, don\'t write off the week after one bad meal.',
          caption: "Weekends don't have to undo your week. Want help staying consistent? DM me \"COACH\"." }
      ] },
      { d: 'Thursday', mins: 30, steps: [
        { t: 'do', title: 'Collect any missing testimonials', copy: [S('testimonial')] },
        { t: 'do', title: 'Power hour', text: POWER }
      ] },
      { d: 'Friday', mins: 30, steps: [
        { t: 'do', title: 'Put your prices up', text: 'In Settings, change the founding prices to your standard prices (Online £{OS}, Hybrid £{HS}) for new sign-ups. Your founding clients keep their price. Update your payment links too.', m: 'hormozi', settings: true },
        { t: 'post', screen: 'Founding spots are full.', film: 'You talking to camera: thank you, and what\'s next.',
          caption: 'All 5 founding spots are taken. Thank you! The next intake is open for online and hybrid coaching. DM me "COACH" to get on the list.' }
      ] },
      { d: 'Sunday check-in', mins: 10, steps: [
        { t: 'do', title: 'Write your numbers', inputs: [{ id: 'w7_clients_total', type: 'number', label: 'Online clients now' }, { id: 'w7_testimonials', type: 'number', label: 'Testimonials collected' }] }
      ] }
    ] },

  { n: 8, name: 'Review and go again', goal: 'You know what worked, you\'ve picked one thing to improve, and you\'re ready to go again for your next 5 clients.',
    days: [
      { d: 'Monday', mins: 30, steps: [
        { t: 'do', title: 'Check your systems', text: 'Is each one set up and working? Booking links from your app. Monthly payment links with reminders in the Hub. Your enquiry form feeding the Hub. The Trainsmart app.', m: 'hayley',
          inputs: [{ id: 'w8_broken', type: 'textarea', label: 'Anything not working?' }] }
      ] },
      { d: 'Tuesday', mins: 30, steps: [
        { t: 'do', title: 'Plan your perfect week', text: 'Gym sessions, group classes, online coaching time, your daily hour, and time off. Then put it in your calendar as repeating blocks.', m: 'velocity',
          inputs: [{ id: 'w8_week', type: 'textarea', label: 'Your perfect week' }] }
      ] },
      { d: 'Wednesday', mins: 20, steps: [
        { t: 'do', title: 'Look at your numbers', text: 'Open the Numbers tab. Which step is weakest: messages, conversations, calls or sign-ups?' }
      ] },
      { d: 'Thursday', mins: 30, steps: [
        { t: 'do', title: 'Pick one thing to improve', text: 'Just one, for the next 8 weeks.', inputs: [{ id: 'w8_fix', type: 'text', label: 'Your one improvement' }] },
        { t: 'do', title: 'Fix anything from Monday that isn\'t working' }
      ] },
      { d: 'Friday', mins: 20, steps: [
        { t: 'post', screen: 'What I learned taking my coaching online.', film: 'You talking to camera with your 3 biggest lessons from the last 8 weeks.',
          caption: '8 weeks ago I had zero online clients. Now I\'ve got [number]. Next intake is open. DM me "COACH".' },
        { t: 'restart', title: 'Get ready to go again', text: 'When you tap the button, Weeks 2 to 7 are unticked so you can run them again with your new prices. Your contacts, numbers and notes are kept.' }
      ] },
      { d: 'Sunday check-in', mins: 5, steps: [
        { t: 'do', title: 'Celebrate', text: 'You\'ve built an online coaching business. Tomorrow, start Week 2 again with your new price and your one improvement.' }
      ] }
    ] }
];
