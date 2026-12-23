# Video Works — featured reels

The homepage Video Works card opens `video-work`, whose source is `Video_Work.html`. `video-work.html` is its synchronized local alias.

Innovatics, JoraIQ Exam Prep and JARVIS 2.0 Motion Graphic share the first row in Latest reels. Reel 9, Reel 10 and What Is Data Analytics? share the second row. The grid uses three columns on desktop, two on tablets and one on mobile. The JARVIS video keeps its landscape ratio. Each player has playback controls, inline playback, a poster thumbnail, a duration label, and `preload="none"` so the videos are not fetched when the page opens.

The first four portrait originals remain in `assets/Video_Work/`. The JARVIS and What Is Data Analytics? originals remain at their existing `/Interview/` URLs. Streaming copies and thumbnails are in `assets/Video_Work/web/`:

- Reel 9: 1080 × 1920, H.264/AAC, 76.34 seconds; approximately 19.3 MB versus 116 MB for the original.
- Reel 10: 1080 × 1920, H.264/AAC, 73.71 seconds; approximately 18 MB versus 112 MB for the original.
- Innovatics: 720 × 1280, H.264/AAC, 57.26 seconds; approximately 5.9 MB versus 35.4 MB for the original.
- JoraIQ Exam Prep: 720 × 1280, H.264/AAC, 104.67 seconds; approximately 18.9 MB versus 52 MB for the original.
- JARVIS 2.0 Motion Graphic: 1280 × 720, H.264/AAC, 107.47 seconds; approximately 18.7 MB versus 191.5 MB for the original.
- What Is Data Analytics?: 720 × 1280, H.264/AAC, 45 seconds; approximately 11 MB versus 58.2 MB for the original.

All streaming copies use fast-start MP4 metadata. The existing deployment copies the complete assets folder, and the repository's `*.mp4` Git LFS rule covers both original and streaming files.

Validated matching page copies, the new media references with exact casing, browser playback metadata at 1440, 1024, 768 and 390 px widths, poster loading, no horizontal overflow, and media codecs/dimensions/durations. At 1440 px, both rows contain three cards. Posters were visually inspected.
