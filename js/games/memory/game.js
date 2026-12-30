/* เกมที่ 3: จับคู่คู่วิทย์ (Memory) - แยกไฟล์ลอจิกและหน้าจอเฉพาะเกมนี้ */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;

  function handleFlip(cardIdx, ctx) {
    const s = ctx.session;
    if (!s || s.locked) return;
    const card = s.cards[cardIdx];
    if (s.flippedIndices.includes(cardIdx) || s.matchedPairIds.includes(card.pairId)) return;

    window.ScienceAudio.playClick();
    s.flippedIndices.push(cardIdx);
    ctx.render();

    if (s.flippedIndices.length === 2) {
      s.moves += 1;
      const [firstIdx, secondIdx] = s.flippedIndices;
      const c1 = s.cards[firstIdx];
      const c2 = s.cards[secondIdx];

      if (c1.pairId === c2.pairId) {
        window.ScienceAudio.playCorrect();
        s.matchedPairIds.push(c1.pairId);
        s.matchedPairs += 1;
        s.flippedIndices = [];
        s.score += 25;
        if (ctx.teamMode) {
          s.teamScores[s.turnTeam] += 25;
          s.turnTeam = 1 - s.turnTeam;
        }
        ctx.render();
        if (s.matchedPairs >= s.totalPairs) {
          setTimeout(() => {
            if (ctx.isStillPlaying('memory')) ctx.finishGame();
          }, 600);
        }
      } else {
        s.locked = true;
        setTimeout(() => {
          if (!ctx.isStillPlaying('memory')) return;
          window.ScienceAudio.playWrong();
          s.flippedIndices = [];
          s.locked = false;
          if (ctx.teamMode) s.turnTeam = 1 - s.turnTeam;
          ctx.render();
        }, 880);
      }
    }
  }

  window.ScienceGames.register({
    id: 'memory',
    title: 'จับคู่คู่วิทย์',
    landmark: 'เรือนกระจกพฤกษา',
    pinClass: 'pin-greenhouse',
    cover: 'assets/images/cover-memory.jpg',
    standalonePage: 'games/memory.html',
    artKey: 'frog',
    uiIcon: 'game_memory',
    accentTheme: 'pink',
    shortTag: 'ฝึกความจำจับคู่',
    popups: ['frog', 'leaf', 'sun', 'whale'],
    desc: 'พลิกแผ่นป้ายทองคำจับคู่ภาพสัตว์ พืช ดวงดาว ให้ตรงกับคุณสมบัติทางวิทยาศาสตร์',

    createSession(ctx) {
      const allPairs = (window.SCIENCE_DATA && window.SCIENCE_DATA.memoryPairs) || [];
      const pairTarget = ctx.tier === 'junior' ? 4 : ctx.tier === 'middle' ? 6 : 8;
      const exactPairs = UI.shuffle(
        allPairs.filter(
          (p) => p.tier === ctx.tier && (ctx.topic === 'all' || p.topic === ctx.topic)
        )
      );
      let chosenPairs = exactPairs.slice(0, pairTarget);
      if (chosenPairs.length < 4) {
        const fallback = UI.shuffle(
          allPairs.filter((p) => p.tier === ctx.tier && !chosenPairs.includes(p))
        );
        chosenPairs = [...chosenPairs, ...fallback].slice(0, 4);
      }

      const cards = [];
      chosenPairs.forEach((pair, pIdx) => {
        cards.push({ uid: `a-${pIdx}`, pairId: pIdx, art: pair.art, label: pair.a, isPicCard: true });
        cards.push({ uid: `b-${pIdx}`, pairId: pIdx, art: pair.art, label: pair.b, isPicCard: false });
      });

      return {
        score: 0,
        streak: 0,
        teamScores: [0, 0],
        turnTeam: 0,
        totalPairs: chosenPairs.length,
        matchedPairs: 0,
        moves: 0,
        cards: UI.shuffle(cards),
        flippedIndices: [],
        matchedPairIds: [],
        locked: false
      };
    },

    render(ctx) {
      const s = ctx.session;
      const cardsHtml = s.cards
        .map((c, idx) => {
          const isMatched = s.matchedPairIds.includes(c.pairId);
          const isOpen = isMatched || s.flippedIndices.includes(idx);
          let cls = 'mem-tile';
          if (isMatched) cls += ' done';
          else if (isOpen) cls += ' open';

          return `
            <button
              type="button"
              id="mem-card-${idx}"
              class="${cls}"
              data-action="memory-flip"
              data-index="${idx}"
              ${isMatched ? 'disabled' : ''}
            >
              ${
                isOpen
                  ? c.isPicCard
                    ? `${Art.pic(c.art, 'svg-pic-sm')}<span>${c.label}</span>`
                    : `${Art.icon('bulb_hint')}<span style="font-size:0.84rem; line-height:1.35;">${c.label}</span>`
                  : `${Art.icon('star_gold', 'svg-icon-lg')}<span>แผ่นที่ ${idx + 1}</span>`
              }
            </button>
          `;
        })
        .join('');

      const bodyHtml = `
        <div class="step-dots-bar">
          <span style="font-weight:700;">จับคู่สำเร็จ ${s.matchedPairs}/${s.totalPairs} คู่</span>
          <span style="font-size:0.86rem; font-weight:700; color:var(--ink-body);">เปิดป้าย ${s.moves} ครั้ง • ${s.score} คะแนน</span>
        </div>
        ${UI.renderTeamDuelBar(s, ctx.teamMode)}
        <div class="memory-cards-grid">${cardsHtml}</div>
      `;

      return {
        centerArtKey: 'frog',
        speakPayload: 'พลิกแผ่นป้ายทองคำเพื่อจับคู่ภาพกับคุณสมบัติทางวิทยาศาสตร์',
        bodyHtml
      };
    },

    handleAction(action, btn, ctx) {
      if (action === 'memory-flip') {
        handleFlip(Number(btn.getAttribute('data-index')), ctx);
        return true;
      }
      return false;
    },

    getSummary(session) {
      const idealMoves = session.totalPairs * 1.6;
      return {
        accuracy: Math.min(1, idealMoves / Math.max(1, session.moves)),
        summaryText: `จับคู่ครบ ${session.totalPairs} คู่ เปิดป้ายไป ${session.moves} ครั้ง`
      };
    },

    checkBadges(session, _starsEarned, unlockBadge) {
      if (session.matchedPairs === session.totalPairs) unlockBadge('memory_wiz');
    }
  });
})();
