import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Lock, Monitor } from 'lucide-react';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS, UI_COPY } from '../data/portfolioData';
import type { ProjectData } from '../types/portfolio';
import { RequestToViewModal } from './RequestToViewModal';

const PROJECT_IMAGES: Record<string, string> = {
  'fi-el-sekka': '/projects/fi-el-sekka.jpg',
  foubee: '/projects/foubee.jpg',
  foxus: '/projects/foxus.jpg',
  tamayyoz: '/projects/tamayyoz.jpg',
  'b2-souq': '/projects/b2-souq.png',
};

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uCurve;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float normX = (uv.x - 0.5) * 2.0;
    pos.z -= normX * normX * uCurve;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uOpacity;
  uniform float uChromatic;
  uniform float uPlaneAspect;
  uniform float uTexAspect;

  float roundedBoxSDF(vec2 centerPos, vec2 size, float radius) {
    return length(max(abs(centerPos) - size + radius, 0.0)) - radius;
  }

  vec2 coverUv(vec2 uv) {
    vec2 s = vec2(1.0);
    if (uTexAspect > uPlaneAspect) {
      s.x = uPlaneAspect / uTexAspect;
      return vec2(uv.x * s.x + (1.0 - s.x) * 0.5, uv.y);
    } else {
      s.y = uTexAspect / uPlaneAspect;
      return vec2(uv.x, uv.y * s.y + (1.0 - s.y) * 0.5);
    }
  }

  void main() {
    // Rounded corners SDF in UV space
    vec2 aspectUv = vec2((vUv.x - 0.5) * uPlaneAspect, vUv.y - 0.5);
    vec2 halfSize = vec2(0.5 * uPlaneAspect, 0.5);
    float dist = roundedBoxSDF(aspectUv, halfSize, 0.045);
    float alphaMask = 1.0 - smoothstep(-0.004, 0.004, dist);
    if (alphaMask < 0.01) discard;

    vec2 uv = coverUv(vUv);

    // Chromatic aberration on flanking slides
    float r = texture2D(uTexture, clamp(uv + vec2(uChromatic, 0.0), 0.001, 0.999)).r;
    float g = texture2D(uTexture, clamp(uv, 0.001, 0.999)).g;
    float b = texture2D(uTexture, clamp(uv - vec2(uChromatic, 0.0), 0.001, 0.999)).b;

    vec3 col = vec3(r, g, b);

    // Subtle edge vignette
    float vig = smoothstep(0.95, 0.35, length(vUv - 0.5));
    col *= mix(0.88, 1.0, vig);

    gl_FragColor = vec4(col, uOpacity * alphaMask);
  }
`;

interface ProjectsCarousel3DProps {
  headingAs?: 'h1' | 'h2';
  fullHeight?: boolean;
}

export function ProjectsCarousel3D({
  headingAs = 'h2',
  fullHeight = false,
}: ProjectsCarousel3DProps) {
  const { t, isRTL } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const [requestProject, setRequestProject] = useState<ProjectData | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const targetIdxRef = useRef(0);
  const currentIdxRef = useRef(0);
  const isRTLRef = useRef(isRTL);
  isRTLRef.current = isRTL;

  const total = PROJECTS.length;
  const active = PROJECTS[activeIdx];

  const setSlide = useCallback(
    (next: number) => {
      const wrapped = ((next % total) + total) % total;
      setActiveIdx(wrapped);

      // Shortest rotational delta for smooth continuous wrapping
      const curMod = ((targetIdxRef.current % total) + total) % total;
      let delta = wrapped - curMod;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      targetIdxRef.current += delta;
    },
    [total]
  );

  const goPrev = useCallback(() => setSlide(activeIdx - 1), [activeIdx, setSlide]);
  const goNext = useCallback(() => setSlide(activeIdx + 1), [activeIdx, setSlide]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') isRTL ? goNext() : goPrev();
      if (e.key === 'ArrowRight') isRTL ? goPrev() : goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isRTL, goNext, goPrev]);

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const planeAspect = 1.54;
    const planeW = 3.55;
    const planeH = planeW / planeAspect;
    const geo = new THREE.PlaneGeometry(planeW, planeH, 32, 16);

    const meshes: THREE.Mesh[] = [];
    const materials: THREE.ShaderMaterial[] = [];

    PROJECTS.forEach((proj, idx) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTexture: { value: null },
          uOpacity: { value: idx === 0 ? 1 : 0.48 },
          uChromatic: { value: 0 },
          uCurve: { value: 0.34 },
          uPlaneAspect: { value: planeAspect },
          uTexAspect: { value: planeAspect },
        },
      });

      loader.load(PROJECT_IMAGES[proj.slug], (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer?.capabilities.getMaxAnisotropy() || 4);
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        mat.uniforms.uTexture.value = tex;
        if (tex.image) {
          mat.uniforms.uTexAspect.value = tex.image.width / tex.image.height;
        }
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData = { index: idx };
      scene.add(mesh);
      meshes.push(mesh);
      materials.push(mat);
    });

    // Pointer interaction: click side card OR horizontal swipe/drag
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragStartX = 0;
    let isDragging = false;
    let mouseParallaxX = 0;
    let mouseParallaxY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouseParallaxX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.14;
      mouseParallaxY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.08;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      const dx = e.clientX - dragStartX;

      if (Math.abs(dx) > 42) {
        const step = dx < 0 ? 1 : -1;
        setSlide(activeIdxRef.current + (isRTLRef.current ? -step : step));
        return;
      }

      // Check if user clicked a flanking card
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(meshes);
      if (hits.length > 0) {
        const hitIdx = hits[0].object.userData.index as number;
        if (hitIdx !== activeIdxRef.current) {
          setSlide(hitIdx);
        }
      }
    };

    const activeIdxRef = { current: activeIdx };
    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.fov = w < 640 ? 48 : 40;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    onResize();
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const animate = () => {
      activeIdxRef.current = ((Math.round(targetIdxRef.current) % total) + total) % total;
      currentIdxRef.current += (targetIdxRef.current - currentIdxRef.current) * 0.085;

      const isMobile = (container.clientWidth || window.innerWidth) < 640;
      const spreadX = isMobile ? 3.5 : 3.95;

      meshes.forEach((mesh, i) => {
        let diff = i - currentIdxRef.current;
        while (diff > total / 2) diff -= total;
        while (diff < -total / 2) diff += total;

        const dir = isRTLRef.current ? -diff : diff;
        const absDiff = Math.abs(diff);

        mesh.position.x = dir * spreadX;
        mesh.position.z = -absDiff * 1.45;
        mesh.position.y = -absDiff * 0.06;

        mesh.rotation.y = dir * -0.44 + (absDiff < 0.35 ? mouseParallaxX : 0);
        mesh.rotation.x = absDiff < 0.35 ? mouseParallaxY : 0;

        const scale = Math.max(0.68, 1 - absDiff * 0.16);
        mesh.scale.setScalar(scale);

        const mat = materials[i];
        mat.uniforms.uOpacity.value = isMobile
          ? Math.max(0, 1 - absDiff * 1.15)
          : absDiff > 1.75
          ? 0
          : Math.max(0, 1 - absDiff * 0.52);

        mat.uniforms.uChromatic.value = Math.min(0.014, absDiff * 0.011);
      });

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      materials.forEach((m) => {
        const tex = m.uniforms.uTexture.value as THREE.Texture | null;
        tex?.dispose();
        m.dispose();
      });
      renderer?.dispose();
      if (domEl && container.contains(domEl)) {
        container.removeChild(domEl);
      }
    };
  }, [setSlide, total]);

  const TitleTag = headingAs;

  return (
    <div
      className={`relative w-full flex flex-col items-center justify-between ${
        fullHeight ? 'min-h-[calc(100vh-82px)] py-6 sm:py-8' : 'py-16 sm:py-20'
      }`}
    >
      {/* Top Center: Active Project Title + Short Label */}
      <div className="relative z-20 text-center px-[6%] max-w-3xl">
        <TitleTag className="heading-a text-4xl sm:text-5xl md:text-6xl text-white tracking-[0.04em] transition-all duration-300">
          {t(active.name)}
        </TitleTag>
        <p className="subtitle-tech text-xs sm:text-sm text-[#f2af71] mt-2 tracking-[0.14em]">
          {t(active.category)} &middot; {t(active.shortTagline)}
        </p>
      </div>

      {/* Middle: Full-bleed Three.js 3D Curved Carousel */}
      <div className="relative w-full my-2 sm:my-4">
        <button
          type="button"
          onClick={isRTL ? goNext : goPrev}
          aria-label="Previous Project"
          className="absolute start-3 sm:start-[5%] md:start-[8%] top-1/2 -translate-y-1/2 z-30 p-3 rounded-full glass-pill text-[#f69f33] hover:text-white"
        >
          {isRTL ? <ChevronRight size={24} strokeWidth={1.75} /> : <ChevronLeft size={24} strokeWidth={1.75} />}
        </button>

        <button
          type="button"
          onClick={isRTL ? goPrev : goNext}
          aria-label="Next Project"
          className="absolute end-3 sm:end-[5%] md:end-[8%] top-1/2 -translate-y-1/2 z-30 p-3 rounded-full glass-pill text-[#f69f33] hover:text-white"
        >
          {isRTL ? <ChevronLeft size={24} strokeWidth={1.75} /> : <ChevronRight size={24} strokeWidth={1.75} />}
        </button>

        <div
          ref={stageRef}
          className="w-full h-[300px] sm:h-[400px] md:h-[460px] cursor-grab active:cursor-grabbing select-none"
        />
      </div>

      {/* Bottom: Frosted Glass Action Pills + Counter */}
      <div className="relative z-20 flex flex-col items-center gap-4 px-[6%]">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to={`/projects/${active.slug}`}
            className="glass-pill inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-white"
          >
            <Monitor size={15} className="text-[#f69f33]" />
            <span>{t(UI_COPY.actions.viewCaseStudy)}</span>
            {isRTL ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
          </Link>

          <button
            type="button"
            onClick={() => setRequestProject(active)}
            className="glass-pill inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-[#ffc369]"
          >
            <Lock size={14} className="text-[#f69f33]" />
            <span>{t(UI_COPY.actions.requestToView)}</span>
          </button>
        </div>

        <span className="font-tech text-sm tracking-[0.22em] text-[#ddd3c8] tabular-nums">
          {active.indexLabel} / 0{total}
        </span>
      </div>

      <RequestToViewModal project={requestProject} onClose={() => setRequestProject(null)} />
    </div>
  );
}
