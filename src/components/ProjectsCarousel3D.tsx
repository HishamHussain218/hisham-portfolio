import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Lock, Monitor } from 'lucide-react';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS, UI_COPY } from '../data/portfolioData';
import type { ProjectData } from '../types/portfolio';
import { RequestToViewModal } from './RequestToViewModal';

// World-space concave cylinder warp: every card bends continuously along one shared cylinder
const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uRadius;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    float theta = worldPos.x / uRadius;
    worldPos.x = uRadius * sin(theta);
    worldPos.z += uRadius * (1.0 - cos(theta));
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uOpacity;
  uniform float uChromatic;
  uniform float uBrightness;
  uniform float uPlaneAspect;

  float roundedBoxSDF(vec2 centerPos, vec2 size, float radius) {
    return length(max(abs(centerPos) - size + radius, 0.0)) - radius;
  }

  void main() {
    vec2 aspectUv = vec2((vUv.x - 0.5) * uPlaneAspect, vUv.y - 0.5);
    vec2 halfSize = vec2(0.5 * uPlaneAspect, 0.5);
    float dist = roundedBoxSDF(aspectUv, halfSize, 0.012);
    float alphaMask = 1.0 - smoothstep(-0.004, 0.004, dist);
    if (alphaMask < 0.01) discard;

    vec4 centerSample = texture2D(uTexture, clamp(vUv, 0.001, 0.999));
    float r = texture2D(uTexture, clamp(vUv + vec2(-uChromatic, 0.0), 0.001, 0.999)).r;
    float g = centerSample.g;
    float b = texture2D(uTexture, clamp(vUv + vec2(uChromatic, 0.0), 0.001, 0.999)).b;
    float aR = texture2D(uTexture, clamp(vUv + vec2(-uChromatic, 0.0), 0.001, 0.999)).a;
    float aB = texture2D(uTexture, clamp(vUv + vec2(uChromatic, 0.0), 0.001, 0.999)).a;
    float texAlpha = max(centerSample.a, max(aR, aB));

    vec3 col = vec3(r, g, b) * uBrightness;
    gl_FragColor = vec4(col, texAlpha * uOpacity * alphaMask);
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
  const needsRenderRef = useRef(true);
  const isRTLRef = useRef(isRTL);
  isRTLRef.current = isRTL;

  useEffect(() => {
    needsRenderRef.current = true;
  }, [isRTL]);

  const total = PROJECTS.length;
  const active = PROJECTS[activeIdx];

  const setSlide = useCallback(
    (next: number) => {
      const wrapped = ((next % total) + total) % total;
      setActiveIdx(wrapped);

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
    const height = container.clientHeight || 520;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const planeAspect = 1920 / 1248;
    const planeW = 3.7;
    const planeH = planeW / planeAspect;
    const geo = new THREE.PlaneGeometry(planeW, planeH, 24, 1);

    const loader = new THREE.TextureLoader();
    const meshes: THREE.Mesh[] = [];
    const materials: THREE.ShaderMaterial[] = [];
    let disposed = false;
    needsRenderRef.current = true;

    PROJECTS.forEach((proj, idx) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTexture: { value: null },
          uOpacity: { value: idx === 0 ? 1 : 0.55 },
          uBrightness: { value: idx === 0 ? 1 : 0.52 },
          uChromatic: { value: 0 },
          uRadius: { value: 7.4 },
          uPlaneAspect: { value: planeAspect },
        },
      });

      // Load pre-rendered sharp 1920x1248 JPG directly into WebGL texture
      loader.load(`/assets/cards/${proj.slug}.jpg`, (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(16, renderer?.capabilities.getMaxAnisotropy() || 8);
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        mat.uniforms.uTexture.value = tex;
        needsRenderRef.current = true;
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData = { index: idx };
      scene.add(mesh);
      meshes.push(mesh);
      materials.push(mat);
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragStartX = 0;
    let isDragging = false;
    const activeIdxRef = { current: activeIdx };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      const dx = e.clientX - dragStartX;

      if (Math.abs(dx) > 40) {
        const step = dx < 0 ? 1 : -1;
        setSlide(activeIdxRef.current + (isRTLRef.current ? -step : step));
        return;
      }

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

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 520;
      const isMobile = w < 640;
      camera.aspect = w / h;
      camera.fov = isMobile ? 42 : 40;
      if (isMobile) {
        const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const zForWidth = planeW / 0.86 / (2 * tanHalfFov * camera.aspect);
        const zForHeight = planeH / 0.86 / (2 * tanHalfFov);
        camera.position.z = Math.max(zForWidth, zForHeight);
      } else {
        camera.position.z = 6.2;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      needsRenderRef.current = true;
    };
    onResize();
    window.addEventListener('resize', onResize);

    let isInView = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
        if (isInView) needsRenderRef.current = true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const animate = () => {
      if (isInView && !document.hidden) {
        const delta = targetIdxRef.current - currentIdxRef.current;
        const isMoving = Math.abs(delta) > 0.0005;

        if (isMoving || needsRenderRef.current) {
          activeIdxRef.current = ((Math.round(targetIdxRef.current) % total) + total) % total;
          if (isMoving) {
            currentIdxRef.current += delta * 0.1;
          } else {
            currentIdxRef.current = targetIdxRef.current;
          }

          const isMobile = (container.clientWidth || window.innerWidth) < 640;
          const spacingX = isMobile ? 3.8 : 4.25;

          meshes.forEach((mesh, i) => {
            let diff = i - currentIdxRef.current;
            while (diff > total / 2) diff -= total;
            while (diff < -total / 2) diff += total;

            const dir = isRTLRef.current ? -diff : diff;
            const absDiff = Math.abs(diff);

            mesh.position.x = dir * spacingX;
            mesh.position.z = 0;
            mesh.position.y = 0;

            const mat = materials[i];
            mat.uniforms.uOpacity.value = isMobile
              ? Math.max(0, 1 - absDiff * 1.15)
              : absDiff > 1.75
              ? 0
              : Math.max(0, 1 - absDiff * 0.35);

            mat.uniforms.uBrightness.value = Math.max(0.45, 1 - absDiff * 0.48);
            mat.uniforms.uChromatic.value = Math.min(0.022, absDiff * 0.017);
          });

          renderer?.render(scene, camera);
          needsRenderRef.current = false;
        }
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(rafId);
      domEl.removeEventListener('pointerdown', onPointerDown);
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
        fullHeight ? 'h-[calc(100svh-82px)] min-h-[580px] max-h-[920px] py-6 sm:py-8' : 'py-6 sm:py-16'
      }`}
    >
      {/* Pellucid-style Gold Horizontal Timeline Stepper */}
      <div className="relative z-20 w-full max-w-[960px] mx-auto px-[6%] mb-5 sm:mb-8">
        <div
          className="relative grid items-start pb-2"
          style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
        >
          {/* Thin gold horizontal track aligned to exact dot center */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[12px] -translate-y-1/2 h-[1px] bg-gradient-to-r from-[#f69f33]/20 via-[#f69f33]/60 to-[#f69f33]/20"
            style={{ left: `${50 / total}%`, right: `${50 / total}%` }}
          />
          {PROJECTS.map((proj, idx) => {
            const isActive = idx === activeIdx;
            const fullName = t(proj.name);
            const shortLabel = fullName.split(' — ')[0];
            return (
              <button
                key={proj.slug}
                type="button"
                onClick={() => setSlide(idx)}
                aria-label={fullName}
                aria-current={isActive ? 'step' : undefined}
                className="relative z-10 flex flex-col items-center gap-1.5 group px-1"
              >
                <span className="h-6 w-6 flex items-center justify-center">
                  <span
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-[#ffc369] scale-125 shadow-[0_0_14px_rgba(246,159,51,0.95)]'
                        : 'bg-[#02030a] border border-[#f69f33]/50 group-hover:border-[#ffc369] group-hover:scale-110'
                    }`}
                  />
                </span>
                <span
                  className={`hidden sm:block font-tech text-[10px] md:text-[11px] tracking-[0.12em] uppercase transition-colors text-center truncate max-w-full ${
                    isActive
                      ? 'text-[#f4efe4] font-semibold'
                      : 'text-[#8f8f8f] group-hover:text-[#f2af71]'
                  }`}
                >
                  {shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Center: Active Project Title + Short Label */}
      <div className="relative z-20 text-center px-[6%] max-w-3xl">
        <TitleTag className="heading-a text-[28px] sm:text-[48px] md:text-[56px] text-white tracking-[-0.01em] leading-none">
          {t(active.name)}
        </TitleTag>
        <p className="subtitle-tech text-[11px] sm:text-[13px] text-[#ddd3c8]/75 mt-2.5 tracking-[0.06em]">
          {t(active.category)} &middot; {t(active.shortTagline)}
        </p>
      </div>

      {/* Middle: Full-bleed World-Space Cylindrical Curved WebGL Stage */}
      <div className="relative w-full flex-1 flex items-center justify-center my-2">
        <div
          ref={stageRef}
          className="w-full h-[270px] sm:h-[430px] md:h-[490px] cursor-grab active:cursor-grabbing select-none"
        />
      </div>

      {/* Bottom: Frosted Glass Pills + Subtle Prev/Next & 01 / 06 Counter */}
      <div className="relative z-20 flex flex-col items-center gap-4 px-[6%]">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Link
            to={`/projects/${active.slug}`}
            className="glass-pill inline-flex items-center gap-2 h-[40px] sm:h-[44px] px-5 rounded-full text-[13px] sm:text-sm font-medium text-white"
          >
            <Monitor size={15} className="text-[#f69f33]" />
            <span>{t(UI_COPY.actions.viewCaseStudy)}</span>
            {isRTL ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
          </Link>

          <button
            type="button"
            onClick={() => setRequestProject(active)}
            className="glass-pill inline-flex items-center gap-2 h-[40px] sm:h-[44px] px-5 rounded-full text-[13px] sm:text-sm font-medium text-[#ffc369]"
          >
            <Lock size={14} className="text-[#f69f33]" />
            <span>{t(UI_COPY.actions.requestToView)}</span>
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={isRTL ? goNext : goPrev}
            aria-label="Previous Project"
            className="p-1.5 text-[#c5bdad] hover:text-[#f69f33] transition-colors"
          >
            {isRTL ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          <span className="font-tech text-sm tracking-[0.18em] text-[#ddd3c8] tabular-nums">
            {active.indexLabel}/0{total}
          </span>
          <button
            type="button"
            onClick={isRTL ? goPrev : goNext}
            aria-label="Next Project"
            className="p-1.5 text-[#c5bdad] hover:text-[#f69f33] transition-colors"
          >
            {isRTL ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>
      </div>

      <RequestToViewModal project={requestProject} onClose={() => setRequestProject(null)} />
    </div>
  );
}
