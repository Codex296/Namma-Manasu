/**
 * Clearly Labeled Sample Data for Development Preview
 * In production, these are replaced by verified college students from Supabase/PostgreSQL.
 * Never presents sample profiles as real verified students.
 */

export const INTEREST_OPTIONS = [
  'Music',
  'Movies',
  'Books',
  'Gaming',
  'Sports',
  'Art',
  'Technology',
  'Photography',
  'Travelling',
  'Food',
  'Other interests',
];

export const BUDDY_TYPE_OPTIONS = [
  'Study buddy',
  'Someone to have conversations with',
  'Walking buddy',
  'Someone to attend college events with',
  'Hobby companion',
  'Someone to share everyday experiences with',
];

export const INTERACTION_STYLE_OPTIONS = [
  'Quiet companionship',
  'Casual conversations',
  'Deep conversations',
  'Group activities',
  'Studying together',
];

export const AVAILABILITY_OPTIONS = [
  'Weekdays',
  'Weekends',
  'Morning',
  'Afternoon',
  'Evening',
];

// Configurable campus map setup (approximate public campus locations, never live GPS)
export const CAMPUS_MAP_CONFIG = {
  center: [12.9716, 77.5946], // Configurable campus center coordinates
  zoom: 16,
  spots: [
    {
      id: 'spot-library',
      name: 'Central Campus Library',
      category: 'Library',
      description: 'Quiet study tables on the 2nd floor and reading lounge.',
      coords: [12.9722, 77.5941],
    },
    {
      id: 'spot-cafeteria',
      name: 'Main Student Cafeteria',
      category: 'Cafeteria',
      description: 'Casual tables for chai, lunch, and relaxed conversations.',
      coords: [12.9711, 77.5952],
    },
    {
      id: 'spot-academic',
      name: 'Main Academic Block Courtyard',
      category: 'Academic',
      description: 'Shaded benches between lecture halls.',
      coords: [12.9719, 77.5955],
    },
    {
      id: 'spot-activity',
      name: 'Student Activity Center',
      category: 'Activity Area',
      description: 'Club rooms, art corner, and indoor games area.',
      coords: [12.9708, 77.5938],
    },
    {
      id: 'spot-walkway',
      name: 'Campus Garden Walkway',
      category: 'Public Spot',
      description: 'Open public walking path popular for evening strolls.',
      coords: [12.9725, 77.5950],
    },
  ],
};

export const SAMPLE_BUDDY_PROFILES = [
  {
    id: 'sample-1',
    isSample: true,
    displayName: 'Aarav (Sample)',
    department: 'Computer Science',
    yearOfStudy: '3rd Year',
    shortIntro: 'Enjoy quiet library study sessions and evening walks after labs.',
    interests: ['Music', 'Technology', 'Books'],
    buddyTypes: ['Study buddy', 'Walking buddy'],
    interactionStyles: ['Quiet companionship', 'Studying together'],
    availability: ['Weekdays', 'Evening'],
    preferredSpotId: 'spot-library',
  },
  {
    id: 'sample-2',
    isSample: true,
    displayName: 'Diya (Sample)',
    department: 'Architecture & Design',
    yearOfStudy: '2nd Year',
    shortIntro: 'Always up for sketching at the courtyard or grabbing chai between studios.',
    interests: ['Art', 'Photography', 'Music', 'Food'],
    buddyTypes: ['Hobby companion', 'Someone to have conversations with'],
    interactionStyles: ['Casual conversations', 'Deep conversations'],
    availability: ['Weekdays', 'Afternoon', 'Weekends'],
    preferredSpotId: 'spot-cafeteria',
  },
  {
    id: 'sample-3',
    isSample: true,
    displayName: 'Kabir (Sample)',
    department: 'Mechanical Engineering',
    yearOfStudy: '4th Year',
    shortIntro: 'Looking for someone to attend campus cultural events with or play badminton.',
    interests: ['Sports', 'Movies', 'Travelling'],
    buddyTypes: ['Someone to attend college events with', 'Someone to share everyday experiences with'],
    interactionStyles: ['Group activities', 'Casual conversations'],
    availability: ['Weekends', 'Evening'],
    preferredSpotId: 'spot-activity',
  },
];
