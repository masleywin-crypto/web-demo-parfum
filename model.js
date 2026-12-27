import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export function mount(stage) {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true });
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 0.79;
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
  lathe(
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
      color: 0xfff8e7,
      roughness: 0.065,
      metalness: 0.08,
      transmission: 0.98,
      thickness: 0.25,
      ior: 1.49,
      clearcoat: 1,
      envMapIntensity: 1.35,
    },
  );
  lathe(
    [
      [0, -1.26],
      [0.88, -1.26],
      [0.99, -1.21],
      [1.01, -1.1],
      [1.01, 0.29],
      [0.96, 0.32],
      [0, 0.32],
    ],
    { color: 0xc47b20, roughness: 0.14, metalness: 0.35, clearcoat: 1 },
  );
  lathe(
    [
      [0, 0.51],
      [0.41, 0.51],
      [0.41, 0.76],
      [0, 0.76],
    ],
    { color: 0xe9af54, roughness: 0.17, metalness: 1 },
  );
  lathe(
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
  g.fillStyle = "#fff5df";
  g.fillRect(0, 0, 1200, 660);
  g.textAlign = "center";
  g.fillStyle = "#231a10";
  g.font = "145px Georgia";
  g.fillText("S É L A R", 600, 235);
  g.font = "italic 127px Georgia";
  g.fillText("Senja", 600, 407);
  g.font = "38px serif";
  g.fillText("E A U   D E   P A R F U M     5 0   M L", 600, 577);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  add(
    new T.CylinderGeometry(1.095, 1.095, 1.1, 96, 1, true, -0.93, 1.86),
    new T.MeshBasicMaterial({ map, toneMapped: false }),
    -0.42,
  );
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame,
    last,
    target = 0;
  group.rotation.y = reduced ? 0 : -1.35;
  const render = () => {
    cancelAnimationFrame(frame);
    group.rotation.y += (target - group.rotation.y) * (reduced ? 1 : 0.086);
    r.render(scene, camera);
    if (Math.abs(target - group.rotation.y) > 0.001)
      frame = requestAnimationFrame(render);
  };
  const resize = new ResizeObserver(() => {
    if (!c.clientHeight) return;
    camera.aspect = c.clientWidth / c.clientHeight;
    camera.position.z = Math.max(6.5, 4.8 / camera.aspect);
    camera.updateProjectionMatrix();
    r.setSize(c.clientWidth, c.clientHeight, false);
    render();
  });
  resize.observe(c);
  c.onpointerdown = (e) => {
    c.setPointerCapture(e.pointerId);
    last = e.clientX;
  };
  c.onpointermove = (e) => {
    if (c.hasPointerCapture(e.pointerId) && last != null) {
      target += (e.clientX - last) * 0.014;
      last = e.clientX;
      render();
    }
  };
  document.querySelectorAll(".controls button").forEach(
    (b, i) =>
      (b.onclick = () => {
        target = i === 1 ? 0 : target + i - 1;
        render();
      }),
  );
  return () => {
    resize.disconnect();
    cancelAnimationFrame(frame);
    group.children.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
    map.dispose();
    env.dispose();
    r.dispose();
    r.forceContextLoss();
  };
}
