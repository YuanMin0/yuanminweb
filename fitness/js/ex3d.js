/* MediFit · 动作 3D 动图（写实肌肉解剖人体 Z-Anatomy CC BY-SA 4.0 + 关键姿势动画；加载失败退回程序化泥塑人体）
   - 用法：import { mountEx3D } from './ex3d.js?v=6'; mountEx3D(hostEl, exercise);
   - 人体：按关节分组的解剖细节网格（头/五官/头发、胸大肌、腹直肌 8 块、腹外斜肌、前锯肌、背阔肌、
     斜方肌、三角肌三束、肱二/三头肌、前臂肌群、臀大肌、股四头肌三头、腘绳肌、腓肠肌两头 + 比目鱼肌、
     手/脚趾等），深色短裤；主练肌群橙色发光、协同肌群浅橙，向心阶段发光增强。
   - 光照：PMREM 环境光（程序化影棚贴图）+ 三点光 + 柔和阴影 + 渐变接影地面。
   - 动作：每个动作定义起始姿势 A 与结束姿势 B（角度制），余弦缓动往返，带呼吸微动。
   - 低配 / 无 WebGL 环境自动降级为文字提示，不影响页面其他功能。 */
import * as THREE from './vendor/three.module.min.js?v=1';

const D = Math.PI / 180;

/* 中文肌群 → 模型肌群块 */
const MUSCLE_MAP = {
  '股四头肌': ['quads'], '臀大肌': ['glutes'], '臀中肌': ['glutes'], '腘绳肌': ['hams'], '竖脊肌': ['erectors'],
  '胸大肌': ['chest'], '胸大肌上束': ['chest'], '胸大肌下束': ['chest'],
  '背阔肌': ['lats'], '斜方肌': ['traps'], '斜方肌上部': ['traps'], '斜方肌中部': ['traps'], '斜方肌中下部': ['traps'],
  '斜方肌上束': ['traps'], '菱形肌': ['traps'], '肩胛提肌': ['traps'],
  '三角肌前束': ['delts'], '三角肌中束': ['delts'], '三角肌后束': ['delts'], '后束三角肌': ['delts'], '肩袖肌群': ['delts'],
  '肱三头肌': ['triceps'], '肘肌': ['triceps'], '肱二头肌': ['biceps'],
  '腹直肌': ['abs'], '腹直肌下部': ['abs'], '腹横肌': ['abs'], '腹外斜肌': ['abs'], '核心': ['abs', 'erectors'],
  '腓肠肌': ['calves'], '比目鱼肌': ['calves'], '前臂': ['forearms']
};
const ALL_MUSCLES = ['chest', 'abs', 'erectors', 'lats', 'traps', 'delts', 'biceps', 'triceps', 'forearms', 'glutes', 'quads', 'hams', 'calves'];

/* ---------- 姿势：角度均为「屈曲为正」（度），由 applyPose 换算成骨骼旋转 ---------- */
const POSE_DEFAULT = {
  rootX: 0, rootY: 0.98, rootZ: 0, rootRX: 0, rootRY: 0, rootRZ: 0,
  pelvisRX: 0, spineX: 0, spineY: 0, spineZ: 0, chestX: 0, neckX: 0,
  shrug: 0,
  shLx: 0, shLy: 0, shLz: 0, elLx: 0, wrLx: 0, wrLy: 0, wrLz: 0, shRx: 0, shRy: 0, shRz: 0, elRx: 0, wrRx: 0, wrRy: 0, wrRz: 0,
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
const FOOT_PTS = [[-0.04, -0.053, -0.05], [0.04, -0.053, -0.05], [0, -0.053, 0.06], [-0.042, -0.053, 0.17], [0.042, -0.053, 0.17]];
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
  rig.wristL.rotation.set(-v('wrLx') * D, v('wrLy') * D, v('wrLz') * D);
  rig.wristR.rotation.set(-v('wrRx') * D, -v('wrRy') * D, -v('wrRz') * D);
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

/* ---------- 手部 IK：把掌心 / 握点锚定到杠或地面（两段解析 IK，保持原姿势的肘部朝向） ---------- */
const ARM_L1 = 0.28, ARM_L2 = 0.25;
const _ikT = new THREE.Vector3(), _ikV = new THREE.Vector3(), _ikVN = new THREE.Vector3();
const _ikP = new THREE.Vector3(), _ikE = new THREE.Vector3(), _ikU1 = new THREE.Vector3(), _ikU2 = new THREE.Vector3();
const _ikY = new THREE.Vector3(), _ikZ = new THREE.Vector3(), _ikX = new THREE.Vector3();
const _ikM = new THREE.Matrix4(), _ikQe = new THREE.Quaternion();
let _floorQ = null;
/** 撑地手型：掌心朝下（世界 -y）、指尖朝前（世界 +z） */
function handQuatFloor(side) {
  if (!_floorQ) {
    const a = new THREE.Vector3(-1, 0, 0), b = new THREE.Vector3(0, -1, 0), c = new THREE.Vector3().crossVectors(a, b);
    const A = new THREE.Vector3(0, -1, 0), B = new THREE.Vector3(0, 0, 1), C = new THREE.Vector3().crossVectors(A, B);
    const m = new THREE.Matrix4().makeBasis(A, B, C).multiply(new THREE.Matrix4().makeBasis(a, b, c).transpose());
    const qL = new THREE.Quaternion().setFromRotationMatrix(m);
    const a2 = new THREE.Vector3(1, 0, 0), b2 = new THREE.Vector3(0, -1, 0), c2 = new THREE.Vector3().crossVectors(a2, b2);
    const m2 = new THREE.Matrix4().makeBasis(A, B, C).multiply(new THREE.Matrix4().makeBasis(a2, b2, c2).transpose());
    const qR = new THREE.Quaternion().setFromRotationMatrix(m2);
    _floorQ = { L: qL, R: qR };
  }
  return _floorQ[side];
}
/** 固定横杠的正握（俯握）手型：hang=悬垂/引体（掌心朝前 +z、指尖朝上 +y）；supine=仰卧低位划船（掌心朝上 +y、指尖朝头 -z） */
let _gripQ = null;
function handQuatGrip(side, kind) {
  if (!_gripQ) {
    const mk = (ix, iy) => {
      const iz = new THREE.Vector3().crossVectors(ix, iy);
      return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(ix, iy, iz));
    };
    _gripQ = {
      hang: { L: mk(new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, -1, 0)), R: mk(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, -1, 0)) },
      supine: { L: mk(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 1)), R: mk(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)) }
    };
  }
  return _gripQ[kind][side];
}
/** 两段 IK：让手腕落在 wristTargetWorld（世界坐标），可选强制手部世界朝向 handQuatWorld */
function solveArm(rig, side, wristTargetWorld, handQuatWorld) {
  const sh = rig['shoulder' + side], el = rig['elbow' + side], wr = rig['wrist' + side], chest = rig.chest;
  rig.root.updateMatrixWorld(true);
  _ikT.copy(wristTargetWorld);
  chest.worldToLocal(_ikT);
  const S = sh.position;
  const v = _ikV.copy(_ikT).sub(S);
  let d = v.length();
  if (d < 1e-4) return;
  const dMax = ARM_L1 + ARM_L2 - 0.006, dMin = Math.abs(ARM_L1 - ARM_L2) + 0.04;
  const dn = Math.max(dMin, Math.min(dMax, d));
  v.multiplyScalar(dn / d);
  d = dn;
  const vn = _ikVN.copy(v).normalize();
  const cosE = (d * d - ARM_L1 * ARM_L1 - ARM_L2 * ARM_L2) / (2 * ARM_L1 * ARM_L2);
  const e = Math.acos(Math.max(-1, Math.min(1, cosE)));
  const cosA = (ARM_L1 * ARM_L1 + d * d - ARM_L2 * ARM_L2) / (2 * ARM_L1 * d);
  const a = Math.acos(Math.max(-1, Math.min(1, cosA)));
  /* 肘部朝向：沿用基础姿势里肘相对肩→腕连线的偏移方向 */
  const Ecur = _ikP.set(0, -ARM_L1, 0).applyQuaternion(sh.quaternion).add(S);
  const p = _ikP.copy(Ecur).sub(S);
  p.addScaledVector(vn, -p.dot(vn));
  if (p.lengthSq() < 1e-6) {
    p.set(side === 'L' ? 0.5 : -0.5, 0, -1);
    p.addScaledVector(vn, -p.dot(vn));
    if (p.lengthSq() < 1e-6) p.set(0, 0, -1);
  }
  p.normalize();
  const E = _ikE.copy(S).addScaledVector(vn, ARM_L1 * Math.cos(a)).addScaledVector(p, ARM_L1 * Math.sin(a));
  const u1 = _ikU1.copy(E).sub(S).normalize();
  const u2 = _ikU2.copy(S).add(v).sub(E).normalize();
  const yAxis = _ikY.copy(u1).multiplyScalar(-1);
  const zAxis = _ikZ.copy(u2).addScaledVector(u1, -u2.dot(u1)).normalize();
  const xAxis = _ikX.crossVectors(yAxis, zAxis);
  _ikM.makeBasis(xAxis, yAxis, zAxis);
  sh.quaternion.setFromRotationMatrix(_ikM);
  el.rotation.set(-e, 0, 0);
  if (handQuatWorld) {
    rig.root.updateMatrixWorld(true);
    el.getWorldQuaternion(_ikQe);
    wr.quaternion.copy(_ikQe.invert().multiply(handQuatWorld));
  }
  rig.root.updateMatrixWorld(true);
}
const _hA = new THREE.Vector3(), _hW = new THREE.Vector3(), _hG = new THREE.Vector3(), _hWp = new THREE.Vector3();
/** 手指握拢：k=1 握杠（三节指骨依次弯向掌心），k=0 摊平（撑地/徒手） */
function setFingers(rig, k) {
  ['L', 'R'].forEach((side) => {
    const f1 = rig['fingers1' + side];
    if (!f1) return;
    const sgn = side === 'L' ? -1 : 1;
    f1.rotation.z = sgn * FINGER_CURL[0] * k * D;
    rig['fingers2' + side].rotation.z = sgn * FINGER_CURL[1] * k * D;
    rig['fingers3' + side].rotation.z = sgn * FINGER_CURL[2] * k * D;
  });
}
/* 需要握住器械的动作：有杠铃/哑铃/把手/固定杠/双杠 → 手指握拢；撑地类摊平；其余徒手自然放松 */
const HOLD_PROPS = ['barbell', 'latbar', 'handle', 'dumbbell', 'dumbbellL', 'goblet', 'pullupBar', 'lowBar', 'dipBars'];
function gripCurl(def) {
  if (def.handCurl != null) return def.handCurl;
  if (def.anchorType === 'floor') return 0;
  const p = def.props || [];
  for (let i = 0; i < p.length; i++) if (HOLD_PROPS.indexOf(p[i]) >= 0) return 1;
  return 0;
}
/** 应用动作的手部锚点：handAnchors 为 [[xL,y,z],[xR,y,z]]（世界坐标，某侧可为 null）或函数 (rig)=>同上 */
function applyHands(def, rig) {
  const hand = rig.hand || HAND_MAN;
  const curl = gripCurl(def);
  const ha = def.handAnchors;
  if (!ha) { setFingers(rig, curl); return; }
  const pts = typeof ha === 'function' ? ha(rig) : ha;
  const floor = def.anchorType === 'floor';
  ['L', 'R'].forEach((side, i) => {
    const pt = pts[i];
    if (!pt) return;
    _hA.set(pt[0], pt[1], pt[2]);
    const wr = rig['wrist' + side];
    if (floor) {
      const q = handQuatFloor(side);
      const pLocal = hand.palm[side];
      _hW.copy(_hA).sub(_hG.copy(pLocal).applyQuaternion(q));
      solveArm(rig, side, _hW, q);
    } else {
      const gLocal = hand.grip[side];
      const hq = def.handGrip ? handQuatGrip(side, def.handGrip) : null;
      _hW.copy(_hA);
      for (let it = 0; it < 6; it++) {
        rig.root.updateMatrixWorld(true);
        wr.getWorldPosition(_hWp);
        _hG.copy(gLocal).applyMatrix4(wr.matrixWorld).sub(_hWp); // 握点相对手腕的当前世界偏移
        _hW.copy(_hA).sub(_hG);
        solveArm(rig, side, _hW, hq);
      }
    }
  });
  setFingers(rig, curl);
}

/* ---------- 动作表：A 起始姿势 / B 结束姿势（度），props 器械，tracker 轨迹跟踪点 ---------- */
const _ancV = new THREE.Vector3();
const EX3D = {
  'bb-squat': {
    A: sym({ rootY: 0.98, hipLx: 4, hipLz: 10, kneeLx: 4, shLx: -45, shLy: 132, shLz: -24, elLx: 155 }),
    B: sym({ rootY: 0.67, rootZ: -0.10, rootRX: 20, spineX: 8, hipLx: 95, hipLz: 18, kneeLx: 100, ankLx: 25, shLx: -12, shLy: 148, shLz: -23, elLx: 147 }),
    props: ['barbell'], bar: 'back',
    handAnchors: (rig) => { rig.chest.getWorldPosition(_ancV); const x = _ancV.x, y = _ancV.y + 0.155, z = _ancV.z - 0.065; return [[x + 0.30, y, z], [x - 0.30, y, z]]; },
    tracker: 'bar', cam: { y: 0.85, d: 3.4 }
  },
  'goblet-squat': {
    A: sym({ rootY: 0.98, hipLx: 4, hipLz: 10, kneeLx: 4, shLx: 52, shLz: 10, elLx: 112 }),
    B: sym({ rootY: 0.67, rootZ: -0.10, rootRX: 20, spineX: 8, hipLx: 95, hipLz: 18, kneeLx: 100, ankLx: 25, shLx: 52, shLz: 10, elLx: 112 }),
    props: ['goblet'],
    handAnchors: (rig) => { rig.chest.getWorldPosition(_ancV); const x = _ancV.x, y = _ancV.y + 0.125, z = _ancV.z + 0.30; return [[x + 0.071, y, z], [x - 0.071, y, z]]; },
    tracker: 'bar', cam: { y: 0.85, d: 3.4 }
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
    A: sym({ rootY: 0.90, rootZ: -0.06, rootRX: 65, spineX: 8, hipLx: 134, hipLz: 10, kneeLx: 80, ankLx: 24, shLx: 66, shLz: 14, elLx: 6 }),
    B: sym({ rootY: 0.98, rootRX: 4, hipLx: 4, hipLz: 8, kneeLx: 4, ankLx: 4, shLx: 6, shLz: 10, elLx: 6 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 0.82, d: 3.5 }
  },
  'rdl': {
    A: sym({ rootY: 0.94, rootZ: -0.14, rootRX: 78, spineX: 6, hipLx: 118, hipLz: 8, kneeLx: 30, ankLx: 22, shLx: 78, shLz: 12, elLx: 4 }),
    B: sym({ rootY: 0.98, rootRX: 4, hipLx: 4, hipLz: 8, kneeLx: 4, ankLx: 4, shLx: 6, shLz: 10, elLx: 4 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 0.82, d: 3.5 }
  },
  'rack-pull': {
    A: sym({ rootY: 0.86, rootZ: -0.06, rootRX: 45, spineX: 8, hipLx: 62, hipLz: 10, kneeLx: 48, ankLx: 31, shLx: 53, shLz: 14, elLx: 6 }),
    B: sym({ rootY: 0.98, rootRX: 5, hipLx: 5, hipLz: 8, kneeLx: 5, ankLx: 5, shLx: 8, shLz: 10, elLx: 6 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 0.82, d: 3.5 }
  },
  'power-clean': {
    A: sym({ rootY: 0.88, rootZ: -0.06, rootRX: 65, spineX: 8, hipLx: 134, hipLz: 10, kneeLx: 80, ankLx: 24, shLx: 66, shLz: 14, elLx: 6 }),
    B: sym({ rootY: 0.92, rootRX: 2, hipLx: 18, hipLz: 12, kneeLx: 22, ankLx: 6, shLx: 48, shLz: 14, elLx: 150 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 0.9, d: 3.5 }
  },
  'hip-thrust': {
    A: sym({ rootY: 0.31, rootZ: -0.05, rootRX: -52, hipLx: 72, hipLz: 14, kneeLx: 122, ankLx: -2, shLx: 18, shLz: 22, elLx: 84 }),
    B: sym({ rootY: 0.52, rootZ: -0.05, rootRX: -86, hipLx: -6, hipLz: 14, kneeLx: 98, ankLx: 18, shLx: 18, shLz: 22, elLx: 84 }),
    props: ['bench', 'barbell'], bar: 'hips', bench: { z: -0.62 },
    anchorType: 'floor',
    handAnchors: (rig) => { rig.pelvis.getWorldPosition(_ancV); const x = _ancV.x, y = _ancV.y + 0.113, z = _ancV.z; return [[x + 0.27, y, z], [x - 0.27, y, z]]; },
    tracker: 'hip', cam: { y: 0.55, d: 3.5 }
  },
  'glute-bridge': {
    A: sym({ rootY: 0.16, rootZ: -0.05, rootRX: -92, hipLx: 50, hipLz: 14, kneeLx: 140, ankLx: -2, shLx: 15, shLz: 30, elLx: 60 }),
    B: sym({ rootY: 0.42, rootZ: -0.05, rootRX: -120, hipLx: -10, hipLz: 14, kneeLx: 110, ankLx: 0, shLx: 15, shLz: 30, elLx: 60 }),
    props: [], tracker: 'hip', anchorType: 'floor', handAnchors: [[0.38, 0.002, -0.05], [-0.38, 0.002, -0.05]], cam: { y: 0.42, d: 3.3 }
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
    A: sym({ rootY: 0.86, rootZ: 0.0, rootRX: 112, spineX: 8, hipLx: 84, hipLz: 8, kneeLx: 4, ankLx: 30, shLx: 25, shLz: 10, elLx: 105 }),
    B: sym({ rootY: 0.86, rootZ: 0.0, rootRX: 28, spineX: 0, hipLx: 0, hipLz: 8, kneeLx: 4, ankLx: 30, shLx: 25, shLz: 10, elLx: 105 }),
    props: ['romanPad'], tracker: 'head', cam: { y: 0.85, d: 3.4 }
  },
  'bb-bench': {
    A: sym({ rootY: 0.57, rootZ: -0.05, rootRX: -90, hipLx: -12, hipLz: 12, kneeLx: 78, ankLx: 0, shLx: 88, shLz: 24, elLx: 8 }),
    B: sym({ rootY: 0.57, rootZ: -0.05, rootRX: -90, hipLx: -12, hipLz: 12, kneeLx: 78, ankLx: 0, shLx: 0, shLy: 45, shLz: 45, elLx: 130 }),
    ground: false, props: ['bench', 'barbell'], bench: { z: -0.35 }, tracker: 'bar', cam: { y: 0.6, d: 3.3 }
  },
  'db-bench': {
    A: sym({ rootY: 0.57, rootZ: -0.05, rootRX: -90, hipLx: -12, hipLz: 12, kneeLx: 78, ankLx: 0, shLx: 86, shLz: 26, elLx: 10 }),
    B: sym({ rootY: 0.57, rootZ: -0.05, rootRX: -90, hipLx: -12, hipLz: 12, kneeLx: 78, ankLx: 0, shLx: 0, shLy: 45, shLz: 45, elLx: 130 }),
    ground: false, props: ['bench', 'dumbbell'], bench: { z: -0.35 }, tracker: 'handL', cam: { y: 0.6, d: 3.3 }
  },
  'incline-db-press': {
    A: sym({ rootY: 0.50, rootZ: 0.06, rootRX: -60, hipLx: 30, hipLz: 12, kneeLx: 85, ankLx: -5, shLx: 100, shLy: -10, shLz: 26, elLx: 10 }),
    B: sym({ rootY: 0.50, rootZ: 0.06, rootRX: -60, hipLx: 30, hipLz: 12, kneeLx: 85, ankLx: -5, shLx: 15, shLy: 28, shLz: 68, elLx: 132 }),
    ground: false, props: ['inclineBench', 'dumbbell'], tracker: 'handL', cam: { y: 0.68, d: 3.3 }
  },
  'pushup': {
    A: sym({ rootY: 0.42, rootZ: -0.10, rootRX: 73, hipLx: 0, hipLz: 8, kneeLx: 0, ankLx: -30, shLx: 70, shLz: 16, elLx: 5 }),
    B: sym({ rootY: 0.30, rootZ: -0.10, rootRX: 74, hipLx: 0, hipLz: 8, kneeLx: 0, ankLx: -30, shLx: 55, shLz: 18, elLx: 95 }),
    props: [], tracker: 'head', anchorType: 'floor', handAnchors: [[0.32, 0.002, 0.34], [-0.32, 0.002, 0.34]], cam: { y: 0.42, d: 3.4 }
  },
  'dip': {
    A: sym({ rootY: 1.08, rootRX: 10, hipLx: 15, hipLz: 8, kneeLx: 80, ankLx: -15, shLx: 0, shLz: 14, elLx: 0 }),
    B: sym({ rootY: 0.90, rootRX: 12, hipLx: 15, hipLz: 8, kneeLx: 85, ankLx: -15, shLx: -8, shLz: 16, elLx: 85 }),
    ground: false, props: ['dipBars'], tracker: 'hip', anchorType: 'floor', handCurl: 1, handAnchors: [[0.30, 0.97, 0], [-0.30, 0.97, 0]], cam: { y: 1.05, d: 3.5 }
  },
  'lying-triceps-ext': {
    A: sym({ rootY: 0.57, rootZ: -0.05, rootRX: -90, hipLx: -12, hipLz: 12, kneeLx: 78, ankLx: 0, shLx: 95, shLz: 20, elLx: 10 }),
    B: sym({ rootY: 0.57, rootZ: -0.05, rootRX: -90, hipLx: -12, hipLz: 12, kneeLx: 78, ankLx: 0, shLx: 78, shLz: 20, elLx: 100 }),
    ground: false, props: ['bench', 'barbell'], bench: { z: -0.35 }, tracker: 'bar', cam: { y: 0.6, d: 3.3 }
  },
  'pullup': {
    A: sym({ rootY: 1.28, hipLx: 8, hipLz: 6, kneeLx: 25, ankLx: -20, shLx: 172, shLz: 18, elLx: 6 }),
    B: sym({ rootY: 1.52, hipLx: 8, hipLz: 6, kneeLx: 35, ankLx: -20, shLx: 150, shLz: 18, elLx: 95 }),
    ground: false, barY: 2.25, props: ['pullupBar'], bar: 'fixed', handGrip: 'hang', handAnchors: [[0.21, 2.25, 0], [-0.21, 2.25, 0]], tracker: 'hip', cam: { y: 1.5, d: 4.0 }
  },
  'lat-pulldown': {
    A: sym({ rootY: 0.58, rootZ: 0.02, rootRX: -8, spineX: 4, hipLx: 85, hipLz: 14, kneeLx: 95, ankLx: 2, shLx: 158, shLz: 20, elLx: 12 }),
    B: sym({ rootY: 0.58, rootZ: 0.02, rootRX: -12, spineX: 6, hipLx: 85, hipLz: 14, kneeLx: 95, ankLx: 2, shLx: 45, shLy: 32, shLz: 55, elLx: 130 }),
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
    A: sym({ rootY: 0.42, rootZ: 0.05, rootRX: -4, spineX: 3, hipLx: 76, hipLz: 12, kneeLx: 26, ankLx: -54, shLx: 84, shLz: 4, elLx: 10 }),
    B: sym({ rootY: 0.42, rootZ: 0.05, rootRX: 2, spineX: 2, hipLx: 76, hipLz: 12, kneeLx: 26, ankLx: -52, shLx: -35, shLz: 20, elLx: 125 }),
    props: ['cable', 'handle', 'seat'], cable: [0, 0.85, 1.05], seat: { y: 0.28, z: 0.05 }, tracker: 'bar', cam: { y: 0.72, d: 3.6 }
  },
  'face-pull': {
    A: sym({ rootY: 0.98, hipLx: 4, kneeLx: 6, shLx: 106, shLz: 4, elLx: 16 }),
    B: sym({ rootY: 0.98, hipLx: 4, kneeLx: 6, shLx: 40, shLy: -15, shLz: 84, elLx: 130 }),
    props: ['cable', 'handle'], cable: [0, 1.55, 0.95], tracker: 'bar', cam: { y: 1.1, d: 3.6 }
  },
  'barbell-shrug': {
    A: sym({ rootY: 0.98, hipLx: 3, kneeLx: 3, shLx: 4, shLz: 12, elLx: 4, shrug: 0 }),
    B: sym({ rootY: 0.98, hipLx: 3, kneeLx: 3, shLx: 4, shLz: 12, elLx: 4, shrug: 60 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 1.0, d: 3.4 }
  },
  'inverted-row': {
    A: sym({ rootY: 0.46, rootZ: 0.10, rootRX: -68, hipLx: 0, hipLz: 6, kneeLx: 5, ankLx: -56, shLx: 100, shLz: 16, elLx: 5 }),
    B: sym({ rootY: 0.60, rootZ: 0.10, rootRX: -58, hipLx: 0, hipLz: 6, kneeLx: 5, ankLx: -55, shLx: 70, shLz: 16, elLx: 95 }),
    props: ['lowBar'], bar: 'fixed', handGrip: 'supine', handAnchors: [[0.22, 1.12, -0.28], [-0.22, 1.12, -0.28]], tracker: 'hip', cam: { y: 0.68, d: 3.4 }
  },
  'ohp': {
    A: sym({ rootY: 0.98, hipLx: 3, kneeLx: 4, shLx: 20, shLy: 20, shLz: 28, elLx: 148 }),
    B: sym({ rootY: 0.98, spineX: -3, hipLx: 2, kneeLx: 2, shLx: 168, shLz: 22, elLx: 8 }),
    props: ['barbell'], tracker: 'bar', cam: { y: 1.25, d: 3.5 }
  },
  'db-shoulder-press': {
    A: sym({ rootY: 0.98, hipLx: 3, kneeLx: 4, shLx: 20, shLy: 20, shLz: 28, elLx: 148 }),
    B: sym({ rootY: 0.98, spineX: -3, hipLx: 2, kneeLx: 2, shLx: 165, shLz: 26, elLx: 12 }),
    props: ['dumbbell'], tracker: 'handL', cam: { y: 1.22, d: 3.5 }
  },
  'lateral-raise': {
    A: sym({ rootY: 0.98, hipLx: 3, kneeLx: 3, shLx: 2, shLz: 10, elLx: 10 }),
    B: sym({ rootY: 0.98, hipLx: 3, kneeLx: 3, shLx: 5, shLz: 92, elLx: 12 }),
    props: ['dumbbell'], tracker: 'handL', cam: { y: 1.05, d: 3.4 }
  },
  'pike-pushup': {
    A: sym({ rootY: 0.82, rootRX: 136, hipLx: 150, hipLz: 10, kneeLx: 5, ankLx: -5, shLx: 130, shLz: 16, elLx: 5 }),
    B: sym({ rootY: 0.74, rootRX: 143, hipLx: 156, hipLz: 10, kneeLx: 5, ankLx: -5, shLx: 120, shLz: 18, elLx: 70 }),
    props: [], tracker: 'head', anchorType: 'floor', handAnchors: [[0.32, 0.002, 0.40], [-0.32, 0.002, 0.40]], cam: { y: 0.68, d: 3.3 }
  },
  'lunge': {
    A: { rootY: 0.96, hipLx: 22, hipLz: 6, kneeLx: 18, ankLx: -4, hipRx: -18, hipRz: 6, kneeRx: 6, ankRx: 40, shLx: 4, shLz: 8, elLx: 6, shRx: 4, shRz: 8, elRx: 6 },
    B: { rootY: 0.78, rootRX: 4, hipLx: 85, hipLz: 8, kneeLx: 95, ankLx: 14, hipRx: 10, hipRz: 6, kneeRx: 105, ankRx: 40, shLx: 4, shLz: 8, elLx: 6, shRx: 4, shRz: 8, elRx: 6 },
    props: ['dumbbell'], tracker: 'hip', cam: { y: 0.85, d: 3.5 }
  },
  'bw-lunge': {
    A: { rootY: 0.96, hipLx: 22, hipLz: 6, kneeLx: 18, ankLx: -4, hipRx: -18, hipRz: 6, kneeRx: 6, ankRx: 40, shLx: 5, shLz: 18, elLx: 55, shRx: 5, shRz: 18, elRx: 55 },
    B: { rootY: 0.78, rootRX: 4, hipLx: 85, hipLz: 8, kneeLx: 95, ankLx: 14, hipRx: 10, hipRz: 6, kneeRx: 105, ankRx: 40, shLx: 5, shLz: 18, elLx: 55, shRx: 5, shRz: 18, elRx: 55 },
    props: [], tracker: 'hip', cam: { y: 0.85, d: 3.5 }
  },
  'bulgarian-split-squat': {
    A: { rootY: 0.98, rootZ: 0.18, hipLx: 38, hipLz: 8, kneeLx: 32, ankLx: -6, hipRx: -28, hipRz: 8, kneeRx: 78, ankRx: 98, shLx: 4, shLz: 10, elLx: 6, shRx: 4, shRz: 10, elRx: 6 },
    B: { rootY: 0.78, rootZ: 0.18, rootRX: 6, hipLx: 88, hipLz: 10, kneeLx: 98, ankLx: 16, hipRx: -42, hipRz: 8, kneeRx: 110, ankRx: 115, shLx: 4, shLz: 10, elLx: 6, shRx: 4, shRz: 10, elRx: 6 },
    props: ['bench', 'dumbbell'], bench: { z: -0.64 }, tracker: 'hip', cam: { y: 0.85, d: 3.5 }
  },
  'plank': {
    A: sym({ rootY: 0.30, rootZ: -0.05, rootRX: 80, hipLx: 0, hipLz: 8, kneeLx: 0, ankLx: -35, shLx: 80, shLz: 10, elLx: 90 }),
    B: sym({ rootY: 0.312, rootZ: -0.05, rootRX: 80, hipLx: 0, hipLz: 8, kneeLx: 0, ankLx: -35, shLx: 80, shLz: 10, elLx: 90 }),
    props: [], tracker: 'hip', anchorType: 'floor', handAnchors: [[0.24, 0.002, 0.62], [-0.24, 0.002, 0.62]], cam: { y: 0.35, d: 3.4 }
  },
  'hanging-leg-raise': {
    A: sym({ rootY: 1.28, hipLx: 0, hipLz: 6, kneeLx: 10, ankLx: -15, shLx: 172, shLz: 16, elLx: 6 }),
    B: sym({ rootY: 1.28, pelvisRX: -10, hipLx: 88, hipLz: 6, kneeLx: 8, ankLx: -15, shLx: 172, shLz: 16, elLx: 6 }),
    ground: false, barY: 2.25, props: ['pullupBar'], bar: 'fixed', handGrip: 'hang', handAnchors: [[0.21, 2.25, 0], [-0.21, 2.25, 0]], tracker: 'footL', cam: { y: 1.5, d: 4.0 }
  }
};

/* ---------- 握持：掌面参考点（手腕局部坐标）+ 手腕翻拧预设 ---------- */
/* 手型坐标系（程序化人体与写实肌肉人体一致）：手指朝 -y、掌宽（指根连线）沿 z、L 掌面朝 -x / R 掌面朝 +x */
const HAND_MAN = {
  palm: { L: new THREE.Vector3(-0.022, -0.060, 0), R: new THREE.Vector3(0.022, -0.060, 0) },
  grip: { L: new THREE.Vector3(-0.035, -0.060, 0), R: new THREE.Vector3(0.035, -0.060, 0) }
};
/* 写实肌肉人体：手掌网格相对腕骨偏前 3.2cm（掌宽方向）、掌心距腕更近（y -0.055），握点/掌面据此单独标定 */
const HAND_REAL = {
  palm: { L: new THREE.Vector3(-0.023, -0.055, 0.032), R: new THREE.Vector3(0.023, -0.055, 0.032) },
  grip: { L: new THREE.Vector3(-0.036, -0.055, 0.032), R: new THREE.Vector3(0.036, -0.055, 0.032) }
};
/* 手指握拢角度（掌指关节 / 近侧指间 / 远侧指间，度）：三节指骨绕指根连成一圈包住杠铃杆 */
const FINGER_CURL = [79, 48, 71];
const PALM_SURF_L = HAND_MAN.palm.L;
const PALM_SURF_R = HAND_MAN.palm.R;
/* 握点：掌面沿法线外移一个杆半径，杆心落在掌心上 */
const GRIP_L = HAND_MAN.grip.L;
const GRIP_R = HAND_MAN.grip.R;
const GRIP_PRESET = {
  /* 握杠：前臂旋前约 90°，掌心朝后、掌宽沿杠方向（腕部 roll = -90°） */
  bar: { wrLy: -90, wrRy: -90 },
  /* 撑地/撑双杠：掌心朝下、指尖向前（腕 roll -90° + 背伸 90°） */
  floor: { wrLx: -90, wrLy: -90, wrRx: 90, wrRy: -90 }
};
const GRIP_OF = {
  'bb-squat': 'bar', 'deadlift': 'bar', 'rdl': 'bar', 'rack-pull': 'bar', 'power-clean': 'bar', 'hip-thrust': 'bar',
  'bb-row': 'bar', 'ohp': 'bar', 'bb-bench': 'bar', 'lying-triceps-ext': 'bar', 'barbell-shrug': 'bar',
  'lat-pulldown': 'bar', 'seated-row': 'bar', 'face-pull': 'bar', 'pullup': 'bar', 'hanging-leg-raise': 'bar',
  'inverted-row': 'bar',
  'pushup': 'floor', 'pike-pushup': 'floor', 'plank': 'floor', 'glute-bridge': 'floor'
};
Object.keys(GRIP_OF).forEach((id) => {
  const d = EX3D[id];
  if (!d) return;
  const g = GRIP_PRESET[GRIP_OF[id]];
  ['A', 'B'].forEach((k) => { d[k] = Object.assign({}, g, d[k]); });
});

/* ---------- 网格辅助 ---------- */
const G_SPHERE = new THREE.SphereGeometry(1, 20, 14);
const G_SPHERE_LO = new THREE.SphereGeometry(1, 12, 9);
function ellipsoid(parent, mat, pos, scale, rot, lo) {
  const m = new THREE.Mesh(lo ? G_SPHERE_LO : G_SPHERE, mat);
  m.position.set(pos[0], pos[1], pos[2]);
  m.scale.set(scale[0], scale[1], scale[2]);
  if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
  m.castShadow = true;
  parent.add(m);
  return m;
}
/** 锥形圆柱：y 为几何中心，rTop 在 +y 端、rBot 在 -y 端 */
function tube(parent, mat, rTop, rBot, len, y, x, z, sz) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, 20, 1), mat);
  m.position.set(x || 0, y, z || 0);
  if (sz) m.scale.z = sz;
  m.castShadow = true;
  parent.add(m);
  return m;
}

/* ---------- 程序化解剖人体（关节位置与原版一致，姿势表无需改动） ---------- */
function buildMannequin(mats) {
  const rig = { muscles: {}, hand: HAND_MAN };
  const addM = (key, parent, pos, scale, rot) => {
    const m = ellipsoid(parent, mats.muscleIdle, pos, scale, rot, true);
    (rig.muscles[key] = rig.muscles[key] || []).push(m);
    return m;
  };

  /* 骨盆 + 短裤 */
  const root = new THREE.Group();
  rig.root = root;
  const pelvis = new THREE.Group();
  root.add(pelvis);
  rig.pelvis = pelvis;
  ellipsoid(pelvis, mats.body, [0, -0.015, 0], [0.136, 0.104, 0.096]);
  ellipsoid(pelvis, mats.body, [0.085, 0.012, 0.012], [0.05, 0.058, 0.068]);
  ellipsoid(pelvis, mats.body, [-0.085, 0.012, 0.012], [0.05, 0.058, 0.068]);
  tube(pelvis, mats.shorts, 0.14, 0.146, 0.075, 0.045, 0, 0, 0.74);
  ellipsoid(pelvis, mats.shorts, [0, -0.06, 0.014], [0.142, 0.085, 0.09]);
  ellipsoid(pelvis, mats.shorts, [0.078, -0.035, 0.012], [0.07, 0.075, 0.078]);
  ellipsoid(pelvis, mats.shorts, [-0.078, -0.035, 0.012], [0.07, 0.075, 0.078]);
  ellipsoid(pelvis, mats.shorts, [0, -0.055, -0.012], [0.142, 0.082, 0.095]);
  addM('glutes', pelvis, [0.07, -0.06, -0.055], [0.08, 0.086, 0.06]);
  addM('glutes', pelvis, [-0.07, -0.06, -0.055], [0.08, 0.086, 0.06]);

  /* 腰腹 */
  const spine = new THREE.Group();
  spine.position.set(0, 0.13, 0);
  pelvis.add(spine);
  rig.spine = spine;
  tube(spine, mats.body, 0.112, 0.094, 0.21, 0.06, 0, 0, 0.8);
  ellipsoid(spine, mats.body, [0, -0.02, 0], [0.118, 0.075, 0.086]);
  [0.145, 0.09, 0.035, -0.02].forEach((y) => {
    addM('abs', spine, [0.036, y, 0.079], [0.037, 0.025, 0.018]);
    addM('abs', spine, [-0.036, y, 0.079], [0.037, 0.025, 0.018]);
  });
  addM('abs', spine, [0, -0.056, 0.078], [0.05, 0.026, 0.018]);
  addM('abs', spine, [0.102, 0.05, 0.018], [0.03, 0.075, 0.055]);
  addM('abs', spine, [-0.102, 0.05, 0.018], [0.03, 0.075, 0.055]);
  addM('erectors', spine, [0.045, 0.06, -0.066], [0.036, 0.115, 0.04]);
  addM('erectors', spine, [-0.045, 0.06, -0.066], [0.036, 0.115, 0.04]);

  /* 胸廓 + 胸肌 / 背阔肌 / 斜方肌 */
  const chest = new THREE.Group();
  chest.position.set(0, 0.16, 0);
  spine.add(chest);
  rig.chest = chest;
  ellipsoid(chest, mats.body, [0, 0.085, 0], [0.168, 0.142, 0.106]);
  ellipsoid(chest, mats.body, [0, 0.155, 0.012], [0.152, 0.06, 0.086]);
  ellipsoid(chest, mats.body, [0, 0.135, 0.088], [0.02, 0.05, 0.02]);
  addM('traps', chest, [0.1, 0.178, -0.022], [0.1, 0.038, 0.062], [0, 0, -0.32]);
  addM('traps', chest, [-0.1, 0.178, -0.022], [0.1, 0.038, 0.062], [0, 0, 0.32]);
  addM('traps', chest, [0, 0.165, -0.052], [0.09, 0.07, 0.05]);
  addM('chest', chest, [0.076, 0.106, 0.086], [0.084, 0.068, 0.032], [0, 0.28, -0.1]);
  addM('chest', chest, [-0.076, 0.106, 0.086], [0.084, 0.068, 0.032], [0, -0.28, 0.1]);
  addM('chest', chest, [0.07, 0.15, 0.074], [0.07, 0.04, 0.026], [0, 0.25, -0.15]);
  addM('chest', chest, [-0.07, 0.15, 0.074], [0.07, 0.04, 0.026], [0, -0.25, 0.15]);
  addM('lats', chest, [0.148, 0.035, -0.028], [0.046, 0.16, 0.092], [0, 0, -0.2]);
  addM('lats', chest, [-0.148, 0.035, -0.028], [0.046, 0.16, 0.092], [0, 0, 0.2]);
  addM('abs', chest, [0.142, 0.06, 0.05], [0.026, 0.05, 0.02]);
  addM('abs', chest, [-0.142, 0.06, 0.05], [0.026, 0.05, 0.02]);

  /* 颈 + 头 */
  const neck = new THREE.Group();
  neck.position.set(0, 0.20, 0);
  chest.add(neck);
  rig.neck = neck;
  tube(neck, mats.body, 0.044, 0.052, 0.12, 0.045);
  ellipsoid(neck, mats.body, [0.032, 0.035, 0.022], [0.017, 0.055, 0.02], [0.25, 0, -0.3]);
  ellipsoid(neck, mats.body, [-0.032, 0.035, 0.022], [0.017, 0.055, 0.02], [0.25, 0, 0.3]);
  const head = new THREE.Group();
  head.position.set(0, 0.09, 0);
  neck.add(head);
  rig.head = head;
  /* 颅骨、面部与五官 */
  ellipsoid(head, mats.body, [0, 0.086, -0.004], [0.088, 0.112, 0.098]);
  ellipsoid(head, mats.body, [0, 0.046, 0.024], [0.072, 0.07, 0.078]);
  ellipsoid(head, mats.body, [0, 0.006, 0.052], [0.034, 0.03, 0.034]);
  ellipsoid(head, mats.body, [0, 0.052, 0.088], [0.03, 0.022, 0.02]);
  ellipsoid(head, mats.body, [0, 0.062, 0.098], [0.013, 0.024, 0.02], [0.22, 0, 0]);
  ellipsoid(head, mats.body, [0, 0.046, 0.105], [0.015, 0.011, 0.013]);
  [1, -1].forEach((sx) => {
    ellipsoid(head, mats.body, [sx * 0.031, 0.094, 0.086], [0.03, 0.009, 0.017], [0, 0, -sx * 0.08]);
    ellipsoid(head, mats.eyeWhite, [sx * 0.03, 0.075, 0.092], [0.0135, 0.008, 0.008], null, true);
    ellipsoid(head, mats.dark, [sx * 0.03, 0.075, 0.0975], [0.0062, 0.0062, 0.004], null, true);
    ellipsoid(head, mats.hair, [sx * 0.031, 0.09, 0.096], [0.017, 0.0035, 0.005], [0, 0, -sx * 0.12], true);
    ellipsoid(head, mats.body, [sx * 0.083, 0.07, 0.004], [0.01, 0.027, 0.018], [0, sx * 0.25, 0], true);
  });
  ellipsoid(head, mats.muscleIdle, [0, 0.022, 0.094], [0.022, 0.0045, 0.007], null, true);
  /* 头发：头顶发盖 + 后脑 + 刘海 + 鬓角 */
  ellipsoid(head, mats.hair, [0, 0.132, 0], [0.094, 0.068, 0.094]);
  ellipsoid(head, mats.hair, [0, 0.086, -0.03], [0.09, 0.096, 0.092]);
  ellipsoid(head, mats.hair, [0.018, 0.168, 0.044], [0.055, 0.022, 0.04], [-0.3, 0, -0.15]);
  ellipsoid(head, mats.hair, [0.082, 0.078, 0.012], [0.012, 0.042, 0.028], [0, 0, -0.1], true);
  ellipsoid(head, mats.hair, [-0.082, 0.078, 0.012], [0.012, 0.042, 0.028], [0, 0, 0.1], true);

  /* 手臂 */
  const mkArm = (side) => {
    const sx = side === 'L' ? 1 : -1;
    const sh = new THREE.Group();
    sh.position.set(sx * 0.205, 0.115, 0);
    chest.add(sh);
    ellipsoid(sh, mats.body, [sx * 0.004, -0.005, 0], [0.054, 0.06, 0.054]);
    addM('delts', sh, [sx * 0.008, 0.012, 0.024], [0.044, 0.05, 0.042]);
    addM('delts', sh, [sx * 0.02, -0.006, 0], [0.046, 0.062, 0.048]);
    addM('delts', sh, [sx * 0.008, 0.006, -0.024], [0.044, 0.05, 0.042]);
    tube(sh, mats.body, 0.042, 0.036, 0.24, -0.145);
    addM('biceps', sh, [0, -0.135, 0.032], [0.036, 0.092, 0.034]);
    addM('biceps', sh, [sx * 0.012, -0.12, 0.022], [0.026, 0.075, 0.03]);
    addM('triceps', sh, [0, -0.145, -0.034], [0.038, 0.1, 0.036]);
    addM('triceps', sh, [sx * 0.026, -0.125, -0.02], [0.026, 0.072, 0.028]);
    const el = new THREE.Group();
    el.position.set(0, -0.28, 0);
    sh.add(el);
    ellipsoid(el, mats.body, [0, 0.005, -0.01], [0.038, 0.042, 0.042]);
    ellipsoid(el, mats.body, [0, 0, 0.005], [0.036, 0.04, 0.038]);
    tube(el, mats.body, 0.036, 0.026, 0.21, -0.115);
    addM('forearms', el, [0, -0.085, 0.018], [0.032, 0.088, 0.032]);
    addM('forearms', el, [sx * 0.016, -0.075, -0.016], [0.026, 0.078, 0.028]);
    addM('forearms', el, [-sx * 0.012, -0.07, 0.01], [0.024, 0.07, 0.026]);
    ellipsoid(el, mats.body, [0, -0.215, 0], [0.024, 0.03, 0.024]);
    const wr = new THREE.Group();
    wr.position.set(0, -0.25, 0);
    el.add(wr);
    ellipsoid(wr, mats.body, [0, 0.005, 0], [0.024, 0.028, 0.022]);
    ellipsoid(wr, mats.body, [0, -0.042, 0.004], [0.018, 0.05, 0.034]);
    [0.021, 0.007, -0.007, -0.021].forEach((z, i) => {
      ellipsoid(wr, mats.body, [0, -0.092 - (i === 3 ? 0.006 : 0), z], [0.0105, 0.028 - (i === 3 ? 0.005 : 0), 0.0092], [0.12, 0, 0], true);
    });
    ellipsoid(wr, mats.body, [sx * 0.004, -0.05, 0.04], [0.011, 0.03, 0.013], [0.55, 0, 0], true);
    return { sh, el, wr };
  };
  const armL = mkArm('L'), armR = mkArm('R');
  rig.shoulderL = armL.sh; rig.elbowL = armL.el; rig.wristL = armL.wr;
  rig.shoulderR = armR.sh; rig.elbowR = armR.el; rig.wristR = armR.wr;

  /* 腿 */
  const mkLeg = (side) => {
    const sx = side === 'L' ? 1 : -1;
    const hip = new THREE.Group();
    hip.position.set(sx * 0.095, -0.07, 0);
    pelvis.add(hip);
    ellipsoid(hip, mats.body, [0, 0, 0], [0.072, 0.075, 0.072]);
    tube(hip, mats.shorts, 0.098, 0.092, 0.14, -0.05, 0, 0.004, 0.95);
    tube(hip, mats.body, 0.072, 0.058, 0.3, -0.2);
    addM('quads', hip, [0, -0.185, 0.048], [0.046, 0.135, 0.042]);
    addM('quads', hip, [sx * 0.044, -0.175, 0.014], [0.04, 0.125, 0.048]);
    addM('quads', hip, [-sx * 0.03, -0.295, 0.034], [0.032, 0.062, 0.036]);
    addM('hams', hip, [sx * 0.02, -0.195, -0.044], [0.04, 0.13, 0.038]);
    addM('hams', hip, [-sx * 0.022, -0.195, -0.042], [0.036, 0.125, 0.036]);
    ellipsoid(hip, mats.body, [-sx * 0.042, -0.13, 0], [0.03, 0.09, 0.042]);
    const kn = new THREE.Group();
    kn.position.set(0, -0.42, 0);
    hip.add(kn);
    ellipsoid(kn, mats.body, [0, 0.005, 0], [0.048, 0.05, 0.048]);
    ellipsoid(kn, mats.body, [0, 0.01, 0.043], [0.024, 0.03, 0.016], null, true);
    tube(kn, mats.body, 0.048, 0.03, 0.3, -0.17);
    addM('calves', kn, [sx * 0.024, -0.13, -0.034], [0.03, 0.085, 0.034]);
    addM('calves', kn, [-sx * 0.024, -0.14, -0.034], [0.031, 0.09, 0.035]);
    addM('calves', kn, [0, -0.205, -0.026], [0.028, 0.062, 0.03]);
    const an = new THREE.Group();
    an.position.set(0, -0.42, 0);
    kn.add(an);
    ellipsoid(an, mats.body, [0, 0.008, 0], [0.03, 0.036, 0.034]);
    ellipsoid(an, mats.body, [0, -0.025, -0.022], [0.036, 0.028, 0.042]);
    ellipsoid(an, mats.body, [0, -0.025, 0.05], [0.043, 0.027, 0.072]);
    ellipsoid(an, mats.body, [0, -0.028, 0.112], [0.046, 0.024, 0.048]);
    ellipsoid(an, mats.body, [0, -0.036, 0.148], [0.043, 0.016, 0.022]);
    [-0.027, -0.01, 0.003, 0.016, 0.028].forEach((x, i) => {
      ellipsoid(an, mats.body, [x, -0.04, 0.156 + (i === 0 ? 0.006 : 0)], [0.0092, 0.0115, 0.015 - i * 0.0008], null, true);
    });
    return { hip, kn, an };
  };
  const legL = mkLeg('L'), legR = mkLeg('R');
  rig.hipL = legL.hip; rig.kneeL = legL.kn; rig.ankleL = legL.an;
  rig.hipR = legR.hip; rig.kneeR = legR.kn; rig.ankleR = legR.an;

  root.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return rig;
}

/* ---------- 写实肌肉解剖人体（Z-Anatomy 开源模型，CC BY-SA 4.0 © Lluís Vinent；经 Blender 减面 + 蒙皮 + Draco 压缩）
   模型只有骨架驱动网格，没有内置骨架：这里用与程序化人体完全一致的关节骨架去绑定它，
   因此 EX3D 姿势表 / 落地算法 / 器械定位全部不用改。加载失败时自动退回程序化泥塑人体。 ---------- */
const BODY_URL = new URL('../models/muscle-body.glb?v=2', import.meta.url).href;
let _bodyP = null;
function loadBody() {
  if (_bodyP) return _bodyP;
  _bodyP = (async () => {
    const [gl, dr] = await Promise.all([import('./vendor/GLTFLoader.js?v=1'), import('./vendor/DRACOLoader.js?v=1')]);
    const draco = new dr.DRACOLoader();
    draco.setDecoderPath(new URL('./vendor/draco/', import.meta.url).href);
    const loader = new gl.GLTFLoader();
    loader.setDRACOLoader(draco);
    const res = await fetch(BODY_URL);
    if (!res.ok) throw new Error('body ' + res.status);
    const buf = await res.arrayBuffer();
    const gltf = await new Promise((ok, no) => loader.parse(buf, '', ok, no));
    const meshes = [];
    gltf.scene.traverse((o) => { if (o.isMesh) meshes.push(o); });
    if (!meshes.length) throw new Error('body empty');
    return { meshes };
  })();
  _bodyP.catch(() => { _bodyP = null; });
  return _bodyP;
}

/** 只含关节骨架 + 短裤的轻量 rig（关节位置与 buildMannequin 完全一致） */
function buildBodyRig(mats) {
  const rig = { muscles: {}, hand: HAND_REAL };
  const root = new THREE.Group();
  rig.root = root;
  const pelvis = new THREE.Group();
  root.add(pelvis);
  rig.pelvis = pelvis;
  /* 短裤：腰腹/髋/臀三层椭球 + 两条裤腿，腰部上缘自然收进腹壁 */
  ellipsoid(pelvis, mats.shorts, [0, 0.005, -0.004], [0.158, 0.075, 0.122]);
  ellipsoid(pelvis, mats.shorts, [0, -0.045, -0.006], [0.17, 0.118, 0.125]);
  ellipsoid(pelvis, mats.shorts, [0, -0.086, -0.030], [0.164, 0.102, 0.10]);
  const spine = new THREE.Group();
  spine.position.set(0, 0.13, 0);
  pelvis.add(spine);
  rig.spine = spine;
  const chest = new THREE.Group();
  chest.position.set(0, 0.16, 0);
  spine.add(chest);
  rig.chest = chest;
  const neck = new THREE.Group();
  neck.position.set(0, 0.20, 0);
  chest.add(neck);
  rig.neck = neck;
  const head = new THREE.Group();
  head.position.set(0, 0.09, 0);
  neck.add(head);
  rig.head = head;
  ['L', 'R'].forEach((side) => {
    const sx = side === 'L' ? 1 : -1;
    const sh = new THREE.Group();
    sh.position.set(sx * 0.205, 0.115, 0);
    chest.add(sh);
    rig['shoulder' + side] = sh;
    const el = new THREE.Group();
    el.position.set(0, -0.28, 0);
    sh.add(el);
    rig['elbow' + side] = el;
    const wr = new THREE.Group();
    wr.position.set(0, -0.25, 0);
    el.add(wr);
    rig['wrist' + side] = wr;
    /* 三节指骨（仅写实肌肉人体有对应蒙皮）：指根 / 近侧指间 / 远侧指间，均绕手腕局部 z 轴弯向掌心 */
    const f1 = new THREE.Group();
    f1.position.set(-sx * 0.015, -0.080, 0.032);
    wr.add(f1);
    rig['fingers1' + side] = f1;
    const f2 = new THREE.Group();
    f2.position.set(-sx * 0.0163, -0.0287, 0);
    f1.add(f2);
    rig['fingers2' + side] = f2;
    const f3 = new THREE.Group();
    f3.position.set(-sx * 0.0141, -0.0169, 0);
    f2.add(f3);
    rig['fingers3' + side] = f3;
    const hip = new THREE.Group();
    hip.position.set(sx * 0.095, -0.07, 0);
    pelvis.add(hip);
    rig['hip' + side] = hip;
    tube(hip, mats.shorts, 0.102, 0.096, 0.14, -0.05, 0, 0.004, 0.96);
    const kn = new THREE.Group();
    kn.position.set(0, -0.42, 0);
    hip.add(kn);
    rig['knee' + side] = kn;
    const an = new THREE.Group();
    an.position.set(0, -0.42, 0);
    kn.add(an);
    rig['ankle' + side] = an;
  });
  return rig;
}

/** 把写实肌肉网格绑定到程序化关节骨架，返回 { rig, root, muscles } */
function attachBody(mats, loaded) {
  const rig = buildBodyRig(mats);
  /* 逆绑定矩阵必须在「站立静止姿势」下计算：root 位于默认高度 rootY=0.98，
     这样 applyPose 把 root 移到 0.98 附近时蒙皮矩阵才接近单位阵（否则会整体多抬升 0.98） */
  rig.root.position.set(0, POSE_DEFAULT.rootY, 0);
  rig.root.updateMatrixWorld(true);
  const root = new THREE.Group();
  let skel = null;
  const muscles = {};
  loaded.meshes.forEach((src) => {
    if (!skel) {
      const gb = src.skeleton && src.skeleton.bones ? src.skeleton.bones : [];
      const mapped = gb.map((b) => rig[b.name] || rig.pelvis);
      skel = new THREE.Skeleton(mapped);
    }
    const m = new THREE.SkinnedMesh(src.geometry, mats.muscleIdle);
    m.bind(skel, new THREE.Matrix4());
    m.frustumCulled = false;
    m.castShadow = true;
    m.receiveShadow = true;
    const gname = ((src.material && src.material.name) || '').replace(/^g_/, '') || 'other';
    (muscles[gname] = muscles[gname] || []).push(m);
    root.add(m);
  });
  return { rig, root, muscles };
}

/* ---------- 器械 ---------- */
function mkBar(mats, len, plates) {
  const g = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, len, 12), mats.metal);
  bar.rotation.z = Math.PI / 2;
  g.add(bar);
  if (plates) {
    [-1, 1].forEach((s) => {
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.075, 16), mats.metal);
      hub.rotation.z = Math.PI / 2;
      hub.position.x = s * (len / 2 - 0.15);
      g.add(hub);
      [0, 1].forEach((i) => {
        const r = 0.20 - i * 0.03;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.034, 28), mats.plate);
        p.rotation.z = Math.PI / 2;
        p.position.x = s * (len / 2 - 0.155 + i * 0.042);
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
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.042, 20), mats.plate);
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
  back.rotation.x = 30 * D;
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
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.10, 0.36), mats.bench);
  pad.position.set(0, 0.64, 0.0);
  pad.rotation.x = -0.2;
  g.add(pad);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.64, 0.07), mats.metal);
  post.position.set(0, 0.32, 0.06);
  g.add(post);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.34), mats.metal);
  base.position.set(0, 0.02, 0.02);
  g.add(base);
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

/* ---------- 材质 / 环境 / 灯光 / 地面（mount 与 renderStatic 共用） ---------- */
function makeMats() {
  return {
    body: new THREE.MeshStandardMaterial({ color: 0xe4d6cb, roughness: 0.52, metalness: 0.0, envMapIntensity: 0.5 }),
    muscleIdle: new THREE.MeshStandardMaterial({ color: 0xb4b8c0, roughness: 0.5, metalness: 0.0, envMapIntensity: 0.45 }),
    musclePrimary: new THREE.MeshStandardMaterial({ color: 0xf26a2e, roughness: 0.4, metalness: 0.0, emissive: 0xff5a1f, emissiveIntensity: 0.3, envMapIntensity: 0.6 }),
    muscleSecondary: new THREE.MeshStandardMaterial({ color: 0xf5b26b, roughness: 0.45, metalness: 0.0, emissive: 0xc87a2a, emissiveIntensity: 0.18, envMapIntensity: 0.6 }),
    shorts: new THREE.MeshStandardMaterial({ color: 0x1b1d25, roughness: 0.82, metalness: 0.05, envMapIntensity: 0.4 }),
    hair: new THREE.MeshStandardMaterial({ color: 0x2a221d, roughness: 0.7, metalness: 0.0, envMapIntensity: 0.4 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x241a15, roughness: 0.35, metalness: 0.0 }),
    eyeWhite: new THREE.MeshStandardMaterial({ color: 0xf2f0ee, roughness: 0.25, metalness: 0.0, envMapIntensity: 0.4 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xaab1bd, roughness: 0.28, metalness: 0.88, envMapIntensity: 0.9 }),
    plate: new THREE.MeshStandardMaterial({ color: 0x23262f, roughness: 0.5, metalness: 0.45, envMapIntensity: 0.7 }),
    bench: new THREE.MeshStandardMaterial({ color: 0x252832, roughness: 0.8, metalness: 0.08, envMapIntensity: 0.4 })
  };
}

/** 程序化影棚环境贴图（PMREM），提供柔和的反射与间接光 */
function makeEnv(renderer) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#9aa6bd');
  grad.addColorStop(0.42, '#414757');
  grad.addColorStop(0.56, '#23252e');
  grad.addColorStop(1, '#0b0c11');
  g.fillStyle = grad; g.fillRect(0, 0, 512, 256);
  const rg = g.createRadialGradient(150, 66, 4, 150, 66, 135);
  rg.addColorStop(0, 'rgba(255,240,218,0.98)'); rg.addColorStop(1, 'rgba(255,240,218,0)');
  g.fillStyle = rg; g.fillRect(0, 0, 512, 256);
  const rg2 = g.createRadialGradient(404, 92, 4, 404, 92, 120);
  rg2.addColorStop(0, 'rgba(150,190,255,0.75)'); rg2.addColorStop(1, 'rgba(150,190,255,0)');
  g.fillStyle = rg2; g.fillRect(0, 0, 512, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  pmrem.dispose();
  return env;
}

function makeFloorTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256);
  const rg = g.createRadialGradient(128, 128, 8, 128, 128, 128);
  rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.5, '#8a8a8a'); rg.addColorStop(1, '#000000');
  g.fillStyle = rg; g.beginPath(); g.arc(128, 128, 128, 0, Math.PI * 2); g.fill();
  return new THREE.CanvasTexture(c);
}

/** 场景：环境光 + 三点光 + 渐变接影地面 */
function setupScene(renderer, mats) {
  const scene = new THREE.Scene();
  scene.environment = makeEnv(renderer);
  scene.add(new THREE.HemisphereLight(0xdbe4ff, 0x191b22, 0.5));
  const key = new THREE.DirectionalLight(0xfff2de, 2.3);
  key.position.set(2.4, 4.6, 3.6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -1.5; key.shadow.camera.right = 1.5;
  key.shadow.camera.top = 2.8; key.shadow.camera.bottom = -1.2;
  key.shadow.camera.near = 0.5; key.shadow.camera.far = 14;
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.02;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x9fb9ff, 0.5);
  fill.position.set(-3.2, 2.0, 2.6);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xc4dcff, 1.4);
  rim.position.set(-1.8, 3.0, -3.4);
  scene.add(rim);
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(3.0, 64),
    new THREE.MeshStandardMaterial({ color: 0x1b1d26, roughness: 0.92, metalness: 0.0, transparent: true, alphaMap: makeFloorTex(), depthWrite: false, envMapIntensity: 0.3 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.001;
  floor.receiveShadow = true;
  scene.add(floor);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(3.0, 48), new THREE.ShadowMaterial({ opacity: 0.5 }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.002;
  shadow.receiveShadow = true;
  scene.add(shadow);
  return scene;
}

/* ---------- 世界：人体 + 器械 + 轨迹（mount 与 renderStatic 共用，保证两处一致） ---------- */
function buildWorld(scene, mats, ex, body) {
  const def = EX3D[ex.id];
  const rig = body ? body.rig : buildMannequin(mats);
  if (body) {
    rig.muscles = body.muscles;
    scene.add(body.root);
  }
  scene.add(rig.root);

  const prim = new Set(), sec = new Set();
  (ex.primary || []).forEach((m) => (MUSCLE_MAP[m] || []).forEach((k) => prim.add(k)));
  (ex.secondary || []).forEach((m) => (MUSCLE_MAP[m] || []).forEach((k) => sec.add(k)));
  ALL_MUSCLES.forEach((k) => {
    const mat = prim.has(k) ? mats.musclePrimary : sec.has(k) ? mats.muscleSecondary : mats.muscleIdle;
    (rig.muscles[k] || []).forEach((m) => { m.material = mat; });
  });

  const props = {};
  const handCfg = rig.hand || HAND_MAN;
  const propList = def.props || [];
  if (propList.includes('barbell')) { props.barbell = mkBar(mats, 1.9, true); scene.add(props.barbell); }
  if (propList.includes('latbar')) { props.barbell = mkBar(mats, 1.15, false); scene.add(props.barbell); }
  if (propList.includes('handle')) { props.barbell = mkBar(mats, 0.46, false); scene.add(props.barbell); }
  if (propList.includes('dumbbell')) {
    [rig.wristL, rig.wristR].forEach((w, i) => {
      const d = mkDumbbell(mats);
      d.position.copy(i === 0 ? handCfg.grip.L : handCfg.grip.R);
      d.rotation.y = Math.PI / 2; // 杆沿掌宽方向（手腕局部 z）
      w.add(d);
    });
  }
  if (propList.includes('dumbbellL')) {
    const d = mkDumbbell(mats); d.position.copy(handCfg.grip.L); d.rotation.y = Math.PI / 2; rig.wristL.add(d);
  }
  if (propList.includes('goblet')) { props.goblet = mkDumbbell(mats); props.goblet.rotation.z = Math.PI / 2; scene.add(props.goblet); }
  if (propList.includes('bench')) { props.bench = mkBench(mats, def.bench); scene.add(props.bench); }
  if (propList.includes('inclineBench')) { props.incline = mkInclineBench(mats); scene.add(props.incline); }
  if (propList.includes('pullupBar')) { props.barFixed = mkPullupBar(mats, def.barY || 1.95, 0); scene.add(props.barFixed); }
  if (propList.includes('lowBar')) { props.barFixed = mkPullupBar(mats, 1.12, -0.28); scene.add(props.barFixed); }
  if (propList.includes('dipBars')) { props.dip = mkDipBars(mats); scene.add(props.dip); }
  if (propList.includes('stepBox')) { props.step = mkStepBox(mats); scene.add(props.step); }
  if (propList.includes('romanPad')) { props.roman = mkRomanPad(mats); scene.add(props.roman); }
  if (propList.includes('seat')) { const sc = def.seat || { y: 0.42, z: 0 }; props.seat = mkSeat(mats, sc.y, sc.z); scene.add(props.seat); }
  let lpSled = null;
  if (propList.includes('legPress')) { props.lp = mkLegPress(mats); scene.add(props.lp); lpSled = props.lp.children[2]; }

  /* 拉力器：立柱 + 滑轮 + 拉索 */
  let cableLine = null, cableAnchor = null;
  if (propList.includes('cable')) {
    const a = def.cable || [0, 2.2, 0.2];
    cableAnchor = new THREE.Vector3(a[0], a[1], a[2]);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, a[1], 12), mats.metal);
    post.position.set(a[0], a[1] / 2, a[2]);
    post.castShadow = true;
    scene.add(post);
    const pulley = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 18), mats.plate);
    pulley.rotation.z = Math.PI / 2;
    pulley.position.copy(cableAnchor);
    scene.add(pulley);
    cableLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([cableAnchor, cableAnchor.clone()]),
      new THREE.LineBasicMaterial({ color: 0xc2c8d2, transparent: true, opacity: 0.9 })
    );
    scene.add(cableLine);
  }

  const gripL = new THREE.Vector3();
  const gripR = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const mid = new THREE.Vector3();
  const barAxis = new THREE.Vector3();
  const X_AXIS = new THREE.Vector3(1, 0, 0);
  const gripAt = (side, out) => out.copy(handCfg.grip[side]).applyMatrix4(rig[side === 'L' ? 'wristL' : 'wristR'].matrixWorld);

  function trackerPos() {
    if (def.tracker === 'hip') { rig.pelvis.getWorldPosition(tmp); return tmp.clone(); }
    if (def.tracker === 'head') { rig.head.getWorldPosition(tmp); return tmp.clone(); }
    if (def.tracker === 'footL') { rig.ankleL.getWorldPosition(tmp); return tmp.clone(); }
    if (def.tracker === 'handL') { rig.wristL.getWorldPosition(tmp); return tmp.clone(); }
    if (def.tracker === 'handR') { rig.wristR.getWorldPosition(tmp); return tmp.clone(); }
    if (def.bar === 'back' || def.bar === 'hips') { rig.chest.getWorldPosition(tmp); return tmp.clone(); }
    gripAt('L', gripL);
    gripAt('R', gripR);
    return gripL.clone().add(gripR).multiplyScalar(0.5);
  }

  /* 每帧根据姿势摆放器械 */
  function placeProps() {
    rig.root.updateMatrixWorld(true);
    gripAt('L', gripL);
    gripAt('R', gripR);
    mid.copy(gripL).add(gripR).multiplyScalar(0.5);
    if (props.barbell) {
      if (def.bar === 'back') {
        rig.chest.getWorldPosition(tmp);
        props.barbell.position.copy(tmp);
        props.barbell.position.y += 0.155;
        props.barbell.position.z -= 0.065;
        props.barbell.quaternion.copy(rig.root.quaternion);
      } else if (def.bar === 'hips') {
        rig.pelvis.getWorldPosition(tmp);
        props.barbell.position.copy(tmp);
        props.barbell.position.y += 0.10;
        props.barbell.quaternion.copy(rig.root.quaternion);
      } else {
        /* 杠心落在双手握点连线上，杠轴沿左右握点方向 */
        props.barbell.position.copy(mid);
        barAxis.copy(gripL).sub(gripR);
        if (barAxis.lengthSq() > 1e-8) {
          barAxis.normalize();
          props.barbell.quaternion.setFromUnitVectors(X_AXIS, barAxis);
        } else {
          props.barbell.quaternion.copy(rig.chest.quaternion);
        }
      }
    }
    if (props.lpSled) {
      rig.ankleL.getWorldPosition(gripL);
      rig.ankleR.getWorldPosition(gripR);
      props.lpSled.position.set((gripL.x + gripR.x) / 2, (gripL.y + gripR.y) / 2 + 0.07, (gripL.z + gripR.z) / 2 + 0.08);
    }
    if (props.goblet) {
      /* 高脚杯哑铃：杆竖直，顶片夹在双掌之间（握点中点下方 0.075 为哑铃中心） */
      props.goblet.position.copy(mid);
      props.goblet.position.y -= 0.075;
      props.goblet.position.z += 0.01;
    }
    if (cableLine) {
      const end = props.barbell ? props.barbell.position : mid;
      const pos = cableLine.geometry.attributes.position;
      pos.setXYZ(0, cableAnchor.x, cableAnchor.y, cableAnchor.z);
      pos.setXYZ(1, end.x, end.y, end.z);
      pos.needsUpdate = true;
    }
  }

  const gY = def.ground === false ? false : (def.floor || 0);
  const plantZ = gY === false ? null : plantZOf(rig, def.A);

  /* 轨迹：在 A→B 之间采样跟踪点，画成虚线 */
  const trailPts = [];
  for (let i = 0; i <= 16; i++) {
    const s = 0.5 - 0.5 * Math.cos((i / 16) * Math.PI);
    applyPose(rig, lerpPose(def.A, def.B, s), gY, plantZ);
    applyHands(def, rig);
    rig.root.updateMatrixWorld(true);
    trailPts.push(trackerPos());
  }
  const trailLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(trailPts),
    new THREE.LineDashedMaterial({ color: 0xcdff00, dashSize: 0.035, gapSize: 0.025, transparent: true, opacity: 0.85 })
  );
  trailLine.computeLineDistances();
  scene.add(trailLine);

  /** 摆好某一相位的姿势与器械（含呼吸微动） */
  function pose(s, t) {
    applyPose(rig, lerpPose(def.A, def.B, s), gY, plantZ);
    const br = 0.0035 * Math.sin(t * 1.6);
    rig.shoulderL.position.y += br;
    rig.shoulderR.position.y += br;
    applyHands(def, rig);
    placeProps();
  }

  return { def, rig, gY, plantZ, pose, trailLine, bodyRoot: body ? body.root : null };
}

/* ---------- 视角 ---------- */
const VIEWS = {
  iso: { az: 32, el: 13 },
  front: { az: 0, el: 8 },
  side: { az: 88, el: 7 },
  back: { az: 180, el: 10 }
};

/* ---------- 挂载到详情页卡片 ---------- */
export function mountEx3D(host, ex) {
  const def = EX3D[ex.id];
  if (!def) { host.innerHTML = '<div style="padding:18px;color:var(--muted);font-weight:600;font-size:13px">该动作暂无 3D 动图。</div>'; return; }

  host.innerHTML = `
    <div class="ex3d-head">
      <span class="ex3d-ico">◈</span>
      <b>3D 动图</b>
      <span style="flex:1"></span>
      <span class="ex3d-phase" data-k="phase">起始</span>
      <span class="ex3d-tag">标准轨迹</span>
    </div>
    <div class="ex3d-stage" data-k="stage">
      <canvas data-k="cv"></canvas>
      <div class="ex3d-hint">拖动可旋转视角</div>
      <div class="ex3d-legend">
        <span><i style="background:#F26A2E"></i>主练肌群</span>
        <span><i style="background:#F5B26B"></i>协同肌群</span>
        <span><i style="background:#C7CBD3"></i>其他</span>
      </div>
      <div class="ex3d-loading" data-k="load"><span class="ex3d-spin"></span>正在加载肌肉人体模型…</div>
    </div>
    <div class="ex3d-ctrl">
      <button type="button" class="ex3d-btn primary" data-k="play">暂停</button>
      <div class="ex3d-seg" data-k="speed">
        <button type="button" data-v="0.5">0.5×</button><button type="button" data-v="1" class="on">1×</button><button type="button" data-v="1.6">1.6×</button>
      </div>
      <div class="ex3d-seg" data-k="view">
        <button type="button" data-v="iso" class="on">斜面</button><button type="button" data-v="front">正面</button><button type="button" data-v="side">侧面</button><button type="button" data-v="back">背面</button>
      </div>
      <button type="button" class="ex3d-btn" data-k="trail">轨迹</button>
    </div>
    <div class="ex3d-note">写实肌肉解剖 3D 人体实时渲染：橙色为主练肌群、浅橙为协同肌群，向心阶段肌群发光增强；可切换斜面 / 正面 / 侧面 / 背面视角，拖动旋转观察。虚线为动作轨迹示意，仅供参考，不替代真人示范。人体模型：Z-Anatomy（© Lluís Vinent，CC BY-SA 4.0），经减面与蒙皮处理。</div>`;

  const stage = host.querySelector('[data-k="stage"]');
  const canvas = host.querySelector('[data-k="cv"]');
  const loadEl = host.querySelector('[data-k="load"]');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (e) {
    stage.innerHTML = '<div class="ex3d-fallback">当前浏览器不支持 WebGL，无法显示 3D 动图。</div>';
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const mats = makeMats();
  const scene = setupScene(renderer, mats);
  const camera = new THREE.PerspectiveCamera(30, 16 / 10, 0.1, 30);

  /* 视角与交互 */
  const camCfg = def.cam || { y: 0.95, d: 3.4 };
  const target = new THREE.Vector3(0, camCfg.y, 0);
  let az = VIEWS.iso.az, el = VIEWS.iso.el;
  const dist = camCfg.d;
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
  let playing = true, speed = 1, phase = 0, lastT = 0, raf = 0, visible = true, clock = 0;
  let world = null, trailLine = null;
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
    if (!trailLine) return;
    trailLine.visible = !trailLine.visible;
    trailBtn.classList.toggle('on', trailLine.visible);
  });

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

  function draw(s, ph) {
    if (!world) return;
    world.pose(s, clock);
    updateCamera();
    const conc = Math.max(0, Math.sin((ph || 0) * Math.PI * 2));
    mats.musclePrimary.emissiveIntensity = 0.2 + 0.6 * conc;
    mats.muscleSecondary.emissiveIntensity = 0.12 + 0.32 * conc;
    renderer.render(scene, camera);
    if (phaseEl) phaseEl.textContent = s < 0.12 ? '起始' : s > 0.88 ? '顶点' : s < 0.5 ? '向心' : '离心';
  }

  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (!visible || document.hidden) { lastT = 0; return; }
    if (!lastT) lastT = now;
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    clock += dt;
    if (playing) phase = (phase + dt * 0.44 * speed) % 1;
    resize();
    const s = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
    draw(s, phase);
  }

  /* 启动：优先写实肌肉人体；加载失败自动退回程序化泥塑人体 */
  function boot(body) {
    if (world) {
      scene.remove(world.rig.root);
      if (world.bodyRoot) scene.remove(world.bodyRoot);
      scene.remove(world.trailLine);
    }
    world = buildWorld(scene, mats, ex, body);
    trailLine = world.trailLine;
    trailBtn.classList.toggle('on', trailLine.visible);
    if (loadEl && loadEl.parentNode) loadEl.parentNode.removeChild(loadEl);
    lastT = 0;
    draw(0, 0);
  }
  loadBody().then((loaded) => boot(attachBody(mats, loaded))).catch(() => boot(null));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((ents) => {
      visible = ents[0].isIntersecting;
      if (visible && !raf) { lastT = 0; raf = requestAnimationFrame(tick); }
    }, { rootMargin: '120px' });
    io.observe(host);
  }
  raf = requestAnimationFrame(tick);
}

/* 供本地测试/审查使用：导出姿势表与骨架构建（不影响页面） */
export const __ex3dTest = { EX3D, POSE_DEFAULT, applyPose, lerpPose, buildMannequin, buildBodyRig, loadBody, attachBody, sym, plantZOf, applyHands, solveArm, handQuatFloor, handQuatGrip, setFingers, GRIP_L, GRIP_R, PALM_SURF_L, PALM_SURF_R, HAND_MAN, HAND_REAL, FINGER_CURL };

/* 供本地测试画廊使用：静态渲染某一相位（异步：需等写实人体加载）；opt 可覆盖相机 {az,el,d,x,y,z} */
export async function renderStatic(canvas, ex, s, view, opt) {
  const def = EX3D[ex.id];
  if (!def) return;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(1);
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const mats = makeMats();
  const scene = setupScene(renderer, mats);
  const camera = new THREE.PerspectiveCamera(30, canvas.width / canvas.height, 0.1, 30);
  let body = null;
  try { body = attachBody(mats, await loadBody()); } catch (e) { body = null; }
  const world = buildWorld(scene, mats, ex, body);
  world.pose(s, 0);
  const conc = Math.sin(Math.PI * s);
  mats.musclePrimary.emissiveIntensity = 0.2 + 0.6 * conc;
  mats.muscleSecondary.emissiveIntensity = 0.12 + 0.32 * conc;
  const camCfg = def.cam || { y: 0.95, d: 3.4 };
  const v = VIEWS[view || 'iso'];
  const o = opt || {};
  const az = (o.az != null ? o.az : v.az) * D, el = (o.el != null ? o.el : v.el) * D;
  const d = o.d != null ? o.d : camCfg.d;
  const cy = o.y != null ? o.y : camCfg.y;
  const cx = o.x || 0, cz = o.z || 0;
  camera.position.set(cx + d * Math.cos(el) * Math.sin(az), cy + d * Math.sin(el), cz + d * Math.cos(el) * Math.cos(az));
  camera.lookAt(cx, cy, cz);
  renderer.render(scene, camera);
}
