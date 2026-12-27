import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export function mount(stage, sequence, product = null) {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true });
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 0.67;
  const c = r.domElement;
  stage.replaceChildren(c);
  r.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.set(0, 0.34, 6.5);
  camera.lookAt(0, 0, 0);
  const pm = new T.PMREMGenerator(r),
    room = new RoomEnvironment(),
    env = pm.fromScene(room, 0.03);
  scene.environment = env.texture;
  room.dispose();
  pm.dispose();
  const group = new T.Group();
  scene.add(group);
  const light = new T.DirectionalLight(0xffe7ba, 1.4);
  light.position.set(-3, 5, 4);
  scene.add(light);
  const add = (geo, mat, y = 0) => {
    let mesh = new T.Mesh(geo, mat);
    mesh.position.y = y;
    group.add(mesh);
    return mesh;
  };
  const lathe = (points, params) =>
    add(
      new T.LatheGeometry(
        points.map((p) => new T.Vector2(...p)),
        96,
      ),
      new T.MeshPhysicalMaterial(params),
    );
  const glass = lathe(
    [
      [0, -1.53],
      [0.95, -1.53],
      [1.04, -1.51],
      [1.08, -1.46],
      [1.09, -1.39],
      [1.09, 0.31],
      [1.08, 0.39],
      [1.04, 0.44],
      [0.94, 0.48],
      [0.4, 0.53],
      [0.38, 0.6],
      [0, 0.6],
    ],
    {
      color: 0xf4cf97,
      roughness: 0.065,
      metalness: 0.08,
      transmission: 0.89,
      thickness: 0.25,
      ior: 1.49,
      clearcoat: 1,
      envMapIntensity: 0.62,
    },
  );
  // A single analytic glass surface avoids a full-screen transmission pass.
  glass.material.dispose();
  const sun = { value: 0 };
  const pigment = (hex) => new T.Color(hex).convertLinearToSRGB();
  glass.material = new T.ShaderMaterial({
    transparent: true,
    defines: product ? { STUDIO: 1 } : {},
    depthWrite: false,
    uniforms: {
      sun,
      shade: {value: pigment(product?.shade ?? 0x6b2904)},
      glow: {value: pigment(product?.glow ?? 0xffad17)}
    },
    vertexShader: `
      varying vec3 n, eye;
      varying float y;
      void main(){
        vec4 pos = modelViewMatrix * vec4(position,1.);
        n = normalMatrix * normal; eye = -pos.xyz; y = position.y;
        gl_Position = projectionMatrix * pos;
      }`,
    fragmentShader: `
      varying vec3 n,eye;
      varying float y;
      uniform float sun; uniform vec3 shade, glow;
      float sheen(float x, float center, float w){
        float t=(x-center)/w;
        return exp(-t*t);
      }
      void main(){
        vec3 N=normalize(n);
        float x=N.x;
        float angle=max(0.,dot(N,normalize(eye)));
        float rim=pow(1.-angle,2.);
        float wall=1.-smoothstep(.80,.88,abs(x));
        float liquid=smoothstep(-1.26,-1.21,y-.09*x*x)*(1.-smoothstep(.27,.30,y));
        float warmth=.4+.42*cos(4.*x-1.2+sun)+.15*cos(9.*x+sun);
        #ifdef STUDIO
          vec3 gold=mix(shade,glow,clamp(warmth,0.,1.));
        #else
          vec3 gold=mix(vec3(.42,.16,.015),vec3(1.,.68,.09),warmth);
        #endif
        gold+=vec3(.16,.18,.035)*sheen(y,-1.14,.09);
        gold*=1.-.5*sheen(abs(x),.77,.06);
        float band=mix(.52+.35*cos(28.*x+sun),.5+.5*cos(45.*y+3.*x*x),smoothstep(1.15,1.26,-y)+smoothstep(.30,.38,y));
        #ifdef STUDIO
          vec3 tint=mix(mix(shade,vec3(.37),.48),mix(glow,vec3(1.),.72),band);
        #else
          vec3 tint=mix(vec3(.42,.235,.09),vec3(.99,.875,.64),band);
        #endif
        float filled=liquid*wall;
        vec3 col=mix(tint,gold,filled);
        float strip=.58*sheen(x,-.66+.11*sun,.041)+.45*sheen(x,.72+.06*sun,.022)+.22*sheen(x,-.43,.17);
        strip+=.7*sheen(y,.305,.012)+.64*sheen(y,-1.23+.08*x*x,.021);
        strip+=.82*sheen(y,-1.465,.015)+.56*sheen(y,.405,.025);
        strip+=.65*sheen(abs(x),.892,.016)+.25*rim;
        col=mix(col,vec3(1.,.968,.86),clamp(strip,0.,1.));
        gl_FragColor=vec4(col,clamp(.52+.44*filled+.32*rim+.45*strip,0.,1.));
      }`,
  });
  lathe(
    [
      [0, 0.51],
      [0.41, 0.51],
      [0.41, 0.76],
      [0, 0.76],
    ],
    { color: 0xe9af54, roughness: 0.17, metalness: 1 },
  );
  const nozzle = lathe(
    [
      [0, 0.73],
      [0.22, 0.73],
      [0.22, 1.06],
      [0.2, 1.09],
      [0, 1.09],
    ],
    { color: 0xe4b568, metalness: 1, roughness: 0.22 },
  );
  add(
    new T.CylinderGeometry(0.052, 0.052, 0.03, 24),
    new T.MeshStandardMaterial({ color: 0x21150c }),
    0.96,
  ).rotation.x = Math.PI / 2;
  group.children.at(-1).position.z = 0.22;
  const cap = lathe(
    [
      [0, 0.69],
      [0.6, 0.69],
      [0.64, 0.71],
      [0.64, 1.47],
      [0.62, 1.5],
      [0, 1.5],
    ],
    { color: 0x181514, roughness: 0.43, metalness: 0.28 },
  );
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 660;
  const g = canvas.getContext("2d");
  const paper = g.createLinearGradient(0, 0, 1200, 0);
  for (const [at, color] of [
    [0, "#c5a77d"],
    [0.18, "#ebd6b8"],
    [0.5, "#fff4df"],
    [0.82, "#f9eace"],
    [1, "#e4c9a1"],
  ])
    paper.addColorStop(at, color);
  g.fillStyle = paper;
  g.fillRect(0, 0, 1200, 660);
  g.textAlign = "center";
  g.fillStyle = "#231a10";
  g.font = "145px Georgia";
  g.fillText("S É L A R", 600, 235);
  g.font = "italic 127px Georgia";
  g.fillText(product?.name ?? "Senja", 600, 407);
  g.font = "38px serif";
  g.fillText("E A U   D E   P A R F U M     5 0   M L", 600, 577);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  add(
    new T.CylinderGeometry(1.095, 1.095, 1.1, 96, 1, true, -0.93, 1.86),
    new T.MeshBasicMaterial({ map, toneMapped: false }),
    -0.42,
  );
  // Rear engraving keeps the middle of the turn legible.
  const back = document.createElement("canvas");
  back.width = 768;
  back.height = 512;
  const ink = back.getContext("2d");
  ink.textAlign = "center";
  const bright = product && new T.Color(product.glow).g > .4;
  ink.fillStyle = bright ? "#342416" : "#fff1cf";
  ink.font = "72px Georgia";
  ink.fillText("S É L A R", 384, 190);
  ink.font = "italic 54px Georgia";
  ink.fillText(product?.name ?? "Senja", 384, 280);
  ink.font = "26px serif";
  ink.fillText("E A U   D E   P A R F U M", 384, 362);
  const mark = new T.CanvasTexture(back);
  mark.colorSpace = T.SRGBColorSpace;
  add(
    new T.CylinderGeometry(1.094, 1.094, 1, 80, 1, true, Math.PI - 0.68, 1.36),
    new T.MeshBasicMaterial({
      map: mark,
      transparent: true,
      toneMapped: false,
    }),
    -0.42,
  ).renderOrder = 2;

  let frame = 0,
    last = 0,
    current = 0,
    target = 0,
    visible = true,
    dead = false,
    base = 8;
  const hero = stage.closest(".hero");
  let manual = 0, desired = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const controls = new AbortController();
  if (product) {
    const listen = (element, type, handler) =>
      element.addEventListener(type, handler, {signal: controls.signal});
    let drag = null;
    listen(stage, "pointerdown", e => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = {id: e.pointerId, x: e.clientX, angle: desired};
      stage.classList.add("dragging");
    });
    listen(window, "pointermove", e => {
      if (drag?.id !== e.pointerId) return;
      desired = drag.angle + (e.clientX - drag.x) * 2 * Math.PI / stage.clientWidth;
      request();
    });
    const finish = () => { drag = null; stage.classList.remove("dragging"); };
    listen(window, "pointerup", finish);
    listen(window, "pointercancel", finish);
    listen(window, "blur", finish);
    const turn = step => {
      if (step) desired += step * Math.PI / 4;
      else {
        const offset = 2 * Math.PI * (target - .045 * Math.sin(2 * Math.PI * target));
        desired = offset + Math.round((manual - offset) / (2 * Math.PI)) * 2 * Math.PI;
      }
      request();
    };
    sequence.querySelectorAll("[data-turn]").forEach(button =>
      listen(button, "click", () => turn(+button.dataset.turn)));
    listen(stage, "keydown", e => {
      const keys = {ArrowLeft:-1, ArrowRight:1, Home:0};
      if (!Object.hasOwn(keys, e.key)) return;
      e.preventDefault();
      turn(keys[e.key]);
    });
    listen(reduce, "change", scroll);
  }
  function draw(time) {
    frame = 0;
    if (dead || !visible || document.hidden) return;
    const dt = Math.min(500, time - last || 16);
    last = time;
    current += (target - current) * (1 - Math.exp(-dt / 76));
    if (Math.abs(target - current) < 0.0003) current = target;
    if (product && reduce.matches) { current = 0; manual = desired; }
    manual += (desired - manual) * (1 - Math.exp(-dt / 48));
    if (Math.abs(manual - desired) < .0003) manual = desired;
    const p = current,
      rise = Math.sin(Math.PI * p);
    group.rotation.y = manual - Math.PI * 2 * (p - 0.045 * Math.sin(2 * Math.PI * p));
    if (product) {
      stage.style.setProperty("--rotation", group.rotation.y.toFixed(4));
      stage.setAttribute("aria-valuenow", (Math.round(group.rotation.y*180/Math.PI)%360+360)%360);
    }
    // Dolly toward the shoulders while maintaining the contact with the stone.
    const bloom = Math.pow(rise, 2.2);
    cap.position.y = 0.76 * bloom;
    const distance =
      base * (1 - 0.055 * Math.sin(p * Math.PI * 2) + 0.18 * bloom);
    const change = T.MathUtils.smoothstep(p, 0.12, 0.36);
    sequence.style.setProperty("--change", change);
    sequence.style.setProperty("--bloom", bloom);
    sequence.style.setProperty("--turn", p);
    camera.position.set(0, 0.55 + 0.75 * rise, distance);
    camera.lookAt(0, -0.12 + 0.27 * bloom, 0);
    sun.value = rise;
    light.position.x = -3 + 5 * rise;
    sequence.style.setProperty("--progress", String(0.05 + 0.95 * p));
    r.render(scene, camera);
    sequence.classList.add("live");
    if (current !== target || manual !== desired) request();
  }
  function request() {
    if (!frame && !dead && visible && !document.hidden)
      frame = requestAnimationFrame(draw);
  }
  function scroll() {
    const rect = sequence.getBoundingClientRect();
    if (product) {
      const panel = stage.closest(".studio");
      const travel = Math.max(1, rect.height - panel.offsetHeight);
      target = reduce.matches ? 0 : T.MathUtils.clamp((parseFloat(getComputedStyle(panel).top) - rect.top)/travel,0,1);
      request();
      return;
    }
    const travel = rect.height - hero.offsetHeight;
    target = Math.max(
      0,
      Math.min(
        1,
        (document.querySelector("header").offsetHeight - rect.top) /
          Math.max(1, travel),
      ),
    );
    request();
  }
  function size() {
    const w = c.clientWidth,
      h = c.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    base = Math.max(8.45, 4.95 / camera.aspect);
    camera.updateProjectionMatrix();
    r.setSize(w, h, false);
    stage.style.setProperty(
      "--bottle",
      Math.round((2.18 * h) / (0.5735 * base)) + "px",
    );
    scroll();
  }
  const resize = new ResizeObserver(size);
  resize.observe(stage);
  if (product) resize.observe(sequence);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) scroll();
  });
  view.observe(stage);
  window.addEventListener("scroll", scroll, { passive: true });
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", scroll);
  function clean() {
    if (dead) return;
    dead = true;
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", size);
    document.removeEventListener("visibilitychange", scroll);
    controls.abort();
    resize.disconnect();
    view.disconnect();
    cancelAnimationFrame(frame);
    sequence.classList.remove("live", "moving");
    group.children.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
    map.dispose();
    mark.dispose();
    env.dispose();
    r.dispose();
    c.remove();
    if (!r.getContext().isContextLost()) r.forceContextLoss();
  }
  c.addEventListener("webglcontextlost", clean, { once: true });
  size();
  current = target;
  return clean;
}
