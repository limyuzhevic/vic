// animation.js — Step 3: animate the blocky cast with three.js.
// Simple keyframe/transform animation driven by the story beats. Snappy and crude
// on purpose — the charm is in the crude motion, not in polish.
import * as THREE from "three";
import { createAvatar, blobShadow } from "./avatar.js";

/** Registry of characters so steps can find them by name. */
export class Cast {
  constructor(scene) {
    this.scene = scene;
    this.members = new Map();
  }

  add(def) {
    const avatar = createAvatar(def);
    const shadow = blobShadow(0.6);
    avatar.add(shadow);
    avatar.position.set(0, 0, 0);
    this.scene.add(avatar);
    this.members.set(def.name, avatar);
    return avatar;
  }

  get(name) {
    const a = this.members.get(name);
    if (!a) throw new Error(`no character named "${name}" in the cast`);
    return a;
  }
}

const ease = (t) => t * t * (3 - 2 * t); // smoothstep — still cheap

/**
 * A tiny tween runner. Each tween mutates a target's position/rotation/scale
 * over [start, end] seconds. No animation library, no physics — keep it light.
 */
export class Timeline {
  constructor() {
    this.tweens = [];
    this.duration = 0;
  }

  /** Move a part/group to a position over a time window. */
  move(target, to, start, end) {
    this.tweens.push({ kind: "move", target, from: target.position.clone(), to: new THREE.Vector3(...to), start, end });
    this.duration = Math.max(this.duration, end);
    return this;
  }

  /** Rotate a part/group to euler angles over a time window. */
  rotate(target, to, start, end) {
    this.tweens.push({ kind: "rotate", target, from: target.rotation.clone(), to: new THREE.Euler(...to), start, end });
    this.duration = Math.max(this.duration, end);
    return this;
  }

  /** Scale a part/group to a factor over a time window. */
  scale(target, to, start, end) {
    this.tweens.push({ kind: "scale", target, from: target.scale.clone(), to: new THREE.Vector3(...to), start, end });
    this.duration = Math.max(this.duration, end);
    return this;
  }

  /** Evaluate all tweens at time t (seconds). */
  update(t) {
    for (const tw of this.tweens) {
      if (t < tw.start) continue;
      const span = Math.max(0.0001, tw.end - tw.start);
      const k = ease(Math.min(1, (t - tw.start) / span));
      if (tw.kind === "move") tw.target.position.lerpVectors(tw.from, tw.to, k);
      else if (tw.kind === "rotate") {
        tw.target.rotation.set(
          tw.from.x + (tw.to.x - tw.from.x) * k,
          tw.from.y + (tw.to.y - tw.from.y) * k,
          tw.from.z + (tw.to.z - tw.from.z) * k
        );
      } else if (tw.kind === "scale") tw.target.scale.lerpVectors(tw.from, tw.to, k);
    }
  }
}

/**
 * Build a Timeline from a story. This is the default "stage the beats" logic;
 * tweak per video as needed, but keep motion crude and blocky.
 */
export function buildTimeline(cast, story) {
  const tl = new Timeline();
  const hero = cast.members.values().next().value; // first character = hero
  if (!hero) return tl;

  let t = 0;
  for (const beat of story.beats) {
    const end = Math.min(story.duration, (beat.time || t) + 3.5);
    // A small, snappy gesture per beat. Crude on purpose.
    const dir = (beat.action || "").toLowerCase().includes("back") ? -1 : 1;
    tl.move(hero, [dir * 0.8, 0, 0], beat.time || t, end);
    tl.rotate(hero.userData.parts.armR, [0, 0, dir * 0.6], beat.time || t, end);
    t = end;
  }
  return tl;
}