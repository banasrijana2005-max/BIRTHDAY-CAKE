import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const BIRTHDAY_PHRASES = [
  { text: 'Happy Birthday', rtl: false },
  { text: '¡Feliz Cumpleaños!', rtl: false },
  { text: 'Joyeux Anniversaire', rtl: false },
  { text: 'Alles Gute zum Geburtstag', rtl: false },
  { text: 'Buon Compleanno', rtl: false },
  { text: 'Feliz Aniversário', rtl: false },
  { text: 'お誕生日おめでとう', rtl: false },
  { text: '생일 축하합니다', rtl: false },
  { text: '生日快乐', rtl: false },
  { text: 'जन्मदिन मुबारक हो', rtl: false },
  { text: 'শুভ জন্মদিন', rtl: false },
  { text: 'عيد ميلاد سعيد', rtl: true },
  { text: 'سالگرہ مبارک', rtl: true },
  { text: 'С днём рождения', rtl: false },
  { text: 'Doğum günün kutlu olsun', rtl: false },
  { text: 'Maligayang Kaarawan', rtl: false },
  { text: 'Chúc Mừng Sinh Nhật', rtl: false },
  { text: 'Heri ya Siku ya Kuzaliwa', rtl: false }
];

const MORE_BIRTHDAY_PHRASES = [
  { text: 'Útónà ọma n’ụbọchị ọmụmụ', rtl: false },
  { text: 'Barka da ranar haihuwa', rtl: false },
  { text: 'Ku happy birthday', rtl: false },
  { text: 'Isiku lokuzalwa elihle', rtl: false },
  { text: 'Usuku lokuzalwa olumnandi', rtl: false },
  { text: 'Letsatsi le monate la tswalo', rtl: false },
  { text: 'Letsatsi le le monate la matsalo', rtl: false },
  { text: 'Bizu rinaku ra mbebo', rtl: false },
  { text: 'Inyanga yekutalwa emnandi', rtl: false },
  { text: 'መልካም ልደት', rtl: false },
  { text: 'ርሑስ በዓል ልደት', rtl: false },
  { text: 'Baga guyyaa dhalootaa geessan', rtl: false },
  { text: 'Arahabaina nahatrarina ny tsingerintaona', rtl: false },
  { text: 'Gelukkige verjaarsdag', rtl: false },
  { text: 'Gelukkige verjaardag', rtl: false },
  { text: 'Tillykke med fødselsdagen', rtl: false },
  { text: 'Gratulerer med dagen', rtl: false },
  { text: 'Grattis på födelsedagen', rtl: false },
  { text: 'Til hamingju með afmælið', rtl: false },
  { text: 'Tillukku við føðingardegnum', rtl: false },
  { text: 'Hyvää syntymäpäivää', rtl: false },
  { text: 'Palju õnne sünnipäevaks', rtl: false },
  { text: 'Daudz laimes dzimšanas dienā', rtl: false },
  { text: 'Su gimtadieniu', rtl: false },
  { text: 'Wszystkiego najlepszego', rtl: false },
  { text: 'Všechno nejlepší k narozeninám', rtl: false },
  { text: 'Všetko najlepšie k narodeninám', rtl: false },
  { text: 'Boldog születésnapot', rtl: false },
  { text: 'La mulți ani', rtl: false },
  { text: 'Честит рожден ден', rtl: false },
  { text: 'Срећан рођендан', rtl: false },
  { text: 'Sretan rođendan', rtl: false },
  { text: 'Sretan rođendan', rtl: false },
  { text: 'Vse najboljše za rojstni dan', rtl: false },
  { text: 'Среќен роденден', rtl: false },
  { text: 'Gëzuar ditëlindjen', rtl: false },
  { text: 'Χρόνια πολλά', rtl: false },
  { text: 'З днем народження', rtl: false },
  { text: 'З днём нараджэння', rtl: false },
  { text: 'გილოცავ დაბადების დღეს', rtl: false },
  { text: 'Շնորհավոր ծնունդդ', rtl: false },
  { text: 'Lá breithe shona dhuit', rtl: false },
  { text: 'Co-là-breith sona dhut', rtl: false },
  { text: 'Penblwydd hapus', rtl: false },
  { text: 'Deiz-ha-bloaz laouen', rtl: false },
  { text: 'Zorionak', rtl: false },
  { text: 'Per molts anys', rtl: false },
  { text: 'Feliz aniversario', rtl: false },
  { text: 'Vill Gléck fir de Gebuertsdag', rtl: false },
  { text: 'Awguri għal għeluq sninek', rtl: false },
  { text: 'Feliĉan naskiĝtagon', rtl: false },
  { text: 'Felix dies natalis', rtl: false },
  { text: 'تولدت مبارک', rtl: true },
  { text: 'کلیزه مو مبارک شه', rtl: true },
  { text: 'Rojbûna te pîroz be', rtl: false },
  { text: 'Ad günün mübarək', rtl: false },
  { text: 'Туған күніңмен', rtl: false },
  { text: 'Tug‘ilgan kuningiz bilan', rtl: false },
  { text: 'Туулган күнүң менен', rtl: false },
  { text: 'Зодрӯз муборак', rtl: false },
  { text: 'Doglan günüň bilen', rtl: false },
  { text: 'Төрсөн өдрийн мэнд хүргэе', rtl: false },
  { text: 'སྐྱེས་སྐར་བཟང་པོ།', rtl: false },
  { text: 'تۇغۇلغان كۈنىڭىزگە مۇبارەك', rtl: true },
  { text: 'יום הולדת שמח', rtl: true },
  { text: 'מזל טוב צום געבורטסטאָג', rtl: true },
  { text: 'वाढदिवसाच्या हार्दिक शुभेच्छा', rtl: false },
  { text: 'જન્મદિવસની હાર્દિક શુભેચ્છા', rtl: false },
  { text: 'ਜਨਮਦਿਨ ਮੁਬਾਰਕ', rtl: false },
  { text: 'இனிய பிறந்தநாள் வாழ்த்துக்கள்', rtl: false },
  { text: 'పుట్టినరోజు శుభాకాంక్షలు', rtl: false },
  { text: 'ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು', rtl: false },
  { text: 'ജന്മദിനാശംസകൾ', rtl: false },
  { text: 'ଜନ୍ମଦିନର ଶୁଭେચ્છા', rtl: false },
  { text: 'জন্মদিনৰ শুভেচ্ছা', rtl: false },
  { text: 'සුභ උපන්දිනයක්', rtl: false },
  { text: 'जन्मदिनको शुभकामना', rtl: false },
  { text: 'जन्मदिवसाभिनन्दनम्', rtl: false },
  { text: 'جنم ڏينھن جون واڌايون', rtl: true },
  { text: 'زانٛہ دۄہ مُبارَک', rtl: true },
  { text: 'สุขสันต์วันเกิด', rtl: false },
  { text: 'ສຸກສັນວັນເກີດ', rtl: false },
  { text: 'រីករាយថ្ងៃកំណើត', rtl: false },
  { text: 'မွေးနေ့ဆုမွန်ကောင်း', rtl: false },
  { text: 'Selamat ulang tahun', rtl: false },
  { text: 'Selamat hari jadi', rtl: false },
  { text: 'Sugeng tanggap warsa', rtl: false },
  { text: 'Wilujeng tepang taun', rtl: false },
  { text: 'Rahajeng nyanggra rahina embas', rtl: false },
  { text: 'Malipayong adlawng natawhan', rtl: false },
  { text: 'Naragsak nga aldaw ti panakaiyanak', rtl: false },
  { text: 'Rā whānau ki a koe', rtl: false },
  { text: 'Hauʻoli lā hānau', rtl: false },
  { text: 'Manuia le aso fanau', rtl: false },
  { text: 'Maʻu ha ʻaho fāʻeleʻi fiefia', rtl: false },
  { text: 'Siganisucu marau', rtl: false },
  { text: 'Mahana fānau maitaʻi', rtl: false },
  { text: 'Bòn fèt anivèsè', rtl: false },
  { text: 'Kuska hunt’ay punchayki', rtl: false }
];

const ALL_PHRASES = [...BIRTHDAY_PHRASES, ...MORE_BIRTHDAY_PHRASES];

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(0, 4.4, 14.5);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const maxAniso = renderer.capabilities.getMaxAnisotropy();

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.target.set(0, 0.5, 0);

const textureCache = new Map();

function getPhraseTexture(phrase, colorHex) {
  const key = `${phrase.text}|${colorHex}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(8, 5, 16, 0.62)';
  const padX = 90;
  const padY = 48;
  ctx.beginPath();
  ctx.roundRect(padX, padY, canvas.width - padX * 2, canvas.height - padY * 2, 72);
  ctx.fill();

  ctx.direction = phrase.rtl ? 'rtl' : 'ltr';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  let fontSize = 112;
  const maxWidth = canvas.width - 240;
  ctx.font = `700 ${fontSize}px "Segoe UI", "Noto Sans", "Arial Unicode MS", sans-serif`;
  const measured = ctx.measureText(phrase.text).width;
  if (measured > maxWidth) {
    fontSize = Math.max(64, Math.floor(fontSize * (maxWidth / measured)));
    ctx.font = `700 ${fontSize}px "Segoe UI", "Noto Sans", "Arial Unicode MS", sans-serif`;
  }

  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  ctx.strokeStyle = 'rgba(5, 3, 12, 0.95)';
  ctx.lineWidth = 14;
  ctx.strokeText(phrase.text, canvas.width / 2, canvas.height / 2 + 2);

  ctx.fillStyle = colorHex;
  ctx.fillText(phrase.text, canvas.width / 2, canvas.height / 2 + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAniso, 16);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

function createCurvedLabelGeometry(radius, arcAngle, height) {
  const segs = 12;
  const geo = new THREE.PlaneGeometry(1, height, segs, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) + 0.5;
    const theta = (u - 0.5) * arcAngle;
    pos.setXYZ(i, Math.sin(theta) * radius, pos.getY(i), Math.cos(theta) * radius);
  }
  geo.computeVertexNormals();
  return geo;
}

const cakeGroup = new THREE.Group();
scene.add(cakeGroup);

const elements = [];
let cursor = 0;

function registerFlyingElement(mesh, targetPos, targetQuat, yForOrder, opts = {}) {
  const side = cursor % 2 === 0 ? -1 : 1;
  const p0 = new THREE.Vector3(
    side * (14 + (cursor % 7) * 1.4),
    yForOrder + (((cursor % 5) - 2) * 1.05),
    ((cursor % 9) - 4) * 1.3
  );
  const p1 = new THREE.Vector3(
    side * 6.2,
    yForOrder + 1.2,
    targetPos.z * 0.5 + 2.0
  );

  mesh.position.copy(p0);
  mesh.quaternion.copy(targetQuat);
  cakeGroup.add(mesh);

  const heightNorm = THREE.MathUtils.clamp((yForOrder + 2.8) / 6.2, 0, 1);
  const delay = heightNorm * 5.2 + (cursor % 6) * 0.22;
  const duration = 2.8 + (cursor % 5) * 0.35;

  elements.push({
    mesh,
    p0,
    p1,
    targetPos,
    targetQuat,
    delay,
    duration,
    isFlame: !!opts.isFlame,
    phase: cursor * 0.7
  });
}

function addCurvedPhrase(radius, y, angle, arcAngle, height, palette, opts = {}) {
  const phrase = ALL_PHRASES[cursor % ALL_PHRASES.length];
  const hex = palette[cursor % palette.length];
  cursor++;

  const geo = createCurvedLabelGeometry(radius, arcAngle, height);
  const mat = new THREE.MeshBasicMaterial({
    map: getPhraseTexture(phrase, hex),
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending
  });

  const mesh = new THREE.Mesh(geo, mat);
  const targetPos = new THREE.Vector3(0, y, 0);
  const targetQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, angle, 0));
  registerFlyingElement(mesh, targetPos, targetQuat, y, opts);
}

function addFlatPhrase(pos, rotEuler, scaleX, scaleY, palette, opts = {}) {
  const phrase = ALL_PHRASES[cursor % ALL_PHRASES.length];
  const hex = palette[cursor % palette.length];
  cursor++;

  const geo = new THREE.PlaneGeometry(scaleX, scaleY);
  const mat = new THREE.MeshBasicMaterial({
    map: getPhraseTexture(phrase, hex),
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending
  });

  const mesh = new THREE.Mesh(geo, mat);
  const targetPos = pos.clone();
  const targetQuat = new THREE.Quaternion().setFromEuler(rotEuler);
  registerFlyingElement(mesh, targetPos, targetQuat, pos.y, opts);
}

function buildRing(radius, y, count, height, palette, opts = {}) {
  const arc = ((Math.PI * 2) / count) * 1.04;
  for (let i = 0; i < count; i++) {
    addCurvedPhrase(radius, y, (i / count) * Math.PI * 2, arc, height, palette, opts);
  }
}

function buildTopDisk(radius, y, rings, palette) {
  for (let r = 1; r <= rings; r++) {
    const rr = (r / rings) * radius;
    const count = Math.max(6, Math.round(r * 5));
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const pos = new THREE.Vector3(Math.cos(angle) * rr, y, Math.sin(angle) * rr);
      const rot = new THREE.Euler(-Math.PI / 2, 0, -angle + Math.PI / 2);
      addFlatPhrase(pos, rot, 1.45, 0.28, palette);
    }
  }
}

function buildTier({ radius, yBase, height, rows, perRow, wallPalette, rimPalette, dripPalette }) {
  for (let row = 0; row < rows; row++) {
    const t = rows === 1 ? 0 : row / (rows - 1);
    const y = yBase + t * height;
    buildRing(radius, y, perRow, (height / rows) * 1.06, wallPalette);
  }

  const dripCount = Math.floor(perRow * 0.75);
  for (let i = 0; i < dripCount; i++) {
    const angle = (i / dripCount) * Math.PI * 2;
    const dripLen = 0.3 + (i % 3) * 0.14;
    const y = yBase + height - dripLen * 0.45;
    addCurvedPhrase(radius + 0.16, y, angle, ((Math.PI * 2) / dripCount) * 0.85, dripLen, dripPalette);
  }

  buildRing(radius + 0.1, yBase + height + 0.08, Math.floor(perRow * 0.8), 0.28, rimPalette);
  buildTopDisk(radius * 0.92, yBase + height + 0.04, 2, rimPalette);
}

buildRing(4.35, -2.55, 18, 0.32, ['#e2e8f0', '#f8fafc', '#cbd5e1']);
buildRing(1.15, -2.22, 10, 0.55, ['#cbd5e1', '#e2e8f0']);
buildTopDisk(4.0, -2.38, 2, ['#f1f5f9', '#ffffff']);

buildTier({
  radius: 3.35,
  yBase: -1.9,
  height: 1.75,
  rows: 5,
  perRow: 14,
  wallPalette: ['#fbcfe8', '#f9a8d4', '#fdf2f8'],
  rimPalette: ['#fef08a', '#fef9c3', '#fde047'],
  dripPalette: ['#fff1f2', '#ffe4e6', '#ffffff']
});

buildTier({
  radius: 2.15,
  yBase: -0.05,
  height: 1.45,
  rows: 4,
  perRow: 11,
  wallPalette: ['#ddd6fe', '#c4b5fd', '#eff6ff'],
  rimPalette: ['#fbcfe8', '#fef08a', '#ffffff'],
  dripPalette: ['#fdf2f8', '#eff6ff', '#f5f3ff']
});

const candleOffsets = [
  [0, 0],
  [1.05, 0],
  [-1.05, 0],
  [0, 1.05],
  [0, -1.05]
];

for (const [cx, cz] of candleOffsets) {
  const baseY = 1.48;
  for (let s = 0; s < 4; s++) {
    const y = baseY + s * 0.28;
    const stripePalette = s % 2 === 0 ? ['#fda4af', '#fb7185'] : ['#fef9c3', '#fde047'];
    addFlatPhrase(new THREE.Vector3(cx, y, cz), new THREE.Euler(0, 0, 0), 0.85, 0.28, stripePalette);
    addFlatPhrase(new THREE.Vector3(cx, y, cz), new THREE.Euler(0, Math.PI / 2, 0), 0.85, 0.28, stripePalette);
  }

  for (let f = 0; f < 2; f++) {
    const fy = baseY + 1.2 + f * 0.24;
    const scale = f === 0 ? 0.76 : 0.54;
    addFlatPhrase(
      new THREE.Vector3(cx, fy, cz),
      new THREE.Euler(0, 0, 0),
      scale,
      scale * 0.44,
      ['#fffbeb', '#fde047', '#fb923c'],
      { isFlame: true, additive: true }
    );
  }
}

let startTime = performance.now();
let spin = true;

function resetAnimation() {
  startTime = performance.now();
  for (const el of elements) {
    el.mesh.position.copy(el.p0);
    el.mesh.material.opacity = 0;
  }
}

document.getElementById('replayBtn')?.addEventListener('click', resetAnimation);
document.getElementById('toggleSpin')?.addEventListener('click', (e) => {
  spin = !spin;
  e.target.textContent = spin ? 'Pause Rotation' : 'Resume Rotation';
});

const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();
const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);

function animate(now) {
  requestAnimationFrame(animate);
  const t = (now - startTime) / 1000;

  if (spin) {
    cakeGroup.rotation.y = t * 0.08;
  }

  for (const el of elements) {
    const local = (t - el.delay) / el.duration;
    if (local <= 0) {
      el.mesh.material.opacity = 0;
      continue;
    }
    const p = Math.min(local, 1);
    const e = easeOutQuart(p);

    tmpA.lerpVectors(el.p0, el.p1, e);
    tmpB.lerpVectors(el.p1, el.targetPos, e);
    el.mesh.position.lerpVectors(tmpA, tmpB, e);
    el.mesh.material.opacity = Math.min(p * 1.35, 0.98);

    if (el.isFlame && p === 1) {
      el.mesh.position.y = el.targetPos.y + Math.sin(t * 10 + el.phase) * 0.035;
      const s = 1 + Math.sin(t * 12 + el.phase) * 0.06;
      el.mesh.scale.set(s, s, 1);
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate(performance.now());