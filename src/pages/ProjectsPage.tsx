import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS } from '../data/portfolioData';
import { ProjectVisualShowcase } from '../components/ProjectVisualShowcase';

export function ProjectsPage() {
  const { t, isRTL } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const total = PROJECTS.length;
  const active = PROJECTS[activeIdx];
  const prevIdx = (activeIdx - 1 + total) % total;
  const nextIdx = (activeIdx + 1) % total;

  const goPrev = useCallback(() => setActiveIdx((i) => (i - 1 + total) % total), [total]);
  const goNext = useCallback(() => setActiveIdx((i) => (i + 1) % total), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') isRTL ? goNext() : goPrev();
      if (e.key === 'ArrowRight') isRTL ? goPrev() : goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isRTL, goNext, goPrev]);

  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 1.5, 6.4);
    camera.lookAt(0, 0.35, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const gridHelper = new THREE.GridHelper(28, 44, 0xf69f33, 0x1e1633);
    gridHelper.position.y = -0.7;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.14;
    scene.add(gridHelper);

    const topGeo = new THREE.OctahedronGeometry(0.32, 0);
    const topMat = new THREE.MeshBasicMaterial({
      color: 0xf69f33,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const topMesh = new THREE.Mesh(topGeo, topMat);
    topMesh.position.set(0, -0.1, 3.8);
    topMesh.scale.set(0.85, 1.35, 0.85);
    scene.add(topMesh);

    const clock = new THREE.Clock();
    let rafId = 0;

    const onResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      topMesh.rotation.y = elapsed * 0.65;
      topMesh.rotation.z = Math.sin(elapsed * 0.5) * 0.12;
      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      topGeo.dispose();
      topMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col justify-center pt-[86px] pb-12">
      <div ref={canvasContainerRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />

      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 h-[48vh] z-[1]"
        style={{
          background: 'linear-gradient(180deg, rgba(13,11,14,0) 0%, rgba(5,4,8,0.92) 55%, #000 100%)',
        }}
      />

      <div className="relative z-10 w-full flex flex-col items-center justify-center py-6">
        {/* Adjacent Outlined Titles + Solid Gold Active Title */}
        <div className="w-full max-w-[1440px] px-[4%] flex items-center justify-center gap-8 md:gap-12 mb-6 select-none overflow-hidden">
          <button
            type="button"
            onClick={goPrev}
            className="hidden md:block heading-a text-3xl lg:text-5xl text-stroke-gold opacity-45 hover:opacity-80 transition-opacity truncate max-w-[24%]"
          >
            {t(PROJECTS[prevIdx].name)}
          </button>

          <h1
            className="heading-a text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] text-[#f69f33] text-center shrink-0"
            style={{ textShadow: '0 0 60px rgba(246,159,51,0.22)' }}
          >
            {t(active.name)}
          </h1>

          <button
            type="button"
            onClick={goNext}
            className="hidden md:block heading-a text-3xl lg:text-5xl text-stroke-gold opacity-45 hover:opacity-80 transition-opacity truncate max-w-[24%]"
          >
            {t(PROJECTS[nextIdx].name)}
          </button>
        </div>

        {/* Larger 3D Perspective Carousel */}
        <div className="relative w-full flex items-center justify-center">
          <button
            type="button"
            onClick={isRTL ? goNext : goPrev}
            aria-label="Previous"
            className="absolute start-2 sm:start-[6%] md:start-[14%] z-30 p-3 rounded-full bg-[#0d0b0e]/75 border border-[#f69f33]/50 text-[#f69f33] hover:text-white hover:border-[#f69f33] transition-all duration-300"
          >
            {isRTL ? <ChevronRight size={28} strokeWidth={1.75} /> : <ChevronLeft size={28} strokeWidth={1.75} />}
          </button>

          <button
            type="button"
            onClick={isRTL ? goPrev : goNext}
            aria-label="Next"
            className="absolute end-2 sm:end-[6%] md:end-[14%] z-30 p-3 rounded-full bg-[#0d0b0e]/75 border border-[#f69f33]/50 text-[#f69f33] hover:text-white hover:border-[#f69f33] transition-all duration-300"
          >
            {isRTL ? <ChevronLeft size={28} strokeWidth={1.75} /> : <ChevronRight size={28} strokeWidth={1.75} />}
          </button>

          <div
            className="w-full flex items-center justify-center gap-6 md:gap-10 px-4 sm:px-0"
            style={{ perspective: '1600px' }}
          >
            <button
              type="button"
              onClick={goPrev}
              className="hidden sm:block w-[32vw] max-w-[420px] aspect-[16/10] shrink-0 overflow-hidden rounded-2xl opacity-35 hover:opacity-60 transition-all duration-700"
              style={{ transform: 'rotateY(18deg) scale(0.9)' }}
            >
              <ProjectVisualShowcase slug={PROJECTS[prevIdx].slug} variant="overview" className="w-full h-full" />
            </button>

            <Link
              to={`/projects/${active.slug}`}
              className="group relative w-[74vw] sm:w-[64vw] md:w-[56vw] max-w-[820px] aspect-[16/10] shrink-0 overflow-hidden rounded-2xl border border-white/15 shadow-[0_40px_100px_rgba(0,0,0,0.92)] transition-all duration-700"
            >
              <ProjectVisualShowcase slug={active.slug} variant="hero" className="w-full h-full" />
            </Link>

            <button
              type="button"
              onClick={goNext}
              className="hidden sm:block w-[32vw] max-w-[420px] aspect-[16/10] shrink-0 overflow-hidden rounded-2xl opacity-35 hover:opacity-60 transition-all duration-700"
              style={{ transform: 'rotateY(-18deg) scale(0.9)' }}
            >
              <ProjectVisualShowcase slug={PROJECTS[nextIdx].slug} variant="overview" className="w-full h-full" />
            </button>
          </div>
        </div>

        {/* Clearly readable project name + short label under image */}
        <div className="mt-6 text-center px-[6%] max-w-2xl">
          <Link to={`/projects/${active.slug}`} className="group inline-block">
            <p className="text-lg sm:text-xl font-semibold text-white group-hover:text-[#f69f33] transition-colors">
              {t(active.name)}
            </p>
            <p className="text-sm sm:text-base text-[#ddd3c8] mt-1">
              {t(active.category)} &middot; {t(active.shortTagline)}
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
