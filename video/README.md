# Skoolms ad videos

Animated ads built with [Remotion](https://www.remotion.dev): React code that renders to MP4. The screens in the video are real screenshots of Skoolms running with the demo data, in `public/screens/`.

```bash
cd video
npm install
npm run studio      # preview and scrub through the video in the browser
npm run render:pk   # writes out/skoolms-pakistan-ad.mp4
```

- `src/pakistan/content.ts`: every word in the Pakistan ad, the scene lengths and the voice-over lines. Edit text or timing here.
- `src/pakistan/scenes.tsx`: what each scene looks like and how it moves.
- `SCRIPT-PAKISTAN.md`: the voice-over script with start times, for ElevenLabs.
- Optional audio: put `pk-voiceover.mp3` and/or `music.mp3` in `public/audio/` and render again. The music plays quietly under the voice.
- `node scripts/preview-stills.mjs PakistanAd 150 650 1950` renders half-size stills of single frames, to check a change quickly.

Remotion is free for individuals and companies of up to 3 people. Bigger companies need a paid licence.
