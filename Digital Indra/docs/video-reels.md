# Video Works — featured reels

The homepage Video Works card opens `video-work`, whose source is `Video_Work.html`. `video-work.html` is its synchronized local alias.

Innovatics, JoraIQ Exam Prep, Reel 9 and Green Screen Edit share a Featured videos section. The grid uses two columns on desktop and one on mobile. JARVIS 2.0 Motion Graphic has a dedicated full row in Motion graphics. Reasons and What Makes use two equal cards in More video work, with 16:9 viewing areas that preserve each source's full frame. Each player has playback controls, inline playback and a poster thumbnail. `preload="none"` keeps the videos from being fetched when the page opens.

The portrait originals remain in `assets/Video_Work/`. The JARVIS original remains at its existing `/Interview/` URL. Streaming copies and thumbnails are in `assets/Video_Work/web/`:

- Reel 9: 1080 × 1920, H.264/AAC, 76.34 seconds; approximately 19.3 MB versus 116 MB for the original.
- Innovatics: 720 × 1280, H.264/AAC, 57.26 seconds; approximately 5.9 MB versus 35.4 MB for the original.
- JoraIQ Exam Prep: 720 × 1280, H.264/AAC, 104.67 seconds; approximately 18.9 MB versus 52 MB for the original.
- JARVIS 2.0 Motion Graphic: 1280 × 720, H.264/AAC, 107.47 seconds; approximately 18.7 MB versus 191.5 MB for the original.
- Green Screen Edit: 720 × 1280, H.264/AAC, 85.44 seconds; approximately 12.1 MB versus 110.6 MB for the original.

All streaming copies use fast-start MP4 metadata. The existing deployment copies the complete assets folder, and the repository's `*.mp4` Git LFS rule covers both original and streaming files.

Validated matching page copies, the media references with exact casing, browser playback metadata, poster loading, no horizontal overflow, and media codecs/dimensions/durations. Posters were visually inspected.

The four landscape renders—Bedroom, Kitchen, Landscaping and Walkth Archives—share a dedicated 3D renders section below More video work. They display in two columns on wide screens and one column on mobile, using their existing public MP4 URLs. Local posters show each render before playback, while `preload="none"` keeps the large videos from loading with the page.
