/* เกมที่ 2: แยกหมวดหมู่กู้โลก (Sort) - แยกไฟล์ลอจิกและหน้าจอเฉพาะเกมนี้ */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;

  function handlePick(binIdx, ctx) {
    const s = ctx.session;
    if (!s || s.index >= s.items.length) return;
    const item = s.items[s.index];
    const isCorrect = binIdx === item.bin;

    if (isCorrect) {
      window.ScienceAudio.playCorrect();
      s.streak += 1;
      const pts = 15 + Math.min(10, (s.streak - 1) * 5);
      s.score += pts;
      s.correctCount += 1;
      s.binCounts[binIdx] += 1;
      if (ctx.teamMode) s.teamScores[s.turnTeam] += pts;
    } else {
      window.ScienceAudio.playWrong();
      s.streak = 0;
      s.binCounts[item.bin] += 1;
    }

    s.lastFeedback = {
      isCorrect,
      itemName: item.name,
      correctBin: s.mission.bins[item.bin].label,
      explain: item.explain
    };

    s.index += 1;
    if (ctx.teamMode) s.turnTeam = 1 - s.turnTeam;

    if (s.index >= s.items.length) {
      ctx.render();
      setTimeout(() => {
        if (ctx.isStillPlaying('sort')) ctx.finishGame();
      }, 1250);
      return;
    }
    ctx.render();
  }

  window.ScienceGames.register({
    id: 'sort',
    title: 'แยกหมวดหมู่กู้โลก',
    landmark: 'ท่าเรือคัดแยก',
    pinClass: 'pin-harbor',
    cover: 'assets/images/cover-sort.jpg',
    standalonePage: 'games/sort.html',
    artKey: 'recycle_bin',
    uiIcon: 'game_sort',
    accentTheme: 'emerald',
    shortTag: 'จัดจำแนกสิ่งของ',
    popups: ['carrot', 'dolphin', 'bottle', 'recycle_bin'],
    desc: 'ฝึกทักษะการจัดจำแนกทางวิทยาศาสตร์ เลือกตะกร้าหมวดหมู่ให้ตรงกับภาพสิ่งของและสัตว์โลก',

    createSession(ctx) {
      const allMissions = (window.SCIENCE_DATA && window.SCIENCE_DATA.sortMissions) || [];
      const candidates = allMissions.filter(
        (m) => m.tier === ctx.tier && (ctx.topic === 'all' || m.topic === ctx.topic)
      );
      const pool =
        candidates.length > 0
          ? candidates
          : allMissions.filter((m) => m.tier === ctx.tier);
      const chosen = UI.shuffle(pool)[0];

      return {
        score: 0,
        streak: 0,
        teamScores: [0, 0],
        turnTeam: 0,
        mission: chosen,
        items: UI.shuffle(chosen.items),
        index: 0,
        correctCount: 0,
        binCounts: chosen.bins.map(() => 0),
        lastFeedback: null
      };
    },

    render(ctx) {
      const s = ctx.session;
      const total = s.items.length;
      const cur = s.items[s.index];

      const binsHtml = s.mission.bins
        .map(
          (b, idx) => `
          <button
            type="button"
            id="sort-bin-${idx}"
            class="basket-btn"
            data-action="sort-pick"
            data-bin="${idx}"
            ${!cur ? 'disabled' : ''}
          >
            ${Art.pic(b.art)}
            <strong style="font-size:1.05rem;">${b.label}</strong>
            <span style="font-size:0.82rem; color:var(--ink-body);">${b.sub}</span>
            <span style="font-size:0.78rem; font-weight:700; color:var(--terracotta);">คัดแยกแล้ว ${s.binCounts[idx]} ชิ้น</span>
          </button>
        `
        )
        .join('');

      const bodyHtml = `
        <div class="step-dots-bar">
          <span style="font-weight:700; color:var(--ink-brown);">${s.mission.title}</span>
          <span style="font-size:0.86rem; font-weight:700; color:var(--ink-body);">ชิ้นที่ ${Math.min(s.index + 1, total)}/${total} • ${s.score} คะแนน</span>
        </div>
        ${UI.renderTeamDuelBar(s, ctx.teamMode)}
        <div style="text-align:center;">
          <h2 class="meadow-question-title" style="margin-bottom:6px;">
            ${cur ? cur.name : 'คัดแยกครบทุกชิ้นแล้ว!'}
          </h2>
          <p style="font-size:0.92rem; color:var(--ink-body);">${s.mission.instruction}</p>
        </div>
        <div class="bins-row">${binsHtml}</div>
        ${
          s.lastFeedback
            ? `
          <div class="fact-toast ${s.lastFeedback.isCorrect ? 'ok' : 'oops'}">
            <div>
              <strong>${s.lastFeedback.isCorrect ? 'คัดแยกถูกต้อง!' : `เฉลย: อยู่หมวด ${s.lastFeedback.correctBin}`}</strong>
              <p style="font-size:0.9rem; color:var(--ink-body);">${s.lastFeedback.explain}</p>
            </div>
          </div>
        `
            : ''
        }
      `;

      return {
        centerArtKey: cur ? cur.art : 'recycle_bin',
        speakPayload: cur ? `${cur.name} อยู่หมวดใด` : '',
        bodyHtml
      };
    },

    handleAction(action, btn, ctx) {
      if (action === 'sort-pick') {
        handlePick(Number(btn.getAttribute('data-bin')), ctx);
        return true;
      }
      return false;
    },

    getSummary(session) {
      return {
        accuracy: session.items.length ? session.correctCount / session.items.length : 0,
        summaryText: `คัดแยกถูกต้อง ${session.correctCount} จาก ${session.items.length} ชิ้น`
      };
    },

    checkBadges(_session, starsEarned, unlockBadge) {
      if (starsEarned === 3) unlockBadge('eco_sorter');
    }
  });
})();
