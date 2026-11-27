// audio.js — Step 4: pull the narration from set/audio/.
// Default narrator: the HIGH-PITCH, HIGH-ENERGY "Alex" voice from ElevenLabs.
// This manager loads that clip and plays it as the narration. If the clip is
// missing, it reports it loudly — it does NOT silently swap in another voice.
import { MAX_DURATION } from "./story.js";

const DEFAULT_NARRATOR = "set/audio/alex-high-energy.mp3";

export class AudioManager {
  constructor() {
    this.el = new Audio();
    this.el.preload = "auto";
    this.src = null;
    this.loaded = false;
    this.error = null;
  }

  /** Load the ElevenLabs "Alex" clip (or a path you pass in). */
  async load(src = DEFAULT_NARRATOR) {
    this.src = src;
    this.el.src = src;
    this.loaded = false;
    this.error = null;
    try {
      await new Promise((resolve, reject) => {
        this.el.oncanplaythrough = resolve;
        this.el.onerror = () => reject(new Error(`could not load narration: ${src}`));
        this.el.load();
      });
      this.loaded = true;
      if (this.el.duration >= MAX_DURATION) {
        this.error = `narration is ${this.el.duration.toFixed(1)}s — must be UNDER ${MAX_DURATION}s`;
      }
    } catch (e) {
      this.error = e.message;
    }
    return { loaded: this.loaded, duration: this.el.duration, error: this.error };
  }

  play() {
    if (!this.loaded) return Promise.resolve();
    this.el.currentTime = 0;
    return this.el.play().catch(() => {});
  }

  pause() {
    this.el.pause();
  }

  restart() {
    this.el.currentTime = 0;
  }

  get duration() {
    return Number.isFinite(this.el.duration) ? this.el.duration : 0;
  }
}