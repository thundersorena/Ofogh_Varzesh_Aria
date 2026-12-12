import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Layers, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { cn, prefersReducedMotion } from '../../lib/utils';
import { SafeImage } from '../ui/SafeImage';

type MaterialPresetId = 'pvc' | 'granule' | 'epoxy' | 'acrylic';

interface MaterialPreset {
  id: MaterialPresetId;
  label: string;
  subtitle: string;
  baseColor: string;
  accentColor: string;
  roughness: number;
  metalness: number;
  clearcoat: number;
  pattern: 'grain' | 'speckle' | 'satin' | 'court';
  layers: { name: string; color: string }[];
}

const MATERIAL_PRESETS: MaterialPreset[] = [
  {
    id: 'pvc',
    label: 'PVC ورزشی',
    subtitle: 'ساختار چندلایه با رویه مات و فوم جذب ضربه',
    baseColor: '#2B3036',
    accentColor: '#F58220',
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.25,
    pattern: 'grain',
    layers: [
      { name: 'لایه محافظ سطحی (Wear Layer)', color: '#3B4048' },
      { name: 'هسته تقویت‌شده فایبرگلاس', color: '#E5E5E0' },
      { name: 'فوم سلول‌بسته جذب ضربه', color: '#F58220' },
      { name: 'زیرسازی بتنی تراز', color: '#1F1F1F' },
    ],
  },
  {
    id: 'granule',
    label: 'گرانولی EPDM',
    subtitle: 'تراکم بالا با دانه‌بندی لاستیکی ضدلغزش',
    baseColor: '#191A1C',
    accentColor: '#F58220',
    roughness: 0.85,
    metalness: 0.02,
    clearcoat: 0.0,
    pattern: 'speckle',
    layers: [
      { name: 'رویه متراکم EPDM رنگی', color: '#222428' },
      { name: 'لایه میانی گرانول بازیافتی', color: '#34363B' },
      { name: 'چسب پلی‌یورتان صنعتی', color: '#C66614' },
      { name: 'زیرسازی بتنی تراز', color: '#1F1F1F' },
    ],
  },
  {
    id: 'epoxy',
    label: 'اپوکسی صنعتی',
    subtitle: 'روکش یکپارچه ساتن با مقاومت مکانیکی بالا',
    baseColor: '#3A4046',
    accentColor: '#FFFFFF',
    roughness: 0.2,
    metalness: 0.1,
    clearcoat: 0.85,
    pattern: 'satin',
    layers: [
      { name: 'تاپ‌کوت ساتن ضدسایش', color: '#4B525A' },
      { name: 'لایه میانی اپوکسی خودتراز', color: '#636B74' },
      { name: 'پرایمر نفوذگر اپوکسی', color: '#F58220' },
      { name: 'دال بتنی صنعتی', color: '#1F1F1F' },
    ],
  },
  {
    id: 'acrylic',
    label: 'آکریلیک فضای باز',
    subtitle: 'پوشش مقاوم در برابر تابش UV و رطوبت',
    baseColor: '#9C4B1B',
    accentColor: '#FFFFFF',
    roughness: 0.68,
    metalness: 0.02,
    clearcoat: 0.1,
    pattern: 'court',
    layers: [
      { name: 'لایه نهایی آکریلیک مقاوم UV', color: '#C95E1B' },
      { name: 'لایه کوشن ارتجاعی', color: '#2D3238' },
      { name: 'فیلر آب‌بند سطحی', color: '#555A60' },
      { name: 'بستر آسفالت یا بتن روباز', color: '#1F1F1F' },
    ],
  },
];

function createProceduralSurfaceMaps(preset: MaterialPreset, maxAniso: number) {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  cCtx.fillStyle = preset.baseColor;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  if (preset.pattern === 'speckle') {
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 1.2 + Math.random() * 2.8;
      const roll = Math.random();
      cCtx.fillStyle =
        roll > 0.85 ? '#F58220' : roll > 0.55 ? '#5E6268' : roll > 0.25 ? '#2B2E33' : '#111214';
      cCtx.beginPath();
      cCtx.arc(x, y, r, 0, Math.PI * 2);
      cCtx.fill();

      const lum = Math.floor(90 + Math.random() * 140);
      bCtx.fillStyle = `rgb(${lum},${lum},${lum})`;
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();
    }
  } else if (preset.pattern === 'grain') {
    for (let y = 0; y < size; y += 3) {
      const alpha = 0.04 + Math.random() * 0.05;
      cCtx.fillStyle = `rgba(255,255,255,${alpha})`;
      cCtx.fillRect(0, y, size, 1);
      const lum = Math.floor(115 + Math.random() * 35);
      bCtx.fillStyle = `rgb(${lum},${lum},${lum})`;
      bCtx.fillRect(0, y, size, 2);
    }
    // Crisp architectural court line
    cCtx.fillStyle = '#FFFFFF';
    cCtx.fillRect(0, size * 0.22, size, 12);
    cCtx.fillStyle = preset.accentColor;
    cCtx.fillRect(size * 0.16, 0, 10, size);
  } else if (preset.pattern === 'satin') {
    const grad = cCtx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#363C42');
    grad.addColorStop(0.5, '#414850');
    grad.addColorStop(1, '#31363B');
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, size, size);
    // Subtle safety line stripe
    cCtx.fillStyle = '#F58220';
    cCtx.fillRect(0, size * 0.84, size, 14);
  } else if (preset.pattern === 'court') {
    for (let i = 0; i < 6000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const lum = Math.floor(105 + Math.random() * 65);
      bCtx.fillStyle = `rgb(${lum},${lum},${lum})`;
      bCtx.fillRect(x, y, 2, 2);
      cCtx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)';
      cCtx.fillRect(x, y, 2, 2);
    }
    // Two-tone court border
    cCtx.fillStyle = '#25292E';
    cCtx.fillRect(0, 0, size, size * 0.28);
    cCtx.fillStyle = '#FFFFFF';
    cCtx.fillRect(0, size * 0.28 - 6, size, 12);
  }

  const colorTex = new THREE.CanvasTexture(colorCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = maxAniso;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.anisotropy = maxAniso;

  return { colorTex, bumpTex };
}

export function FlooringSurfaceExplorer() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<MaterialPresetId>('pvc');
  const [exploded, setExploded] = useState<boolean>(true);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  const presetRef = useRef<MaterialPresetId>(selectedPreset);
  const explodedRef = useRef<boolean>(exploded);
  const resetTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    presetRef.current = selectedPreset;
  }, [selectedPreset]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (prefersReducedMotion()) {
      setWebglUnavailable(true);
      return;
    }

    // Probe WebGL2 & detect software WebGL
    let isSoftwareGl = false;
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) {
        setWebglUnavailable(true);
        return;
      }
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      setWebglUnavailable(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#101010');
    scene.fog = new THREE.Fog('#101010', 8, 18);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(3.2, 2.5, 4.1);
    camera.lookAt(0, 0.25, 0);

    // 3-Point Studio Lighting Rig
    const hemi = new THREE.HemisphereLight(0xdce6f2, 0x1a1a1a, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.1);
    keyLight.position.set(4.5, 6.5, 3.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf58220, 0.75);
    rimLight.position.set(-4.5, 2.2, -3.5);
    scene.add(rimLight);

    // Subtle ground stage
    const stageGeo = new THREE.PlaneGeometry(24, 24);
    const stageMat = new THREE.MeshStandardMaterial({
      color: 0x121212,
      roughness: 0.92,
      metalness: 0.05,
    });
    const stageMesh = new THREE.Mesh(stageGeo, stageMat);
    stageMesh.rotation.x = -Math.PI / 2;
    stageMesh.position.y = -0.35;
    stageMesh.receiveShadow = true;
    scene.add(stageMesh);

    // Composite 4-part architectural flooring sample assembly
    const assemblyGroup = new THREE.Group();
    scene.add(assemblyGroup);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Base subfloor concrete slab
    const baseGeo = new THREE.BoxGeometry(3.1, 0.14, 2.3);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x222326,
      roughness: 0.88,
      metalness: 0.05,
    });
    const baseSlab = new THREE.Mesh(baseGeo, baseMat);
    baseSlab.castShadow = true;
    baseSlab.receiveShadow = true;
    assemblyGroup.add(baseSlab);

    // Cushion / Primer layer
    const cushionGeo = new THREE.BoxGeometry(3.04, 0.08, 2.24);
    const cushionMat = new THREE.MeshStandardMaterial({
      color: 0xf58220,
      roughness: 0.58,
      metalness: 0.08,
    });
    const cushionSlab = new THREE.Mesh(cushionGeo, cushionMat);
    cushionSlab.castShadow = true;
    cushionSlab.receiveShadow = true;
    assemblyGroup.add(cushionSlab);

    // Reinforcing core membrane
    const coreGeo = new THREE.BoxGeometry(3.0, 0.05, 2.2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xd8d8d4,
      roughness: 0.5,
      metalness: 0.12,
    });
    const coreSlab = new THREE.Mesh(coreGeo, coreMat);
    coreSlab.castShadow = true;
    coreSlab.receiveShadow = true;
    assemblyGroup.add(coreSlab);

    // Top active flooring surface
    const topGeo = new THREE.BoxGeometry(3.0, 0.09, 2.2);
    const topMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.04,
      clearcoat: 0.25,
      bumpScale: 0.015,
    });
    const topSlab = new THREE.Mesh(topGeo, topMat);
    topSlab.castShadow = true;
    topSlab.receiveShadow = true;
    assemblyGroup.add(topSlab);

    // Metallic bevel accent edge strip
    const trimGeo = new THREE.BoxGeometry(3.02, 0.025, 0.03);
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xf58220,
      roughness: 0.25,
      metalness: 0.75,
    });
    const trimBar = new THREE.Mesh(trimGeo, trimMat);
    trimBar.position.set(0, 0, 1.11);
    topSlab.add(trimBar);

    let currentMaps: { colorTex: THREE.CanvasTexture; bumpTex: THREE.CanvasTexture } | null = null;
    let appliedPresetId: MaterialPresetId | null = null;

    const applyPresetToMaterials = (id: MaterialPresetId) => {
      if (appliedPresetId === id) return;
      appliedPresetId = id;
      const preset = MATERIAL_PRESETS.find((p) => p.id === id) || MATERIAL_PRESETS[0];

      if (currentMaps) {
        currentMaps.colorTex.dispose();
        currentMaps.bumpTex.dispose();
      }
      currentMaps = createProceduralSurfaceMaps(preset, maxAniso);

      topMat.map = currentMaps.colorTex;
      topMat.bumpMap = currentMaps.bumpTex;
      topMat.roughness = preset.roughness;
      topMat.metalness = preset.metalness;
      topMat.clearcoat = preset.clearcoat;
      topMat.needsUpdate = true;

      cushionMat.color.set(preset.layers[2].color);
      coreMat.color.set(preset.layers[1].color);
    };

    applyPresetToMaterials(presetRef.current);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer & damping state
    let targetRotX = 0.04;
    let targetRotY = -0.35;
    let currentRotX = targetRotX;
    let currentRotY = targetRotY;
    let explodeFactor = explodedRef.current ? 1 : 0;

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        applyPresetToMaterials(presetRef.current);
        const targetExplode = explodedRef.current ? 1 : 0;

        currentRotX = THREE.MathUtils.damp(currentRotX, targetRotX, 7, dt || 0.016);
        currentRotY = THREE.MathUtils.damp(currentRotY, targetRotY, 7, dt || 0.016);
        explodeFactor = THREE.MathUtils.damp(explodeFactor, targetExplode, 6, dt || 0.016);

        assemblyGroup.rotation.x = currentRotX;
        assemblyGroup.rotation.y = currentRotY;

        baseSlab.position.y = -0.14;
        cushionSlab.position.y = -0.02 + explodeFactor * 0.22;
        coreSlab.position.y = 0.055 + explodeFactor * 0.42;
        topSlab.position.y = 0.13 + explodeFactor * 0.65;

        renderer.render(scene, camera);

        const settled =
          Math.abs(currentRotX - targetRotX) < 0.001 &&
          Math.abs(currentRotY - targetRotY) < 0.001 &&
          Math.abs(explodeFactor - targetExplode) < 0.001;

        const done = () => {
          renderBusy = false;
          if (!settled || renderDirty) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    resetTriggerRef.current = () => {
      targetRotX = 0.04;
      targetRotY = -0.35;
      requestRender();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = -0.35 + nx * 0.36;
      targetRotX = 0.04 + ny * 0.18;
      requestRender();
    };

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };

    container.addEventListener('pointermove', onPointerMove);
    window.addEventListener('resize', onResize);

    // Expose re-render trigger on preset/explode state changes
    const stateCheckInterval = window.setInterval(() => {
      if (
        appliedPresetId !== presetRef.current ||
        Math.abs(explodeFactor - (explodedRef.current ? 1 : 0)) > 0.005
      ) {
        requestRender();
      }
    }, 80);

    requestRender();

    return () => {
      disposed = true;
      window.clearInterval(stateCheckInterval);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      container.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      if (currentMaps) {
        currentMaps.colorTex.dispose();
        currentMaps.bumpTex.dispose();
      }
      baseGeo.dispose();
      baseMat.dispose();
      cushionGeo.dispose();
      cushionMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      topGeo.dispose();
      topMat.dispose();
      trimGeo.dispose();
      trimMat.dispose();
      stageGeo.dispose();
      stageMat.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  const currentPreset = MATERIAL_PRESETS.find((p) => p.id === selectedPreset) || MATERIAL_PRESETS[0];

  return (
    <div className="relative w-full h-[460px] sm:h-[540px] lg:h-[580px] rounded-3xl bg-[#101010] border border-white/15 overflow-hidden">
      {/* Top Minimal Spec Header (Light text on dark, zero backdrop blur) */}
      <div className="pointer-events-none absolute top-4 right-4 left-4 z-10 flex items-start justify-between gap-4">
        <div className="rounded-2xl bg-[#141414]/95 border border-white/10 px-4 py-3 max-w-md">
          <div className="flex items-center gap-2 text-xs text-[#F58220] font-medium">
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>پیش‌نمایش ساختار لایه‌ای متریال (تعاملی)</span>
          </div>
          <p className="mt-1 text-sm font-bold text-white">{currentPreset.label}</p>
          <p className="text-xs text-white/65">{currentPreset.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={() => resetTriggerRef.current?.()}
          aria-label="بازنشانی زاویه دید"
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141414]/95 border border-white/15 text-white/80 hover:border-[#F58220] hover:text-[#F58220] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Static fallback when WebGL is unavailable or reduced motion is preferred */}
      {webglUnavailable ? (
        <div className="relative w-full h-full">
          <SafeImage
            src="/src/assets/images/about_material_samples_1797060584994.jpg"
            alt="نمونه لایه‌ها و متریال کفپوش افق ورزش آریا"
            className="w-full h-full object-cover opacity-80"
            wrapperClassName="w-full h-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/30 to-transparent"
            aria-hidden="true"
          />
        </div>
      ) : (
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      )}

      {/* Collapsible Bottom Control Dock (Solid dark surface, no backdrop-blur over WebGL) */}
      <div className="absolute bottom-3 inset-x-0 z-20 flex flex-col items-center px-3 pointer-events-none">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-t-xl bg-[#141414] border border-b-0 border-white/15 px-4 py-1.5 text-[11px] font-medium text-white/75 hover:text-[#F58220] transition-colors cursor-pointer"
        >
          <span>{dockCollapsed ? 'نمایش کنترل‌های متریال' : 'بستن پنل کنترل'}</span>
          {dockCollapsed ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto w-full max-w-3xl rounded-2xl bg-[#141414]/95 border border-white/15 p-2 sm:p-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="انتخاب متریال">
              {MATERIAL_PRESETS.map((preset) => {
                const active = preset.id === selectedPreset;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedPreset(preset.id)}
                    className={cn(
                      'min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer',
                      active
                        ? 'bg-[#F58220] border-[#F58220] text-[#111111] font-semibold'
                        : 'bg-[#1A1A1A] border-white/10 text-white/80 hover:border-white/30 hover:text-white',
                    )}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className={cn(
                'min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer',
                exploded
                  ? 'border-[#F58220] text-[#F58220] bg-[#1A1A1A]'
                  : 'border-white/15 text-white/80 bg-[#1A1A1A] hover:border-white/30',
              )}
            >
              {exploded ? 'نمای لایه‌ای: فعال' : 'نمای فشرده'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
