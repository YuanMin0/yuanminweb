/* MediFit · 渐进超负荷：本次建议重量
   依据蒸馏出的训练原理：
   - 新手：线性加重（每次训练达标即可加 1.5–2.5 kg）
   - 中级：每周加重（达标 +1.25–2.5 kg）
   - 高级：周期化，连续 2 次达标才加重
   - 连续 2 次未达标：减载约 10%
   - 自重/计时动作不显示重量建议
*/
export function suggestWeight(profile, item, history, date, ex) {
  const unit = item.unit || '';
  const eq = (ex && ex.equipment) || [];
  if (unit === 's') {
    return { weight: null, reason: '计时动作：按目标秒数完成即可，无需填写重量' };
  }
  if (eq.length === 0) {
    return { weight: null, reason: '自重动作：徒手完成即可，可自行增加负重' };
  }

  const sessions = (history || [])
    .filter((s) => s && s.date !== date)
    .sort((a, b) => a.date.localeCompare(b.date));

  const perfs = [];
  for (const s of sessions) {
    const it = (s.items || []).find((x) => x.exerciseId === item.exerciseId);
    if (!it) continue;
    const done = (it.sets || []).filter((x) => x.done && x.weight > 0 && x.reps > 0);
    if (!done.length) continue;
    const maxW = Math.max(...done.map((x) => x.weight));
    const top = done.filter((x) => x.weight === maxW);
    const reps = Math.max(...top.map((x) => x.reps));
    const rpes = top.map((x) => x.rpe).filter((v) => v != null);
    const rpe = rpes.length ? Math.max(...rpes) : null;
    perfs.push({
      date: s.date, weight: maxW, reps, rpe,
      doneSets: done.length,
      plannedSets: (it.sets || []).length || item.sets || 3
    });
  }

  if (!perfs.length) {
    return { weight: null, reason: '首次记录：选一个能完成目标次数、最后 2 次略吃力的重量' };
  }

  const last = perfs[perfs.length - 1];
  const exp = profile.experience || 'intermediate';
  const isLower = /squat|hinge|lunge/.test(item.pattern || '');
  const targetReps = item.repsLow || 8;
  const targetSets = item.sets || 3;
  const round = (w) => Math.round(w * 2) / 2;

  const okPerf = (p) =>
    p.reps >= targetReps &&
    p.doneSets >= Math.min(targetSets, p.plannedSets || targetSets) &&
    (p.rpe == null || p.rpe <= 8);

  /* 连续未达标次数 */
  let failStreak = 0;
  for (let i = perfs.length - 1; i >= 0; i--) {
    if (!okPerf(perfs[i])) failStreak++; else break;
  }
  if (failStreak >= 2) {
    const w = Math.max(2.5, Math.round((last.weight * 0.9) / 2.5) * 2.5);
    return {
      weight: w,
      reason: `连续 ${failStreak} 次未达标，按减载规则降低约 10%（上次 ${last.weight} kg）`
    };
  }

  if (last.reps < targetReps) {
    return {
      weight: last.weight,
      reason: `上次 ${last.weight} kg × ${last.reps} 未达到目标 ${targetReps} 次，保持原重量`
    };
  }
  if (last.doneSets < Math.min(targetSets, last.plannedSets || targetSets)) {
    return {
      weight: last.weight,
      reason: `上次只完成 ${last.doneSets}/${targetSets} 组，保持原重量`
    };
  }
  if (last.rpe != null && last.rpe > 8) {
    return {
      weight: last.weight,
      reason: `上次 ${last.weight} kg × ${last.reps} RPE ${last.rpe} 偏高，保持原重量巩固`
    };
  }

  const inc = exp === 'novice'
    ? (isLower ? 2.5 : 1.5)
    : (isLower ? 2.5 : 1.25);

  if (exp === 'advanced') {
    let okStreak = 0;
    for (let i = perfs.length - 1; i >= 0; i--) {
      if (okPerf(perfs[i])) okStreak++; else break;
    }
    if (okStreak < 2) {
      return {
        weight: last.weight,
        reason: `高级阶段：连续 2 次达标才加重（已达标 ${okStreak} 次），本次保持 ${last.weight} kg`
      };
    }
    return {
      weight: round(last.weight + inc),
      reason: `连续 ${okStreak} 次达标，周期化加重 +${inc} kg（上次 ${last.weight} kg）`
    };
  }

  const label = exp === 'novice' ? '新手线性加重' : '中级每周加重';
  return {
    weight: round(last.weight + inc),
    reason: `上次 ${last.weight} kg × ${last.reps} 达标${last.rpe ? '（RPE ' + last.rpe + '）' : ''}，${label} +${inc} kg`
  };
}
