export type VictoryCategory = 'Strength' | 'Pure Joy' | 'Goals' | 'Peace';

export interface VictoryItem {
  id: string;
  title: string;
  note: string;
  category: VictoryCategory;
  dateLabel: string;
  cheers: number;
  reply: string;
}

export interface OpenWhenEnvelope {
  id: string;
  index: string;
  trigger: string;
  subtitle: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
}

export interface PromisePillar {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const IMAGES = {
  heroSunlit: '/src/assets/images/hero_pink_lavender_morning_1795800982968.jpg',
  strengthBloom: '/src/assets/images/card_pink_rose_strength_1795800982467.jpg',
  keepsakeTable: '/src/assets/images/card_lavender_keepsake_1795800982845.jpg',
  quietHorizon: '/src/assets/images/card_pink_purple_horizon_1795800983421.jpg',
} as const;

export const ORIGINAL_VERBATIM_MESSAGE =
  "Hey, I know for you and me this is kind of a break, like you can't find time to talk or spend with me, but I didn't think or see it like that... I want you to succeed in your life, you need to things enjoy in your life, and I want you to transform as the most strongest girl, find happiness in every small milestone you achieve and I need to get you as the best gift and most valuable gift of my life... And don't forget, I'll be supporting you in each and every milestone you achieve and I'm the first person to celebrate your every victory, no matter how small.";

export const LETTER_STANZAS = [
  {
    id: 'stanza-1',
    text: "Hey, I know for you and me this feels like a kind of break — the busy days where you can't find time to talk or spend moments with me. I wanted to make this quiet place for you so you know, without a single doubt, that I never think or see it like that.",
    marginIndex: 'Note I',
    marginTitle: 'On quiet days',
    marginText: 'Silence between busy schedules is never distance to me. Take the time your life asks of you without carrying guilt.',
  },
  {
    id: 'stanza-2',
    text: "I want you to succeed in your life. You deserve to genuinely enjoy the things in your life, to chase what lights you up, and to transform into the strongest girl — steady, radiant, and proud of who you are becoming.",
    marginIndex: 'Note II',
    marginTitle: 'On your strength',
    marginText: 'Watching you grow into yourself is never something that takes you away from me — it is something I deeply admire.',
  },
  {
    id: 'stanza-3',
    text: "Find happiness in every small milestone you achieve. You are the best gift and the most valuable gift of my life, and holding space for your happiness and growth means more to me than anything rushed.",
    marginIndex: 'Note III',
    marginTitle: 'What you mean',
    marginText: 'Rare people deserve patient, wholehearted support — never pressure, only belief.',
  },
  {
    id: 'stanza-4',
    text: "And please don't forget: I will be supporting you in each and every milestone you achieve, and I will always be the very first person to celebrate your every victory — no matter how small.",
    marginIndex: 'Note IV',
    marginTitle: 'First in line',
    marginText: 'Big breakthroughs or tiny quiet steps — tell me when you are ready, and I will cheer louder than anyone.',
  },
];

export const REASSURANCE_STRIP = [
  {
    number: '01',
    label: 'Perspective',
    line: 'Never a break — a season for you to flourish',
  },
  {
    number: '02',
    label: 'My Wish for You',
    line: 'Grow into the strongest, happiest version of yourself',
  },
  {
    number: '03',
    label: 'What You Are to Me',
    line: 'The best and most valuable gift of my life',
  },
  {
    number: '04',
    label: 'Where I Stand',
    line: 'First in line to celebrate every victory, no matter how small',
  },
];

export const PROMISE_PILLARS: PromisePillar[] = [
  {
    index: '01.',
    title: 'Zero Guilt When Life Gets Busy',
    summary: 'Your focus is never something you need to apologize for.',
    detail:
      'When your schedule fills up and replies take longer, I never read it as drifting apart. I see someone building a life she deserves, and my respect for you only deepens.',
  },
  {
    index: '02.',
    title: 'Room to Genuinely Enjoy Your Life',
    summary: 'Success means little if you forget to savor the days along the way.',
    detail:
      'Take the slow coffee mornings, laugh with people who lift your spirit, explore new interests, and let yourself feel light. Seeing you truly happy is my quietest joy.',
  },
  {
    index: '03.',
    title: 'Becoming the Strongest Version of You',
    summary: 'Every challenge you walk through is shaping unshakeable grace.',
    detail:
      'Even on days when you doubt how far you have come, I can see the resilience in you. Keep rising at your own pace — steady, independent, and wholly yourself.',
  },
  {
    index: '04.',
    title: 'Front-Row Applause for Every Small Win',
    summary: 'Nothing that matters to you is ever too small to celebrate.',
    detail:
      'Whether it is a major breakthrough or simply getting through an exhausting afternoon with your head held high, I am always the first person cheering for you.',
  },
];

export const INITIAL_VICTORIES: VictoryItem[] = [
  {
    id: 'win-1',
    title: 'Showed up for myself even when the week felt overwhelming',
    note: 'Kept moving forward one quiet task at a time instead of giving up.',
    category: 'Strength',
    dateLabel: 'Starter Keepsake',
    cheers: 1,
    reply: 'That quiet grit is exactly why I believe in you so much. Always proud of you.',
  },
  {
    id: 'win-2',
    title: 'Took an unhurried moment to genuinely enjoy something I love',
    note: 'Allowed myself to smile and breathe without checking the clock.',
    category: 'Pure Joy',
    dateLabel: 'Starter Keepsake',
    cheers: 1,
    reply: 'You deserve every single minute of joy like this. Never stop making space for what makes you smile.',
  },
  {
    id: 'win-3',
    title: 'Completed a small step toward a bigger personal goal',
    note: 'Small progress still counts as real momentum.',
    category: 'Goals',
    dateLabel: 'Starter Keepsake',
    cheers: 1,
    reply: 'First in line to celebrate this step with you! Every grand chapter begins right here.',
  },
  {
    id: 'win-4',
    title: 'Protected my peace and rested when I needed to recharge',
    note: 'Reminded myself that rest is part of becoming stronger.',
    category: 'Peace',
    dateLabel: 'Starter Keepsake',
    cheers: 1,
    reply: 'Rest well and never feel guilty for taking care of yourself. I am always right here when you are ready.',
  },
];

export const CHEER_REPLIES: Record<VictoryCategory, string[]> = {
  Strength: [
    'Look at how strong you are becoming — quietly, steadily, unmistakably. I am cheering first for you.',
    'That took real courage, even if nobody else noticed. I noticed, and I am so proud of you.',
    'One more proof that you are transforming into the strongest girl I know.',
  ],
  'Pure Joy': [
    'Reading that you enjoyed this moment genuinely made my whole day brighter. More joy like this, always.',
    'You deserve a life overflowing with small, effortless happiness like this. Celebrating with you!',
    'Hold onto that feeling — seeing you truly enjoy your life is everything I wish for you.',
  ],
  Goals: [
    'First person in the front row clapping for this milestone! No step is ever too small to honor.',
    'Another brick laid toward the life you are building. I will be cheering at every milestone ahead.',
    'Celebrate this properly today — you earned every bit of this progress.',
  ],
  Peace: [
    'Choosing your peace is one of the wisest victories there is. So glad you gave yourself this moment.',
    'Take all the calm, unhurried time you need. Supporting you always, without pressure.',
    'A calm mind builds an extraordinary life. Quietly cheering for you right now.',
  ],
};

export const OPEN_WHEN_ENVELOPES: OpenWhenEnvelope[] = [
  {
    id: 'busy',
    index: '01',
    trigger: 'Open when you feel guilty for being too busy to talk',
    subtitle: 'A quiet reminder on packed days',
    salutation: 'Hey, take a deep breath first.',
    paragraphs: [
      'Please put down any guilt you are carrying about missed calls, late replies, or full weeks. I never keep score of minutes or messages, and I never see your busyness as a break between us.',
      'You are working on your future, living your days, and figuring things out — and I want nothing more than for you to have the freedom to focus on that without worrying that you are letting me down. You are not. Not even a little.',
      'Whenever you have a spare moment — tomorrow, next week, whenever life slows down — my support will be in the exact same place you left it: right here.',
    ],
    closing: 'Go focus on your day. I am still in your corner.',
  },
  {
    id: 'heavy',
    index: '02',
    trigger: 'Open when a day feels heavier than usual',
    subtitle: 'For the afternoons that test your patience',
    salutation: 'You do not have to carry everything effortlessly.',
    paragraphs: [
      'Becoming the strongest girl does not mean pretending hard days do not hurt. It means letting yourself pause, breathe, and still waking up knowing your own worth.',
      'Even if today felt messy or slow, it has not erased a single ounce of your progress. You are allowed to be tired, to step back for the evening, and to simply start fresh in the morning.',
      'If I could sit across from you right now, I would just listen, hand you something warm to drink, and remind you how remarkably capable you already are.',
    ],
    closing: 'One breath at a time. Tomorrow will meet you gentler.',
  },
  {
    id: 'milestone',
    index: '03',
    trigger: 'Open when you achieve something small (or huge)',
    subtitle: 'Your front-row applause is already waiting',
    salutation: 'I knew you could do it.',
    paragraphs: [
      'Before you immediately rush on to the next task on your list, stop right here for sixty seconds and let this victory actually sink in.',
      'Do not downplay it by calling it "just a small thing." Small milestones are the real architecture of a joyful, successful life — and I want you to taste happiness in every single one of them.',
      'Count me as the very first person celebrating you today. Add it to your Small Victories board above so you never forget how many wins you are quietly stacking.',
    ],
    closing: 'Always your first and loudest cheerleader.',
  },
  {
    id: 'valuable',
    index: '04',
    trigger: 'Open when you forget how valuable you are',
    subtitle: 'Something I never want you to doubt',
    salutation: 'Let me remind you plainly.',
    paragraphs: [
      'Sometimes when we are stretched thin trying to meet every expectation, we forget what we mean to the people who truly see us.',
      'You are not an afterthought, and you are not measured only by what you accomplish. Simply being who you are — your mind, your heart, the quiet grace you bring into the world — makes you the best and most valuable gift of my life.',
      'Never shrink yourself to make life easier for anyone else. Take up space, enjoy your days, succeed wildly, and remember you are deeply cherished through every chapter.',
    ],
    closing: 'Always valuable. Always supported.',
  },
];
