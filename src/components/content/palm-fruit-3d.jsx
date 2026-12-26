"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Seeded pseudo-random so the bunch looks identical on every load.
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const RPicked = [
  new THREE.Color("#7a2408"),
  new THREE.Color("#b43a0d"),
  new THREE.Color("#d95d14"),
  new THREE.Color("#e8861a"),
  new THREE.Color("#f2a81c"),
];

export default function PalmFruit3D() {
  const mountRef = useRef(null);
  const tiltRef = useRef(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const rand = seededRandom(42);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.5, 4.6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const keyLight = new THREE.DirectionalLight(0xfff6d8, 2.2);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0xff5a1f, 12, 20);
    fillLight.position.set(-4, -1, 3);
    scene.add(fillLight);

    const bunch = new THREE.Group();
    scene.add(bunch);
    const disposables = [];

    // Core the fruits hang from.
    const coreGeo = new THREE.SphereGeometry(0.62, 32, 24);
    const coreMat = new THREE.MeshStandardMaterial({
      color: "#5e1c07",
      roughness: 0.9,
    });
    disposables.push(coreGeo, coreMat);
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.scale.set(1, 1.5, 1);
    bunch.add(core);

    // Stem.
    const stemGeo = new THREE.CylinderGeometry(0.08, 0.14, 1.5, 10);
    const stemMat = new THREE.MeshStandardMaterial({
      color: "#6d4c1f",
      roughness: 0.95,
      flatShading: true,
    });
    disposables.push(stemGeo, stemMat);
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.set(0.22, 1.55, 0);
    stem.rotation.z = -0.28;
    bunch.add(stem);

    // Fruits (drupes): rings around the core, wider at the top, tapering down.
    const fruitGeo = new THREE.SphereGeometry(0.17, 32, 24);
    disposables.push(fruitGeo);
    const fruitMats = RPicked.map((c) => {
      const m = new THREE.MeshStandardMaterial({
        color: c,
        roughness: 0.35,
      });
      disposables.push(m);
      return m;
    });
    const tipMat = new THREE.MeshStandardMaterial({
      color: "#8a9a2e",
      roughness: 0.5,
    });
    disposables.push(tipMat);

    const rings = 9;
    for (let r = 0; r < rings; r++) {
      const t = r / (rings - 1); // 0 top -> 1 bottom tip
      const y = 1.02 - t * 1.95;
      const ringRadius =
        0.58 * Math.sin(Math.min(1, 0.25 + t * 1.05) * Math.PI * 0.62) + 0.12;
      const count = Math.max(5, Math.round(13 - t * 7));
      const offset = (r % 2) * (Math.PI / count);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + offset + rand() * 0.18;
        const isTip = t > 0.82 && rand() > 0.55;
        const mat = isTip
          ? tipMat
          : fruitMats[
              Math.min(
                fruitMats.length - 1,
                Math.floor(rand() * fruitMats.length - t * 1.5 + 1.2),
              )
            ];
        const fruit = new THREE.Mesh(fruitGeo, mat);
        const jitter = 0.92 + rand() * 0.2;
        fruit.position.set(
          Math.cos(angle) * ringRadius * jitter,
          y + (rand() - 0.5) * 0.1,
          Math.sin(angle) * ringRadius * jitter,
        );
        fruit.scale.set(1, 1.5 + rand() * 0.25, 1);
        fruit.lookAt(
          fruit.position.x * 2,
          fruit.position.y - 1.4,
          fruit.position.z * 2,
        );
        fruit.rotateX(Math.PI / 2);
        bunch.add(fruit);
      }
    }

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    // Drag vertically to tilt the bunch up/down.
    let dragging = false;
    let startY = 0;
    let startTilt = 0;
    const onPointerDown = (e) => {
      dragging = true;
      startY = e.clientY;
      startTilt = tiltRef.current;
      mount.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      tiltRef.current = THREE.MathUtils.clamp(
        startTilt + (e.clientY - startY) * 0.005,
        -0.7,
        0.7,
      );
    };
    const onPointerUp = () => {
      dragging = false;
    };
    mount.addEventListener("pointerdown", onPointerDown);
    mount.addEventListener("pointermove", onPointerMove);
    mount.addEventListener("pointerup", onPointerUp);
    mount.addEventListener("pointercancel", onPointerUp);

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      bunch.rotation.y += 0.0022;
      bunch.rotation.x += (tiltRef.current - bunch.rotation.x) * 0.06;
      bunch.position.y = Math.sin(t * 1.2) * 0.07;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      mount.removeEventListener("pointerdown", onPointerDown);
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerup", onPointerUp);
      mount.removeEventListener("pointercancel", onPointerUp);
      disposables.forEach((d) => {
        d.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
    />
  );
}
