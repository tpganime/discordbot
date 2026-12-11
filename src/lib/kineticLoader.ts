import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export type KineticTheme = 'dark' | 'light' | 'dim';

export interface KineticController {
  setTheme: (theme: KineticTheme) => void;
  setPaused: (paused: boolean) => void;
  resize: () => void;
  destroy: () => void;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    float noise = snoise(position * 1.9 + uTime * 1.1);
    float detail = snoise(position * 4.2 - uTime * 1.8) * 0.35;
    vDisplacement = noise + detail;
    vec3 newPosition = position + normal * (vDisplacement * 0.24);
    vec4 mvPosition = modelViewMatrix * vec4(newPosition, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uLightMode;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    if (uLightMode > 0.5) {
      float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.2);
      float light = dot(normal, normalize(vec3(0.5, 0.8, 1.0))) * 0.5 + 0.5;
      vec3 base = mix(uColorA, vec3(0.84, 0.89, 0.98), light);
      base = mix(base, uColorB, smoothstep(0.1, 0.85, vDisplacement) * 0.55);
      vec3 rim = mix(uColorB, uColorC, fresnel) * fresnel * 1.15;
      gl_FragColor = vec4(base + rim, 1.0);
    } else {
      float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.6);
      vec3 base = mix(uColorA, uColorB, smoothstep(-0.6, 0.7, vDisplacement));
      vec3 glow = mix(uColorB, uColorC, fresnel) * fresnel * 1.85;
      gl_FragColor = vec4(base + glow, 1.0);
    }
  }
`;

const THEME_CONFIGS = {
  dark: {
    useBloom: true,
    exposure: 1.25,
    lightMode: 0,
    coreA: '#090d16',
    coreB: '#38bdf8',
    coreC: '#a855f7',
    ambient: [0x1b2845, 2.0],
    dirIntensity: 0,
    keyLight: [0x38bdf8, 60, 25, [4, 4, 5]],
    rimLight: [0xa855f7, 60, 25, [-4, -3, 4]],
    backLight: [0x06b6d4, 40, 20, [0, 3, -5]],
    rings: [
      { color: 0x1e293b, emissive: 0x38bdf8, metalness: 0.92, roughness: 0.18, emissiveIntensity: 0.55 },
      { color: 0x0f172a, emissive: 0xa855f7, metalness: 0.92, roughness: 0.18, emissiveIntensity: 0.55 },
      { color: 0x1e293b, emissive: 0x06b6d4, metalness: 0.92, roughness: 0.18, emissiveIntensity: 0.55 },
    ],
    orbiters: [0x38bdf8, 0xa855f7, 0x22d3ee, 0xe879f9],
    trailOpacity: 0.65,
    particleColor: 0x38bdf8,
    particleOpacity: 0.55,
  },
  dim: {
    useBloom: false,
    exposure: 1.18,
    lightMode: 0,
    coreA: '#1e222a',
    coreB: '#38bdf8',
    coreC: '#a855f7',
    ambient: [0x94a3b8, 2.3],
    dirIntensity: 1.6,
    keyLight: [0x38bdf8, 56, 25, [4, 4, 5]],
    rimLight: [0xa855f7, 56, 25, [-4, -3, 4]],
    backLight: [0x06b6d4, 38, 20, [0, 3, -5]],
    rings: [
      { color: 0x1e293b, emissive: 0x38bdf8, metalness: 0.85, roughness: 0.18, emissiveIntensity: 0.72 },
      { color: 0x334155, emissive: 0xa855f7, metalness: 0.85, roughness: 0.18, emissiveIntensity: 0.72 },
      { color: 0x475569, emissive: 0x06b6d4, metalness: 0.85, roughness: 0.18, emissiveIntensity: 0.72 },
    ],
    orbiters: [0x38bdf8, 0xa855f7, 0x22d3ee, 0xe879f9],
    trailOpacity: 0.75,
    particleColor: 0x38bdf8,
    particleOpacity: 0.55,
  },
  light: {
    useBloom: false,
    exposure: 1.15,
    lightMode: 1,
    coreA: '#f8fafc',
    coreB: '#2563eb',
    coreC: '#7c3aed',
    ambient: [0xffffff, 2.6],
    dirIntensity: 3.2,
    keyLight: [0x2563eb, 45, 25, [4, 3, 5]],
    rimLight: [0x7c3aed, 45, 25, [-4, -3, 4]],
    backLight: [0x0284c7, 0, 20, [0, 3, -5]],
    rings: [
      { color: 0x1e293b, emissive: 0x2563eb, metalness: 0.75, roughness: 0.2, emissiveIntensity: 0.22 },
      { color: 0x475569, emissive: 0x7c3aed, metalness: 0.75, roughness: 0.2, emissiveIntensity: 0.22 },
      { color: 0x94a3b8, emissive: 0x0284c7, metalness: 0.75, roughness: 0.2, emissiveIntensity: 0.22 },
    ],
    orbiters: [0x2563eb, 0x7c3aed, 0x0284c7, 0x4f46e5],
    trailOpacity: 0.55,
    particleColor: 0x2563eb,
    particleOpacity: 0.4,
  },
} as const;

export function normalizeTheme(theme?: string | null): KineticTheme {
  if (theme === 'light' || theme === 'dim') return theme;
  return 'dark';
}

export function mountKineticLoader(
  container: HTMLElement,
  options: { theme?: string | null; paused?: boolean } = {}
): KineticController {
  let currentTheme = normalizeTheme(options.theme);
  let paused = Boolean(options.paused);
  let destroyed = false;
  let rafId = 0;

  const getSize = () => {
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || container.clientWidth || window.innerWidth));
    const h = Math.max(1, Math.round(rect.height || container.clientHeight || window.innerHeight));
    return { w, h };
  };

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return {
      setTheme: () => {},
      setPaused: () => {},
      resize: () => {},
      destroy: () => {},
    };
  }

  const { w: initW, h: initH } = getSize();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, initW / initH, 0.1, 100);
  camera.position.set(0, 0, 8.5);

  renderer.setSize(initW, initH, false);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.pointerEvents = 'none';
  container.appendChild(renderer.domElement);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(initW, initH), 0.85, 0.45, 0.2);
  composer.addPass(bloomPass);

  const ambientLight = new THREE.AmbientLight(0x1b2845, 2.0);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 0);
  dirLight.position.set(5, 6, 7);
  scene.add(dirLight);

  const keyLight = new THREE.PointLight(0x38bdf8, 60, 25);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xa855f7, 60, 25);
  scene.add(rimLight);

  const backLight = new THREE.PointLight(0x06b6d4, 40, 20);
  scene.add(backLight);

  const loaderGroup = new THREE.Group();
  scene.add(loaderGroup);

  const coreUniforms = {
    uTime: { value: 0 },
    uLightMode: { value: 0 },
    uColorA: { value: new THREE.Color('#090d16') },
    uColorB: { value: new THREE.Color('#38bdf8') },
    uColorC: { value: new THREE.Color('#a855f7') },
  };

  const coreMaterial = new THREE.ShaderMaterial({
    uniforms: coreUniforms,
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
  });
  const coreGeo = new THREE.IcosahedronGeometry(0.92, 64);
  const coreMesh = new THREE.Mesh(coreGeo, coreMaterial);
  loaderGroup.add(coreMesh);

  const ringSpecs = [
    { radius: 1.55, tube: 0.055, speed: [1.1, 0.7, 0.3], rot: [0.5, 0.2, 0] },
    { radius: 2.05, tube: 0.042, speed: [-0.8, 1.2, -0.4], rot: [-0.6, 0.8, 0.2] },
    { radius: 2.55, tube: 0.032, speed: [0.5, -0.9, 0.8], rot: [1.1, -0.4, 0.5] },
  ];

  const rings = ringSpecs.map((spec) => {
    const geo = new THREE.TorusGeometry(spec.radius, spec.tube, 32, 128);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.92,
      roughness: 0.18,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.55,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
    loaderGroup.add(mesh);
    return { geo, mat, mesh, speed: spec.speed };
  });

  const orbiterSphereGeo = new THREE.SphereGeometry(0.11, 24, 24);
  const trailLength = 26;
  const orbiters: Array<{
    sphere: THREE.Mesh;
    sphereMat: THREE.MeshStandardMaterial;
    trailLine: THREE.Line;
    trailGeo: THREE.BufferGeometry;
    trailMat: THREE.LineBasicMaterial;
    points: THREE.Vector3[];
    radius: number;
    speed: number;
    offset: number;
    tiltX: number;
    tiltZ: number;
  }> = [];

  for (let i = 0; i < 4; i++) {
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.9,
      metalness: 0.1,
      roughness: 0.2,
    });
    const sphere = new THREE.Mesh(orbiterSphereGeo, sphereMat);
    loaderGroup.add(sphere);

    const points = Array.from({ length: trailLength }, () => new THREE.Vector3());
    const trailGeo = new THREE.BufferGeometry().setFromPoints(points);
    const trailMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 });
    const trailLine = new THREE.Line(trailGeo, trailMat);
    loaderGroup.add(trailLine);

    orbiters.push({
      sphere,
      sphereMat,
      trailLine,
      trailGeo,
      trailMat,
      points,
      radius: 1.7 + i * 0.34,
      speed: (i % 2 === 0 ? 1 : -1) * (1.5 + i * 0.28),
      offset: (i * Math.PI) / 2,
      tiltX: 0.4 + i * 0.35,
      tiltZ: -0.3 + i * 0.25,
    });
  }

  const particleCount = 160;
  const pPositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const r = 2.8 + Math.random() * 2.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pPositions[i * 3 + 2] = r * Math.cos(phi);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.035, transparent: true, opacity: 0.55 });
  const particles = new THREE.Points(pGeo, pMat);
  loaderGroup.add(particles);

  let useBloom = true;
  const applyThemeConfig = (themeName: KineticTheme) => {
    currentTheme = themeName;
    const cfg = THEME_CONFIGS[themeName];
    useBloom = cfg.useBloom;
    renderer.toneMappingExposure = cfg.exposure;

    coreUniforms.uLightMode.value = cfg.lightMode;
    coreUniforms.uColorA.value.set(cfg.coreA);
    coreUniforms.uColorB.value.set(cfg.coreB);
    coreUniforms.uColorC.value.set(cfg.coreC);

    ambientLight.color.setHex(cfg.ambient[0]);
    ambientLight.intensity = cfg.ambient[1];
    dirLight.intensity = cfg.dirIntensity;

    keyLight.color.setHex(cfg.keyLight[0]);
    keyLight.intensity = cfg.keyLight[1];
    keyLight.distance = cfg.keyLight[2];
    keyLight.position.set(cfg.keyLight[3][0], cfg.keyLight[3][1], cfg.keyLight[3][2]);

    rimLight.color.setHex(cfg.rimLight[0]);
    rimLight.intensity = cfg.rimLight[1];
    rimLight.distance = cfg.rimLight[2];
    rimLight.position.set(cfg.rimLight[3][0], cfg.rimLight[3][1], cfg.rimLight[3][2]);

    backLight.color.setHex(cfg.backLight[0]);
    backLight.intensity = cfg.backLight[1];
    backLight.distance = cfg.backLight[2];
    backLight.position.set(cfg.backLight[3][0], cfg.backLight[3][1], cfg.backLight[3][2]);

    rings.forEach((r, idx) => {
      const rc = cfg.rings[idx];
      r.mat.color.setHex(rc.color);
      r.mat.emissive.setHex(rc.emissive);
      r.mat.metalness = rc.metalness;
      r.mat.roughness = rc.roughness;
      r.mat.emissiveIntensity = rc.emissiveIntensity;
    });

    orbiters.forEach((orb, idx) => {
      const col = cfg.orbiters[idx];
      orb.sphereMat.color.setHex(col);
      if (themeName === 'light') {
        orb.sphereMat.emissive.setHex(0x000000);
        orb.sphereMat.emissiveIntensity = 0;
        orb.sphereMat.metalness = 0.3;
        orb.sphereMat.roughness = 0.2;
      } else {
        orb.sphereMat.emissive.setHex(col);
        orb.sphereMat.emissiveIntensity = 0.95;
        orb.sphereMat.metalness = 0.1;
        orb.sphereMat.roughness = 0.2;
      }
      orb.trailMat.color.setHex(col);
      orb.trailMat.opacity = cfg.trailOpacity;
    });

    pMat.color.setHex(cfg.particleColor);
    pMat.opacity = cfg.particleOpacity;
  };

  applyThemeConfig(currentTheme);

  const targetMouse = new THREE.Vector2();
  const currentMouse = new THREE.Vector2();
  const onPointerMove = (e: PointerEvent) => {
    targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const resize = () => {
    if (destroyed) return;
    const { w, h } = getSize();
    camera.aspect = w / h;
    // Scale distance subtly when embedded in compact boxes cleanly while keeping fullscreen 8.5
    camera.position.z = w < 220 || h < 220 ? 7.6 : 8.5;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
  };
  window.addEventListener('resize', resize);
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(container);

  let elapsed = 0;
  let lastTs = performance.now();

  const renderFrame = (dt: number) => {
    elapsed += dt;
    coreUniforms.uTime.value = elapsed;
    coreMesh.rotation.y = elapsed * 0.35;
    coreMesh.rotation.x = Math.sin(elapsed * 0.5) * 0.25;

    const ringScale = Math.min(2.2, Math.max(0.4, dt * 60));
    rings.forEach(({ mesh, speed }) => {
      mesh.rotation.x += speed[0] * 0.014 * ringScale;
      mesh.rotation.y += speed[1] * 0.014 * ringScale;
      mesh.rotation.z += speed[2] * 0.014 * ringScale;
    });

    orbiters.forEach((orb) => {
      const angle = elapsed * orb.speed + orb.offset;
      const pos = new THREE.Vector3(
        Math.cos(angle) * orb.radius,
        Math.sin(angle * 1.5) * 0.65,
        Math.sin(angle) * orb.radius
      );
      pos.applyEuler(new THREE.Euler(orb.tiltX, 0, orb.tiltZ));
      orb.sphere.position.copy(pos);
      orb.points.pop();
      orb.points.unshift(pos.clone());
      orb.trailLine.geometry.setFromPoints(orb.points);
    });

    particles.rotation.y = -elapsed * 0.08;
    particles.rotation.x = elapsed * 0.04;

    currentMouse.lerp(targetMouse, 0.05);
    loaderGroup.rotation.y = currentMouse.x * 0.35;
    loaderGroup.rotation.x = -currentMouse.y * 0.35;

    if (useBloom) composer.render();
    else renderer.render(scene, camera);
  };

  const animate = (now: number) => {
    if (destroyed || paused) return;
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    renderFrame(dt);
  };

  if (!paused) {
    renderFrame(0.016);
    lastTs = performance.now();
    rafId = requestAnimationFrame(animate);
  }

  return {
    setTheme: (nextTheme: KineticTheme) => {
      if (destroyed) return;
      const norm = normalizeTheme(nextTheme);
      if (norm !== currentTheme) {
        applyThemeConfig(norm);
        if (!paused) renderFrame(0.001);
      }
    },
    setPaused: (nextPaused: boolean) => {
      if (destroyed) return;
      paused = Boolean(nextPaused);
      if (paused && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!paused && !rafId) {
        resize();
        lastTs = performance.now();
        renderFrame(0.016);
        rafId = requestAnimationFrame(animate);
      }
    },
    resize,
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', resize);
      if (ro) ro.disconnect();
      coreGeo.dispose();
      coreMaterial.dispose();
      orbiterSphereGeo.dispose();
      pGeo.dispose();
      pMat.dispose();
      rings.forEach((r) => {
        r.geo.dispose();
        r.mat.dispose();
      });
      orbiters.forEach((o) => {
        o.sphereMat.dispose();
        o.trailGeo.dispose();
        o.trailMat.dispose();
      });
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    },
  };
}
