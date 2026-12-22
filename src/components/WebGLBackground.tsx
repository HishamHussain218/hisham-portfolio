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
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 7.2;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Core spinning octahedral crystal prism (homage to Midwam's spinning motif)
    const coreGeo = new THREE.OctahedronGeometry(1.15, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xf69f33,
      wireframe: true,
      transparent: true,
      opacity: intensity === 'hero' ? 0.42 : 0.16,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.scale.set(0.9, 1.35, 0.9);
    group.add(coreMesh);

    // Inner violet aura octahedron
    const innerGeo = new THREE.OctahedronGeometry(0.72, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x4c09ff,
      wireframe: true,
      transparent: true,
      opacity: intensity === 'hero' ? 0.34 : 0.12,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // Orbital ring 1 (Amber Gold)
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.012, 8, 72);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xf2af71,
      transparent: true,
      opacity: intensity === 'hero' ? 0.52 : 0.18,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 7;
    group.add(ring1);

    // Orbital ring 2 (Electric Indigo)
    const ring2Geo = new THREE.TorusGeometry(2.65, 0.009, 8, 72);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x7875ff,
      transparent: true,
      opacity: intensity === 'hero' ? 0.38 : 0.14,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 2.9;
    ring2.rotation.y = -Math.PI / 5;
    group.add(ring2);

    // Light streaks / floating particles
    const particleCount = 130;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const amber = new THREE.Color(0xf69f33);
    const gold = new THREE.Color(0xffc369);
    const violet = new THREE.Color(0x4c09ff);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.8 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(phi) * 0.85;
      positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const pick = Math.random();
      const c = pick < 0.55 ? amber : pick < 0.8 ? gold : violet;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: intensity === 'hero' ? 0.042 : 0.028,
      vertexColors: true,
      transparent: true,
      opacity: intensity === 'hero' ? 0.78 : 0.35,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    group.add(particles);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.7;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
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
        const scrollFactor = Math.min(window.scrollY / (window.innerHeight * 2), 1);

        currentX += (targetMouseX - currentX) * 0.04;
        currentY += (targetMouseY - currentY) * 0.04;

        coreMesh.rotation.y = elapsed * 0.32 + scrollFactor * 1.4;
        coreMesh.rotation.z = Math.sin(elapsed * 0.4) * 0.14;

        innerMesh.rotation.y = -elapsed * 0.48;
        innerMesh.rotation.x = elapsed * 0.22;

        ring1.rotation.z = elapsed * 0.18;
        ring2.rotation.z = -elapsed * 0.14;
        particles.rotation.y = elapsed * 0.07;

        const desktopShift = window.innerWidth >= 768 ? 1.15 * (1 - scrollFactor) : 0;
        group.position.x = desktopShift;
        group.rotation.y = currentX * 0.5;
        group.rotation.x = currentY * 0.4;
        group.position.y = -scrollFactor * 0.9;

        renderer?.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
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
      {/* Ambient radial amber + violet glow behind WebGL geometry (no heavy CSS blur filter) */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] max-w-[960px] h-[80vw] max-h-[960px] rounded-full transition-opacity duration-700 ${
          intensity === 'hero' ? 'opacity-45' : 'opacity-20'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(246,159,51,0.28) 0%, rgba(76,9,255,0.2) 38%, rgba(13,11,14,0) 70%)',
        }}
      />
    </div>
  );
}
