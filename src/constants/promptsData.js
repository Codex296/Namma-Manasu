/**
 * Guided Reflection Prompts & Emotional Datasets
 * Designed for private, student-centric self-check-ins.
 */

export const MOOD_LEVELS = [
  {
    score: 1,
    label: 'Deeply Overwhelmed',
    emoji: '🌧️',
    description: 'Carrying heavy emotional weight, exhausted, or in crisis.',
    color: '#D99A9A', // dusty rose
    recommendedPath: 'crisis',
  },
  {
    score: 2,
    label: 'Struggling & Anxious',
    emoji: '☁️',
    description: 'Nervous, tense, overthinking, or emotionally drained.',
    color: '#ECC0A9',
    recommendedPath: 'tools',
  },
  {
    score: 3,
    label: 'Getting By / Fragile',
    emoji: '⛅',
    description: 'Holding it together, but energy is limited.',
    color: '#F5D6C6', // soft peach
    recommendedPath: 'journal',
  },
  {
    score: 4,
    label: 'Gently Balanced',
    emoji: '🌤️',
    description: 'Mind feels steady, ready to focus or reflect.',
    color: '#A9B9A0', // muted sage
    recommendedPath: 'tools',
  },
  {
    score: 5,
    label: 'Peaceful & Grounded',
    emoji: '☀️',
    description: 'Feeling present, grateful, or in flow.',
    color: '#C87558', // terracotta
    recommendedPath: 'journal',
  },
];

export const EMOTIONAL_TAGS = [
  'Exam Panic',
  'Academic Burnout',
  'Loneliness',
  'Imposter Syndrome',
  'Family Pressure',
  'Relationship Strain',
  'Insomnia / Sleepless',
  'Feeling Like a Burden',
  'Numb / Detached',
  'Hopeful',
  'Grateful',
  'Quietly Peaceful',
];

export const PHYSICAL_SENSATIONS = [
  'Chest Tightness',
  'Racing Heart',
  'Tense Shoulders / Neck',
  'Stomach Knot',
  'Heavy Fatigue',
  'Restless Jitters',
  'Brain Fog',
  'Relaxed & Calm',
];

export const GUIDED_JOURNAL_PROMPTS = [
  {
    id: 'burnout-release',
    title: 'Academic Pressure Release',
    category: 'Academic Stress',
    prompt: 'What is one expectation placed on you right now that feels impossibly heavy? If you could put down that weight for just 24 hours without any punishment, how would your chest feel?',
  },
  {
    id: 'untangle-grades',
    title: 'Untangling Worth from Grades',
    category: 'Self-Worth',
    prompt: 'List 3 qualities about yourself that have absolutely nothing to do with school, intelligence, or productivity. (e.g., your taste in music, how you comfort friends, your curiosity).',
  },
  {
    id: 'the-heavy-thought',
    title: 'Naming the Heavy Thought',
    category: 'Anxiety',
    prompt: 'What is the recurring worry playing on loop in your head right now? Write it out without judging yourself. Then write: "This is a thought, not a prophecy."',
  },
  {
    id: 'gentle-anchors',
    title: 'Three Gentle Anchors Today',
    category: 'Grounding',
    prompt: 'Name one warm sensory thing you felt today (a hot cup of tea, a soft blanket, a cool breeze), one kind word you heard, and one thing you survived this week.',
  },
  {
    id: 'letter-to-struggling-self',
    title: 'A Letter from Your Future Self',
    category: 'Compassion',
    prompt: 'Imagine yourself five years from now, happy and at peace. What would that version of you say to the student sitting in your chair right now?',
  },
];
