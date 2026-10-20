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
  RingGeometry,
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
const ORANGE = new Color('#f2643a');
const GLOW = new Color('#ffb59c');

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
    new TubeGeometry(curve, PATH_SEGMENTS, 0.05, PATH_SIDES),
    new MeshBasicMaterial({ color: ORANGE }),
  );
  const summit = points[points.length - 1].clone().add(new Vector3(0, 0.15, 0));
  const beacon = new Mesh(
    new SphereGeometry(0.16, 16, 12),
    new MeshBasicMaterial({ color: ORANGE, transparent: true }),
  );
  beacon.position.copy(summit);
  // Glowing head that leads the path while it draws, then travels it again as a spark.
  const glow = () =>
    new Mesh(
      new SphereGeometry(0.11, 12, 10),
      new MeshBasicMaterial({
        color: GLOW,
        transparent: true,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    );
  const head = glow();
  const spark = glow();
  // A flat ring that pulses out from the summit once it is reached.
  const ring = new Mesh(
    new RingGeometry(0.2, 0.26, 40),
    new MeshBasicMaterial({
      color: ORANGE,
      transparent: true,
      opacity: 0,
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.copy(summit).add(new Vector3(0, -0.1, 0));
  return { curve, path, beacon, head, spark, ring };
}

const PATH_SEGMENTS = 120;
const PATH_SIDES = 6;

/** Shows the first `t` (0 to 1) of the tube, cut on whole segments. */
function drawPath(path: Mesh, t: number) {
  const perSegment = PATH_SIDES * 6;
  path.geometry.setDrawRange(0, Math.round(PATH_SEGMENTS * t) * perSegment);
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);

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
  /** One element per milestone; the scene positions each over its point on the path. */
  labels?: HTMLElement[];
}

/** Where the milestones sit along the path (0 = valley, 1 = summit). */
const STOPS = [0.14, 0.36, 0.58, 0.8, 1];
const LEG = 0.85;
const PAUSE = 0.35;

/** Path progress at `elapsed` seconds: one eased leg per milestone, with a short pause on each. */
function climbAt(elapsed: number) {
  let from = 0;
  for (const stop of STOPS) {
    if (elapsed < LEG) return from + (stop - from) * easeInOut(clamp01(elapsed / LEG));
    elapsed -= LEG;
    if (elapsed < PAUSE) return stop;
    elapsed -= PAUSE;
    from = stop;
  }
  return 1;
}

/** Mounts the summit scene in `canvas` and returns a cleanup function. */
export function mountSummit(
  canvas: HTMLCanvasElement,
  { still = false, labels = [] }: SummitOptions = {},
) {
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
  const { curve, path, beacon, head, spark, ring } = buildPath();
  scene.add(path, beacon, head, spark, ring);

  // A dot per milestone below the summit (the beacon marks the summit itself).
  const stops = STOPS.map((u) => curve.getPointAt(u));
  const dots = stops.slice(0, -1).map((point) => {
    const dot = new Mesh(
      new SphereGeometry(0.1, 14, 10),
      new MeshBasicMaterial({ color: NAVY_LIGHT }),
    );
    dot.position.copy(point);
    scene.add(dot);
    return dot;
  });
  const particles = buildParticles(canvas.clientWidth < 1024 ? 400 : 900);
  scene.add(particles);

  const camera = new PerspectiveCamera(40, 1, 0.1, 60);
  // Framed for the hero window: the whole path, from the valley to the summit, stays in view.
  const base = new Vector3(-1.2, 5.6, 14.5);
  const target = new Vector3(-1.1, 2.6, -1);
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
    head.visible = spark.visible = false;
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

  // Intro: the path climbs from milestone to milestone, then the summit lights up.
  const DELAY = 0.5;
  const ARRIVE = DELAY + STOPS.length * LEG + (STOPS.length - 1) * PAUSE;
  const screen = new Vector3();
  const SPARK_EVERY = 5;
  const SPARK_TRIP = 2.2;
  const cam = camera.position.clone().add(new Vector3(0, 0.6, 2.2));
  camera.position.copy(cam);
  spark.visible = false;

  let visible = true;
  let frame = 0;
  let clock = 0;
  let last = 0;
  const loop = (time: number) => {
    frame = requestAnimationFrame(loop);
    if (!visible || document.hidden) {
      last = time;
      return;
    }
    // Animation time only advances while the scene is on screen, so nobody misses the climb.
    clock += Math.min((time - (last || time)) / 1000, 0.1);
    last = time;
    const t = clock;

    const climb = climbAt(t - DELAY);
    drawPath(path, climb);
    head.visible = climb > 0 && climb < 1;
    head.position.copy(curve.getPointAt(Math.max(climb, 0.001)));
    head.scale.setScalar(1 + Math.sin(t * 14) * 0.15);

    // Beacon grows in once the head arrives (never from zero), then breathes.
    const arrive = easeOut(clamp01((t - ARRIVE) / 0.6));
    const beaconMaterial = beacon.material as MeshBasicMaterial;
    beaconMaterial.opacity = arrive;
    beacon.scale.setScalar((0.6 + 0.4 * arrive) * (1 + Math.sin(t * 2.4) * 0.18 * arrive));

    // Ring ripples out from the summit every two seconds after arrival.
    const ringMaterial = ring.material as MeshBasicMaterial;
    if (t > ARRIVE) {
      const r = ((t - ARRIVE) % 2) / 2;
      ring.scale.setScalar(1 + r * 5);
      ringMaterial.opacity = 0.7 * (1 - r) ** 2;
    } else ringMaterial.opacity = 0;

    // A spark retraces the path at intervals, so the climb keeps living.
    const cycle = t - ARRIVE - 1;
    const sparkT = cycle > 0 ? (cycle % SPARK_EVERY) / SPARK_TRIP : 2;
    spark.visible = sparkT < 1;
    if (spark.visible) {
      spark.position.copy(curve.getPointAt(easeInOut(sparkT)));
      (spark.material as MeshBasicMaterial).opacity = Math.sin(sparkT * Math.PI);
    }

    // Each milestone lights up as the path reaches it.
    dots.forEach((dot, i) => {
      const lit = easeOut(clamp01((climb - STOPS[i]) * 40));
      (dot.material as MeshBasicMaterial).color.copy(NAVY_LIGHT).lerp(ORANGE, lit);
      dot.scale.setScalar(1 + 0.4 * lit * (1 - clamp01((t - DELAY) / 30)));
    });

    const settle = easeOut(clamp01(t / (ARRIVE + 0.4)));
    const goalX = base.x + pointer.x * 1.6;
    const goalY = base.y - pointer.y * 0.8;
    cam.x += (goalX - cam.x) * 0.04;
    cam.y += (goalY + 0.6 * (1 - settle) - cam.y) * 0.04;
    cam.z = base.z + 2.2 * (1 - settle);
    camera.position.copy(cam);
    camera.lookAt(target);
    particles.rotation.y = t * 0.015;
    renderer.render(scene, camera);

    // Pin each label next to its milestone, flipping to the left near the right edge.
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    labels.forEach((label, i) => {
      const point = i === STOPS.length - 1 ? beacon.position : stops[i];
      screen.copy(point).project(camera);
      const x = ((screen.x + 1) / 2) * w;
      const y = ((1 - screen.y) / 2) * h;
      label.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      label.toggleAttribute('data-flip', x > w - 220);
      label.toggleAttribute('data-on', climb >= STOPS[i] - 0.001);
    });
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
