#!/usr/bin/env node
// scripts/new-video.mjs — scaffold a new andios video folder.
// Usage: node scripts/new-video.mjs "my story idea"
// Creates videos/<slug>/ with a starter story.json and a notes file.
// The AI then follows SKILL.md Steps 1–5 inside that folder.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const idea = process.argv.slice(2).join(" ").trim();
if (!idea) {
  console.error('Usage: node scripts/new-video.mjs "my story idea"');
  process.exit(1);
}

const slug =
  idea
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 40) || "untitled";

const dir = join(root, "videos", slug);
await mkdir(dir, { recursive: true });

const story = {
  title: idea,
  duration: 12,
  beats: [
    { time: 0.0, text: "OPEN ON THE CLIMAX — the most dramatic moment first.", camera: "low", action: "hero reacts" },
    { time: 4.0, text: "Middle: what led here.", camera: "close", action: "hero steps forward" },
    { time: 8.0, text: "Ending: land it.", camera: "wide", action: "reveal" },
  ],
};

await writeFile(join(dir, "story.json"), JSON.stringify(story, null, 2) + "\n");
await writeFile(
  join(dir, "NOTES.md"),
  `# ${idea}\n\n` +
    `Follow andios/SKILL.md Steps 1–5 in order.\n\n` +
    `- [ ] Step 1: rewrite story.json (starting climax + ending, **under 60s**)\n` +
    `- [ ] Step 2: blocky cast (src/avatar.js)\n` +
    `- [ ] Step 3: animate (src/animation.js)\n` +
    `- [ ] Step 4: narration = set/audio/alex-high-energy.mp3 (ElevenLabs "Alex")\n` +
    `- [ ] Step 5: assemble the rest from set/\n\n` +
    `Preview: \`npm run dev\` then open /?story=videos/${slug}/story.json\n`
);

console.log(`scaffolded videos/${slug}/`);
console.log(`  - story.json (starter, ${story.duration}s — rewrite it, keep < 60s)`);
console.log(`  - NOTES.md (checklist)`);