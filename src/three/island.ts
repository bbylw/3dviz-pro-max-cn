import * as THREE from "three";

type IslandOptions = {
  reducedMotion: boolean;
};

export type IslandHandle = {
  reset: () => void;
  dispose: () => void;
};

const TAU = Math.PI * 2;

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

const ISLAND_RADIUS = 2.28;

function terrainHeight(x: number, z: number): number {
  const radius = Math.hypot(x, z);
  const rn = Math.min(1, radius / ISLAND_RADIUS);
  const edge = smoothstep(0.72, 1, rn);
  return (
    0.12 +
    0.055 * noise2(x * 0.9 + 4, z * 0.9 - 2) +
    0.026 * noise2(x * 2.3, z * 2.3) -
    edge * 0.115
  );
}

function createTerrain(): THREE.Mesh {
  const rings = 22;
  const segments = 112;
  const positions: number[] = [0, terrainHeight(0, 0), 0];
  const colors: number[] = [];
  const indices: number[] = [];
  const grass = new THREE.Color("#6e7350");
  const grassLight = new THREE.Color("#858a60");
  const earth = new THREE.Color("#87694c");
  const edgeEarth = new THREE.Color("#67513d");

  const centerColor = earth.clone().lerp(grass, 0.55);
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
      if (y > 0.13) color.lerp(grassLight, 0.25);
      if (rn > 0.9) color.lerp(edgeEarth, 0.7);
      colors.push(color.r, color.g, color.b);
    }
  }

  for (let s = 0; s < segments; s += 1) {
    const current = 1 + s;
    const next = 1 + ((s + 1) % segments);
    indices.push(0, next, current);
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
  return mesh;
}

function createPath(points: [number, number][], width: number, color: string): THREE.Mesh {
  const curvePoints = points.map(([x, z]) => new THREE.Vector3(x, terrainHeight(x, z) + 0.014, z));
  const curve = new THREE.CatmullRomCurve3(curvePoints);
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
  return new THREE.Mesh(geometry, material);
}

function createHouse(options: {
  x: number;
  z: number;
  rotation: number;
  scale: number;
  wall: string;
  roof: string;
}): THREE.Group {
  const group = new THREE.Group();
  const width = 0.31 * options.scale;
  const depth = 0.35 * options.scale;
  const height = 0.24 * options.scale;
  const base = terrainHeight(options.x, options.z);

  const foundation = new THREE.Mesh(
    new THREE.BoxGeometry(width * 1.08, 0.04, depth * 1.08),
    new THREE.MeshStandardMaterial({ color: "#6f6252", roughness: 1 }),
  );
  foundation.position.y = base + 0.02;
  group.add(foundation);

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshStandardMaterial({ color: options.wall, roughness: 0.9 }),
  );
  body.position.y = base + 0.04 + height / 2;
  group.add(body);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(Math.max(width, depth) * 0.78, height * 0.62, 4),
    new THREE.MeshStandardMaterial({ color: options.roof, roughness: 0.85 }),
  );
  roof.rotation.y = Math.PI / 4;
  roof.position.y = base + 0.04 + height + height * 0.3;
  group.add(roof);

  const chimney = new THREE.Mesh(
    new THREE.BoxGeometry(0.045 * options.scale, 0.12 * options.scale, 0.045 * options.scale),
    new THREE.MeshStandardMaterial({ color: "#5a4638", roughness: 1 }),
  );
  chimney.position.set(width * 0.28, base + 0.04 + height + height * 0.38, -depth * 0.16);
  group.add(chimney);

  const windowMaterial = new THREE.MeshStandardMaterial({
    color: "#ffbd72",
    emissive: "#ff8f3f",
    emissiveIntensity: 2.8,
    roughness: 0.5,
  });
  const windowGeometry = new THREE.PlaneGeometry(0.035 * options.scale, 0.045 * options.scale);

  [-1, 1].forEach((side) => {
    const windowMesh = new THREE.Mesh(windowGeometry, windowMaterial);
    windowMesh.position.set(side * width * 0.22, base + 0.04 + height * 0.55, depth / 2 + 0.002);
    group.add(windowMesh);
  });

  const door = new THREE.Mesh(
    new THREE.PlaneGeometry(0.055 * options.scale, 0.09 * options.scale),
    new THREE.MeshStandardMaterial({ color: "#382b21", roughness: 0.8 }),
  );
  door.position.set(0, base + 0.04 + 0.045, depth / 2 + 0.003);
  group.add(door);

  group.position.set(options.x, 0, options.z);
  group.rotation.y = options.rotation;
  return group;
}

function createTree(x: number, z: number, scale: number, tone: number): THREE.Group {
  const group = new THREE.Group();
  const base = terrainHeight(x, z);
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026 * scale, 0.038 * scale, 0.22 * scale, 5),
    new THREE.MeshStandardMaterial({ color: "#4d3828", roughness: 1 }),
  );
  trunk.position.y = base + 0.11 * scale;
  group.add(trunk);

  const colors = ["#586044", "#646b49", "#767b51"];
  for (let i = 0; i < 3; i += 1) {
    const foliage = new THREE.Mesh(
      new THREE.IcosahedronGeometry((0.18 - i * 0.035) * scale, 1),
      new THREE.MeshStandardMaterial({
        color: colors[(i + tone) % colors.length],
        roughness: 1,
        flatShading: true,
      }),
    );
    foliage.position.set(
      (i === 1 ? 0.03 : -0.025) * scale,
      base + (0.27 + i * 0.13) * scale,
      (i === 2 ? -0.02 : 0.02) * scale,
    );
    foliage.scale.y = 0.92;
    group.add(foliage);
  }

  group.position.set(x, 0, z);
  return group;
}

function createLantern(x: number, z: number, scale = 1): THREE.Group {
  const group = new THREE.Group();
  const base = terrainHeight(x, z);
  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008 * scale, 0.012 * scale, 0.46 * scale, 5),
    new THREE.MeshStandardMaterial({ color: "#2f2821", roughness: 0.7, metalness: 0.2 }),
  );
  post.position.y = base + 0.23 * scale;
  group.add(post);

  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055 * scale, 0.035 * scale, 0.035 * scale, 4),
    new THREE.MeshStandardMaterial({ color: "#3d3329", roughness: 0.7 }),
  );
  cap.position.y = base + 0.47 * scale;
  group.add(cap);

  const light = new THREE.Mesh(
    new THREE.BoxGeometry(0.052 * scale, 0.07 * scale, 0.052 * scale),
    new THREE.MeshStandardMaterial({
      color: "#ffc27c",
      emissive: "#ff8c3e",
      emissiveIntensity: 3.4,
      roughness: 0.4,
    }),
  );
  light.position.y = base + 0.505 * scale;
  group.add(light);

  group.position.set(x, 0, z);
  return group;
}

function createBridge(): THREE.Group {
  const group = new THREE.Group();
  const centerX = 0.72;
  const centerZ = -0.42;
  const base = terrainHeight(centerX, centerZ);
  const stone = new THREE.MeshStandardMaterial({ color: "#9d9483", roughness: 0.95 });
  const darkStone = new THREE.MeshStandardMaterial({ color: "#776e5e", roughness: 1 });

  const deckSegments = 15;
  for (let i = 0; i < deckSegments; i += 1) {
    const t = i / (deckSegments - 1);
    const angle = Math.PI * t;
    const x = Math.cos(angle) * 0.48;
    const y = Math.sin(angle) * 0.23;
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(0.085, 0.035, 0.34),
      i % 2 ? stone : darkStone,
    );
    slab.position.set(x, y + 0.025, 0);
    slab.rotation.z = angle - Math.PI / 2;
    group.add(slab);
  }

  const railGeometry = new THREE.TorusGeometry(0.48, 0.018, 6, 32, Math.PI);
  [-0.16, 0.16].forEach((z) => {
    const rail = new THREE.Mesh(railGeometry, stone);
    rail.position.z = z;
    group.add(rail);
  });

  for (let i = 0; i <= 4; i += 1) {
    const t = i / 4;
    const angle = Math.PI * t;
    const x = Math.cos(angle) * 0.48;
    const y = Math.sin(angle) * 0.23;
    [-0.16, 0.16].forEach((z) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.09, 0.025), stone);
      post.position.set(x, y + 0.035, z);
      group.add(post);
    });
  }

  group.position.set(centerX, base, centerZ);
  group.rotation.y = 0.28;
  return group;
}

function makeShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(128, 128, 8, 128, 128, 120);
  gradient.addColorStop(0, "rgba(32, 24, 18, 0.42)");
  gradient.addColorStop(0.45, "rgba(32, 24, 18, 0.2)");
  gradient.addColorStop(1, "rgba(32, 24, 18, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createSurveyRings(): THREE.Group {
  const group = new THREE.Group();
  const material = new THREE.MeshBasicMaterial({
    color: "#c07a55",
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  [
    { radius: 2.65, y: -1.42, opacity: 0.34 },
    { radius: 2.92, y: -1.58, opacity: 0.2 },
  ].forEach((ring) => {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(ring.radius, ring.radius + 0.008, 180),
      material.clone(),
    );
    (mesh.material as THREE.MeshBasicMaterial).opacity = ring.opacity;
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = ring.y;
    group.add(mesh);
  });

  const tickPositions: number[] = [];
  for (let i = 0; i < 48; i += 1) {
    const angle = (i / 48) * TAU;
    const inner = i % 4 === 0 ? 2.58 : 2.62;
    const outer = 2.68;
    tickPositions.push(
      Math.cos(angle) * inner,
      -1.42,
      Math.sin(angle) * inner,
      Math.cos(angle) * outer,
      -1.42,
      Math.sin(angle) * outer,
    );
  }
  const tickGeometry = new THREE.BufferGeometry();
  tickGeometry.setAttribute("position", new THREE.Float32BufferAttribute(tickPositions, 3));
  const ticks = new THREE.LineSegments(
    tickGeometry,
    new THREE.LineBasicMaterial({ color: "#c07a55", transparent: true, opacity: 0.42 }),
  );
  group.add(ticks);
  return group;
}

function createDust(): THREE.Points {
  const count = 110;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * TAU;
    const radius = 0.8 + Math.random() * 2.6;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = -0.9 + Math.random() * 2.6;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: "#b68a5e",
    size: 0.014,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    sizeAttenuation: true,
  });
  return new THREE.Points(geometry, material);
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
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 80);
  const stage = new THREE.Group();
  stage.rotation.y = -0.5;
  scene.add(stage);

  const terrain = createTerrain();
  const cliff = createCliff();
  stage.add(cliff, terrain);

  const paths = new THREE.Group();
  paths.add(
    createPath(
      [
        [-1.9, 0.85],
        [-1.3, 0.55],
        [-0.7, 0.62],
        [-0.05, 0.83],
        [0.62, 0.92],
        [1.35, 0.68],
        [1.95, 0.3],
      ],
      0.13,
      "#c4b08d",
    ),
    createPath(
      [
        [-0.7, 0.62],
        [-0.62, 0.1],
        [-0.38, -0.58],
        [-0.1, -1.18],
        [-0.02, -1.75],
      ],
      0.1,
      "#bda987",
    ),
  );
  stage.add(paths);

  const pondCenter = { x: 0.72, z: -0.42 };
  const pondY = terrainHeight(pondCenter.x, pondCenter.z) - 0.008;
  const pond = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 48),
    new THREE.MeshStandardMaterial({
      color: "#4b4c40",
      roughness: 0.16,
      metalness: 0.5,
      transparent: true,
      opacity: 0.92,
    }),
  );
  pond.rotation.x = -Math.PI / 2;
  pond.position.set(pondCenter.x, pondY + 0.035, pondCenter.z);
  stage.add(pond);

  const pondRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.43, 0.024, 5, 40),
    new THREE.MeshStandardMaterial({ color: "#a99b83", roughness: 1, flatShading: true }),
  );
  pondRim.rotation.x = -Math.PI / 2;
  pondRim.position.set(pondCenter.x, pondY + 0.045, pondCenter.z);
  stage.add(pondRim);

  const bridge = createBridge();
  stage.add(bridge);

  const houses = [
    { x: -1.45, z: 0.45, rotation: 0.28, scale: 1.05, wall: "#d8c9b2", roof: "#a7482f" },
    { x: -1.0, z: 1.12, rotation: -0.35, scale: 0.92, wall: "#c8b79e", roof: "#7a3f2b" },
    { x: -0.22, z: 1.34, rotation: 0.12, scale: 1.12, wall: "#ddcfb9", roof: "#a54a31" },
    { x: 0.62, z: 1.16, rotation: -0.16, scale: 0.9, wall: "#cdbda5", roof: "#6b3928" },
    { x: 1.36, z: 0.63, rotation: 0.5, scale: 1.0, wall: "#d4c5ae", roof: "#a4462f" },
    { x: 1.55, z: -0.22, rotation: -0.4, scale: 0.87, wall: "#bfae95", roof: "#7a3b28" },
    { x: 1.12, z: -0.98, rotation: 0.18, scale: 1.0, wall: "#d9cab4", roof: "#9f432d" },
    { x: 0.15, z: -1.25, rotation: -0.1, scale: 0.95, wall: "#c5b49c", roof: "#6a3927" },
    { x: -0.78, z: -1.05, rotation: 0.42, scale: 0.9, wall: "#d2c2ab", roof: "#a94b33" },
    { x: -1.55, z: -0.38, rotation: -0.22, scale: 1.02, wall: "#cbbca5", roof: "#7c402c" },
  ];
  houses.forEach((house) => stage.add(createHouse(house)));

  const trees = [
    [-2.0, 0.12, 1.02],
    [-1.72, 1.4, 0.82],
    [-0.72, 1.68, 0.95],
    [0.48, 1.64, 0.8],
    [1.7, 1.25, 0.9],
    [2.02, 0.22, 1.05],
    [1.82, -1.0, 0.82],
    [1.0, -1.58, 0.92],
    [-0.18, -1.64, 0.86],
    [-1.35, -1.42, 1.0],
    [-1.98, -0.78, 0.88],
    [0.2, 1.76, 0.75],
    [1.45, 1.62, 0.78],
    [-0.95, 1.72, 0.72],
    [-2.05, 0.82, 0.72],
    [1.95, 0.88, 0.7],
  ] as const;
  trees.forEach(([x, z, scale], index) => stage.add(createTree(x, z, scale, index)));

  const lanterns = [
    [-1.1, 0.85],
    [-0.2, 1.0],
    [0.72, 1.02],
    [1.4, 0.38],
    [0.98, -0.58],
    [-0.05, -0.92],
    [-1.2, -0.18],
  ] as const;
  lanterns.forEach(([x, z], index) => stage.add(createLantern(x, z, index % 3 === 0 ? 1.15 : 0.9)));

  const floaters = new THREE.Group();
  const floaterData: { mesh: THREE.Mesh; baseY: number; phase: number; speed: number }[] = [];
  const rockMaterial = new THREE.MeshStandardMaterial({
    color: "#756450",
    roughness: 1,
    flatShading: true,
  });
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * TAU + 0.3;
    const radius = 2.35 + (i % 3) * 0.24;
    const geometry = new THREE.IcosahedronGeometry(0.045 + (i % 4) * 0.018, 0);
    const mesh = new THREE.Mesh(geometry, rockMaterial);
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

  const rings = createSurveyRings();
  stage.add(rings);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(5.4, 5.4),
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

  const dust = createDust();
  scene.add(dust);

  const hemisphere = new THREE.HemisphereLight(0xfff1e0, 0x1e1712, 1.0);
  scene.add(hemisphere);
  const key = new THREE.DirectionalLight(0xffe2c6, 2.35);
  key.position.set(4.5, 7, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd9c3a6, 0.46);
  fill.position.set(-4, 2.4, -3.5);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xff6a36, 1.1);
  rim.position.set(-5, 3.2, -4.5);
  scene.add(rim);
  const lanternLight = new THREE.PointLight(0xff984c, 7, 4.5, 2);
  lanternLight.position.set(0.7, 1.15, 0.35);
  scene.add(lanternLight);

  const target = new THREE.Vector3(0, -0.08, 0);
  const defaults = { theta: 0.66, phi: 1.02, radius: 9.1 };
  let theta = options.reducedMotion ? defaults.theta : 0.36;
  let phi = options.reducedMotion ? defaults.phi : 0.94;
  let radius = options.reducedMotion ? defaults.radius : 11.8;
  let targetTheta = defaults.theta;
  let targetPhi = defaults.phi;
  let targetRadius = defaults.radius;

  function setCamera() {
    camera.position.set(
      target.x + radius * Math.sin(phi) * Math.sin(theta),
      target.y + radius * Math.cos(phi),
      target.z + radius * Math.sin(phi) * Math.cos(theta),
    );
    camera.lookAt(target);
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
    targetPhi = THREE.MathUtils.clamp(targetPhi - dy * 0.004, 0.72, 1.28);
  }

  function onPointerUp(event: PointerEvent) {
    pointerDown = false;
    canvas.classList.remove("is-dragging");
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  }

  function onWheel(event: WheelEvent) {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    targetRadius = THREE.MathUtils.clamp(targetRadius + event.deltaY * 0.0035, 6.4, 11.5);
  }

  function onDoubleClick() {
    targetTheta = defaults.theta;
    targetPhi = defaults.phi;
    targetRadius = defaults.radius;
  }

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("dblclick", onDoubleClick);

  let raf = 0;
  let disposed = false;
  let lastTime = performance.now();

  function animate(now: number) {
    if (disposed) return;
    raf = requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!visible || document.hidden) return;

    if (!options.reducedMotion) {
      if (!pointerDown) targetTheta += dt * 0.028;
      const intro = Math.min(1, (now - introStart) / 1800);
      const eased = 1 - (1 - intro) ** 3;
      theta += (targetTheta - theta) * Math.min(1, dt * (pointerDown ? 9 : 3.2));
      phi += (targetPhi - phi) * Math.min(1, dt * 4.5);
      radius += (targetRadius - radius) * Math.min(1, dt * 2.4);
      stage.rotation.y = -0.5 + (1 - eased) * -0.28;
      stage.scale.setScalar(0.92 + eased * 0.08);
      floaters.children.forEach((child, index) => {
        const data = floaterData[index];
        child.position.y = data.baseY + Math.sin(now * 0.001 * data.speed + data.phase) * 0.035;
        child.rotation.y += dt * 0.16;
      });
      lanternLight.intensity = 6.5 + Math.sin(now * 0.0016) * 0.5;
      dust.rotation.y += dt * 0.012;
    } else {
      theta += (targetTheta - theta) * Math.min(1, dt * 9);
      phi += (targetPhi - phi) * Math.min(1, dt * 9);
      radius += (targetRadius - radius) * Math.min(1, dt * 9);
      stage.rotation.y = -0.5;
      stage.scale.setScalar(1);
    }

    setCamera();
    renderer.render(scene, camera);
  }

  setCamera();
  raf = requestAnimationFrame(animate);

  function reset() {
    introStart = performance.now();
    targetTheta = defaults.theta;
    targetPhi = defaults.phi;
    targetRadius = defaults.radius;
    if (options.reducedMotion) {
      theta = defaults.theta;
      phi = defaults.phi;
      radius = defaults.radius;
      setCamera();
      renderer.render(scene, camera);
    }
  }

  function dispose() {
    disposed = true;
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerup", onPointerUp);
    canvas.removeEventListener("pointercancel", onPointerUp);
    canvas.removeEventListener("wheel", onWheel);
    canvas.removeEventListener("dblclick", onDoubleClick);
    scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const material = mesh.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else if (material) material.dispose();
    });
    const shadowMaterial = shadow.material as THREE.MeshBasicMaterial;
    shadowMaterial.map?.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }

  return { reset, dispose };
}
