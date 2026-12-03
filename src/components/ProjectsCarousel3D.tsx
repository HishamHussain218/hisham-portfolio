import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Lock, Monitor } from 'lucide-react';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS, UI_COPY } from '../data/portfolioData';
import type { ProjectData } from '../types/portfolio';
import { RequestToViewModal } from './RequestToViewModal';

interface ProjectTextureSpec {
  slug: string;
  kind: 'mobile' | 'desktop';
  fallbackScreens: [string, string, string];
  glowPrimary: string;
  glowSecondary: string;
  bgTop: string;
  bgBottom: string;
}

const PROJECT_SPECS: Record<string, ProjectTextureSpec> = {
  'fi-el-sekka': {
    slug: 'fi-el-sekka',
    kind: 'mobile',
    fallbackScreens: ['/projects/fi-el-sekka/1.jpg', '/projects/fi-el-sekka/2.jpg', '/projects/fi-el-sekka/3.jpg'],
    glowPrimary: 'rgba(217, 249, 43, 0.45)',
    glowSecondary: 'rgba(56, 189, 248, 0.28)',
    bgTop: '#243010',
    bgBottom: '#101812',
  },
  foubee: {
    slug: 'foubee',
    kind: 'mobile',
    fallbackScreens: ['/projects/foubee/1.jpg', '/projects/foubee/2.jpg', '/projects/foubee/3.jpg'],
    glowPrimary: 'rgba(59, 130, 246, 0.5)',
    glowSecondary: 'rgba(249, 115, 22, 0.42)',
    bgTop: '#162d66',
    bgBottom: '#1e1b4b',
  },
  foxus: {
    slug: 'foxus',
    kind: 'mobile',
    fallbackScreens: ['/projects/foxus/1.jpg', '/projects/foxus/2.jpg', '/projects/foxus/3.jpg'],
    glowPrimary: 'rgba(249, 115, 22, 0.5)',
    glowSecondary: 'rgba(59, 130, 246, 0.34)',
    bgTop: '#4a1d0b',
    bgBottom: '#1c1229',
  },
  tamayyoz: {
    slug: 'tamayyoz',
    kind: 'desktop',
    fallbackScreens: ['/projects/tamayyoz/1.jpg', '/projects/tamayyoz/2.jpg', '/projects/tamayyoz/3.jpg'],
    glowPrimary: 'rgba(250, 204, 21, 0.44)',
    glowSecondary: 'rgba(139, 92, 246, 0.32)',
    bgTop: '#3a2e0b',
    bgBottom: '#18142b',
  },
  'b2-souq': {
    slug: 'b2-souq',
    kind: 'desktop',
    fallbackScreens: ['/projects/b2-souq/1.png', '/projects/b2-souq/2.png', '/projects/b2-souq/3.png'],
    glowPrimary: 'rgba(37, 99, 235, 0.54)',
    glowSecondary: 'rgba(250, 204, 21, 0.36)',
    bgTop: '#102a6b',
    bgBottom: '#0f172a',
  },
  'solutions-castle': {
    slug: 'solutions-castle',
    kind: 'desktop',
    fallbackScreens: ['/assets/projects/solutions-castle/1.png', '/assets/projects/solutions-castle/2.png', '/assets/projects/solutions-castle/3.png'],
    glowPrimary: 'rgba(14, 165, 233, 0.48)',
    glowSecondary: 'rgba(245, 158, 11, 0.34)',
    bgTop: '#0d2240',
    bgBottom: '#111827',
  },
};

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
    float dist = roundedBoxSDF(aspectUv, halfSize, 0.045);
    float alphaMask = 1.0 - smoothstep(-0.004, 0.004, dist);
    if (alphaMask < 0.01) discard;

    // Horizontal RGB chromatic aberration (zero at center, vivid on off-center cards)
    float r = texture2D(uTexture, clamp(vUv + vec2(-uChromatic, 0.0), 0.001, 0.999)).r;
    float g = texture2D(uTexture, clamp(vUv, 0.001, 0.999)).g;
    float b = texture2D(uTexture, clamp(vUv + vec2(uChromatic, 0.0), 0.001, 0.999)).b;

    vec3 col = vec3(r, g, b) * uBrightness;
    gl_FragColor = vec4(col, uOpacity * alphaMask);
  }
`;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCrispImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  // Progressive 50% halving avoids single-step bilinear aliasing on small UI text
  let cur: HTMLImageElement | HTMLCanvasElement = img;
  let cw = img.width;
  let ch = img.height;

  while (cw * 0.5 > dw * 1.25 && ch * 0.5 > dh * 1.25) {
    const half = document.createElement('canvas');
    half.width = Math.round(cw * 0.5);
    half.height = Math.round(ch * 0.5);
    const hctx = half.getContext('2d')!;
    hctx.imageSmoothingEnabled = true;
    hctx.imageSmoothingQuality = 'high';
    hctx.drawImage(cur, 0, 0, half.width, half.height);
    cur = half;
    cw = half.width;
    ch = half.height;
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(cur, dx, dy, dw, dh);
}

function drawPhoneDevice(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const bezel = Math.round(w * 0.042);
  const outerR = Math.round(w * 0.145);
  const innerR = Math.round(outerR - bezel * 0.65);

  ctx.save();
  // Deep realistic studio shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 24;

  // Metallic dark-titanium chassis
  const chassisGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  chassisGrad.addColorStop(0, '#32323a');
  chassisGrad.addColorStop(0.5, '#19191e');
  chassisGrad.addColorStop(1, '#26262e');
  roundRectPath(ctx, x, y, w, h, outerR);
  ctx.fillStyle = chassisGrad;
  ctx.fill();

  // Crisp subtle rim highlight
  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.stroke();

  // Clip inner screen & draw real UI image preserving aspect ratio (cover-top)
  const sx = x + bezel;
  const sy = y + bezel;
  const sw = w - bezel * 2;
  const sh = h - bezel * 2;
  roundRectPath(ctx, sx, sy, sw, sh, innerR);
  ctx.clip();
  const imgAspect = img.width / img.height;
  const boxAspect = sw / sh;
  let drawW = sw;
  let drawH = sh;
  if (imgAspect > boxAspect) {
    drawH = sh;
    drawW = sh * imgAspect;
  } else {
    drawW = sw;
    drawH = sw / imgAspect;
  }
  drawCrispImage(ctx, img, sx + (sw - drawW) / 2, sy, drawW, drawH);

  // Subtle screen glass reflection
  const sheen = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.09)');
  sheen.addColorStop(0.35, 'rgba(255, 255, 255, 0)');
  sheen.addColorStop(1, 'rgba(0, 0, 0, 0.08)');
  ctx.fillStyle = sheen;
  ctx.fillRect(sx, sy, sw, sh);
  ctx.restore();
}

function drawWebFrame(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const bezel = 10;
  const outerR = 20;
  const innerR = 12;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
  ctx.shadowBlur = 48;
  ctx.shadowOffsetY = 24;

  const frameGrad = ctx.createLinearGradient(x, y, x, y + h);
  frameGrad.addColorStop(0, '#2c2c34');
  frameGrad.addColorStop(1, '#141418');
  roundRectPath(ctx, x, y, w, h, outerR);
  ctx.fillStyle = frameGrad;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.stroke();

  const sx = x + bezel;
  const sy = y + bezel;
  const sw = w - bezel * 2;
  const sh = h - bezel * 2;
  roundRectPath(ctx, sx, sy, sw, sh, innerR);
  ctx.clip();

  // Draw crisp top-aligned web screenshot
  const imgAspect = img.width / img.height;
  const boxAspect = sw / sh;
  let drawW = sw;
  let drawH = sh;
  if (imgAspect > boxAspect) {
    drawH = sh;
    drawW = sh * imgAspect;
  } else {
    drawW = sw;
    drawH = sw / imgAspect;
  }
  drawCrispImage(ctx, img, sx + (sw - drawW) / 2, sy, drawW, drawH);
  ctx.restore();
}

async function loadFirstAvailable(candidates: string[]): Promise<HTMLImageElement | null> {
  for (const src of candidates) {
    try {
      return await loadImage(src);
    } catch {
      // try next candidate
    }
  }
  return null;
}

function drawCustomSceneBackground(
  ctx: CanvasRenderingContext2D,
  slug: string,
  W: number,
  H: number
) {
  ctx.save();
  if (slug === 'fi-el-sekka') {
    // Express highway light trails & architectural bridge arc
    ctx.strokeStyle = 'rgba(217, 249, 43, 0.14)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, H * (0.58 + i * 0.04));
      ctx.quadraticCurveTo(W * 0.5, H * (0.45 + i * 0.025), W, H * (0.64 + i * 0.03));
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 1.15, W * 0.55, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (slug === 'foubee') {
    // Subtle honeycomb / playful geometric rings for child development
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.12)';
    ctx.lineWidth = 1.8;
    const hexR = 54;
    for (let gx = 100; gx < W; gx += 170) {
      for (let gy = 90; gy < H * 0.72; gy += 150) {
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI / 3) * k;
          const px = gx + hexR * Math.cos(a);
          const py = gy + hexR * Math.sin(a);
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (slug === 'foxus') {
    // Concentric marketplace radar / discovery pulse arcs
    for (let r = 220; r <= 760; r += 110) {
      ctx.strokeStyle = `rgba(249, 115, 22, ${0.16 - r / 6500})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 0.48, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (slug === 'tamayyoz') {
    // Neo-Brutalist architectural dot & diagonal grid
    ctx.fillStyle = 'rgba(250, 204, 21, 0.12)';
    for (let x = 60; x < W; x += 48) {
      for (let y = 60; y < H * 0.75; y += 48) {
        ctx.fillRect(x, y, 3, 3);
      }
    }
  } else if (slug === 'b2-souq') {
    // Clean isometric / perspective e-commerce grid
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.12)';
    ctx.lineWidth = 1.2;
    for (let x = -W * 0.2; x <= W * 1.2; x += 90) {
      ctx.beginPath();
      ctx.moveTo(W * 0.5 + (x - W * 0.5) * 0.4, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 120; y < H; y += 90) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  }
  ctx.restore();
}

async function buildProjectCardCanvas(slug: string): Promise<HTMLCanvasElement> {
  const spec = PROJECT_SPECS[slug] ?? PROJECT_SPECS['fi-el-sekka'];
  // Native 16:10.4 ratio at 2x Retina resolution (3200x2080) with zero Y-axis stretch
  const W = 3200;
  const H = 2080;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Load high-res screens first so we can derive a lush blurred ambient backdrop from the project's own UI
  const imgs = (
    await Promise.all(
      [1, 2, 3].map((n, idx) =>
        loadFirstAvailable([
          `/assets/projects/${slug}/${n}.png`,
          `/assets/projects/${slug}/${n}.jpg`,
          `/assets/projects/${slug}/${n}.webp`,
          spec.fallbackScreens[idx],
        ])
      )
    )
  ).filter((im): im is HTMLImageElement => im !== null);

  // 1. Check if user dropped a custom bg.jpg / bg.png in public/assets/projects/<slug>/
  const customBg = await loadFirstAvailable([
    `/assets/projects/${slug}/bg.jpg`,
    `/assets/projects/${slug}/bg.png`,
    `/assets/projects/${slug}/bg.webp`,
  ]);

  if (customBg) {
    ctx.save();
    ctx.filter = 'blur(28px)';
    ctx.drawImage(customBg, -60, -60, W + 120, H + 120);
    ctx.restore();
    ctx.fillStyle = 'rgba(10, 10, 16, 0.35)';
    ctx.fillRect(0, 0, W, H);
  } else {
    // Rich color-matched atmospheric gradient base
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, spec.bgTop);
    bg.addColorStop(0.55, spec.bgBottom);
    bg.addColorStop(1, '#12101a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Softly blurred, saturated ambient wash of the app's own primary screen behind the devices
    if (imgs[0]) {
      ctx.save();
      ctx.globalAlpha = 0.42;
      ctx.filter = 'blur(90px) saturate(165%)';
      ctx.drawImage(imgs[0], -160, -160, W + 320, H + 320);
      ctx.restore();
    }

    // Frosted dark-tinted veil so devices pop with crisp contrast
    ctx.fillStyle = 'rgba(12, 12, 18, 0.32)';
    ctx.fillRect(0, 0, W, H);

    // Vibrant blurred bokeh / spotlight orbs matched to the project palette
    const glow1 = ctx.createRadialGradient(W * 0.3, H * 0.32, 40, W * 0.3, H * 0.32, 1100);
    glow1.addColorStop(0, spec.glowPrimary);
    glow1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    const glow2 = ctx.createRadialGradient(W * 0.74, H * 0.68, 30, W * 0.74, H * 0.68, 980);
    glow2.addColorStop(0, spec.glowSecondary);
    glow2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    drawCustomSceneBackground(ctx, slug, W, H);
  }

  // Subtle frosted floor gradient for depth
  const floorGrad = ctx.createLinearGradient(0, H * 0.76, 0, H);
  floorGrad.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
  floorGrad.addColorStop(0.03, 'rgba(8, 8, 14, 0.25)');
  floorGrad.addColorStop(1, 'rgba(6, 6, 12, 0.55)');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, H * 0.76, W, H * 0.24);

  if (spec.kind === 'mobile' && imgs.length >= 3) {
    // 3 sleek iPhones (center elevated & larger, left/right flanking)
    const sideW = 610;
    const sideH = 1330;
    const centerW = 680;
    const centerH = 1480;

    drawPhoneDevice(ctx, imgs[0], 460, 410, sideW, sideH);
    drawPhoneDevice(ctx, imgs[2], W - 460 - sideW, 410, sideW, sideH);
    drawPhoneDevice(ctx, imgs[1], (W - centerW) / 2, 275, centerW, centerH);
  } else if (imgs[0]) {
    // Single crisp large centered Desktop Display frame using high-res 1.png
    const mainW = 2280;
    const mainH = 1620;
    drawWebFrame(ctx, imgs[0], (W - mainW) / 2, 230, mainW, mainH);
  } else {
    // Clean studio placeholder card when screenshot hasn't been added yet
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    roundRectPath(ctx, (W - 2280) / 2, 230, 2280, 1620, 40);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 96px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(slug.replace(/-/g, ' ').toUpperCase(), W / 2, H / 2);
    ctx.restore();
  }

  return canvas;
}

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

    const planeAspect = 1600 / 1040;
    const planeW = 3.65;
    const planeH = planeW / planeAspect;
    const geo = new THREE.PlaneGeometry(planeW, planeH, 40, 16);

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
          uOpacity: { value: idx === 0 ? 1 : 0.55 },
          uBrightness: { value: idx === 0 ? 1 : 0.52 },
          uChromatic: { value: 0 },
          uRadius: { value: 7.4 },
          uPlaneAspect: { value: planeAspect },
        },
      });

      buildProjectCardCanvas(proj.slug).then((cardCanvas) => {
        const tex = new THREE.CanvasTexture(cardCanvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(16, renderer?.capabilities.getMaxAnisotropy() || 8);
        tex.generateMipmaps = false;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        mat.uniforms.uTexture.value = tex;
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
      currentIdxRef.current += (targetIdxRef.current - currentIdxRef.current) * 0.08;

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
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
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
        fullHeight ? 'h-[calc(100svh-82px)] min-h-[580px] max-h-[920px] py-6 sm:py-8' : 'py-14 sm:py-20'
      }`}
    >
      {/* Top Center: Active Project Title + Short Label */}
      <div className="relative z-20 text-center px-[6%] max-w-3xl">
        <TitleTag className="heading-a text-[30px] sm:text-[48px] md:text-[56px] text-white tracking-[-0.01em] leading-none">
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
          className="w-full h-[330px] sm:h-[430px] md:h-[490px] cursor-grab active:cursor-grabbing select-none"
        />
      </div>

      {/* Bottom: Frosted Glass Pills + Subtle Prev/Next & 01 / 05 Counter */}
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
