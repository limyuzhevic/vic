// main.js — andios player bootstrap.
// Wires: scene (stage) + cast (blocky avatars) + timeline (animation) + audio
// (ElevenLabs "Alex" narration). This is the reference wiring the AI edits per video.
import { createScene } from "./scene.js";
import { DEMO_STORY, loadStory, validateStory } from "./story.js";
import { Cast, buildTimeline } from "./animation.js";
import { AudioManager } from "./audio.js";

const canvas = document.getElementById("stage");
const timeLabel = document.getElementById("time");
const playBtn = document.getElementById("play");
const restartBtn = document.getElementById("restart");

const { renderer, scene, camera } = createScene(canvas);

// --- 1) STORY (under 1 min). Load ?story=... or fall back to the demo. -------
const params = new URLSearchParams(location.search);
const storyUrl = params.get("story");
let story = DEMO_STORY;
if (storyUrl) {
  try {
    story = await loadStory(storyUrl);
  } catch (e) {
    console.warn("[andios]", e.message, "— using demo story");
  }
}
validateStory(story);

// --- 2) CHARACTERS (blocky cast) --------------------------------------------
const cast = new Cast(scene);
cast.add({ name: "hero", skin: "#f2c9a0", shirt: "#3b82f6", pants: "#1f2937" });
cast.add({ name: "villain", skin: "#d9b38c", shirt: "#111827", pants: "#0b0b0b", scale: 1.05 });
cast.get("villain").position.set(2.4, 0, -1.5);

// --- 3) ANIMATE (three.js timeline from story beats) ------------------------
const timeline = buildTimeline(cast, story);

// --- 4) AUDIO (ElevenLabs "Alex" high-pitch, from set/audio/) ----------------
const audio = new AudioManager();
const audioInfo = await audio.load(params.get("audio") || undefined);
if (audioInfo.error) console.warn("[andios] audio:", audioInfo.error);

// Picture length should match narration length when audio is present.
const totalDuration = audio.loaded ? Math.min(story.duration, audio.duration || story.duration) : story.duration;

// --- run loop ---------------------------------------------------------------
let playing = false;
let startTime = 0;
let elapsed = 0;

function frame(now) {
  requestAnimationFrame(frame);
  if (playing) {
    elapsed = Math.min(totalDuration, (now - startTime) / 1000);
    timeline.update(elapsed);
    // crude camera bob — keep it cheap and blocky
    camera.position.y = 3.2 + Math.sin(elapsed * 2) * 0.08;
    camera.lookAt(0, 1.2, 0);
    timeLabel.textContent = `${elapsed.toFixed(1)}s`;
    if (elapsed >= totalDuration) playing = false;
  }
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);

function play() {
  if (elapsed >= totalDuration) elapsed = 0;
  startTime = performance.now() - elapsed * 1000;
  playing = true;
  audio.play();
}
function restart() {
  elapsed = 0;
  playing = false;
  timeline.update(0);
  audio.restart();
  timeLabel.textContent = "0.0s";
}

playBtn.addEventListener("click", play);
restartBtn.addEventListener("click", restart);

// expose for tinkering in the console / for the AI to script
window.andios = { scene, camera, renderer, cast, timeline, audio, story, play, restart };