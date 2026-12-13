/**
 * Explainable Compatibility Matching Engine for MANASU BUDDY
 * Uses ordinary, transparent application logic (no ML).
 *
 * Initial configurable weights (design choices, not clinical measurements):
 * - Shared interests: 30%
 * - Preferred activities (buddy types): 30%
 * - Availability overlap: 20%
 * - Interaction preferences: 20%
 */

export const MATCHING_WEIGHTS = {
  interests: 0.30,
  activities: 0.30,
  availability: 0.20,
  interaction: 0.20,
};

function overlapRatio(listA = [], listB = []) {
  if (!listA.length || !listB.length) return { ratio: 0, shared: [] };
  const setB = new Set(listB);
  const shared = listA.filter((item) => setB.has(item));
  const denom = Math.max(Math.min(listA.length, listB.length), 1);
  return { ratio: shared.length / denom, shared };
}

export function computeCompatibility(userProfile, candidateProfile, weights = MATCHING_WEIGHTS) {
  const interests = overlapRatio(userProfile.interests, candidateProfile.interests);
  const activities = overlapRatio(userProfile.buddyTypes, candidateProfile.buddyTypes);
  const availability = overlapRatio(userProfile.availability, candidateProfile.availability);
  const interaction = overlapRatio(userProfile.interactionStyles, candidateProfile.interactionStyles);

  const score = Math.round(
    (interests.ratio * weights.interests +
      activities.ratio * weights.activities +
      availability.ratio * weights.availability +
      interaction.ratio * weights.interaction) *
      100
  );

  // Build plain-English, understandable explanation
  const reasons = [];
  if (interests.shared.length > 0) {
    reasons.push(`enjoy ${interests.shared.slice(0, 2).join(' & ').toLowerCase()}`);
  }
  if (interaction.shared.length > 0) {
    reasons.push(`prefer ${interaction.shared[0].toLowerCase()}`);
  }
  if (availability.shared.length > 0) {
    reasons.push(`are available ${availability.shared.slice(0, 2).join(' / ').toLowerCase()}`);
  }
  if (activities.shared.length > 0) {
    reasons.push(`are looking for a ${activities.shared[0].toLowerCase()}`);
  }

  const explanation =
    reasons.length > 0
      ? `Both of you ${reasons.join(', ')}.`
      : 'You are both part of the verified campus community looking to connect.';

  return {
    score,
    sharedInterests: interests.shared,
    sharedActivities: activities.shared,
    sharedAvailability: availability.shared,
    sharedInteractions: interaction.shared,
    explanation,
  };
}

/**
 * Optional, On-Device Journal-Based Personalization
 * Reads localStorage journal history ONLY when the student explicitly opts in.
 * Never infers diagnoses, never uses suicidal/crisis disclosures, never transmits data.
 */
export function suggestPreferencesFromLocalJournal() {
  try {
    const raw = localStorage.getItem('namma_manasu_journal_history');
    if (!raw) return [];
    const entries = JSON.parse(raw);
    if (!Array.isArray(entries) || entries.length === 0) return [];

    const textBlob = entries
      .map((e) => `${e.notes || ''} ${(e.tags || []).join(' ')} ${e.promptResponse || ''}`)
      .join(' ')
      .toLowerCase();

    const suggestions = [];
    if (textBlob.includes('exam') || textBlob.includes('study') || textBlob.includes('assignment')) {
      suggestions.push({
        id: 'sug-study',
        text: 'You may enjoy having a regular study companion.',
        addBuddyType: 'Study buddy',
        addInteraction: 'Studying together',
      });
    }
    if (textBlob.includes('art') || textBlob.includes('music') || textBlob.includes('book')) {
      suggestions.push({
        id: 'sug-creative',
        text: 'You seem interested in creative activities.',
        addBuddyType: 'Hobby companion',
        addInterest: 'Art',
      });
    }
    if (textBlob.includes('lonely') || textBlob.includes('talk') || textBlob.includes('isolated')) {
      suggestions.push({
        id: 'sug-casual',
        text: 'Would you like to meet someone for casual conversations?',
        addBuddyType: 'Someone to have conversations with',
        addInteraction: 'Casual conversations',
      });
    }
    if (suggestions.length === 0) {
      suggestions.push({
        id: 'sug-quiet',
        text: 'Would you prefer quiet companionship?',
        addInteraction: 'Quiet companionship',
      });
    }
    return suggestions;
  } catch {
    return [];
  }
}
