import * as THREE from "three";

export type RenderPass = "studio" | "clay" | "wire";
export type IslandLook = "dusk" | "night" | "overcast" | "tilt";
export type AxisView = "overview" | "top" | "front" | "side" | "bridge" | "mill";
export type IslandView = AxisView;

export type IslandMetrics = {
  pass: RenderPass;
  look: IslandLook;
  lookRecord: string;
  fov: number;
  calls: number;
  triangles: number;
  paused: boolean;
};

type IslandOptions = {
  reducedMotion: boolean;
  initialPass?: RenderPass;
  onMetrics?: (metrics: IslandMetrics) => void;
  onOrbitFrame?: (theta: number, phi: number, radius: number) => void;
};

export type IslandHandle = {
  setPass: (pass: RenderPass) => void;
  setLook: (look: IslandLook) => void;
  setView: (view: AxisView) => void;
  setPaused: (paused: boolean) => void;
  reset: () => void;
  dispose: () => void;
};

declare global {
  interface Window {
    __sceneReady?: boolean;
  }
}

const TAU = Math.PI * 2;
const ISLAND_RADIUS = 2.34;
const BASE_FOV = 31;

type LookConfig = {
  record: string;
  exposure: number;
  fov: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  keyColor: number;
  keyIntensity: number;
  keyPos: [number, number, number];
  castShadow: boolean;
  fillColor: number;
  fillIntensity: number;
  rimColor: number;
  rimIntensity: number;
  lanternIntensity: number;
  emissiveScale: number;
  ringColor: number;
  ringOpacity: number;
  shadowOpacity: number;
  waterColor: number;
  waterRoughness: number;
  waterMetalness: number;
};

const LOOK_CONFIGS: Record<IslandLook, LookConfig> = {
  dusk: {
    record: "style-lantern-festival-riverside",
    exposure: 1.02,
    fov: 31,
    hemiSky: 0xfff7ea,
    hemiGround: 0x6f5e4d,
    hemiIntensity: 1.15,
    keyColor: 0xffd7ab,
    keyIntensity: 2.55,
    keyPos: [4.8, 6.2, 4.2],
    castShadow: true,
    fillColor: 0xd9cdb8,
    fillIntensity: 0.56,
    rimColor: 0xd96e43,
    rimIntensity: 0.72,
    lanternIntensity: 6.0,
    emissiveScale: 0.9,
    ringColor: 0x8c6244,
    ringOpacity: 0.36,
    shadowOpacity: 0.28,
    waterColor: 0x56615d,
    waterRoughness: 0.16,
    waterMetalness: 0.44,
  },
  night: {
    record: "lighting-mood-night-lantern",
    exposure: 0.96,
    fov: 31,
    hemiSky: 0x5d72a6,
    hemiGround: 0x161b2e,
    hemiIntensity: 0.52,
    keyColor: 0x8ea6d6,
    keyIntensity: 0.06,
    keyPos: [-3.5, 6.5, -2.5],
    castShadow: false,
    fillColor: 0x3b486b,
    fillIntensity: 0.32,
    rimColor: 0x6f84c2,
    rimIntensity: 0.65,
    lanternIntensity: 24.0,
    emissiveScale: 1.75,
    ringColor: 0xd97848,
    ringOpacity: 0.32,
    shadowOpacity: 0.42,
    waterColor: 0x222e4a,
    waterRoughness: 0.12,
    waterMetalness: 0.74,
  },
  overcast: {
    record: "lighting-mood-overcast-soft",
    exposure: 1.04,
    fov: 31,
    hemiSky: 0xedeff0,
    hemiGround: 0x767a75,
    hemiIntensity: 1.75,
    keyColor: 0xf1f2ed,
    keyIntensity: 0.52,
    keyPos: [2.2, 8.5, 3.0],
    castShadow: false,
    fillColor: 0xd4d9d5,
    fillIntensity: 0.74,
    rimColor: 0xc2cac5,
    rimIntensity: 0.2,
    lanternIntensity: 1.4,
    emissiveScale: 0.3,
    ringColor: 0x5b6461,
    ringOpacity: 0.3,
    shadowOpacity: 0.18,
    waterColor: 0x6f7a77,
    waterRoughness: 0.22,
    waterMetalness: 0.32,
  },
  tilt: {
    record: "style-tilt-shift-diorama",
    exposure: 1.08,
    fov: 22,
    hemiSky: 0xfffaf0,
    hemiGround: 0x6b5c4c,
    hemiIntensity: 1.24,
    keyColor: 0xfff3d4,
    keyIntensity: 3.1,
    keyPos: [3.2, 9.2, 3.4],
    castShadow: true,
    fillColor: 0xebe4d6,
    fillIntensity: 0.52,
    rimColor: 0xe39464,
    rimIntensity: 0.38,
    lanternIntensity: 3.2,
    emissiveScale: 0.6,
    ringColor: 0xa66946,
    ringOpacity: 0.38,
    shadowOpacity: 0.3,
    waterColor: 0x537c80,
    waterRoughness: 0.14,
    waterMetalness: 0.36,
  },
};

type ViewPreset = {
  theta: number;
  phi: number;
  radius: number;
  target: [number, number, number];
};

const VIEW_PRESETS: Record<AxisView, ViewPreset> = {
  overview: { theta: 0.62, phi: 1.09, radius: 9.0, target: [0, -0.02, 0] },
  top: { theta: 0, phi: 0.14, radius: 10.6, target: [0, 0, 0] },
  front: { theta: 0, phi: 1.44, radius: 8.8, target: [0, 0.08, 0] },
  side: { theta: Math.PI / 2, phi: 1.42, radius: 8.8, target: [0, 0.08, 0] },
  bridge: { theta: 0.92, phi: 1.06, radius: 5.5, target: [0.68, 0.2, -0.34] },
  mill: { theta: -0.38, phi: 1.04, radius: 5.2, target: [0.22, 0.3, -0.78] },
};

function noise2(x: number, z: number): number {
  return (
    Math.sin(x * 1.7 + z * 0.8) * 0.5 +
    Math.sin(x * 0.7 - z * 1.9) * 0.3 +
    Math.sin((x + z) * 3.1 + 0.6) * 0.2
  );
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function terrainHeight(x: number, z: number): number {
  const radius = Math.hypot(x, z);
  const rn = Math.min(1, radius / ISLAND_RADIUS);
  const edge = smoothstep(0.72, 1, rn);
  // Subtle northern knoll for the watchtower
  const knoll = Math.exp(-((x + 0.82) ** 2 + (z + 0.96) ** 2) * 1.6) * 0.12;
  return (
    0.12 +
    0.05 * noise2(x * 0.9 + 4, z * 0.9 - 2) +
    0.024 * noise2(x * 2.3, z * 2.3) +
    knoll -
    edge * 0.115
  );
}

function fovDistanceScale(fovDeg: number): number {
  const baseTan = Math.tan(THREE.MathUtils.degToRad(BASE_FOV / 2));
  const curTan = Math.tan(THREE.MathUtils.degToRad(fovDeg / 2));
  return baseTan / curTan;
}

function createTerrain(): THREE.Mesh {
  const rings = 22;
  const segments = 112;
  const positions: number[] = [0, terrainHeight(0, 0), 0];
  const colors: number[] = [];
  const indices: number[] = [];
  const grass = new THREE.Color("#6e7350");
  const grassLight = new THREE.Color("#888d62");
  const earth = new THREE.Color("#87694c");
  const edgeEarth = new THREE.Color("#67513d");

  const centerColor = earth.clone().lerp(grass, 0.58);
  colors.push(centerColor.r, centerColor.g, centerColor.b);

  for (let r = 1; r <= rings; r += 1) {
    const rn = r / rings;
    const radius = ISLAND_RADIUS * rn;
    for (let s = 0; s < segments; s += 1) {
      const angle = (s / segments) * TAU;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = terrainHeight(x, z);
      positions.push(x, y, z);
      const patch = smoothstep(-0.15, 0.65, noise2(x * 1.6 + 2, z * 1.6 - 4));
      const color = earth.clone().lerp(grass, patch * 0.85);
      if (y > 0.15) color.lerp(grassLight, 0.28);
      if (rn > 0.9) color.lerp(edgeEarth, 0.72);
      colors.push(color.r, color.g, color.b);
    }
  }

  for (let s = 0; s < segments; s += 1) {
    indices.push(0, 1 + ((s + 1) % segments), 1 + s);
  }

  for (let r = 1; r < rings; r += 1) {
    const innerStart = 1 + (r - 1) * segments;
    const outerStart = 1 + r * segments;
    for (let s = 0; s < segments; s += 1) {
      const next = (s + 1) % segments;
      const a = innerStart + s;
      const b = innerStart + next;
      const c = outerStart + s;
      const d = outerStart + next;
      indices.push(a, d, c, a, b, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.98,
    metalness: 0,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "island-top";
  mesh.receiveShadow = true;
  return mesh;
}

function createCliff(): THREE.Mesh {
  const segments = 112;
  const levels = [
    { y: 0.02, radius: 1, color: "#715840" },
    { y: -0.16, radius: 1.025, color: "#66503b" },
    { y: -0.4, radius: 0.91, color: "#594837" },
    { y: -0.72, radius: 0.66, color: "#473a2e" },
    { y: -1.06, radius: 0.34, color: "#342c24" },
    { y: -1.34, radius: 0.05, color: "#241f1a" },
  ];
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  levels.forEach((level, levelIndex) => {
    for (let s = 0; s < segments; s += 1) {
      const angle = (s / segments) * TAU;
      const jitter =
        levelIndex === 0
          ? 1
          : 1 + 0.09 * noise2(Math.cos(angle) * 4, Math.sin(angle) * 4 + levelIndex);
      const radius = ISLAND_RADIUS * level.radius * jitter;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y =
        level.y +
        (levelIndex > 0 && levelIndex < levels.length - 1
          ? 0.025 * noise2(x * 2.2, z * 2.2 + levelIndex)
          : 0);
      positions.push(x, y, z);
      const color = new THREE.Color(level.color);
      const tint = 0.9 + 0.1 * noise2(x * 2, z * 2);
      colors.push(color.r * tint, color.g * tint, color.b * tint);
    }
  });

  for (let level = 0; level < levels.length - 1; level += 1) {
    const start = level * segments;
    const nextStart = (level + 1) * segments;
    for (let s = 0; s < segments; s += 1) {
      const next = (s + 1) % segments;
      const a = start + s;
      const b = start + next;
      const c = nextStart + s;
      const d = nextStart + next;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    metalness: 0,
    flatShading: true,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "island-cliff";
  mesh.receiveShadow = true;
  return mesh;
}

function createPath(curve: THREE.CatmullRomCurve3, width: number, color: string): THREE.Mesh {
  const samples = 72;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= samples; i += 1) {
    const t = i / samples;
    const point = curve.getPoint(t);
    const tangent = curve.getTangent(t).normalize();
    const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const half = width / 2;
    const left = point.clone().addScaledVector(normal, half);
    const right = point.clone().addScaledVector(normal, -half);
    positions.push(left.x, left.y, left.z, right.x, right.y, right.z);
    if (i < samples) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 1,
    metalness: 0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}

function makeGableGeometry(width: number, height: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(0, height);
  shape.closePath();
  const geom = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geom.translate(0, 0, -depth / 2);
  geom.computeVertexNormals();
  return geom;
}

function makeShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(128, 128, 8, 128, 128, 120);
  gradient.addColorStop(0, "rgba(24, 18, 14, 0.45)");
  gradient.addColorStop(0.45, "rgba(24, 18, 14, 0.2)");
  gradient.addColorStop(1, "rgba(24, 18, 14, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function mountIsland(canvas: HTMLCanvasElement, options: IslandOptions): IslandHandle {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LOOK_CONFIGS.dusk.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.1, 80);
  const stage = new THREE.Group();
  stage.rotation.y = -0.46;
  scene.add(stage);

  // Shared materials to keep draw overhead and GPU state disciplined
  const stoneMat = new THREE.MeshStandardMaterial({ color: "#8c8170", roughness: 0.96 });
  const darkStoneMat = new THREE.MeshStandardMaterial({ color: "#685f52", roughness: 1 });
  const timberMat = new THREE.MeshStandardMaterial({ color: "#4e3929", roughness: 0.92 });
  const lightTimberMat = new THREE.MeshStandardMaterial({ color: "#75583d", roughness: 0.88 });
  const ironMat = new THREE.MeshStandardMaterial({
    color: "#332c25",
    roughness: 0.58,
    metalness: 0.45,
  });
  const doorMat = new THREE.MeshStandardMaterial({ color: "#34271d", roughness: 0.84 });
  const chimneyMat = new THREE.MeshStandardMaterial({ color: "#5e4638", roughness: 0.98 });
  const canopyStripeA = new THREE.MeshStandardMaterial({ color: "#b64e32", roughness: 0.92 });
  const canopyStripeB = new THREE.MeshStandardMaterial({ color: "#e5d5ba", roughness: 0.92 });
  const foliageMats = [
    new THREE.MeshStandardMaterial({ color: "#565f42", roughness: 1, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: "#656d49", roughness: 1, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: "#787e52", roughness: 1, flatShading: true }),
  ];

  const windowGlowMat = new THREE.MeshStandardMaterial({
    color: "#ffd093",
    emissive: "#ff913b",
    emissiveIntensity: 2.6,
    roughness: 0.45,
  });
  const lanternGlowMat = new THREE.MeshStandardMaterial({
    color: "#ffd59d",
    emissive: "#ff8d3a",
    emissiveIntensity: 3.4,
    roughness: 0.35,
  });

  // Base terrain & cliff
  stage.add(createCliff(), createTerrain());

  // Main and branch road curves (also used by patrolling creatures)
  const mainRoadCurve = new THREE.CatmullRomCurve3(
    [
      [-1.92, 0.82],
      [-1.28, 0.56],
      [-0.68, 0.62],
      [-0.02, 0.82],
      [0.64, 0.88],
      [1.36, 0.64],
      [1.92, 0.24],
    ].map(([x, z]) => new THREE.Vector3(x, terrainHeight(x, z) + 0.014, z)),
  );
  const northRoadCurve = new THREE.CatmullRomCurve3(
    [
      [-0.68, 0.62],
      [-0.58, 0.14],
      [-0.36, -0.52],
      [-0.08, -1.16],
      [-0.02, -1.72],
    ].map(([x, z]) => new THREE.Vector3(x, terrainHeight(x, z) + 0.014, z)),
  );
  stage.add(
    createPath(mainRoadCurve, 0.135, "#c2ae8b"),
    createPath(northRoadCurve, 0.105, "#baa684"),
  );

  // Pond + rim + water material that responds to look changes
  const pondCenter = { x: 0.7, z: -0.44 };
  const pondY = terrainHeight(pondCenter.x, pondCenter.z) - 0.008;
  const pondMat = new THREE.MeshStandardMaterial({
    color: LOOK_CONFIGS.dusk.waterColor,
    roughness: LOOK_CONFIGS.dusk.waterRoughness,
    metalness: LOOK_CONFIGS.dusk.waterMetalness,
    transparent: true,
    opacity: 0.92,
  });
  const pond = new THREE.Mesh(new THREE.CircleGeometry(0.46, 48), pondMat);
  pond.rotation.x = -Math.PI / 2;
  pond.position.set(pondCenter.x, pondY + 0.036, pondCenter.z);
  pond.receiveShadow = true;
  stage.add(pond);

  const pondRim = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.026, 6, 40), darkStoneMat);
  pondRim.rotation.x = -Math.PI / 2;
  pondRim.position.set(pondCenter.x, pondY + 0.044, pondCenter.z);
  pondRim.receiveShadow = true;
  stage.add(pondRim);

  // Shared house sub-geometries
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitPlane = new THREE.PlaneGeometry(1, 1);

  function addCastShadow(obj: THREE.Object3D) {
    obj.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }

  // Upgraded pitched-gable timber cottages
  function createHouse(opts: {
    x: number;
    z: number;
    rotation: number;
    scale: number;
    wall: string;
    roof: string;
  }): THREE.Group {
    const group = new THREE.Group();
    const w = 0.29 * opts.scale;
    const d = 0.34 * opts.scale;
    const h = 0.2 * opts.scale;
    const roofH = 0.14 * opts.scale;
    const base = terrainHeight(opts.x, opts.z);

    const wallMat = new THREE.MeshStandardMaterial({ color: opts.wall, roughness: 0.92 });
    const roofMat = new THREE.MeshStandardMaterial({ color: opts.roof, roughness: 0.82 });

    // Stone plinth slightly sunk into slope
    const plinth = new THREE.Mesh(unitBox, darkStoneMat);
    plinth.scale.set(w * 1.1, 0.07, d * 1.1);
    plinth.position.y = base + 0.015;
    group.add(plinth);

    // Timber wall body
    const body = new THREE.Mesh(unitBox, wallMat);
    body.scale.set(w, h, d);
    body.position.y = base + 0.05 + h / 2;
    group.add(body);

    // Corner timber posts
    const postOffsets: [number, number][] = [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ];
    postOffsets.forEach(([sx, sz]) => {
      const post = new THREE.Mesh(unitBox, timberMat);
      post.scale.set(0.018 * opts.scale, h + 0.008, 0.018 * opts.scale);
      post.position.set(sx * (w / 2), base + 0.05 + h / 2, sz * (d / 2));
      group.add(post);
    });

    // Horizontal wall plate / sill beam
    const beam = new THREE.Mesh(unitBox, timberMat);
    beam.scale.set(w * 1.05, 0.016 * opts.scale, d * 1.05);
    beam.position.y = base + 0.05 + h;
    group.add(beam);

    // Gable wall core
    const gable = new THREE.Mesh(makeGableGeometry(w, roofH, d), wallMat);
    gable.position.y = base + 0.05 + h;
    group.add(gable);

    // Pitched roof slopes with overhanging eaves
    const slopeLen = Math.hypot(w / 2, roofH) + 0.055 * opts.scale;
    const slopeAngle = Math.atan2(roofH, w / 2);
    const roofDepth = d + 0.075 * opts.scale;
    [-1, 1].forEach((side) => {
      const slab = new THREE.Mesh(unitBox, roofMat);
      slab.scale.set(slopeLen, 0.024 * opts.scale, roofDepth);
      slab.position.set(side * (w / 4 + 0.01 * opts.scale), base + 0.05 + h + roofH / 2 + 0.006, 0);
      slab.rotation.z = -side * slopeAngle;
      group.add(slab);
    });

    // Ridge beam
    const ridge = new THREE.Mesh(unitBox, timberMat);
    ridge.scale.set(0.026 * opts.scale, 0.028 * opts.scale, roofDepth + 0.01);
    ridge.position.y = base + 0.05 + h + roofH + 0.01;
    group.add(ridge);

    // Chimney + cap
    const chimney = new THREE.Mesh(unitBox, chimneyMat);
    chimney.scale.set(0.045 * opts.scale, 0.13 * opts.scale, 0.045 * opts.scale);
    chimney.position.set(w * 0.28, base + 0.05 + h + roofH * 0.82, -d * 0.18);
    group.add(chimney);
    const cap = new THREE.Mesh(unitBox, darkStoneMat);
    cap.scale.set(0.062 * opts.scale, 0.014 * opts.scale, 0.062 * opts.scale);
    cap.position.set(w * 0.28, base + 0.05 + h + roofH * 0.82 + 0.07 * opts.scale, -d * 0.18);
    group.add(cap);

    // Recessed lit front windows with lintel frame
    [-1, 1].forEach((side) => {
      const frame = new THREE.Mesh(unitBox, timberMat);
      frame.scale.set(0.052 * opts.scale, 0.062 * opts.scale, 0.012);
      frame.position.set(side * w * 0.26, base + 0.05 + h * 0.54, d / 2 + 0.001);
      group.add(frame);

      const pane = new THREE.Mesh(unitPlane, windowGlowMat);
      pane.scale.set(0.036 * opts.scale, 0.044 * opts.scale, 1);
      pane.position.set(side * w * 0.26, base + 0.05 + h * 0.54, d / 2 + 0.008);
      pane.castShadow = false;
      group.add(pane);
    });

    // Side window
    const sidePane = new THREE.Mesh(unitPlane, windowGlowMat);
    sidePane.scale.set(0.038 * opts.scale, 0.044 * opts.scale, 1);
    sidePane.rotation.y = Math.PI / 2;
    sidePane.position.set(w / 2 + 0.003, base + 0.05 + h * 0.54, 0);
    group.add(sidePane);

    // Front timber door & stone step
    const door = new THREE.Mesh(unitBox, doorMat);
    door.scale.set(0.058 * opts.scale, 0.095 * opts.scale, 0.014);
    door.position.set(0, base + 0.05 + 0.048 * opts.scale, d / 2 + 0.002);
    group.add(door);

    const step = new THREE.Mesh(unitBox, stoneMat);
    step.scale.set(0.08 * opts.scale, 0.018 * opts.scale, 0.048 * opts.scale);
    step.position.set(0, base + 0.05, d / 2 + 0.028 * opts.scale);
    group.add(step);

    addCastShadow(group);
    group.position.set(opts.x, 0, opts.z);
    group.rotation.y = opts.rotation;
    return group;
  }

  // Watermill with rotating overshot wheel & wooden launder
  function createWatermill(
    x: number,
    z: number,
    rotation: number,
  ): {
    group: THREE.Group;
    wheel: THREE.Group;
  } {
    const group = new THREE.Group();
    const base = terrainHeight(x, z);

    const lowerWall = new THREE.Mesh(unitBox, stoneMat);
    lowerWall.scale.set(0.36, 0.22, 0.34);
    lowerWall.position.y = base + 0.1;
    group.add(lowerWall);

    const upperWall = new THREE.Mesh(
      unitBox,
      new THREE.MeshStandardMaterial({ color: "#d5c6ae", roughness: 0.92 }),
    );
    upperWall.scale.set(0.38, 0.2, 0.36);
    upperWall.position.y = base + 0.31;
    group.add(upperWall);

    const roofMat = new THREE.MeshStandardMaterial({ color: "#80402b", roughness: 0.84 });
    const gable = new THREE.Mesh(
      makeGableGeometry(0.38, 0.16, 0.36),
      new THREE.MeshStandardMaterial({ color: "#d5c6ae", roughness: 0.92 }),
    );
    gable.position.y = base + 0.41;
    group.add(gable);

    [-1, 1].forEach((side) => {
      const slab = new THREE.Mesh(unitBox, roofMat);
      slab.scale.set(0.285, 0.026, 0.44);
      slab.position.set(side * 0.105, base + 0.495, 0);
      slab.rotation.z = -side * Math.atan2(0.16, 0.19);
      group.add(slab);
    });

    // Mill lit windows
    const winA = new THREE.Mesh(unitPlane, windowGlowMat);
    winA.scale.set(0.048, 0.056, 1);
    winA.position.set(0.09, base + 0.31, 0.184);
    group.add(winA);
    const winB = new THREE.Mesh(unitPlane, windowGlowMat);
    winB.scale.set(0.048, 0.056, 1);
    winB.position.set(-0.09, base + 0.31, 0.184);
    group.add(winB);

    // Overshot wooden launder feeding the wheel
    const launder = new THREE.Mesh(unitBox, lightTimberMat);
    launder.scale.set(0.075, 0.036, 0.34);
    launder.position.set(0.24, base + 0.34, -0.06);
    group.add(launder);

    const launderWater = new THREE.Mesh(unitBox, pondMat);
    launderWater.scale.set(0.05, 0.012, 0.33);
    launderWater.position.set(0.24, base + 0.358, -0.06);
    group.add(launderWater);

    // Rotating wheel assembly
    const wheel = new THREE.Group();
    wheel.position.set(0.23, base + 0.16, 0.02);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.016, 8, 24), timberMat);
    rim.rotation.y = Math.PI / 2;
    wheel.add(rim);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.09, 10), ironMat);
    hub.rotation.z = Math.PI / 2;
    wheel.add(hub);

    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * TAU;
      const spoke = new THREE.Mesh(unitBox, lightTimberMat);
      spoke.scale.set(0.02, 0.3, 0.016);
      spoke.rotation.x = a;
      wheel.add(spoke);

      const paddle = new THREE.Mesh(unitBox, timberMat);
      paddle.scale.set(0.068, 0.012, 0.044);
      paddle.position.set(0, Math.cos(a) * 0.162, Math.sin(a) * 0.162);
      paddle.rotation.x = -a;
      wheel.add(paddle);
    }

    group.add(wheel);
    addCastShadow(group);
    group.position.set(x, 0, z);
    group.rotation.y = rotation;
    return { group, wheel };
  }

  // Battered round stone watchtower with waving banner
  function createTower(x: number, z: number): { group: THREE.Group; flag: THREE.Mesh } {
    const group = new THREE.Group();
    const base = terrainHeight(x, z);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.195, 0.72, 16), stoneMat);
    shaft.position.y = base + 0.32;
    group.add(shaft);

    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.036, 16), darkStoneMat);
    band.position.y = base + 0.44;
    group.add(band);

    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.168, 0.11, 16), darkStoneMat);
    crown.position.y = base + 0.7;
    group.add(crown);

    for (let i = 0; i < 8; i += 1) {
      const a = (i / 8) * TAU;
      const merlon = new THREE.Mesh(unitBox, stoneMat);
      merlon.scale.set(0.06, 0.055, 0.04);
      merlon.position.set(Math.cos(a) * 0.182, base + 0.775, Math.sin(a) * 0.182);
      merlon.rotation.y = -a + Math.PI / 2;
      group.add(merlon);
    }

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.3, 16),
      new THREE.MeshStandardMaterial({ color: "#4d4b4a", roughness: 0.78 }),
    );
    roof.position.y = base + 0.9;
    group.add(roof);

    // Lit slit windows spiraling up
    for (let i = 0; i < 3; i += 1) {
      const a = i * 1.4 + 0.5;
      const slit = new THREE.Mesh(unitBox, windowGlowMat);
      slit.scale.set(0.022, 0.055, 0.015);
      slit.position.set(Math.cos(a) * 0.17, base + 0.24 + i * 0.16, Math.sin(a) * 0.17);
      slit.rotation.y = -a + Math.PI / 2;
      group.add(slit);
    }

    // Mast & waving banner flag
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.18, 6), ironMat);
    mast.position.y = base + 1.12;
    group.add(mast);

    const flagGeom = new THREE.PlaneGeometry(0.14, 0.065);
    flagGeom.translate(0.07, 0, 0);
    const flag = new THREE.Mesh(
      flagGeom,
      new THREE.MeshStandardMaterial({
        color: "#d15b33",
        roughness: 0.85,
        side: THREE.DoubleSide,
      }),
    );
    flag.position.set(0, base + 1.17, 0);
    group.add(flag);

    addCastShadow(group);
    group.position.set(x, 0, z);
    return { group, flag };
  }

  // Stone wishing well at the village crossroads
  function createWell(x: number, z: number): THREE.Group {
    const group = new THREE.Group();
    const base = terrainHeight(x, z);

    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.09, 12), stoneMat);
    drum.position.y = base + 0.04;
    group.add(drum);

    const water = new THREE.Mesh(new THREE.CircleGeometry(0.072, 12), pondMat);
    water.rotation.x = -Math.PI / 2;
    water.position.y = base + 0.088;
    group.add(water);

    [-0.085, 0.085].forEach((px) => {
      const post = new THREE.Mesh(unitBox, timberMat);
      post.scale.set(0.018, 0.16, 0.018);
      post.position.set(px, base + 0.14, 0);
      group.add(post);
    });

    const hood = new THREE.Mesh(
      new THREE.ConeGeometry(0.15, 0.095, 4),
      new THREE.MeshStandardMaterial({ color: "#8f432c", roughness: 0.86 }),
    );
    hood.rotation.y = Math.PI / 4;
    hood.position.y = base + 0.255;
    group.add(hood);

    addCastShadow(group);
    group.position.set(x, 0, z);
    return group;
  }

  // Striped canopy market stall
  function createMarketStall(x: number, z: number, rotation: number): THREE.Group {
    const group = new THREE.Group();
    const base = terrainHeight(x, z);

    const counter = new THREE.Mesh(unitBox, lightTimberMat);
    counter.scale.set(0.28, 0.095, 0.12);
    counter.position.y = base + 0.05;
    group.add(counter);

    const postPos: [number, number][] = [
      [-0.13, -0.05],
      [0.13, -0.05],
      [-0.13, 0.05],
      [0.13, 0.05],
    ];
    postPos.forEach(([px, pz]) => {
      const p = new THREE.Mesh(unitBox, timberMat);
      p.scale.set(0.015, 0.2, 0.015);
      p.position.set(px, base + 0.1, pz);
      group.add(p);
    });

    for (let i = 0; i < 5; i += 1) {
      const stripe = new THREE.Mesh(unitBox, i % 2 === 0 ? canopyStripeA : canopyStripeB);
      stripe.scale.set(0.06, 0.014, 0.2);
      stripe.position.set(-0.12 + i * 0.06, base + 0.205, 0);
      stripe.rotation.x = 0.18;
      group.add(stripe);
    }

    // Small produce crate beside counter
    const crate = new THREE.Mesh(unitBox, timberMat);
    crate.scale.set(0.058, 0.044, 0.058);
    crate.position.set(-0.18, base + 0.022, 0.02);
    group.add(crate);

    addCastShadow(group);
    group.position.set(x, 0, z);
    group.rotation.y = rotation;
    return group;
  }

  // Stylized bridge across the pond
  function createBridge(): THREE.Group {
    const group = new THREE.Group();
    const centerX = pondCenter.x;
    const centerZ = pondCenter.z;
    const base = terrainHeight(centerX, centerZ);

    const deckSegments = 15;
    for (let i = 0; i < deckSegments; i += 1) {
      const t = i / (deckSegments - 1);
      const angle = Math.PI * t;
      const x = Math.cos(angle) * 0.48;
      const y = Math.sin(angle) * 0.22;
      const slab = new THREE.Mesh(unitBox, i % 2 ? stoneMat : darkStoneMat);
      slab.scale.set(0.088, 0.036, 0.32);
      slab.position.set(x, y + 0.028, 0);
      slab.rotation.z = angle - Math.PI / 2;
      group.add(slab);
    }

    const railGeometry = new THREE.TorusGeometry(0.48, 0.018, 6, 32, Math.PI);
    [-0.15, 0.15].forEach((z) => {
      const rail = new THREE.Mesh(railGeometry, stoneMat);
      rail.position.z = z;
      group.add(rail);
    });

    for (let i = 0; i <= 4; i += 1) {
      const t = i / 4;
      const angle = Math.PI * t;
      const x = Math.cos(angle) * 0.48;
      const y = Math.sin(angle) * 0.22;
      [-0.15, 0.15].forEach((z) => {
        const post = new THREE.Mesh(unitBox, stoneMat);
        post.scale.set(0.026, 0.09, 0.026);
        post.position.set(x, y + 0.038, z);
        group.add(post);
      });
    }

    addCastShadow(group);
    group.position.set(centerX, base, centerZ);
    group.rotation.y = 0.28;
    return group;
  }

  const trunkGeom = new THREE.CylinderGeometry(0.024, 0.038, 0.22, 6);
  const foliageGeoms = [
    new THREE.IcosahedronGeometry(0.18, 1),
    new THREE.IcosahedronGeometry(0.145, 1),
    new THREE.IcosahedronGeometry(0.11, 1),
  ];

  function createTree(x: number, z: number, scale: number, tone: number): THREE.Group {
    const group = new THREE.Group();
    const base = terrainHeight(x, z);
    const trunk = new THREE.Mesh(trunkGeom, timberMat);
    trunk.scale.setScalar(scale);
    trunk.position.y = base + 0.11 * scale;
    group.add(trunk);

    for (let i = 0; i < 3; i += 1) {
      const foliage = new THREE.Mesh(foliageGeoms[i], foliageMats[(i + tone) % foliageMats.length]);
      foliage.scale.set(scale, scale * 0.92, scale);
      foliage.position.set(
        (i === 1 ? 0.03 : -0.025) * scale,
        base + (0.27 + i * 0.125) * scale,
        (i === 2 ? -0.02 : 0.02) * scale,
      );
      group.add(foliage);
    }

    addCastShadow(group);
    group.position.set(x, 0, z);
    return group;
  }

  const postGeom = new THREE.CylinderGeometry(0.008, 0.012, 0.44, 6);
  const capGeom = new THREE.CylinderGeometry(0.056, 0.034, 0.032, 4);
  const lampGeom = new THREE.BoxGeometry(0.05, 0.068, 0.05);

  function createLantern(x: number, z: number, scale = 1): THREE.Group {
    const group = new THREE.Group();
    const base = terrainHeight(x, z);
    const post = new THREE.Mesh(postGeom, ironMat);
    post.scale.setScalar(scale);
    post.position.y = base + 0.22 * scale;
    post.castShadow = true;
    group.add(post);

    const cap = new THREE.Mesh(capGeom, ironMat);
    cap.scale.setScalar(scale);
    cap.position.y = base + 0.45 * scale;
    group.add(cap);

    const light = new THREE.Mesh(lampGeom, lanternGlowMat);
    light.scale.setScalar(scale);
    light.position.y = base + 0.485 * scale;
    group.add(light);

    group.position.set(x, 0, z);
    return group;
  }

  // Stylized moving village creature (fox/walker) following road curve
  function createWalker(color: string): THREE.Group {
    const group = new THREE.Group();
    const coat = new THREE.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true });
    const body = new THREE.Mesh(unitBox, coat);
    body.scale.set(0.048, 0.042, 0.088);
    body.position.y = 0.05;
    group.add(body);

    const head = new THREE.Mesh(unitBox, coat);
    head.scale.set(0.04, 0.038, 0.044);
    head.position.set(0, 0.08, 0.046);
    group.add(head);

    const tail = new THREE.Mesh(
      unitBox,
      new THREE.MeshStandardMaterial({ color: "#efe6d5", roughness: 0.9 }),
    );
    tail.scale.set(0.02, 0.024, 0.052);
    tail.position.set(0, 0.06, -0.062);
    tail.rotation.x = 0.42;
    group.add(tail);

    addCastShadow(group);
    return group;
  }

  // Assemble landmarks
  stage.add(createBridge());
  const mill = createWatermill(0.14, -0.78, -0.22);
  stage.add(mill.group);
  const tower = createTower(-0.82, -0.96);
  stage.add(tower.group);
  stage.add(createWell(-0.22, 0.36));
  stage.add(createMarketStall(0.18, 0.62, 0.24));

  const houses = [
    { x: -1.42, z: 0.42, rotation: 0.28, scale: 1.04, wall: "#d8c9b2", roof: "#a7482f" },
    { x: -0.96, z: 1.12, rotation: -0.35, scale: 0.92, wall: "#c8b79e", roof: "#7a3f2b" },
    { x: -0.18, z: 1.32, rotation: 0.12, scale: 1.1, wall: "#ddcfb9", roof: "#a54a31" },
    { x: 0.64, z: 1.18, rotation: -0.16, scale: 0.9, wall: "#cdbda5", roof: "#6b3928" },
    { x: 1.38, z: 0.6, rotation: 0.5, scale: 0.98, wall: "#d4c5ae", roof: "#a4462f" },
    { x: 1.54, z: -0.24, rotation: -0.4, scale: 0.86, wall: "#bfae95", roof: "#7a3b28" },
    { x: 1.1, z: -1.04, rotation: 0.18, scale: 0.98, wall: "#d9cab4", roof: "#9f432d" },
    { x: -1.52, z: -0.36, rotation: -0.22, scale: 1.0, wall: "#cbbca5", roof: "#7c402c" },
  ];
  houses.forEach((h) => stage.add(createHouse(h)));

  const trees = [
    [-2.0, 0.12, 1.02],
    [-1.72, 1.4, 0.82],
    [-0.72, 1.68, 0.94],
    [0.48, 1.64, 0.8],
    [1.7, 1.25, 0.9],
    [2.02, 0.22, 1.04],
    [1.82, -1.0, 0.82],
    [1.0, -1.58, 0.92],
    [-0.18, -1.64, 0.86],
    [-1.35, -1.42, 1.0],
    [-1.98, -0.78, 0.88],
    [0.2, 1.76, 0.74],
    [1.45, 1.62, 0.78],
    [-0.95, 1.72, 0.72],
    [-2.05, 0.82, 0.72],
    [1.95, 0.88, 0.7],
  ] as const;
  trees.forEach(([x, z, scale], index) => stage.add(createTree(x, z, scale, index)));

  const lanterns = [
    [-1.1, 0.84],
    [-0.2, 1.0],
    [0.72, 1.0],
    [1.4, 0.36],
    [0.98, -0.58],
    [-0.08, -0.92],
    [-1.2, -0.18],
  ] as const;
  lanterns.forEach(([x, z], index) =>
    stage.add(createLantern(x, z, index % 3 === 0 ? 1.15 : 0.92)),
  );

  // Patrolling creatures on road curves
  const walkers = [
    { mesh: createWalker("#c96b3b"), curve: mainRoadCurve, speed: 0.052, offset: 0.12 },
    { mesh: createWalker("#d8cbb8"), curve: northRoadCurve, speed: 0.068, offset: 0.48 },
  ];
  walkers.forEach((w) => stage.add(w.mesh));

  // Floating perimeter stones
  const floaters = new THREE.Group();
  const floaterData: { mesh: THREE.Mesh; baseY: number; phase: number; speed: number }[] = [];
  const rockMat = new THREE.MeshStandardMaterial({
    color: "#756450",
    roughness: 1,
    flatShading: true,
  });
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * TAU + 0.3;
    const radius = 2.42 + (i % 3) * 0.24;
    const geometry = new THREE.IcosahedronGeometry(0.045 + (i % 4) * 0.018, 0);
    const mesh = new THREE.Mesh(geometry, rockMat);
    mesh.position.set(Math.cos(angle) * radius, -0.55 - (i % 3) * 0.22, Math.sin(angle) * radius);
    mesh.rotation.set(i * 0.4, i * 0.7, i * 0.2);
    floaters.add(mesh);
    floaterData.push({
      mesh,
      baseY: mesh.position.y,
      phase: i * 0.83,
      speed: 0.35 + (i % 3) * 0.12,
    });
  }
  stage.add(floaters);

  // Survey rings
  const rings = new THREE.Group();
  const ringMats: THREE.MeshBasicMaterial[] = [];
  [
    { radius: 2.68, y: -1.42, opacity: 0.34 },
    { radius: 2.96, y: -1.58, opacity: 0.2 },
  ].forEach((ring) => {
    const mat = new THREE.MeshBasicMaterial({
      color: "#c07a55",
      transparent: true,
      opacity: ring.opacity,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    ringMats.push(mat);
    const mesh = new THREE.Mesh(new THREE.RingGeometry(ring.radius, ring.radius + 0.008, 160), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = ring.y;
    rings.add(mesh);
  });

  const tickPositions: number[] = [];
  for (let i = 0; i < 48; i += 1) {
    const angle = (i / 48) * TAU;
    const inner = i % 4 === 0 ? 2.6 : 2.65;
    const outer = 2.71;
    tickPositions.push(
      Math.cos(angle) * inner,
      -1.42,
      Math.sin(angle) * inner,
      Math.cos(angle) * outer,
      -1.42,
      Math.sin(angle) * outer,
    );
  }
  const tickGeom = new THREE.BufferGeometry();
  tickGeom.setAttribute("position", new THREE.Float32BufferAttribute(tickPositions, 3));
  const tickMat = new THREE.LineBasicMaterial({
    color: "#c07a55",
    transparent: true,
    opacity: 0.42,
  });
  rings.add(new THREE.LineSegments(tickGeom, tickMat));
  stage.add(rings);

  // Soft base shadow plane
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 5.6),
    new THREE.MeshBasicMaterial({
      map: makeShadowTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.34,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.7;
  scene.add(shadow);

  // Ambient dust
  const dustCount = 96;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    const angle = Math.random() * TAU;
    const radius = 0.8 + Math.random() * 2.6;
    dustPos[i * 3] = Math.cos(angle) * radius;
    dustPos[i * 3 + 1] = -0.9 + Math.random() * 2.5;
    dustPos[i * 3 + 2] = Math.sin(angle) * radius;
  }
  const dustGeom = new THREE.BufferGeometry();
  dustGeom.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(
    dustGeom,
    new THREE.PointsMaterial({
      color: "#c49466",
      size: 0.014,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
      sizeAttenuation: true,
    }),
  );
  scene.add(dust);

  // Lighting rig
  const hemisphere = new THREE.HemisphereLight(0xfff0dc, 0x1e1712, 0.95);
  scene.add(hemisphere);

  const key = new THREE.DirectionalLight(0xffd9b0, 2.35);
  key.position.set(4.8, 6.2, 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 20;
  key.shadow.camera.left = -3.4;
  key.shadow.camera.right = 3.4;
  key.shadow.camera.top = 3.4;
  key.shadow.camera.bottom = -3.4;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.025;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xd9c3a6, 0.44);
  fill.position.set(-4, 2.4, -3.5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xff6a36, 1.15);
  rim.position.set(-5, 3.2, -4.5);
  scene.add(rim);

  // Three practical lantern lights (decay 2)
  const lanternLights = [
    new THREE.PointLight(0xff984c, 7.5, 4.2, 2),
    new THREE.PointLight(0xff9d52, 5.2, 3.6, 2),
    new THREE.PointLight(0xff8e42, 4.8, 3.4, 2),
  ];
  lanternLights[0].position.set(0.72, 1.0, 0.3);
  lanternLights[1].position.set(-0.98, 0.85, 0.72);
  lanternLights[2].position.set(-0.12, 0.88, -0.82);
  lanternLights.forEach((l) => scene.add(l));

  // State
  let activePass: RenderPass = options.initialPass ?? "studio";
  let activeLook: IslandLook = "dusk";
  let paused = options.reducedMotion;
  let simTime = 0;

  // Render-pass override materials (studio keeps original materials)
  const clayMat = new THREE.MeshStandardMaterial({
    color: 0xd8d4cb,
    roughness: 0.88,
    metalness: 0,
  });
  const clayWaterMat = new THREE.MeshStandardMaterial({
    color: 0xa5a9a5,
    roughness: 0.72,
    metalness: 0.06,
  });
  const wireBaseMat = new THREE.MeshBasicMaterial({
    color: 0x0b1d36,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
  const wireOverlayMat = new THREE.MeshBasicMaterial({
    color: 0x52e0e8,
    wireframe: true,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });

  function isDescendantOf(obj: THREE.Object3D, ancestor: THREE.Object3D): boolean {
    let cur: THREE.Object3D | null = obj;
    while (cur) {
      if (cur === ancestor) return true;
      cur = cur.parent;
    }
    return false;
  }

  const originalMats = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  const meshCastShadows = new Map<THREE.Mesh, boolean>();
  const wireOverlays: THREE.Mesh[] = [];
  let wireBuilt = false;

  stage.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (isDescendantOf(mesh, rings)) return;
    originalMats.set(mesh, mesh.material);
    meshCastShadows.set(mesh, mesh.castShadow);
  });

  function ensureWireOverlays() {
    if (wireBuilt) return;
    wireBuilt = true;
    originalMats.forEach((_orig, mesh) => {
      const overlay = new THREE.Mesh(mesh.geometry, wireOverlayMat);
      overlay.name = "wire-overlay";
      overlay.raycast = () => {};
      overlay.castShadow = false;
      overlay.receiveShadow = false;
      overlay.visible = false;
      mesh.add(overlay);
      wireOverlays.push(overlay);
    });
  }

  function applyPassMaterials(pass: RenderPass) {
    if (pass === "wire") ensureWireOverlays();
    originalMats.forEach((orig, mesh) => {
      if (pass === "studio") {
        mesh.material = orig;
        mesh.castShadow = meshCastShadows.get(mesh) ?? false;
      } else if (pass === "clay") {
        mesh.material = orig === pondMat ? clayWaterMat : clayMat;
        mesh.castShadow = meshCastShadows.get(mesh) ?? false;
      } else {
        mesh.material = wireBaseMat;
        mesh.castShadow = false;
      }
    });
    wireOverlays.forEach((overlay) => {
      overlay.visible = pass === "wire";
    });
    dust.visible = pass !== "clay";
    const dustMat = dust.material as THREE.PointsMaterial;
    if (pass === "wire") {
      dustMat.color.setHex(0x52e0e8);
      dustMat.opacity = 0.5;
    } else {
      dustMat.color.setHex(0xc49466);
      dustMat.opacity = 0.38;
    }
  }

  const currentTarget = new THREE.Vector3(...VIEW_PRESETS.overview.target);
  const desiredTarget = new THREE.Vector3(...VIEW_PRESETS.overview.target);

  let theta = options.reducedMotion ? VIEW_PRESETS.overview.theta : 0.34;
  let phi = options.reducedMotion ? VIEW_PRESETS.overview.phi : 0.94;
  let radius = options.reducedMotion ? VIEW_PRESETS.overview.radius : 11.4;
  let targetTheta = VIEW_PRESETS.overview.theta;
  let targetPhi = VIEW_PRESETS.overview.phi;
  let targetRadius = VIEW_PRESETS.overview.radius;
  let targetFov = LOOK_CONFIGS.dusk.fov;

  const tmpVec = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();

  const colorTmp = new THREE.Color();

  function setCamera() {
    camera.position.set(
      currentTarget.x + radius * Math.sin(phi) * Math.sin(theta),
      currentTarget.y + radius * Math.cos(phi),
      currentTarget.z + radius * Math.sin(phi) * Math.cos(theta),
    );
    camera.lookAt(currentTarget);
  }

  function resize() {
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  let visible = true;
  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
    },
    { threshold: 0.02 },
  );
  intersectionObserver.observe(canvas);

  let pointerDown = false;
  let lastX = 0;
  let lastY = 0;
  let introStart = performance.now();

  function onPointerDown(event: PointerEvent) {
    if (event.button !== 0) return;
    pointerDown = true;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add("is-dragging");
  }

  function onPointerMove(event: PointerEvent) {
    if (!pointerDown) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    if (event.pointerType === "touch" && Math.abs(dy) > Math.abs(dx)) return;
    lastX = event.clientX;
    lastY = event.clientY;
    targetTheta -= dx * 0.006;
    targetPhi = THREE.MathUtils.clamp(targetPhi - dy * 0.004, 0.56, 1.3);
  }

  function onPointerUp(event: PointerEvent) {
    pointerDown = false;
    canvas.classList.remove("is-dragging");
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  }

  function onWheel(event: WheelEvent) {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    const scale = fovDistanceScale(targetFov);
    targetRadius = THREE.MathUtils.clamp(
      targetRadius + event.deltaY * 0.004 * scale,
      4.4 * scale,
      12.2 * scale,
    );
  }

  function onDoubleClick() {
    reset();
  }

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("dblclick", onDoubleClick);

  function emitMetrics() {
    options.onMetrics?.({
      pass: activePass,
      look: activeLook,
      lookRecord: LOOK_CONFIGS[activeLook].record,
      fov: Math.round(camera.fov),
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      paused,
    });
  }

  function updateWalkers(t: number) {
    walkers.forEach((w, idx) => {
      const cycle = (((t * w.speed + w.offset) % 1) + 1) % 1;
      const u = idx === 0 ? cycle : 1 - Math.abs(cycle * 2 - 1);
      w.curve.getPointAt(u, tmpVec);
      w.curve.getTangentAt(u, tmpTan);
      if (idx === 1 && cycle > 0.5) tmpTan.negate();
      w.mesh.position.set(tmpVec.x, tmpVec.y + Math.abs(Math.sin(t * 9 + idx)) * 0.008, tmpVec.z);
      w.mesh.rotation.y = Math.atan2(tmpTan.x, tmpTan.z);
    });
  }

  function setPass(next: RenderPass) {
    if (next === activePass) return;
    activePass = next;
    key.castShadow =
      next === "clay" ? true : next === "wire" ? false : LOOK_CONFIGS[activeLook].castShadow;
    applyPassMaterials(next);
    if (options.reducedMotion) {
      renderer.render(scene, camera);
    }
    emitMetrics();
  }

  function setLook(next: IslandLook) {
    const prevFov = LOOK_CONFIGS[activeLook].fov;
    activeLook = next;
    const cfg = LOOK_CONFIGS[next];
    targetFov = cfg.fov;
    key.castShadow = cfg.castShadow;
    // Compensate distance so the island silhouette stays evenly framed when switching to 22° tilt-shift
    const ratio = fovDistanceScale(cfg.fov) / fovDistanceScale(prevFov);
    targetRadius *= ratio;
    if (next === "tilt") {
      targetPhi = Math.min(targetPhi, 0.78);
    }
    emitMetrics();
  }

  function setView(view: AxisView) {
    const preset = VIEW_PRESETS[view];
    const scale = fovDistanceScale(targetFov);
    targetTheta = preset.theta;
    targetPhi = activeLook === "tilt" && view === "overview" ? 0.78 : preset.phi;
    targetRadius = preset.radius * scale;
    desiredTarget.set(...preset.target);
    if (options.reducedMotion) {
      theta = targetTheta;
      phi = targetPhi;
      radius = targetRadius;
      currentTarget.copy(desiredTarget);
      setCamera();
      options.onOrbitFrame?.(theta, phi, radius);
      renderer.render(scene, camera);
    }
    emitMetrics();
  }

  function setPaused(next: boolean) {
    paused = next;
    emitMetrics();
  }

  function reset() {
    introStart = performance.now();
    const scale = fovDistanceScale(targetFov);
    targetTheta = VIEW_PRESETS.overview.theta;
    targetPhi = activeLook === "tilt" ? 0.78 : VIEW_PRESETS.overview.phi;
    targetRadius = VIEW_PRESETS.overview.radius * scale;
    desiredTarget.set(...VIEW_PRESETS.overview.target);
    if (options.reducedMotion) {
      theta = targetTheta;
      phi = targetPhi;
      radius = targetRadius;
      currentTarget.copy(desiredTarget);
      setCamera();
      options.onOrbitFrame?.(theta, phi, radius);
      renderer.render(scene, camera);
    }
    emitMetrics();
  }

  let raf = 0;
  let disposed = false;
  let lastTime = performance.now();
  let lastMetricsTime = 0;

  function applyLookLerp(dt: number) {
    const cfg = LOOK_CONFIGS[activeLook];
    const k = Math.min(1, dt * 4.5);

    const targetExposure = activePass === "clay" ? 1.04 : cfg.exposure;
    renderer.toneMappingExposure += (targetExposure - renderer.toneMappingExposure) * k;

    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * k;
      camera.updateProjectionMatrix();
    }

    if (activePass === "clay") {
      hemisphere.color.lerp(colorTmp.setHex(0xf6f3ec), k);
      hemisphere.groundColor.lerp(colorTmp.setHex(0x6e6960), k);
      hemisphere.intensity += (1.1 - hemisphere.intensity) * k;
      key.color.lerp(colorTmp.setHex(0xfffcf4), k);
      key.intensity += (1.85 - key.intensity) * k;
      key.position.lerp(tmpVec.set(4.8, 6.2, 4.2), k);
      fill.color.lerp(colorTmp.setHex(0xd6d2c8), k);
      fill.intensity += (0.58 - fill.intensity) * k;
      rim.color.lerp(colorTmp.setHex(0xf2efe8), k);
      rim.intensity += (0.42 - rim.intensity) * k;
    } else {
      hemisphere.color.lerp(colorTmp.setHex(cfg.hemiSky), k);
      hemisphere.groundColor.lerp(colorTmp.setHex(cfg.hemiGround), k);
      hemisphere.intensity += (cfg.hemiIntensity - hemisphere.intensity) * k;
      key.color.lerp(colorTmp.setHex(cfg.keyColor), k);
      key.intensity += (cfg.keyIntensity - key.intensity) * k;
      key.position.lerp(tmpVec.set(...cfg.keyPos), k);
      fill.color.lerp(colorTmp.setHex(cfg.fillColor), k);
      fill.intensity += (cfg.fillIntensity - fill.intensity) * k;
      rim.color.lerp(colorTmp.setHex(cfg.rimColor), k);
      rim.intensity += (cfg.rimIntensity - rim.intensity) * k;
    }

    pondMat.color.lerp(colorTmp.setHex(cfg.waterColor), k);
    pondMat.roughness += (cfg.waterRoughness - pondMat.roughness) * k;
    pondMat.metalness += (cfg.waterMetalness - pondMat.metalness) * k;

    windowGlowMat.emissiveIntensity +=
      (2.6 * cfg.emissiveScale - windowGlowMat.emissiveIntensity) * k;
    lanternGlowMat.emissiveIntensity +=
      (3.4 * cfg.emissiveScale - lanternGlowMat.emissiveIntensity) * k;

    const ringColorHex =
      activePass === "wire" ? 0x52e0e8 : activePass === "clay" ? 0x7c4a32 : cfg.ringColor;
    const ringBaseOpacity =
      activePass === "wire" ? 0.42 : activePass === "clay" ? 0.3 : cfg.ringOpacity;

    ringMats.forEach((m, i) => {
      const targetOp = i === 0 ? ringBaseOpacity : ringBaseOpacity * 0.58;
      m.color.lerp(colorTmp.setHex(ringColorHex), k);
      m.opacity += (targetOp - m.opacity) * k;
    });
    tickMat.color.lerp(colorTmp.setHex(ringColorHex), k);
    tickMat.opacity += (ringBaseOpacity * 1.15 - tickMat.opacity) * k;

    const shadowMat = shadow.material as THREE.MeshBasicMaterial;
    const shadowTarget =
      activePass === "wire" ? 0 : activePass === "clay" ? 0.24 : cfg.shadowOpacity;
    shadowMat.opacity += (shadowTarget - shadowMat.opacity) * k;

    const lanternMult = activePass === "studio" ? 1 : 0;
    const flicker = paused ? 0 : Math.sin(simTime * 2.2) * 0.45;
    lanternLights[0].intensity +=
      ((cfg.lanternIntensity + flicker) * lanternMult - lanternLights[0].intensity) * k;
    lanternLights[1].intensity +=
      ((cfg.lanternIntensity * 0.72 - flicker * 0.3) * lanternMult - lanternLights[1].intensity) *
      k;
    lanternLights[2].intensity +=
      ((cfg.lanternIntensity * 0.68 + flicker * 0.25) * lanternMult - lanternLights[2].intensity) *
      k;
  }

  function animate(now: number) {
    if (disposed) return;
    raf = requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!visible || document.hidden) return;

    applyLookLerp(dt);

    if (!paused) {
      simTime += dt;
      if (!pointerDown) targetTheta += dt * 0.025;
      mill.wheel.rotation.x += dt * 0.72;
      tower.flag.rotation.y = Math.sin(simTime * 3.1) * 0.22;
      updateWalkers(simTime);
      floaters.children.forEach((child, index) => {
        const data = floaterData[index];
        child.position.y = data.baseY + Math.sin(simTime * data.speed + data.phase) * 0.032;
        child.rotation.y += dt * 0.14;
      });
      dust.rotation.y += dt * 0.011;
    }

    const intro = options.reducedMotion ? 1 : Math.min(1, (now - introStart) / 1600);
    const eased = 1 - (1 - intro) ** 3;
    stage.rotation.y = -0.46 + (1 - eased) * -0.22;
    stage.scale.setScalar(0.94 + eased * 0.06);

    theta += (targetTheta - theta) * Math.min(1, dt * (pointerDown ? 9.5 : 3.6));
    phi += (targetPhi - phi) * Math.min(1, dt * 4.5);
    radius += (targetRadius - radius) * Math.min(1, dt * 3.2);
    currentTarget.lerp(desiredTarget, Math.min(1, dt * 4.2));

    setCamera();
    options.onOrbitFrame?.(theta, phi, radius);
    renderer.render(scene, camera);

    if (now - lastMetricsTime > 520) {
      lastMetricsTime = now;
      emitMetrics();
    }
  }

  if (activePass !== "studio") {
    key.castShadow = activePass === "clay";
    applyPassMaterials(activePass);
  }
  updateWalkers(0.1);
  setCamera();
  options.onOrbitFrame?.(theta, phi, radius);
  renderer.render(scene, camera);
  window.__sceneReady = true;
  emitMetrics();
  raf = requestAnimationFrame(animate);

  function dispose() {
    disposed = true;
    window.__sceneReady = false;
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerup", onPointerUp);
    canvas.removeEventListener("pointercancel", onPointerUp);
    canvas.removeEventListener("wheel", onWheel);
    canvas.removeEventListener("dblclick", onDoubleClick);

    const geometries = new Set<THREE.BufferGeometry>();
    const materials = new Set<THREE.Material>([clayMat, clayWaterMat, wireBaseMat, wireOverlayMat]);
    originalMats.forEach((mat) => {
      if (Array.isArray(mat)) mat.forEach((m) => materials.add(m));
      else materials.add(mat);
    });
    scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) geometries.add(mesh.geometry);
      const material = mesh.material;
      if (Array.isArray(material)) material.forEach((m) => materials.add(m));
      else if (material) materials.add(material);
    });
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    const shadowMaterial = shadow.material as THREE.MeshBasicMaterial;
    shadowMaterial.map?.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }

  return { setPass, setLook, setView, setPaused, reset, dispose };
}
