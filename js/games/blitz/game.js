/* เกมที่ 4: จริงหรือมั่ว สายฟ้าไว! (Blitz) - แยกไฟล์ลอจิกและหน้าจอเฉพาะเกมนี้ */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;

  function handleAnswer(choiceBool, ctx) {
    const s = ctx.session;
    if (!s) return;
    const current = s.deck[s.index % s.deck.length];
    const isCorrect = choiceBool === current.isTrue;

    s.answeredCount += 1;
    if (isCorrect) {
      window.ScienceAudio.playCorrect();
      s.streak += 1;
      const pts = 15 + (s.streak >= 3 ? 5 : 0);
      s.score += pts;
      s.correctCount += 1;
      if (ctx.teamMode) s.teamScores[s.turnTeam] += pts;
      if (!ctx.teamMode && s.streak % 3 === 0) {
        s.timeLeft = Math.min(75, s.timeLeft + 2);
      }
    } else {
      window.ScienceAudio.playWrong();
      s.streak = 0;
    }

    s.lastResult = { isCorrect, reason: current.reason };
    s.index += 1;
    if (ctx.teamMode) {
      s.turnTeam = 1 - s.turnTeam;
      if (s.answeredCount >= s.maxTeamRounds) {
        ctx.finishGame();
        return;
      }
    }
    ctx.render();
  }

  window.ScienceGames.register({
    id: 'blitz',
    title: 'จริงหรือมั่ว สายฟ้าไว!',
    landmark: 'หอดูดาวทองคำ',
    pinClass: 'pin-observatory',
    cover: 'assets/images/cover-blitz.jpg',
    standalonePage: 'games/blitz.html',
    artKey: 'saturn',
    uiIcon: 'game_blitz',
    accentTheme: 'amber',
    shortTag: 'ท้าไว 60 วินาที',
    popups: ['jupiter', 'butterfly', 'solar_panel', 'mushroom'],
    desc: 'ท้าความไว 60 วินาทีบนยอดหอดูดาว ตัดสินใจว่าข้อความวิทย์นี้ "จริง" หรือ "ไม่จริง"',

    createSession(ctx) {
      const statements = (window.SCIENCE_DATA && window.SCIENCE_DATA.blitzStatements) || [];
      const exact = UI.shuffle(
        statements.filter(
          (s) => s.tier === ctx.tier && (ctx.topic === 'all' || s.topic === ctx.topic)
        )
      );
      const tierRest = UI.shuffle(
        statements.filter((s) => s.tier === ctx.tier && !exact.includes(s))
      );

      const session = {
        score: 0,
        streak: 0,
        teamScores: [0, 0],
        turnTeam: 0,
        deck: [...exact, ...tierRest],
        index: 0,
        correctCount: 0,
        answeredCount: 0,
        maxTeamRounds: 8,
        timeLeft: 60,
        lastResult: null
      };

      if (!ctx.teamMode) {
        ctx.setTimer(() => {
          if (!ctx.isStillPlaying('blitz')) {
            ctx.clearTimer();
            return;
          }
          session.timeLeft -= 1;
          const timerEl = document.getElementById('blitz-timer-readout');
          if (timerEl) timerEl.textContent = `${session.timeLeft} วินาที`;
          if (session.timeLeft <= 0) ctx.finishGame();
        }, 1000);
      }

      return session;
    },

    render(ctx) {
      const s = ctx.session;
      const cur = s.deck[s.index % s.deck.length];

      const bodyHtml = `
        <div class="step-dots-bar">
          <span class="gold-pill-badge" style="padding:4px 14px; font-size:0.86rem;">
            ${Art.icon('stopwatch')}
            <span id="blitz-timer-readout">
              ${ctx.teamMode ? `ข้อที่ ${s.answeredCount + 1}/${s.maxTeamRounds}` : `${s.timeLeft} วินาที`}
            </span>
          </span>
          <span style="font-size:0.88rem; font-weight:700; color:var(--ink-brown);">คอมโบ ${s.streak} • ${s.score} คะแนน</span>
        </div>
        ${UI.renderTeamDuelBar(s, ctx.teamMode)}
        <h2 class="meadow-question-title" style="text-align:center;">${cur.text}</h2>
        <div style="display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:14px;">
          <button type="button" id="blitz-true-btn" class="tactile-btn btn-green" style="padding:16px; font-size:1.18rem;" data-action="blitz-answer" data-val="true">
            ${Art.icon('check_shield', 'svg-icon-lg')}
            <span>จริง!</span>
          </button>
          <button type="button" id="blitz-false-btn" class="tactile-btn btn-coral" style="padding:16px; font-size:1.18rem;" data-action="blitz-answer" data-val="false">
            ${Art.icon('cross_shield', 'svg-icon-lg')}
            <span>ไม่จริง!</span>
          </button>
        </div>
        ${
          s.lastResult
            ? `
          <div class="fact-toast ${s.lastResult.isCorrect ? 'ok' : 'oops'}">
            <div>
              <strong>${s.lastResult.isCorrect ? 'ถูกต้องและไวมาก!' : 'เฉลยข้อเมื่อสักครู่:'}</strong>
              <p style="font-size:0.9rem; color:var(--ink-body);">${s.lastResult.reason}</p>
            </div>
          </div>
        `
            : ''
        }
      `;

      return {
        centerArtKey: cur.art,
        speakPayload: cur.text,
        bodyHtml
      };
    },

    handleAction(action, btn, ctx) {
      if (action === 'blitz-answer') {
        handleAnswer(btn.getAttribute('data-val') === 'true', ctx);
        return true;
      }
      return false;
    },

    getSummary(session) {
      return {
        accuracy: session.answeredCount ? session.correctCount / session.answeredCount : 0,
        summaryText: `ตัดสินใจถูก ${session.correctCount} จาก ${session.answeredCount} ข้อ`
      };
    },

    checkBadges(session, _starsEarned, unlockBadge) {
      if (session.score >= 80) unlockBadge('blitz_flash');
    }
  });
})();
