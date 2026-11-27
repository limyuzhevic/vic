# set/ — the asset folder

Everything andios pulls assets from lives here. **If it belongs in `set/`, it comes
from `set/`.** The AI must not hardcode assets that should be swappable files here.

```
set/
├── audio/        # narration + sfx (default narrator: ElevenLabs "Alex")
├── models/       # blocky props / set pieces
├── textures/     # FLAT colors / simple patterns only
└── animations/   # optional reusable keyframe clips
```

Rules (from SKILL.md):
- **Blocky only.** Models are boxes / simple props. No smooth/organic meshes.
- **Flat textures only.** No photoreal textures.
- **Audio default = ElevenLabs "Alex"**, high pitch, high energy (see `audio/README.md`).
- Keep everything low quality / low shadow — that is the andios style, on purpose.