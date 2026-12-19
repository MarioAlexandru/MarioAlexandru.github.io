import * as THREE from "three";
import { addLights, buildObject, KINDS } from "./objects";

type Phase = "waiting" | "dropping" | "idle" | "falling";
interface Thing {
  mesh: THREE.Mesh; home: THREE.Vector2; pos: THREE.Vector2; vel: THREE.Vector2;
  y: number; vy: number; yaw: number; size: number; phase: Phase; wait: number; spin: THREE.Vector3; squash: number;
}
export interface HoleScene {
  resize(): void; setRunning(on: boolean): void; setHeld(on: boolean): void;
  pointTo(x: number, y: number): void; hole(): { x: number; y: number }; dispose(): void;
}

const BASE_RADIUS = 1.2;
const MAX_RADIUS = 2.1;
const DEPTH = 8;

/** A hole in the ground that follows the pointer and swallows objects. `avoid` elements stay legible. */
export function createHoleScene(canvas: HTMLCanvasElement, avoid: HTMLElement[]): HoleScene {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 1, 90);
  const sun = addLights(scene);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.normalBias = 0.03;

  const uniforms = { uHole: { value: new THREE.Vector3(4, 0, BASE_RADIUS) }, uTime: { value: 0 } };

  /* Invisible ground: writes depth everywhere except inside the hole, so things disappear under the page. */
  const plane = new THREE.PlaneGeometry(80, 80).rotateX(-Math.PI / 2);
  const depthOnly = new THREE.ShaderMaterial({
    uniforms, colorWrite: false,
    vertexShader: "varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",
    fragmentShader: "uniform vec3 uHole; varying vec3 w; void main(){ if(distance(w.xz,uHole.xy)<uHole.z) discard; gl_FragColor=vec4(0.); }",
  });
  const ground = new THREE.Mesh(plane, depthOnly);
  ground.renderOrder = -2;
  const shade = new THREE.ShadowMaterial({ color: "#123a73", opacity: 0.3 });
  shade.onBeforeCompile = (s) => {
    s.uniforms.uHole = uniforms.uHole;
    s.vertexShader = s.vertexShader.replace("void main() {", "varying vec3 vW;\nvoid main() {\n vW=(modelMatrix*vec4(position,1.)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("void main() {", "uniform vec3 uHole; varying vec3 vW;\nvoid main() {\n if(distance(vW.xz,uHole.xy)<uHole.z) discard;");
  };
  const shadow = new THREE.Mesh(plane, shade);
  shadow.receiveShadow = true;
  shadow.position.y = 0.002;
  scene.add(ground, shadow);

  /* The well: matter spiralling down a wall that fades to black. */
  const well = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 0.72, DEPTH, 72, 1, true).translate(0, -DEPTH / 2, 0),
    new THREE.ShaderMaterial({
      uniforms, side: THREE.BackSide,
      vertexShader: "varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: `uniform float uTime; varying vec3 p;
        void main(){
          float d=-p.y; float a=atan(p.z,p.x);
          float turn=a+log(d+.35)*2.4-uTime*.9;
          float s=pow(sin(turn*2.)*.5+.5,3.)*(.55+.45*sin(turn*5.+d*1.3));
          vec3 c=mix(vec3(.010,.020,.052),vec3(.085,.21,.52),s);
          gl_FragColor=vec4(mix(vec3(.004,.0052,.0086),c,exp(-d*1.25)),1.);
          #include <colorspace_fragment>
        }`,
    }),
  );
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.1, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#0d1017" }));
  scene.add(well, floor);

  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0 });
  const geometries = KINDS.map(buildObject);
  const things: Thing[] = [];

  const hole = new THREE.Vector2(4, 0);
  const holeVel = new THREE.Vector2();
  const target = new THREE.Vector2(4, 0);
  let radius = BASE_RADIUS, radiusGoal = BASE_RADIUS;
  let width = 1, height = 1, running = false, held = false, frame = 0, last = 0, lastPointer = -1e9, clock = 0;
  let keepOut: { l: number; t: number; r: number; b: number }[] = [];

  const ray = new THREE.Raycaster();
  const flat = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hit = new THREE.Vector3();
  const ndc = new THREE.Vector2();
  const toGround = (x: number, y: number) => {
    ray.setFromCamera(ndc.set((x / width) * 2 - 1, 1 - (y / height) * 2), camera);
    ray.ray.intersectPlane(flat, hit);
    return new THREE.Vector2(hit.x, hit.z);
  };
  const toScreen = (v: THREE.Vector2) => {
    hit.set(v.x, 0, v.y).project(camera);
    return { x: ((hit.x + 1) / 2) * width, y: ((1 - hit.y) / 2) * height };
  };
  const unit = () => Math.abs(toScreen(new THREE.Vector2(1, 0)).x - toScreen(new THREE.Vector2(0, 0)).x);

  /* Moves a screen point to the closest edge of any protected area, so the hole never passes under text. */
  const clear = (x: number, y: number, pad: number) => {
    for (const k of keepOut) {
      const l = k.l - pad, r = k.r + pad, t = k.t - pad, b = k.b + pad;
      if (x <= l || x >= r || y <= t || y >= b) continue;
      const exits = [[r - x, r, y, r < width], [b - y, x, b, b < height], [x - l, l, y, l > 0], [y - t, x, t, t > 0]] as const;
      const best = exits.filter((e) => e[3]).sort((m, n) => m[0] - n[0])[0];
      if (best) { x = best[1]; y = best[2]; }
    }
    return { x: Math.min(Math.max(x, pad * 0.5), width - pad * 0.5), y: Math.min(Math.max(y, pad * 0.5), height - pad * 0.5) };
  };

  function layout() {
    const homes: THREE.Vector2[] = [];
    const px = unit();
    const gap = px * 1.75;
    const count = width < 720 ? 11 : 22;
    let seed = 11;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const spots: { x: number; y: number }[] = [];
    for (let i = 0; i < 1600 && spots.length < count; i++) {
      const x = rnd() * width, y = rnd() * height;
      const blocked = keepOut.some((k) => x > k.l - px * 0.95 && x < k.r + px * 0.95 && y > k.t - px * 0.9 && y < k.b + px * 1.15);
      if (blocked || spots.some((s) => Math.hypot(s.x - x, (s.y - y) * 1.2) < gap)) continue;
      spots.push({ x, y });
      homes.push(toGround(x, y));
    }
    while (things.length > homes.length) scene.remove(things.pop()!.mesh);
    homes.forEach((home, i) => {
      if (things[i]) { things[i].home.copy(home); if (things[i].phase === "idle") things[i].pos.copy(home); return; }
      const mesh = new THREE.Mesh(geometries[i % geometries.length], material);
      mesh.castShadow = true; mesh.receiveShadow = true;
      scene.add(mesh);
      things.push({
        mesh, home, pos: home.clone(), vel: new THREE.Vector2(), y: 9, vy: 0, yaw: rnd() * 1.6 - 0.8, size: 0.92 + rnd() * 0.22,
        phase: "waiting", wait: 0.1 + 0.9 * Math.sqrt(i / homes.length), spin: new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5), squash: 0,
      });
    });
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    width = canvas.clientWidth; height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, width < 720 ? 2 : 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    /* Keeps objects at a steady on-screen size from phone to wide desktop. */
    const px = Math.min(Math.max(width / 15, 46), 104);
    const dist = height / px / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    camera.position.set(0, dist * 0.82, dist * 0.572);
    camera.far = dist * 3;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const reach = Math.max(width, height) / px;
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 50 });
    sun.shadow.camera.updateProjectionMatrix();
    keepOut = avoid.map((el) => {
      const r = el.getBoundingClientRect();
      /* Nothing sits between the copy and the left edge, where shadows would fall across the headline. */
      return { l: Math.min(0, r.left - box.left) - 400, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top };
    });
    layout();
    const start = clear(width * 0.74, height * (width < 720 ? 0.8 : 0.5), unit() * BASE_RADIUS);
    hole.copy(toGround(start.x, start.y)); target.copy(hole);
    if (!running) draw();
  }

  function steer(now: number) {
    if (held) { target.copy(hole); return; }
    if (now - lastPointer < 2200) return;
    /* Left alone, the hole hunts the nearest object by itself. */
    let best: Thing | undefined, score = Infinity;
    for (const t of things) {
      if (t.phase !== "idle") continue;
      const d = t.home.distanceTo(hole);
      if (d < score) { score = d; best = t; }
    }
    if (best) { const s = toScreen(best.home); const c = clear(s.x, s.y, unit() * radius * 1.2); target.copy(toGround(c.x, c.y)); }
  }

  const away = new THREE.Vector2();
  function step(dt: number, now: number) {
    clock += dt;
    steer(now);
    const auto = now - lastPointer >= 2200;
    const stiff = auto ? 5 : 60, damp = auto ? 4.6 : 13;
    holeVel.x += ((target.x - hole.x) * stiff - holeVel.x * damp) * dt;
    holeVel.y += ((target.y - hole.y) * stiff - holeVel.y * damp) * dt;
    if (auto) holeVel.clampLength(0, 2.6);
    hole.addScaledVector(holeVel, dt);
    radiusGoal = Math.max(BASE_RADIUS, radiusGoal - dt * 0.035);
    radius += (radiusGoal - radius) * Math.min(1, dt * 6);

    for (const t of things) {
      if (t.phase === "waiting") {
        t.wait -= dt;
        if (t.wait <= 0 && t.home.distanceTo(hole) > radius + 0.9) { t.phase = "dropping"; t.pos.copy(t.home); t.vel.set(0, 0); t.y = 10; t.vy = -4; }
      } else if (t.phase === "dropping") {
        t.vy -= 34 * dt; t.y += t.vy * dt;
        if (t.y <= 0) { t.y = 0; if (Math.abs(t.vy) > 5) { t.squash = 1; t.vy *= -0.2; } else { t.vy = 0; t.phase = "idle"; } }
      } else if (t.phase === "idle") {
        away.copy(hole).sub(t.pos);
        const d = away.length();
        const pull = Math.max(0, 1 - (d - radius) / 1.5);
        if (pull > 0 && d > 0.001) {
          away.divideScalar(d);
          t.vel.addScaledVector(away, pull * pull * 20 * dt);
          t.vel.x += -away.y * pull * 5 * dt; t.vel.y += away.x * pull * 5 * dt;
        } else t.vel.addScaledVector(away.copy(t.home).sub(t.pos), 9 * dt);
        t.vel.multiplyScalar(Math.exp(-3.4 * dt));
        t.pos.addScaledVector(t.vel, dt);
        if (d < radius * 0.8) { t.phase = "falling"; t.vy = 0; }
      } else {
        t.vy -= 20 * dt; t.y += t.vy * dt;
        t.pos.lerp(hole, Math.min(1, dt * 5));
        if (t.y < -DEPTH + 1) { t.phase = "waiting"; t.wait = 2 + (t.size % 0.1) * 24; t.y = 10; radiusGoal = Math.min(MAX_RADIUS, radiusGoal + 0.13); }
      }
      t.squash *= Math.exp(-9 * dt);
    }
    uniforms.uTime.value = clock;
  }

  function draw() {
    uniforms.uHole.value.set(hole.x, hole.y, radius);
    well.position.set(hole.x, 0, hole.y); well.scale.set(radius, 1, radius);
    floor.position.set(hole.x, -DEPTH + 0.05, hole.y); floor.scale.setScalar(radius);
    for (const t of things) {
      t.mesh.visible = t.phase !== "waiting";
      if (!t.mesh.visible) continue;
      t.mesh.position.set(t.pos.x, t.y, t.pos.y);
      const fall = t.phase === "falling" ? Math.min(1.6, -t.y * 0.5) : 0;
      const d = t.pos.distanceTo(hole);
      const lean = t.phase === "idle" ? Math.max(0, 1 - (d - radius * 0.8) / 0.8) * 0.45 : 0;
      const nx = d > 0.01 ? (hole.x - t.pos.x) / d : 0, nz = d > 0.01 ? (hole.y - t.pos.y) / d : 0;
      t.mesh.rotation.set(nz * lean + t.spin.x * fall * 5, t.yaw + t.spin.y * fall * 3, -nx * lean + t.spin.z * fall * 5);
      const q = t.squash * 0.2;
      t.mesh.scale.set(t.size * (1 + q), t.size * (1 - q), t.size * (1 + q));
    }
    renderer.render(scene, camera);
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.033, (now - last) / 1000); last = now;
    step(dt, now); draw();
  }

  const still = () => things.forEach((t) => { if (t.phase === "waiting" || t.phase === "dropping") { t.phase = "idle"; t.y = 0; t.squash = 0; } });

  resize();
  return {
    resize,
    setRunning(on) {
      if (on === running) return;
      running = on;
      cancelAnimationFrame(frame);
      if (on) { last = performance.now(); frame = requestAnimationFrame(tick); } else { still(); draw(); }
    },
    setHeld(on) { held = on; },
    pointTo(x, y) { if (held) return; lastPointer = performance.now(); const c = clear(x, y, unit() * radius * 1.2); target.copy(toGround(c.x, c.y)); },
    hole: () => toScreen(hole),
    dispose() {
      cancelAnimationFrame(frame);
      geometries.forEach((g) => g.dispose());
      [plane, well.geometry, floor.geometry, material, depthOnly, shade, well.material, floor.material].forEach((r) => (r as THREE.Material).dispose());
      renderer.dispose();
    },
  };
}
