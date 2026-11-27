// avatar.js — BLOCKY AVATAR BUILDER
// ---------------------------------------------------------------------------
// andios characters are built ONLY from boxes. Flat colors. Minimal shadows.
// These helpers encode the SKILL.md visual rules so you can't "accidentally"
// make something smooth or high quality. Do not replace BoxGeometry with
// spheres/capsules, and do not raise shadow quality here.
// ---------------------------------------------------------------------------
import * as THREE from "three";

// The one allowed material style ceiling: flat, cheap, plastic-ish at most.
export function blockMaterial(color, opts = {}) {
  // MeshLambertMaterial = flat + cheap. Phong is the ceiling (low shininess).
  if (opts.shiny) {
    return new THREE.MeshPhongMaterial({
      color,
      shininess: 8, // low on purpose — plastic, not glossy
      flatShading: true,
    });
  }
  return new THREE.MeshLambertMaterial({ color, flatShading: true });
}

// A single block. Everything in andios is made of these.
function block(w, h, d, color, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), blockMaterial(color, opts));
  mesh.castShadow = false; // lesser shadows — keep off by default
  mesh.receiveShadow = false;
  return mesh;
}

/**
 * Build a blocky Roblox-style avatar.
 * @param {object} def
 * @param {string} def.name
 * @param {string} def.skin     flat skin color
 * @param {string} def.shirt    flat torso color
 * @param {string} def.pants    flat leg color
 * @param {number} [def.scale]  overall scale (default 1)
 * @returns {THREE.Group} group with named parts for animation
 */
export function createAvatar(def) {
  const {
    name = "avatar",
    skin = "#f2c9a0",
    shirt = "#3b82f6",
    pants = "#1f2937",
    scale = 1,
  } = def;

  const g = new THREE.Group();
  g.name = name;

  // Proportions are chunky on purpose (Roblox-ish), not realistic.
  const HEAD = 0.62, TORSO = [0.9, 0.95, 0.5], ARM = [0.28, 0.95, 0.28], LEG = [0.34, 0.9, 0.34];

  const head = block(HEAD, HEAD, HEAD, skin);
  head.name = "head";
  head.position.y = 1.9;

  const torso = block(TORSO[0], TORSO[1], TORSO[2], shirt);
  torso.name = "torso";
  torso.position.y = 1.2;

  const armL = block(ARM[0], ARM[1], ARM[2], skin);
  armL.name = "armL";
  armL.position.set(-(TORSO[0] / 2 + ARM[0] / 2), 1.2, 0);

  const armR = armL.clone();
  armR.name = "armR";
  armR.position.x *= -1;

  const legL = block(LEG[0], LEG[1], LEG[2], pants);
  legL.name = "legL";
  legL.position.set(-0.24, 0.45, 0);

  const legR = legL.clone();
  legR.name = "legR";
  legR.position.x *= -1;

  // Face: two tiny flat boxes. Still boxes. Still blocky.
  const eyeMat = new THREE.MeshBasicMaterial({ color: "#101010" });
  const eyeGeo = new THREE.BoxGeometry(0.08, 0.08, 0.02);
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(-0.13, 0.05, HEAD / 2 + 0.01);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.13;
  head.add(eyeL, eyeR);

  g.add(head, torso, armL, armR, legL, legR);
  g.scale.setScalar(scale);

  // stash refs for the animator
  g.userData.parts = { head, torso, armL, armR, legL, legR };
  return g;
}

/** A cheap fake "blob" shadow — a flat dark circle. Preferred over real shadows. */
export function blobShadow(radius = 0.6) {
  const geo = new THREE.CircleGeometry(radius, 16);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const m = new THREE.Mesh(geo, mat);
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.01;
  m.name = "blobShadow";
  return m;
}