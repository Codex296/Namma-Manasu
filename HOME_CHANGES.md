# Homepage & First-Time User Experience Refinement Notes

## Scope & Isolation
All changes are strictly scoped to `src/modules/home/` so no shared files were overwritten:
- Updated: `src/modules/home/HomePage.jsx`
- Added: `src/modules/home/homeAnimations.css`
- Added: `src/modules/home/components/HeroSanctuary.jsx`
- Added: `src/modules/home/components/FirstTimeOrientation.jsx`
- Added: `src/modules/home/components/QuickAccessStrip.jsx`
- Added: `src/modules/home/components/WellbeingShowcase.jsx`
- Added: `src/modules/home/components/FeaturedGuidesAndStories.jsx`

Shared files left untouched: `src/App.jsx`, `src/index.css`, `tailwind.config.js`, `src/components/common/*`, `src/constants/*`, `src/modules/crisis/*`, `src/modules/journal/*`, `src/modules/lifestyle/*`, `src/modules/resources/*`, `src/modules/tools/*`, and `src/pages/*`.

---

## Implemented Homepage Improvements
1. **Hero & Emotional Warmth (`HeroSanctuary.jsx`)**:
   - Time-of-day supportive badge (morning, afternoon, evening, late night).
   - Clear primary CTAs (`onOpenCrisis`, `onNavigate('journal')`, `onNavigate('tools')`) plus a first-time visitor anchor (`#welcome-intro`).
   - Interactive Gentle Emotional Weather Check-In powered by `MOOD_LEVELS` (`src/constants/promptsData.js`) that maps each mood to a tailored non-diagnostic step and routes to `crisis`, `tools`, `journal`, or `lifestyle`.
2. **Welcoming Intro & Easy Navigation (`FirstTimeOrientation.jsx`)**:
   - In-page quick-jump bar (`#crisis-entry`, `#quick-access`, `#wellbeing-features`, `#articles-stories`, `#sanctuary-trust`) plus direct route to `helplines`.
   - Three first-time promises (own pace / no streaks, zero tracking, 24/7 real human help).
   - Interactive "What feels closest to where you are right now?" First-Time Compass routing students to `tools`, `journal`, `lifestyle`, or `resources`.
3. **Prominent Crisis Entry & Quick Access (`QuickAccessStrip.jsx`)**:
   - High-contrast 24/7 Crisis Support strip with direct `tel:14416`, `onOpenCrisis`, `onNavigate('crisis')`, and clear distinction from `112` / `108` immediate emergency dispatch.
   - 3-card Quick Access Launchpad for Emotional Check-In (`GUIDED_JOURNAL_PROMPTS[0]`), Self-Help Tools (`tools`), and Verified Helplines (`HELPLINES_DATA.slice(0, 3)`).
4. **Student Wellbeing Features (`WellbeingShowcase.jsx`)**:
   - Restorative Student Lifestyle Hub spotlight (`lifestyle`), 4 modular pillars (`crisis`, `journal`, `tools`, `resources`), and Campus Realities cards routing directly to relevant sections without duplicating functionality.
5. **Featured Mental Health Articles & Stories (`FeaturedGuidesAndStories.jsx`)**:
   - Featured evidence-based articles from `ARTICLES_DATA` (`src/constants/articlesData.js`) alongside anonymized lived peer stories with trigger warnings from `STORIES_DATA` (`src/constants/storiesData.js`).
   - Closing Sanctuary Trust band linking to `about`, `privacy`, `contact`, and `onOpenCrisis`, complementing the shared `Footer`.
6. **Tasteful Animations (`homeAnimations.css`)**:
   - Homepage-scoped fade-up, subtle floating background glow, gentle breathing halo, and card lift transitions with `@media (prefers-reduced-motion: reduce)` support.

---

## Recommended Shared Component & Route Enhancements
These changes are outside `src/modules/home/` and are documented here for coordinated team integration rather than modifying shared files directly:

1. **Global `fadeIn` Keyframe (`tailwind.config.js` or `src/index.css`)**:
   - Currently `animate-fadeIn` is referenced across `HomePage`, `Navbar`, `CrisisModal`, `JournalPage`, `CrisisSupportPage`, `WellbeingToolsPage`, `StudentLifestylePage`, `ArticlesAndStoriesPage`, `HelplineDirectoryPage`, and `src/pages/*`, but `fadeIn` is not defined in `tailwind.config.js` or `src/index.css`.
   - Recommendation: Add `fadeIn` keyframes and animation in `tailwind.config.js` (respecting `prefers-reduced-motion`) so all routes share the transition cleanly; once added, the `.animate-fadeIn` rule in `homeAnimations.css` can be removed.

2. **Deep-Linking / Tab Pre-Selection in `App.jsx` & `ArticlesAndStoriesPage.jsx` / `WellbeingToolsPage.jsx` / `StudentLifestylePage.jsx`**:
   - Currently `handleNavigate(route)` in `src/App.jsx` only passes a string route (`'resources'`, `'tools'`, `'lifestyle'`) and pages initialize tabs locally (`ArticlesAndStoriesPage` defaults to `'articles'`).
   - Recommendation: Support optional navigation state or query params (e.g. `onNavigate('resources', { tab: 'stories', itemId: story.id })` or `'tools'` with `{ tab: 'breathing' }`) so clicking a specific article, story, or tool card on `HomePage` opens that exact tab or reader modal directly.

3. **URL / History Sync (`src/App.jsx`)**:
   - Currently `currentRoute` is React state only (`useState('home')`), so browser Back/Forward buttons and direct links do not preserve the current page.
   - Recommendation: Sync `currentRoute` with `window.location.hash` or React Router so links like `#crisis`, `#helplines`, `#privacy`, `#about`, and `#contact` are shareable and browser navigation works naturally.

4. **Touch-Friendly Ambient Sound Menu (`src/components/common/Navbar.jsx`)**:
   - Currently the Calm Sounds dropdown relies on `:hover` (`group-hover:opacity-100`), which can be difficult to open on touchscreens outside the mobile drawer.
   - Recommendation: Add click/tap state toggle + `Escape` key handler and `aria-expanded` on the desktop/tablet Calm Sounds trigger.

5. **Student-Facing Polish in `src/components/common/Footer.jsx`**:
   - The footer currently displays a developer-facing block ("Modular Architecture Prepared for 4-Developer Independent Expansion") above the Medical & Safety Notice.
   - Recommendation: Make those 4 pillar cards clickable navigation buttons (`onNavigate('crisis')`, `'journal'`, `'tools'`, `'lifestyle'`) with student-facing copy, and keep engineering architecture notes on `AboutPage` / `README.md`.
