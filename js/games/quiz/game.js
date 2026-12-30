/* เกมที่ 1: ภารกิจพิชิตคำถาม (Quiz) - แยกไฟล์ลอจิกและหน้าจอเฉพาะเกมนี้ */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;

  function buildQuizDeck(tier, topic) {
    const bank = (window.SCIENCE_DATA && window.SCIENCE_DATA.quizBank) || [];
    const memoryPairs = (window.SCIENCE_DATA && window.SCIENCE_DATA.memoryPairs) || [];

    const exact = bank.filter(
      (q) => q.tier === tier && (topic === 'all' || q.topic === topic)
    );

    const extraFromPairs = [];
    if (exact.length < 6 && memoryPairs.length > 0) {
      const matchingPairs = memoryPairs.filter(
        (p) => p.tier === tier && (topic === 'all' || p.topic === topic)
      );
      const distractorPool = memoryPairs
        .filter((p) => p.tier === tier)
        .map((p) => p.b);

      matchingPairs.forEach((pair) => {
        const wrongChoices = UI.shuffle(
          distractorPool.filter((b) => b !== pair.b)
        ).slice(0, 3);
        if (wrongChoices.length === 3) {
          extraFromPairs.push({
            tier: pair.tier,
            topic: pair.topic,
            art: pair.art,
            q: `ข้อใดกล่าวถึง "${pair.a}" ได้ถูกต้องที่สุด?`,
            options: [pair.b, ...wrongChoices],
            answer: 0,
            hint: 'ลองสังเกตหน้าที่หรือลักษณะเด่นตามธรรมชาติ',
            fact: `${pair.a} มีลักษณะสำคัญคือ ${pair.b}`
          });
        }
      });
    }

    const combined = UI.shuffle([...exact, ...extraFromPairs]).slice(0, 8);
    return combined.map((item) => {
      const tagged = item.options.map((text, idx) => ({
        text,
        isCorrect: idx === item.answer
      }));
      const shuffledOptions = UI.shuffle(tagged);
      return {
        art: item.art || 'earth',
        q: item.q,
        options: shuffledOptions.map((o) => o.text),
        answer: shuffledOptions.findIndex((o) => o.isCorrect),
        hint: item.hint,
        fact: item.fact
      };
    });
  }

  function handleAnswer(optIdx, ctx) {
    const s = ctx.session;
    if (!s || s.answered) return;
    const current = s.deck[s.index];
    const isCorrect = optIdx === current.answer;

    if (isCorrect) {
      window.ScienceAudio.playCorrect();
      s.streak += 1;
      const pts = 15 + Math.min(15, (s.streak - 1) * 5);
      s.score += pts;
      s.correctCount += 1;
      if (ctx.teamMode) s.teamScores[s.turnTeam] += pts;
    } else {
      window.ScienceAudio.playWrong();
      s.streak = 0;
    }

    s.answered = { picked: optIdx, isCorrect };
    ctx.render();
  }

  function handleNext(ctx) {
    const s = ctx.session;
    window.ScienceAudio.stopSpeak();
    window.ScienceAudio.playClick();
    if (s.index + 1 >= s.deck.length) {
      ctx.finishGame();
      return;
    }
    s.index += 1;
    s.answered = null;
    s.hintShown = false;
    s.eliminated = [];
    if (ctx.teamMode) s.turnTeam = 1 - s.turnTeam;
    ctx.render();
  }

  function handle5050(ctx) {
    const s = ctx.session;
    if (!s || s.used5050 || s.answered) return;
    window.ScienceAudio.playClick();
    const current = s.deck[s.index];
    const wrongIndices = [0, 1, 2, 3].filter((i) => i !== current.answer);
    s.eliminated = UI.shuffle(wrongIndices).slice(0, 2);
    s.used5050 = true;
    ctx.render();
  }

  window.ScienceGames.register({
    id: 'quiz',
    title: 'ภารกิจพิชิตคำถาม',
    landmark: 'โรงเรียนวิทย์',
    pinClass: 'pin-school',
    cover: 'assets/images/cover-quiz.jpg',
    standalonePage: 'games/quiz.html',
    artKey: 'mango_tree',
    uiIcon: 'game_quiz',
    accentTheme: 'sky',
    shortTag: 'คำถาม 4 ตัวเลือก',
    popups: ['fish', 'sunflower', 'saturn', 'tote_bag'],
    desc: 'ตอบคำถามวิทย์ 4 ตัวเลือกบนเนินเขาแสนสวย พร้อมคำใบ้ ตัวช่วยตัดตัวเลือก และเกร็ดวิทย์น่ารู้',

    createSession(ctx) {
      return {
        score: 0,
        streak: 0,
        teamScores: [0, 0],
        turnTeam: 0,
        deck: buildQuizDeck(ctx.tier, ctx.topic),
        index: 0,
        correctCount: 0,
        answered: null,
        hintShown: false,
        used5050: false,
        eliminated: []
      };
    },

    render(ctx) {
      const s = ctx.session;
      const item = s.deck[s.index];
      const letters = ['ก', 'ข', 'ค', 'ง'];

      const dotsHtml = s.deck
        .map((_, i) => {
          let cls = 'step-pill-dot';
          if (i < s.index) cls += ' done';
          else if (i === s.index) cls += ' current';
          return `<span class="${cls}"></span>`;
        })
        .join('');

      const rowsHtml = item.options
        .map((opt, idx) => {
          const isElim = s.eliminated.includes(idx);
          let cls = 'answer-row-btn';
          if (isElim) cls += ' eliminated';
          if (s.answered) {
            if (idx === item.answer) cls += ' correct';
            else if (idx === s.answered.picked) cls += ' wrong';
          }
          return `
            <button
              type="button"
              id="quiz-opt-${idx}"
              class="${cls}"
              data-action="quiz-answer"
              data-index="${idx}"
              ${s.answered || isElim ? 'disabled' : ''}
            >
              <span class="letter-tile tile-${idx}">${letters[idx]}</span>
              <span>${opt}</span>
            </button>
          `;
        })
        .join('');

      const bodyHtml = `
        <div class="step-dots-bar">
          <div class="dots-group">${dotsHtml}</div>
          <span style="font-size:0.86rem; font-weight:700; color:var(--ink-body);">ข้อ ${s.index + 1}/${s.deck.length} • ${s.score} คะแนน</span>
        </div>
        ${UI.renderTeamDuelBar(s, ctx.teamMode)}
        <h2 class="meadow-question-title">${item.q}</h2>
        ${
          s.hintShown
            ? `<p style="margin:-8px 0 14px; color:var(--terracotta); font-weight:700; display:flex; align-items:center; gap:6px;">
                ${Art.icon('bulb_hint')} <span>คำใบ้: ${item.hint}</span>
              </p>`
            : ''
        }
        <div class="stacked-options">${rowsHtml}</div>
        ${
          !s.answered
            ? `
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <button type="button" class="tactile-btn btn-gold" data-action="quiz-hint" ${s.hintShown ? 'disabled' : ''}>
              ${Art.icon('bulb_hint')} <span>คำใบ้</span>
            </button>
            <button type="button" class="tactile-btn" data-action="quiz-5050" ${s.used5050 ? 'disabled' : ''}>
              ${Art.icon('scissors_5050')} <span>ตัด 2 ตัวเลือก</span>
            </button>
          </div>
        `
            : `
          <div class="fact-toast ${s.answered.isCorrect ? 'ok' : 'oops'}">
            <div style="flex:1; min-width:210px;">
              <strong style="display:block; font-size:1.04rem;">
                ${s.answered.isCorrect ? 'ถูกต้อง เก่งมาก!' : `คำตอบที่ถูกคือ "${item.options[item.answer]}"`}
              </strong>
              <span style="font-size:0.92rem; color:var(--ink-body);">เกร็ดวิทย์: ${item.fact}</span>
            </div>
            <button type="button" id="quiz-next-btn" class="tactile-btn btn-gold" data-action="quiz-next">
              <span>${s.index + 1 >= s.deck.length ? 'ดูผลคะแนน' : 'ข้อต่อไป'}</span>
              ${Art.icon('play_arrow')}
            </button>
          </div>
        `
        }
      `;

      return {
        centerArtKey: item.art,
        speakPayload: `${item.q} ตัวเลือกคือ ${item.options.join(', ')}`,
        bodyHtml
      };
    },

    handleAction(action, btn, ctx) {
      switch (action) {
        case 'quiz-answer':
          handleAnswer(Number(btn.getAttribute('data-index')), ctx);
          return true;
        case 'quiz-next':
          handleNext(ctx);
          return true;
        case 'quiz-hint':
          window.ScienceAudio.playClick();
          ctx.session.hintShown = true;
          ctx.render();
          return true;
        case 'quiz-5050':
          handle5050(ctx);
          return true;
        default:
          return false;
      }
    },

    getSummary(session) {
      return {
        accuracy: session.deck.length ? session.correctCount / session.deck.length : 0,
        summaryText: `ตอบถูก ${session.correctCount} จาก ${session.deck.length} ข้อ`
      };
    },

    checkBadges(_session, starsEarned, unlockBadge) {
      if (starsEarned === 3) unlockBadge('quiz_master');
    }
  });
})();
