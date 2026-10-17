import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  Fog,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Scene,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';

/** Brand colours (see src/styles/global.css). */
const NAVY = new Color('#1f3942');
const NAVY_LIGHT = new Color('#2f5f70');
const SNOW = new Color('#a9c4cc');
const ORANGE = new Color('#f65d36');

// Deterministic pseudo-random so the summit has the same shape on every visit.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const PEAK = { x: 3.2, z: -2 };

/** Height of the ridge: one main summit, a few secondary peaks, a little noise. */
function height(x: number, z: number, noise: number) {
  const peak = (cx: number, cz: number, h: number, w: number) =>
    h * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / w);
  return (
    peak(PEAK.x, PEAK.z, 5.2, 6) +
    peak(-2.5, -3.5, 3.2, 7) +
    peak(-7.5, -2, 2.4, 9) +
    peak(8.5, -3, 2.8, 8) +
    noise * 0.35
  );
}

function buildTerrain() {
  const random = rng(42);
  const geo = new PlaneGeometry(30, 14, 46, 22);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    pos.setY(i, height(pos.getX(i), pos.getZ(i), random()));
  }
  // Non-indexed geometry gives each triangle its own normal: the low-poly facets.
  const flat = geo.toNonIndexed();
  flat.computeVertexNormals();
  const fp = flat.attributes.position as BufferAttribute;
  const colors = new Float32Array(fp.count * 3);
  const c = new Color();
  for (let i = 0; i < fp.count; i++) {
    const t = Math.min(Math.max(fp.getY(i) / 5, 0), 1);
    c.copy(NAVY).lerp(NAVY_LIGHT, Math.min(t * 1.6, 1));
    if (t > 0.82) c.lerp(SNOW, (t - 0.82) * 3);
    colors.set([c.r, c.g, c.b], i * 3);
  }
  flat.setAttribute('color', new BufferAttribute(colors, 3));
  return new Mesh(
    flat,
    new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9 }),
  );
}

/** The growth path: winds from the foot of the valley up to the summit. */
function buildPath() {
  const points = [
    [-6, 4],
    [-3, 3],
    [-1.5, 1],
    [0.8, 0.8],
    [1.5, -0.6],
    [2.6, -1],
    [PEAK.x, PEAK.z],
  ].map(([x, z]) => new Vector3(x, height(x, z, 0.5) + 0.3, z));
  const curve = new CatmullRomCurve3(points, false, 'centripetal');
  const path = new Mesh(
    new TubeGeometry(curve, 120, 0.05, 6),
    new MeshBasicMaterial({ color: ORANGE }),
  );
  const beacon = new Mesh(
    new SphereGeometry(0.16, 16, 12),
    new MeshBasicMaterial({ color: ORANGE }),
  );
  beacon.position.copy(points[points.length - 1]).add(new Vector3(0, 0.15, 0));
  return { path, beacon };
}

function buildParticles(count: number) {
  const random = rng(7);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions.set([(random() - 0.5) * 30, 1 + random() * 8, -6 + random() * 9], i * 3);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(positions, 3));
  return new Points(
    geo,
    new PointsMaterial({
      color: 0xffffff,
      size: 0.04,
      transparent: true,
      opacity: 0.55,
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  );
}

export interface SummitOptions {
  /** Render one frame and stop (used to produce the static fallback image). */
  still?: boolean;
}

/** Mounts the summit scene in `canvas` and returns a cleanup function. */
export function mountSummit(canvas: HTMLCanvasElement, { still = false }: SummitOptions = {}) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: still,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  const scene = new Scene();
  scene.fog = new Fog(NAVY, 12, 26);
  scene.add(new HemisphereLight(0xb9d6e0, NAVY, 0.7));
  const sun = new DirectionalLight(0xffd2c2, 1.6);
  sun.position.set(6, 9, 4);
  scene.add(sun);

  scene.add(buildTerrain());
  const { path, beacon } = buildPath();
  scene.add(path, beacon);
  const particles = buildParticles(canvas.clientWidth < 1024 ? 400 : 900);
  scene.add(particles);

  const camera = new PerspectiveCamera(40, 1, 0.1, 60);
  const base = new Vector3(-1, 5, 13);
  const target = new Vector3(-2.4, 3.4, -1.5);
  camera.position.copy(base);
  camera.lookAt(target);

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  if (still) {
    renderer.render(scene, camera);
    return () => renderer.dispose();
  }

  // Gentle parallax towards the pointer; the scene never captures input.
  const pointer = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let visible = true;
  let frame = 0;
  const loop = (time: number) => {
    frame = requestAnimationFrame(loop);
    if (!visible || document.hidden) return;
    const t = time / 1000;
    camera.position.x += (base.x + pointer.x * 1.6 - camera.position.x) * 0.04;
    camera.position.y += (base.y - pointer.y * 0.8 - camera.position.y) * 0.04;
    camera.lookAt(target);
    particles.rotation.y = t * 0.015;
    beacon.scale.setScalar(1 + Math.sin(t * 2.4) * 0.18);
    renderer.render(scene, camera);
  };
  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  io.observe(canvas);
  frame = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(frame);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener('pointermove', onPointer);
    renderer.dispose();
  };
}
