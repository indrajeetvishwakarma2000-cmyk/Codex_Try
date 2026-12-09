# JoraIQ case-study redesign

The three JoraIQ pages (`Case Study_JoraIQ.html`, `joraiq.html`, and `case-study-joraiq.html`) now share one redesigned case study. The deployment workflow still uses `Case Study_JoraIQ.html` as its source for the public aliases.

## Content and evidence

The user confirmed their role as JoraIQ's Product Designer. The case study credits Indrajeet Vishwakarma accordingly. It does not invent a project duration, research participant count, usability findings, direct learner quotes, launch status, or business results.

The narrative follows a returning learner's task: get oriented, identify a next action, practise, understand feedback, and continue. The learner scenario and recreated UI are visibly labeled as illustrative. Existing dashboard, learning-path, and mobile screen files provide the design evidence. The outcome section separates visible design changes from a future validation plan and explicitly notes that measured post-launch and controlled-test results are not included.

The chapters cover context, design decisions, the learning flow, before/after comparisons, mobile practice, Jora's feedback role, and reflection. Early screen explorations remain available in an expandable process section. Unsupported interview-style quotations and the old generic impact claims were replaced with design rationale.

## Design and interactions

- Dark Digital Indra/Jora hero, light editorial content areas, violet accents, and a dark companion chapter.
- Sticky chapter navigation, active chapter indicators, and reading progress.
- A recreated four-stage learning interaction with keyboard-accessible tabs and a practice question. Correct and incorrect answers produce different explanations; retry resets the sample state.
- Accessible range controls for dashboard and learning-path comparisons, with endpoint labels and original-image links.
- All eight original mobile screens in a horizontally scrolling gallery, plus the opening animation.
- The four original Learn, Assess, Improve, and Apply mascot videos, with poster images, viewport-based loading, inline looping playback, and reduced-motion handling.
- The approved 18-reaction SVG gallery, including filters and the larger native-animation dialog. The four rejected reactions and three static mascot boards remain excluded.
- Full-size image previews with close/Escape support and focus restoration.

The new layout uses `assets/joraiq-case-study.css` and `assets/joraiq-case-study.js`. The prior runtime Tailwind setup was removed, including its malformed configuration block. The page's content and layout no longer rely on a runtime CSS CDN. Existing `jora-reactions.css` and `jora-reactions.js` remain in use.

WebP screenshot previews and video posters are stored in `assets/jora/case-study/`. Original screenshots and videos remain untouched and available through preview links. Deferred videos begin loading near the viewport and pause when out of view. Reduced-motion preferences retain the poster state.

## Validation

Checks passed for 88 exact-case local references, unique IDs, ARIA targets, valid HTML/CSS structure, synchronized aliases, and the 18 selected reactions with the requested exclusions.

The actual interaction script was executed against a DOM model to check comparison endpoints, tab selection and keyboard navigation, all three quiz answers, feedback summary/retry, mobile scrolling, viewport video loading/reduced motion, image-dialog focus restoration, and reading-progress updates. JavaScript syntax and `git diff --check` passed.

Browser rendering and real browser playback were not verified because the browser/native access host is unavailable in this environment. Changes are local and have not been deployed.
