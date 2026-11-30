/**
 * NAMMA MANASU Design Tokens
 * Harmonious, warm, student-first palette & theme tokens
 */
export const PALETTE = {
  cream: '#FFF8F0',     // Warm cream background
  peach: '#F5D6C6',     // Soft peach secondary & card backgrounds
  terracotta: '#C87558',// Terracotta primary action & emotional warmth
  dustyRose: '#D99A9A', // Dusty rose delicate accents & grounding
  lavender: '#B8A6CC',  // Muted lavender calm reflections & night modes
  deepCocoa: '#45352F', // Deep cocoa high-contrast readable typography
  mutedSage: '#A9B9A0', // Muted sage nature, breath, healing & reassurance
};

export const BRAND = {
  name: 'NAMMA MANASU',
  tagline: 'A little more understood. A little less alone.',
  mission: 'A warm, safe, student-focused digital sanctuary providing free, immediate crisis connection, private emotional journaling, and evidence-backed wellbeing tools.',
  language: 'English only',
};

export const ARCHITECTURE_PILLARS = [
  {
    id: 'pillar-1',
    dev: 'Developer 1 (Crisis & Safe Response)',
    title: 'Crisis Support & Safe Lifelines',
    description: 'Immediate 1-tap verified helpline connections, emergency vs general triage, interactive safety plan generator, and grounding de-escalators with zero logins or paywalls.',
    route: 'crisis',
    color: 'terracotta',
  },
  {
    id: 'pillar-2',
    dev: 'Developer 2 (Reflective Wellbeing)',
    title: 'Emotional Check-In & Journaling',
    description: '100% private client-side mood tracking, student-specific guided prompts, shoulder-surfing privacy shield, and gentle self-compassion insights.',
    route: 'journal',
    color: 'lavender',
  },
  {
    id: 'pillar-3',
    dev: 'Developer 3 (Somatic & Mindful Tools)',
    title: 'Student Wellbeing & Focus Toolkit',
    description: 'Interactive box breathing, 5-4-3-2-1 sensory grounding, ambient procedural audio soundscapes, and mindful study pomodoro timer.',
    route: 'tools',
    color: 'sage',
  },
  {
    id: 'pillar-4',
    dev: 'Developer 4 (Knowledge & Stories)',
    title: 'Verified Helplines & Student Voices',
    description: 'Official directory of verified crisis lines with verification timestamps, demystified call guides, and honest student lived-experience stories.',
    route: 'resources',
    color: 'dustyRose',
  },
];
