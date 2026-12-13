// 3D hanging price tag for the winter offer. Used by the website banner and the Instagram poster.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const PAPER = '#EFEBE4', INK = '#1A1917', INK2 = '#4A4743', CLAY = '#B5877A';
const W = 2.2, H = 3.4, CH = 0.55, R = 0.14, HOLE_Y = H / 2 - 0.42, HOLE_R = 0.13, DEPTH = 0.05;

function tagShape() {
  const s = new THREE.Shape();
  s.moveTo(-W / 2 + R, -H / 2); s.lineTo(W / 2 - R, -H / 2); s.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + R);
  s.lineTo(W / 2, H / 2 - CH); s.lineTo(W / 2 - CH, H / 2); s.lineTo(-W / 2 + CH, H / 2); s.lineTo(-W / 2, H / 2 - CH);
  s.lineTo(-W / 2, -H / 2 + R); s.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + R, -H / 2);
  const hole = new THREE.Path(); hole.absarc(0, HOLE_Y, HOLE_R, 0, Math.PI * 2, true); s.holes.push(hole);
  return s;
}

function faceCanvas(side, o) {
  const c = document.createElement('canvas'); c.width = 1100; c.height = 1700;
  const x = c.getContext('2d'), cx = 550;
  x.fillStyle = PAPER; x.fillRect(0, 0, 1100, 1700);
  // fine paper grain
  for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(26,25,23,${Math.random() * .035})`; x.fillRect(Math.random() * 1100, Math.random() * 1700, 2, 2); }
  x.textAlign = 'center'; x.fillStyle = INK;
  const font = (w, px) => `${w} ${px}px Archivo`;
  const spaced = (t, y, px, w = 600, sp = .14) => { x.font = font(w, px); if ('letterSpacing' in x) x.letterSpacing = `${px * sp}px`; x.fillText(t, cx, y); if ('letterSpacing' in x) x.letterSpacing = '0px'; };
  const rule = y => { x.fillStyle = INK; x.fillRect(110, y, 880, 3); };
  if (side === 'front') {
    spaced('WINTER OFFER', 360, 46);
    rule(410);
    x.font = font(200, 470); if ('letterSpacing' in x) x.letterSpacing = '-18px'; x.fillText('50%', cx + 6, 830); if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.font = font(500, 92); x.fillText('off every website', cx, 960);
    rule(1050);
    x.font = font(500, 58); x.textAlign = 'left'; x.fillStyle = INK;
    const row = (name, was, now, y) => { x.textAlign = 'left'; x.fillStyle = INK; x.font = font(500, 58); x.fillText(name, 110, y);
      x.textAlign = 'right'; x.font = font(500, 58); x.fillText(now, 990, y);
      const ww = x.measureText(now).width; x.fillStyle = INK2; x.font = font(400, 46); const wx = 990 - ww - 34; x.fillText(was, wx, y);
      const wl = x.measureText(was).width; x.fillRect(wx - wl, y - 17, wl, 3); };
    row('Starter', o.was1, o.now1, 1160); row('Business', o.was2, o.now2, 1260);
    x.textAlign = 'center'; x.fillStyle = CLAY; x.fillRect(110, 1380, 880, 120);
    x.fillStyle = INK; spaced(o.until.toUpperCase(), 1458, 42, 650, .12);
    x.font = font(600, 64); x.fillText('zubair.', cx, 1620);
  } else {
    x.font = font(300, 220); if ('letterSpacing' in x) x.letterSpacing = '-10px'; x.fillText('zubair.', cx, 900); if ('letterSpacing' in x) x.letterSpacing = '0px';
    spaced('WEBSITES MADE TO BE WANTED', 1010, 38);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function uvFromBox(geo) {
  geo.computeBoundingBox(); const b = geo.boundingBox, p = geo.attributes.position, uv = [];
  for (let i = 0; i < p.count; i++) uv.push((p.getX(i) - b.min.x) / (b.max.x - b.min.x), (p.getY(i) - b.min.y) / (b.max.y - b.min.y));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return geo;
}

export async function mountTag(canvas, opts = {}) {
  const o = Object.assign({ was1: '$399', now1: '$199', was2: '$899', now2: '$449', until: 'Until 31 Dec 2026', interactive: true, still: false, pose: null, scale: 1, offsetX: 0 }, opts);
  try { await Promise.all([document.fonts.load('200 100px Archivo'), document.fonts.load('500 100px Archivo'), document.fonts.load('600 100px Archivo')]); } catch (e) {}

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!o.still });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.set(0, 0.15, 9.2);

  const key = new THREE.DirectionalLight('#fff3e6', 2.2); key.position.set(-3, 4, 6); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 8; key.shadow.camera.left = -4; key.shadow.camera.right = 4; key.shadow.camera.top = 5; key.shadow.camera.bottom = -5;
  scene.add(key); scene.add(new THREE.AmbientLight('#ffffff', .25));
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .35 })); wall.position.z = -0.9; wall.receiveShadow = true; scene.add(wall);

  const pivotY = 3.3;
  const hang = new THREE.Group(); hang.position.set(o.offsetX, pivotY, 0); hang.scale.setScalar(o.scale); scene.add(hang);
  const tag = new THREE.Group(); tag.position.y = -pivotY; hang.add(tag);

  const shape = tagShape();
  const bevel = .018;
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 48 }),
    new THREE.MeshPhysicalMaterial({ color: '#E6E1D8', roughness: .75, sheen: .6, sheenColor: '#ffffff' }));
  body.position.z = -DEPTH / 2; body.castShadow = true; tag.add(body);
  const fz = DEPTH / 2 + bevel + .0015;
  const front = new THREE.Mesh(uvFromBox(new THREE.ShapeGeometry(shape, 48)), new THREE.MeshStandardMaterial({ map: faceCanvas('front', o), roughness: .82 }));
  front.position.z = fz; tag.add(front);
  const back = new THREE.Mesh(uvFromBox(new THREE.ShapeGeometry(shape, 48)), new THREE.MeshStandardMaterial({ map: faceCanvas('back', o), roughness: .82 }));
  back.rotation.y = Math.PI; back.position.z = -fz; tag.add(back);
  const eyelet = new THREE.Mesh(new THREE.TorusGeometry(HOLE_R + .02, .04, 24, 64), new THREE.MeshStandardMaterial({ color: '#8E8A84', metalness: 1, roughness: .32 }));
  eyelet.position.set(0, HOLE_Y, 0); eyelet.castShadow = true; tag.add(eyelet);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, HOLE_Y + HOLE_R, 0), new THREE.Vector3(.03, HOLE_Y + .7, .02), new THREE.Vector3(0, pivotY + 3, 0)]);
  const thread = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, .014, 10, false), new THREE.MeshStandardMaterial({ color: INK, roughness: .9 }));
  tag.add(thread);

  let px = 0, py = 0, tx = 0, ty = 0;
  if (o.interactive) addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5); }, { passive: true });

  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h;
    // keep the whole tag in frame on narrow canvases
    const need = 4.4 * o.scale / Math.max(.55, Math.min(1, cam.aspect * 1.2)); cam.position.z = Math.max(9.2, need / (2 * Math.tan(THREE.MathUtils.degToRad(15)))); cam.updateProjectionMatrix(); };
  size(); new ResizeObserver(size).observe(canvas);

  let visible = true; new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
  const pose = t => {
    if (o.pose) { hang.rotation.set(o.pose.x || 0, o.pose.y || 0, o.pose.z || 0); return; }
    px += (tx - px) * .05; py += (ty - py) * .05;
    hang.rotation.z = Math.sin(t * .9) * .045 + px * .12;
    hang.rotation.y = Math.sin(t * .35) * .55 + px * .6;
    hang.rotation.x = py * .12;
  };
  const clock = new THREE.Clock();
  const frame = () => { requestAnimationFrame(frame); if (!visible && !o.still) return; pose(clock.getElapsedTime()); renderer.render(scene, cam); };
  if (o.still) { pose(0); renderer.render(scene, cam); } else frame();
  canvas.dataset.ready = '1';
  return { renderer, hang, render: () => renderer.render(scene, cam) };
}
