# set/audio/ — narration + sfx

## Default narrator: ElevenLabs "Alex" (high pitch, high energy)

The andios narrator is the **high‑pitch, high‑energy "Alex" voice from ElevenLabs**.
This is the default and must be used unless the user explicitly asks for another voice.

**Expected file name:**

```
set/audio/alex-high-energy.mp3
```

`src/audio.js` loads exactly this path by default. If the file is missing, the player
reports it loudly and does **not** silently swap in a different voice.

## How the clip is made (reference)

1. In ElevenLabs, pick the **"Alex"** voice.
2. Paste the story narration (the `beats[].text` lines joined in order).
3. Settings for the andios sound:
   - **High pitch / high energy** — turn the energy up, keep it punchy.
   - Speed: slightly fast so the whole story stays **under 1 minute**.
   - Stability: low–ish for energy; keep it intelligible.
4. Export as MP3 and save it here as `alex-high-energy.mp3`.

## SFX (optional)

Drop any sound effects here too (`*.mp3` / `*.wav`). Keep them short and cheap.
The audio manager can load extra clips by path if a video needs them.

## Sync

The story `duration` and the picture timeline should match this clip's length so the
ending lands when the narration ends. Keep the whole thing **under 60 seconds**.