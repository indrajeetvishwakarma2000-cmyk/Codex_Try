# JoraIQ animated mascot reactions

The Meet Jora section includes 18 selected SVG animations from `assets/jora/Mascot Reaction/`. At the user's request, the gallery excludes Walking (`Jora_Walking.svg`), Progress & XP (`XP Point Animation.svg`), Whistling · Paused rhythm (`Jora_Walking (2).svg`), and Telescope lookout (`Jora_Telescope_Loop.svg`). The three static mascot boards were also removed from the page. Original asset files are preserved.

The gallery appears in the companion chapter after the mobile section and the four Jora learning-stage videos on `Case Study_JoraIQ.html`, `joraiq.html`, and `case-study-joraiq.html`. The case-study redesign synchronizes all three pages; the deployment workflow publishes the canonical `Case Study_JoraIQ.html` to the three public aliases.

SVGs remain external image files, retaining native CSS and SVG animation. They are not converted into static previews. Lazy loading limits initial transfer of the larger reader animations. Separate image documents also isolate each asset's internal IDs and styles.

The default shows all 18 selected reactions. Optional category filters group Learning & focus (4), Celebrations (5), Rewards & progress (4), and Daily motivation (5). Selecting a tile opens a larger animated preview in a native dialog, with an accessible close button, Escape support, focus restoration, and a link to the original SVG. Without JavaScript, all selected reactions and direct SVG links remain available.

Styles are in `assets/jora-reactions.css`; filters and the preview dialog are in `assets/jora-reactions.js`. Original SVG files are unchanged.

Validation covers source-file coverage on all three pages, exact filename casing, matching gallery markup, HTML structure, native animation markers in every SVG, JavaScript syntax, and filter results for each category. Browser animation playback still needs visual verification because browser access is unavailable in this environment. Changes are local until deployed.
