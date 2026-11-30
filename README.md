# NAMMA MANASU 🕊️
> *"A little more understood. A little less alone."*

A warm, polished, student-focused mental wellness platform designed to provide a safe, welcoming, and confidential sanctuary for university and college students, including those experiencing intense emotional distress, academic burnout, and suicidal thoughts.

---

## 🌸 Core Philosophy & Pillars

NAMMA MANASU ("Our Mind" / "Our Heart") was engineered with profound respect for student dignity. It is built as **one unified, responsive website** with shared design tokens, consistent components, and a modular architecture ready for four developers to independently refine without merge conflicts.

### 🏛️ Architecture & Functional Ecosystem

1. **Crisis Support & Safe Lifelines (`src/modules/crisis/`)**
   - **Emergency vs. General Support Distinction:** Clear visual separation between physical immediate emergency services (112, 108 ambulance) and 24/7 mental health crisis lines.
   - **Verified Lifelines:** Direct 1-tap dialing for Tele-MANAS (14416 / 1800-891-4416), Vandrevala Foundation (9999 666 555), KIRAN (1800-599-0019), AASRA (+91 98204 66726), SNEHA (+91 44 2464 0050), and international student options.
   - **Stanley-Brown Personal Safety Plan:** Evidence-based 6-step safety plan builder saved privately to browser local storage, with one-click print/PDF export.
   - **Demystifying Helplines:** Answers to common student fears regarding confidentiality, police involvement, and anonymity.

2. **Student Lifestyle, Digital Wellbeing & Habits (`src/modules/lifestyle/`)**
   - **Humane 24-Hour Balance Planner:** Interactive daily time allocation audit (Sleep, Classes, Deep Study, Social/Meals, Rest) with biological sleep deficiency alerts (<6.5h) and boundary setting.
   - **Digital Wellbeing & Screen Awareness Mirror:** Interactive screen time reflection calculator reframing reclaimed leisure hours; 15-second "Before-You-Scroll" breath barrier simulation.
   - **Native Device Guides & Website Disclosure:** Honest disclosure that standard websites cannot inspect or block other applications without native OS root access; provides step-by-step native iOS / Android Grayscale, Downtime, and Notification setup guides.
   - **Curated Educational Micro-Cards:** Interactive flashcard deck breaking down cognitive science (dopamine resets, sleep consolidation, single-tasking, the physiological sigh).
   - **Student Survival Toolkits:** Deep tactical guides for Exam Pressure, Academic Burnout & MVS (Minimum Viable Semester), Relationships & Roommate friction, Hostel Loneliness, and Sleep Sanctuaries.
   - **Daily Rhythm & Hostel Nutrition:** Circadian light cues, 15-minute morning screen delay, budget hostel brain food hacks (peanuts, chana, glucose stability), and evening decompression.

3. **Emotional Check-in & Private Journaling (`src/modules/journal/`)**
   - **Multi-Dimensional Mood Check-In:** 5-point emotional scale, emotion tags (Exam Panic, Imposter Syndrome, Family Pressure, Loneliness), physical body sensation mapping, and energy slider.
   - **Shoulder-Surfing Privacy Blur Shield:** Instant Gaussian blur toggle to protect writing from curious roommates in hostels or campus libraries.
   - **Guided Student Prompts:** Specialized prompts for untangling self-worth from semester GPAs, burnout releases, and compassionate grounding.
   - **100% Client-Side Sovereignty:** All data is saved exclusively in the user's browser `localStorage`. Includes one-click JSON export and complete data wipe.

4. **Student Wellbeing & Somatic Toolkit (`src/modules/tools/`)**
   - **Visual Box Breathing & 4-7-8 Relaxing Breath:** Animated breathing orb with configurable pacing (Box 4-4-4-4, 4-7-8 tranquilizer, Coherent 5-5) and procedural audio chime accompaniment.
   - **5-4-3-2-1 Sensory Grounding Tool:** Interactive somatic grounding exercise activating sight, touch, sound, smell, and taste to pull students out of panic loops.
   - **Thought Defuser Chamber:** Write down harsh self-critical thoughts or exam panic and watch them dissolve peacefully into light.
   - **Mindful Student Study Pomodoro:** Humane study intervals (25 min focus / 5 min gentle mindful break) with suggested physical micro-breaks.
   - **Procedural Web Audio Engine:** Self-contained ambient synthesizer for Soft Window Rain, Warm Harmonic Drone, and Alpha wave binaural pulsations (zero external asset dependencies).

5. **Verified Directory & Anonymized Peer Stories (`src/modules/resources/`)**
   - **Searchable & Filterable Directory:** Filter by 24/7 status, toll-free, regional languages (Kannada, Tamil, Telugu, Hindi, Malayalam, etc.), and student/youth specialization with November 2026 verification timestamps.
   - **Student Awareness Guides:** Evidence-based guides on surviving exam panic, breaking the stigma with South Asian parents, and how to support a friend in crisis.
   - **Anonymized Composite Peer Stories:** Honest, vulnerable, and hopeful recovery stories with trigger warnings, explicit consent statements, and reflection messages.

---

## 🎨 Design Palette & Tokens

Crafted to evoke warmth, natural calm, and gentle safety, strictly adhering to the project design tokens:

| Token Name | Hex Code | Visual Application |
|---|---|---|
| **Warm Cream** | `#FFF8F0` | Primary site background, warm card surfaces |
| **Soft Peach** | `#F5D6C6` | Secondary accents, tags, comforting card fills |
| **Terracotta** | `#C87558` | Primary call-to-actions, brand identity, warmth |
| **Dusty Rose** | `#D99A9A` | Sensitive alerts, soothing highlights |
| **Muted Lavender** | `#B8A6CC` | Night reflections, guided journal prompts |
| **Deep Cocoa** | `#45352F` | High-contrast, elegant typography |
| **Muted Sage** | `#A9B9A0` | Somatic breath, nature, reassuring indicators |

---

## 🛡️ Ethics, Safety & Privacy Charter

- **No Diagnostic Claims:** We never diagnose psychiatric conditions or attempt to predict suicide risk through automated algorithms.
- **No Self-Harm Instructions:** Never provides instructions, methods, or encouragement for self-harm or suicide.
- **Zero Paywalls:** Crisis support is accessible from every page and will never require login, payment, or personal credentials.
- **Privacy by Design:** Zero tracking cookies, zero remote analytics profiling, 100% client-side local storage.
- **No Productivity Guilt:** Avoids toxic hustle culture, streak-shaming, and punitive gamification.

---

## 🚀 Running Locally

```bash
# Clone the repository
git clone https://github.com/Codex296/Namma-Manasu.git
cd Namma-Manasu

# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle
npm run build
```

---

## 📄 License & Credits

Built with care for students across all universities and colleges.  
*All visible UI text is in English.*
