/**
 * Student Mental Wellness Articles & Guides
 * Thoughtful, evidence-backed, compassionate resources designed for college and high-school realities.
 */

export const ARTICLE_TOPICS = [
  'All Guides',
  'Academic Pressure & Burnout',
  'Crisis & Safety',
  'Loneliness & Hostel Life',
  'Anxiety & Exam Stress',
  'Identity & Family Expectations',
];

export const ARTICLES_DATA = [
  {
    id: 'exam-panic-de-escalation',
    title: 'The Exam Season Survival Guide: When Your Mind Freezes Under Pressure',
    category: 'Anxiety & Exam Stress',
    readTime: '4 min read',
    publishedDate: 'November 2026',
    author: 'Student Well-being Editorial Board',
    summary: 'What happens physiologically when your brain enters fight-or-flight during exam prep, and 5 grounded somatic steps to reclaim your cognitive bandwidth.',
    content: `
### Why Your Brain Freezes Before Big Exams

Have you ever sat at your study desk at 2:00 AM, stared at an open textbook, and realized you haven’t absorbed a single word in the last 45 minutes? Or felt your heart pounding against your ribs before entering an exam hall?

This is not a lack of intelligence or discipline. It is an evolutionary stress response:
1. **The Amygdala Hijack:** When perceived threat (fear of failure, disappointing parents, losing a scholarship) spikes, your nervous system interprets it as physical danger.
2. **Cognitive Shutdown:** Blood flow diverts away from the prefrontal cortex (responsible for memory recall and logic) toward large muscle groups.

### 4 Immediate Somatic Anchors

- **The Physiological Sigh:** Inhale twice through the nose (one deep breath, followed by a quick top-off breath), then exhale slowly through the mouth. Two cycles immediately drop heart rate.
- **Cool Water on the Forehead:** Trigger the mammalian dive reflex by splashing cool water over your temples and eyes. This activates the vagus nerve.
- **De-escalate the Catastrophe:** Ask yourself: *"If the worst-case score happens, will I still be alive in 3 years? Can alternative paths open up?"* The answer is almost always yes.
- **The 20-Minute Cognitive Release:** Put down the pen. Stand up, shake out your arms, drink a glass of room-temperature water, and look at the furthest horizon outside your window.
    `,
    takeaways: [
      'Panic is a biological alarm, not a personal flaw or lack of preparation.',
      'Two physiological sighs can reset an overactive sympathetic nervous system in 30 seconds.',
      'Your worth as a human being is fundamentally separate from a percentage or rank.',
    ],
  },
  {
    id: 'navigating-academic-burnout',
    title: 'Untangling Your Self-Worth from Your Semester GPA',
    category: 'Academic Pressure & Burnout',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    author: 'Student Well-being Editorial Board',
    summary: 'When academic achievement becomes the sole measure of whether you feel worthy of love and rest, burnout is inevitable. Here is how to rebuild a kinder baseline.',
    content: `
### The Trap of the "Golden Child"

Many of us grew up learning that praise, approval, and affection were linked directly to report cards and competitive rankings. Over years, this conditioning turns into an exhausting internal voice: *"If I am not excelling, I am nothing."*

When academic exhaustion hits, we often react by pushing harder—drinking more caffeine, skipping meals, sacrificing sleep—which accelerates cognitive depletion.

### Signs of Deep Academic Burnout
- Feeling emotionally flat or cynical about subjects you used to find fascinating.
- Chronic physical fatigue that a full night of sleep doesn't fix.
- Persistent dread upon opening your email or university portal.
- Feeling like an imposter who is "about to be exposed."

### Cultivating Radical Self-Compassion
1. **Define Non-Negotiable Rest:** Rest is not a reward you earn after working yourself to collapse. Rest is a biological requirement to remain functional.
2. **Diversify Your Identity Portfolio:** If your entire identity is invested in one asset (grades), a dip in that asset wipes you out emotionally. Cultivate secondary anchors: your kindness to friends, your love for music, your creative hobbies.
3. **Speak to Yourself as You Would to a Younger Sibling:** Would you tell a struggling 15-year-old that they are worthless because of an exam grade? No. Give yourself that same grace.
    `,
    takeaways: [
      'Burnout is the body screaming for boundaries that our minds refuse to set.',
      'Rest is fuel, not a reward for suffering.',
      'Academic failure is an event in time, not a character definition.',
    ],
  },
  {
    id: 'how-to-help-a-friend-in-crisis',
    title: 'How to Support a Friend in Mental Crisis: What to Say and What to Avoid',
    category: 'Crisis & Safety',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    author: 'Crisis Triage Advisory',
    summary: 'A clear, compassionate guide on how to spot crisis signs, ask directly about suicide, listen without toxic positivity, and connect your peer to verified help.',
    content: `
### Spotting the Subtle Cues

Students experiencing overwhelming distress or suicidal ideation rarely shout for help. More often, they:
- Become uncharacteristically quiet, withdraw from WhatsApp groups or dorm rooms.
- Make offhand jokes like *"It would just be easier if I went to sleep and never woke up."*
- Express feelings of being an unbearable financial or emotional burden to their families.
- Give away cherished possessions or express a sense of finality.

### What to Say vs. What to Avoid

**Avoid Saying:**
- *"Look at everything you have to be grateful for!"* (Induces guilt)
- *"Cheer up, it’s not that bad. Think positive!"* (Invalidates real pain)
- *"Don’t do something stupid."* (Shames the person)

**Do Say:**
- *"I notice you’ve been carrying so much weight lately. I’m right here with you."*
- *"It’s okay to not be okay right now. You don’t have to pretend with me."*
- *"Are you having thoughts of wanting to end your life?"* (Asking this directly does NOT plant the idea in their head; it provides an enormous sense of relief that someone noticed).

### Actionable Next Steps
1. **Never Promise Total Secrecy:** If a friend’s life is in danger, explain: *"I care about you too much to keep this secret if it means losing you. Let's call Tele-MANAS (14416) or speak to the counselor together."*
2. **Stay Present:** Sit with them in silence if words fail. Physical presence is grounding.
3. **Offer Concrete Support:** Instead of *"Let me know if you need anything,"* offer: *"Can I bring you dinner tonight?"* or *"Can I sit in the room while you dial the helpline?"*
    `,
    takeaways: [
      'Asking directly about suicide saves lives and does not induce self-harm.',
      'Validation is 10 times more healing than unsolicited advice or forced positivity.',
      'You do not have to fix their life; you just have to help them bridge to verified support.',
    ],
  },
  {
    id: 'hostel-loneliness-isolation',
    title: 'Surviving the 4 Walls: Managing Loneliness in Hostels and Dorms',
    category: 'Loneliness & Hostel Life',
    readTime: '4 min read',
    publishedDate: 'November 2026',
    author: 'Student Well-being Editorial Board',
    summary: 'Moving away from home into a competitive hostel environment can create intense isolation. Practical routines to rebuild connection and emotional comfort.',
    content: `
### The Silent Crowd Paradox

You can be surrounded by 500 students in a mess hall or lecture theater and still feel like the loneliest person on earth.

When you transition into a university hostel:
- Familiar family safety nets vanish overnight.
- Everyone seems to project an image of confident ease, which amplifies feelings of inadequacy.
- Homesickness often masks as physical nausea or fatigue.

### Small Anchors of Connection

- **Create a Micro-Sanctuary in Your Room:** A warm blanket, photos from home, a string of fairy lights, or a calming scent can turn a sterile dorm room into a safe haven.
- **Low-Stakes Socialization:** You do not need to attend loud parties to make friends. Sitting quietly in the college library next to familiar faces, studying together in silence, or sharing chai at a campus tea stall builds steady belonging.
- **Acknowledge the Transition Shock:** Give yourself at least one full semester to adjust. You are building an entire independent life from scratch.
    `,
    takeaways: [
      'Loneliness in college is nearly universal, even if others hide it behind laughter.',
      'Small, low-pressure micro-connections are more sustainable than forced socializing.',
      'Your hostel room can be intentional space for rest, not just a holding cell.',
    ],
  },
  {
    id: 'navigating-family-expectations',
    title: 'Carrying Two Worlds: Navigating Family Expectations Without Losing Yourself',
    category: 'Identity & Family Expectations',
    readTime: '5 min read',
    publishedDate: 'December 2026',
    author: 'Student Well-being Editorial Board',
    summary: 'How to hold love and respect for your family alongside your own boundaries, career pace, and emotional reality—without drowning in guilt.',
    content: `
### When Love and Pressure Feel Tangled Together

For many students, family expectations are not cold or unkind—they are wrapped in sacrifice, pride, and worry. Parents and relatives may measure safety through specific degrees, high salaries, or constant academic perfection because that is the clearest path they know.

That can leave you feeling caught between two painful choices: disappoint the people who sacrificed for you, or quietly exhaust yourself trying to fit a script that does not match who you are.

### Common Signs You Are Carrying Too Much Expectation

- Feeling chronic guilt whenever you rest, say no, or take time for something you enjoy.
- Avoiding phone calls from home because you dread questions about grades, placements, or comparisons with cousins.
- Hiding struggles with anxiety or burnout so you do not "worry" or "let down" your parents.
- Feeling like your own interests, pace, or mental health only matter after everyone else is satisfied.

### Practical Ways to Create Breathing Room

1. **Separate Care from Agreement:** You can deeply appreciate your family's care and sacrifice while still recognizing that their timeline or career map may not fit your life.
2. **Use Gentle, Specific Boundaries:** Instead of debating your whole future in one tense call, set small boundaries: *"I am focusing on my semester work right now—can we talk about placement plans next month?"*
3. **Share What Is Safe, Keep What Needs Protection:** Not every family member is equipped to understand mental health struggles. It is okay to seek support from a campus counsellor, trusted friend, or helpline first.
4. **Drop the Comparison Loop:** Every student's path has different starting points, strengths, and invisible struggles. Someone else's milestone does not shrink your worth.
    `,
    takeaways: [
      'Respecting your family does not require erasing your own wellbeing or pace.',
      'Guilt often appears when you set a healthy boundary for the first time—it does not mean the boundary is wrong.',
      'You are allowed to seek confidential emotional support outside your family if conversations at home feel overwhelming.',
    ],
  },
];
