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
      <div class="scene-label"><span>VILLAGE 01</span><b>はじまりの村</b></div>
      <div class="minimap" aria-label="周辺マップ"><div class="minimap-head"><span>WORLD MAP</span><b id="minimap-region">村エリア</b></div><canvas id="minimap-canvas" width="176" height="132"></canvas><div class="minimap-legend"><span>● 自分</span><span>◆ 敵</span><span>◇ 施設</span></div></div>
      <div id="scene" class="scene"></div><div id="boss-hud" class="boss-hud"><div class="boss-heading"><span id="boss-phase-label">PHASE 1 · ANCIENT GUARDIAN</span><b id="boss-hp-text">900 / 900</b></div><strong>古代結晶の守護者</strong><div class="boss-health-track"><i id="boss-hp-fill"></i></div></div><div id="combat-hud" class="combat-hud"><div class="combat-title">TRAINING FIELD</div><div>討伐 <b id="defeat-count">0</b> / 3</div><div class="combat-hint" id="combat-message">Jキーまたは攻撃ボタンで敵を攻撃</div><div class="player-health"><span>PLAYER HP</span><div class="health-track"><i id="player-hp-fill"></i></div><b id="player-hp-text">100 / 100</b></div><div class="player-mana"><span>MP</span><div class="mana-track"><i id="player-mp-fill"></i></div><b id="player-mp-text">100 / 100</b></div><div class="progress-panel"><div class="progress-top"><b id="level-label">LEVEL 1</b><span id="xp-label">EXP 0 / 100</span></div><div class="xp-track"><i id="xp-fill"></i></div><div class="stat-points" id="stat-points">強化ポイント：0</div><div class="stat-upgrades"><button id="stat-power">攻撃 +</button><button id="stat-vitality">体力 +</button><button id="stat-spirit">魔力 +</button></div><div class="stat-summary" id="stat-summary">攻撃 0 · 体力 0 · 魔力 0</div><div class="gear-panel"><b class="gear-title">装備</b><label>武器<select id="weapon-select"><option value="bronze">ブロンズソード · 通常</option><option value="storm">ストームブレード · レア</option><option value="arcane">アーケインロッド · エピック</option></select></label><label>防具<select id="armor-select"><option value="cloth">旅人の服 · 通常</option><option value="guardian">守護者の鎧 · レア</option><option value="mystic">神秘のローブ · エピック</option></select></label><div id="gear-bonus" class="gear-bonus">攻撃 ×1.00 / 魔法 ×1.00 / 防御 +0</div><div class="loot-panel"><b class="gear-title">所持アイテム</b><div id="loot-list" class="loot-list">まだアイテムを持っていない</div><div id="loot-notice" class="loot-notice">敵を倒してアイテムを集めよう</div><button id="inventory-open" class="inventory-open">インベントリを開く</button><button id="quest-open" class="inventory-open quest-open">クエスト一覧</button></div></div></div></div><section id="inventory-modal" class="inventory-modal"><div class="inventory-window"><header><div><small>ITEM STORAGE</small><h2>インベントリ</h2></div><button id="inventory-close" aria-label="閉じる">×</button></header><div id="inventory-items" class="inventory-items"></div></div></section>
<section id="quest-modal" class="inventory-modal"><div class="inventory-window quest-window"><header><div><small>ADVENTURE LOG</small><h2>クエスト</h2></div><button id="quest-close" aria-label="閉じる">×</button></header><div id="quest-list" class="quest-list"></div></div></section><div id="respawn-notice" class="respawn-notice">力尽きた… 回復中</div>
<div id="npc-prompt" class="npc-prompt">Eキーで話しかける</div>
<section id="dialogue-modal" class="dialogue-modal"><div class="dialogue-card"><div class="dialogue-kicker">FIELD NPC</div><h2 id="dialogue-name">旅の案内人</h2><p id="dialogue-text"></p><div id="dialogue-actions" class="dialogue-actions"></div><button id="dialogue-close" class="dialogue-close">閉じる</button></div></section>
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
      <div class="bottom-hint"><span class="key">WASD</span> 移動 <span class="key">SPACE</span> ジャンプ <span class="key">V</span> 視点切替 <span class="key">J</span> 攻撃 <span class="key">K / SHIFT</span> 回避 <span class="key">F</span> 受け流し <span class="key">Q</span> ロックオン <span class="key">1 / 2 / 3</span> 魔法</div><div class="spell-bar"><button id="spell-fire">1 炎弾</button><button id="spell-ice">2 氷槍</button><button id="spell-lightning">3 雷撃</button></div>
      <div class="mobile-controls" aria-hidden="true"><div class="joystick" id="joystick"><span id="stick-knob">●</span></div><div class="mobile-actions"><button id="mobile-camera">視点</button><button id="mobile-lock">ロック</button><button id="mobile-jump">跳ぶ</button><button id="mobile-attack">攻撃</button><button id="mobile-dodge">回避</button><button id="mobile-parry">受け流し</button><button id="mobile-talk">会話</button></div></div>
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

function createTownNpc(x,z,role,coatColor) {
  const npc=new THREE.Group();
  const coat=new THREE.MeshStandardMaterial({color:coatColor,roughness:0.78});
  const skin=new THREE.MeshStandardMaterial({color:'#e7c5a8',roughness:0.8});
  const hair=new THREE.MeshStandardMaterial({color:role==='案内人'?'#70513b':'#34404d',roughness:0.85});
  const body=new THREE.Mesh(new THREE.CapsuleGeometry(0.34,0.62,5,10),coat);
  body.position.y=1.05; body.castShadow=true; npc.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.27,16,12),skin);
  head.position.y=1.82; head.castShadow=true; npc.add(head);
  const hairCap=new THREE.Mesh(new THREE.SphereGeometry(0.285,16,10,0,Math.PI*2,0,Math.PI*.58),hair);
  hairCap.position.y=1.91; npc.add(hairCap);
  for(const side of [-1,1]) {
    const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.35,4,8),coat);
    arm.position.set(side*.4,1.12,0); arm.rotation.z=side*.12; npc.add(arm);
  }
  const marker=new THREE.Mesh(new THREE.OctahedronGeometry(.18),new THREE.MeshBasicMaterial({color:role==='案内人'?'#f4d477':'#8bd8e8'}));
  marker.position.y=2.55; npc.add(marker);
  npc.position.set(x,0,z); npc.userData={role,marker};
  scene.add(npc);
  return npc;
}

function createVillageBuilding(x,z,scale=1,wallColor='#c9b89a',roofColor='#5d6672') {
  const group=new THREE.Group();
  const wall=new THREE.Mesh(new THREE.BoxGeometry(4*scale,2.7*scale,3.4*scale),new THREE.MeshStandardMaterial({color:wallColor,roughness:.92}));
  wall.position.y=1.35*scale; wall.castShadow=true; wall.receiveShadow=true; group.add(wall);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(3.05*scale,1.65*scale,4),new THREE.MeshStandardMaterial({color:roofColor,roughness:.88}));
  roof.position.y=3.45*scale; roof.rotation.y=Math.PI/4; roof.castShadow=true; group.add(roof);
  const door=new THREE.Mesh(new THREE.BoxGeometry(.82*scale,1.65*scale,.12*scale),new THREE.MeshStandardMaterial({color:'#493b32',roughness:.9}));
  door.position.set(0,.82*scale,1.76*scale); group.add(door);
  for(const side of [-1,1]) {
    const windowMesh=new THREE.Mesh(new THREE.BoxGeometry(.62*scale,.72*scale,.1*scale),new THREE.MeshStandardMaterial({color:'#8fc5cf',emissive:'#315d68',emissiveIntensity:.25,roughness:.35}));
    windowMesh.position.set(side*1.18*scale,1.55*scale,1.76*scale); group.add(windowMesh);
  }
  group.position.set(x,0,z); scene.add(group); return group;
}
createVillageBuilding(-6.2,5.2,1.05,'#c9b89a','#596b78');
createVillageBuilding(6.4,6.8,.92,'#b9c8b2','#765b53');
createVillageBuilding(-7.8,11.5,.78,'#c5c0aa','#586c65');

const dungeonGate=new THREE.Group();
const stoneMat=new THREE.MeshStandardMaterial({color:'#66717b',roughness:.9});
for(const side of [-1,1]) {
  const pillar=new THREE.Mesh(new THREE.BoxGeometry(.8,4.2,.9),stoneMat);
  pillar.position.set(side*2,2.1,0); pillar.castShadow=true; dungeonGate.add(pillar);
}
const lintel=new THREE.Mesh(new THREE.BoxGeometry(4.8,.85,.95),stoneMat);
lintel.position.set(0,4.15,0); lintel.castShadow=true; dungeonGate.add(lintel);
const portal=new THREE.Mesh(new THREE.CircleGeometry(1.65,48),new THREE.MeshBasicMaterial({color:'#65d9e8',transparent:true,opacity:.38,side:THREE.DoubleSide,depthWrite:false}));
portal.position.set(0,2.15,-.12); dungeonGate.add(portal);
const portalRing=new THREE.Mesh(new THREE.TorusGeometry(1.72,.09,12,64),new THREE.MeshBasicMaterial({color:'#9cf4ff',transparent:true,opacity:.9}));
portalRing.position.set(0,2.15,-.08); dungeonGate.add(portalRing);
const gateLight=new THREE.PointLight('#66dff5',3.2,11); gateLight.position.set(0,2.1,1.1); dungeonGate.add(gateLight);

dungeonGate.position.set(0,0,-26); scene.add(dungeonGate);

// STEP 17: a sealed cave chamber connected to the village gate.
const caveFloor=new THREE.Mesh(new THREE.PlaneGeometry(22,22),new THREE.MeshStandardMaterial({color:'#343b46',roughness:1}));
caveFloor.rotation.x=-Math.PI/2; caveFloor.position.set(30,.035,0); caveFloor.receiveShadow=true; scene.add(caveFloor);
const caveWallMat=new THREE.MeshStandardMaterial({color:'#424b57',roughness:1});
function caveWall(x,y,z,w,h,d) {
  const wall=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),caveWallMat);
  wall.position.set(x,y,z); wall.castShadow=true; wall.receiveShadow=true; scene.add(wall); return wall;
}
caveWall(30,3.2,-11,22,6.4,.8); caveWall(30,3.2,11,22,6.4,.8);
caveWall(19,3.2,0,.8,6.4,22); caveWall(41,3.2,0,.8,6.4,22);
const caveCeiling=new THREE.Mesh(new THREE.BoxGeometry(22,.7,22),new THREE.MeshStandardMaterial({color:'#303640',roughness:1}));
caveCeiling.position.set(30,6.55,0); caveCeiling.receiveShadow=true; scene.add(caveCeiling);
const caveLight=new THREE.PointLight('#8c9cff',2.2,22); caveLight.position.set(30,4.8,0); scene.add(caveLight);
const caveGlow=new THREE.PointLight('#55d9d0',1.8,13); caveGlow.position.set(34,2.6,-5); scene.add(caveGlow);
const crystalMat=new THREE.MeshStandardMaterial({color:'#71d8dc',emissive:'#237e8b',emissiveIntensity:1.1,roughness:.22,metalness:.25});
for(const [x,z,h] of [[23,-6,2.1],[37,-7,2.8],[25,7,1.7],[36,6,2.3],[33,-2,1.35]]) {
  const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.65,0),crystalMat);
  crystal.scale.set(.65,h,.65); crystal.position.set(x,h*.7,z); crystal.rotation.z=.12; crystal.castShadow=true; scene.add(crystal);
}
const caveExit=new THREE.Group();
const exitRing=new THREE.Mesh(new THREE.TorusGeometry(1.55,.1,12,48),new THREE.MeshBasicMaterial({color:'#9cf4ff',transparent:true,opacity:.95}));
exitRing.position.set(0,2,0); caveExit.add(exitRing);
const exitDisk=new THREE.Mesh(new THREE.CircleGeometry(1.48,40),new THREE.MeshBasicMaterial({color:'#65d9e8',transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false}));
exitDisk.position.z=-.03; exitDisk.position.y=2; caveExit.add(exitDisk);
caveExit.position.set(30,0,9.8); scene.add(caveExit);


function createCaveBoss() {
  const boss=new THREE.Group();
  const stone=new THREE.MeshStandardMaterial({color:'#354454',roughness:.82,metalness:.18});
  const coreMat=new THREE.MeshStandardMaterial({color:'#6ce7dc',emissive:'#24a99f',emissiveIntensity:2.1,roughness:.22});
  const torso=new THREE.Mesh(new THREE.DodecahedronGeometry(1.05,1),stone);
  torso.position.y=2.15; torso.scale.set(1.05,1.2,.78); torso.castShadow=true; boss.add(torso);
  const head=new THREE.Mesh(new THREE.IcosahedronGeometry(.72,1),stone);
  head.position.set(0,3.55,.12); head.castShadow=true; boss.add(head);
  const core=new THREE.Mesh(new THREE.OctahedronGeometry(.42,1),coreMat);
  core.position.set(0,2.3,.78); boss.add(core);
  for(const side of [-1,1]) {
    const shoulder=new THREE.Mesh(new THREE.DodecahedronGeometry(.68,0),stone);
    shoulder.position.set(side*1.25,2.55,0); shoulder.castShadow=true; boss.add(shoulder);
    const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.9,4,8),stone);
    arm.position.set(side*1.48,1.55,.02); arm.rotation.z=side*-.16; arm.castShadow=true; boss.add(arm);
    const horn=new THREE.Mesh(new THREE.ConeGeometry(.22,.95,7),stone);
    horn.position.set(side*.48,4.18,.03); horn.rotation.z=side*-.28; horn.castShadow=true; boss.add(horn);
    const eye=new THREE.Mesh(new THREE.SphereGeometry(.105,12,10),new THREE.MeshBasicMaterial({color:'#a9fff2'}));
    eye.position.set(side*.27,3.58,.72); boss.add(eye);
  }
  const backSpikes=new THREE.Mesh(new THREE.ConeGeometry(.65,1.5,7),stone);
  backSpikes.position.set(0,3.05,-.72); backSpikes.rotation.x=-.55; boss.add(backSpikes);
  const barBack=new THREE.Mesh(new THREE.BoxGeometry(1.8,.13,.07),new THREE.MeshBasicMaterial({color:'#17222c'}));
  barBack.position.y=4.55; boss.add(barBack);
  const barFill=new THREE.Mesh(new THREE.BoxGeometry(1.72,.085,.08),new THREE.MeshBasicMaterial({color:'#67e4d5'}));
  barFill.position.set(0,4.55,.045); boss.add(barFill);
  boss.scale.setScalar(1.35);
  boss.position.set(30,0,-7.3);
  boss.userData={hp:900,maxHp:900,alive:true,body:torso,head,barFill,hitFlash:0,phase:0,attackCooldown:2.2,windup:0,frozenTime:0,burnTime:0,burnTick:0,knockback:new THREE.Vector3(),flashColor:'#b5fff4',isBoss:true,core,bossPhase:1,attackPattern:0};
  scene.add(boss); attachEnemyAnimationRig(boss,torso,head); enemies.push(boss); return boss;
}

function createCaveEnemy(x,z,index) {
  const enemy=new THREE.Group();
  const hide=new THREE.MeshStandardMaterial({color:'#43516a',roughness:.62,metalness:.12});
  const body=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.7,5,10),hide);
  body.position.y=1; body.castShadow=true; enemy.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),hide.clone());
  head.position.y=1.78; head.castShadow=true; enemy.add(head);
  const eyeMat=new THREE.MeshBasicMaterial({color:'#65f2e0'});
  for(const side of [-1,1]) {
    const eye=new THREE.Mesh(new THREE.SphereGeometry(.065,10,8),eyeMat);
    eye.position.set(side*.14,1.82,.29); enemy.add(eye);
  }
  const barBack=new THREE.Mesh(new THREE.BoxGeometry(.9,.09,.06),new THREE.MeshBasicMaterial({color:'#222b35'}));
  barBack.position.y=2.35; enemy.add(barBack);
  const barFill=new THREE.Mesh(new THREE.BoxGeometry(.86,.055,.07),new THREE.MeshBasicMaterial({color:'#64d8ca'}));
  barFill.position.set(0,2.35,.04); enemy.add(barFill);
  enemy.position.set(x,0,z);
  enemy.userData={hp:125,maxHp:125,alive:true,body,head,barFill,hitFlash:0,phase:index*1.3,attackCooldown:1+index*.4,windup:0,frozenTime:0,burnTime:0,burnTick:0,knockback:new THREE.Vector3(),flashColor:'#b0fff0'};
  scene.add(enemy); attachEnemyAnimationRig(enemy,body,head); enemies.push(enemy); return enemy;
}



const questGuide=createTownNpc(-1.9,-1.9,'案内人','#557b9e');
const traderNpc=createTownNpc(2.0,-1.9,'商人','#8a6b9b');


const path = new THREE.Mesh(
  new THREE.PlaneGeometry(3.2, 42),
  new THREE.MeshStandardMaterial({ color: '#a18a69', roughness: 1 })
);
path.rotation.x = -Math.PI / 2;
path.position.set(0, 0.025, -7);
scene.add(path);

let cameraShake=0,cameraPulse=0,spellFlash=0,spellFlashColor='#ffffff';
const spellFlashLayer=document.createElement('div');
spellFlashLayer.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:5;opacity:0;mix-blend-mode:screen;transition:none;';
sceneRoot.style.position='relative';sceneRoot.appendChild(spellFlashLayer);
const player = new THREE.Group();
let castVisualTime=0;
let castVisualColor='#ff854c';
const castingEffect=new THREE.Group();
castingEffect.visible=false;
const castingCore=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.95}));
castingEffect.add(castingCore);
const castingAura=new THREE.Mesh(new THREE.SphereGeometry(.32,16,12),new THREE.MeshBasicMaterial({color:'#ff854c',transparent:true,opacity:.24,blending:THREE.AdditiveBlending,depthWrite:false}));
castingEffect.add(castingAura);
const castingRings=[];
for(let n=0;n<3;n++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.22+n*.075,.014,6,28),new THREE.MeshBasicMaterial({color:'#ff854c',transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));ring.rotation.set(n*.9,n*.65,n*.4);castingEffect.add(ring);castingRings.push(ring);}
player.add(castingEffect);
const bodyMat = new THREE.MeshStandardMaterial({ color: '#d9e4ec', roughness: 0.62, metalness: 0.08 });
const darkMat = new THREE.MeshStandardMaterial({ color: '#29384a', roughness: 0.7 });
const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.78, 5, 10), bodyMat);
torso.position.y = 1.25;
torso.castShadow = true;
player.add(torso);
const faceMat = new THREE.MeshStandardMaterial({ color: '#f0d2bd', roughness: 0.7 });
const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 20, 16), faceMat);
head.position.y = 2.05;
head.castShadow = true;
player.add(head);
const hair = new THREE.Mesh(new THREE.SphereGeometry(0.325, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), darkMat);

hair.position.y = 2.13;
player.add(hair);
const eyeWhiteMat=new THREE.MeshStandardMaterial({color:'#f7f5ef',roughness:.35});
const irisMat=new THREE.MeshStandardMaterial({color:'#4f8fc1',roughness:.3,metalness:.12});
const eyes=[];
for(const side of [-1,1]){
  const eye=new THREE.Mesh(new THREE.SphereGeometry(.068,14,12),eyeWhiteMat);
  eye.position.set(side*.115,2.075,.276); eye.scale.set(1,.78,.48); player.add(eye);
  const iris=new THREE.Mesh(new THREE.SphereGeometry(.036,12,10),irisMat);
  iris.position.set(side*.115,2.075,.307); iris.scale.z=.45; player.add(iris); eyes.push(iris);
}
const browMat=new THREE.MeshStandardMaterial({color:'#49372f',roughness:.8});
const brows=[];
for(const side of [-1,1]){
  const brow=new THREE.Mesh(new THREE.CapsuleGeometry(.018,.105,3,7),browMat);
  brow.position.set(side*.115,2.17,.292);
  brow.rotation.z=side*-.08;
  player.add(brow); brows.push(brow);
}
const mouthMat=new THREE.MeshStandardMaterial({color:'#985d60',roughness:.75});
const mouth=new THREE.Mesh(new THREE.SphereGeometry(.025,12,8),mouthMat);
mouth.position.set(0,1.965,.302); mouth.scale.set(1.8,.55,.35); player.add(mouth);
const hairStyles={short:new THREE.Group(),spiky:new THREE.Group(),long:new THREE.Group()};
const hairMat=darkMat;
const spikePositions=[[-.18,2.34,.02],[0,2.4,.02],[.18,2.34,.02],[-.08,2.38,.13],[.1,2.38,.13]];
for(const [x,y,z] of spikePositions){
  const spike=new THREE.Mesh(new THREE.ConeGeometry(.12,.32,7),hairMat);
  spike.position.set(x,y,z); spike.rotation.z=(x||.01)*-.8; hairStyles.spiky.add(spike);
}
const backHair=new THREE.Mesh(new THREE.SphereGeometry(.31,14,12),hairMat);
backHair.position.set(0,1.94,-.13); backHair.scale.set(1,1.35,.75); hairStyles.long.add(backHair);
for(const side of [-1,1]){
  const lock=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.48,4,8),hairMat);
  lock.position.set(side*.25,1.92,.02); lock.rotation.z=side*-.08; hairStyles.long.add(lock);
}
player.add(hairStyles.spiky,hairStyles.long);
function applyHairStyle(style){
  hair.visible=style==='short';
  hairStyles.spiky.visible=style==='spiky';
  hairStyles.long.visible=style==='long';
}

// Articulated character rig: shoulder, elbow, hip and knee pivots.
const armPivots = [];
const forearmPivots = [];
const legPivots = [];
const lowerLegPivots = [];
const limbMat = new THREE.MeshStandardMaterial({ color: '#34465a', roughness: 0.72 });
function makeLimb(parent, material, radius, length, yOffset) {
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 5, 10), material);
  mesh.position.y = yOffset;
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}
for (const side of [-1, 1]) {
  const shoulder = new THREE.Group();
  shoulder.position.set(side * 0.48, 1.68, 0);
  player.add(shoulder);
  makeLimb(shoulder, bodyMat, 0.16, 0.34, -0.23);
  const elbow = new THREE.Group();
  elbow.position.y = -0.48;
  shoulder.add(elbow);
  makeLimb(elbow, limbMat, 0.125, 0.3, -0.2);
  armPivots.push(shoulder);
  forearmPivots.push(elbow);

  const hip = new THREE.Group();
  hip.position.set(side * 0.22, 0.78, 0);
  player.add(hip);
  makeLimb(hip, limbMat, 0.145, 0.3, -0.22);
  const knee = new THREE.Group();
  knee.position.y = -0.45;
  hip.add(knee);
  makeLimb(knee, darkMat, 0.12, 0.28, -0.18);
  legPivots.push(hip);
  lowerLegPivots.push(knee);
}
// Starter sword attached to the right hand.
const sword = new THREE.Group();
const swordMetal = new THREE.MeshStandardMaterial({ color: '#c9e8f2', metalness: 0.82, roughness: 0.2, emissive: '#254b60', emissiveIntensity: 0.25 });
const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.34, 8), new THREE.MeshStandardMaterial({ color: '#76523b', roughness: 0.8 }));
grip.rotation.z = Math.PI / 2; grip.position.set(0, -0.43, 0.02); sword.add(grip);
const guard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.075, 0.12), new THREE.MeshStandardMaterial({ color: '#c5a66a', metalness: 0.7, roughness: 0.3 }));
guard.position.set(0, -0.24, 0.02); sword.add(guard);
const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.95, 0.055), swordMetal);
blade.position.set(0, 0.27, 0.02); sword.add(blade);
const tip = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.28, 4), swordMetal);
tip.position.set(0, 0.87, 0.02); tip.rotation.y = Math.PI / 4; sword.add(tip);
sword.position.set(0, -0.48, 0.04);
forearmPivots[1].add(sword);

const weaponStyleGroup=new THREE.Group();
const rodMat=new THREE.MeshStandardMaterial({color:'#8b75c9',metalness:.55,roughness:.25,emissive:'#51418d',emissiveIntensity:.65});
const rodShaft=new THREE.Mesh(new THREE.CylinderGeometry(.055,.075,1.15,10),new THREE.MeshStandardMaterial({color:'#8b6a4b',roughness:.5}));
rodShaft.position.y=.08; weaponStyleGroup.add(rodShaft);
const rodHead=new THREE.Mesh(new THREE.OctahedronGeometry(.24,1),rodMat);
rodHead.position.y=.78; weaponStyleGroup.add(rodHead);
const rodRing=new THREE.Mesh(new THREE.TorusGeometry(.29,.035,8,24),new THREE.MeshStandardMaterial({color:'#b9a3ff',metalness:.7,emissive:'#7863cb',emissiveIntensity:.7}));
rodRing.position.y=.78; weaponStyleGroup.add(rodRing);
weaponStyleGroup.position.set(0,-.48,.04);
weaponStyleGroup.rotation.z=-.12;
forearmPivots[1].add(weaponStyleGroup);
const armorVisuals={
  guardian:new THREE.Group(),
  mystic:new THREE.Group()
};
const guardianMat=new THREE.MeshStandardMaterial({color:'#607b91',metalness:.72,roughness:.3});
const goldTrim=new THREE.MeshStandardMaterial({color:'#d7bd7c',metalness:.8,roughness:.25});
const mysticMat=new THREE.MeshStandardMaterial({color:'#8064ad',metalness:.22,roughness:.48,emissive:'#38275f',emissiveIntensity:.22});
const chestPlate=new THREE.Mesh(new THREE.CapsuleGeometry(.43,.72,5,10),guardianMat);
chestPlate.position.y=1.27; chestPlate.scale.set(1.12,1.02,1.1); armorVisuals.guardian.add(chestPlate);
for(const side of [-1,1]){
  const pad=new THREE.Mesh(new THREE.SphereGeometry(.25,14,12),guardianMat);
  pad.position.set(side*.48,1.7,0); pad.scale.set(1.25,.8,1.1); armorVisuals.guardian.add(pad);
  const trim=new THREE.Mesh(new THREE.BoxGeometry(.48,.055,.12),goldTrim);
  trim.position.set(side*.48,1.56,.16); armorVisuals.guardian.add(trim);
}
const robeMantle=new THREE.Mesh(new THREE.ConeGeometry(.62,.9,8,1,true),mysticMat);
robeMantle.position.y=.82; robeMantle.rotation.x=Math.PI; armorVisuals.mystic.add(robeMantle);
const robeShoulders=new THREE.Mesh(new THREE.SphereGeometry(.53,14,10),mysticMat);
robeShoulders.position.y=1.62; robeShoulders.scale.set(1.2,.55,.8); armorVisuals.mystic.add(robeShoulders);
const mysticEmblem=new THREE.Mesh(new THREE.OctahedronGeometry(.16,1),new THREE.MeshStandardMaterial({color:'#d8c4ff',emissive:'#a17bff',emissiveIntensity:1.2}));
mysticEmblem.position.set(0,1.35,.43); armorVisuals.mystic.add(mysticEmblem);
player.add(armorVisuals.guardian,armorVisuals.mystic);

// STEP 26: modular helmet, gloves and boots cosmetics.
const cosmeticGear={helmet:new THREE.Group(),gloves:new THREE.Group(),boots:new THREE.Group()};
const ironGearMat=new THREE.MeshStandardMaterial({color:'#8499aa',metalness:.78,roughness:.28});
const leatherGearMat=new THREE.MeshStandardMaterial({color:'#60483b',roughness:.82});
const cyanGearMat=new THREE.MeshStandardMaterial({color:'#83e8e2',emissive:'#2b9997',emissiveIntensity:.8,metalness:.35});
const ironCap=new THREE.Mesh(new THREE.SphereGeometry(.335,18,12,0,Math.PI*2,0,Math.PI*.56),ironGearMat);
ironCap.position.y=2.12; cosmeticGear.helmet.add(ironCap);
const helmetRidge=new THREE.Mesh(new THREE.BoxGeometry(.09,.28,.12),goldTrim);
helmetRidge.position.set(0,2.39,.02); cosmeticGear.helmet.add(helmetRidge);
const circletRing=new THREE.Mesh(new THREE.TorusGeometry(.29,.035,8,36),goldTrim);
circletRing.position.set(0,2.16,0); circletRing.rotation.x=Math.PI/2; cosmeticGear.helmet.add(circletRing);
const circletGem=new THREE.Mesh(new THREE.OctahedronGeometry(.085,1),cyanGearMat);
circletGem.position.set(0,2.34,.275); cosmeticGear.helmet.add(circletGem);
for(const side of [-1,1]){
  const glove=new THREE.Mesh(new THREE.SphereGeometry(.145,12,10),leatherGearMat);
  glove.position.set(side*.56,1.13,.02); cosmeticGear.gloves.add(glove);
  const gloveCuff=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.13,12),goldTrim);
  gloveCuff.position.set(side*.56,1.27,.02); cosmeticGear.gloves.add(gloveCuff);
  const boot=new THREE.Mesh(new THREE.CapsuleGeometry(.145,.28,4,8),leatherGearMat);
  boot.position.set(side*.22,.19,.055); boot.scale.set(1,1,.9); cosmeticGear.boots.add(boot);
  const bootTrim=new THREE.Mesh(new THREE.TorusGeometry(.14,.025,6,14),cyanGearMat);
  bootTrim.position.set(side*.22,.31,.055); bootTrim.rotation.x=Math.PI/2; cosmeticGear.boots.add(bootTrim);
}
player.add(cosmeticGear.helmet,cosmeticGear.gloves,cosmeticGear.boots);
const cosmeticSelections={helmet:'none',gloves:'none',boots:'none'};
function applyCosmeticGear(){
  cosmeticGear.helmet.visible=cosmeticSelections.helmet!=='none';
  cosmeticGear.gloves.visible=cosmeticSelections.gloves!=='none';
  cosmeticGear.boots.visible=cosmeticSelections.boots!=='none';
  const isCirclet=cosmeticSelections.helmet==='circlet';
  ironCap.visible=!isCirclet; helmetRidge.visible=!isCirclet;
  circletRing.visible=isCirclet; circletGem.visible=isCirclet;
  const isIron=cosmeticSelections.gloves==='iron'||cosmeticSelections.boots==='iron';
  leatherGearMat.color.set(isIron?'#8499aa':'#60483b');
  leatherGearMat.metalness=isIron?.72:0;
}
function applyEquipmentAppearance(){
  sword.visible=equippedWeapon!=='arcane';
  weaponStyleGroup.visible=equippedWeapon==='arcane';
  if(equippedWeapon==='storm'){
    swordMetal.color.set('#83d9f2'); swordMetal.emissive.set('#2585bb'); swordMetal.emissiveIntensity=.9;
    guard.material.color.set('#82dff0');
    tip.material=swordMetal;
  } else {
    swordMetal.color.set('#c9e8f2'); swordMetal.emissive.set('#254b60'); swordMetal.emissiveIntensity=.25;
    guard.material.color.set('#c5a66a');
  }
  armorVisuals.guardian.visible=equippedArmor==='guardian';
  armorVisuals.mystic.visible=equippedArmor==='mystic';
  bodyMat.color.set(equippedArmor==='mystic'?'#bba6dc':'#d9e4ec');
  limbMat.color.set(equippedArmor==='guardian'?'#71889b':'#34465a');
  applyCosmeticGear();
}

const slashEffect = new THREE.Mesh(
  new THREE.TorusGeometry(1.05, 0.055, 8, 32, Math.PI * 0.9),
  new THREE.MeshBasicMaterial({ color: '#9beaff', transparent: true, opacity: 0, depthWrite: false })
);
slashEffect.rotation.set(Math.PI / 2, 0, -0.45);
slashEffect.position.y = 1.15;
slashEffect.visible = false;
player.add(slashEffect);
let attackTime = 0;
let attackCooldown = 0;
let comboStep = 0;
let comboBuffer = 0;
let comboQueued = false;
let dodgeTime = 0;
let dodgeCooldown = 0;
let parryTime = 0;
let parryCooldown = 0;
const dodgeDirection = new THREE.Vector3();
let dodgeTrailClock=0;
let dodgeAfterimages=[];
const dodgeGroundRing=new THREE.Mesh(new THREE.TorusGeometry(.72,.035,7,36),new THREE.MeshBasicMaterial({color:'#9ce9d7',transparent:true,opacity:0,depthWrite:false}));
dodgeGroundRing.rotation.x=-Math.PI/2;
dodgeGroundRing.position.y=.055;
player.add(dodgeGroundRing);
const landingEffects=[];
function spawnLandingEffect(strength=1){
  const group=new THREE.Group();
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.48,.035,7,36),new THREE.MeshBasicMaterial({color:'#d8e8c8',transparent:true,opacity:.82,depthWrite:false}));
  ring.rotation.x=-Math.PI/2; ring.position.y=.07; group.add(ring);
  const dust=[];
  for(let i=0;i<9;i++){
    const angle=i/9*Math.PI*2;
    const particle=new THREE.Mesh(new THREE.SphereGeometry(.075+Math.random()*.045,7,6),new THREE.MeshBasicMaterial({color:i%2?'#c5b99b':'#e2d5b7',transparent:true,opacity:.68,depthWrite:false}));
    particle.position.set(Math.cos(angle)*.35,.12,Math.sin(angle)*.35);
    group.add(particle); dust.push({mesh:particle,angle,speed:1.5+Math.random()*1.5,up:.7+Math.random()*.9});
  }
  group.position.copy(player.position); group.scale.setScalar(strength); scene.add(group);
  landingEffects.push({group,ring,dust,life:.58,maxLife:.58,strength});
}
function spawnDodgeAfterimage(){
  const ghost=new THREE.Group();
  const mat=new THREE.MeshBasicMaterial({color:'#9ce9d7',transparent:true,opacity:.28,depthWrite:false});
  const ghostBody=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.78,5,10),mat);
  ghostBody.position.y=1.25; ghost.add(ghostBody);
  const ghostHead=new THREE.Mesh(new THREE.SphereGeometry(.31,14,10),mat);
  ghostHead.position.y=2.05; ghost.add(ghostHead);
  ghost.position.copy(player.position); ghost.rotation.copy(player.rotation); scene.add(ghost);
  dodgeAfterimages.push({group:ghost,life:.22,maxLife:.22});
}

function triggerDodge() {
  if (dodgeCooldown > 0 || respawnTimer > 0) return;
  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  dodgeDirection.set(0, 0, 0).addScaledVector(right, virtualX).addScaledVector(forward, -virtualY);
  if (dodgeDirection.lengthSq() < 0.01) dodgeDirection.set(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y));
  dodgeDirection.normalize();
  dodgeTime = 0.24;
  dodgeCooldown = 0.9;
  dodgeTrailClock=0;
  cameraShake=Math.max(cameraShake,.18);
  cameraPulse=Math.max(cameraPulse,1.5);
}
function beginComboStrike(step) {
  comboStep = step;
  attackTime = 0.48;
  attackCooldown = 0.12;
  comboBuffer = 0.62;
  attackHitDone = false;
  comboQueued = false;
  slashEffect.visible = true;
  slashEffect.material.opacity = 0.95;
  slashEffect.material.color.set(['#9beaff','#f5d58b','#d5a4ff'][step-1]);
}
function triggerAttack() {
  if (respawnTimer > 0 || dodgeTime > 0) return;
  if (attackTime > 0) {
    if (comboBuffer > 0 && comboStep < 3) comboQueued = true;
    return;
  }
  if (attackCooldown > 0) return;
  const nextStep = comboBuffer > 0 ? Math.min(3,comboStep+1) : 1;
  beginComboStrike(nextStep);
}



let playerMp = 100;
const maxPlayerMp = 100;
const activeSpells = [];
const spellSpecs = {
  fire: { name: '炎弾', color: '#ff854c', cost: 22, damage: 48, speed: 10, radius: 1.65, cooldown: 0.65 },
  ice: { name: '氷槍', color: '#80dfff', cost: 18, damage: 34, speed: 17, radius: 1.15, cooldown: 0.42 },
  lightning: { name: '雷撃', color: '#d5a4ff', cost: 30, damage: 62, speed: 24, radius: 2.0, cooldown: 1.0 }
};
const spellCooldowns = { fire: 0, ice: 0, lightning: 0 };
function updateMana() {
  document.querySelector('#player-mp-fill').style.width = `${playerMp / playerMaxMp * 100}%`;
  document.querySelector('#player-mp-text').textContent = `${Math.floor(playerMp)} / ${playerMaxMp}`;
}
function castSpell(type) {
  const spec=spellSpecs[type];
  if(!spec || spellCooldowns[type]>0 || playerMp<spec.cost || respawnTimer>0) return;
  playerMp-=spec.cost; spellCooldowns[type]=spec.cooldown; updateMana();
  castVisualTime=.34; castVisualColor=spec.color; castingEffect.visible=true;
  cameraShake=Math.max(cameraShake,type==='fire'?.22:type==='lightning'?.18:.12);
  cameraPulse=Math.max(cameraPulse,type==='fire'?5:type==='lightning'?3.5:2.5);
  spellFlash=Math.max(spellFlash,type==='fire'?.22:type==='lightning'?.18:.14);spellFlashColor=spec.color;
  castingAura.material.color.set(spec.color); castingRings.forEach(r=>r.material.color.set(spec.color));
  castingEffect.position.set(.68,1.08,.38); castingEffect.scale.setScalar(.65);
  const target=lockedTarget?.userData.alive?lockedTarget:enemies.filter(e=>e.userData.alive && (currentRegion==='dungeon'?e.position.x>20:e.position.x<20)).sort((a,b)=>a.position.distanceToSquared(player.position)-b.position.distanceToSquared(player.position))[0];
  const origin=player.localToWorld(new THREE.Vector3(.68,1.08,.38));
  const direction=target?target.position.clone().add(new THREE.Vector3(0,1,0)).sub(origin).normalize():new THREE.Vector3(Math.sin(player.rotation.y),0,Math.cos(player.rotation.y));
  const group=new THREE.Group(); group.position.copy(origin).addScaledVector(direction,.8);
  const glow=new THREE.MeshBasicMaterial({color:spec.color,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false});
  const coreMat=new THREE.MeshBasicMaterial({color:type==='fire'?'#fff0b0':type==='ice'?'#e9fbff':'#ffffff'});
  if(type==='fire'){
    const core=new THREE.Mesh(new THREE.SphereGeometry(.24,16,12),coreMat); group.add(core);
    const shell=new THREE.Mesh(new THREE.SphereGeometry(.42,16,12),glow); group.add(shell);
    for(let j=0;j<3;j++){const flame=new THREE.Mesh(new THREE.ConeGeometry(.14,.48,8),new THREE.MeshBasicMaterial({color:j===0?'#ffdc72':'#ff653d',transparent:true,opacity:.82,blending:THREE.AdditiveBlending,depthWrite:false}));flame.rotation.x=Math.PI;flame.position.set((j-1)*.13,-.22,0);group.add(flame);}
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.48,.025,6,24),new THREE.MeshBasicMaterial({color:'#ffd27a',transparent:true,opacity:.8}));ring.rotation.x=Math.PI/2;group.add(ring);
  }else if(type==='ice'){
    const shard=new THREE.Mesh(new THREE.OctahedronGeometry(.38,0),new THREE.MeshBasicMaterial({color:'#b9f5ff',transparent:true,opacity:.95,metalness:.1}));shard.scale.set(.72,1.55,.72);group.add(shard);
    const aura=new THREE.Mesh(new THREE.IcosahedronGeometry(.5,1),glow);group.add(aura);
    for(let j=0;j<2;j++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.5+j*.12,.018,6,28),new THREE.MeshBasicMaterial({color:'#b8f4ff',transparent:true,opacity:.72}));ring.rotation.set(j*.8,0,j*.55);group.add(ring);}
  }else{
    const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.23,1),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:1}));group.add(core);
    const aura=new THREE.Mesh(new THREE.SphereGeometry(.48,12,10),glow);group.add(aura);
    for(let j=0;j<3;j++){const arc=new THREE.Mesh(new THREE.TorusGeometry(.38+j*.1,.018,5,20),new THREE.MeshBasicMaterial({color:j===1?'#ffffff':'#c6a0ff',transparent:true,opacity:.9,blending:THREE.AdditiveBlending}));arc.rotation.set(j*.9,j*1.1,j*.65);group.add(arc);}
  }
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),direction);
  scene.add(group);
  activeSpells.push({mesh:group,direction,spec,life:1.8,type,age:0});
  addImpactBurst(origin,spec.color,.72);
  const launchRing=new THREE.Mesh(new THREE.TorusGeometry(.32,.035,7,28),new THREE.MeshBasicMaterial({color:spec.color,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));
  launchRing.position.copy(origin); launchRing.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),direction); scene.add(launchRing);
  const ringStart=clock.elapsedTime;
  const animateLaunch=()=>{const t=(clock.elapsedTime-ringStart)/.24;if(t>=1){scene.remove(launchRing);launchRing.geometry.dispose();launchRing.material.dispose();return;}launchRing.scale.setScalar(1+t*2.8);launchRing.material.opacity=.9*(1-t);requestAnimationFrame(animateLaunch);};
  requestAnimationFrame(animateLaunch);
  document.querySelector('#combat-message').textContent=`${spec.name}！`;
}

const lootItems = {
  bronze: { type:'weapon', name:'ブロンズソード', rarity:'通常', color:'#c7a77b', detail:'扱いやすい基本の剣' },
  storm: { type:'weapon', name:'ストームブレード', rarity:'レア', color:'#75c9ff', detail:'物理攻撃が強化される' },
  arcane: { type:'weapon', name:'アーケインロッド', rarity:'エピック', color:'#c59aff', detail:'魔法の威力が大きく上がる' },
  cloth: { type:'armor', name:'旅人の服', rarity:'通常', color:'#b8c4a4', detail:'軽く動きやすい服' },
  guardian: { type:'armor', name:'守護者の鎧', rarity:'レア', color:'#75c9ff', detail:'受けるダメージを軽減する' },
  mystic: { type:'armor', name:'神秘のローブ', rarity:'エピック', color:'#c59aff', detail:'魔力を高めるローブ' },
  potion: { type:'consumable', name:'ヒールポーション', rarity:'通常', color:'#ff718c', detail:'HPを45回復する' }
};
const inventory = { bronze:1, cloth:1 };
const worldDrops = [];
function equipItem(id) {
  if(!inventory[id]) return;
  const item=lootItems[id];
  if(item.type==='weapon') equippedWeapon=id;
  else if(item.type==='armor') equippedArmor=id;
  else return;
  updateEquipment(); updateLootUI(item.name+'を装備した！');
  document.querySelector('#weapon-select').value=equippedWeapon;
  document.querySelector('#armor-select').value=equippedArmor;
}
function useItem(id) {
  if(!inventory[id] || lootItems[id].type!=='consumable') return;
  if(playerHp>=playerMaxHp){updateLootUI('HPはすでに最大だよ');return;}
  inventory[id]--;
  playerHp=Math.min(playerMaxHp,playerHp+45);
  updatePlayerHealth(); updateLootUI('ヒールポーションを使ってHPを回復！');
}
const questData = [
  {id:'first_hunt',title:'最初の討伐',kind:'kill',goal:2,reward:80,description:'モンスターを2体倒そう',type:'メイン'},
  {id:'gather',title:'素材の回収',kind:'pickup',goal:1,reward:60,description:'ドロップアイテムを1個拾おう',type:'サブ'},
  {id:'field_clear',title:'フィールドの脅威',kind:'kill',goal:3,reward:150,description:'モンスターを3体倒そう',type:'サブ'}
];
const questState = Object.fromEntries(questData.map(q=>[q.id,{accepted:false,progress:0,completed:false}]));
function updateQuestProgress(kind,amount=1) {
  for(const quest of questData) {
    const state=questState[quest.id];
    if(!state.accepted||state.completed||quest.kind!==kind) continue;
    state.progress=Math.min(quest.goal,state.progress+amount);
    if(state.progress>=quest.goal) {
      state.completed=true;
      gainExperience(quest.reward);
      if(quest.id==='gather') inventory.potion=(inventory.potion||0)+1;
      document.querySelector('#combat-message').textContent=`クエスト達成！ ${quest.title}（EXP +${quest.reward}）`;
    }
  }
  renderQuests();
  updateLootUI();
}
let nearbyNpc=null;
let nearbyGate=false;
let nearbyExit=false;
let currentRegion='village';
let dialogueOpen=false;
function openNpcDialogue(npc) {
  if(!npc)return;
  dialogueOpen=true;
  const guide=npc.userData.role==='案内人';
  document.querySelector('#dialogue-name').textContent=guide?'旅の案内人 リオ':'旅商人 ノア';
  document.querySelector('#dialogue-text').textContent=guide
    ?'ようこそ、冒険者。草原の魔物が活発になっているんだ。まずは討伐の依頼を受けてみないか？'
    :'旅の品を集めているところだよ。今は準備中だけど、いつか装備や道具を交換できるようにするね。';
  const actions=document.querySelector('#dialogue-actions');
  actions.innerHTML=guide
    ?'<button data-npc-quest="first_hunt">討伐依頼を受ける</button><button data-npc-quest="gather">素材回収の依頼を受ける</button>'
    :'<span class="dialogue-note">商店は準備中</span>';
  actions.querySelectorAll('[data-npc-quest]').forEach(button=>button.addEventListener('click',()=>{
    const id=button.dataset.npcQuest;
    questState[id].accepted=true;
    renderQuests();
    document.querySelector('#combat-message').textContent=questData.find(q=>q.id===id).title+'を受注した！';
    document.querySelector('#dialogue-text').textContent='依頼を引き受けてくれて助かるよ。達成状況はクエスト一覧から確認できるよ。';
    actions.innerHTML='<button id="npc-open-quests">クエスト一覧を見る</button>';
    document.querySelector('#npc-open-quests').addEventListener('click',()=>{
      document.querySelector('#dialogue-modal').classList.remove('visible');dialogueOpen=false;
      renderQuests();document.querySelector('#quest-modal').classList.add('visible');
    });
  }));
  document.querySelector('#dialogue-modal').classList.add('visible');
}
function closeNpcDialogue() {
  dialogueOpen=false;
  document.querySelector('#dialogue-modal').classList.remove('visible');
}
function interactWithNpc() {
  if(dialogueOpen) return;
  if(nearbyNpc) { openNpcDialogue(nearbyNpc); return; }
  if(nearbyGate) { resetDungeonEncounter(); currentRegion='dungeon'; player.position.set(30,0,4.5); velocity.set(0,0,0); document.querySelector('#combat-message').textContent='古代洞窟に入った！守護者が再び目覚める…'; scene.background.set('#202a3b'); scene.fog.color.set('#202a3b'); document.querySelector('.scene-label span').textContent='DUNGEON 01'; document.querySelector('.scene-label b').textContent='古代結晶の洞窟'; return; }
  if(nearbyExit) { currentRegion='village'; player.position.set(0,0,-21.5); velocity.set(0,0,0); document.querySelector('#combat-message').textContent='村へ戻った'; scene.background.set('#9ab7c4'); scene.fog.color.set('#9ab7c4'); document.querySelector('.scene-label span').textContent='VILLAGE 01'; document.querySelector('.scene-label b').textContent='はじまりの村'; }
}
function renderQuests() {
  const root=document.querySelector('#quest-list');
  root.innerHTML=questData.map(q=>{
    const st=questState[q.id];
    const action=st.completed?'<span class="quest-status done">達成！</span>':st.accepted?'<span class="quest-status active">進行中</span>':'<button data-accept="'+q.id+'">受注する</button>';
    const progress=st.accepted?`<div class="quest-progress"><span style="width:${st.progress/q.goal*100}%"></span></div><small>${st.progress} / ${q.goal}</small>`:'';
    return `<article class="quest-card"><div class="quest-card-top"><span class="quest-type">${q.type}</span>${action}</div><b>${q.title}</b><p>${q.description}</p><small>報酬：EXP ${q.reward}${q.id==='gather'?' + ヒールポーション':''}</small>${progress}</article>`;
  }).join('');
  root.querySelectorAll('[data-accept]').forEach(button=>button.addEventListener('click',()=>{
    const id=button.dataset.accept;questState[id].accepted=true;renderQuests();
    document.querySelector('#combat-message').textContent=questData.find(q=>q.id===id).title+'を受注した！';
  }));
}
function updateLootUI(message='') {
  const list=document.querySelector('#loot-list');
  const entries=Object.entries(inventory).filter(([,count])=>count>0);
  list.innerHTML=entries.length?entries.map(([id,count])=>{const item=lootItems[id];const equipped=(id===equippedWeapon||id===equippedArmor);return `<div class="loot-entry"><span>${item.name} <small>${item.rarity}</small></span><b>×${count}${equipped?' 装備中':''}</b></div>`;}).join(''):'まだアイテムを持っていない';
  if(message) document.querySelector('#loot-notice').textContent=message;
  const weaponSelect=document.querySelector('#weapon-select'), armorSelect=document.querySelector('#armor-select');
  weaponSelect.innerHTML=Object.entries(lootItems).filter(([id,item])=>item.type==='weapon'&&inventory[id]>0).map(([id,item])=>`<option value="${id}">${item.name} · ${item.rarity}</option>`).join('');
  armorSelect.innerHTML=Object.entries(lootItems).filter(([id,item])=>item.type==='armor'&&inventory[id]>0).map(([id,item])=>`<option value="${id}">${item.name} · ${item.rarity}</option>`).join('');
  weaponSelect.value=equippedWeapon; armorSelect.value=equippedArmor;
  const modalList=document.querySelector('#inventory-items');
  modalList.innerHTML=entries.length?entries.map(([id,count])=>{const item=lootItems[id];const equipped=(id===equippedWeapon||id===equippedArmor);const action=item.type==='consumable'?'<button data-use="'+id+'">使う</button>':`<button data-equip="${id}" ${equipped?'disabled':''}> ${equipped?'装備中':'装備する'} </button>`;return `<article class="inventory-card"><span class="rarity-dot" style="background:${item.color}"></span><div class="inventory-info"><b>${item.name}</b><small>${item.rarity} · 所持数 ${count}</small><p>${item.detail}</p></div>${action}</article>`;}).join(''):'<p class="inventory-empty">アイテムがありません。敵を倒して集めよう！</p>';
  modalList.querySelectorAll('[data-equip]').forEach(button=>button.addEventListener('click',()=>equipItem(button.dataset.equip)));
  modalList.querySelectorAll('[data-use]').forEach(button=>button.addEventListener('click',()=>useItem(button.dataset.use)));
}
function rollEnemyDrop(position) {
  if(Math.random()>0.68) return;
  const roll=Math.random();
  const pool=roll<0.06?['arcane','mystic']:roll<0.25?['storm','guardian']:roll<0.48?['potion','potion']:['bronze','cloth'];
  const id=pool[Math.floor(Math.random()*pool.length)];
  const item=lootItems[id];
  const mesh=new THREE.Group();
  const orb=new THREE.Mesh(new THREE.IcosahedronGeometry(0.23,1),new THREE.MeshStandardMaterial({color:item.color,emissive:item.color,emissiveIntensity:0.8,metalness:0.25,roughness:0.25}));
  const ring=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.035,8,24),new THREE.MeshBasicMaterial({color:item.color}));
  ring.rotation.x=Math.PI/2; mesh.add(orb,ring); mesh.position.copy(position); mesh.position.y=0.65; scene.add(mesh);
  worldDrops.push({id,mesh,age:0});
  document.querySelector('#loot-notice').textContent='アイテムがドロップした！近づいて拾おう';
}
function updateWorldDrops(dt) {
  for(let i=worldDrops.length-1;i>=0;i--){
    const drop=worldDrops[i]; drop.age+=dt;
    drop.mesh.position.y=0.65+Math.sin(drop.age*3)*0.12;
    drop.mesh.rotation.y+=dt*1.8;
    if(drop.mesh.position.distanceTo(player.position)<1.35){
      inventory[drop.id]=(inventory[drop.id]||0)+1;
      updateQuestProgress('pickup',1);
      addImpactBurst(drop.mesh.position,lootItems[drop.id].color,0.55);
      scene.remove(drop.mesh);
      drop.mesh.traverse(obj=>{if(obj.geometry)obj.geometry.dispose();if(obj.material)obj.material.dispose();});
      worldDrops.splice(i,1);
      updateLootUI(lootItems[drop.id].name+'を入手！ 所持数 '+inventory[drop.id]);
    }
  }
}
function damageEnemy(enemy, amount, color='#ffb0a0') {
  const data=enemy.userData;
  if(!data.alive) return;
  data.hp=Math.max(0,data.hp-amount);
  data.hitFlash=0.24;
  data.hitReact=.22;
  data.flashColor=color;
  const ratio=data.hp/data.maxHp;
  data.barFill.scale.x=Math.max(0.001,ratio);
  data.barFill.position.x=-0.43*(1-ratio);
  if(data.isBoss) {
    document.querySelector('#boss-hp-fill').style.width=(ratio*100)+'%';
    document.querySelector('#boss-hp-text').textContent=Math.ceil(data.hp)+' / '+data.maxHp;
    if(data.bossPhase===1 && ratio<=.5) {
      data.bossPhase=2;
      data.attackCooldown=.65;
      data.core.material.emissiveIntensity=4.2;
      data.core.scale.setScalar(1.35);
      document.querySelector('#boss-phase-label').textContent='PHASE 2 · AWAKENED GUARDIAN';
      document.querySelector('#combat-message').textContent='守護者が覚醒した！攻撃が激しくなる！';
      addImpactBurst(enemy.position.clone().add(new THREE.Vector3(0,2.2,0)),'#8b8dff',2.1);
    }
  }
  if(data.hp<=0) {
    data.alive=false;
    data.deathElapsed=0;
    data.deathDuration=data.isBoss?1.35:.78;
    data.deathStartY=enemy.position.y;
    data.deathStartScale=enemy.scale.x;
    data.barFill.visible=false;
    enemy.traverse(part=>{if(part.isMesh && part.position.y>2.25)part.visible=false;});
    addImpactBurst(enemy.position.clone().add(new THREE.Vector3(0,data.isBoss?2.2:1.25,0)),data.isBoss?'#75fff0':'#ffb0a0',data.isBoss?2.1:.8);
    defeatCount++;
    if(data.isBoss) {
      gainExperience(300);
      inventory.arcane=(inventory.arcane||0)+1;
      inventory.potion=(inventory.potion||0)+3;
      updateLootUI('ダンジョンクリア報酬を獲得！');
      document.querySelector('#boss-hud').classList.remove('visible');
      document.querySelector('#combat-message').textContent='ボス撃破！古代結晶の守護者を倒した！';
      addImpactBurst(enemy.position.clone().add(new THREE.Vector3(0,2,0)),'#75fff0',2.8);
      setTimeout(()=>document.querySelector('#dungeon-clear-modal').classList.add('visible'),850);
    } else {
      rollEnemyDrop(enemy.position);
      updateQuestProgress('kill',1);
      gainExperience(50);
      document.querySelector('#combat-message').textContent='敵を撃破！次の敵を探そう';
    }
    document.querySelector('#defeat-count').textContent=defeatCount;
  }
}
function addImpactBurst(position,color,scale=1) {
  const burst=new THREE.Mesh(new THREE.SphereGeometry(0.42*scale,14,12),new THREE.MeshBasicMaterial({color,transparent:true,opacity:0.65,wireframe:true}));
  burst.position.copy(position); scene.add(burst);
  const started=clock.elapsedTime;
  const animateBurst=()=>{
    const t=(clock.elapsedTime-started)/0.28;
    if(t>=1){scene.remove(burst);burst.geometry.dispose();burst.material.dispose();return;}
    burst.scale.setScalar(1+t*2.2); burst.material.opacity=0.65*(1-t);
    requestAnimationFrame(animateBurst);
  };
  requestAnimationFrame(animateBurst);
}
function addElementalImpact(position,type,color){
  cameraShake=Math.max(cameraShake,type==='fire'?.42:type==='lightning'?.34:.25);
  cameraPulse=Math.max(cameraPulse,type==='fire'?7:type==='lightning'?5:3.5);
  spellFlash=Math.max(spellFlash,type==='fire'?.32:type==='lightning'?.26:.2);spellFlashColor=color;
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.45,.045,8,36),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));
  ring.rotation.x=Math.PI/2; ring.position.copy(position); ring.position.y+=.08; scene.add(ring);
  const started=clock.elapsedTime;
  const finish=()=>{const t=(clock.elapsedTime-started)/.48;if(t>=1){scene.remove(ring);ring.geometry.dispose();ring.material.dispose();return;}
    ring.scale.setScalar(1+t*(type==='fire'?3.2:2.5));ring.position.y+=.012;ring.material.opacity=.9*(1-t);requestAnimationFrame(finish);};
  requestAnimationFrame(finish);
  addImpactBurst(position,color,type==='fire'?1.65:type==='lightning'?1.35:1.2);
  if(type==='fire') addImpactBurst(position.clone().add(new THREE.Vector3(0,.45,0)),'#ffdb78',.8);
}
function spawnEnemyWarning(enemy,radius,duration,color){
  const warning=new THREE.Mesh(new THREE.RingGeometry(.9,1,56),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.58,side:THREE.DoubleSide,depthWrite:false}));
  warning.rotation.x=-Math.PI/2;warning.position.set(enemy.position.x,.075,enemy.position.z);scene.add(warning);
  const started=clock.elapsedTime;
  const animate=()=>{const t=(clock.elapsedTime-started)/duration;if(t>=1){scene.remove(warning);warning.geometry.dispose();warning.material.dispose();return;}
    warning.scale.setScalar(radius*(.28+t*.72));warning.material.opacity=.2+Math.sin(t*Math.PI*9)*.28;
    requestAnimationFrame(animate);};requestAnimationFrame(animate);
}
function spawnEnemyImpactWave(enemy,radius,color,duration=.48){
  const wave=new THREE.Mesh(new THREE.RingGeometry(.72,1,64),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.95,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  wave.rotation.x=-Math.PI/2;wave.position.set(enemy.position.x,.11,enemy.position.z);scene.add(wave);
  const started=clock.elapsedTime;
  const animate=()=>{const t=(clock.elapsedTime-started)/duration;if(t>=1){scene.remove(wave);wave.geometry.dispose();wave.material.dispose();return;}
    wave.scale.setScalar(.45+t*radius);wave.material.opacity=.95*(1-t);requestAnimationFrame(animate);};requestAnimationFrame(animate);
  addImpactBurst(enemy.position.clone().add(new THREE.Vector3(0,.35,0)),color,enemy.userData.isBoss?1.35:.62);
}
function triggerElementalReaction(enemy,type){
  const data=enemy.userData;
  if(!data.elementalFx){
    const root=new THREE.Group();root.position.y=1.05;root.visible=false;enemy.add(root);
    const fire=new THREE.Group(),ice=new THREE.Group(),lightning=new THREE.Group();root.add(fire,ice,lightning);
    for(let n=0;n<5;n++){const flame=new THREE.Mesh(new THREE.ConeGeometry(.12,.42,7),new THREE.MeshBasicMaterial({color:n%2?'#ff7042':'#ffd36b',transparent:true,opacity:.82,blending:THREE.AdditiveBlending,depthWrite:false}));const a=n/5*Math.PI*2;flame.position.set(Math.cos(a)*.48,.05,Math.sin(a)*.48);flame.rotation.z=Math.PI;fire.add(flame);}
    const iceRing=new THREE.Mesh(new THREE.TorusGeometry(.58,.035,7,28),new THREE.MeshBasicMaterial({color:'#a9f4ff',transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));iceRing.rotation.x=Math.PI/2;ice.add(iceRing);
    for(let n=0;n<6;n++){const shard=new THREE.Mesh(new THREE.OctahedronGeometry(.15,0),new THREE.MeshBasicMaterial({color:'#c8f8ff',transparent:true,opacity:.9}));const a=n/6*Math.PI*2;shard.position.set(Math.cos(a)*.53,.25+Math.sin(n*2)*.25,Math.sin(a)*.53);shard.scale.set(.65,1.8,.65);ice.add(shard);}
    for(let n=0;n<3;n++){const arc=new THREE.Mesh(new THREE.TorusGeometry(.48+n*.1,.018,5,24),new THREE.MeshBasicMaterial({color:n===1?'#ffffff':'#caa2ff',transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));arc.rotation.set(n*.9,n*1.4,n*.6);lightning.add(arc);}
    const spark=new THREE.Mesh(new THREE.IcosahedronGeometry(.12,0),new THREE.MeshBasicMaterial({color:'#ffffff',emissive:'#a96bff',emissiveIntensity:1.5}));spark.position.y=.55;lightning.add(spark);
    data.elementalFx={root,fire,ice,lightning,phase:0};
  }
  const fx=data.elementalFx;fx.root.visible=true;fx.fire.visible=type==='fire';fx.ice.visible=type==='ice';fx.lightning.visible=type==='lightning';
  data.elementalType=type;data.elementalTime=type==='fire'?1.05:type==='ice'?1.35:.62;fx.phase=0;
  if(type==='fire') data.knockback.multiplyScalar(1.12);
  if(type==='ice') data.frozenTime=Math.max(data.frozenTime||0,1.35);
  if(type==='lightning') data.stunTime=Math.max(data.stunTime||0,.48);
  addImpactBurst(enemy.position.clone().add(new THREE.Vector3(0,1,0)),type==='fire'?'#ff9b51':type==='ice'?'#a9f4ff':'#d5a4ff',type==='lightning'?.7:.48);
}
function updateElementalReaction(enemy,dt){
  const data=enemy.userData,fx=data.elementalFx;
  if(data.stunTime>0)data.stunTime=Math.max(0,data.stunTime-dt);
  if(!fx)return;
  if(data.elementalTime>0){
    data.elementalTime=Math.max(0,data.elementalTime-dt);fx.phase+=dt;
    const strength=data.elementalTime/(data.elementalType==='fire'?1.05:data.elementalType==='ice'?1.35:.62);
    fx.root.visible=true;fx.root.scale.setScalar(.9+Math.sin(fx.phase*16)*.08);
    fx.root.rotation.y+=dt*(data.elementalType==='lightning'?12:3);
    fx.fire.children.forEach((part,i)=>{part.scale.y=.75+Math.sin(fx.phase*19+i)*.55;});
    fx.ice.rotation.x=Math.sin(fx.phase*3)*.12;
    fx.lightning.visible=data.elementalType==='lightning'&&Math.sin(fx.phase*48)>-.35;
    fx.root.children.forEach(group=>{group.children.forEach(part=>{if(part.material)part.material.opacity=Math.max(.18,strength);});});
  }else{fx.root.visible=false;data.elementalType=null;}
}
function updateSpells(dt) {
  for (let i=activeSpells.length-1;i>=0;i--) {
    const spell=activeSpells[i];
    spell.life-=dt; spell.age+=dt;
    spell.mesh.position.addScaledVector(spell.direction,spell.spec.speed*dt);
    spell.mesh.rotation.x+=dt*(spell.type==='lightning'?13:spell.type==='fire'?4:2.5);
    spell.mesh.rotation.y+=dt*(spell.type==='lightning'?17:spell.type==='fire'?7:5);
    const pulse=1+Math.sin(spell.age*(spell.type==='lightning'?24:12))*(spell.type==='lightning'?.16:.09);
    spell.mesh.scale.setScalar(pulse);
    let impact=spell.life<=0;
    for(const enemy of enemies) {
      if(!enemy.userData.alive) continue;
      if(enemy.position.distanceTo(spell.mesh.position)<spell.spec.radius+0.55) { impact=true; break; }
    }
    if(impact) {
      for(const enemy of enemies) {
        if(!enemy.userData.alive || enemy.position.distanceTo(spell.mesh.position)>spell.spec.radius+0.7) continue;
        damageEnemy(enemy,spell.spec.damage * weaponCatalog[equippedWeapon].magic,spell.spec.color);
        triggerElementalReaction(enemy,spell.type);
        const push=enemy.position.clone().sub(player.position); push.y=0;
        if(push.lengthSq()>0.001) { push.normalize(); enemy.userData.knockback.addScaledVector(push,spell.type==='fire'?5.4:spell.type==='lightning'?3.5:1.0); }
        if(spell.type==='fire') enemy.userData.burnTime=2.4;
        if(spell.type==='lightning') {
          const chained=enemies.filter(other=>other!==enemy && other.userData.alive && other.position.distanceTo(enemy.position)<4.2)
            .sort((a,b)=>a.position.distanceToSquared(enemy.position)-b.position.distanceToSquared(enemy.position))[0];
          if(chained) {
            damageEnemy(chained,24 * weaponCatalog[equippedWeapon].magic,'#d5a4ff');
            triggerElementalReaction(chained,'lightning');
            const points=[enemy.position.clone().add(new THREE.Vector3(0,1.1,0)),chained.position.clone().add(new THREE.Vector3(0,1.1,0))];
            const delta=points[1].clone().sub(points[0]);
            const bolt=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,delta.length(),6),new THREE.MeshBasicMaterial({color:'#d5a4ff'}));
            bolt.position.copy(points[0]).add(points[1]).multiplyScalar(0.5);
            bolt.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
            scene.add(bolt); setTimeout(()=>{scene.remove(bolt);bolt.geometry.dispose();bolt.material.dispose();},160);
            addImpactBurst(chained.position.clone().add(new THREE.Vector3(0,1,0)),'#d5a4ff',0.7);
          }
        }
      }
      addElementalImpact(spell.mesh.position.clone(),spell.type,spell.spec.color);
      scene.remove(spell.mesh);
      spell.mesh.traverse(part=>{if(part.geometry)part.geometry.dispose();if(part.material){if(Array.isArray(part.material))part.material.forEach(m=>m.dispose());else part.material.dispose();}});
      activeSpells.splice(i,1);
    }
  }
}

function attachEnemyAnimationRig(enemy,body,head){
  const limbMat=new THREE.MeshStandardMaterial({color:'#46566a',roughness:.72});
  const arms=[],legs=[],lowerLegs=[];
  for(const side of [-1,1]){
    const armPivot=new THREE.Group(); armPivot.position.set(side*.48,1.48,0); enemy.add(armPivot);
    const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.38,4,8),limbMat.clone());
    arm.position.y=-.25; arm.castShadow=true; armPivot.add(arm); arms.push(armPivot);
    const legPivot=new THREE.Group(); legPivot.position.set(side*.2,.66,0); enemy.add(legPivot);
    const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.145,.42,4,8),limbMat.clone());
    leg.position.y=-.23; leg.castShadow=true; legPivot.add(leg); legs.push(legPivot);
    const lowerPivot=new THREE.Group(); lowerPivot.position.y=-.43; legPivot.add(lowerPivot);
    const lower=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.34,4,8),limbMat.clone());
    lower.position.y=-.2; lower.castShadow=true; lowerPivot.add(lower); lowerLegs.push(lowerPivot);
  }
  enemy.userData.animRig={arms,legs,lowerLegs,body,head,lastPosition:enemy.position.clone(),phase:Math.random()*Math.PI*2};
}
const enemies = [];
let lockedTarget=null;
const targetMarker=new THREE.Mesh(new THREE.TorusGeometry(.82,.045,8,40),new THREE.MeshBasicMaterial({color:'#7df7e5',transparent:true,opacity:.9,depthWrite:false}));
targetMarker.rotation.x=-Math.PI/2; targetMarker.position.y=.1; targetMarker.visible=false; scene.add(targetMarker);
const enemyBodyMaterial = new THREE.MeshStandardMaterial({ color: '#526273', roughness: 0.68 });
const enemyEyeMaterial = new THREE.MeshStandardMaterial({ color: '#ff6b75', emissive: '#b51e38', emissiveIntensity: 1.6 });
const enemyPositions = [[-3.2, -3.8], [3.3, -5.2], [0.5, -9]];
for (let index = 0; index < enemyPositions.length; index++) {
  const enemy = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.43, 0.62, 5, 10), enemyBodyMaterial.clone());
  body.position.y = 1.0; body.castShadow = true; enemy.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), enemyBodyMaterial.clone());
  head.position.y = 1.78; head.castShadow = true; enemy.add(head);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), enemyEyeMaterial);
    eye.position.set(side * 0.13, 1.82, 0.29); enemy.add(eye);
  }
  const barBack = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.09, 0.06), new THREE.MeshBasicMaterial({ color: '#222b35' }));
  barBack.position.y = 2.35; enemy.add(barBack);
  const barFill = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.055, 0.07), new THREE.MeshBasicMaterial({ color: '#e45d68' }));
  barFill.position.set(0, 2.35, 0.04); enemy.add(barFill);
  enemy.position.set(enemyPositions[index][0], 0, enemyPositions[index][1]);
  enemy.userData = { hp: 100, maxHp: 100, alive: true, body, head, barFill, hitFlash: 0, phase: index * 1.7, attackCooldown: 0.7 + index * 0.35, windup: 0, frozenTime: 0, burnTime: 0, burnTick: 0, knockback: new THREE.Vector3(), flashColor: '#ffb0a0' };
  scene.add(enemy);
  attachEnemyAnimationRig(enemy,body,head);
  enemies.push(enemy);
}
const caveEnemyOne=createCaveEnemy(27.2,-2,1);
const caveEnemyTwo=createCaveEnemy(34,-4.5,2);
const caveBoss=createCaveBoss();
function resetDungeonEncounter() {
  for(const [enemy,x,z] of [[caveEnemyOne,27.2,-2],[caveEnemyTwo,34,-4.5]]) {
    const d=enemy.userData; enemy.position.set(x,0,z); enemy.visible=true;
    d.alive=true; d.hp=d.maxHp; d.hitFlash=0; d.frozenTime=0; d.burnTime=0; d.windup=0; d.attackCooldown=1.2; d.deathElapsed=undefined;
    enemy.rotation.set(0,0,0); enemy.scale.setScalar(1); enemy.visible=true;
    enemy.traverse(part=>{if(part.isMesh && part.position.y>2.25)part.visible=true;});
    d.barFill.visible=true; d.body.scale.set(1,1,1); d.body.position.z=0; d.barFill.scale.x=1; d.barFill.position.x=0;
    if(d.animRig){d.animRig.arms.forEach(a=>a.rotation.set(0,0,0));d.animRig.legs.forEach(a=>a.rotation.set(0,0,0));d.animRig.lowerLegs.forEach(a=>a.rotation.set(0,0,0));}
  }
  const d=caveBoss.userData; caveBoss.position.set(30,0,-7.3); caveBoss.visible=true; caveBoss.rotation.set(0,0,0); caveBoss.scale.setScalar(1.35);
  d.alive=true; d.deathElapsed=undefined; d.hp=d.maxHp; d.barFill.visible=true;
  caveBoss.traverse(part=>{if(part.isMesh && part.position.y>2.25)part.visible=true;});
  if(d.animRig){d.animRig.arms.forEach(a=>a.rotation.set(0,0,0));d.animRig.legs.forEach(a=>a.rotation.set(0,0,0));d.animRig.lowerLegs.forEach(a=>a.rotation.set(0,0,0));}
  d.bossPhase=1; d.attackPattern=0; d.hitFlash=0; d.frozenTime=0; d.burnTime=0; d.windup=0; d.attackCooldown=2.2;
  d.body.scale.set(1,1,1); d.body.position.z=0; d.core.scale.setScalar(1); d.core.material.emissiveIntensity=2.1;
  d.barFill.scale.x=1; d.barFill.position.x=0;
  document.querySelector('#boss-hp-fill').style.width='100%';
  document.querySelector('#boss-hp-text').textContent='900 / 900';
  document.querySelector('#boss-phase-label').textContent='PHASE 1 · ANCIENT GUARDIAN';
  document.querySelector('#boss-hud').classList.remove('visible');
}

const dungeonClearModal=document.createElement('section');
dungeonClearModal.className='dungeon-clear-modal';
dungeonClearModal.id='dungeon-clear-modal';
dungeonClearModal.innerHTML=`<div class="clear-card"><p class="clear-eyebrow">DUNGEON COMPLETE</p><div class="clear-emblem">✦</div><h2>ダンジョンクリア！</h2><p class="clear-boss-name">古代結晶の守護者を撃破</p><div class="clear-rewards"><b>クリア報酬</b><div>✧ アーケインロッド ×1</div><div>✧ ヒールポーション ×3</div><div>✧ EXP +300</div></div><button id="clear-return">村へ戻る（再挑戦可能）</button></div>`;
document.body.append(dungeonClearModal);
document.querySelector('#clear-return').addEventListener('click',()=>{
  dungeonClearModal.classList.remove('visible');
  currentRegion='village'; player.position.set(0,0,-21.5); velocity.set(0,0,0);
  scene.background.set('#9ab7c4'); scene.fog.color.set('#9ab7c4');
  document.querySelector('.scene-label span').textContent='VILLAGE 01';
  document.querySelector('.scene-label b').textContent='はじまりの村';
  document.querySelector('#combat-message').textContent='ダンジョン攻略おめでとう！報酬はインベントリで確認できるよ';
});

let defeatCount = 0;
let playerHp = 100;
let playerLevel = 1;
let playerXp = 0;
let skillPoints = 0;
const playerStats = { power: 0, vitality: 0, spirit: 0 };
let playerAttackPower = 35;
const weaponCatalog = {
  bronze: { name: 'ブロンズソード', rarity: '通常', attack: 1, magic: 1 },
  storm: { name: 'ストームブレード', rarity: 'レア', attack: 1.28, magic: 1.05 },
  arcane: { name: 'アーケインロッド', rarity: 'エピック', attack: 0.9, magic: 1.3 }
};
const armorCatalog = {
  cloth: { name: '旅人の服', rarity: '通常', defense: 0 },
  guardian: { name: '守護者の鎧', rarity: 'レア', defense: 5 },
  mystic: { name: '神秘のローブ', rarity: 'エピック', defense: 2, mana: 1.2 }
};
let equippedWeapon = 'bronze';
let equippedArmor = 'cloth';
function updateEquipment() {
  const weapon=weaponCatalog[equippedWeapon], armor=armorCatalog[equippedArmor];
  document.querySelector('#gear-bonus').textContent=`攻撃 ×${weapon.attack.toFixed(2)} / 魔法 ×${weapon.magic.toFixed(2)} / 防御 +${armor.defense}`;
  document.querySelector('#weapon-select').value=equippedWeapon;
  document.querySelector('#armor-select').value=equippedArmor;
  applyEquipmentAppearance();
}
let playerMaxHp = 100;
let playerMaxMp = 100;
function xpNeeded() { return playerLevel * 100; }
function updateProgression() {
  document.querySelector('#level-label').textContent = `LEVEL ${playerLevel}`;
  document.querySelector('#xp-label').textContent = `EXP ${playerXp} / ${xpNeeded()}`;
  document.querySelector('#xp-fill').style.width = `${playerXp / xpNeeded() * 100}%`;
  document.querySelector('#stat-points').textContent = `強化ポイント：${skillPoints}`;
  document.querySelector('#stat-summary').textContent = `攻撃 ${playerStats.power} · 体力 ${playerStats.vitality} · 魔力 ${playerStats.spirit}`;
  for(const id of ['power','vitality','spirit']) document.querySelector(`#stat-${id}`).disabled = skillPoints <= 0;
}
function gainExperience(amount) {
  playerXp += amount;
  let leveled = false;
  while(playerXp >= xpNeeded()) {
    playerXp -= xpNeeded();
    playerLevel++;
    skillPoints++;
    leveled = true;
    playerMaxHp = 100 + playerStats.vitality * 15 + (playerLevel - 1) * 5;
    playerMaxMp = 100 + playerStats.spirit * 12 + (playerLevel - 1) * 3;
    playerHp = Math.min(playerMaxHp, playerHp + 25);
    playerMp = Math.min(playerMaxMp, playerMp + 25);
  }
  updateProgression(); updatePlayerHealth(); updateMana();
  if(leveled) document.querySelector('#combat-message').textContent = `LEVEL UP！レベル ${playerLevel} になった！`;
}
function spendStat(stat) {
  if(skillPoints<=0 || !Object.hasOwn(playerStats,stat)) return;
  skillPoints--; playerStats[stat]++;
  if(stat==='power') playerAttackPower += 8;
  if(stat==='vitality') { playerMaxHp += 15; playerHp=Math.min(playerMaxHp,playerHp+15); }
  if(stat==='spirit') { playerMaxMp += 12; playerMp=Math.min(playerMaxMp,playerMp+12); }
  updateProgression(); updatePlayerHealth(); updateMana();
}
let respawnTimer = 0;
let damageFlash = 0;
let attackHitDone = false;
const SAVE_KEY='bacteria-save-v1';
let saveClock=0;
function saveGame(showNotice=false) {
  try {
    const snapshot={version:1,savedAt:Date.now(),region:currentRegion,position:{x:player.position.x,y:0,z:player.position.z},yaw,pitch,player:{hp:playerHp,level:playerLevel,xp:playerXp,skillPoints,stats:{...playerStats},mp:playerMp},inventory:{...inventory},equipment:{weapon:equippedWeapon,armor:equippedArmor},quests:Object.fromEntries(questData.map(q=>[q.id,{...questState[q.id]}])),defeats:defeatCount};
    localStorage.setItem(SAVE_KEY,JSON.stringify(snapshot));
    if(showNotice) document.querySelector('#combat-message').textContent='冒険の進行状況を保存したよ！';
    return true;
  } catch(error) {
    if(showNotice) document.querySelector('#combat-message').textContent='保存できなかったよ。ブラウザの保存容量を確認してね。';
    return false;
  }
}
function loadGame() {
  try {
    const raw=localStorage.getItem(SAVE_KEY);
    if(!raw) return false;
    const data=JSON.parse(raw);
    if(!data || data.version!==1 || !data.player || !data.position) return false;
    playerLevel=THREE.MathUtils.clamp(Math.floor(Number(data.player.level)||1),1,999);
    playerXp=Math.max(0,Math.floor(Number(data.player.xp)||0));
    skillPoints=Math.max(0,Math.floor(Number(data.player.skillPoints)||0));
    for(const stat of ['power','vitality','spirit']) playerStats[stat]=THREE.MathUtils.clamp(Math.floor(Number(data.player.stats?.[stat])||0),0,999);
    playerAttackPower=35+playerStats.power*8;
    playerMaxHp=100+playerStats.vitality*15+(playerLevel-1)*5;
    playerMaxMp=100+playerStats.spirit*12+(playerLevel-1)*3;
    playerHp=THREE.MathUtils.clamp(Number(data.player.hp)||playerMaxHp,1,playerMaxHp);
    playerMp=THREE.MathUtils.clamp(Number(data.player.mp)||playerMaxMp,0,playerMaxMp);
    for(const id of Object.keys(inventory)) inventory[id]=0;
    for(const [id,count] of Object.entries(data.inventory||{})) if(Object.hasOwn(lootItems,id)) inventory[id]=THREE.MathUtils.clamp(Math.floor(Number(count)||0),0,999);
    if(!inventory.bronze&&!inventory.storm&&!inventory.arcane) inventory.bronze=1;
    if(!inventory.cloth&&!inventory.guardian&&!inventory.mystic) inventory.cloth=1;
    equippedWeapon=inventory[data.equipment?.weapon]>0&&weaponCatalog[data.equipment.weapon]?data.equipment.weapon:(inventory.bronze?'bronze':inventory.storm?'storm':'arcane');
    equippedArmor=inventory[data.equipment?.armor]>0&&armorCatalog[data.equipment.armor]?data.equipment.armor:(inventory.cloth?'cloth':inventory.guardian?'guardian':'mystic');
    for(const quest of questData) {
      const saved=data.quests?.[quest.id];
      if(saved) { questState[quest.id].accepted=!!saved.accepted; questState[quest.id].progress=THREE.MathUtils.clamp(Math.floor(Number(saved.progress)||0),0,quest.goal); questState[quest.id].completed=!!saved.completed; }
    }
    defeatCount=Math.max(0,Math.floor(Number(data.defeats)||0));
    currentRegion=data.region==='dungeon'?'dungeon':'village';
    const x=Number(data.position.x),z=Number(data.position.z);
    player.position.set(currentRegion==='dungeon'?THREE.MathUtils.clamp(Number.isFinite(x)?x:30,20,40):THREE.MathUtils.clamp(Number.isFinite(x)?x:0,-60,60),0,currentRegion==='dungeon'?THREE.MathUtils.clamp(Number.isFinite(z)?z:4.5,-10,10):THREE.MathUtils.clamp(Number.isFinite(z)?z:1.8,-60,60));
    yaw=Number.isFinite(Number(data.yaw))?Number(data.yaw):yaw;
    pitch=THREE.MathUtils.clamp(Number(data.pitch)||pitch,-.15,1.05);
    velocity.set(0,0,0);
    if(currentRegion==='dungeon') { scene.background.set('#202a3b'); scene.fog.color.set('#202a3b'); document.querySelector('.scene-label span').textContent='DUNGEON 01'; document.querySelector('.scene-label b').textContent='古代結晶の洞窟'; }
    return true;
  } catch(error) { return false; }
}
window.addEventListener('pagehide',()=>saveGame(false));
function updatePlayerHealth() {
  document.querySelector('#player-hp-fill').style.width = `${playerHp / playerMaxHp * 100}%`;
  document.querySelector('#player-hp-text').textContent = `${Math.ceil(playerHp)} / ${playerMaxHp}`;
  document.querySelector('#player-hp-fill').classList.toggle('low', playerHp / playerMaxHp <= 0.3);
}
function triggerParry() {
  if (parryCooldown > 0 || respawnTimer > 0) return;
  parryTime = 0.26;
  parryCooldown = 0.62;
  document.querySelector('#combat-message').textContent = '受け流しの構え！攻撃が届く瞬間に合わせよう';
}
function tryPerfectParry(enemy) {
  if (parryTime <= 0) return false;
  const data = enemy.userData;
  parryTime = 0;
  data.stunTime = Math.max(data.stunTime || 0, data.isBoss ? 0.42 : 0.9);
  data.windup = 0;
  const away = enemy.position.clone().sub(player.position).setY(0).normalize();
  data.knockback.addScaledVector(away, data.isBoss ? 2.2 : 5.2);
  data.hitReact = 0.34;
  data.flashColor = '#fff0a6';
  addImpactBurst(enemy.position.clone().add(new THREE.Vector3(0, 1.25, 0)), '#fff0a6', 1.05);
  cameraShake = Math.max(cameraShake, 0.28);
  cameraPulse = Math.max(cameraPulse, 2.5);
  document.querySelector('#combat-message').textContent = data.isBoss ? 'ジャスト受け流し！守護者がひるんだ！' : 'ジャスト受け流し！反撃のチャンス！';
  return true;
}
function damagePlayer(amount) {
  if (respawnTimer > 0 || dodgeTime > 0) return;
  playerHp = Math.max(0, playerHp - Math.max(1, amount - playerStats.vitality * 1.5 - armorCatalog[equippedArmor].defense));
  damageFlash = 0.22;
  updatePlayerHealth();
  if (playerHp <= 0) {
    respawnTimer = 2.2;
    document.querySelector('#respawn-notice').classList.add('visible');
    document.querySelector('#combat-message').textContent = '回復中… 敵から少し離れて再開しよう';
  }
}
function hitEnemies() {
  const facing = new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y));
  let landed=0;
  for (const enemy of enemies) {
    const data=enemy.userData;
    if (!data.alive) continue;
    const toEnemy = enemy.position.clone().sub(player.position);
    toEnemy.y = 0;
    const distance=toEnemy.length();
    if (distance > 3.05 || distance < .001) continue;
    toEnemy.normalize();
    if (facing.dot(toEnemy) < .28) continue;
    const multiplier=[1,1.28,1.72][comboStep-1]||1;
    const damage=Math.round(playerAttackPower*weaponCatalog[equippedWeapon].attack*multiplier);
    damageEnemy(enemy,damage,['#9beaff','#f5d58b','#d5a4ff'][comboStep-1]);
    data.knockback.addScaledVector(facing,data.isBoss?2.1:4.6);
    data.stunTime=Math.max(data.stunTime||0,data.isBoss?.12:.32);
    data.hitReact=.28;
    data.flashColor=['#9beaff','#f5d58b','#d5a4ff'][comboStep-1];
    addImpactBurst(enemy.position.clone().add(new THREE.Vector3(0,1.15,0)),data.flashColor,comboStep===3?1.0:.62);
    landed++;
  }
  if(landed){
    cameraShake=Math.max(cameraShake,comboStep===3?.34:.2);
    cameraPulse=Math.max(cameraPulse,comboStep===3?3.2:1.7);
    document.querySelector('#combat-message').textContent=landed>1?`一閃！ ${landed}体に命中！`:`ヒット！ ${['横斬り','逆袈裟斬り','強撃'][comboStep-1]}！`;
  } else {
    document.querySelector('#combat-message').textContent='空振り！敵との距離と向きを合わせよう';
  }
}

player.position.set(0, 0, 1.8);
player.rotation.y = Math.PI;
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
    <div class="creator-section-title">顔の形</div>
    <select id="face-shape" class="creator-select"><option value="oval">たまご型</option><option value="round">丸型</option><option value="angular">シャープ型</option></select>
    <div class="creator-section-title">表情</div>
    <select id="face-expression" class="creator-select"><option value="calm">自然</option><option value="happy">笑顔</option><option value="serious">真剣</option></select>
    <div class="creator-section-title">ヘルメット</div>
    <select id="cosmetic-helmet" class="creator-select"><option value="none">なし</option><option value="iron">アイアンヘルム</option><option value="circlet">魔法のサークレット</option></select>
    <div class="creator-section-title">手袋</div>
    <select id="cosmetic-gloves" class="creator-select"><option value="none">なし</option><option value="leather">レザーグローブ</option><option value="iron">アイアングローブ</option></select>
    <div class="creator-section-title">ブーツ</div>
    <select id="cosmetic-boots" class="creator-select"><option value="none">なし</option><option value="leather">レザーブーツ</option><option value="iron">アイアンブーツ</option></select>
    <div class="creator-section-title">体格</div>
    <select id="body-frame" class="creator-select"><option value="standard">標準</option><option value="compact">コンパクト</option><option value="broad">がっしり</option></select>
    <div class="creator-section-title">髪型</div>
    <select id="hair-style" class="creator-select"><option value="short">ショート</option><option value="spiky">スパイキー</option><option value="long">ロング</option></select>
    <div class="creator-section-title">肌の色</div>
    <div class="swatches" id="skin-swatches">
      <button class="swatch selected" data-color="#f0d2bd" style="--swatch:#f0d2bd" aria-label="明るい肌色"></button>
      <button class="swatch" data-color="#d5a27e" style="--swatch:#d5a27e" aria-label="健康的な肌色"></button>
      <button class="swatch" data-color="#a96f50" style="--swatch:#a96f50" aria-label="濃い肌色"></button>
      <button class="swatch" data-color="#e8c5a9" style="--swatch:#e8c5a9" aria-label="ピーチ"></button>
    </div>
    <div class="creator-section-title">目の色</div>
    <div class="swatches" id="eye-swatches">
      <button class="swatch selected" data-color="#4f8fc1" style="--swatch:#4f8fc1" aria-label="青"></button>
      <button class="swatch" data-color="#5d9b68" style="--swatch:#5d9b68" aria-label="緑"></button>
      <button class="swatch" data-color="#8a6545" style="--swatch:#8a6545" aria-label="茶"></button>
      <button class="swatch" data-color="#a56ec4" style="--swatch:#a56ec4" aria-label="紫"></button>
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
  hair.material.color.set(swatch.dataset.color);
});
armorSwatches.addEventListener('click', e => {
  const swatch = e.target.closest('.swatch');
  if (!swatch) return;
  armorSwatches.querySelectorAll('.swatch').forEach(el => el.classList.toggle('selected', el === swatch));
  bodyMat.color.set(swatch.dataset.color);
});
creator.querySelector('#hair-style').addEventListener('change',e=>applyHairStyle(e.target.value));
for(const [id,material] of [['skin-swatches',faceMat],['eye-swatches',irisMat]]){
  const group=creator.querySelector('#'+id);
  group.addEventListener('click',e=>{
    const swatch=e.target.closest('.swatch'); if(!swatch)return;
    group.querySelectorAll('.swatch').forEach(el=>el.classList.toggle('selected',el===swatch));
    material.color.set(swatch.dataset.color);
  });
}
applyHairStyle('short');
const faceShapes={
  oval:[1,1,1],
  round:[1.12,.96,1],
  angular:[.94,1.08,.96]
};
creator.querySelector('#face-shape').addEventListener('change',e=>{
  const shape=faceShapes[e.target.value]||faceShapes.oval;
  head.scale.set(...shape);
  eyes.forEach((eye,index)=>{eye.position.x=(index===0?-.115:.115)*shape[0];});
  brows.forEach((brow,index)=>{brow.position.x=(index===0?-.115:.115)*shape[0];});
});
creator.querySelector('#face-expression').addEventListener('change',e=>{
  const expression=e.target.value;
  brows.forEach((brow,index)=>{
    brow.rotation.z=expression==='serious'?(index===0?-.34:.34):(index===0?-.08:.08);
    brow.position.y=expression==='happy'?2.18:2.17;
  });
  mouth.scale.set(1.8,expression==='happy'?1.15:.55,.35);
  mouth.position.y=expression==='happy'?1.96:1.965;
});
const bodyFrames={
  standard:{torso:1,shoulder:.48,arm:1,hip:.22},
  compact:{torso:.92,shoulder:.44,arm:.94,hip:.2},
  broad:{torso:1.13,shoulder:.56,arm:1.08,hip:.25}
};
for(const slot of ['helmet','gloves','boots']){
  creator.querySelector('#cosmetic-'+slot).addEventListener('change',e=>{
    cosmeticSelections[slot]=e.target.value;
    applyCosmeticGear();
  });
}
creator.querySelector('#body-frame').addEventListener('change',e=>{
  const frame=bodyFrames[e.target.value]||bodyFrames.standard;
  torso.scale.x=frame.torso;
  armPivots.forEach((pivot,index)=>{
    pivot.position.x=(index===0?-1:1)*frame.shoulder;
    pivot.scale.set(frame.arm,1,frame.arm);
  });
  legPivots.forEach((pivot,index)=>{pivot.position.x=(index===0?-1:1)*frame.hip;});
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
  if (e.code === 'KeyQ' && !e.repeat) toggleTargetLock();
  if (e.code === 'KeyE' && !e.repeat) interactWithNpc();
  if (e.code === 'KeyJ' && !e.repeat) triggerAttack();
  if (!e.repeat && e.code === 'Digit1') castSpell('fire');
  if (!e.repeat && e.code === 'Digit2') castSpell('ice');
  if (!e.repeat && e.code === 'Digit3') castSpell('lightning');
  if ((e.code === 'KeyK' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') && !e.repeat) triggerDodge();
  if (e.code === 'KeyF' && !e.repeat) triggerParry();
});
window.addEventListener('keyup', e => keys.delete(e.code));
document.querySelector('#camera-button').addEventListener('click', toggleCamera);
document.querySelector('#mobile-camera').addEventListener('click', toggleCamera);
document.querySelector('#mobile-lock').addEventListener('click', toggleTargetLock);
document.querySelector('#mobile-talk').addEventListener('click',interactWithNpc);
document.querySelector('#dialogue-close').addEventListener('click',closeNpcDialogue);
document.querySelector('#dialogue-modal').addEventListener('click',e=>{if(e.target.id==='dialogue-modal')closeNpcDialogue();});
document.querySelector('#mobile-jump').addEventListener('pointerdown', () => { if (grounded) { jumpVelocity = 6.5; grounded = false; } });
document.querySelector('#mobile-attack').addEventListener('pointerdown', triggerAttack);
document.querySelector('#mobile-parry').addEventListener('pointerdown', triggerParry);
document.querySelector('#spell-fire').addEventListener('click',()=>castSpell('fire'));
document.querySelector('#spell-ice').addEventListener('click',()=>castSpell('ice'));
document.querySelector('#spell-lightning').addEventListener('click',()=>castSpell('lightning'));
document.querySelector('#stat-power').addEventListener('click',()=>spendStat('power'));
document.querySelector('#stat-vitality').addEventListener('click',()=>spendStat('vitality'));
document.querySelector('#stat-spirit').addEventListener('click',()=>spendStat('spirit'));
document.querySelector('#weapon-select').addEventListener('change',e=>{equippedWeapon=e.target.value;updateEquipment();document.querySelector('#combat-message').textContent=weaponCatalog[equippedWeapon].name+'を装備！';});
document.querySelector('#armor-select').addEventListener('change',e=>{equippedArmor=e.target.value;updateEquipment();document.querySelector('#combat-message').textContent=armorCatalog[equippedArmor].name+'を装備！';});
document.querySelector('#inventory-open').addEventListener('click',()=>{updateLootUI();document.querySelector('#inventory-modal').classList.add('visible');});
document.querySelector('#inventory-close').addEventListener('click',()=>document.querySelector('#inventory-modal').classList.remove('visible'));
document.querySelector('#inventory-modal').addEventListener('click',e=>{if(e.target.id==='inventory-modal')e.currentTarget.classList.remove('visible');});
document.querySelector('#quest-open').addEventListener('click',()=>{renderQuests();document.querySelector('#quest-modal').classList.add('visible');});
document.querySelector('#quest-close').addEventListener('click',()=>document.querySelector('#quest-modal').classList.remove('visible'));
document.querySelector('#quest-modal').addEventListener('click',e=>{if(e.target.id==='quest-modal')e.currentTarget.classList.remove('visible');});

document.querySelector('#mobile-dodge').addEventListener('pointerdown', triggerDodge);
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
function toggleTargetLock() {
  if(lockedTarget) {
    lockedTarget=null; targetMarker.visible=false;
    document.querySelector('#mobile-lock').textContent='ロック';
    document.querySelector('#combat-message').textContent='ターゲットロックを解除した';
    return;
  }
  const candidates=enemies.filter(enemy=>enemy.userData.alive && (currentRegion==='dungeon'?enemy.position.x>20:enemy.position.x<20));
  candidates.sort((a,b)=>a.position.distanceToSquared(player.position)-b.position.distanceToSquared(player.position));
  const candidate=candidates.find(enemy=>enemy.position.distanceTo(player.position)<18);
  if(!candidate) { document.querySelector('#combat-message').textContent='近くにロックできる敵がいない'; return; }
  lockedTarget=candidate; targetMarker.visible=true;
  document.querySelector('#mobile-lock').textContent='解除';
  document.querySelector('#combat-message').textContent=(candidate.userData.isBoss?'ボス':'敵')+'をロックオン！';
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
let wasGrounded = true;
let landingTime = 0;
const velocity = new THREE.Vector3();
let locomotionPhase = 0;
let smoothedSpeed = 0;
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

const minimapCanvas=document.querySelector('#minimap-canvas');
const minimapCtx=minimapCanvas.getContext('2d');
let minimapClock=0;
function updateMinimap(dt) {
  minimapClock+=dt;
  if(minimapClock<.12)return;
  minimapClock=0;
  const ctx=minimapCtx,w=minimapCanvas.width,h=minimapCanvas.height;
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle='rgba(8,17,26,.82)';ctx.fillRect(0,0,w,h);
  const px=x=>(x+16)/62*w;
  const py=z=>(z+33)/49*h;
  ctx.strokeStyle='rgba(180,215,220,.12)';ctx.lineWidth=1;
  for(let x=0;x<=w;x+=22){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
  for(let y=0;y<=h;y+=22){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
  ctx.fillStyle='rgba(151,176,133,.22)';ctx.fillRect(px(-13),py(-14),px(13)-px(-13),py(12)-py(-14));
  ctx.fillStyle='rgba(101,128,160,.34)';ctx.fillRect(px(19),py(-11),px(41)-px(19),py(11)-py(-11));
  ctx.strokeStyle='rgba(226,204,159,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px(0),py(12));ctx.lineTo(px(0),py(-26));ctx.stroke();
  function point(x,z,color,r=3){ctx.beginPath();ctx.arc(px(x),py(z),r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}
  function diamond(x,z,color){ctx.save();ctx.translate(px(x),py(z));ctx.rotate(Math.PI/4);ctx.fillStyle=color;ctx.fillRect(-3,-3,6,6);ctx.restore();}
  point(-1.9,-1.9,'#e9c878',3);point(2,-1.9,'#bda3e8',3);
  diamond(0,-26,'#8ce8f0');diamond(30,9.8,'#8ce8f0');
  for(const enemy of enemies){if(enemy.userData?.alive)diamond(enemy.position.x,enemy.position.z,enemy.userData.isBoss?'#ffcf76':'#f08083');}
  point(player.position.x,player.position.z,'#8fffe0',4.5);
  ctx.strokeStyle='rgba(143,255,224,.75)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(px(player.position.x),py(player.position.z),7,0,Math.PI*2);ctx.stroke();
  document.querySelector('#minimap-region').textContent=currentRegion==='village'?'はじまりの村':'結晶洞窟';
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.04);
  parryTime = Math.max(0, parryTime - dt);
  parryCooldown = Math.max(0, parryCooldown - dt);
  saveClock+=dt;
  if(saveClock>=5){saveClock=0;saveGame(false);}
  updateMinimap(dt);
  nearbyNpc=null;
  nearbyGate=currentRegion==='village' && player.position.distanceTo(dungeonGate.position)<4.2;
  nearbyExit=currentRegion==='dungeon' && player.position.distanceTo(caveExit.position)<3.2;
  exitRing.rotation.z+=dt*.35;
  portalRing.rotation.z+=dt*.45;
  portal.material.opacity=.28+Math.sin(clock.elapsedTime*2.2)*.12;
  for(const npc of (currentRegion==='village'?[questGuide,traderNpc]:[])) {
    npc.userData.marker.rotation.y+=dt*1.5;
    npc.userData.marker.position.y=2.55+Math.sin(clock.elapsedTime*2.4)*.08;
    if(player.position.distanceTo(npc.position)<3.2 && (!nearbyNpc || player.position.distanceTo(npc.position)<player.position.distanceTo(nearbyNpc.position))) nearbyNpc=npc;
  }
  const prompt=document.querySelector('#npc-prompt');
  prompt.textContent=nearbyGate?'Eキーで洞窟に入る':nearbyExit?'Eキーで村へ戻る':'Eキーで話しかける';
  prompt.classList.toggle('visible',(!!nearbyNpc||nearbyGate||nearbyExit)&&!dialogueOpen);
  document.querySelector('#boss-hud').classList.toggle('visible',currentRegion==='dungeon'&&caveBoss.userData.alive);
  playerMp = Math.min(playerMaxMp,playerMp+7*dt); updateMana();
  for(const type of Object.keys(spellCooldowns)) spellCooldowns[type]=Math.max(0,spellCooldowns[type]-dt);
  updateSpells(dt);
  updateWorldDrops(dt);
  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const move = new THREE.Vector3();
  if (keys.has('KeyW') || keys.has('ArrowUp')) move.add(forward);
  if (keys.has('KeyS') || keys.has('ArrowDown')) move.sub(forward);
  if (keys.has('KeyD') || keys.has('ArrowRight')) move.add(right);
  if (keys.has('KeyA') || keys.has('ArrowLeft')) move.sub(right);
  move.addScaledVector(right, virtualX);
  move.addScaledVector(forward, -virtualY);
  const hasInput = move.lengthSq() > 0.0001;
  if (hasInput) move.normalize();
  const targetSpeed = hasInput ? 4.2 : 0;
  smoothedSpeed = THREE.MathUtils.damp(smoothedSpeed, targetSpeed, 11, dt);
  velocity.x = THREE.MathUtils.damp(velocity.x, move.x * targetSpeed, 12, dt);
  velocity.z = THREE.MathUtils.damp(velocity.z, move.z * targetSpeed, 12, dt);
  player.position.x += velocity.x * dt;
  player.position.z += velocity.z * dt;
  dodgeCooldown = Math.max(0, dodgeCooldown - dt);
  if (dodgeTime > 0) {
    dodgeTime = Math.max(0, dodgeTime - dt);
    dodgeTrailClock-=dt;
    if(dodgeTrailClock<=0){spawnDodgeAfterimage();dodgeTrailClock=.055;}
    const dodgeProgress=1-dodgeTime/.24;
    dodgeGroundRing.material.opacity=Math.sin(dodgeProgress*Math.PI)*.82;
    dodgeGroundRing.scale.setScalar(1+dodgeProgress*.65);
    torso.rotation.x=THREE.MathUtils.damp(torso.rotation.x,.42,22,dt);
    torso.rotation.z=THREE.MathUtils.damp(torso.rotation.z,-dodgeDirection.x*.22,18,dt);
    torso.scale.set(1.08,.88,1.08);
    player.position.addScaledVector(dodgeDirection, 10.5 * (dodgeTime / 0.24) * dt);
    player.rotation.y = Math.atan2(dodgeDirection.x, dodgeDirection.z);
  }
  // STEP 38: keep the player inside the cave chamber instead of walking through its walls.
  if (currentRegion === 'dungeon') {
    const boundedX = THREE.MathUtils.clamp(player.position.x, 19.95, 40.05);
    const boundedZ = THREE.MathUtils.clamp(player.position.z, -10.05, 10.05);
    if (boundedX !== player.position.x) velocity.x = 0;
    if (boundedZ !== player.position.z) velocity.z = 0;
    player.position.x = boundedX;
    player.position.z = boundedZ;
  }
  if (dodgeTime<=0) { dodgeGroundRing.material.opacity=THREE.MathUtils.damp(dodgeGroundRing.material.opacity,0,16,dt); torso.scale.x=THREE.MathUtils.damp(torso.scale.x,1,14,dt); torso.scale.y=THREE.MathUtils.damp(torso.scale.y,1,14,dt); torso.scale.z=THREE.MathUtils.damp(torso.scale.z,1,14,dt); }
  for(let i=landingEffects.length-1;i>=0;i--){
    const effect=landingEffects[i]; effect.life-=dt;
    const t=1-Math.max(0,effect.life/effect.maxLife);
    effect.ring.scale.setScalar(1+t*2.2); effect.ring.material.opacity=.82*(1-t);
    effect.dust.forEach(p=>{const travel=t*p.speed;p.mesh.position.set(Math.cos(p.angle)*(.35+travel),.12+Math.sin(t*Math.PI)*p.up,Math.sin(p.angle)*(.35+travel));p.mesh.material.opacity=.68*(1-t);});
    if(effect.life<=0){scene.remove(effect.group);effect.group.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});landingEffects.splice(i,1);}
  }
  for(let i=dodgeAfterimages.length-1;i>=0;i--){const ghost=dodgeAfterimages[i];ghost.life-=dt;const t=Math.max(0,ghost.life/ghost.maxLife);ghost.group.children.forEach(mesh=>{mesh.material.opacity=.28*t;});ghost.group.position.y=player.position.y;ghost.group.scale.setScalar(1+(1-t)*.08);if(ghost.life<=0){scene.remove(ghost.group);ghost.group.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});dodgeAfterimages.splice(i,1);}}
  if (hasInput && dodgeTime<=0) {
    const targetRotation = Math.atan2(move.x, move.z);
    const angleDelta = Math.atan2(Math.sin(targetRotation - player.rotation.y), Math.cos(targetRotation - player.rotation.y));
    player.rotation.y += angleDelta * (1 - Math.exp(-14 * dt));
  }
  attackCooldown = Math.max(0, attackCooldown - dt);
  comboBuffer = Math.max(0,comboBuffer-dt);
  if(comboBuffer===0 && attackTime===0){comboStep=0;comboQueued=false;}
  if(castVisualTime>0){
    castVisualTime=Math.max(0,castVisualTime-dt);
    const progress=1-castVisualTime/.34;
    const pulse=1+Math.sin(clock.elapsedTime*28)*.16;
    castingEffect.visible=true; castingEffect.scale.setScalar((.65+progress*.9)*pulse);
    castingEffect.rotation.y+=dt*9; castingRings.forEach((ring,i)=>{ring.rotation.x+=dt*(5+i*2);ring.rotation.y+=dt*(7+i*2);ring.material.opacity=.8*(1-progress*.55);});
    castingCore.material.opacity=.95-progress*.25; castingAura.material.opacity=.28*(1-progress*.45);
    armPivots[1].rotation.x=THREE.MathUtils.damp(armPivots[1].rotation.x,-1.05,18,dt);
    armPivots[1].rotation.z=THREE.MathUtils.damp(armPivots[1].rotation.z,-.32,18,dt);
    forearmPivots[1].rotation.x=THREE.MathUtils.damp(forearmPivots[1].rotation.x,-.72,18,dt);
    torso.rotation.x=THREE.MathUtils.damp(torso.rotation.x,-.08,12,dt);
    if(castVisualTime===0)castingEffect.visible=false;
  }
  if (attackTime > 0 && dodgeTime<=0) {
    attackTime = Math.max(0, attackTime - dt);
    const progress = 1 - attackTime / 0.48;
    const swing = Math.sin(progress * Math.PI);
    const anticipation=1-THREE.MathUtils.smoothstep(progress,0,.30);
    const followThrough=THREE.MathUtils.smoothstep(progress,.72,1);
    const strikeMoment=comboStep===3?.43:.39;
    if (!attackHitDone && progress >= strikeMoment) { hitEnemies(); attackHitDone = true; }
    const power=comboStep===3?2.75:comboStep===2?2.05:2.35;
    const windUp=comboStep===1?-.65:comboStep===2?-.95:-1.15;
    armPivots[1].rotation.x=windUp+swing*power+anticipation*.28-followThrough*.35;
    armPivots[1].rotation.z=comboStep===1?-.62-swing*.42:comboStep===2?-.98+swing*.35:.42-swing*.82;
    forearmPivots[1].rotation.x=-.95+swing*(comboStep===3?1.65:1.35)-followThrough*.32;
    torso.rotation.y=THREE.MathUtils.damp(torso.rotation.y,(comboStep===2?.48:comboStep===3?-.52:-.3)*swing,20,dt);
    torso.rotation.x=THREE.MathUtils.damp(torso.rotation.x,-.12+anticipation*.22-followThrough*.12,18,dt);
    const lunge=swing*(1-THREE.MathUtils.smoothstep(progress,.48,.92));
    player.position.addScaledVector(new THREE.Vector3(Math.sin(player.rotation.y),0,Math.cos(player.rotation.y)),lunge*3.1*dt);
    slashEffect.rotation.z=([-.95,-.08,.82][comboStep-1])-progress*.95;
    slashEffect.material.opacity=Math.max(0,Math.sin(progress*Math.PI)*1.0);
    slashEffect.scale.setScalar(0.82 + swing * (comboStep===3?.82:.58));
    if (attackTime === 0) {
      slashEffect.visible = false;
      if(comboQueued && comboStep<3) beginComboStrike(comboStep+1);
    }
  }
  const moving = smoothedSpeed > 0.12 && grounded;
  if (moving) locomotionPhase += dt * (5.8 + smoothedSpeed * 1.35);
  const stride = moving ? Math.sin(locomotionPhase) : 0;
  const stride2 = moving ? Math.sin(locomotionPhase + Math.PI) : 0;
  const runIntensity = THREE.MathUtils.clamp(smoothedSpeed / 4.2, 0, 1);
  legPivots.forEach((pivot, i) => {
    const side=i===0?1:-1;
    pivot.rotation.x=THREE.MathUtils.damp(pivot.rotation.x,stride*(.58+runIntensity*.12)*side,14,dt);
    lowerLegPivots[i].rotation.x=THREE.MathUtils.damp(lowerLegPivots[i].rotation.x,Math.max(0,-stride*side)*(.62+runIntensity*.3),13,dt);
  });
  armPivots.forEach((pivot,i)=>{
    if(i===1&&(attackTime>0||castVisualTime>0||dodgeTime>0))return;
    if(dodgeTime>0){pivot.rotation.x=THREE.MathUtils.damp(pivot.rotation.x,i===0?-.9:.65,18,dt);pivot.rotation.z=THREE.MathUtils.damp(pivot.rotation.z,i===0?-.35:.35,18,dt);forearmPivots[i].rotation.x=THREE.MathUtils.damp(forearmPivots[i].rotation.x,-.35,18,dt);return;}
    pivot.rotation.x=THREE.MathUtils.damp(pivot.rotation.x,-stride*(.42+runIntensity*.18)*(i===0?1:-1)-.12,13,dt);
    forearmPivots[i].rotation.x=THREE.MathUtils.damp(forearmPivots[i].rotation.x,-.16-Math.max(0,stride2)*.3,12,dt);
  });
  torso.position.y=1.25+(moving?Math.abs(Math.sin(locomotionPhase*2))*(.025+runIntensity*.025):Math.sin(clock.elapsedTime*1.8)*.012)-(dodgeTime>0?.08:0);
  torso.rotation.z=THREE.MathUtils.damp(torso.rotation.z,dodgeTime>0?-dodgeDirection.x*.22:(moving?-velocity.x*.018:0),dodgeTime>0?18:7,dt);
  torso.rotation.x=THREE.MathUtils.damp(torso.rotation.x,dodgeTime>0?.42:(moving?-.07*runIntensity:0),dodgeTime>0?22:7,dt);
  head.position.y=2.05+(moving?Math.abs(Math.sin(locomotionPhase*2))*.02:Math.sin(clock.elapsedTime*1.8+.4)*.012);
  head.rotation.z=THREE.MathUtils.damp(head.rotation.z,-torso.rotation.z*.45,8,dt);
  if(keys.has('Space')&&grounded){
    jumpVelocity=6.5;grounded=false;
    spawnLandingEffect(.62); cameraPulse=Math.max(cameraPulse,.8);
    armPivots.forEach((pivot,i)=>{pivot.rotation.x=i===0?-.55:-.7;});
  }
  jumpVelocity-=18*dt;
  player.position.y+=jumpVelocity*dt;
  if(player.position.y<=0){player.position.y=0;jumpVelocity=0;grounded=true;}
  if(!wasGrounded&&grounded){
    landingTime=.24; spawnLandingEffect(1);
    cameraShake=Math.max(cameraShake,.34); cameraPulse=Math.max(cameraPulse,1.1);
  }
  wasGrounded=grounded;
  landingTime=Math.max(0,landingTime-dt);
  const landingSquash=landingTime>0?Math.sin(landingTime/.18*Math.PI)*.09:0;
  const dodgeCrouch=dodgeTime>0?1:0;
  torso.scale.y=1-landingSquash-dodgeCrouch*.12; torso.scale.x=1+landingSquash*.45+dodgeCrouch*.08; torso.scale.z=1+dodgeCrouch*.08;
  const jumpPose=grounded?0:THREE.MathUtils.clamp(jumpVelocity*.09,-.55,.55);
  legPivots.forEach(pivot=>{if(!grounded)pivot.rotation.x=THREE.MathUtils.damp(pivot.rotation.x,jumpPose*-.55,10,dt);});
  armPivots.forEach((pivot,i)=>{
    if(i===1&&attackTime>0)return;
    const targetZ=grounded?(i===0?-.04:.04):(i===0?-.12:.12);
    pivot.rotation.z=THREE.MathUtils.damp(pivot.rotation.z,targetZ,10,dt);
  });
  for (const enemy of enemies) {
    const data = enemy.userData;
    updateElementalReaction(enemy,dt);
    if (!data.alive) {
      if(data.deathElapsed!==undefined && enemy.visible){
        data.deathElapsed+=dt;
        const t=THREE.MathUtils.clamp(data.deathElapsed/data.deathDuration,0,1);
        const eased=t*t*(3-2*t);
        enemy.rotation.z=THREE.MathUtils.damp(enemy.rotation.z,(data.isBoss?-.72:-1.18)*eased,11,dt);
        enemy.position.y=data.deathStartY-Math.sin(eased*Math.PI*.5)*(data.isBoss?.62:.42);
        enemy.scale.setScalar(data.deathStartScale*(1-eased*.72));
        if(data.animRig){
          data.animRig.arms.forEach((arm,i)=>{arm.rotation.z=THREE.MathUtils.damp(arm.rotation.z,(i===0?-.9:.9)*eased,9,dt);});
          data.animRig.legs.forEach(leg=>{leg.rotation.x=THREE.MathUtils.damp(leg.rotation.x,-.35*eased,9,dt);});
        }
        if(t>=1){enemy.visible=false;data.deathElapsed=undefined;}
      }
      continue;
    }
    const toPlayer = player.position.clone().sub(enemy.position);
    toPlayer.y = 0;
    const distance = toPlayer.length();
    data.frozenTime=Math.max(0,data.frozenTime-dt);
    if(data.stunTime>0){data.windup=0;data.attackCooldown=Math.max(data.attackCooldown,.18);}
    if(data.burnTime>0) {
      data.burnTime=Math.max(0,data.burnTime-dt); data.burnTick-=dt;
      if(data.burnTick<=0) { data.burnTick=0.6; damageEnemy(enemy,5,'#ff854c'); addImpactBurst(enemy.position.clone().add(new THREE.Vector3(0,1,0)),'#ff854c',0.35); }
    }
    enemy.position.addScaledVector(data.knockback,dt);
    data.knockback.multiplyScalar(Math.exp(-7*dt));
    if(data.frozenTime>0) {
      data.body.material.color.set('#8deaff'); data.head.material.color.set('#8deaff');
      data.body.scale.y=0.96; data.head.scale.setScalar(1.04);
    } else {
      data.body.material.color.set(data.hitFlash>0?data.flashColor:'#526273');
      data.head.material.color.set(data.hitFlash>0?data.flashColor:'#526273');
      data.body.scale.y=1; data.head.scale.setScalar(1);
    }
    const boss=data.isBoss;
    if (data.frozenTime<=0 && data.stunTime<=0 && distance > (boss?3.3:1.55) && distance < 22 && respawnTimer <= 0) {
      toPlayer.normalize();
      enemy.position.addScaledVector(toPlayer, dt * (boss ? 0.72 : 1.15));
      enemy.rotation.y = Math.atan2(toPlayer.x, toPlayer.z);
    }
    if(boss && data.core) data.core.rotation.y+=dt*(data.bossPhase===2?4.2:1.8);
    data.attackCooldown = Math.max(0, data.attackCooldown - dt);
    const attackRange=boss? (data.bossPhase===2?8:5.2):1.72;
    const windupDuration=boss ? (data.bossPhase===2?.95:.82) : .28;
    if (data.frozenTime<=0 && data.stunTime<=0 && distance < attackRange && data.attackCooldown <= 0 && respawnTimer <= 0) {
      data.windup = windupDuration;
      data.windupDuration=windupDuration;
      spawnEnemyWarning(enemy,boss?(data.bossPhase===2?8.2:5.8):1.9,boss?windupDuration:.28,boss?(data.bossPhase===2?'#b7a6ff':'#78f5e8'):'#ff9b65');
      if(boss) {
        data.attackPattern=data.bossPhase===2?(data.attackPattern+1)%2:0;
        data.attackCooldown=data.bossPhase===2?2.15:3.1;
        document.querySelector('#combat-message').textContent=data.bossPhase===2?'守護者が結晶波を準備している！距離を取ろう！':'守護者が地面を叩こうとしている！回避しよう！';
      } else data.attackCooldown=1.25;
    }
    if (data.frozenTime<=0 && data.stunTime<=0 && data.windup > 0) {
      data.windup = Math.max(0, data.windup - dt);
      const telegraph = 1 - data.windup / windupDuration;
      data.body.position.z = (boss?-.28:-.18) * telegraph;
      data.body.scale.set(1 + telegraph * (boss ? (data.bossPhase===2?.2:.13) : .08), 1 - telegraph * (boss ? .1 : .06), 1 + telegraph * (boss ? .2 : .08));
      if (data.windup === 0) {
        data.attackAnim=.34;
        data.body.scale.set(1, 1, 1);
        if(boss) {
          const phaseTwo=data.bossPhase===2;
          const duration=phaseTwo?.82:.55, radius=phaseTwo?8.2:5.8;
          spawnEnemyImpactWave(enemy,radius,phaseTwo?'#b7a6ff':'#78f5e8',duration);
          cameraShake=Math.max(cameraShake,phaseTwo?.3:.2);
          if(phaseTwo) {
            if(distance<radius && dodgeTime<=0 && !tryPerfectParry(enemy)) damagePlayer(28);
            const burst=new THREE.Mesh(new THREE.IcosahedronGeometry(.48,1),new THREE.MeshBasicMaterial({color:'#a8a0ff',wireframe:true,transparent:true,opacity:.9}));
            burst.position.copy(enemy.position).add(new THREE.Vector3(0,2.1,0)); scene.add(burst);
            const burstStart=clock.elapsedTime;
            const burstAnim=()=>{const t=(clock.elapsedTime-burstStart)/.6;if(t>=1){scene.remove(burst);burst.geometry.dispose();burst.material.dispose();return;}burst.position.y+=.035;burst.scale.setScalar(1+t*3);burst.material.opacity=.9*(1-t);requestAnimationFrame(burstAnim);};requestAnimationFrame(burstAnim);
          } else if(distance<radius && dodgeTime<=0 && !tryPerfectParry(enemy)) damagePlayer(22);
        } else {
          spawnEnemyImpactWave(enemy,2.6,'#ff9b65',.34);
          if(distance<1.9 && dodgeTime<=0 && !tryPerfectParry(enemy)){damagePlayer(12);cameraShake=Math.max(cameraShake,.2);}
        }
      }
    } else {
      data.body.position.z = THREE.MathUtils.damp(data.body.position.z, 0, 12, dt);
    }
    data.phase += dt * 2.2;
    const rig=data.animRig;
    if(rig){
      const moved=enemy.position.distanceTo(rig.lastPosition);
      const moving=THREE.MathUtils.clamp(moved/Math.max(dt,.001)/1.15,0,1);
      rig.lastPosition.copy(enemy.position);
      rig.phase+=dt*(4.8+moving*3.5);
      const stride=Math.sin(rig.phase)*moving;
      data.attackAnim=Math.max(0,(data.attackAnim||0)-dt);
      data.hitReact=Math.max(0,(data.hitReact||0)-dt);
      const attackBlend=data.attackAnim>0?Math.sin((1-data.attackAnim/.34)*Math.PI):0;
      const prepBlend=data.windup>0?THREE.MathUtils.clamp(1-data.windup/(data.windupDuration||.82),0,1):0;
      const hitBlend=data.hitReact>0?Math.sin((data.hitReact/.22)*Math.PI):0;
      rig.legs.forEach((pivot,i)=>{const side=i===0?1:-1;pivot.rotation.x=THREE.MathUtils.damp(pivot.rotation.x,stride*.58*side,12,dt);rig.lowerLegs[i].rotation.x=THREE.MathUtils.damp(rig.lowerLegs[i].rotation.x,Math.max(0,-stride*side)*.65,12,dt);});
      rig.arms.forEach((pivot,i)=>{const side=i===0?1:-1;const attack=i===1?(-1.15+attackBlend*1.75-prepBlend*.62):0;pivot.rotation.x=THREE.MathUtils.damp(pivot.rotation.x,attack-stride*.35*side-hitBlend*.5,14,dt);pivot.rotation.z=THREE.MathUtils.damp(pivot.rotation.z,(i===0?-.05:.05)+attackBlend*(i===1?-.45:0)+prepBlend*(i===1?-.12:.08),12,dt);});
      rig.body.rotation.x=THREE.MathUtils.damp(rig.body.rotation.x,-attackBlend*.16+prepBlend*.14+hitBlend*.18,10,dt);
      rig.head.rotation.x=THREE.MathUtils.damp(rig.head.rotation.x,hitBlend*.12,10,dt);
    }
    enemy.position.y = Math.sin(data.phase) * 0.025;
    if (data.hitFlash > 0) {
      data.hitFlash = Math.max(0, data.hitFlash - dt);
      if(data.frozenTime<=0) {
        data.body.material.color.set(data.hitFlash > 0 ? data.flashColor : '#526273');
        data.head.material.color.set(data.hitFlash > 0 ? data.flashColor : '#526273');
      }
    }
  }
  if (damageFlash > 0) damageFlash = Math.max(0, damageFlash - dt);
  if (respawnTimer > 0) {
    respawnTimer = Math.max(0, respawnTimer - dt);
    if (respawnTimer === 0) {
      playerHp = playerMaxHp;
      updatePlayerHealth();
      player.position.set(0, 0, 1.8);
      velocity.set(0, 0, 0);
      document.querySelector('#respawn-notice').classList.remove('visible');
      currentRegion='village'; scene.background.set('#9ab7c4'); scene.fog.color.set('#9ab7c4'); document.querySelector('.scene-label span').textContent='VILLAGE 01'; document.querySelector('.scene-label b').textContent='はじまりの村';
      document.querySelector('#combat-message').textContent = '復帰したよ！敵の攻撃に気をつけよう';
    }
  }
  if(lockedTarget){
    if(!lockedTarget.userData.alive || lockedTarget.position.distanceTo(player.position)>22 || (currentRegion==='dungeon')!==(lockedTarget.position.x>20)){
      lockedTarget=null; targetMarker.visible=false; document.querySelector('#mobile-lock').textContent='ロック';
    } else {
      const aim=lockedTarget.position.clone().sub(player.position); aim.y=0;
      if(aim.lengthSq()>.001){
        const desiredYaw=Math.atan2(-aim.x,-aim.z);
        const delta=Math.atan2(Math.sin(desiredYaw-yaw),Math.cos(desiredYaw-yaw));
        yaw+=delta*(1-Math.exp(-5.5*dt));
        player.rotation.y=THREE.MathUtils.damp(player.rotation.y,Math.atan2(aim.x,aim.z),10,dt);
      }
      targetMarker.position.set(lockedTarget.position.x,.12,lockedTarget.position.z);
      targetMarker.rotation.z+=dt*1.2;
      targetMarker.material.opacity=.62+Math.sin(clock.elapsedTime*7)*.22;
      targetMarker.scale.setScalar(lockedTarget.userData.isBoss?1.8:1+Math.sin(clock.elapsedTime*5)*.08);
    }
  }
  cameraShake=Math.max(0,cameraShake-dt*1.9);
  cameraPulse=Math.max(0,cameraPulse-dt*18);
  spellFlash=Math.max(0,spellFlash-dt*2.8);
  spellFlashLayer.style.background=spellFlashColor;
  spellFlashLayer.style.opacity=String(spellFlash*.42);
  const target = player.position.clone().add(new THREE.Vector3(0, cameraMode === 'FPS' ? 2.0 : 1.3, 0));
  const distance = cameraMode === 'FPS' ? 0.12 : 7.5;
  const desired = target.clone().add(new THREE.Vector3(Math.sin(yaw) * distance, Math.sin(pitch) * distance + (cameraMode === 'FPS' ? 0 : 2.0), Math.cos(yaw) * distance));
  camera.position.lerp(desired, 1 - Math.pow(0.001, dt));
  if(cameraShake>0){
    const shake= cameraShake*(cameraMode==='FPS'?1:.72);
    camera.position.x+=(Math.sin(clock.elapsedTime*47)+Math.sin(clock.elapsedTime*73)*.45)*shake*.045;
    camera.position.y+=(Math.cos(clock.elapsedTime*59)+Math.sin(clock.elapsedTime*37)*.35)*shake*.035;
  }
  camera.fov=THREE.MathUtils.damp(camera.fov,55+cameraPulse,12,dt);camera.updateProjectionMatrix();
  camera.lookAt(lockedTarget?lockedTarget.position.clone().add(new THREE.Vector3(0,1.15,0)):target.clone().add(new THREE.Vector3(-Math.sin(yaw) * 3, pitch * 2, -Math.cos(yaw) * 3)));
  rune.rotation.z += dt * 0.25;
  renderer.render(scene, camera);
}
const restoredSave=loadGame();
updatePlayerHealth();
updateMana();
updateProgression();
updateEquipment();
updateLootUI();
renderQuests();
if(restoredSave) document.querySelector('#combat-message').textContent='前回の冒険を続きから再開したよ！';
animate();

document.querySelector('#start-button').addEventListener('click', () => creator.classList.add('open'));