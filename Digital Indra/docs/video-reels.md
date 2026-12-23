# Video Works — featured reels

The homepage Video Works card opens `video-work`, whose source is `Video_Work.html`. `video-work.html` is its synchronized local alias.

Innovatics, JoraIQ Exam Prep, Reel 9 and Reel 10 appear in the Latest reels section before the existing video gallery. The layout uses two portrait cards per row on desktop and a single column on mobile. Each player has playback controls, inline playback, a poster thumbnail, a duration label, and `preload="none"` so the videos are not fetched when the page opens.

Original uploads remain in `assets/Video_Work/`. Streaming copies and thumbnails are in `assets/Video_Work/web/`:

- Reel 9: 1080 × 1920, H.264/AAC, 76.34 seconds; approximately 19.3 MB versus 116 MB for the original.
- Reel 10: 1080 × 1920, H.264/AAC, 73.71 seconds; approximately 18 MB versus 112 MB for the original.
- Innovatics: 720 × 1280, H.264/AAC, 57.26 seconds; approximately 5.9 MB versus 35.4 MB for the original.
- JoraIQ Exam Prep: 720 × 1280, H.264/AAC, 104.67 seconds; approximately 18.9 MB versus 52 MB for the original.

All streaming copies use fast-start MP4 metadata. The existing deployment copies the complete assets folder, and the repository's `*.mp4` Git LFS rule covers both original and streaming files.

Validated matching page copies, the new media references with exact casing, browser playback metadata at 1440 and 390 px widths, poster loading, no horizontal overflow, and media codecs/dimensions/durations. Posters were visually inspected.
