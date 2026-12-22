import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface WebGLBackgroundProps {
  intensity?: 'hero' | 'subtle';
}

export function WebGLBackground({ intensity = 'hero' }: WebGLBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 7.4;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Split Faceted Crystal (Ice-Blue left half + Warm Gold/Amber right half)
    const crystalGroup = new THREE.Group();
    const isHero = intensity === 'hero';
    const crystalGeo = new THREE.OctahedronGeometry(1.12, 1);

    const leftMat = new THREE.MeshBasicMaterial({
      color: 0xd2e9ff,
      wireframe: true,
      transparent: true,
      opacity: isHero ? 0.42 : 0.14,
    });
    const leftCrystal = new THREE.Mesh(crystalGeo, leftMat);
    leftCrystal.scale.set(0.82, 1.38, 0.82);
    leftCrystal.position.x = -0.14;
    crystalGroup.add(leftCrystal);

    const rightMat = new THREE.MeshBasicMaterial({
      color: 0xf69f33,
      wireframe: true,
      transparent: true,
      opacity: isHero ? 0.46 : 0.15,
    });
    const rightCrystal = new THREE.Mesh(crystalGeo, rightMat);
    rightCrystal.scale.set(0.82, 1.38, 0.82);
    rightCrystal.position.x = 0.14;
    rightCrystal.rotation.y = Math.PI / 5;
    crystalGroup.add(rightCrystal);

    // Inner violet/indigo core aura
    const coreGeo = new THREE.OctahedronGeometry(0.62, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x7875ff,
      wireframe: true,
      transparent: true,
      opacity: isHero ? 0.35 : 0.1,
    });
    const coreCrystal = new THREE.Mesh(coreGeo, coreMat);
    coreCrystal.scale.set(0.85, 1.4, 0.85);
    crystalGroup.add(coreCrystal);

    // Concentric glowing ripple rings beneath the crystal
    const ripple1Geo = new THREE.TorusGeometry(1.55, 0.009, 8, 72);
    const ripple1Mat = new THREE.MeshBasicMaterial({
      color: 0xd2e9ff,
      transparent: true,
      opacity: isHero ? 0.38 : 0.12,
    });
    const ripple1 = new THREE.Mesh(ripple1Geo, ripple1Mat);
    ripple1.rotation.x = Math.PI / 2.15;
    ripple1.position.y = -1.65;
    crystalGroup.add(ripple1);

    const ripple2Geo = new THREE.TorusGeometry(2.25, 0.007, 8, 72);
    const ripple2Mat = new THREE.MeshBasicMaterial({
      color: 0xf69f33,
      transparent: true,
      opacity: isHero ? 0.3 : 0.1,
    });
    const ripple2 = new THREE.Mesh(ripple2Geo, ripple2Mat);
    ripple2.rotation.x = Math.PI / 2.15;
    ripple2.position.y = -1.65;
    crystalGroup.add(ripple2);

    // Subtle orbital halo
    const haloGeo = new THREE.TorusGeometry(2.05, 0.008, 8, 72);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xf2af71,
      transparent: true,
      opacity: isHero ? 0.36 : 0.12,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 2.7;
    halo.rotation.y = Math.PI / 6;
    crystalGroup.add(halo);

    rootGroup.add(crystalGroup);

    // 2. Nocturnal Starfield + Diagonal Milky Way Band
    const starCount = 320;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const ice = new THREE.Color(0xd2e9ff);
    const cream = new THREE.Color(0xf4efe4);
    const amber = new THREE.Color(0xf69f33);

    for (let i = 0; i < starCount; i++) {
      // Mix wide cosmic stars with a diagonal Milky Way cluster
      const inBand = i < 180;
      if (inBand) {
        const t = (Math.random() - 0.5) * 14;
        const spread = (Math.random() - 0.5) * 2.6;
        positions[i * 3] = t + spread * 0.6;
        positions[i * 3 + 1] = t * 0.55 + spread;
        positions[i * 3 + 2] = -2 - Math.random() * 6;
      } else {
        positions[i * 3] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = -1 - Math.random() * 7;
      }

      const pick = Math.random();
      const c = pick < 0.52 ? ice : pick < 0.82 ? cream : amber;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starsMat = new THREE.PointsMaterial({
      size: isHero ? 0.042 : 0.028,
      vertexColors: true,
      transparent: true,
      opacity: isHero ? 0.82 : 0.4,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    rootGroup.add(stars);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };

    const onResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!document.hidden) {
        const elapsed = clock.getElapsedTime();
        const scrollFactor = Math.min(window.scrollY / (window.innerHeight * 1.8), 1);

        currentX += (targetMouseX - currentX) * 0.045;
        currentY += (targetMouseY - currentY) * 0.045;

        // Gentle split breathing between the ice-blue and amber crystal halves
        const splitOffset = 0.14 + Math.sin(elapsed * 0.7) * 0.05 + Math.abs(currentX) * 0.25;
        leftCrystal.position.x = -splitOffset;
        rightCrystal.position.x = splitOffset;

        leftCrystal.rotation.y = elapsed * 0.22 + scrollFactor * 1.1;
        rightCrystal.rotation.y = -elapsed * 0.22 + Math.PI / 5 - scrollFactor * 1.1;
        coreCrystal.rotation.y = elapsed * 0.4;
        coreCrystal.rotation.x = Math.sin(elapsed * 0.35) * 0.18;

        halo.rotation.z = elapsed * 0.14;
        ripple1.scale.setScalar(1 + Math.sin(elapsed * 1.1) * 0.04);
        ripple2.scale.setScalar(1 + Math.cos(elapsed * 0.9) * 0.04);

        stars.rotation.y = elapsed * 0.018;

        // Position crystal cleanly on right/center on desktop so top-left text is clear
        const desktopShift = window.innerWidth >= 768 ? 1.05 * (1 - scrollFactor) : 0;
        crystalGroup.position.x = desktopShift;
        crystalGroup.position.y = -0.15 - scrollFactor * 0.85;
        crystalGroup.rotation.y = currentX * 0.45;
        crystalGroup.rotation.x = currentY * 0.35;

        renderer?.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      crystalGeo.dispose();
      leftMat.dispose();
      rightMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ripple1Geo.dispose();
      ripple1Mat.dispose();
      ripple2Geo.dispose();
      ripple2Mat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      starsGeo.dispose();
      starsMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle nocturnal cosmic glow (ice-blue + warm amber, zero heavy CSS blur filter) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          intensity === 'hero' ? 'opacity-80' : 'opacity-35'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 62% 50%, rgba(210,233,255,0.09) 0%, rgba(246,159,51,0.08) 38%, rgba(2,3,10,0) 75%)',
        }}
      />
    </div>
  );
}
