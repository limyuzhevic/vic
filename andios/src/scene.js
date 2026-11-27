// scene.js — the stage. Cheap on purpose: no soft shadows, low pixel ratio,
// one directional light + ambient. Matches the SKILL.md "lesser shadows" rule.
import * as THREE from "three";

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  // Cap pixel ratio — low quality is the style AND a feature.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  // Lesser shadows: OFF by default. (Flip on only with a tiny BasicShadowMap.)
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#87a7c7"); // flat sky, Roblox-ish
  scene.fog = new THREE.Fog("#87a7c7", 18, 40);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 3.2, 8.5);
  camera.lookAt(0, 1.2, 0);

  // Simple, cheap lighting: 1 directional + ambient. No fancy stuff.
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(4, 8, 6);
  sun.castShadow = false; // lesser shadows
  const ambient = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(sun, ambient);

  // Flat ground.
  const ground = new THREE.Mesh(
    new THREE.BoxGeometry(60, 0.4, 60),
    new THREE.MeshLambertMaterial({ color: "#6b8f5a" })
  );
  ground.position.y = -0.2;
  ground.receiveShadow = false;
  scene.add(ground);

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  return { renderer, scene, camera, resize };
}