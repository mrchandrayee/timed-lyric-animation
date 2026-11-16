# Timed Lyric Animation — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/timed-lyric-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the supplied 48.6-second screen recording titled **Timed Lyric Animation**.

## What is visible in the video

- Heading: `Timed Lyric Animation`
- Deep navy/purple starry background with small warm golden particles
- Centered Hindi lyrics in bold warm-white type
- Selected words highlighted in glowing gold
- Roman transliteration below the Hindi line
- Controls: `Play`, `Pause`, `Restart`
- Elapsed time and orange progress bar
- The screen recording shows a CSS code panel with these readable declarations:

```css
.lyrics-container {
  position: absolute;
  left: 50%;
  top: 48%;
  transform: translate(-50%, -50%);
  width: min(1100px, 90%);
  text-align: center;
}

.lyric {
  display: none;
  font-size: clamp(40px, 4vw, 58px);
  line-height: 1.45;
  font-weight: 700;
  color: #fff7e6;
  text-shadow:
    0 3px 15px rgba(0, 0, 0, .9),
    0 0 20px rgba(255, 172, 65, .45);
}
```

The visible code above is transcribed from the screen. The original JavaScript cue schedule and complete HTML are not readable in the recording, so the timeline and supporting structure below are reconstructed from the visible lyric changes.

## Included features

- Timed lyric cue sequence based on the visible 48.6-second recording
- Hindi lyric text and Roman transliteration
- Gold-highlighted words
- Fade/blur/slide entrance animation for each cue
- Animated starfield background using Canvas
- Play, Pause and Restart controls
- Elapsed-time display and clickable progress bar
- Responsive layout for mobile and desktop

## Run

Extract the ZIP and open `index.html` in a modern browser. No npm install, build step or external dependency is required.

## Project files

- `index.html` — player structure and controls
- `style.css` — layout, lyric typography, glow and entrance animation
- `script.js` — cue timeline, playback controls, progress bar and starfield
- `README.md` — extraction notes and run instructions

## Important notes

The video does not show an audio track being controlled; this is a timed text/lyric animation player only. Cue timings are approximate readings from the 48.6-second screen recording, not recovered original JavaScript timestamps. Some brief transitions in the video have no readable lyric, so the recreated timeline includes short blank intervals. No original song audio is bundled.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
