/**
 * Comprehensive Data for Student Lifestyle, Digital Wellbeing & Mental Health Awareness
 * NAMMA MANASU - Student Well-being Editorial & Clinical Review (Nov 2026)
 */

export const MICRO_LEARNING_CARDS = [
  {
    id: 'dopamine-reset',
    title: 'The 20-Minute Dopamine Reset',
    category: 'Digital Habit',
    icon: 'Sparkles',
    readTime: '90 sec read',
    hook: 'Why mindless scrolling leaves you feeling more exhausted than before you opened your phone.',
    insight: 'Social media algorithms generate intermittent variable rewards (likes, notifications, infinite feeds), which cause rapid spikes and subsequent crashes in tonic dopamine levels.',
    actionSteps: [
      'Put your phone screen-down in another room or out of arm reach for just 20 minutes.',
      'Engage in a zero-screen analog activity: wash your face with cool water, make a cup of warm tea, or look out the window.',
      'Notice the slight itch to check your phone—that is just a neurochemical craving wave. It naturally peaks and subsides in 4 to 6 minutes.',
    ],
    reminder: 'Rest is not something you earn after exhausting yourself; rest is the fuel that allows your mind to function.',
  },
  {
    id: 'sleep-memory',
    title: 'Why All-Nighters Sabotage Exam Memory',
    category: 'Cognitive Science',
    icon: 'Moon',
    readTime: '2 min read',
    hook: 'Staying up until 4:00 AM studying might feel productive, but neuroscience tells a very different story.',
    insight: 'During Slow-Wave Sleep (SWS) and REM sleep, the hippocampus replays memories and transfers them to the neocortex for long-term storage (memory consolidation). When you skip sleep, memory encoding drops by up to 40%.',
    actionSteps: [
      'Prioritize a non-negotiable 6 to 7 hour sleep window, even the night before a major exam.',
      'Study your hardest concepts 60-90 minutes before sleeping; sleep actively hardwires those neural connections.',
      'If time is short, a 90-minute full-cycle nap is dramatically more effective for recall than 90 minutes of blurry, panicked cramming.',
    ],
    reminder: 'An awake brain operating at 70% preparation will outperform an exhausted brain operating at 100% preparation every time.',
  },
  {
    id: 'burnout-vs-depression',
    title: 'Burnout vs. Clinical Depression: Spotting the Difference',
    category: 'Mental Health Awareness',
    icon: 'Heart',
    readTime: '2 min read',
    hook: 'Are you just deeply drained from coursework, or are you experiencing something more profound?',
    insight: 'While academic burnout is situational (exhaustion tied specifically to study demands, feeling depleted, cynicism toward coursework), clinical depression is pervasive (a persistent loss of pleasure in things you love, feelings of worthlessness, or thoughts of suicide that persist even during semester breaks).',
    actionSteps: [
      'Notice if rest restores you: with burnout, taking a 3-day complete break noticeably lifts mental heaviness.',
      'If feelings of emptiness, severe hopelessness, or inability to feel joy persist across weeks regardless of workload, reach out to a professional counselor or call Tele-MANAS (14416).',
      'Both conditions are valid, biological, and deserve gentle care—never minimize your suffering as "just laziness."',
    ],
    reminder: 'You do not have to wait until you are completely broken before you are allowed to ask for help.',
  },
  {
    id: 'multitasking-myth',
    title: 'The Dangerous Myth of "Multitasking"',
    category: 'Focus & Attention',
    icon: 'Layers',
    readTime: '90 sec read',
    hook: 'Watching lecture videos while replying to WhatsApp and checking assignment portals isn’t multitasking—it’s cognitive thrashing.',
    insight: 'The human prefrontal cortex cannot process two attention-demanding cognitive tasks simultaneously. What feels like multitasking is actually rapid "task-switching," which incurs an attention residue cost that drains brain glucose and spikes cortisol.',
    actionSteps: [
      'Adopt "Single-Tasking Sprints": close all browser tabs except the single assignment you are actively writing.',
      'Keep a "Brain Dump" scrap paper beside your keyboard. When a stray thought strikes ("need to message Rahul"), write it on paper instead of switching browser tabs.',
      'Notice how much calmer your chest feels when you let your brain do only one thing at a time.',
    ],
    reminder: 'Speed comes from calm, uninterrupted focus, not from frantic juggling.',
  },
  {
    id: 'boundaries-study-groups',
    title: 'Setting Healthy Boundaries with Overbearing Peers',
    category: 'Relationships',
    icon: 'Shield',
    readTime: '2 min read',
    hook: 'Hostel and WhatsApp study groups often become echo chambers of panic, comparative misery, and constant interruptions.',
    insight: 'Emotional contagion is real. When peers constantly post panicked updates ("Have you finished Chapter 9 yet?!"), our nervous system unconsciously mimics their hypervigilance.',
    actionSteps: [
      'Mute all college academic WhatsApp groups by default. Check them once or twice at scheduled hours, not as push notifications.',
      'Practice compassionate directness: "I’m in deep focus mode until 6 PM today. Let’s catch up over chai this evening!"',
      'You are allowed to step away from conversations where peers trade competitive panic or talk about self-sacrifice.',
    ],
    reminder: 'Protecting your mental peace is not selfish; it is the prerequisite for being a supportive friend.',
  },
  {
    id: 'physiological-sigh-detail',
    title: 'The Physiological Sigh: The Brain’s Built-in Brake',
    category: 'Somatic Health',
    icon: 'Wind',
    readTime: '90 sec read',
    hook: 'The fastest, scientifically validated way to reduce autonomic nervous system arousal in real time.',
    insight: 'Discovered by physiologists in the 1930s and researched deeply at Stanford, double-inhales followed by an extended exhale pop open collapsed alveoli in the lungs, allowing accumulated carbon dioxide to discharge rapidly and slowing the heart via the vagus nerve.',
    actionSteps: [
      'Take a deep inhale through your nose to almost maximum lung capacity.',
      'Without exhaling, take a second quick sharp sip of air through your nose to fully inflate the lungs.',
      'Release all the air through your mouth in a slow, gentle, audible "whoosh" until your lungs are completely empty.',
      'Repeat 2 to 3 times whenever panic spikes in an exam hall or study room.',
    ],
    reminder: 'Your breath is the only part of your autonomic nervous system that you can consciously control.',
  },
];

export const SURVIVAL_TOOLKITS = [
  {
    id: 'exam-pressure',
    title: 'Exam Pressure & Acute Stress',
    subtitle: 'Practical tactics for when your brain freezes and panic takes over.',
    badge: 'Academics',
    color: 'terracotta',
    strategies: [
      {
        title: 'The 3-Pass Exam Hall Technique',
        description: 'When handed an exam paper, never start answering chronologically if feeling overwhelmed.',
        steps: [
          'Pass 1: Scan the paper and answer only questions you know with 100% certainty. This builds immediate cognitive confidence and activates memory recall.',
          'Pass 2: Tackle questions that require intermediate thought and calculation.',
          'Pass 3: Return to the hardest, most ambiguous questions with whatever time remains. Even partial steps earn marks without inducing early panic.',
        ],
      },
      {
        title: 'The Post-Exam Decompression Protocol',
        description: 'Avoid the toxic "post-exam answer key post-mortem" outside the examination hall.',
        steps: [
          'Hand your paper in, pack your bag, and walk directly out of the building.',
          'Politely excuse yourself from classmates debating question 4(b): "I am resetting my brain for the next one, let’s talk tomorrow."',
          'What is written on that paper is in the past. Analyzing errors immediately after does not change a single mark; it only exhausts your cognitive capacity for the next paper.',
        ],
      },
      {
        title: 'De-Catastrophizing the Worst-Case Scenario',
        description: 'When your mind screams "If I fail this, my life is ruined," challenge the cognitive distortion.',
        steps: [
          'Ask: "What is the worst realistic outcome?" (e.g. Taking a supplementary exam in the summer).',
          'Ask: "Have successful, happy human beings survived supplementary exams?" (Tens of thousands have, and went on to great careers).',
          'A grade is a measurement of how well you performed on one specific syllabus on one specific morning; it is not an autopsy of your worth as a human.',
        ],
      },
    ],
  },
  {
    id: 'burnout',
    title: 'Academic Burnout & Depletion',
    subtitle: 'How to recover when you have pushed past your biological limits.',
    badge: 'Burnout Recovery',
    color: 'lavender',
    strategies: [
      {
        title: 'The Minimum Viable Semester (MVS)',
        description: 'When running on 10% battery, stop attempting 100% perfection. Shift into conservation mode.',
        steps: [
          'Audit your coursework: what assignments carry 40% weight vs. 2% weight? Ruthlessly prioritize high-impact deliverables.',
          'Turn in "good enough" work. A submitted assignment that receives a passing mark is infinitely better than an unsubmitted masterpiece that cost you your health.',
          'Give yourself permission to do the bare minimum necessary to stay on track until your energy recovers.',
        ],
      },
      {
        title: 'Non-Negotiable Cognitive White Space',
        description: 'Your brain needs idle time to synthesize information and regulate mood.',
        steps: [
          'Schedule at least 45 consecutive minutes daily of zero-productivity time: no lectures, no textbooks, no podcasts, no screens.',
          'Lie down on your bed, listen to instrumental music or ambient rain, stare at the ceiling, or take a walk outside.',
          'When guilt whispers "You should be studying," respond: "Resting is part of my study protocol. Without it, my brain cannot retain data."',
        ],
      },
      {
        title: 'Physical Signs of Nervous System Exhaustion',
        description: 'Recognize the somatic warning lights before complete collapse.',
        steps: [
          'Digestive disturbances, acid reflux, or loss of appetite during study weeks.',
          'Frequent tension headaches, clenched jaw, or waking up feeling unrefreshed.',
          'Irritability over tiny trivialities (e.g., someone typing loudly in the room). Treat these as signals to slow down, not personal moral failures.',
        ],
      },
    ],
  },
  {
    id: 'relationships',
    title: 'Relationships, Cliques & Family Strain',
    subtitle: 'Protecting your emotional boundaries while living in close quarters.',
    badge: 'Social Life',
    color: 'peach',
    strategies: [
      {
        title: 'Navigating Hostel Roommate Friction',
        description: 'Living in small dorm rooms with different lifestyles and sleep schedules creates natural friction.',
        steps: [
          'Establish the "Neutral Space Agreement" early: agree on quiet hours (e.g. 11 PM to 7 AM) where overhead lights stay off and headphones are mandatory.',
          'Address small annoyances before they turn into bitter resentment: "Hey, I have an early lab tomorrow, mind if we switch to desk lamps?"',
          'Invest in high-density silicone earplugs and an eye mask; they are the single best investment for shared student accommodation.',
        ],
      },
      {
        title: 'Managing Parental Expectations & Guilt',
        description: 'When parents have sacrificed financial resources, academic pressure often feels like filial guilt.',
        steps: [
          'Recognize that parental anxiety often manifests as nagging or demands: they worry about your future because the world feels uncertain to them.',
          'Provide predictable proactive communication: call once a week at a scheduled time. When parents know when they will hear from you, their anxious mid-week check-ins drop.',
          'You can love and honor your parents without letting their anxieties dictate your nervous system’s minute-by-minute peace.',
        ],
      },
      {
        title: 'Handling a Breakup or Social Fallout During Exams',
        description: 'Emotional heartbreak during heavy exam preparation is agonizing.',
        steps: [
          'Compartmentalize in small blocks: "I will give myself 30 minutes from 5:00 to 5:30 PM to cry, write in my journal, and feel this grief completely. But from 2 to 4 PM, I will read these 10 pages."',
          'Do not reread past chat messages or scroll their social profiles late at night. Archive the chat thread temporarily.',
          'Lean on one safe peer or counselor who will listen without offering clichéd advice.',
        ],
      },
    ],
  },
  {
    id: 'loneliness',
    title: 'Hostel Loneliness & Social Isolation',
    subtitle: 'Rebuilding belonging when you feel completely invisible on campus.',
    badge: 'Belonging',
    color: 'rose',
    strategies: [
      {
        title: 'The Low-Pressure "Third Place"',
        description: 'You do not need to attend loud campus parties or perform charm to feel human connection.',
        steps: [
          'Find a neutral "third place" on or near campus: a quiet corner in the campus library, a shaded bench under a tree, or the morning tea stall.',
          'Simply being in the physical presence of other human beings working or enjoying their day gently signals safety to your social nervous system.',
          'Over weeks, familiar nod-and-smile micro-interactions naturally develop into organic friendships without social performance pressure.',
        ],
      },
      {
        title: 'Dismantling the "Everyone Else Has a Group" Illusion',
        description: 'Walking through campus, it looks like everyone has an inseparable friend group.',
        steps: [
          'Psychology calls this the "Spotlight Effect" combined with "Pluralistic Ignorance": we assume everyone else is confident, included, and thriving.',
          'In reality, surveys across universities show that over 65% of students report feeling profound loneliness and a lack of authentic connection.',
          'You are not defective, unlovable, or weird. You are simply in the middle of a massive life transition in a brand new environment.',
        ],
      },
      {
        title: 'Small Acts of Micro-Connection',
        description: 'Break isolation through low-stakes kindness.',
        steps: [
          'Offer a small genuine compliment to a classmate: "I really liked the question you asked in lecture today."',
          'Ask to share a table in a crowded student mess hall with a simple: "Is this seat free? Thank you."',
          'Connection is built through micro-moments of shared humanity, not grand charismatic gestures.',
        ],
      },
    ],
  },
  {
    id: 'sleep',
    title: 'Circadian Rhythm & Sleep Sanctuary',
    subtitle: 'Reclaiming deep rest in noisy, chaotic student environments.',
    badge: 'Physical Recovery',
    color: 'sage',
    strategies: [
      {
        title: 'The Hostel Sleep Sanctuary Setup',
        description: 'Optimizing your micro-environment when you cannot control roommate noise or hallway chaos.',
        steps: [
          'Use procedural background noise: soft rain or brown noise through comfortable earbuds masks sudden abrupt hallway noises (doors slamming, loud laughter).',
          'Keep your sleeping space cool and dark: use a soft breathable eye mask to block ambient laptop and hallway LED lights.',
          'Reserve your bed strictly for sleeping. Avoid studying, doing complex assignments, or eating on your mattress; condition your brain to associate the pillow with immediate neurological shutdown.',
        ],
      },
      {
        title: 'The 10-3-2-1 Evening Wind-Down Formula',
        description: 'A practical biological countdown for students with racing evening minds.',
        steps: [
          '10 Hours before bed: Cut off caffeine (coffee, energy drinks, strong tea) to let adenosine receptors clear.',
          '3 Hours before bed: Finish heavy, spicy meals so digestive work does not elevate core body temperature.',
          '2 Hours before bed: Conclude intense academic study and close heavy assignment tabs.',
          '1 Hour before bed: Put devices away or switch to warm night mode; do a 5-minute brain dump on paper of everything you need to do tomorrow.',
        ],
      },
      {
        title: 'The Bedtime Brain Dump Ritual',
        description: 'Why thoughts race when your head hits the pillow and how to empty them.',
        steps: [
          'When you lie in the dark, your brain shifts into default mode network (DMN), dredging up unfinished tasks, upcoming deadlines, and unresolved worries.',
          'Keep a small notepad and pencil on your bedside table. Write down every single task, worry, or to-do in messy bullet points.',
          'Close the notebook. Tell yourself: "This is safely written down on paper. My brain is relieved of the duty to hold it until tomorrow morning."',
        ],
      },
    ],
  },
];

export const DIGITAL_WELLBEING_GUIDES = [
  {
    platform: 'Android (Digital Wellbeing)',
    title: 'Native Android Focus & Distraction Protocol',
    steps: [
      'Enable Bedtime Mode / Wind Down: Settings > Digital Wellbeing > Bedtime Mode. Set it to activate at 11:00 PM. This turns your screen Grayscale (black and white), which removes the hyper-stimulating dopamine rewards of colorful app icons.',
      'Set App Timers: Put a 30-minute daily timer on Instagram, YouTube Shorts, or Reddit. When the timer expires, the app icon grays out for the rest of the day.',
      'Use Focus Mode: Select distracting apps (social media, games) and pause them during your study hours with one tap from your quick settings panel.',
    ],
  },
  {
    platform: 'Apple iOS (Screen Time & Focus)',
    title: 'Native iPhone Focus Filters & Downtime',
    steps: [
      'Set Up a "Study Focus": Settings > Focus > Add Custom "Study Focus". Allow notifications only from immediate family and emergency contacts; silence all college group chats.',
      'Turn on Grayscale Display: Settings > Accessibility > Display & Text Size > Color Filters > Grayscale. You can set a triple-click of the power button to toggle grayscale instantly.',
      'Scheduled Downtime: Settings > Screen Time > Downtime. Lock non-essential apps from 11:30 PM to 7:00 AM so late-night doomscrolling requires conscious friction to override.',
    ],
  },
  {
    platform: 'Laptop & Desktop Browsers',
    title: 'Browser Focus & Tab Cleanliness',
    steps: [
      'Install a free, open-source tab declutter or work profile: keep your "Study" window separate from your "Personal / Entertainment" window.',
      'Full-Screen Reading (F11): When reading an academic paper or textbook, enter full-screen mode to hide distracting bookmark bars, notification badges, and open tab counts.',
      'Bookmark NAMMA MANASU ambient soundscapes for easy 1-click calm while typing notes.',
    ],
  },
];

export const HEALTHY_DAILY_ROUTINES = [
  {
    time: 'Morning (07:00 - 08:30)',
    period: 'Morning Awakening & Circadian Anchoring',
    focus: 'Setting the biological clock without immediate adrenaline spikes.',
    steps: [
      'The 15-Minute Screen Delay: Avoid unlocking your phone for social media or messages during the first 15 minutes after waking up. Let your brain transition from theta to alpha waves naturally.',
      'Circadian Light Exposure: Open your hostel curtains or step outside for 5-10 minutes to let natural sunlight hit your eyes. This triggers a healthy morning cortisol surge and starts the 14-hour melatonin timer for tonight’s sleep.',
      'Hydration First: Drink 400-500ml of room temperature water before reaching for morning chai or coffee; your brain dehydrates overnight, causing morning brain fog.',
    ],
  },
  {
    time: 'Midday (12:30 - 14:00)',
    period: 'Hostel Nutrition & Cognitive Reset',
    focus: 'Fueling your brain without the dreaded afternoon post-lunch crash.',
    steps: [
      'Budget Brain Nutrition: Add a handful of roasted peanuts, soaked chana, or a seasonal banana to your hostel diet for steady glucose and magnesium.',
      'Avoid Blood Sugar Spikes: When eating refined carbs in the mess hall, eat your dal or vegetables first to slow glucose absorption and prevent the 3:00 PM sleepiness crash.',
      'The 10-Minute Sensory Reset: After lunch, sit quietly without looking at screens for 10 minutes. Let your eyes soften and your digestion activate.',
    ],
  },
  {
    time: 'Afternoon / Study Flow (15:00 - 18:30)',
    period: 'Deep Work & Structured Rest Intervals',
    focus: 'Sustainable study blocks that protect cognitive bandwidth.',
    steps: [
      'Work in 25-50 minute rhythmic blocks using the Mindful Focus Timer.',
      'Mandatory micro-breaks: stand up, roll shoulders, drink water, look into the distance (20-20-20 rule).',
      'If focus wanders repeatedly, do not force it: switch to low-cognitive tasks like organizing lecture notes, downloading readings, or reviewing flashcards.',
    ],
  },
  {
    time: 'Evening & Night (21:30 - 23:30)',
    period: 'Nervous System Decompression & Sleep Prep',
    focus: 'Shedding the day’s tension and signaling safety to the body.',
    steps: [
      'Academic Cut-Off Time: Stop active problem-solving at least 60 minutes before bed; problem-solving keeps your brain in analytical sympathetic arousal.',
      'Warm Water Wash: Wash your feet or face with warm water to initiate peripheral vasodilation, which lowers core body temperature for sleep onset.',
      'Bedtime Brain Dump & Breathing: Jot down tomorrow’s 3 priorities on paper, turn off overhead lights, and do 3 cycles of 4-7-8 breathing.',
    ],
  },
];

export const ANONYMIZED_PEER_STORIES = [
  {
    id: 'story-burnout-recovery',
    pseudonym: 'Kavya T.',
    institutionType: 'State Engineering College, 3rd Year',
    location: 'Karnataka',
    theme: 'Academic Burnout & Perfectionism',
    readTime: '3 min read',
    story: `I was the student who had to have an answer for everything in class. If my CGPA dropped from 9.2 to 8.8, I would spend the entire weekend locked in my room crying, convinced I was a failure to my parents.

By my 5th semester, the wheels fell off. I woke up one Tuesday morning and my limbs felt like lead weights. I stared at my alarm clock for two hours unable to move. I wasn't just tired; I was completely emotionally hollowed out. I couldn't look at a textbook without feeling sick to my stomach.

A senior at my hostel took me out for chai and told me something I will never forget: 'Kavya, a degree is something you hold in your hands. It is not who you are.'

I took two weeks of medical leave. I started walking in the evenings without my phone. I began using the Minimum Viable Semester strategy: focusing on passing and learning, rather than destroying myself for a 9.5. Today, my CGPA is 8.4, and for the first time in three years, I can actually laugh with my friends again.`,
    takeaway: 'Your grades will be a footnote on your resume in five years, but how you treat your mental and physical health will stay with you for life.',
  },
  {
    id: 'story-hostel-isolation',
    pseudonym: 'Arjun N.',
    institutionType: 'Central University (Hostel Resident)',
    location: 'Tamil Nadu',
    theme: 'Hostel Loneliness & Culture Shock',
    readTime: '3 min read',
    story: `Moving 800 kilometers from my hometown into a hostel room with two strangers was terrifying. Everyone seemed to already know each other, or speak the local language faster than I could understand.

For the first two months, I ate every single meal alone in the corner of the mess hall with my head down, staring at YouTube videos on my phone to pretend I was busy and didn't care. The loneliness felt like a physical ache in my throat.

One rainy evening, the hostel power went out. People were sitting on the corridor floor with candles. My roommate saw me sitting in the dark and said, 'Arjun, come sit outside with us, we’re sharing snacks.'

I hesitated, feeling like an awkward outsider, but I forced myself to walk out and sit down. We talked about how terrible the mess food was and how much we missed our mothers' cooking. That small conversation broke the dam. Today, those two roommates are my brothers. If you are sitting alone in your hostel room right now, please know that everyone else is just as anxious as you are.`,
    takeaway: 'Loneliness tricks you into believing you are the only one who feels awkward. One small moment of vulnerability can break the wall.',
  },
  {
    id: 'story-digital-detox',
    pseudonym: 'Meera R.',
    institutionType: 'Law Student, 2nd Year',
    location: 'Maharashtra',
    theme: 'Digital Addiction & Imposter Syndrome',
    readTime: '3 min read',
    story: `Law school is notoriously competitive, and LinkedIn made it ten times worse. Every time I opened my phone, classmates were announcing moot court victories, internships at prestigious law firms, and research papers.

I developed a compulsive habit of checking my phone every 4 minutes. My screen time was 7.5 hours a day—mostly spent doomscrolling while my case readings piled up on my desk. My chest was permanently tight.

I did an experiment: I put my phone on Grayscale mode and uninstalled social media apps from Monday to Friday. The first 48 hours were agonizing; I kept reaching for my pocket like a phantom limb.

By day 4, the fog lifted. I read 60 pages of contract law without a headache. I noticed the sound of the birds outside our library. I realized that 90% of my imposter syndrome wasn't coming from law school—it was coming from comparing my behind-the-scenes reality to other people's curated highlight reels.`,
    takeaway: 'When you step away from the digital comparison trap, you regain ownership of your actual life.',
  },
];
