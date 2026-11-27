# andios

**A helper to make short (~under 1 minute) "in this town" Roblox‑style videos.**

andios is mostly *instructions for an AI* plus a tiny three.js player that acts on them.
The AI reads [`SKILL.md`](./SKILL.md) and follows it, in order, every time. The player is
the reference wiring the AI edits per video.

The look is **blocky, low quality, low shadow, Roblox graphics — on purpose.** That is the
whole point. Do not "improve" it into something realistic.

---

## What's inside

```
andios/
├── SKILL.md              # THE RULES + the ordered pipeline the AI must follow
├── README.md             # this file
├── package.json          # three.js + vite
├── index.html            # the player
├── vite.config.js
├── src/
│   ├── main.js           # wires everything together (edit per video)
│   ├── scene.js          # cheap stage: 1 dir light + ambient, shadows OFF
│   ├── avatar.js         # BLOCKY box-only avatar builder (the Roblox look)
│   ├── animation.js      # Cast + Timeline (crude, snappy keyframes)
│   ├── story.js          # story schema + validation (enforces < 60s)
│   ├── audio.js          # loads the ElevenLabs "Alex" narration from set/audio/
│   └── style.css
├── set/                  # ASSET FOLDER — everything is pulled from here
│   ├── audio/            # default narrator: ElevenLabs "Alex" (high pitch, high energy)
│   ├── models/           # blocky props
│   ├── textures/         # FLAT colors only
│   └── animations/       # optional clips
├── scripts/
│   └── new-video.mjs     # scaffold a new video folder
├── stories/              # story JSON (template here)
└── videos/               # generated video folders (gitignored)
```

---

## The pipeline (what the AI does — see SKILL.md for the full law)

1. **Story** — starting climax + middle + ending, **under 1 minute** (search the web if
   it needs real facts). Saved to `stories/<slug>.json` / `videos/<slug>/story.json`.
2. **Characters** — blocky box avatars (`src/avatar.js`).
3. **Animate** — three.js timeline from the story beats (`src/animation.js`).
4. **Audio** — pull from `set/audio/`; default narrator = **ElevenLabs "Alex"**,
   high pitch, high energy (`set/audio/alex-high-energy.mp3`).
5. **Assemble the rest** — remaining assets from `set/` (models, textures), final pass.

---

## Getting started

```bash
cd andios
npm install
npm run new "a story idea"     # scaffolds videos/<slug>/ with story.json + NOTES.md
npm run dev                    # opens the player at http://localhost:5173
```

Preview a specific story:

```
http://localhost:5173/?story=videos/<slug>/story.json
```

Optional: point at a different narration clip with `&audio=set/audio/<file>.mp3`.

---

## The one rule to remember

> **Blocky, cheap, low‑shadow, Roblox look, under 1 minute.**

If a choice would make it smoother, rounder, more realistic, or longer than a minute —
don't. When in doubt, re‑read [`SKILL.md`](./SKILL.md).

---

## Exporting

andios renders live in the browser (three.js). To export a video, record the canvas
(e.g. screen‑record the player at `npm run dev`, or capture the canvas + the
`alex-high-energy.mp3` narration in any editor). Keep the final cut **under 60 seconds**.

---

## License

MIT.