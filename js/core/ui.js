/* ตัวช่วย UI ร่วมกันทุกเกม, Interactive Game Shell ป.6, Drag/Tap Dual-Input Helper และ Registry */
window.ScienceGames = (function () {
  const registry = new Map();

  return {
    register(gameModule) {
      if (!gameModule || !gameModule.id) {
        throw new Error('Game module must define an id');
      }
      registry.set(gameModule.id, gameModule);
    },
    get(id) {
      return registry.get(id) || null;
    },
    list() {
      return Array.from(registry.values());
    }
  };
})();

window.ScienceUI = (function () {
  function assetUrl(relativePath) {
    const base = typeof window.SCIENCE_BASE_PATH === 'string' ? window.SCIENCE_BASE_PATH : '';
    return base + relativePath;
  }

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderStarRow(earned, max = 3, cls = 'svg-icon-sm') {
    const Art = window.ScienceArt;
    const count = Math.max(0, Math.min(max, Number(earned) || 0));
    return Array.from({ length: max }, (_, i) =>
      i < count ? Art.icon('star_gold', cls) : Art.icon('star_empty', cls)
    ).join('');
  }

  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#F6AD2B', '#34C759', '#1DA1F2', '#F44E8B', '#FF5A5F', '#8B5CF6'];
    const pieces = Array.from({ length: 70 }, () => ({
      x: canvas.width * 0.5 + (Math.random() - 0.5) * 260,
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 10 - 4,
      size: Math.random() * 8 + 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      if (frame < 88) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  /* ============================================================================
   * Interactive Game Shell สำหรับเกม ป.6 ทั้ง 6 หน่วย + ด่านบอส
   * ออกแบบให้พื้นที่เล่นเกมกว้าง เต็มตา ตัวหนังสือน้อย และมีแถบควบคุมสม่ำเสมอทุกหน่วย
   * ============================================================================ */
  function renderInteractiveShell({
    unitNumber,
    isBoss = false,
    title,
    theme = 'sky',
    headerMetaHtml = '',
    stageHtml = '',
    trayHtml = '',
    speakPayload = '',
    backAction = 'go-hub'
  }) {
    const Art = window.ScienceArt;
    const badgeLabel = isBoss
      ? `${Art.icon('crown_boss', 'svg-icon-sm')} <span>ด่านบอส ป.6</span>`
      : `<span class="ig-unit-num">${unitNumber}</span> <span>${title}</span>`;

    return `
      <section class="interactive-game-shell theme-${theme}">
        <header class="ig-topbar theme-${theme}">
          <div class="ig-topbar-left">
            <button type="button" id="back-to-hub-btn" class="gold-coin-btn" data-action="${backAction}" aria-label="กลับหน้าเกาะ" title="กลับหน้าเกาะ">
              ${Art.icon('back_arrow')}
            </button>
            <span class="ig-title-pill">${badgeLabel}</span>
          </div>

          <div class="ig-topbar-right">
            ${headerMetaHtml}
            ${
              speakPayload
                ? `<button type="button" id="speak-stage-btn" class="gold-coin-btn" data-action="speak-text" data-say="${escapeAttr(speakPayload)}" aria-label="อ่านออกเสียงภาษาไทย" title="อ่านออกเสียงภาษาไทย">${Art.icon('speaker_on')}</button>`
                : ''
            }
          </div>
        </header>

        <div class="ig-stage-body">
          ${stageHtml}
        </div>

        ${trayHtml ? `<footer class="ig-tray-bar">${trayHtml}</footer>` : ''}
      </section>
    `;
  }

  /* หน้าพรีวิวหน่วย ป.6 (ใช้แสดงเมื่อหน่วยนั้นยังอยู่ในเฟส 2/3/4 ที่กำลังจะสร้างถัดไป) */
  function renderUnitPreviewStage(unitMeta, { bestStars = 0, bossUnlocked = true, totalP6Stars = 0 } = {}) {
    const Art = window.ScienceArt;
    const isLockedBoss = unitMeta.isBoss && !bossUnlocked;
    const coverHtml = unitMeta.cover
      ? `<img class="preview-cover-img" src="${assetUrl(unitMeta.cover)}" alt="${escapeAttr(unitMeta.title)}" />`
      : Art.unitCoverSvg(unitMeta.id);

    const statusBadge = isLockedBoss
      ? `<span class="preview-status-pill is-locked">${Art.icon('lock_badge', 'svg-icon-sm')} <span>สะสมครบ ${unitMeta.requiredStars || 12} ดาวเพื่อปลดล็อก (${totalP6Stars}/${unitMeta.requiredStars || 12})</span></span>`
      : `<span class="preview-status-pill">${Art.icon(unitMeta.mechanicIcon || 'sparkle_all', 'svg-icon-sm')} <span>${unitMeta.mechanicTag} • พร้อมสร้างใน${unitMeta.phaseLabel || 'เฟสถัดไป'}</span></span>`;

    return renderInteractiveShell({
      unitNumber: unitMeta.unitNumber,
      isBoss: Boolean(unitMeta.isBoss),
      title: unitMeta.shortName || unitMeta.title,
      theme: unitMeta.accentTheme || 'sky',
      stageHtml: `
        <div class="unit-preview-card">
          <div class="unit-preview-cover">
            ${coverHtml}
            <span class="preview-unit-badge theme-${unitMeta.accentTheme || 'sky'}">
              ${Art.icon(unitMeta.uiIcon || 'sparkle_all', 'svg-icon-md')}
            </span>
          </div>
          <div class="unit-preview-body">
            <div class="preview-stars-row">${renderStarRow(bestStars, 3, 'svg-icon-md')}</div>
            <h2 class="preview-title">${unitMeta.title}</h2>
            ${statusBadge}
            <div class="preview-actions">
              <button type="button" class="tactile-btn btn-gold" data-action="go-hub">
                ${Art.icon('map', 'svg-icon-sm')}
                <span>กลับหน้าเกาะ</span>
              </button>
            </div>
          </div>
        </div>
      `
    });
  }

  /* ============================================================================
   * Drag & Tap Dual-Input Controller (รองรับทั้งลากวางเมาส์/นิ้ว และแตะเลือก-แตะวาง)
   * วิธีใช้ในเกมเฟส 2–4:
   *   const ctrl = ScienceUI.createDragTapController(stageEl, {
   *     itemSelector: '[data-drag-item]',
   *     zoneSelector: '[data-drop-zone]',
   *     onDrop(itemId, zoneId, itemEl, zoneEl) { ... }
   *   });
   *   // เรียก ctrl.destroy() เมื่อออกจากด่าน
   * ============================================================================ */
  function createDragTapController(rootEl, options = {}) {
    if (!rootEl) return { destroy() {} };

    const itemSelector = options.itemSelector || '[data-drag-item]';
    const zoneSelector = options.zoneSelector || '[data-drop-zone]';
    const onSelect = typeof options.onSelect === 'function' ? options.onSelect : null;
    const onDrop = typeof options.onDrop === 'function' ? options.onDrop : null;

    let selectedEl = null;
    let dragState = null;
    let activeHoverZone = null;

    function clearSelected() {
      if (selectedEl) {
        selectedEl.classList.remove('is-drag-selected');
        selectedEl = null;
      }
      rootEl.querySelectorAll(zoneSelector).forEach((z) => z.classList.remove('is-drop-ready', 'is-drop-hover'));
    }

    function setSelected(el) {
      clearSelected();
      selectedEl = el;
      if (selectedEl) {
        selectedEl.classList.add('is-drag-selected');
        rootEl.querySelectorAll(zoneSelector).forEach((z) => z.classList.add('is-drop-ready'));
        if (onSelect) onSelect(selectedEl.getAttribute('data-drag-item'), selectedEl);
      }
    }

    function findZoneAtPoint(x, y) {
      const el = document.elementFromPoint(x, y);
      return el ? el.closest(zoneSelector) : null;
    }

    function handlePointerDown(e) {
      const itemEl = e.target.closest(itemSelector);
      if (!itemEl || itemEl.disabled || !rootEl.contains(itemEl)) return;

      dragState = {
        itemEl,
        itemId: itemEl.getAttribute('data-drag-item'),
        startX: e.clientX,
        startY: e.clientY,
        dragging: false,
        ghost: null
      };
    }

    function handlePointerMove(e) {
      if (!dragState) return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;

      if (!dragState.dragging && Math.hypot(dx, dy) > 8) {
        dragState.dragging = true;
        const rect = dragState.itemEl.getBoundingClientRect();
        const ghost = dragState.itemEl.cloneNode(true);
        ghost.classList.add('drag-ghost-clone');
        ghost.style.width = `${rect.width}px`;
        ghost.style.height = `${rect.height}px`;
        document.body.appendChild(ghost);
        dragState.ghost = ghost;
        dragState.itemEl.classList.add('is-dragging-origin');
        rootEl.querySelectorAll(zoneSelector).forEach((z) => z.classList.add('is-drop-ready'));
      }

      if (dragState.dragging && dragState.ghost) {
        dragState.ghost.style.left = `${e.clientX}px`;
        dragState.ghost.style.top = `${e.clientY}px`;
        const zone = findZoneAtPoint(e.clientX, e.clientY);
        if (activeHoverZone && activeHoverZone !== zone) {
          activeHoverZone.classList.remove('is-drop-hover');
        }
        activeHoverZone = zone && rootEl.contains(zone) ? zone : null;
        if (activeHoverZone) activeHoverZone.classList.add('is-drop-hover');
      }
    }

    function handlePointerUp(e) {
      if (!dragState) return;
      const st = dragState;
      dragState = null;

      if (st.dragging) {
        if (st.ghost && st.ghost.parentNode) st.ghost.parentNode.removeChild(st.ghost);
        st.itemEl.classList.remove('is-dragging-origin');
        const zone = findZoneAtPoint(e.clientX, e.clientY);
        clearSelected();
        if (zone && rootEl.contains(zone) && onDrop) {
          onDrop(st.itemId, zone.getAttribute('data-drop-zone'), st.itemEl, zone);
        }
      } else {
        // แตะเพื่อเลือก (Tap-to-Select)
        if (selectedEl === st.itemEl) {
          clearSelected();
        } else {
          setSelected(st.itemEl);
        }
      }
      activeHoverZone = null;
    }

    function handleClick(e) {
      if (!selectedEl) return;
      const zone = e.target.closest(zoneSelector);
      if (zone && rootEl.contains(zone)) {
        const itemEl = selectedEl;
        const itemId = itemEl.getAttribute('data-drag-item');
        clearSelected();
        if (onDrop) onDrop(itemId, zone.getAttribute('data-drop-zone'), itemEl, zone);
      }
    }

    rootEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    rootEl.addEventListener('click', handleClick);

    return {
      clearSelected,
      destroy() {
        clearSelected();
        if (dragState && dragState.ghost && dragState.ghost.parentNode) {
          dragState.ghost.parentNode.removeChild(dragState.ghost);
        }
        rootEl.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
        rootEl.removeEventListener('click', handleClick);
      }
    };
  }

  /* ======================== ตัวช่วยเดิม (คงไว้ครบสำหรับมินิเกม 4 เกมเดิม) ======================== */
  function renderTeamDuelBar(session, teamMode) {
    if (!teamMode) return '';
    const Art = window.ScienceArt;
    return `
      <div class="team-duel-row">
        <div class="team-pill-card ${session.turnTeam === 0 ? 'active' : ''}">
          <span style="display:flex; align-items:center; gap:8px;">
            ${Art.pic('saturn', 'svg-pic-sm')}
            <span>ทีมดาวเสาร์ ${session.turnTeam === 0 ? '(ตาเล่น)' : ''}</span>
          </span>
          <span>${session.teamScores[0]}</span>
        </div>
        <div class="team-pill-card ${session.turnTeam === 1 ? 'active' : ''}">
          <span style="display:flex; align-items:center; gap:8px;">
            ${Art.pic('dolphin', 'svg-pic-sm')}
            <span>ทีมโลมา ${session.turnTeam === 1 ? '(ตาเล่น)' : ''}</span>
          </span>
          <span>${session.teamScores[1]}</span>
        </div>
      </div>
    `;
  }

  function renderMeadowShell({ title, centerArtKey, speakPayload, bodyHtml, backAction = 'go-hub' }) {
    const Art = window.ScienceArt;
    return `
      <section class="meadow-game-shell">
        <div class="meadow-header-scene">
          <div class="meadow-topbar">
            <button type="button" id="back-to-hub-btn" class="gold-coin-btn" data-action="${backAction}" title="กลับสู่หน้าหลัก">
              ${Art.icon('back_arrow')}
            </button>
            <span class="gold-pill-badge">${title}</span>
            <button
              type="button"
              id="speak-stage-btn"
              class="gold-coin-btn"
              data-action="speak-text"
              data-say="${escapeAttr(speakPayload)}"
              title="อ่านออกเสียงภาษาไทย"
            >
              ${Art.icon('speaker_on')}
            </button>
          </div>

          <div class="meadow-center-toy">
            ${Art.pic(centerArtKey)}
          </div>
        </div>

        <div class="meadow-cream-body">
          ${bodyHtml}
        </div>
      </section>
    `;
  }

  function renderResultView({ game, session, teamMode, backAction = 'go-hub' }) {
    const Art = window.ScienceArt;
    const r = session.result;
    const starsSvg = renderStarRow(r.starsEarned, 3, 'svg-icon-lg');

    let teamBox = '';
    if (teamMode) {
      const [t0, t1] = session.teamScores;
      const win =
        t0 > t1
          ? 'ทีมดาวเสาร์ ชนะในรอบนี้!'
          : t1 > t0
          ? 'ทีมโลมา ชนะในรอบนี้!'
          : 'เสมอกัน เก่งทั้งสองทีม!';
      teamBox = `
        <div class="fact-toast ok" style="justify-content:center; text-align:center; margin:14px 0;">
          <div>
            <strong>${win}</strong>
            <p style="font-size:0.9rem;">ทีมดาวเสาร์ ${t0} คะแนน • ทีมโลมา ${t1} คะแนน</p>
          </div>
        </div>
      `;
    }

    return `
      <section class="meadow-game-shell">
        <div class="meadow-header-scene">
          <div class="meadow-topbar">
            <button type="button" class="gold-coin-btn" data-action="${backAction}" title="กลับหน้าเกาะ">
              ${Art.icon('back_arrow')}
            </button>
            <span class="gold-pill-badge">สรุปผลภารกิจ</span>
            <span style="width:46px;"></span>
          </div>
          <div class="meadow-center-toy">
            ${Art.icon('trophy')}
          </div>
        </div>

        <div class="meadow-cream-body" style="text-align:center;">
          <div style="display:flex; justify-content:center; gap:10px; margin-bottom:10px;">${starsSvg}</div>
          <h2 style="font-size:1.55rem;">ผ่านด่าน ${game.title}!</h2>
          <div style="font-size:2.2rem; font-weight:800; color:var(--terracotta); margin:6px 0;">
            ${session.score} คะแนน ${r.isNewBest ? '(สถิติใหม่!)' : ''}
          </div>
          <p style="color:var(--ink-body); font-weight:600;">${r.summaryText}</p>
          ${teamBox}
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-top:22px;">
            <button type="button" class="tactile-btn btn-green" data-action="replay">
              ${Art.icon('refresh')} <span>เล่นด่านนี้อีกครั้ง</span>
            </button>
            <button type="button" class="tactile-btn btn-gold" data-action="${backAction}">
              <span>กลับสู่เกาะผจญภัย</span>
            </button>
          </div>
        </div>
      </section>
    `;
  }

  return {
    assetUrl,
    escapeAttr,
    shuffle,
    renderStarRow,
    launchConfetti,
    renderInteractiveShell,
    renderUnitPreviewStage,
    createDragTapController,
    renderTeamDuelBar,
    renderMeadowShell,
    renderResultView
  };
})();
