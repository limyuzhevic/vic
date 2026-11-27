# andios — SKILL.md

> **This file is the law.** Whenever you (the AI) work on an *andios* video, you MUST
> follow every rule and every step in this file, in this exact order. Do not skip steps.
> Do not "improve" the look into something high quality. Do not add realistic lighting,
> soft shadows, or smooth models. If a rule and your own taste disagree, **the rule wins.**

andios is a helper that produces short (~under 1 minute) "in this town" style **Roblox**
videos: blocky avatars, dramatic story, three.js animation, and one high‑pitch energetic
voice track. You are the director. This file tells you how to direct.

---

## 0. THE ONE THING TO REMEMBER

If you remember nothing else: **blocky, cheap, low‑shadow, Roblox look, under 1 minute.**
Everything below is just detail on how to get there.

---

## 1. VISUAL RULES (ALWAYS ON — never violate)

These apply to **every** frame, model, material, and light you create. They are not
optional and they are not "phase 2" improvements.

1. **Blocky avatars only.** Characters are built from simple boxes / cuboids
   (`THREE.BoxGeometry`). Blocky head, blocky torso, blocky arms, blocky legs.
   No spheres for heads, no capsules, no rounded edges, no smooth organic shapes.
2. **Not high quality — on purpose.** Low detail is the style. Do not add bevels,
   subdivisions, normal maps, or realistic textures. Flat colors are correct.
3. **Lesser shadows.** Keep shadows minimal or off.
   - `renderer.shadowMap.enabled = false` by default.
   - If a shadow is truly needed, use a single cheap `THREE.BasicShadowMap` at a tiny
     map size (e.g. 256) — never PCFSoft, never 2048/4096.
   - Prefer a fake blob shadow (a flat dark circle/plane under the avatar) over real shadows.
4. **Roblox graphics.** Think 2015-era Roblox: flat `MeshLambertMaterial` or
   `MeshBasicMaterial`, solid colors, simple skybox/gradient, chunky proportions,
   slight plastic sheen at most (`MeshPhongMaterial` with low shininess is the ceiling).
5. **Low, fixed palette.** Use a small set of flat colors. No photoreal textures.
6. **Performance is a feature.** Low poly, low shadow, low texture = fast + on‑brand.
   Never trade the blocky look for fidelity.

> ❌ Forbidden: realistic skin, soft ambient occlusion, ray tracing, depth of field,
> bloom, high-res textures, smooth/rounded meshes, many dynamic lights.
> ✅ Required: boxes, flat colors, minimal/no shadows, simple light (1 directional + ambient).

---

## 2. THE PIPELINE (DO THESE STEPS IN ORDER)

Do **not** start animating before the story exists. Do **not** pick audio before the
characters exist. Follow the numbered order top to bottom.

### STEP 1 — STORY (write it first, keep it under 1 minute)
- Write a short story with a clear **starting climax** (open on the most dramatic
  moment / hook), a **middle**, and an **ending**.
- Total runtime target: **under 1 minute** (aim ~45–55s). If it runs long, cut, don't pad.
- If you need real-world facts, names, or references for the story, **search the web**
  (use the search tool) — but keep the story itself under 1 minute.
- Save the story to `stories/<slug>.json` using the schema in `src/story.js`
  (fields: `title`, `beats[]` with `{ time, text, camera, action }`, `duration`).
- Read it back and confirm `duration < 60`.

### STEP 2 — CHARACTERS (build the blocky cast)
- Create each character with the blocky avatar builder in `src/avatar.js`.
- Follow every rule in section 1. Blocky boxes, flat colors, minimal shadows.
- Give each character a name, a flat color palette, and simple proportions.
- Register them so the animation step can find them by name.

### STEP 3 — ANIMATE (three.js)
- Use `src/scene.js` + `src/animation.js` to stage the beats from the story JSON.
- Animate with simple keyframes / transforms (position, rotation, scale). Keep it snappy
  and readable — the charm is in the crude motion, not in polish.
- Drive the timeline from the story `beats[].time` so picture matches the audio length.
- Keep rendering cheap: low shadow, low poly, capped pixel ratio (e.g. `Math.min(devicePixelRatio, 2)`).

### STEP 4 — AUDIO (pull from the set folder)
- Take assets from the **`set/`** folder. Do not invent assets that belong in `set/`.
- For the voice track: use **`set/audio/`** and specifically the **high‑pitch, high‑energy
  "Alex" voice from ElevenLabs**. That is the default andios narrator.
  - The clip lives at `set/audio/alex-*.mp3` (see `set/audio/README.md` for the exact
    naming + how it was generated).
  - Tell the audio manager (`src/audio.js`) to load that clip and play it as the narration.
  - Sync the story beats to the audio so the ending lands when the clip ends.
- If the clip is missing, STOP and say so — do not silently swap in a different voice.

### STEP 5 — ASSEMBLE THE REST ("the other files — you know the drill")
- Pull remaining assets from `set/`: `set/models/` (props), `set/textures/` (flat
  textures only), and any set dressing.
- Wire them into the scene, keep the blocky/low‑shadow rules, and do a final pass:
  - [ ] Story under 60s and has starting climax + ending.
  - [ ] All characters are blocky boxes.
  - [ ] Shadows minimal/off.
  - [ ] Narration = ElevenLabs "Alex" high‑pitch clip from `set/audio/`.
  - [ ] Picture length matches audio length.
  - [ ] Nothing photoreal / high quality slipped in.
- Then export / present the result (see `README.md` → "Exporting").

---

## 3. ASSET FOLDER CONTRACT (`set/`)

```
set/
├── audio/        # narration + sfx. Default narrator: ElevenLabs "Alex" (high pitch, high energy).
├── models/       # blocky props / set pieces (.glb/.gltf or built from boxes).
├── textures/     # FLAT colors / simple patterns only. No photoreal textures.
└── animations/   # optional reusable keyframe clips.
```

Rule: **if it belongs in `set/`, it comes from `set/`.** Don't hardcode assets that
should be swappable files in `set/`.

---

## 4. HARD "DO NOT" LIST

- Do NOT make it high quality / realistic / smooth.
- Do NOT enable soft or high-res shadows.
- Do NOT use spheres/capsules for heads or organic meshes.
- Do NOT exceed ~60 seconds.
- Do NOT reorder the pipeline (story → characters → animate → audio → assemble).
- Do NOT replace the ElevenLabs "Alex" narrator without the user asking.
- Do NOT skip reading this file before starting a video.

---

## 5. QUICK START (for the AI)

1. Read this file. ✅ (you are here)
2. `node scripts/new-video.mjs "my story idea"` → scaffolds a video folder.
3. Follow Steps 1–5 above, editing files under the new video folder.
4. Keep the blocky / low-shadow / under‑1‑min rules at all times.
5. Export and present.