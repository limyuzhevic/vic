// story.js — Step 1 of the pipeline: the story, under 1 minute.
// A story is JSON with a starting climax, a middle, and an ending.
// The animator and audio both read this so picture and narration stay in sync.

/**
 * @typedef {Object} Beat
 * @property {number} time    seconds from start when the beat begins
 * @property {string} text    narration line for this beat
 * @property {string} [camera] camera hint: "wide" | "close" | "low" | ...
 * @property {string} [action] what the blocky cast does
 *
 * @typedef {Object} Story
 * @property {string} title
 * @property {number} duration  total seconds — MUST be < 60
 * @property {Beat[]} beats
 */

export const MAX_DURATION = 60; // SKILL.md: under 1 minute. Enforced.

/** Validate a story object against the andios rules. Throws on violation. */
export function validateStory(story) {
  if (!story || typeof story !== "object") throw new Error("story must be an object");
  if (!Array.isArray(story.beats) || story.beats.length === 0)
    throw new Error("story.beats must be a non-empty array");
  if (typeof story.duration !== "number" || story.duration <= 0)
    throw new Error("story.duration must be a positive number (seconds)");
  if (story.duration >= MAX_DURATION)
    throw new Error(`story is ${story.duration}s — must be UNDER ${MAX_DURATION}s. Cut, don't pad.`);
  // Story must open on a hook (starting climax) and end with an ending.
  if (!story.beats[0].text) throw new Error("first beat (starting climax) needs narration text");
  const last = story.beats[story.beats.length - 1];
  if (!last.text) throw new Error("last beat (ending) needs narration text");
  return story;
}

export async function loadStory(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`failed to load story: ${res.status} ${url}`);
  return validateStory(await res.json());
}

/** A tiny starter story so the player runs before you've written one. */
export const DEMO_STORY = {
  title: "in this town",
  duration: 12,
  beats: [
    { time: 0.0, text: "In this town, something was very wrong.", camera: "low", action: "hero looks around" },
    { time: 4.0, text: "Nobody knew who was behind it.", camera: "close", action: "hero steps forward" },
    { time: 8.0, text: "Until it was standing right behind them.", camera: "wide", action: "reveal" },
  ],
};