# SipSnap branding showcase

The Branding Works landing route (`pure-moo`) contains two project entries: SipSnap and Pure Moo. The SipSnap entry opens the separate `sipsnap.html` showcase (public route `sipsnap`), using the artwork in `assets/Juicy Branding/`. Edit `sipsnap.html` for SipSnap project changes. `Pure_Moo.html` and `pure-moo.html` are synchronized copies of the collection landing page.

The showcase includes the logo system, the four flavor colors, individual can packaging, T-shirt and business card applications, the original presentation boards, and the supplied logo animation. The homepage Branding Works card previews the four cans.

## Expanded campaign gallery

Eight additional supplied images now appear in a campaign chapter between brand applications and motion. The chapter is linked from the project navigation.

- `SipSnap citrus splash city billboard-1.png`: outdoor advertising concept with orange and guava cans beside a city street.
- `SipSnap tropical can quartet-2.png`: complete product range on colored plinths, with tropical leaves, fruit, and ice. The page adds a headline in the green space beside the products.
- `SipSnap-Orange.png`, `SipSnap-Guava.png`, `SipSnap-Lemon.png`, and `SipSnap-Watermelon.png`: individual flavor scenes.
- `SipSnap-Lineup.png`: all four flavors together on matching colored display blocks.
- `SipSnap-Picnic.png`: shared picnic moment with orange and watermelon cans.

Original PNGs are preserved and open in the existing full-size image dialog. Eight WebP previews in `assets/Juicy Branding/web/campaign-*.webp` total approximately 1.26 MB. All preview images have explicit dimensions and lazy loading, and retain their natural aspect ratio. Styling is isolated in `assets/branding-sipsnap-campaign.css`.

Campaign validation passed: all eight new images and all 21 top-level source assets are referenced, 81 local references have exact filename casing, anchors and HTML/CSS structure are valid, and the existing Instagram section matches the published Git version apart from its updated section number. Sample likes, the centered white transparent logo animation, and looping video remain unchanged. These campaign updates are local until deployed.

The Instagram showcase is the final content section before the footer. It includes an original-logo profile picture, six downloadable SVG story highlight covers, and four 4:5 post concepts: orange, guava, watermelon/lemon, and an animated brand post. The animation keeps the existing transparent wordmark centered in white directly over the cycling brand colors, without a cream disc or image background. It respects reduced-motion preferences.

The profile picture and central animated logo use the primary green/orange logo and tagline extracted from the supplied original brand board. Downloads are in `assets/Juicy Branding/social/`. Highlight covers cover Flavors, Freshness, Our story, Love notes, Merch, and Behind scenes.

Post likes are interactive and clearly labeled as sample engagement. Clicking a heart updates its pressed state, accessible label, and displayed count; clicking again restores the initial count. No likes are sent to Instagram. Layout is four columns on wide screens, two on tablets, and one on mobile. Styles are in `assets/branding-social.css` and `assets/branding-social-enhancements.css`.

Social upgrade checks passed: 62 local references with exact filename casing, synchronized aliases, balanced HTML/CSS, final-section placement, and like/unlike behavior for all four buttons. Browser visual checks remain unavailable.

`assets/branding.css` contains the responsive layout. `assets/branding.js` opens full-size artwork in a native dialog, supports Escape and a Close button, restores focus on closing, and preserves ordinary image links when JavaScript is unavailable.

The four PNG packaging originals remain untouched. Their trimmed WebP previews in `assets/Juicy Branding/web/` total about 175 KB, compared with about 19 MB for the source PNGs. Full-size images load only when opened. Other gallery images use lazy loading. The logo video autoplays muted in a continuous inline loop with playback controls hidden, as requested.

Validation completed: all 34 local file references checked with exact filename casing, all on-page section anchors checked, all 13 supplied brand assets included, page aliases synchronized, HTML and CSS structure checked, JavaScript syntax checked, and `git diff --check` passed.

Browser visual and interaction checks could not run because both browser and native computer access were unavailable in this session. Changes are local; no deployment was run.
