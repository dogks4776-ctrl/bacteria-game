import * as THREE from 'three';
import './style.css';

const app = document.querySelector('#app');
app.innerHTML = `
  <div class="game-shell">
    <header class="topbar">
      <div class="brand"><span class="brand-mark">B</span><span>BACTERIA</span></div>
      <div class="top-status"><span class="status-dot"></span> WORLD: AETHERIA <span class="divider">/</span> ONLINE TEST</div>
      <button class="menu-button" aria-label="メニュー">☰</button>
    </header>
    <main class="scene-wrap">
      <div class="scene-label"><span>FIELD 01</span><b>はじまりの草原</b></div>
      <div id="scene" class="scene"></div>
      <div class="crosshair"></div>
      <section class="hero-copy">
        <p class="eyebrow">A NEW WORLD AWAITS</p>
        <h1>バクテリア</h1>
        <p class="subcopy">仲間と出会い、まだ見ぬ世界へ。</p>
        <div class="actions">
          <button class="primary-button" id="start-button">冒険をはじめる <span>→</span></button>
          <button class="secondary-button" id="camera-button">視点：TPS</button><button class="secondary-button" id="creator-button">キャラクター作成</button>
        </div>
      </section>
      <div class="bottom-hint"><span class="key">WASD</span> 移動 <span class="key">SPACE</span> ジャンプ <span class="key">V</span> 視点切替</div>
      <div class="mobile-controls" aria-hidden="true"><div class="joystick" id="joystick"><span id="stick-knob">●</span></div><div class="mobile-actions"><button id="mobile-camera">視点</button><button id="mobile-jump">跳ぶ</button></div></div>
    </main>
    <footer class="footer"><span>BACTERIA DEVELOPMENT BUILD 0.1</span><span>SOLO ADVENTURE · CO-OP UP TO 4</span></footer>
  </div>
`;

const sceneRoot = document.querySelector('#scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#9ab7c4');
scene.fog = new THREE.Fog('#9ab7c4', 18, 65);

const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 150);
camera.position.set(7, 5.5, 9);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
sceneRoot.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight('#eaf6ff', '#4b5a47', 2.0));
const sun = new THREE.DirectionalLight('#fff1d6', 3.1);
sun.position.set(-8, 14, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(120, 120),
  new THREE.MeshStandardMaterial({ color: '#526c50', roughness: 0.96 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const grid = new THREE.GridHelper(100, 50, '#a9c29b', '#789274');
grid.position.y = 0.012;
grid.material.transparent = true;
grid.material.opacity = 0.18;
scene.add(grid);

function addTree(x, z, scale = 1) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13 * scale, 0.2 * scale, 1.4 * scale, 7),
    new THREE.MeshStandardMaterial({ color: '#5a4030', roughness: 1 })
  );
  trunk.position.set(x, 0.7 * scale, z);
  trunk.castShadow = true;
  scene.add(trunk);
  const crown = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.85 * scale, 1),
    new THREE.MeshStandardMaterial({ color: '#315c48', roughness: 0.9 })
  );
  crown.position.set(x, 1.75 * scale, z);
  crown.castShadow = true;
  scene.add(crown);
}
[[-8,-5,1.2],[-6,4,0.9],[8,-3,1.1],[10,5,1.3],[-12,1,1],[4,8,0.8]].forEach(v => addTree(...v));

const path = new THREE.Mesh(
  new THREE.PlaneGeometry(3.2, 42),
  new THREE.MeshStandardMaterial({ color: '#a18a69', roughness: 1 })
);
path.rotation.x = -Math.PI / 2;
path.position.set(0, 0.025, -7);
scene.add(path);

const player = new THREE.Group();
const bodyMat = new THREE.MeshStandardMaterial({ color: '#d9e4ec', roughness: 0.62, metalness: 0.08 });
const darkMat = new THREE.MeshStandardMaterial({ color: '#29384a', roughness: 0.7 });
const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.78, 5, 10), bodyMat);
torso.position.y = 1.25;
torso.castShadow = true;
player.add(torso);
const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 20, 16), new THREE.MeshStandardMaterial({ color: '#f0d2bd', roughness: 0.7 }));
head.position.y = 2.05;
head.castShadow = true;
player.add(head);
const hair = new THREE.Mesh(new THREE.SphereGeometry(0.325, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), darkMat);
hair.position.y = 2.13;
player.add(hair);
for (const x of [-0.22, 0.22]) {
  const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.52, 4, 8), darkMat);
  leg.position.set(x, 0.42, 0);
  leg.castShadow = true;
  player.add(leg);
}
player.position.set(0, 0, 1.8);
scene.add(player);

const creator = document.createElement('section');
creator.className = 'creator-panel';
creator.innerHTML = `
  <div class="creator-card">
    <div class="creator-heading"><div><p class="eyebrow">HERO CUSTOMIZATION</p><h2>キャラクター作成</h2></div><button class="creator-close" id="creator-close" aria-label="閉じる">×</button></div>
    <label class="field-label" for="hero-name">キャラクター名</label>
    <input id="hero-name" class="creator-input" maxlength="12" value="冒険者" />
    <div class="field-label">髪の色</div>
    <div class="swatches" id="hair-swatches">
      <button class="swatch selected" data-color="#29384a" style="--swatch:#29384a" aria-label="黒髪"></button>
      <button class="swatch" data-color="#8a5838" style="--swatch:#8a5838" aria-label="茶髪"></button>
      <button class="swatch" data-color="#d9c27a" style="--swatch:#d9c27a" aria-label="金髪"></button>
      <button class="swatch" data-color="#a85f78" style="--swatch:#a85f78" aria-label="赤紫"></button>
      <button class="swatch" data-color="#7da9c9" style="--swatch:#7da9c9" aria-label="青髪"></button>
    </div>
    <div class="field-label">衣装の色</div>
    <div class="swatches" id="armor-swatches">
      <button class="swatch selected" data-color="#d9e4ec" style="--swatch:#d9e4ec" aria-label="白"></button>
      <button class="swatch" data-color="#496b9b" style="--swatch:#496b9b" aria-label="青"></button>
      <button class="swatch" data-color="#8b4d4d" style="--swatch:#8b4d4d" aria-label="赤"></button>
      <button class="swatch" data-color="#55775e" style="--swatch:#55775e" aria-label="緑"></button>
      <button class="swatch" data-color="#b69a56" style="--swatch:#b69a56" aria-label="金"></button>
    </div>
    <label class="field-label" for="height-range">身長</label>
    <input id="height-range" class="creator-range" type="range" min="0.85" max="1.15" step="0.05" value="1" />
    <button id="save-hero" class="primary-button creator-save">このキャラクターで冒険する <span>→</span></button>
    <p class="creator-note">設定はこの画面内のプレビューに反映されます。</p>
  </div>
`;
document.querySelector('.scene-wrap').appendChild(creator);
const hairSwatches = creator.querySelector('#hair-swatches');
const armorSwatches = creator.querySelector('#armor-swatches');
hairSwatches.addEventListener('click', e => {
  const swatch = e.target.closest('.swatch');
  if (!swatch) return;
  hairSwatches.querySelectorAll('.swatch').forEach(el => el.classList.toggle('selected', el === swatch));
  hair.color.set(swatch.dataset.color);
});
armorSwatches.addEventListener('click', e => {
  const swatch = e.target.closest('.swatch');
  if (!swatch) return;
  armorSwatches.querySelectorAll('.swatch').forEach(el => el.classList.toggle('selected', el === swatch));
  bodyMat.color.set(swatch.dataset.color);
});
creator.querySelector('#height-range').addEventListener('input', e => {
  const scale = Number(e.target.value);
  player.scale.set(scale, scale, scale);
});
document.querySelector('#creator-button').addEventListener('click', () => creator.classList.add('open'));
creator.querySelector('#creator-close').addEventListener('click', () => creator.classList.remove('open'));
creator.querySelector('#save-hero').addEventListener('click', () => {
  const heroName = creator.querySelector('#hero-name').value.trim() || '冒険者';
  document.querySelector('.hero-copy h1').textContent = heroName;
  creator.classList.remove('open');
  document.querySelector('.hero-copy').classList.add('dismissed');
});


const rune = new THREE.Mesh(
  new THREE.TorusGeometry(1.15, 0.025, 8, 64),
  new THREE.MeshBasicMaterial({ color: '#8ce8d0', transparent: true, opacity: 0.7 })
);
rune.rotation.x = -Math.PI / 2;
rune.position.y = 0.04;
player.add(rune);

let cameraMode = 'TPS';
let virtualX = 0;
let virtualY = 0;
let yaw = Math.PI * 0.25;
let pitch = 0.25;
const keys = new Set();
window.addEventListener('keydown', e => {
  keys.add(e.code);
  if (e.code === 'KeyV') toggleCamera();
});
window.addEventListener('keyup', e => keys.delete(e.code));
document.querySelector('#camera-button').addEventListener('click', toggleCamera);
document.querySelector('#mobile-camera').addEventListener('click', toggleCamera);
document.querySelector('#mobile-jump').addEventListener('pointerdown', () => { if (grounded) { jumpVelocity = 6.5; grounded = false; } });
const joystick = document.querySelector('#joystick');
const stickKnob = document.querySelector('#stick-knob');
let joystickPointer = null;
function updateJoystick(e) {
  const rect = joystick.getBoundingClientRect();
  const dx = e.clientX - (rect.left + rect.width / 2);
  const dy = e.clientY - (rect.top + rect.height / 2);
  const limit = rect.width * 0.32;
  const length = Math.min(Math.hypot(dx, dy), limit);
  const angle = Math.atan2(dy, dx);
  const x = Math.cos(angle) * length;
  const y = Math.sin(angle) * length;
  virtualX = x / limit;
  virtualY = y / limit;
  stickKnob.style.transform = `translate(${x}px, ${y}px)`;
}
joystick.addEventListener('pointerdown', e => { joystickPointer = e.pointerId; joystick.setPointerCapture(e.pointerId); updateJoystick(e); });
joystick.addEventListener('pointermove', e => { if (e.pointerId === joystickPointer) updateJoystick(e); });
function releaseJoystick(e) { if (e.pointerId === joystickPointer) { joystickPointer = null; virtualX = 0; virtualY = 0; stickKnob.style.transform = 'translate(0, 0)'; } }
joystick.addEventListener('pointerup', releaseJoystick);
joystick.addEventListener('pointercancel', releaseJoystick);
function toggleCamera() {
  cameraMode = cameraMode === 'TPS' ? 'FPS' : 'TPS';
  document.querySelector('#camera-button').textContent = `視点：${cameraMode}`;
}

let pointerDown = false;
let lastX = 0;
let lastY = 0;
renderer.domElement.addEventListener('pointerdown', e => {
  pointerDown = true; lastX = e.clientX; lastY = e.clientY;
  renderer.domElement.setPointerCapture(e.pointerId);
});
renderer.domElement.addEventListener('pointerup', () => pointerDown = false);
renderer.domElement.addEventListener('pointermove', e => {
  if (!pointerDown) return;
  yaw -= (e.clientX - lastX) * 0.004;
  pitch = THREE.MathUtils.clamp(pitch + (e.clientY - lastY) * 0.003, -0.15, 0.8);
  lastX = e.clientX; lastY = e.clientY;
});

let jumpVelocity = 0;
let grounded = true;
const clock = new THREE.Clock();
function resize() {
  const w = sceneRoot.clientWidth || 1;
  const h = sceneRoot.clientHeight || 1;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.04);
  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const move = new THREE.Vector3();
  if (keys.has('KeyW') || keys.has('ArrowUp')) move.add(forward);
  if (keys.has('KeyS') || keys.has('ArrowDown')) move.sub(forward);
  if (keys.has('KeyD') || keys.has('ArrowRight')) move.add(right);
  if (keys.has('KeyA') || keys.has('ArrowLeft')) move.sub(right);
  move.addScaledVector(right, virtualX);
  move.addScaledVector(forward, -virtualY);
  if (move.lengthSq() > 0) {
    move.normalize();
    player.position.addScaledVector(move, 4.2 * dt);
    player.rotation.y = Math.atan2(move.x, move.z);
  }
  if (keys.has('Space') && grounded) { jumpVelocity = 6.5; grounded = false; }
  jumpVelocity -= 18 * dt;
  player.position.y += jumpVelocity * dt;
  if (player.position.y <= 0) { player.position.y = 0; jumpVelocity = 0; grounded = true; }
  const target = player.position.clone().add(new THREE.Vector3(0, cameraMode === 'FPS' ? 2.0 : 1.3, 0));
  const distance = cameraMode === 'FPS' ? 0.12 : 7.5;
  const desired = target.clone().add(new THREE.Vector3(Math.sin(yaw) * distance, Math.sin(pitch) * distance + (cameraMode === 'FPS' ? 0 : 2.0), Math.cos(yaw) * distance));
  camera.position.lerp(desired, 1 - Math.pow(0.001, dt));
  camera.lookAt(target.clone().add(new THREE.Vector3(-Math.sin(yaw) * 3, pitch * 2, -Math.cos(yaw) * 3)));
  rune.rotation.z += dt * 0.25;
  renderer.render(scene, camera);
}
animate();

document.querySelector('#start-button').addEventListener('click', () => {
  document.querySelector('.hero-copy').classList.add('dismissed');
  document.querySelector('.scene-label').classList.add('active');
});