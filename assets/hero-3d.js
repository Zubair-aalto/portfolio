// Apple-style 3D hero: a detailed laptop + phone in a custom studio light, driven by scroll and drag.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

// A photographic studio built from light panels, baked into an environment map.
// This is what gives the aluminium and glass their real-looking reflections.
function studioEnv(renderer) {
  const env = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(30, 16, 30), new THREE.MeshBasicMaterial({ color: '#3a302c', side: THREE.BackSide }));
  room.position.y = 5; env.add(room);
  const panel = (w, h, c, k, pos, look) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(...look); env.add(m);
  };
  panel(14, 6, '#fff7ef', 4.2, [0, 12, 0], [0, 0, 0]);          // big overhead softbox
  panel(3, 10, '#ffffff', 3.0, [-11, 5, 3], [0, 2, 0]);         // tall strip, left
  panel(3, 10, '#ffe9dc', 2.2, [11, 5, -2], [0, 2, 0]);         // warm strip, right
  panel(12, 3, '#ffd9c4', 1.4, [0, 3, -13], [0, 2, 0]);         // warm bounce behind
  panel(20, 1.2, '#ffffff', 1.6, [0, .6, 12], [0, 1, 0]);       // low front kicker for the edge highlight
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(env, .02).texture; pm.dispose(); return tex;
}
function roundedAlpha(w, h, r) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(0, 0, w, h, r); x.fill();
  return new THREE.CanvasTexture(c);
}
function videoTex(v) { const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t; }
function screenMat(tex, alpha) {
  return new THREE.MeshPhysicalMaterial({ color: '#000', emissive: '#fff', emissiveMap: tex, emissiveIntensity: 1, roughness: .1, metalness: 0,
    clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .5, alphaMap: alpha || null, transparent: !!alpha });
}
// brushed aluminium: fine horizontal streaks drive roughness, so highlights stretch like real anodised metal
function brushed() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#7a7a7a'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { const g = 100 + Math.random() * 60 | 0; x.fillStyle = `rgba(${g},${g},${g},.35)`; x.fillRect(Math.random() * 512, Math.random() * 512, 40 + Math.random() * 160, 1); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); return t;
}
// speaker grille: a field of tiny perforations
function grille() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#c9cacd'; x.fillRect(0, 0, 64, 512); x.fillStyle = '#2a2a2c';
  for (let r = 0; r < 64; r++) for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(6 + k * 10.4 + (r % 2) * 5.2, 4 + r * 8, 1.6, 0, 7); x.fill(); }
  return new THREE.CanvasTexture(c);
}
// soft ambient-occlusion blob under objects (contact shadow the shadow map alone misses)
function contact(w, d, o = .55) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, `rgba(20,12,8,${o})`); g.addColorStop(.55, `rgba(20,12,8,${o * .45})`); g.addColorStop(1, 'rgba(20,12,8,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = .002; return m;
}

function laptop(tex) {
  const g = new THREE.Group();
  const rough = brushed();
  const alu = new THREE.MeshPhysicalMaterial({ color: '#d2d3d6', metalness: 1, roughness: .38, roughnessMap: rough, clearcoat: .25, clearcoatRoughness: .35 });
  const W = 3.2, D = 2.24, T = .085;

  // base: thin slab with softly rounded edges, sitting on four rubber feet
  const base = new THREE.Mesh(new RoundedBoxGeometry(W, T, D, 8, .04), alu); base.position.y = T / 2 + .012; base.castShadow = base.receiveShadow = true; g.add(base);
  const footM = new THREE.MeshStandardMaterial({ color: '#111', roughness: .9 });
  for (const [fx, fz] of [[-1.42, -.95], [1.42, -.95], [-1.42, .95], [1.42, .95]]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .012, 24), footM); f.position.set(fx, .006, fz); g.add(f); }
  const top = T + .012;
  // front thumb notch to open the lid
  const notch = new THREE.Mesh(new THREE.BoxGeometry(.5, .02, .03), new THREE.MeshStandardMaterial({ color: '#9fa0a4', metalness: 1, roughness: .5 }));
  notch.position.set(0, top - .012, D / 2 - .008); g.add(notch);

  // keyboard well: slightly recessed dark field
  const KW = 2.62, KD = 1.1, kz = -D / 2 + .2 + KD / 2;
  const well = new THREE.Mesh(new RoundedBoxGeometry(KW + .06, .01, KD + .06, 3, .02), new THREE.MeshStandardMaterial({ color: '#2b2c2f', roughness: .8 }));
  well.position.set(0, top - .003, kz); g.add(well);

  // keys: 6 rows, real proportions (half-height function row, wide modifiers, long space bar)
  const keyM = new THREE.MeshStandardMaterial({ color: '#141416', roughness: .62, metalness: .1 });
  const u = KW / 15.2, gap = u * .14, rowsZ = [], rowH = [];
  const rows = [
    Array(14).fill(1).map((_, i) => i === 0 || i === 13 ? 1.1 : 1),                 // esc + F-keys + power (short row)
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
    [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.7],
    [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.3],
    [1, 1, 1, 1.25, 5.1, 1.25, 1, 3.1],                                             // fn ctrl opt cmd space cmd opt arrows
  ];
  let z = kz - KD / 2 + u * .3;
  const geoCache = {};
  rows.forEach((row, ri) => {
    const h = ri === 0 ? u * .55 : u;
    const total = row.reduce((a, b) => a + b, 0), scaleX = (KW - gap) / (total * u);
    let x = -KW / 2 + gap / 2;
    row.forEach((wu, ki) => {
      const w = wu * u * scaleX - gap;
      if (ri === 5 && ki === 7) {           // inverted-T arrow cluster
        const aw = (w - gap * 2) / 3;
        [[0, .5], [1, .25], [1, .75], [2, .5]].forEach(([c, r]) => {
          const ah = r === .5 ? (h - gap) : (h - gap) / 2 - gap / 2;
          const k = new THREE.Mesh(new RoundedBoxGeometry(aw, .022, Math.max(.02, ah), 2, .008), keyM);
          k.position.set(x + c * (aw + gap) + aw / 2, top + .006, z + (r === .5 ? h / 2 - gap / 2 : (r === .25 ? h / 4 - gap / 4 : 3 * h / 4 - gap * .75)));
          g.add(k);
        });
      } else {
        const key = `${w.toFixed(3)}x${h.toFixed(3)}`;
        const geo = geoCache[key] || (geoCache[key] = new RoundedBoxGeometry(w, .022, h - gap, 2, .01));
        const k = new THREE.Mesh(geo, keyM); k.position.set(x + w / 2, top + .006, z + (h - gap) / 2); g.add(k);
      }
      x += w + gap;
    });
    z += h;
  });

  // speaker grilles either side of the keyboard
  const grM = new THREE.MeshStandardMaterial({ map: grille(), metalness: .8, roughness: .45 });
  for (const s of [-1, 1]) { const gr = new THREE.Mesh(new THREE.PlaneGeometry(.17, KD), grM); gr.rotation.x = -Math.PI / 2; gr.position.set(s * (KW / 2 + .15), top + .0008, kz); g.add(gr); }

  // trackpad: wide, flush glass-like surface with a fine edge
  const pad = new THREE.Mesh(new RoundedBoxGeometry(1.5, .004, .92, 3, .05), new THREE.MeshPhysicalMaterial({ color: '#c6c7ca', metalness: .9, roughness: .22, clearcoat: .8, clearcoatRoughness: .2 }));
  pad.position.set(0, top + .0005, D / 2 - .14 - .46); g.add(pad);

  // hinge barrel
  const hingeBar = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, W - .7, 24), new THREE.MeshStandardMaterial({ color: '#2a2a2d', metalness: .7, roughness: .4 }));
  hingeBar.rotation.z = Math.PI / 2; hingeBar.position.set(0, top + .01, -D / 2 + .05); g.add(hingeBar);

  // lid
  const hinge = new THREE.Group(); hinge.position.set(0, top + .01, -D / 2 + .05); g.add(hinge);
  const LH = 2.1, LT = .032;
  const lid = new THREE.Mesh(new RoundedBoxGeometry(W, LH, LT, 8, .015), alu); lid.position.set(0, LH / 2, -LT / 2); lid.castShadow = true; hinge.add(lid);
  // full-face black glass with a thin bezel
  const glassM = new THREE.MeshPhysicalMaterial({ color: '#040405', roughness: .08, clearcoat: 1, clearcoatRoughness: .04, metalness: .2 });
  const front = new THREE.Mesh(new RoundedBoxGeometry(W - .05, LH - .05, .004, 4, .002), glassM); front.position.set(0, LH / 2, .002); hinge.add(front);
  const sw = W - .2, sh = sw / 1.6;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), screenMat(tex)); screen.position.set(0, LH / 2 - .02, .0048); hinge.add(screen);
  // camera dot in the top bezel
  const cam = new THREE.Mesh(new THREE.CircleGeometry(.014, 24), new THREE.MeshPhysicalMaterial({ color: '#0d1b2a', roughness: .05, clearcoat: 1 }));
  cam.position.set(0, LH - .055, .005); hinge.add(cam);
  // a faint glass reflection sweeping across the screen
  const sheenC = document.createElement('canvas'); sheenC.width = 256; sheenC.height = 8; const sx = sheenC.getContext('2d');
  const sg = sx.createLinearGradient(0, 0, 256, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.42, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.10)'); sg.addColorStop(.62, 'rgba(255,255,255,0)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
  sx.fillStyle = sg; sx.fillRect(0, 0, 256, 8);
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sheenC), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  sheen.position.set(0, LH / 2 - .02, .006); hinge.add(sheen);

  g.add(contact(W * 1.25, D * 1.35, .5));
  g.userData = { hinge, base, sheen };
  return g;
}

function phone(tex) {
  const g = new THREE.Group();
  const W = .78, H = 1.64, T = .085;
  const body = new THREE.Mesh(new RoundedBoxGeometry(W, H, T, 8, .11), new THREE.MeshPhysicalMaterial({ color: '#3b3b3f', metalness: 1, roughness: .28, clearcoat: .6, envMapIntensity: 1.3 }));
  body.castShadow = true; g.add(body);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(W - .03, H - .03), new THREE.MeshPhysicalMaterial({ color: '#030303', roughness: .08, clearcoat: 1, alphaMap: roundedAlpha(256, 540, 34), transparent: true }));
  glass.position.z = T / 2 + .001; g.add(glass);
  const sw = W - .07, sh = H - .07;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), screenMat(tex, roundedAlpha(256, 592, 30))); screen.position.z = T / 2 + .002; g.add(screen);
  const island = new THREE.Mesh(new RoundedBoxGeometry(.2, .055, .004, 2, .027), new THREE.MeshBasicMaterial({ color: '#000' }));
  island.position.set(0, sh / 2 - .07, T / 2 + .004); g.add(island);
  g.userData.screen = screen;
  return g;
}

/**
 * mountHero(host, { videos:[laptopVideo, phoneVideo], progress:()=>0..1, still, framing:'wide'|'tall' })
 * progress() is read every frame (scroll position through the hero runway).
 */
export function mountHero(host, { videos, progress, still = false, framing = 'wide' }) {
  const canvas = document.createElement('canvas'); canvas.className = 'hero3d'; canvas.setAttribute('aria-hidden', 'true'); host.appendChild(canvas);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { canvas.remove(); return null; }
  if (!renderer.getContext()) { canvas.remove(); return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, framing === 'wide' ? 2 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene(); scene.environment = studioEnv(renderer);
  const cam = new THREE.PerspectiveCamera(22, 1, .1, 200);
  const key = new THREE.DirectionalLight('#fff1e6', 2.2); key.position.set(-5, 9, 6); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 12; key.shadow.bias = -.0003;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 }); scene.add(key);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: .22 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  videos.forEach(v => { if (v) { v.muted = true; v.loop = true; v.playsInline = true; if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); } });
  const rig = new THREE.Group(); scene.add(rig);
  const lap = laptop(videoTex(videos[0])); rig.add(lap);
  const lapScreen = lap.userData.hinge.children.find(m => m.material && m.material.emissiveMap);
  const ph = phone(videoTex(videos[1] || videos[0])); rig.add(ph);
  const phShadow = contact(1.25, 1.05, .42); rig.add(phShadow);
  const PH_REST = framing === 'wide' ? new THREE.Vector3(2.05, .84, 1.05) : new THREE.Vector3(1.45, .84, 1.3);

  let W = 1, H = 1, base = 12;
  const size = () => {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); cam.aspect = W / H;
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    if (framing === 'wide') {
      base = Math.max(3.9 / (.4 * 2 * tan * cam.aspect), 2.6 / (.5 * 2 * tan));
      cam.setViewOffset(W, H, -W * .1, -H * .16, W, H);      // sit the laptop right of centre, under the headline
    } else {
      base = Math.max(4.9 / (.9 * 2 * tan * cam.aspect), 2.7 / (.8 * 2 * tan));
      cam.clearViewOffset();
    }
    cam.updateProjectionMatrix();
  };
  size(); new ResizeObserver(size).observe(canvas);

  // drag to spin, with inertia, springing back to the scripted angle
  let drag = 0, vel = 0, down = false, lastX = 0;
  const grab = host.closest('[data-grab]') || host;
  grab.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; down = true; lastX = e.clientX; grab.setPointerCapture?.(e.pointerId); grab.classList.add('grabbing'); });
  addEventListener('pointermove', e => { if (!down) return; const dx = (e.clientX - lastX) / Math.max(400, W) * 5; drag += dx; vel = dx; lastX = e.clientX; }, { passive: true });
  addEventListener('pointerup', () => { down = false; grab.classList.remove('grabbing'); });
  let mx = 0, my = 0, sx = 0, sy = 0;
  if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });

  let visible = true; new IntersectionObserver(([e]) => visible = e.isIntersecting, { rootMargin: '100px' }).observe(canvas);
  const t0 = performance.now(); let sp = 0;

  function pose(t) {
    // 1) intro on load: the closed laptop drops in turning, then the lid opens and the screen wakes
    const it = still ? 9 : t;
    const drop = smooth(0, 1.1, it), open = smooth(.9, 2.3, it), wake = smooth(1.9, 2.6, it);
    // 2) scroll: orbit to the thin side profile, then sweep back round and push in; phone arrives
    const p = still ? .62 : (sp += (clamp(progress()) - sp) * .09);
    const side = smooth(.0, .38, p) * (1 - smooth(.42, .78, p));
    const push = smooth(.5, .95, p);
    const phoneIn = smooth(.45, .8, p);

    // lid: closed (+90deg) -> open (-14deg); a small overshoot as it settles
    const over = Math.sin(clamp((it - .9) / 1.4) * Math.PI) * .06;
    lap.userData.hinge.rotation.x = lerp(Math.PI / 2, -THREE.MathUtils.degToRad(14), open) - over * (1 - open * .6);
    lapScreen.material.emissiveIntensity = wake * (1 + .5 * Math.max(0, 1 - Math.abs(it - 2.15) * 4));   // a soft flash as it powers on
    lapScreen.material.color.setScalar(0);

    if (!down) { drag += vel; vel *= .92; drag *= .94; }
    rig.position.y = (1 - drop) * 2.2;
    rig.rotation.y = lerp(2.2, -.32, drop) + side * -1.05 + push * .12 + drag + (still ? 0 : Math.sin(t * .4) * .025);
    rig.rotation.z = (1 - drop) * .12;

    const pe = Math.max(phoneIn, still ? 1 : 0);
    ph.position.copy(PH_REST); ph.position.y += -1.9 * (1 - pe) + (still ? 0 : Math.sin(t * 1.2) * .04 * pe);
    ph.position.x += .7 * (1 - pe); ph.position.z += .4 * push;
    ph.rotation.set(-.05, -.6 + .28 * pe + (still ? 0 : Math.sin(t * .8) * .03), -.06 * (1 - pe));
    ph.scale.setScalar(Math.max(.001, pe));
    phShadow.position.set(ph.position.x, .002, ph.position.z + .04); phShadow.material.opacity = pe;
    lap.userData.sheen.material.map.offset.x = .3 * Math.sin(t * .22) - sx * .5 + side * .6;

    sx += (mx - sx) * .05; sy += (my - sy) * .05;
    const dist = base * lerp(1, framing === 'wide' ? .93 : .88, push) * lerp(1.12, 1, drop);
    const yaw = sx * .22, pitch = lerp(.62, .3, drop) - side * .14 + push * -.04 + sy * .08;
    const target = new THREE.Vector3(0, lerp(.8, .95, push) - side * .15, lerp(0, .15, push));
    cam.position.set(target.x + Math.sin(yaw) * dist * Math.cos(pitch), target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * dist * Math.cos(pitch));
    cam.lookAt(target);
  }
  const frame = () => { requestAnimationFrame(frame); if (!visible) return; pose((performance.now() - t0) / 1000); renderer.render(scene, cam); };
  frame();
  return { canvas };
}
