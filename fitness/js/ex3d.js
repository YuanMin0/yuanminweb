/* MediFit · 动作 3D 动图（程序化人体模型 + 关键姿势动画，Three.js 本地打包，无外部请求）
   - 用法：import { mountEx3D } from './ex3d.js?v=1'; mountEx3D(hostEl, exercise);
   - 全部 36 个动作共用一套骨架：每个动作定义起始姿势 A 与结束姿势 B（角度制），
     播放时在 A ↔ B 之间按余弦缓动往返；肌群按 exercises.json 的 primary / secondary 着色。
   - 低配 / 无 WebGL 环境自动降级为文字提示，不影响页面其他功能。 */
import * as THREE from './vendor/three.module.min.js?v=1';

const D = Math.PI / 180;

/* 中文肌群 → 模型肌群块 */
const MUSCLE_MAP = {
  '股四头肌': ['quads'], '臀大肌': ['glutes'], '腘绳肌': ['hams'], '竖脊肌': ['erectors'],
  '胸大肌': ['chest'], '胸大肌上束': ['chest'], '胸大肌下束': ['chest'],
  '背阔肌': ['lats'], '斜方肌': ['traps'], '斜方肌上部': ['traps'], '斜方肌中部': ['traps'], '斜方肌中下部': ['traps'],
  '三角肌前束': ['delts'], '三角肌中束': ['delts'], '三角肌后束': ['delts'], '后束三角肌': ['delts'],
  '肱三头肌': ['triceps'], '肱二头肌': ['biceps'],
  '腹直肌': ['abs'], '腹直肌下部': ['abs'], '腹横肌': ['abs'], '核心': ['abs', 'erectors'],
  '腓肠肌': ['calves'], '比目鱼肌': ['calves'], '前臂': ['forearms']
};
const ALL_MUSCLES = ['chest', 'abs', 'erectors', 'lats', 'traps', 'delts', 'biceps', 'triceps', 'forearms', 'glutes', 'quads', 'hams', 'calves'];

/* ---------- 姿势：角度均为「屈曲为正」（度），由 applyPose 换算成骨骼旋转 ---------- */
const POSE_DEFAULT = {
  rootX: 0, rootY: 0.98, rootZ: 0, rootRX: 0, rootRY: 0, rootRZ: 0,
  pelvisRX: 0, spineX: 0, spineY: 0, spineZ: 0, chestX: 0, neckX: 0,
  shrug: 0,
  shLx: 0, shLy: 0, shLz: 0, elLx: 0, wrLx: 0, shRx: 0, shRy: 0, shRz: 0, elRx: 0, wrRx: 0,
  hipLx: 0, hipLy: 0, hipLz: 0, kneeLx: 0, ankLx: 0, hipRx: 0, hipRy: 0, hipRz: 0, kneeRx: 0, ankRx: 0
};
const POSE_KEYS = Object.keys(POSE_DEFAULT);

/** 对称姿势：写了 L 侧的键自动补 R 侧 */
function sym(p) {
  const o = Object.assign({}, p);
  Object.keys(p).forEach((k) => {
    if (k.indexOf('L') >= 0) {
      const r = k.replace('L', 'R');
      if (!(r in p)) o[r] = p[k];
    }
  });
  return o;
}

/* 脚底采样点（踝关节局部坐标），用于自动落地：把最低的脚底点贴到地面高度 */
const FOOT_PTS = [[-0.042, -0.053, -0.05], [0.042, -0.053, -0.05], [0, -0.053, 0.06], [-0.042, -0.053, 0.175], [0.042, -0.053, 0.175]];
const _gv = new THREE.Vector3();
function groundRig(rig, floorY, plantZ) {
  rig.root.updateMatrixWorld(true);
  let low = Infinity, az = 0;
  for (const an of [rig.ankleL, rig.ankleR]) {
    for (const pt of FOOT_PTS) {
      _gv.set(pt[0], pt[1], pt[2]).applyMatrix4(an.matrixWorld);
      if (_gv.y < low) low = _gv.y;
    }
    _gv.set(0, 0, 0).applyMatrix4(an.matrixWorld);
    az += _gv.z;
  }
  az /= 2;
  if (low < Infinity) rig.root.position.y += floorY - low;
  if (plantZ != null) rig.root.position.z += plantZ - az;
}
/** 计算 A 姿势下双脚踝的平均 z（作为脚踩原地的锚点） */
function plantZOf(rig, poseA) {
  applyPose(rig, poseA, false);
  rig.root.updateMatrixWorld(true);
  rig.ankleL.getWorldPosition(_gv); const zl = _gv.z;
  rig.ankleR.getWorldPosition(_gv); return (zl + _gv.z) / 2;
}

function applyPose(rig, p, groundY, plantZ) {
  const v = (k) => (p[k] == null ? POSE_DEFAULT[k] : p[k]);
  rig.root.position.set(v('rootX'), v('rootY'), v('rootZ'));
  rig.root.rotation.set(v('rootRX') * D, v('rootRY') * D, v('rootRZ') * D);
  rig.pelvis.rotation.x = v('pelvisRX') * D;
  rig.spine.rotation.set(v('spineX') * D, v('spineY') * D, v('spineZ') * D);
  rig.chest.rotation.x = v('chestX') * D;
  rig.neck.rotation.x = v('neckX') * D;
  rig.shoulderL.rotation.set(-v('shLx') * D, v('shLy') * D, v('shLz') * D);
  rig.shoulderR.rotation.set(-v('shRx') * D, -v('shRy') * D, -v('shRz') * D);
  rig.elbowL.rotation.x = -v('elLx') * D;
  rig.elbowR.rotation.x = -v('elRx') * D;
  rig.wristL.rotation.x = -v('wrLx') * D;
  rig.wristR.rotation.x = -v('wrRx') * D;
  rig.shoulderL.position.y = 0.115 + v('shrug') * 0.001;
  rig.shoulderR.position.y = 0.115 + v('shrug') * 0.001;
  rig.hipL.rotation.set(-v('hipLx') * D, v('hipLy') * D, v('hipLz') * D);
  rig.hipR.rotation.set(-v('hipRx') * D, -v('hipRy') * D, -v('hipRz') * D);
  rig.kneeL.rotation.x = v('kneeLx') * D;
  rig.kneeR.rotation.x = v('kneeRx') * D;
  rig.ankleL.rotation.x = -v('ankLx') * D;
  rig.ankleR.rotation.x = -v('ankRx') * D;
  if (groundY !== false) groundRig(rig, groundY || 0, plantZ);
}

function lerpPose(A, B, s) {
  const a = A || {}, b = B || {};
  const out = {};
  for (let i = 0; i < POSE_KEYS.length; i++) {
    const k = POSE_KEYS[i];
    const va = a[k] == null ? POSE_DEFAULT[k] : a[k];
    const vb = b[k] == null ? POSE_DEFAULT[k] : b[k];
    out[k] = va + (vb - va) * s;
  }
  return out;
}

/* ---------- 动作表：A 起始姿势 / B 结束姿势（度），props 器械，tracker 轨迹跟踪点 ---------- */
const EX3D = {
  'bb-squat': {
    A: sym({ rootY: 0.98, hipLx: 4, hipLz: 10, kneeLx: 4, shLx: -45, shLy: 132, shLz: -24, elLx: 155 }),
    B: sym({ rootY: 0.67, rootZ: -0.10, rootRX: 20, spineX: 8, hipLx: 95, hipLz: 18, kneeLx: 100, ankLx: 25, shLx: -12, shLy: 148, shLz: -23, elLx: 147 }),
    props: ['barbell'], bar: 'back', tracker: 'bar', cam: { y: 0.85, d: 3.4 }
  },
  'goblet-squat': {
    A: sym({ rootY: 0.98, hipLx: 4, hipLz: 10, kneeLx: 4, shLx: 52, shLz: 10, elLx: 112 }),
    B: sym({ rootY: 0.67, rootZ: -0.10, rootRX: 20, spineX: 8, hipLx: 95, hipLz: 18, kneeLx: 100, ankLx: 25, shLx: 52, shLz: 10, elLx: 112 }),
    props: ['goblet'], tracker: 'bar', cam: { y: 0.85, d: 3.4 }
  },
  'leg-press': {
    A: sym({ rootY: 0.55, rootZ: -0.45, rootRX: -35, hipLx: 82, hipLz: 10, kneeLx: 108, ankLx: 12, shLx: 22, shLz: 22, elLx: 72 }),
    B: sym({ rootY: 0.55, rootZ: -0.45, rootRX: -35, hipLx: 78, hipLz: 10, kneeLx: 12, ankLx: 5, shLx: 22, shLz: 22, elLx: 72 }),
    ground: false, props: ['legPress'], tracker: 'footL', cam: { y: 0.62, d: 3.6 }
  },
  'bw-squat': {
    A: sym({ rootY: 0.98, hipLx: 4, hipLz: 10, kneeLx: 4, shLx: 78, shLz: 8, elLx: 8 }),
    B: sym({ rootY: 0.67, rootZ: -0.10, rootRX: 22, spineX: 8, hipLx: 95, hipLz: 18, kneeLx: 100, ankLx: 27, shLx: 78, shLz: 8, elLx: 8 }),
    props: [], tracker: 'hip', cam: { y: 0.85, d: 3.4 }
  },
  'deadlift': {
    A: sym({ rootY: 0.90, rootZ: -0.06, rootRX: 58, spineX: 8, hipLx: 80, hipLz: 10, kneeLx: 50, ankLx: 28, shLx: 66, shLz: 14, elLx: 6 }),
    B: sym({ rootY: 0.98, rootRX: 4, hipLx: 4, hipLz: 8, kneeLx: 4, ankLx: 4, shLx: 6, shLz: 10, elLx: 6 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 0.82, d: 3.5 }
  },
  'rdl': {
    A: sym({ rootY: 0.94, rootZ: -0.14, rootRX: 72, spineX: 6, hipLx: 78, hipLz: 8, kneeLx: 18, ankLx: 12, shLx: 78, shLz: 12, elLx: 4 }),
    B: sym({ rootY: 0.98, rootRX: 4, hipLx: 4, hipLz: 8, kneeLx: 4, ankLx: 4, shLx: 6, shLz: 10, elLx: 4 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 0.82, d: 3.5 }
  },
  'rack-pull': {
    A: sym({ rootY: 0.86, rootZ: -0.06, rootRX: 45, spineX: 8, hipLx: 62, hipLz: 10, kneeLx: 48, ankLx: 31, shLx: 53, shLz: 14, elLx: 6 }),
    B: sym({ rootY: 0.98, rootRX: 5, hipLx: 5, hipLz: 8, kneeLx: 5, ankLx: 5, shLx: 8, shLz: 10, elLx: 6 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 0.82, d: 3.5 }
  },
  'power-clean': {
    A: sym({ rootY: 0.88, rootZ: -0.06, rootRX: 55, spineX: 8, hipLx: 78, hipLz: 10, kneeLx: 52, ankLx: 29, shLx: 63, shLz: 14, elLx: 6 }),
    B: sym({ rootY: 0.92, rootRX: 2, hipLx: 18, hipLz: 12, kneeLx: 22, ankLx: 6, shLx: 25, shLz: 22, elLx: 135 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 0.9, d: 3.5 }
  },
  'hip-thrust': {
    A: sym({ rootY: 0.31, rootZ: 0, rootRX: -62, hipLx: 61, hipLz: 14, kneeLx: 126, ankLx: 3, shLx: 18, shLz: 22, elLx: 84 }),
    B: sym({ rootY: 0.52, rootZ: 0, rootRX: -88, hipLx: 3, hipLz: 14, kneeLx: 104, ankLx: 13, shLx: 18, shLz: 22, elLx: 84 }),
    props: ['bench', 'barbell'], bar: 'hips', bench: { z: -0.52 }, tracker: 'hip', cam: { y: 0.55, d: 3.5 }
  },
  'glute-bridge': {
    A: sym({ rootY: 0.16, rootZ: -0.05, rootRX: -92, hipLx: 50, hipLz: 14, kneeLx: 140, ankLx: -2, shLx: 15, shLz: 30, elLx: 60 }),
    B: sym({ rootY: 0.42, rootZ: -0.05, rootRX: -120, hipLx: -10, hipLz: 14, kneeLx: 110, ankLx: 0, shLx: 15, shLz: 30, elLx: 60 }),
    props: [], tracker: 'hip', cam: { y: 0.42, d: 3.3 }
  },
  'leg-curl': {
    A: sym({ rootY: 0.57, rootZ: -0.25, rootRX: 90, hipLx: 0, hipLz: 6, kneeLx: 8, ankLx: 10, shLx: 0, shLz: 14, elLx: 22 }),
    B: sym({ rootY: 0.57, rootZ: -0.25, rootRX: 90, hipLx: 0, hipLz: 6, kneeLx: 112, ankLx: 10, shLx: 0, shLz: 14, elLx: 22 }),
    ground: false, props: ['bench'], bench: { z: -0.10 }, tracker: 'footL', cam: { y: 0.52, d: 3.4 }
  },
  'calf-raise': {
    A: sym({ rootY: 1.06, hipLx: 3, kneeLx: 3, ankLx: 15, shLx: 4, shLz: 10, elLx: 6 }),
    B: sym({ rootY: 1.16, hipLx: 2, kneeLx: 2, ankLx: -30, shLx: 4, shLz: 10, elLx: 6 }),
    floor: 0.10, props: ['stepBox'], tracker: 'hip', cam: { y: 0.9, d: 3.8 }
  },
  'back-extension': {
    A: sym({ rootY: 0.90, rootZ: 0.06, rootRX: 85, spineX: 15, hipLx: 90, hipLz: 8, kneeLx: 8, ankLx: 3, shLx: 35, shLz: 8, elLx: 110 }),
    B: sym({ rootY: 0.93, rootZ: 0.06, rootRX: 15, spineX: 0, hipLx: 20, hipLz: 8, kneeLx: 8, ankLx: 3, shLx: 35, shLz: 8, elLx: 110 }),
    props: ['romanPad'], tracker: 'head', cam: { y: 0.85, d: 3.4 }
  },
  'bb-bench': {
    A: sym({ rootY: 0.61, rootZ: -0.05, rootRX: -90, hipLx: 5, hipLz: 12, kneeLx: 88, ankLx: -7, shLx: 88, shLz: 28, elLx: 8 }),
    B: sym({ rootY: 0.61, rootZ: -0.05, rootRX: -90, hipLx: 5, hipLz: 12, kneeLx: 88, ankLx: -7, shLx: 62, shLz: 30, elLx: 92 }),
    ground: false, props: ['bench', 'barbell'], bench: { z: -0.35 }, tracker: 'bar', cam: { y: 0.6, d: 3.3 }
  },
  'db-bench': {
    A: sym({ rootY: 0.61, rootZ: -0.05, rootRX: -90, hipLx: 5, hipLz: 12, kneeLx: 88, ankLx: -7, shLx: 82, shLz: 34, elLx: 15 }),
    B: sym({ rootY: 0.61, rootZ: -0.05, rootRX: -90, hipLx: 5, hipLz: 12, kneeLx: 88, ankLx: -7, shLx: 58, shLz: 40, elLx: 95 }),
    ground: false, props: ['bench', 'dumbbell'], bench: { z: -0.35 }, tracker: 'handL', cam: { y: 0.6, d: 3.3 }
  },
  'incline-db-press': {
    A: sym({ rootY: 0.58, rootZ: 0.02, rootRX: -60, hipLx: 30, hipLz: 12, kneeLx: 85, ankLx: -5, shLx: 85, shLz: 30, elLx: 12 }),
    B: sym({ rootY: 0.58, rootZ: 0.02, rootRX: -60, hipLx: 30, hipLz: 12, kneeLx: 85, ankLx: -5, shLx: 55, shLz: 35, elLx: 95 }),
    ground: false, props: ['inclineBench', 'dumbbell'], tracker: 'handL', cam: { y: 0.68, d: 3.3 }
  },
  'pushup': {
    A: sym({ rootY: 0.42, rootZ: -0.10, rootRX: 70, hipLx: 0, hipLz: 8, kneeLx: 0, ankLx: -30, shLx: 70, shLz: 16, elLx: 5 }),
    B: sym({ rootY: 0.30, rootZ: -0.10, rootRX: 74, hipLx: 0, hipLz: 8, kneeLx: 0, ankLx: -30, shLx: 55, shLz: 18, elLx: 95 }),
    props: [], tracker: 'head', cam: { y: 0.42, d: 3.4 }
  },
  'dip': {
    A: sym({ rootY: 1.08, rootRX: 10, hipLx: 15, hipLz: 8, kneeLx: 80, ankLx: -15, shLx: 0, shLz: 14, elLx: 0 }),
    B: sym({ rootY: 0.90, rootRX: 12, hipLx: 15, hipLz: 8, kneeLx: 85, ankLx: -15, shLx: -8, shLz: 16, elLx: 85 }),
    ground: false, props: ['dipBars'], tracker: 'hip', cam: { y: 1.05, d: 3.5 }
  },
  'lying-triceps-ext': {
    A: sym({ rootY: 0.61, rootZ: -0.05, rootRX: -90, hipLx: 5, hipLz: 12, kneeLx: 88, ankLx: -7, shLx: 95, shLz: 20, elLx: 10 }),
    B: sym({ rootY: 0.61, rootZ: -0.05, rootRX: -90, hipLx: 5, hipLz: 12, kneeLx: 88, ankLx: -7, shLx: 78, shLz: 20, elLx: 100 }),
    ground: false, props: ['bench', 'barbell'], bench: { z: -0.35 }, tracker: 'bar', cam: { y: 0.6, d: 3.3 }
  },
  'pullup': {
    A: sym({ rootY: 1.28, hipLx: 8, hipLz: 6, kneeLx: 25, ankLx: -20, shLx: 172, shLz: 18, elLx: 6 }),
    B: sym({ rootY: 1.52, hipLx: 8, hipLz: 6, kneeLx: 35, ankLx: -20, shLx: 150, shLz: 18, elLx: 95 }),
    ground: false, barY: 2.25, props: ['pullupBar'], bar: 'fixed', tracker: 'hip', cam: { y: 1.5, d: 4.0 }
  },
  'lat-pulldown': {
    A: sym({ rootY: 0.58, rootZ: 0.02, rootRX: -8, spineX: 4, hipLx: 85, hipLz: 14, kneeLx: 95, ankLx: 2, shLx: 165, shLz: 28, elLx: 12 }),
    B: sym({ rootY: 0.58, rootZ: 0.02, rootRX: -12, spineX: 6, hipLx: 85, hipLz: 14, kneeLx: 95, ankLx: 2, shLx: 100, shLz: 22, elLx: 105 }),
    props: ['cable', 'latbar', 'seat'], cable: [0, 2.35, -0.42], seat: { y: 0.44, z: 0.02 }, tracker: 'bar', cam: { y: 0.98, d: 3.9 }
  },
  'bb-row': {
    A: sym({ rootY: 0.96, rootZ: -0.10, rootRX: 65, spineX: 8, hipLx: 73, hipLz: 8, kneeLx: 20, ankLx: 12, shLx: 73, shLz: 14, elLx: 5 }),
    B: sym({ rootY: 0.96, rootZ: -0.10, rootRX: 65, spineX: 8, hipLx: 73, hipLz: 8, kneeLx: 20, ankLx: 12, shLx: 20, shLz: 16, elLx: 135 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 0.82, d: 3.4 }
  },
  'db-row': {
    A: { rootY: 0.95, rootZ: -0.08, rootRX: 68, spineX: 6, hipLx: 74, hipLz: 8, hipRx: 74, hipRz: 8, kneeLx: 25, kneeRx: 25, ankLx: 19, ankRx: 19, shLx: 74, shLz: 18, elLx: 5, shRx: 55, shRz: 14, elRx: 18 },
    B: { rootY: 0.95, rootZ: -0.08, rootRX: 68, spineX: 6, hipLx: 74, hipLz: 8, hipRx: 74, hipRz: 8, kneeLx: 25, kneeRx: 25, ankLx: 19, ankRx: 19, shLx: 16, shLz: 20, elLx: 118, shRx: 55, shRz: 14, elRx: 18 },
    props: ['dumbbellL', 'bench'], bench: { z: -0.35, x: -0.35 }, tracker: 'handL', cam: { y: 0.82, d: 3.4 }
  },
  'seated-row': {
    A: sym({ rootY: 0.42, rootZ: 0.05, rootRX: -4, spineX: 3, hipLx: 76, hipLz: 12, kneeLx: 26, ankLx: -54, shLx: 82, shLz: 14, elLx: 8 }),
    B: sym({ rootY: 0.42, rootZ: 0.05, rootRX: 2, spineX: 2, hipLx: 76, hipLz: 12, kneeLx: 26, ankLx: -52, shLx: 8, shLz: 16, elLx: 95 }),
    props: ['cable', 'handle', 'seat'], cable: [0, 0.85, 1.05], seat: { y: 0.28, z: 0.05 }, tracker: 'bar', cam: { y: 0.72, d: 3.6 }
  },
  'face-pull': {
    A: sym({ rootY: 0.98, hipLx: 4, kneeLx: 6, shLx: 105, shLz: 28, elLx: 15 }),
    B: sym({ rootY: 0.98, hipLx: 4, kneeLx: 6, shLx: 72, shLz: 55, elLx: 125 }),
    props: ['cable', 'handle'], cable: [0, 1.55, 0.95], tracker: 'bar', cam: { y: 1.1, d: 3.6 }
  },
  'barbell-shrug': {
    A: sym({ rootY: 0.98, hipLx: 3, kneeLx: 3, shLx: 4, shLz: 12, elLx: 4, shrug: 0 }),
    B: sym({ rootY: 0.98, hipLx: 3, kneeLx: 3, shLx: 4, shLz: 12, elLx: 4, shrug: 60 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 1.0, d: 3.4 }
  },
  'inverted-row': {
    A: sym({ rootY: 0.46, rootZ: 0.10, rootRX: -68, hipLx: 0, hipLz: 6, kneeLx: 5, ankLx: -55, shLx: 100, shLz: 16, elLx: 5 }),
    B: sym({ rootY: 0.60, rootZ: 0.10, rootRX: -68, hipLx: 0, hipLz: 6, kneeLx: 5, ankLx: -55, shLx: 55, shLz: 16, elLx: 95 }),
    props: ['lowBar'], bar: 'fixed', tracker: 'hip', cam: { y: 0.68, d: 3.4 }
  },
  'ohp': {
    A: sym({ rootY: 0.98, hipLx: 3, kneeLx: 4, shLx: 22, shLz: 24, elLx: 122 }),
    B: sym({ rootY: 0.98, spineX: -3, hipLx: 2, kneeLx: 2, shLx: 168, shLz: 22, elLx: 8 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 1.25, d: 3.5 }
  },
  'db-shoulder-press': {
    A: sym({ rootY: 0.98, hipLx: 3, kneeLx: 4, shLx: 25, shLz: 30, elLx: 120 }),
    B: sym({ rootY: 0.98, spineX: -3, hipLx: 2, kneeLx: 2, shLx: 165, shLz: 26, elLx: 12 }),
    props: ['dumbbell'], tracker: 'handL', cam: { y: 1.22, d: 3.5 }
  },
  'lateral-raise': {
    A: sym({ rootY: 0.98, hipLx: 3, kneeLx: 3, shLx: 2, shLz: 10, elLx: 10 }),
    B: sym({ rootY: 0.98, hipLx: 3, kneeLx: 3, shLx: 5, shLz: 82, elLx: 12 }),
    props: ['dumbbell'], tracker: 'handL', cam: { y: 1.05, d: 3.4 }
  },
  'pike-pushup': {
    A: sym({ rootY: 0.82, rootRX: 125, hipLx: 135, hipLz: 10, kneeLx: 5, ankLx: -5, shLx: 125, shLz: 16, elLx: 5 }),
    B: sym({ rootY: 0.74, rootRX: 128, hipLx: 137, hipLz: 10, kneeLx: 5, ankLx: -5, shLx: 112, shLz: 18, elLx: 70 }),
    props: [], tracker: 'head', cam: { y: 0.68, d: 3.3 }
  },
  'lunge': {
    A: { rootY: 0.96, hipLx: 22, hipLz: 6, kneeLx: 18, ankLx: -4, hipRx: -18, hipRz: 6, kneeRx: 10, ankRx: 40, shLx: 4, shLz: 8, elLx: 6, shRx: 4, shRz: 8, elRx: 6 },
    B: { rootY: 0.78, rootRX: 4, hipLx: 85, hipLz: 8, kneeLx: 95, ankLx: 14, hipRx: -5, hipRz: 6, kneeRx: 75, ankRx: 55, shLx: 4, shLz: 8, elLx: 6, shRx: 4, shRz: 8, elRx: 6 },
    props: ['dumbbell'], tracker: 'hip', cam: { y: 0.85, d: 3.5 }
  },
  'bw-lunge': {
    A: { rootY: 0.96, hipLx: 22, hipLz: 6, kneeLx: 18, ankLx: -4, hipRx: -18, hipRz: 6, kneeRx: 10, ankRx: 40, shLx: 5, shLz: 18, elLx: 55, shRx: 5, shRz: 18, elRx: 55 },
    B: { rootY: 0.78, rootRX: 4, hipLx: 85, hipLz: 8, kneeLx: 95, ankLx: 14, hipRx: -5, hipRz: 6, kneeRx: 75, ankRx: 55, shLx: 5, shLz: 18, elLx: 55, shRx: 5, shRz: 18, elRx: 55 },
    props: [], tracker: 'hip', cam: { y: 0.85, d: 3.5 }
  },
  'bulgarian-split-squat': {
    A: { rootY: 0.98, rootZ: 0.18, hipLx: 38, hipLz: 8, kneeLx: 32, ankLx: -6, hipRx: -28, hipRz: 8, kneeRx: 78, ankRx: 106, shLx: 4, shLz: 10, elLx: 6, shRx: 4, shRz: 10, elRx: 6 },
    B: { rootY: 0.78, rootZ: 0.18, rootRX: 6, hipLx: 88, hipLz: 10, kneeLx: 98, ankLx: 16, hipRx: -42, hipRz: 8, kneeRx: 110, ankRx: 120, shLx: 4, shLz: 10, elLx: 6, shRx: 4, shRz: 10, elRx: 6 },
    props: ['bench', 'dumbbell'], bench: { z: -0.64 }, tracker: 'hip', cam: { y: 0.85, d: 3.5 }
  },
  'plank': {
    A: sym({ rootY: 0.30, rootZ: -0.05, rootRX: 80, hipLx: 0, hipLz: 8, kneeLx: 0, ankLx: -35, shLx: 80, shLz: 10, elLx: 90 }),
    B: sym({ rootY: 0.312, rootZ: -0.05, rootRX: 80, hipLx: 0, hipLz: 8, kneeLx: 0, ankLx: -35, shLx: 80, shLz: 10, elLx: 90 }),
    props: [], tracker: 'hip', cam: { y: 0.35, d: 3.4 }
  },
  'hanging-leg-raise': {
    A: sym({ rootY: 1.28, hipLx: 0, hipLz: 6, kneeLx: 10, ankLx: -15, shLx: 172, shLz: 16, elLx: 6 }),
    B: sym({ rootY: 1.28, pelvisRX: -10, hipLx: 88, hipLz: 6, kneeLx: 8, ankLx: -15, shLx: 172, shLz: 16, elLx: 6 }),
    ground: false, barY: 2.25, props: ['pullupBar'], bar: 'fixed', tracker: 'footL', cam: { y: 1.5, d: 4.0 }
  }
};

/* ---------- 模型与器械 ---------- */
function ellipsoid(parent, mat, pos, scale) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat);
  m.position.set(pos[0], pos[1], pos[2]);
  m.scale.set(scale[0], scale[1], scale[2]);
  m.castShadow = true;
  parent.add(m);
  return m;
}
function capsuleDown(parent, mat, r, len, pos) {
  const g = new THREE.CapsuleGeometry(r, len, 6, 14);
  g.translate(0, -len / 2, 0);
  const m = new THREE.Mesh(g, mat);
  if (pos) m.position.set(pos[0], pos[1], pos[2]);
  m.castShadow = true;
  parent.add(m);
  return m;
}
function capsuleMid(parent, mat, r, len, pos) {
  const g = new THREE.CapsuleGeometry(r, len, 6, 14);
  const m = new THREE.Mesh(g, mat);
  m.position.set(pos[0], pos[1], pos[2]);
  m.castShadow = true;
  parent.add(m);
  return m;
}

function buildMannequin(mats) {
  const rig = { muscles: {} };
  const addMuscle = (key, parent, pos, scale, rot) => {
    const m = ellipsoid(parent, mats.muscleIdle, pos, scale);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    (rig.muscles[key] = rig.muscles[key] || []).push(m);
  };
  const root = new THREE.Group();
  rig.root = root;
  const pelvis = new THREE.Group();
  root.add(pelvis);
  rig.pelvis = pelvis;
  ellipsoid(pelvis, mats.body, [0, -0.01, 0], [0.145, 0.10, 0.10]);
  addMuscle('glutes', pelvis, [0.08, -0.055, -0.075], [0.088, 0.09, 0.08]);
  addMuscle('glutes', pelvis, [-0.08, -0.055, -0.075], [0.088, 0.09, 0.08]);

  const spine = new THREE.Group();
  spine.position.set(0, 0.13, 0);
  pelvis.add(spine);
  rig.spine = spine;
  capsuleMid(spine, mats.body, 0.085, 0.12, [0, 0.05, 0]);
  addMuscle('abs', spine, [0.048, 0.07, 0.068], [0.05, 0.135, 0.045]);
  addMuscle('abs', spine, [-0.048, 0.07, 0.068], [0.05, 0.135, 0.045]);
  addMuscle('erectors', spine, [0.055, 0.06, -0.065], [0.04, 0.15, 0.045]);
  addMuscle('erectors', spine, [-0.055, 0.06, -0.065], [0.04, 0.15, 0.045]);

  const chest = new THREE.Group();
  chest.position.set(0, 0.16, 0);
  spine.add(chest);
  rig.chest = chest;
  capsuleMid(chest, mats.body, 0.105, 0.14, [0, 0.07, 0]);
  ellipsoid(chest, mats.body, [0, 0.10, 0.02], [0.155, 0.12, 0.095]);
  addMuscle('chest', chest, [0.072, 0.105, 0.085], [0.088, 0.09, 0.062]);
  addMuscle('chest', chest, [-0.072, 0.105, 0.085], [0.088, 0.09, 0.062]);
  addMuscle('lats', chest, [0.145, 0.05, -0.03], [0.055, 0.15, 0.085], [0, 0, -0.22]);
  addMuscle('lats', chest, [-0.145, 0.05, -0.03], [0.055, 0.15, 0.085], [0, 0, 0.22]);
  addMuscle('traps', chest, [0, 0.19, -0.03], [0.115, 0.05, 0.07]);

  const neck = new THREE.Group();
  neck.position.set(0, 0.20, 0);
  chest.add(neck);
  rig.neck = neck;
  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.10, 14), mats.body);
  neckMesh.position.y = 0.04;
  neckMesh.castShadow = true;
  neck.add(neckMesh);
  const head = new THREE.Group();
  head.position.set(0, 0.09, 0);
  neck.add(head);
  rig.head = head;
  ellipsoid(head, mats.body, [0, 0.085, 0.012], [0.095, 0.115, 0.105]);

  const mkArm = (side) => {
    const sx = side === 'L' ? 1 : -1;
    const sh = new THREE.Group();
    sh.position.set(sx * 0.205, 0.115, 0);
    chest.add(sh);
    ellipsoid(sh, mats.body, [0, 0, 0], [0.062, 0.062, 0.062]);
    capsuleDown(sh, mats.body, 0.046, 0.22, [0, 0, 0]);
    addMuscle('delts', sh, [0, 0.008, 0], [0.07, 0.068, 0.07]);
    addMuscle('biceps', sh, [0, -0.135, 0.036], [0.04, 0.105, 0.038]);
    addMuscle('triceps', sh, [0, -0.145, -0.036], [0.04, 0.112, 0.038]);
    const el = new THREE.Group();
    el.position.set(0, -0.28, 0);
    sh.add(el);
    ellipsoid(el, mats.body, [0, 0, 0], [0.042, 0.042, 0.042]);
    capsuleDown(el, mats.body, 0.036, 0.20, [0, 0, 0]);
    addMuscle('forearms', el, [0, -0.10, 0], [0.043, 0.105, 0.043]);
    const wr = new THREE.Group();
    wr.position.set(0, -0.25, 0);
    el.add(wr);
    ellipsoid(wr, mats.body, [0, -0.035, 0], [0.036, 0.05, 0.028]);
    return { sh, el, wr };
  };
  const armL = mkArm('L'), armR = mkArm('R');
  rig.shoulderL = armL.sh; rig.elbowL = armL.el; rig.wristL = armL.wr;
  rig.shoulderR = armR.sh; rig.elbowR = armR.el; rig.wristR = armR.wr;

  const mkLeg = (side) => {
    const sx = side === 'L' ? 1 : -1;
    const hip = new THREE.Group();
    hip.position.set(sx * 0.095, -0.07, 0);
    pelvis.add(hip);
    ellipsoid(hip, mats.body, [0, 0, 0], [0.075, 0.075, 0.075]);
    capsuleDown(hip, mats.body, 0.07, 0.34, [0, 0, 0]);
    addMuscle('quads', hip, [0, -0.19, 0.042], [0.058, 0.165, 0.05]);
    addMuscle('hams', hip, [0, -0.21, -0.045], [0.052, 0.165, 0.045]);
    const kn = new THREE.Group();
    kn.position.set(0, -0.42, 0);
    hip.add(kn);
    ellipsoid(kn, mats.body, [0, 0, 0], [0.055, 0.055, 0.055]);
    capsuleDown(kn, mats.body, 0.048, 0.34, [0, 0, 0]);
    addMuscle('calves', kn, [0, -0.14, -0.03], [0.04, 0.12, 0.04]);
    const an = new THREE.Group();
    an.position.set(0, -0.42, 0);
    kn.add(an);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.05, 0.23), mats.body);
    foot.position.set(0, -0.028, 0.062);
    foot.castShadow = true;
    an.add(foot);
    return { hip, kn, an };
  };
  const legL = mkLeg('L'), legR = mkLeg('R');
  rig.hipL = legL.hip; rig.kneeL = legL.kn; rig.ankleL = legL.an;
  rig.hipR = legR.hip; rig.kneeR = legR.kn; rig.ankleR = legR.an;

  root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return rig;
}

function mkBar(mats, len, plates) {
  const g = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, len, 12), mats.metal);
  bar.rotation.z = Math.PI / 2;
  g.add(bar);
  if (plates) {
    [-1, 1].forEach((s) => {
      [0, 1].forEach((i) => {
        const r = 0.20 - i * 0.03;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.034, 24), mats.plate);
        p.rotation.z = Math.PI / 2;
        p.position.x = s * (len / 2 - 0.16 + i * 0.04);
        g.add(p);
      });
    });
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function mkDumbbell(mats) {
  const g = new THREE.Group();
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.16, 10), mats.metal);
  h.rotation.z = Math.PI / 2;
  g.add(h);
  [-0.075, 0.075].forEach((x) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.04, 18), mats.plate);
    w.rotation.z = Math.PI / 2;
    w.position.x = x;
    g.add(w);
  });
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function mkBench(mats, opt) {
  opt = opt || {};
  const g = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.07, 1.12), mats.bench);
  pad.position.set(0, 0.43, 0);
  pad.castShadow = true; pad.receiveShadow = true;
  g.add(pad);
  [[-0.12, -0.42], [0.12, -0.42], [-0.12, 0.42], [0.12, 0.42]].forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.40, 0.05), mats.metal);
    leg.position.set(x, 0.20, z);
    g.add(leg);
  });
  g.position.set(opt.x || 0, 0, opt.z || -0.35);
  return g;
}
function mkInclineBench(mats) {
  const g = new THREE.Group();
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.07, 0.72), mats.bench);
  back.position.set(0, 0.52, -0.22);
  back.rotation.x = -30 * D;
  back.castShadow = true;
  g.add(back);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.07, 0.38), mats.bench);
  seat.position.set(0, 0.46, 0.28);
  seat.castShadow = true;
  g.add(seat);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.9), mats.metal);
  base.position.set(0, 0.22, -0.1);
  g.add(base);
  g.position.set(0, 0, -0.08);
  return g;
}
function mkPullupBar(mats, y, z) {
  const g = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 12), mats.metal);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, y, z || 0);
  g.add(bar);
  [-0.72, 0.72].forEach((x) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, y + 0.1, 10), mats.metal);
    post.position.set(x, (y + 0.1) / 2, z || 0);
    g.add(post);
  });
  return g;
}
function mkDipBars(mats) {
  const g = new THREE.Group();
  [-0.30, 0.30].forEach((x) => {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 10), mats.metal);
    bar.rotation.x = Math.PI / 2;
    bar.position.set(x, 0.95, 0);
    g.add(bar);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 10), mats.metal);
    post.position.set(x, 0.475, 0.38);
    g.add(post);
  });
  return g;
}
function mkSeat(mats, y, z) {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.42), mats.bench);
  top.position.set(0, y, z);
  top.castShadow = true;
  g.add(top);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.10, y - 0.045, 0.10), mats.metal);
  post.position.set(0, (y - 0.045) / 2, z);
  g.add(post);
  const foot = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.03, 0.36), mats.metal);
  foot.position.set(0, 0.015, z);
  g.add(foot);
  return g;
}
function mkStepBox(mats) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.10, 0.55), mats.bench);
  b.position.set(0, 0.05, 0.05);
  b.receiveShadow = true;
  g.add(b);
  return g;
}
function mkRomanPad(mats) {
  const g = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.10, 0.34), mats.bench);
  pad.position.set(0, 0.86, 0.16);
  pad.rotation.x = 0.25;
  g.add(pad);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.86, 0.07), mats.metal);
  post.position.set(0, 0.43, 0.22);
  g.add(post);
  return g;
}
function mkLegPress(mats) {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.42), mats.bench);
  seat.position.set(0, 0.40, -0.38);
  seat.rotation.x = -0.2;
  g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.62), mats.bench);
  back.position.set(0, 0.66, -0.66);
  back.rotation.x = -35 * D - 0.5;
  g.add(back);
  const sled = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.42), mats.plate);
  sled.position.set(0, 1.02, 0.42);
  sled.rotation.x = -50 * D;
  g.add(sled);
  return g;
}

/* ---------- 单实例渲染器（挂载到详情页卡片） ---------- */
const VIEWS = {
  iso: { az: 32, el: 13 },
  front: { az: 0, el: 8 },
  side: { az: 88, el: 7 }
};

export function mountEx3D(host, ex) {
  const def = EX3D[ex.id];
  if (!def) { host.innerHTML = '<div style="padding:18px;color:var(--muted);font-weight:600;font-size:13px">该动作暂无 3D 动图。</div>'; return; }

  host.innerHTML = `
    <div class="ex3d-head">
      <span class="ex3d-ico">◈</span>
      <b>3D 动图</b>
      <span class="ex3d-tag">标准轨迹</span>
      <span style="flex:1"></span>
      <span class="ex3d-phase" data-k="phase">起始</span>
    </div>
    <div class="ex3d-stage" data-k="stage">
      <canvas data-k="cv"></canvas>
      <div class="ex3d-hint">拖动可旋转视角</div>
      <div class="ex3d-legend">
        <span><i style="background:#F26A2E"></i>主练肌群</span>
        <span><i style="background:#F5B26B"></i>协同肌群</span>
        <span><i style="background:#C7CBD3"></i>其他</span>
      </div>
    </div>
    <div class="ex3d-ctrl">
      <button type="button" class="ex3d-btn primary" data-k="play">暂停</button>
      <div class="ex3d-seg" data-k="speed">
        <button type="button" data-v="0.5">0.5×</button><button type="button" data-v="1" class="on">1×</button><button type="button" data-v="1.6">1.6×</button>
      </div>
      <div class="ex3d-seg" data-k="view">
        <button type="button" data-v="iso" class="on">斜面</button><button type="button" data-v="front">正面</button><button type="button" data-v="side">侧面</button>
      </div>
      <button type="button" class="ex3d-btn" data-k="trail">轨迹</button>
    </div>
    <div class="ex3d-note">程序化 3D 骨骼模型实时渲染：橙色为主练肌群、浅橙为协同肌群；虚线为动作轨迹示意，仅供参考，不替代真人示范。</div>`;

  const stage = host.querySelector('[data-k="stage"]');
  const canvas = host.querySelector('[data-k="cv"]');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (e) {
    stage.innerHTML = '<div class="ex3d-fallback">当前浏览器不支持 WebGL，无法显示 3D 动图。</div>';
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 16 / 10, 0.1, 30);

  const hemi = new THREE.HemisphereLight(0xffffff, 0x2a2c36, 1.25);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(2.2, 4.2, 3.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -1.6; key.shadow.camera.right = 1.6;
  key.shadow.camera.top = 2.6; key.shadow.camera.bottom = -1.2;
  key.shadow.camera.near = 0.5; key.shadow.camera.far = 12;
  key.shadow.bias = -0.0015;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc4ff, 0.9);
  rim.position.set(-2.6, 2.2, -2.4);
  scene.add(rim);

  const mats = {
    body: new THREE.MeshStandardMaterial({ color: 0xd6dae2, roughness: 0.52, metalness: 0.02 }),
    muscleIdle: new THREE.MeshStandardMaterial({ color: 0xc3c8d1, roughness: 0.55, metalness: 0.02 }),
    musclePrimary: new THREE.MeshStandardMaterial({ color: 0xf26a2e, roughness: 0.42, metalness: 0.03, emissive: 0x7a2400, emissiveIntensity: 0.35 }),
    muscleSecondary: new THREE.MeshStandardMaterial({ color: 0xf5b26b, roughness: 0.48, metalness: 0.03, emissive: 0x5a3200, emissiveIntensity: 0.25 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x9aa1ad, roughness: 0.34, metalness: 0.82 }),
    plate: new THREE.MeshStandardMaterial({ color: 0x2b2e38, roughness: 0.62, metalness: 0.35 }),
    bench: new THREE.MeshStandardMaterial({ color: 0x272a34, roughness: 0.82, metalness: 0.08 })
  };

  /* 地面：网格 + 接影圆盘 */
  const floor = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), new THREE.ShadowMaterial({ opacity: 0.42 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(7, 28, 0x3a3a4a, 0x23232e);
  grid.position.y = 0.001;
  grid.material.transparent = true;
  grid.material.opacity = 0.5;
  scene.add(grid);

  const rig = buildMannequin(mats);
  scene.add(rig.root);

  /* 肌群着色 */
  const prim = new Set(), sec = new Set();
  (ex.primary || []).forEach((m) => (MUSCLE_MAP[m] || []).forEach((k) => prim.add(k)));
  (ex.secondary || []).forEach((m) => (MUSCLE_MAP[m] || []).forEach((k) => sec.add(k)));
  ALL_MUSCLES.forEach((k) => {
    const mat = prim.has(k) ? mats.musclePrimary : sec.has(k) ? mats.muscleSecondary : mats.muscleIdle;
    (rig.muscles[k] || []).forEach((m) => { m.material = mat; });
  });

  /* 器械 */
  const props = {};
  const propList = def.props || [];
  let dumbbellRig = [];
  if (propList.includes('barbell')) { props.barbell = mkBar(mats, 1.9, true); scene.add(props.barbell); }
  if (propList.includes('latbar')) { props.barbell = mkBar(mats, 1.15, false); scene.add(props.barbell); }
  if (propList.includes('handle')) { props.barbell = mkBar(mats, 0.46, false); scene.add(props.barbell); }
  if (propList.includes('dumbbell')) { const a = mkDumbbell(mats), b = mkDumbbell(mats); rig.wristL.add(a); rig.wristR.add(b); dumbbellRig = [a, b]; }
  if (propList.includes('dumbbellL')) { const a = mkDumbbell(mats); rig.wristL.add(a); dumbbellRig = [a]; }
  if (propList.includes('goblet')) { props.goblet = mkDumbbell(mats); props.goblet.rotation.x = Math.PI / 2; scene.add(props.goblet); }
  if (propList.includes('bench')) { props.bench = mkBench(mats, def.bench); scene.add(props.bench); }
  if (propList.includes('inclineBench')) { props.incline = mkInclineBench(mats); scene.add(props.incline); }
  if (propList.includes('pullupBar')) { props.barFixed = mkPullupBar(mats, def.barY || 1.95, 0); scene.add(props.barFixed); }
  if (propList.includes('lowBar')) { props.barFixed = mkPullupBar(mats, 1.12, -0.28); scene.add(props.barFixed); }
  if (propList.includes('dipBars')) { props.dip = mkDipBars(mats); scene.add(props.dip); }
  if (propList.includes('seat')) { const sc = def.seat || { y: 0.42, z: 0 }; scene.add(mkSeat(mats, sc.y, sc.z)); }
  if (propList.includes('stepBox')) { props.step = mkStepBox(mats); scene.add(props.step); }
  if (propList.includes('romanPad')) { props.roman = mkRomanPad(mats); scene.add(props.roman); }
  if (propList.includes('legPress')) { props.lp = mkLegPress(mats); scene.add(props.lp); props.lpSled = props.lp.children[2]; }

  /* 拉力器：立柱 + 滑轮 + 拉索（每帧更新到把手） */
  let cableLine = null, cableAnchor = null;
  if (propList.includes('cable')) {
    const a = def.cable || [0, 2.2, 0.2];
    cableAnchor = new THREE.Vector3(a[0], a[1], a[2]);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, a[1], 12), mats.metal);
    post.position.set(a[0], a[1] / 2, a[2]);
    scene.add(post);
    const pulley = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 18), mats.plate);
    pulley.rotation.z = Math.PI / 2;
    pulley.position.copy(cableAnchor);
    scene.add(pulley);
    const cg = new THREE.BufferGeometry().setFromPoints([cableAnchor, cableAnchor.clone()]);
    cableLine = new THREE.Line(cg, new THREE.LineBasicMaterial({ color: 0xb9bfca, transparent: true, opacity: 0.9 }));
    scene.add(cableLine);
  }

  const wristMid = new THREE.Vector3();
  const chestBack = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  function trackerPos() {
    if (def.tracker === 'hip') { rig.pelvis.getWorldPosition(tmp); return tmp.clone(); }
    if (def.tracker === 'head') { rig.head.getWorldPosition(tmp); return tmp.clone(); }
    if (def.tracker === 'footL') { rig.ankleL.getWorldPosition(tmp); return tmp.clone(); }
    if (def.tracker === 'handL') { rig.wristL.getWorldPosition(tmp); return tmp.clone(); }
    if (def.tracker === 'handR') { rig.wristR.getWorldPosition(tmp); return tmp.clone(); }
    if (def.bar === 'back' || def.bar === 'hips') { rig.chest.getWorldPosition(tmp); return tmp.clone(); }
    rig.wristL.getWorldPosition(wristMid);
    rig.wristR.getWorldPosition(tmp);
    return wristMid.clone().add(tmp).multiplyScalar(0.5);
  }

  /* 每帧根据姿势摆放器械 */
  function placeProps() {
    rig.root.updateMatrixWorld(true);
    rig.wristL.getWorldPosition(wristMid);
    rig.wristR.getWorldPosition(tmp);
    const mid = wristMid.clone().add(tmp).multiplyScalar(0.5);
    if (props.barbell) {
      if (def.bar === 'back') {
        rig.chest.getWorldPosition(chestBack);
        props.barbell.position.copy(chestBack);
        props.barbell.position.y += 0.155;
        props.barbell.position.z -= 0.065;
        props.barbell.quaternion.copy(rig.root.quaternion);
      } else if (def.bar === 'hips') {
        rig.pelvis.getWorldPosition(chestBack);
        props.barbell.position.copy(chestBack);
        props.barbell.position.y += 0.10;
        props.barbell.quaternion.copy(rig.root.quaternion);
      } else {
        props.barbell.position.copy(mid);
        props.barbell.quaternion.copy(rig.chest.quaternion);
      }
    }
    if (props.lpSled) {
      rig.ankleL.getWorldPosition(wristMid);
      rig.ankleR.getWorldPosition(tmp);
      props.lpSled.position.set((wristMid.x + tmp.x) / 2, (wristMid.y + tmp.y) / 2 + 0.07, (wristMid.z + tmp.z) / 2 + 0.08);
    }
    if (props.goblet) {
      props.goblet.position.copy(mid);
      props.goblet.position.y -= 0.03;
      props.goblet.position.z += 0.02;
    }
    if (cableLine) {
      const end = props.barbell ? props.barbell.position : mid;
      const pos = cableLine.geometry.attributes.position;
      pos.setXYZ(0, cableAnchor.x, cableAnchor.y, cableAnchor.z);
      pos.setXYZ(1, end.x, end.y, end.z);
      pos.needsUpdate = true;
    }
  }

  /* 轨迹：在 A→B 之间采样跟踪点，画成虚线 */
  let trailLine = null, trailOn = true;
  const trailPts = [];
  const gY = def.ground === false ? false : (def.floor || 0);
  const plantZ = gY === false ? null : plantZOf(rig, def.A);
  for (let i = 0; i <= 16; i++) {
    const s = 0.5 - 0.5 * Math.cos((i / 16) * Math.PI);
    applyPose(rig, lerpPose(def.A, def.B, s), gY, plantZ);
    rig.root.updateMatrixWorld(true);
    trailPts.push(trackerPos());
  }
  {
    const g = new THREE.BufferGeometry().setFromPoints(trailPts);
    trailLine = new THREE.Line(g, new THREE.LineDashedMaterial({ color: 0xcdff00, dashSize: 0.035, gapSize: 0.025, transparent: true, opacity: 0.85 }));
    trailLine.computeLineDistances();
    scene.add(trailLine);
  }

  /* 视角与交互 */
  const camCfg = def.cam || { y: 0.95, d: 3.4 };
  const target = new THREE.Vector3(0, camCfg.y, 0);
  let az = VIEWS.iso.az, el = VIEWS.iso.el, dist = camCfg.d;
  let wantAz = az, wantEl = el;
  function updateCamera() {
    az += (wantAz - az) * 0.16;
    el += (wantEl - el) * 0.16;
    const a = az * D, e = el * D;
    camera.position.set(target.x + dist * Math.cos(e) * Math.sin(a), target.y + dist * Math.sin(e), target.z + dist * Math.cos(e) * Math.cos(a));
    camera.lookAt(target);
  }

  let dragging = false, lastX = 0, lastY = 0;
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; try { canvas.setPointerCapture(e.pointerId); } catch (err) {} });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    az -= dx * 0.45;
    el = Math.max(-6, Math.min(52, el + dy * 0.3));
    wantAz = az; wantEl = el;
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', endDrag);

  /* 控件 */
  let playing = true, speed = 1, phase = 0, lastT = 0, raf = 0, visible = true;
  const phaseEl = host.querySelector('[data-k="phase"]');
  const playBtn = host.querySelector('[data-k="play"]');
  const trailBtn = host.querySelector('[data-k="trail"]');
  const speedBox = host.querySelector('[data-k="speed"]');
  const viewBox = host.querySelector('[data-k="view"]');
  playBtn.addEventListener('click', () => { playing = !playing; playBtn.textContent = playing ? '暂停' : '播放'; if (playing) { lastT = 0; tick(performance.now()); } });
  speedBox.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    speed = Number(b.dataset.v) || 1;
    speedBox.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
  });
  viewBox.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const v = VIEWS[b.dataset.v] || VIEWS.iso;
    wantAz = v.az; wantEl = v.el;
    viewBox.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
  });
  trailBtn.addEventListener('click', () => {
    trailOn = !trailOn;
    trailLine.visible = trailOn;
    trailBtn.classList.toggle('on', trailOn);
  });
  trailBtn.classList.add('on');

  function resize() {
    const w = stage.clientWidth || 640;
    const h = Math.round(Math.min(w * 0.625, 480));
    if (canvas.width !== Math.round(w * renderer.getPixelRatio()) || canvas.height !== Math.round(h * renderer.getPixelRatio())) {
      renderer.setSize(w, h, false);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }

  function draw(s) {
    applyPose(rig, lerpPose(def.A, def.B, s), gY, plantZ);
    placeProps();
    updateCamera();
    renderer.render(scene, camera);
    if (phaseEl) phaseEl.textContent = s < 0.12 ? '起始' : s > 0.88 ? '顶点' : s < 0.5 ? '向心' : '离心';
  }

  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (!visible || document.hidden) { lastT = 0; return; }
    if (!lastT) lastT = now;
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    if (playing) phase = (phase + dt * 0.42 * speed) % 1;
    resize();
    const s = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
    draw(s);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((ents) => {
      visible = ents[0].isIntersecting;
      if (visible && !raf) { lastT = 0; raf = requestAnimationFrame(tick); }
    }, { rootMargin: '120px' });
    io.observe(host);
  }
  raf = requestAnimationFrame(tick);
  draw(0);
}

/* 供本地测试/审查使用：导出姿势表与骨架构建（不影响页面） */
export const __ex3dTest = { EX3D, POSE_DEFAULT, applyPose, lerpPose, buildMannequin, sym, plantZOf };

/* 供本地测试画廊使用：静态渲染某一相位 */
export function renderStatic(canvas, ex, s, view) {
  const def = EX3D[ex.id];
  if (!def) return;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(1);
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, canvas.width / canvas.height, 0.1, 30);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x2a2c36, 1.25));
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(2.2, 4.2, 3.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -1.6; key.shadow.camera.right = 1.6; key.shadow.camera.top = 2.6; key.shadow.camera.bottom = -1.2;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc4ff, 0.9);
  rim.position.set(-2.6, 2.2, -2.4);
  scene.add(rim);
  const mats = {
    body: new THREE.MeshStandardMaterial({ color: 0xd6dae2, roughness: 0.52 }),
    muscleIdle: new THREE.MeshStandardMaterial({ color: 0xc3c8d1, roughness: 0.55 }),
    musclePrimary: new THREE.MeshStandardMaterial({ color: 0xf26a2e, roughness: 0.42, emissive: 0x7a2400, emissiveIntensity: 0.35 }),
    muscleSecondary: new THREE.MeshStandardMaterial({ color: 0xf5b26b, roughness: 0.48, emissive: 0x5a3200, emissiveIntensity: 0.25 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x9aa1ad, roughness: 0.34, metalness: 0.82 }),
    plate: new THREE.MeshStandardMaterial({ color: 0x2b2e38, roughness: 0.62, metalness: 0.35 }),
    bench: new THREE.MeshStandardMaterial({ color: 0x272a34, roughness: 0.82 })
  };
  const floor = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), new THREE.ShadowMaterial({ opacity: 0.42 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const grid = new THREE.GridHelper(7, 28, 0x3a3a4a, 0x23232e);
  grid.material.transparent = true; grid.material.opacity = 0.5; scene.add(grid);
  const rig = buildMannequin(mats);
  scene.add(rig.root);
  const prim = new Set(), sec = new Set();
  (ex.primary || []).forEach((m) => (MUSCLE_MAP[m] || []).forEach((k) => prim.add(k)));
  (ex.secondary || []).forEach((m) => (MUSCLE_MAP[m] || []).forEach((k) => sec.add(k)));
  ALL_MUSCLES.forEach((k) => {
    const mat = prim.has(k) ? mats.musclePrimary : sec.has(k) ? mats.muscleSecondary : mats.muscleIdle;
    (rig.muscles[k] || []).forEach((m) => { m.material = mat; });
  });
  const propList = def.props || [];
  const props = {};
  if (propList.includes('barbell')) { props.barbell = mkBar(mats, 1.9, true); scene.add(props.barbell); }
  if (propList.includes('latbar')) { props.barbell = mkBar(mats, 1.15, false); scene.add(props.barbell); }
  if (propList.includes('handle')) { props.barbell = mkBar(mats, 0.46, false); scene.add(props.barbell); }
  if (propList.includes('dumbbell')) { rig.wristL.add(mkDumbbell(mats)); rig.wristR.add(mkDumbbell(mats)); }
  if (propList.includes('dumbbellL')) { rig.wristL.add(mkDumbbell(mats)); }
  if (propList.includes('goblet')) { props.goblet = mkDumbbell(mats); props.goblet.rotation.x = Math.PI / 2; scene.add(props.goblet); }
  if (propList.includes('bench')) scene.add(mkBench(mats, def.bench));
  if (propList.includes('inclineBench')) scene.add(mkInclineBench(mats));
  if (propList.includes('pullupBar')) scene.add(mkPullupBar(mats, def.barY || 1.95, 0));
  if (propList.includes('lowBar')) scene.add(mkPullupBar(mats, 1.12, -0.28));
  if (propList.includes('dipBars')) scene.add(mkDipBars(mats));
  if (propList.includes('seat')) { const sc = def.seat || { y: 0.42, z: 0 }; scene.add(mkSeat(mats, sc.y, sc.z)); }
  let cableLine = null, cableAnchor = null;
  if (propList.includes('cable')) {
    const a = def.cable || [0, 2.2, 0.2];
    cableAnchor = new THREE.Vector3(a[0], a[1], a[2]);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, a[1], 12), mats.metal);
    post.position.set(a[0], a[1] / 2, a[2]);
    scene.add(post);
    const pulley = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 18), mats.plate);
    pulley.rotation.z = Math.PI / 2;
    pulley.position.copy(cableAnchor);
    scene.add(pulley);
    cableLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([cableAnchor, cableAnchor.clone()]), new THREE.LineBasicMaterial({ color: 0xb9bfca, transparent: true, opacity: 0.9 }));
    scene.add(cableLine);
  }
  if (propList.includes('stepBox')) scene.add(mkStepBox(mats));
  if (propList.includes('romanPad')) scene.add(mkRomanPad(mats));
  let lpSled = null;
  if (propList.includes('legPress')) { const lp = mkLegPress(mats); scene.add(lp); lpSled = lp.children[2]; }
  const gY2 = def.ground === false ? false : (def.floor || 0);
  const plantZ2 = gY2 === false ? null : plantZOf(rig, def.A);
  applyPose(rig, lerpPose(def.A, def.B, s), gY2, plantZ2);
  rig.root.updateMatrixWorld(true);
  const tmp = new THREE.Vector3(), mid = new THREE.Vector3();
  rig.wristL.getWorldPosition(mid); rig.wristR.getWorldPosition(tmp);
  mid.add(tmp).multiplyScalar(0.5);
  if (props.barbell) {
    if (def.bar === 'back') { rig.chest.getWorldPosition(tmp); props.barbell.position.copy(tmp); props.barbell.position.y += 0.155; props.barbell.position.z -= 0.065; props.barbell.quaternion.copy(rig.root.quaternion); }
    else if (def.bar === 'hips') { rig.pelvis.getWorldPosition(tmp); props.barbell.position.copy(tmp); props.barbell.position.y += 0.10; props.barbell.quaternion.copy(rig.root.quaternion); }
    else { props.barbell.position.copy(mid); props.barbell.quaternion.copy(rig.chest.quaternion); }
  }
  if (props.goblet) { props.goblet.position.copy(mid); props.goblet.position.y -= 0.03; props.goblet.position.z += 0.02; }
  if (cableLine) {
    const end = props.barbell ? props.barbell.position : mid;
    const pos = cableLine.geometry.attributes.position;
    pos.setXYZ(0, cableAnchor.x, cableAnchor.y, cableAnchor.z);
    pos.setXYZ(1, end.x, end.y, end.z);
    pos.needsUpdate = true;
  }
  if (lpSled) { rig.ankleL.getWorldPosition(mid); rig.ankleR.getWorldPosition(tmp); lpSled.position.set((mid.x + tmp.x) / 2, (mid.y + tmp.y) / 2 + 0.07, (mid.z + tmp.z) / 2 + 0.08); }
  const camCfg = def.cam || { y: 0.95, d: 3.4 };
  const v = VIEWS[view || 'iso'];
  const a = v.az * D, e = v.el * D;
  camera.position.set(camCfg.d * Math.cos(e) * Math.sin(a), camCfg.y + camCfg.d * Math.sin(e), camCfg.d * Math.cos(e) * Math.cos(a));
  camera.lookAt(0, camCfg.y, 0);
  renderer.render(scene, camera);
}
