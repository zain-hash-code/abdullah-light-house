"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useLightingMood, type LightingMood } from "./LightingMoodContext";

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
    camera.position.set(0, 0.4, 6.0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // Chandelier Group
    const chandelierGroup = new THREE.Group();
    scene.add(chandelierGroup);

    // Materials
    const goldColor = new THREE.Color(moodColorRef.current);

    const brassMaterial = new THREE.MeshStandardMaterial({
      color: 0xc9a84c,
      metalness: 0.92,
      roughness: 0.2,
    });

    const crystalMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.05,
      roughness: 0.05,
      transmission: 0.95,
      thickness: 1.4,
      ior: 1.68,
      transparent: true,
      opacity: 0.92,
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

    const coreLightGeo = new THREE.SphereGeometry(0.2, 16, 16);
    const coreLight = new THREE.Mesh(coreLightGeo, coreLightMaterial);
    coreLight.position.y = 0.05;
    chandelierGroup.add(coreLight);

    // 4. Sparkling Dust Particles
    const particleCount = 60;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const r = 0.6 + Math.random() * 2.0;
      const y = -1.4 + Math.random() * 3.2;
      particlePos[i * 3] = Math.cos(theta) * r;
      particlePos[i * 3 + 1] = y;
      particlePos[i * 3 + 2] = Math.sin(theta) * r;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      color: goldColor,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(goldColor, 3.2, 12);
    pointLight.position.set(0, 0.1, 0);
    scene.add(pointLight);

    const directionalLight1 = new THREE.DirectionalLight(0xffeedd, 1.8);
    directionalLight1.position.set(4, 5, 4);
    scene.add(directionalLight1);

    const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.8);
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
      targetX = x * 0.35;
      targetY = y * 0.2;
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
      chandelierGroup.rotation.y = elapsedTime * 0.22 + currentX;
      chandelierGroup.rotation.x = Math.sin(elapsedTime * 0.5) * 0.03 + currentY;
      chandelierGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.06;

      // Particle rotation & twinkle
      particles.rotation.y = -elapsedTime * 0.06;

      // Crystal prism micro-glint
      finial.rotation.y = elapsedTime * 0.5;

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

  const moodButtons: { id: LightingMood; label: string; kelvin: string; dotColor: string }[] = [
    {
      id: "luxury-gold",
      label: "Royal Gold",
      kelvin: "2700K",
      dotColor: "bg-amber-400",
    },
    {
      id: "warm-amber",
      label: "Warm Amber",
      kelvin: "2200K",
      dotColor: "bg-amber-600",
    },
    {
      id: "crystal-white",
      label: "Crystal Day",
      kelvin: "4000K",
      dotColor: "bg-yellow-200",
    },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* 3D Canvas Viewport */}
      <div
        ref={containerRef}
        className="relative h-[360px] w-full max-w-[460px] cursor-grab active:cursor-grabbing sm:h-[440px] md:h-[500px]"
        aria-label="Interactive 3D Showroom Chandelier Model"
      />

      {/* 3D Interactive Mood / Kelvin Switcher Controller */}
      <div className="mt-3 flex flex-col items-center gap-2.5">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span>Interactive Light Temperature</span>
        </div>

        {/* Studio Kelvin Chips */}
        <div
          role="group"
          aria-label="Color Temperature Mode"
          className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-line bg-surface/90 p-1.5 shadow-showroom backdrop-blur-md"
        >
          {moodButtons.map((btn) => {
            const isSelected = mood === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setMood(btn.id)}
                className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                  isSelected
                    ? "bg-primary text-stone-950 shadow-glow font-bold scale-[1.03]"
                    : "text-muted hover:text-fg hover:bg-white/5"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${btn.dotColor} ${isSelected ? "ring-2 ring-stone-950/40" : ""}`} />
                <span>{btn.label}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? "bg-stone-950/20 text-stone-950 font-bold"
                      : "bg-white/5 text-muted"
                  }`}
                >
                  {btn.kelvin}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
