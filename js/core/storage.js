/* ระบบจัดการข้อมูลผู้เล่น สถิติ ดาวรายหน่วย (unitStars) เหรียญตรา ป.6 และการปลดล็อกด่านบอส */
window.ScienceStorage = (function () {
  const STORAGE_KEY = 'little_science_explorer_3d_v1';
  const PREFS_KEY = 'little_science_explorer_prefs_v1';

  function defaultProgress() {
    return {
      stars: 0,
      gamesPlayed: 0,
      totalPoints: 0,
      bestScores: {},
      unitStars: {}, // { 'nutri-chef': 0..3, ..., 'boss-gauntlet': 0..3 }
      bossCleared: false,
      badges: []
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          stars: Number(parsed.stars) || 0,
          gamesPlayed: Number(parsed.gamesPlayed) || 0,
          totalPoints: Number(parsed.totalPoints) || 0,
          bestScores: parsed.bestScores && typeof parsed.bestScores === 'object' ? parsed.bestScores : {},
          unitStars: parsed.unitStars && typeof parsed.unitStars === 'object' ? parsed.unitStars : {},
          bossCleared: Boolean(parsed.bossCleared),
          badges: Array.isArray(parsed.badges) ? parsed.badges : []
        };
      }
    } catch (_) {}
    return defaultProgress();
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function resetProgress() {
    const fresh = defaultProgress();
    saveProgress(fresh);
    return fresh;
  }

  function loadPrefs() {
    const fallback = {
      tier: 'senior',
      topic: 'all',
      teamMode: false,
      classroomLarge: false,
      activeWorld: 'term1',
      teacherUnlock: false
    };
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          tier: parsed.tier || fallback.tier,
          topic: parsed.topic || fallback.topic,
          teamMode: Boolean(parsed.teamMode),
          classroomLarge: Boolean(parsed.classroomLarge),
          activeWorld: parsed.activeWorld === 'term2' ? 'term2' : 'term1',
          teacherUnlock: Boolean(parsed.teacherUnlock)
        };
      }
    } catch (_) {}
    return fallback;
  }

  function savePrefs(prefs) {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({
          tier: prefs.tier || 'senior',
          topic: prefs.topic || 'all',
          teamMode: Boolean(prefs.teamMode),
          classroomLarge: Boolean(prefs.classroomLarge),
          activeWorld: prefs.activeWorld === 'term2' ? 'term2' : 'term1',
          teacherUnlock: Boolean(prefs.teacherUnlock)
        })
      );
    } catch (_) {}
  }

  function unlockBadge(progress, badgeId) {
    if (!progress || !badgeId) return;
    if (!Array.isArray(progress.badges)) progress.badges = [];
    if (!progress.badges.includes(badgeId)) {
      progress.badges.push(badgeId);
    }
  }

  function getUnitStars(progress, unitId) {
    if (!progress || !progress.unitStars) return 0;
    const val = Number(progress.unitStars[unitId]) || 0;
    return Math.max(0, Math.min(3, val));
  }

  function getP6UnitsByWorld(worldId) {
    const units = (window.SCIENCE_DATA && window.SCIENCE_DATA.p6Units) || [];
    return worldId ? units.filter((u) => u.world === worldId) : units;
  }

  function getUnitMeta(unitId) {
    const boss = window.SCIENCE_DATA && window.SCIENCE_DATA.p6Boss;
    if (boss && boss.id === unitId) return boss;
    const units = (window.SCIENCE_DATA && window.SCIENCE_DATA.p6Units) || [];
    return units.find((u) => u.id === unitId) || null;
  }

  function getTotalP6Stars(progress) {
    const units = getP6UnitsByWorld();
    return units.reduce((sum, u) => sum + getUnitStars(progress, u.id), 0);
  }

  function getClearedP6Count(progress) {
    const units = getP6UnitsByWorld();
    return units.filter((u) => getUnitStars(progress, u.id) >= 1).length;
  }

  function getWorldStats(progress, worldId) {
    const units = getP6UnitsByWorld(worldId);
    const earned = units.reduce((sum, u) => sum + getUnitStars(progress, u.id), 0);
    const cleared = units.filter((u) => getUnitStars(progress, u.id) >= 1).length;
    return {
      earned,
      max: units.length * 3,
      cleared,
      total: units.length
    };
  }

  function isBossUnlocked(progress, prefs) {
    if (prefs && prefs.teacherUnlock) return true;
    const boss = (window.SCIENCE_DATA && window.SCIENCE_DATA.p6Boss) || { requiredStars: 12 };
    const req = Number(boss.requiredStars) || 12;
    return getTotalP6Stars(progress) >= req || getClearedP6Count(progress) >= 6;
  }

  /* บันทึกผลเมื่อเล่นจบหน่วย ป.6 หรือด่านบอส */
  function recordUnitResult(progress, unitId, starsEarned, score) {
    const safeStars = Math.max(0, Math.min(3, Number(starsEarned) || 0));
    const safeScore = Math.max(0, Number(score) || 0);

    if (!progress.unitStars) progress.unitStars = {};
    if (!progress.bestScores) progress.bestScores = {};

    const prevStars = getUnitStars(progress, unitId);
    const gainedNewStars = Math.max(0, safeStars - prevStars);
    progress.unitStars[unitId] = Math.max(prevStars, safeStars);
    progress.stars = (Number(progress.stars) || 0) + safeStars;
    progress.gamesPlayed = (Number(progress.gamesPlayed) || 0) + 1;
    progress.totalPoints = (Number(progress.totalPoints) || 0) + safeScore;

    const prevBest = Number(progress.bestScores[unitId]) || 0;
    const isNewBest = safeScore > prevBest;
    if (isNewBest) {
      progress.bestScores[unitId] = safeScore;
    }

    const meta = getUnitMeta(unitId);
    if (meta && meta.badgeId && safeStars >= 1) {
      unlockBadge(progress, meta.badgeId);
    }
    if (meta && meta.isBoss && safeStars >= 1) {
      progress.bossCleared = true;
    }

    saveProgress(progress);
    return { isNewBest, gainedNewStars, bestStars: progress.unitStars[unitId] };
  }

  function getTierMeta(tierId) {
    const tiers = (window.SCIENCE_DATA && window.SCIENCE_DATA.tiers) || [];
    return tiers.find((t) => t.id === tierId) || tiers[0] || { id: 'senior', label: 'ป.5–ป.6' };
  }

  function getTopicMeta(topicId) {
    const topics = (window.SCIENCE_DATA && window.SCIENCE_DATA.topics) || [];
    return topics.find((t) => t.id === topicId) || topics[0] || { id: 'all', label: 'รวมทุกหมวด' };
  }

  function getP6RankTitle(progress) {
    if (progress && progress.bossCleared) return 'แชมป์วิทย์ ป.6 ระดับตำนาน';
    const p6Stars = getTotalP6Stars(progress);
    if (p6Stars >= 12) return 'พร้อมท้าชิงปราสาทบอส!';
    if (p6Stars >= 6) return 'นักวิทย์ ป.6 ดาวรุ่ง';
    if (p6Stars >= 1) return 'นักสำรวจ ป.6 รุ่นใหม่';
    return 'นักวิทย์ ป.6 ฝึกหัด';
  }

  function getExplorerRankTitle(progress) {
    const p6Stars = getTotalP6Stars(progress);
    if (p6Stars > 0 || (progress && progress.bossCleared)) {
      return getP6RankTitle(progress);
    }
    const s = (progress && progress.stars) || 0;
    if (s >= 20) return 'หัวหน้านักวิทยาศาสตร์เหรียญทอง';
    if (s >= 10) return 'นักสำรวจดาวรุ่งแห่งเกาะวิทย์';
    if (s >= 3) return 'นักสำรวจวิทย์รุ่นเก่ง';
    return 'นักสำรวจวิทย์น้อย';
  }

  return {
    STORAGE_KEY,
    loadProgress,
    saveProgress,
    resetProgress,
    loadPrefs,
    savePrefs,
    unlockBadge,
    getUnitStars,
    getP6UnitsByWorld,
    getUnitMeta,
    getTotalP6Stars,
    getClearedP6Count,
    getWorldStats,
    isBossUnlocked,
    recordUnitResult,
    getTierMeta,
    getTopicMeta,
    getP6RankTitle,
    getExplorerRankTitle
  };
})();
