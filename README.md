# TopSpeech Health - Daily Speech Prototype

A daily speech PWA built as a prototype for TopSpeech Health.

## The Innovation: The Tactile Reflection Card
Language learning apps like Duolingo treat practice purely cognitively (audio-visual and phonetic). Speech therapy, however, is deeply **physical** and **interoceptive**. 

I introduced the **Tactile Reflection Card** ("Clinical Check-in"). This card temporarily stops binary right/wrong grading and asks the user to physically touch their throat or notice the tension in their articulators. This breaks the gamification loop with a grounded, clinical moment, building the bodily awareness necessary to actually fix rhotacism, something a standard flashcard app never does.

## UX Design Divergence from Duolingo
1. **Pacing and Vulnerability**: Duolingo uses fast-paced, high-stress game mechanics (timers, health hearts). For a speech challenge, users are already vulnerable. This app uses a warm, supportive tone without punitive "lives", encouraging slow, deliberate practice.
2. **Clinical Empathy**: Instead of a simple "Wrong", the error states provide constructive, specific feedback (e.g., "Your lips rounded").
3. **Calming Aesthetics**: Replaced aggressive gamified primary colors with a soothing palette (soft teals, deep greens, off-whites) to lower anxiety while maintaining a premium feel.
4. **Effort-Based Feedback**: The feedback drawer supports a "Therapy" state alongside Success/Error, validating the effort and physical awareness rather than just binary correctness.

## Stack
- Vite + React + TypeScript
- Framer Motion for buttery-smooth micro-animations
- Lucide React for consistent iconography
- Pure Vanilla CSS with robust CSS variables for theming (No Tailwind, keeping it clean and customizable).

## How to run locally
```bash
npm install
npm run dev
```

The prototype simulates 4 cards representing a single daily session, including dynamic progress and an end-of-session streak reward.
