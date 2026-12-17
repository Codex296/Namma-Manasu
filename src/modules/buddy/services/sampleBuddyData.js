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

// Bangalore Institute of Technology (BIT), K.R. Road, V.V. Puram, Bengaluru
export const CAMPUS_MAP_CONFIG = {
  collegeName: 'Bangalore Institute of Technology (BIT)',
  address: 'K.R. Road, V.V. Puram, Bengaluru, Karnataka 560004',
  center: [12.9550, 77.5743],
  zoom: 17,
  spots: [
    {
      id: 'spot-library',
      name: 'BIT Central Library',
      category: 'Library',
      description: 'Quiet study tables and reading area inside the main campus.',
      coords: [12.9552, 77.5741],
    },
    {
      id: 'spot-canteen',
      name: 'BIT Campus Canteen',
      category: 'Cafeteria',
      description: 'Open student seating for coffee, lunch, and relaxed conversations.',
      coords: [12.9547, 77.5745],
    },
    {
      id: 'spot-quad',
      name: 'Main Academic Block Courtyard',
      category: 'Academic',
      description: 'Common courtyard and benches between department blocks.',
      coords: [12.9551, 77.5746],
    },
    {
      id: 'spot-auditorium',
      name: 'Seminar & Auditorium Plaza',
      category: 'Activity Area',
      description: 'Open gathering area near the seminar hall and student clubs.',
      coords: [12.9549, 77.5739],
    },
    {
      id: 'spot-gate',
      name: 'K.R. Road Main Entrance',
      category: 'Public Spot',
      description: 'Well-lit, busy public campus entrance on K.R. Road.',
      coords: [12.9554, 77.5743],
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
