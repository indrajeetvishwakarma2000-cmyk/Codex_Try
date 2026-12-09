# Video Works — featured reels

The homepage Video Works card opens `video-work`, whose source is `Video_Work.html`. `video-work.html` is its synchronized local alias.

Reel 9 and Reel 10 appear together in the Latest reels section before the existing video gallery. The layout uses two portrait cards on desktop and a single column on mobile. Each player has playback controls, inline playback, a poster thumbnail, a duration label, and `preload="none"` so the large videos are not fetched when the page opens.

Original uploads remain in `assets/Video_Work/Reel 9.mp4` and `Reel 10.mp4`. Streaming copies and thumbnails are in `assets/Video_Work/web/`:

- Reel 9: 1080 × 1920, H.264/AAC, 76.34 seconds; approximately 19.3 MB versus 116 MB for the original.
- Reel 10: 1080 × 1920, H.264/AAC, 73.71 seconds; approximately 18 MB versus 112 MB for the original.

Both streaming copies use fast-start MP4 metadata. The existing deployment copies the complete assets folder, and the repository's `*.mp4` Git LFS rule covers both original and streaming files.

Validated matching page copies, all six new media references with exact casing, HTML structure, player attributes, media codecs/dimensions/durations, and MP4 metadata order. Posters were visually inspected. Changes are local until deployed.
