import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/* Every object is one merged, vertex-coloured geometry, so it costs one draw call. */

const C = {
  white: "#ffffff", paper: "#e9eff6", ink: "#1b2130", steel: "#9aa9bd", tomato: "#ff5738", brick: "#d93c20",
  sun: "#ffc933", leaf: "#2fa36b", pine: "#1f7d51", wood: "#c98a4b", bark: "#8d5a2d", coffee: "#5b3420",
  glass: "#2c4568", blue: "#2c6bed", pink: "#ff9fb2",
};

type Vec = [number, number, number];

function paint(g: THREE.BufferGeometry, color: string, pos: Vec = [0, 0, 0], rot: Vec = [0, 0, 0]) {
  const out = g.index ? g.toNonIndexed() : g;
  out.rotateX(rot[0]); out.rotateY(rot[1]); out.rotateZ(rot[2]);
  out.translate(...pos);
  const c = new THREE.Color(color);
  const n = out.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) colors.set([c.r, c.g, c.b], i * 3);
  out.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  for (const key of Object.keys(out.attributes)) if (!["position", "normal", "color"].includes(key)) out.deleteAttribute(key);
  return out;
}

const box = (w: number, h: number, d: number, c: string, p?: Vec, r = 0.05, rot?: Vec) =>
  paint(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), c, p, rot);
const cyl = (a: number, b: number, h: number, c: string, p?: Vec, rot?: Vec, seg = 72) =>
  paint(new THREE.CylinderGeometry(a, b, h, seg), c, p, rot);
const ball = (r: number, c: string, p?: Vec) => paint(new THREE.SphereGeometry(r, 28, 20), c, p);
const ring = (r: number, t: number, c: string, p?: Vec, rot?: Vec, arc = Math.PI * 2) =>
  paint(new THREE.TorusGeometry(r, t, 14, 40, arc), c, p, rot);

const HALF = Math.PI / 2;

const parts = {
  masina: () => [
    box(1.7, 0.42, 0.86, C.tomato, [0, 0.42, 0], 0.16),
    box(0.96, 0.42, 0.74, C.tomato, [-0.08, 0.78, 0], 0.16),
    box(0.8, 0.27, 0.77, C.glass, [-0.08, 0.79, 0], 0.07),
    box(0.99, 0.26, 0.6, C.glass, [-0.08, 0.79, 0], 0.07),
    ...[-0.52, 0.52].flatMap((x) => [-0.4, 0.4].flatMap((z) => [
      cyl(0.21, 0.21, 0.16, C.ink, [x, 0.21, z], [HALF, 0, 0]),
      cyl(0.1, 0.1, 0.18, C.paper, [x, 0.21, z], [HALF, 0, 0]),
    ])),
    ...[-0.26, 0.26].map((z) => box(0.06, 0.12, 0.18, C.sun, [0.84, 0.48, z], 0.03)),
    ...[-0.26, 0.26].map((z) => box(0.06, 0.1, 0.18, C.brick, [-0.84, 0.48, z], 0.03)),
  ],
  cafea: () => [
    cyl(0.62, 0.5, 0.08, C.paper, [0, 0.05, 0]),
    cyl(0.4, 0.27, 0.56, C.white, [0, 0.38, 0]),
    cyl(0.35, 0.35, 0.02, C.coffee, [0, 0.662, 0]),
    ring(0.17, 0.05, C.white, [0.42, 0.42, 0]),
  ],
  foarfeca: () => [
    ...[-1, 1].flatMap((s) => [
      box(0.95, 0.07, 0.15, C.steel, [0.42, 0.12 + s * 0.035, s * 0.12], 0.03, [0, s * -0.26, 0]),
      box(0.44, 0.1, 0.12, C.blue, [-0.2, 0.12, s * -0.09], 0.05, [0, s * -0.4, 0]),
      ring(0.24, 0.068, C.blue, [-0.56, 0.12, s * -0.27], [HALF, 0, 0]),
    ]),
    cyl(0.065, 0.065, 0.22, C.ink, [0.02, 0.13, 0]),
  ],
  laptop: () => [
    box(1.3, 0.09, 0.88, C.steel, [0, 0.06, 0], 0.045),
    box(1.12, 0.02, 0.42, C.ink, [0, 0.108, -0.14], 0.01),
    box(0.34, 0.02, 0.2, C.paper, [0, 0.106, 0.25], 0.01),
    box(1.3, 0.86, 0.07, C.steel, [0, 0.5, -0.55], 0.035, [-0.28, 0, 0]),
    box(1.18, 0.73, 0.02, C.blue, [0, 0.505, -0.512], 0.01, [-0.28, 0, 0]),
    box(0.62, 0.09, 0.02, C.white, [-0.2, 0.62, -0.53], 0.01, [-0.28, 0, 0]),
    box(0.4, 0.06, 0.02, C.white, [-0.31, 0.49, -0.495], 0.01, [-0.28, 0, 0]),
    box(0.3, 0.11, 0.02, C.sun, [-0.36, 0.35, -0.455], 0.01, [-0.28, 0, 0]),
  ],
  jalon: () => [
    box(0.86, 0.09, 0.86, C.tomato, [0, 0.05, 0], 0.04),
    cyl(0.06, 0.32, 0.96, C.tomato, [0, 0.56, 0]),
    cyl(0.157, 0.213, 0.2, C.white, [0, 0.58, 0]),
  ],
  copac: () => [
    cyl(0.11, 0.15, 0.6, C.bark, [0, 0.3, 0]),
    ball(0.52, C.leaf, [0, 0.98, 0]), ball(0.36, C.pine, [0.3, 0.8, 0.16]), ball(0.34, C.leaf, [-0.3, 0.86, 0.12]),
  ],
  magazin: () => [
    box(1.36, 1.1, 0.96, C.white, [0, 0.55, 0], 0.05),
    box(1.44, 0.12, 1.04, C.steel, [0, 1.13, 0], 0.04),
    box(0.62, 0.48, 0.04, C.glass, [-0.26, 0.46, 0.48], 0.02),
    box(0.32, 0.7, 0.05, C.blue, [0.4, 0.36, 0.48], 0.02),
    ...Array.from({ length: 6 }, (_, i) =>
      box(0.23, 0.06, 0.42, i % 2 ? C.white : C.tomato, [-0.575 + i * 0.23, 0.82, 0.64], 0.02, [0.42, 0, 0])),
  ],
  pizza: () => [
    cyl(0.74, 0.6, 0.07, C.white, [0, 0.045, 0]),
    cyl(0.58, 0.58, 0.08, C.wood, [0, 0.12, 0]),
    cyl(0.5, 0.5, 0.03, C.sun, [0, 0.165, 0]),
    ...[[0.2, 0.16], [-0.24, 0.1], [0.04, -0.28], [0.3, -0.14], [-0.14, -0.1], [-0.06, 0.34]].map(([x, z]) =>
      cyl(0.095, 0.095, 0.03, C.brick, [x, 0.185, z])),
    ...[[0.08, 0.02], [-0.32, -0.16], [0.34, 0.08]].map(([x, z], i) => box(0.12, 0.03, 0.06, C.leaf, [x, 0.195, z], 0.015, [0, i, 0])),
  ],
  trusa: () => [
    box(1.06, 0.72, 0.5, C.white, [0, 0.38, 0], 0.11),
    ring(0.19, 0.05, C.steel, [0, 0.73, 0], [0, 0, 0], Math.PI),
    box(0.36, 0.12, 0.04, C.leaf, [0, 0.38, 0.25], 0.02), box(0.12, 0.36, 0.04, C.leaf, [0, 0.38, 0.25], 0.02),
  ],
  lada: () => [
    box(0.8, 0.8, 0.8, C.wood, [0, 0.41, 0], 0.03),
    ...[-0.35, 0.35].flatMap((a) => [
      box(0.86, 0.12, 0.86, C.bark, [0, 0.41 + a, 0], 0.03),
      ...[-0.37, 0.37].map((b) => box(0.12, 0.8, 0.12, C.bark, [a * 1.06, 0.41, b], 0.03)),
    ]),
  ],
  banca: () => [
    ...[-0.17, 0, 0.17].map((z) => box(1.4, 0.07, 0.14, C.wood, [0, 0.42, z], 0.03)),
    ...[0.62, 0.8].map((y, i) => box(1.4, 0.13, 0.06, C.wood, [0, y, -0.27 - i * 0.04], 0.03, [-0.2, 0, 0])),
    ...[-0.5, 0.5].flatMap((x) => [box(0.08, 0.42, 0.42, C.ink, [x, 0.21, 0], 0.03), box(0.08, 0.5, 0.06, C.ink, [x, 0.65, -0.33], 0.03, [-0.2, 0, 0])]),
  ],
  calculator: () => [
    box(0.74, 0.14, 1.06, C.ink, [0, 0.08, 0], 0.06),
    box(0.58, 0.03, 0.22, "#bfe6cf", [0, 0.16, -0.34], 0.015),
    ...[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) =>
      box(0.14, 0.06, 0.12, r === 3 && c === 2 ? C.tomato : C.paper, [-0.2 + c * 0.2, 0.165, -0.1 + r * 0.17], 0.025))),
  ],
};

export type ObjectKind = keyof typeof parts;
export const KINDS = Object.keys(parts) as ObjectKind[];

export function buildObject(kind: ObjectKind): THREE.BufferGeometry {
  const pieces = parts[kind]();
  const merged = mergeGeometries(pieces);
  pieces.forEach((p) => p.dispose());
  merged.computeBoundingSphere();
  return merged;
}

export function addLights(scene: THREE.Scene) {
  scene.add(new THREE.HemisphereLight("#ffffff", "#8db4e6", 1.85));
  const sun = new THREE.DirectionalLight("#fff6e6", 2.2);
  sun.position.set(-6, 13, 6);
  scene.add(sun, sun.target);
  return sun;
}
