"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useLightingMood } from "./LightingMoodContext";
import { Sparkles } from "lucide-react";

export function Chandelier3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { mood, setMood, current } = useLightingMood();

  const moodColorRef = useRef(current.colorHex);
  useEffect(() => {
    moodColorRef.current = current.colorHex;
  }, [current]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 480;
    let height = container.clientHeight || 520;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0.5, 6.2);

    // Renderer with antialias and alpha
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    // Chandelier Group
    const chandelierGroup = new THREE.Group();
    scene.add(chandelierGroup);

    // Materials
    const goldColor = new THREE.Color(moodColorRef.current);

    const brassMaterial = new THREE.MeshStandardMaterial({
      color: 0xc9a84c,
      metalness: 0.88,
      roughness: 0.22,
    });

    const crystalMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.05,
      roughness: 0.08,
      transmission: 0.92,
      thickness: 1.2,
      ior: 1.65,
      transparent: true,
      opacity: 0.9,
    });

    const coreLightMaterial = new THREE.MeshBasicMaterial({
      color: goldColor,
    });

    // 1. Central Rod & Canopy
    const rodGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.4, 16);
    const rod = new THREE.Mesh(rodGeo, brassMaterial);
    rod.position.y = 1.0;
    chandelierGroup.add(rod);

    const canopyGeo = new THREE.ConeGeometry(0.35, 0.25, 32);
    const canopy = new THREE.Mesh(canopyGeo, brassMaterial);
    canopy.position.y = 2.15;
    chandelierGroup.add(canopy);

    // 2. Chandelier Rings (3 Tiers)
    const tiers = [
      { radius: 1.4, y: 0.6, crystalCount: 16, crystalLen: 0.75, radiusDrop: 0.07 },
      { radius: 1.0, y: 0.0, crystalCount: 12, crystalLen: 0.65, radiusDrop: 0.06 },
      { radius: 0.6, y: -0.55, crystalCount: 8, crystalLen: 0.55, radiusDrop: 0.05 },
    ];

    const crystalMeshes: THREE.Mesh[] = [];

    tiers.forEach((tier) => {
      // Ring
      const ringGeo = new THREE.TorusGeometry(tier.radius, 0.035, 16, 64);
      const ring = new THREE.Mesh(ringGeo, brassMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = tier.y;
      chandelierGroup.add(ring);

      // Crystals hanging around ring
      for (let i = 0; i < tier.crystalCount; i++) {
        const angle = (i / tier.crystalCount) * Math.PI * 2;
        const x = Math.cos(angle) * tier.radius;
        const z = Math.sin(angle) * tier.radius;

        // Faceted crystal prism geometry
        const crystalGeo = new THREE.ConeGeometry(
          tier.radiusDrop,
          tier.crystalLen,
          6,
        );
        const crystal = new THREE.Mesh(crystalGeo, crystalMaterial);
        crystal.position.set(x, tier.y - tier.crystalLen / 2, z);
        crystal.rotation.z = Math.PI;
        crystal.rotation.y = angle;
        chandelierGroup.add(crystal);
        crystalMeshes.push(crystal);

        // Small brass pin
        const pinGeo = new THREE.SphereGeometry(0.025, 8, 8);
        const pin = new THREE.Mesh(pinGeo, brassMaterial);
        pin.position.set(x, tier.y, z);
        chandelierGroup.add(pin);
      }
    });

    // 3. Central Glowing Crystal Finial / Globe
    const finialGeo = new THREE.OctahedronGeometry(0.3, 2);
    const finial = new THREE.Mesh(finialGeo, crystalMaterial);
    finial.position.y = -1.1;
    chandelierGroup.add(finial);

    const coreLightGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const coreLight = new THREE.Mesh(coreLightGeo, coreLightMaterial);
    coreLight.position.y = 0.1;
    chandelierGroup.add(coreLight);

    // 4. Sparkling Dust Particles
    const particleCount = 70;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const r = 0.5 + Math.random() * 2.2;
      const y = -1.5 + Math.random() * 3.5;
      particlePos[i * 3] = Math.cos(theta) * r;
      particlePos[i * 3 + 1] = y;
      particlePos[i * 3 + 2] = Math.sin(theta) * r;
      particleScales[i] = Math.random();
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      color: goldColor,
      size: 0.05,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(goldColor, 2.8, 10);
    pointLight.position.set(0, 0.2, 0);
    scene.add(pointLight);

    const directionalLight1 = new THREE.DirectionalLight(0xffeedd, 1.6);
    directionalLight1.position.set(4, 5, 4);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0xddf0ff, 0.9);
    directionalLight2.position.set(-4, -2, -3);
    scene.add(directionalLight2);

    // Mouse Parallax
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.45;
      targetY = y * 0.25;
    };

    container.addEventListener("mousemove", onMouseMove);

    // Animation Loop
    let reqId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Dynamic color lerp based on mood
      const targetCol = new THREE.Color(moodColorRef.current);
      pointLight.color.lerp(targetCol, 0.08);
      coreLightMaterial.color.lerp(targetCol, 0.08);
      particleMat.color.lerp(targetCol, 0.08);

      // Smooth mouse follow
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      // Gentle floating & rotation
      chandelierGroup.rotation.y = elapsedTime * 0.28 + currentX;
      chandelierGroup.rotation.x = Math.sin(elapsedTime * 0.5) * 0.04 + currentY;
      chandelierGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.08;

      // Particle rotation & twinkle
      particles.rotation.y = -elapsedTime * 0.08;
      const positions = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += Math.sin(elapsedTime * 1.5 + i) * 0.0012;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Crystal prism micro-glint
      finial.rotation.y = elapsedTime * 0.6;
      finial.rotation.x = Math.cos(elapsedTime * 0.4) * 0.2;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 480;
      height = container.clientHeight || 520;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(reqId);
      container.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      rodGeo.dispose();
      canopyGeo.dispose();
      finialGeo.dispose();
      coreLightGeo.dispose();
      particleGeo.dispose();
      brassMaterial.dispose();
      crystalMaterial.dispose();
      coreLightMaterial.dispose();
      particleMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* 3D Canvas Viewport */}
      <div
        ref={containerRef}
        className="relative h-[380px] w-full max-w-[480px] cursor-grab active:cursor-grabbing sm:h-[460px] md:h-[520px]"
        aria-label="Interactive 3D Chandelier Model"
      />

      {/* 3D Interactive Mood / Kelvin Switcher Controller */}
      <div className="mt-2 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border border-primary/25 bg-surface/90 px-3.5 py-1.5 shadow-card backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-primary animate-pulse" aria-hidden />
          <span className="text-xs font-semibold text-fg/90">3D Interactive Chandelier</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
        </div>

        {/* Ambient Mood Switches */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-line bg-surface/85 p-1.5 shadow-sm backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMood("luxury-gold")}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
              mood === "luxury-gold"
                ? "bg-primary text-stone-950 shadow-glow ring-1 ring-primary/40"
                : "text-muted hover:bg-secondary hover:text-fg"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Royal Gold (2700K)
          </button>

          <button
            type="button"
            onClick={() => setMood("warm-amber")}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
              mood === "warm-amber"
                ? "bg-amber-600 text-white shadow-glow ring-1 ring-amber-500/40"
                : "text-muted hover:bg-secondary hover:text-fg"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-amber-600" />
            Warm Amber (2200K)
          </button>

          <button
            type="button"
            onClick={() => setMood("crystal-white")}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
              mood === "crystal-white"
                ? "bg-yellow-500 text-stone-950 shadow-glow ring-1 ring-yellow-400/40"
                : "text-muted hover:bg-secondary hover:text-fg"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-yellow-300" />
            Crystal Day (4000K)
          </button>
        </div>
      </div>
    </div>
  );
}
