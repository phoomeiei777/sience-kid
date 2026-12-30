/* คลังไอคอนเวกเตอร์สไตล์ Rounded Duotone/Stroke (24x24) และภาพประกอบวิทยาศาสตร์
 * - ScienceArt.icon(name, cls): ชุดไอคอน UI แบบเวกเตอร์คมชัด เป็นหนึ่งเดียวกัน (ไม่มีอิโมจิ)
 * - ScienceArt.pic(key, cls): ภาพการ์ตูนประกอบเนื้อหาวิทยาศาสตร์ในด่านเกมกว่า 80 แบบ
 */
window.ScienceArt = (function () {
  const UI_ICONS = {
    // ===== NAVIGATION & ACTIONS =====
    map: `
      <path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5z" fill="currentColor" fill-opacity="0.14"/>
      <path d="M9 4v13.5M15 6.5V20"/>
    `,
    gamepad: `
      <rect x="2.5" y="6.5" width="19" height="11" rx="5.5" fill="currentColor" fill-opacity="0.14"/>
      <path d="M7.5 10v4M5.5 12h4"/>
      <circle cx="15.5" cy="10.75" r="0.9" fill="currentColor" stroke="none"/>
      <circle cx="17.75" cy="13.25" r="0.9" fill="currentColor" stroke="none"/>
    `,
    chart: `
      <rect x="4" y="13" width="3.5" height="7" rx="1.5" fill="currentColor" fill-opacity="0.16"/>
      <rect x="10.25" y="8" width="3.5" height="12" rx="1.5" fill="currentColor" fill-opacity="0.22"/>
      <rect x="16.5" y="4" width="3.5" height="16" rx="1.5" fill="currentColor" fill-opacity="0.28"/>
    `,
    user_circle: `
      <circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.12"/>
      <circle cx="12" cy="9.25" r="3"/>
      <path d="M6.8 18.6a6.2 6.2 0 0 1 10.4 0"/>
    `,
    play_arrow: `
      <path d="M7 5.5v13l11-6.5-11-6.5z" fill="currentColor" fill-opacity="0.22"/>
    `,
    back_arrow: `
      <path d="M15 18l-6-6 6-6"/>
      <path d="M9 12h10"/>
    `,
    chevron_right: `
      <path d="M9 6l6 6-6 6"/>
    `,
    external_link: `
      <path d="M14 4h6v6"/>
      <path d="M10 14L20 4"/>
      <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>
    `,
    refresh: `
      <path d="M20 11a8 8 0 1 0 1.4 4.5"/>
      <path d="M20 5v6h-6"/>
    `,
    shuffle: `
      <path d="M16 4h4v4"/>
      <path d="M4 19 20 4"/>
      <path d="M20 16v4h-4"/>
      <path d="M15 15l5 5"/>
      <path d="M4 5l5 5"/>
    `,
    dice: `
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="currentColor" fill-opacity="0.18"/>
      <circle cx="8.5" cy="8.5" r="1.35" fill="currentColor" stroke="none"/>
      <circle cx="15.5" cy="8.5" r="1.35" fill="currentColor" stroke="none"/>
      <circle cx="12" cy="12" r="1.35" fill="currentColor" stroke="none"/>
      <circle cx="8.5" cy="15.5" r="1.35" fill="currentColor" stroke="none"/>
      <circle cx="15.5" cy="15.5" r="1.35" fill="currentColor" stroke="none"/>
    `,
    logo_flask: `
      <path d="M9 3h6M10 3v5.2l-5.3 9A2.6 2.6 0 0 0 6.9 21h10.2a2.6 2.6 0 0 0 2.2-3.8l-5.3-9V3" fill="currentColor" fill-opacity="0.14"/>
      <path d="M7.2 15h9.6"/>
      <circle cx="11" cy="18" r="0.8" fill="currentColor" stroke="none"/>
      <circle cx="14" cy="17.2" r="0.6" fill="currentColor" stroke="none"/>
    `,

    // ===== HUD & SETTINGS =====
    star_gold: `
      <path d="M12 2.8l2.75 5.57 6.15.9-4.45 4.34 1.05 6.12L12 16.84l-5.5 2.89 1.05-6.12L3.1 9.27l6.15-.9L12 2.8z" fill="#FFB703" stroke="#B45309" stroke-width="1.9"/>
    `,
    star_empty: `
      <path d="M12 2.8l2.75 5.57 6.15.9-4.45 4.34 1.05 6.12L12 16.84l-5.5 2.89 1.05-6.12L3.1 9.27l6.15-.9L12 2.8z" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.9"/>
    `,
    trophy: `
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M7 6H4.5a2 2 0 0 0 0 4H7M17 6h2.5a2 2 0 0 1 0 4H17"/>
      <path d="M12 14v5M8.5 19h7"/>
    `,
    speaker_on: `
      <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" fill-opacity="0.16"/>
      <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
      <path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/>
    `,
    speaker_off: `
      <path d="M11 5L6 9H3v6h3l5 4V5z" fill="currentColor" fill-opacity="0.12"/>
      <path d="M21 9l-6 6M15 9l6 6"/>
    `,
    board: `
      <rect x="3" y="4" width="18" height="12" rx="2.5" fill="currentColor" fill-opacity="0.14"/>
      <path d="M8 20l4-4 4 4M12 16v4"/>
      <path d="M7.5 9h5M7.5 12h8.5"/>
    `,
    team_battle: `
      <circle cx="9" cy="8.5" r="3" fill="currentColor" fill-opacity="0.16"/>
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0"/>
      <circle cx="16.5" cy="9.5" r="2.4"/>
      <path d="M16.5 14.5a4.5 4.5 0 0 1 4.2 4.5"/>
    `,
    solo_player: `
      <circle cx="12" cy="8.5" r="3.5" fill="currentColor" fill-opacity="0.16"/>
      <path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/>
    `,
    lock_badge: `
      <rect x="5" y="10.5" width="14" height="10" rx="2.8" fill="currentColor" fill-opacity="0.14"/>
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none"/>
    `,

    // ===== GRADE TIERS =====
    sprout_glass: `
      <path d="M12 20v-8"/>
      <path d="M12 12C7 12 4.5 9 4.5 5.5c3.5 0 7.5 2 7.5 6.5z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M12 10.5c0-4.5 4-6.5 7.5-6.5 0 3.5-2.5 6.5-7.5 6.5z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M7 20h10"/>
    `,
    telescope: `
      <circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.12"/>
      <polygon points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6" fill="currentColor" fill-opacity="0.24"/>
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>
    `,
    rocket: `
      <path d="M14.5 9.5l-5 5M12.5 3.5c4.5 0 8 3.5 8 8-2.5 3.5-6.5 6-10 6.5L6 13.5c.5-3.5 3-7.5 6.5-10z" fill="currentColor" fill-opacity="0.16"/>
      <path d="M7.5 16.5L4 20l1.5-4.5"/>
      <circle cx="14.5" cy="9.5" r="1.5" fill="currentColor" stroke="none"/>
    `,

    // ===== SCIENCE TOPICS =====
    sparkle_all: `
      <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M19 4v3M17.5 5.5h3"/>
    `,
    topic_animals: `
      <circle cx="7.5" cy="9" r="1.8" fill="currentColor" fill-opacity="0.2"/>
      <circle cx="12" cy="6.8" r="1.8" fill="currentColor" fill-opacity="0.2"/>
      <circle cx="16.5" cy="9" r="1.8" fill="currentColor" fill-opacity="0.2"/>
      <path d="M12 11.5c3.2 0 5.5 2.4 5.5 4.8a2.7 2.7 0 0 1-2.7 2.7c-1.1 0-1.9-.6-2.8-.6s-1.7.6-2.8.6a2.7 2.7 0 0 1-2.7-2.7c0-2.4 2.3-4.8 5.5-4.8z" fill="currentColor" fill-opacity="0.18"/>
    `,
    topic_plants: `
      <path d="M6 19C6 10.5 11.5 5 19.5 4.5 19 12.5 13.5 18.5 6 19z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M6 19l8-8"/>
      <path d="M10.5 14.5H14M13.5 11.5v-3"/>
    `,
    topic_space: `
      <circle cx="12" cy="12" r="4.8" fill="currentColor" fill-opacity="0.18"/>
      <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(-24 12 12)"/>
    `,
    topic_env: `
      <circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.12"/>
      <path d="M3.6 9.5h16.8M3.6 14.5h16.8"/>
      <path d="M12 3a13 13 0 0 1 3.5 9A13 13 0 0 1 12 21a13 13 0 0 1-3.5-9A13 13 0 0 1 12 3z"/>
    `,

    // ===== 4 LANDMARK / GAME ICONS =====
    game_quiz: `
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H12v15.5H6.5A2.5 2.5 0 0 0 4 21V6.5z" fill="currentColor" fill-opacity="0.16"/>
      <path d="M20 6.5A2.5 2.5 0 0 0 17.5 4H12v15.5h5.5A2.5 2.5 0 0 1 20 21V6.5z" fill="currentColor" fill-opacity="0.16"/>
      <path d="M15 9.5l1.5 1.5 2.5-3" stroke-width="2"/>
    `,
    game_sort: `
      <path d="M7.5 19H5a2 2 0 0 1-1.7-3l2.2-3.8"/>
      <path d="M16.5 19H19a2 2 0 0 0 1.7-3l-2.2-3.8"/>
      <path d="M9.5 7.5l1.8-3a1.5 1.5 0 0 1 2.6 0l1.8 3"/>
      <path d="M8.5 16.5L11 19l-2.5 2.5M14.5 5.5l1.5 2.5 2.5-1.2M6.2 14.5l-.5-2.8-2.7.8"/>
      <path d="M11 19h5.5M5.7 11.7l3.8-4.2M16 8l2.5 4.2"/>
    `,
    game_memory: `
      <rect x="4" y="5" width="11" height="14" rx="2.5" fill="currentColor" fill-opacity="0.16"/>
      <path d="M15 8h2.5A2.5 2.5 0 0 1 20 10.5v8A2.5 2.5 0 0 1 17.5 21h-7A2.5 2.5 0 0 1 8 18.5"/>
      <path d="M9.5 9.5l1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L6.5 11.8l2-.3 1-2z" fill="currentColor" stroke="none"/>
    `,
    game_blitz: `
      <path d="M13.5 2.5L5.5 13h6l-1 8.5L18.5 11h-6l1-8.5z" fill="currentColor" fill-opacity="0.22"/>
    `,

    // ===== IN-GAME HELPERS & FEEDBACK =====
    bulb_hint: `
      <path d="M9 18h6M10 21h4"/>
      <path d="M8.5 14.5C7 13.3 6 11.5 6 9.5a6 6 0 1 1 12 0c0 2-1 3.8-2.5 5-.6.5-1 1.2-1 2v.5h-5v-.5c0-.8-.4-1.5-1-2z" fill="currentColor" fill-opacity="0.18"/>
    `,
    scissors_5050: `
      <circle cx="6.5" cy="17.5" r="2.8" fill="currentColor" fill-opacity="0.16"/>
      <circle cx="17.5" cy="17.5" r="2.8" fill="currentColor" fill-opacity="0.16"/>
      <path d="M8.5 15.5L18 4.5M15.5 15.5L6 4.5"/>
    `,
    check_shield: `
      <path d="M12 3l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M8.5 12.2l2.3 2.3 4.8-5"/>
    `,
    cross_shield: `
      <path d="M12 3l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>
    `,
    stopwatch: `
      <path d="M10 2.5h4M12 5.5v-3"/>
      <circle cx="12" cy="13.5" r="7.5" fill="currentColor" fill-opacity="0.15"/>
      <path d="M12 9.5v4l2.8 1.8"/>
      <path d="M18 7.5l1.5-1.5"/>
    `,
    flame_streak: `
      <path d="M12.5 3c1.5 3.5-1.5 5.5-.5 8 1.4-1 2.5-2.6 2.5-4.2 3 2.6 4.2 7 1.6 10.6-1.6 2.3-6.4 2.5-8.2 0-2.6-3.4-1-8.2 2.4-11.2.6 1.8 1.7 2.2 2.2.8 0-1.6-.2-2.6 0-4z" fill="currentColor" fill-opacity="0.22"/>
    `,

    // ===== ACHIEVEMENT MEDALS =====
    medal_star: `
      <circle cx="12" cy="9.5" r="6" fill="#FDE68A" stroke="#D97706"/>
      <path d="M8.5 14.5L7 21l5-2.5L17 21l-1.5-6.5" stroke="#EA580C"/>
      <path d="M12 6.4l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3 1-2.1z" fill="#D97706" stroke="none"/>
    `,
    medal_target: `
      <circle cx="12" cy="12" r="8.5" fill="#FEE2E2" stroke="#E11D48"/>
      <circle cx="12" cy="12" r="4.8" fill="#FFFFFF" stroke="#E11D48"/>
      <circle cx="12" cy="12" r="1.8" fill="#E11D48" stroke="none"/>
    `,
    medal_boxes: `
      <rect x="4" y="4" width="7" height="7" rx="1.8" fill="#CCFBF1" stroke="#0D9488"/>
      <rect x="13" y="4" width="7" height="7" rx="1.8" fill="#FEF3C7" stroke="#D97706"/>
      <rect x="8.5" y="13" width="7" height="7" rx="1.8" fill="#DCFCE7" stroke="#16A34A"/>
    `,
    medal_brain: `
      <rect x="4.5" y="4.5" width="9.5" height="12.5" rx="2.2" fill="#E0F2FE" stroke="#0284C7"/>
      <rect x="10" y="7" width="9.5" height="12.5" rx="2.2" fill="#FEF3C7" stroke="#D97706"/>
    `,
    medal_bolt: `
      <circle cx="12" cy="12" r="9" fill="#FFEDD5" stroke="#EA580C"/>
      <path d="M13 6.5L8.2 12.5h3.5L11 17.5l4.8-6h-3.5l.7-5z" fill="#EA580C" stroke="none"/>
    `,
    medal_crown: `
      <path d="M3.5 17.5l1.8-9.5 4.2 4L12 6.5l2.5 5.5 4.2-4 1.8 9.5H3.5z" fill="#FDE68A" stroke="#D97706"/>
      <path d="M5 20h14" stroke="#B45309"/>
    `,

    // ===== P.6 WORLDS & BOSS ICONS =====
    book_t1: `
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16.5H6.5A2.5 2.5 0 0 0 4 22V5.5z" fill="currentColor" fill-opacity="0.16"/>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H19"/>
      <path d="M12 7.5v5.5M10.5 9l1.5-1.5"/>
    `,
    book_t2: `
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v16.5H6.5A2.5 2.5 0 0 0 4 22V5.5z" fill="currentColor" fill-opacity="0.16"/>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H19"/>
      <path d="M10 8.5c0-1 1-1.6 2-1.6s2 .6 2 1.6c0 1.4-2.5 2-4 4h4"/>
    `,
    boss_castle: `
      <path d="M4 20V9h3v2h2V7h6v4h2V9h3v11H4z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M9.5 20v-4.5a2.5 2.5 0 0 1 5 0V20"/>
      <path d="M12 7V3.5l3 1.2L12 6"/>
    `,
    crown_boss: `
      <path d="M3 17.5L5.2 7.5l4.3 4.3L12 5.5l2.5 6.3 4.3-4.3L21 17.5H3z" fill="currentColor" fill-opacity="0.24"/>
      <path d="M4.5 20.5h15"/>
    `,
    lock_open: `
      <rect x="5" y="10.5" width="14" height="10" rx="2.8" fill="currentColor" fill-opacity="0.16"/>
      <path d="M8 10.5V7.5a4 4 0 0 1 7.6-1.6"/>
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none"/>
    `,
    unlock_teacher: `
      <circle cx="8" cy="15" r="4" fill="currentColor" fill-opacity="0.18"/>
      <path d="M11 12l8.5-8.5"/>
      <path d="M16 7l2.5 2.5M18.5 4.5l2 2"/>
    `,
    check_circle: `
      <circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.16"/>
      <path d="M8.2 12.2l2.6 2.6 5.2-5.4"/>
    `,
    clock_timer: `
      <circle cx="12" cy="12.5" r="8.5" fill="currentColor" fill-opacity="0.14"/>
      <path d="M12 8v4.5l3 2"/>
      <path d="M9.5 2.5h5"/>
    `,
    drag_hand: `
      <path d="M9 11.5V6.5a1.5 1.5 0 0 1 3 0v4.5"/>
      <path d="M12 10.5V5.5a1.5 1.5 0 0 1 3 0v5.5"/>
      <path d="M15 11V7.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1.2a5.5 5.5 0 0 1-4.8-2.9l-2-3.6a1.5 1.5 0 0 1 2.6-1.5L9 14v-2.5z" fill="currentColor" fill-opacity="0.15"/>
    `,

    // ===== UNIT 1: NUTRI-CHEF & DIGESTION =====
    utensils: `
      <path d="M6 3v7a2.5 2.5 0 0 0 5 0V3M8.5 3v18"/>
      <path d="M17.5 3c-2 0-3 2-3 5v4h3v9" fill="currentColor" fill-opacity="0.18"/>
    `,
    apple_food: `
      <path d="M12 7c-3.5-1.5-7 1.5-6.5 6 .5 4.2 3.2 7.5 5.8 7 .5-.1 1-.1 1.4 0 2.6.5 5.3-2.8 5.8-7 .5-4.5-3-7.5-6.5-6z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M12 7c0-2 1-3.5 2.8-4"/>
      <path d="M12 5.2c-1.8-1.8-3.8-1.8-4.5-1.2"/>
    `,
    droplet_enzyme: `
      <path d="M12 3.2C8.8 7.5 6 11 6 14.5a6 6 0 0 0 12 0C18 11 15.2 7.5 12 3.2z" fill="currentColor" fill-opacity="0.2"/>
      <path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>
    `,
    heart_pulse: `
      <path d="M12 20.2S4 15.2 4 9.5A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8 2.7c0 5.7-8 10.7-8 10.7z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M7.5 12h2.2l1.3-2.5 2 5 1.3-2.5h2.2"/>
    `,
    stomach: `
      <path d="M10 4v3.5c0 1.8-4 2.5-4 6.5 0 3.5 2.8 6 6.5 6 4.2 0 7-3.2 7-7.2 0-3.5-2.2-5.8-4.5-5.8-1.2 0-2 .8-2 2" fill="currentColor" fill-opacity="0.16"/>
    `,

    // ===== UNIT 2: SEPARATION FACTORY =====
    magnet: `
      <path d="M5 4v8a7 7 0 0 0 14 0V4h-4v8a3 3 0 0 1-6 0V4H5z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M5 8h4M15 8h4"/>
    `,
    sieve: `
      <ellipse cx="12" cy="9" rx="8.5" ry="3.5" fill="currentColor" fill-opacity="0.16"/>
      <path d="M3.5 9v3c0 3.5 3.8 6.5 8.5 6.5s8.5-3 8.5-6.5V9"/>
      <path d="M8 12.5v4.5M12 13v5M16 12.5v4.5"/>
    `,
    filter_funnel: `
      <path d="M3.5 4.5h17l-6.5 7.8v6.2l-4 2v-8.2L3.5 4.5z" fill="currentColor" fill-opacity="0.18"/>
    `,
    beaker_alum: `
      <path d="M6 4h12M7.5 4v13a3 3 0 0 0 3 3h3a3 3 0 0 0 3-3V4" fill="currentColor" fill-opacity="0.14"/>
      <path d="M7.5 13h9"/>
      <circle cx="10.5" cy="16.5" r="1" fill="currentColor" stroke="none"/>
      <circle cx="13.5" cy="17.2" r="1" fill="currentColor" stroke="none"/>
    `,
    hand_pick: `
      <path d="M7 14l4-8 4 8"/>
      <path d="M9.5 12h5"/>
      <circle cx="12" cy="18" r="2.5" fill="currentColor" fill-opacity="0.22"/>
    `,
    conveyor: `
      <rect x="3" y="13" width="18" height="6" rx="3" fill="currentColor" fill-opacity="0.16"/>
      <circle cx="6.5" cy="16" r="1" fill="currentColor" stroke="none"/>
      <circle cx="12" cy="16" r="1" fill="currentColor" stroke="none"/>
      <circle cx="17.5" cy="16" r="1" fill="currentColor" stroke="none"/>
      <rect x="7.5" y="6" width="9" height="7" rx="1.8" fill="currentColor" fill-opacity="0.18"/>
    `,

    // ===== UNIT 3: ROCK & FOSSIL LAB =====
    hammer: `
      <path d="M14.5 5.5l4 4-2.5 2.5-4-4 2.5-2.5z" fill="currentColor" fill-opacity="0.22"/>
      <path d="M13 7l-1.5-1.5a2 2 0 0 0-2.8 0L7 7.2"/>
      <path d="M12.5 11.5L5 19"/>
    `,
    brush: `
      <path d="M19 5l-7.5 7.5"/>
      <path d="M11.5 12.5c-2.5-1-5.5.5-6 3.5-.3 1.5-1.2 2.5-2 3 2.5 1 6 .8 8-1.2 1.8-1.8 1.5-4 0-5.3z" fill="currentColor" fill-opacity="0.2"/>
    `,
    flame_magma: `
      <path d="M12.5 3c1.8 3.5-1.5 5.5-.5 8 1.5-1 2.5-2.5 2.5-4.2 3 2.8 4.2 7.2 1.6 10.6-1.6 2.2-6.5 2.4-8.2 0-2.5-3.4-1-8.2 2.4-11.2.6 1.8 1.7 2.2 2.2.8 0-1.6-.2-2.6 0-4z" fill="currentColor" fill-opacity="0.22"/>
    `,
    mountain_layers: `
      <path d="M3 19l6-11 4.5 6.5L16.5 10 21 19H3z" fill="currentColor" fill-opacity="0.16"/>
      <path d="M5.5 15h13"/>
    `,
    fossil_shell: `
      <path d="M12 12a1.8 1.8 0 1 0 1.8 1.8A3.6 3.6 0 1 0 8.4 12a5.5 5.5 0 1 0 10.2-2.2A7.8 7.8 0 1 0 4.8 15" fill="currentColor" fill-opacity="0.14"/>
    `,
    gem_rock: `
      <polygon points="6,4.5 18,4.5 21,10 12,20 3,10" fill="currentColor" fill-opacity="0.18"/>
      <path d="M3 10h18M9 4.5L7.5 10 12 20l4.5-10L15 4.5"/>
    `,

    // ===== UNIT 4: ECO-ALERT COASTAL =====
    wind: `
      <path d="M3 8.5h11.5a2.5 2.5 0 1 0-2.3-3.5"/>
      <path d="M3 12.5h15a2.5 2.5 0 1 1-2.3 3.5"/>
      <path d="M3 16.5h7.5a2 2 0 1 1-1.8 2.8"/>
    `,
    wave: `
      <path d="M3 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>
      <path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>
      <path d="M3 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>
    `,
    shield_alert: `
      <path d="M12 3l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M12 8.5v4.5"/>
      <circle cx="12" cy="16" r="1" fill="currentColor" stroke="none"/>
    `,
    sun_day: `
      <circle cx="12" cy="12" r="4.5" fill="currentColor" fill-opacity="0.22"/>
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>
    `,
    moon_night: `
      <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z" fill="currentColor" fill-opacity="0.2"/>
    `,
    boat: `
      <path d="M12 4v10l6.5-3.5L12 4z" fill="currentColor" fill-opacity="0.2"/>
      <path d="M4 15.5h16l-2 4H6l-2-4z" fill="currentColor" fill-opacity="0.16"/>
    `,
    turbine: `
      <path d="M12 12v9M9 21h6"/>
      <path d="M12 12L12 4M12 12l7 4M12 12l-7 4"/>
      <circle cx="12" cy="12" r="1.6" fill="currentColor"/>
    `,
    thermometer: `
      <path d="M14 14.2V5a2 2 0 0 0-4 0v9.2a3.8 3.8 0 1 0 4 0z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M12 10v6.5"/>
    `,

    // ===== UNIT 5: ECLIPSE DIRECTOR =====
    eclipse_sun: `
      <circle cx="12" cy="12" r="7.5" fill="currentColor" fill-opacity="0.22"/>
      <circle cx="13.8" cy="12" r="5.5" fill="#1E293B" stroke="currentColor"/>
      <path d="M12 2v1.5M12 20.5V22M2 12h1.5M20.5 12H22"/>
    `,
    moon_orbit: `
      <circle cx="12" cy="12" r="3.5" fill="currentColor" fill-opacity="0.2"/>
      <ellipse cx="12" cy="12" rx="9.5" ry="4.5" transform="rotate(-20 12 12)"/>
      <circle cx="18.8" cy="9.2" r="1.7" fill="currentColor"/>
    `,
    satellite: `
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" transform="rotate(-45 12 12)" fill="currentColor" fill-opacity="0.22"/>
      <path d="M4.5 9.5l3-3 2.5 2.5-3 3-2.5-2.5zM14 19l3-3-2.5-2.5-3 3L14 19z" fill="currentColor" fill-opacity="0.16"/>
      <path d="M15.5 6.5a4 4 0 0 1 2 2M17 4a7 7 0 0 1 3 3"/>
    `,
    radar_signal: `
      <circle cx="12" cy="12" r="2" fill="currentColor"/>
      <path d="M8.5 8.5a5 5 0 0 1 7 0M15.5 15.5a5 5 0 0 1-7 0"/>
      <path d="M5.5 5.5a9.2 9.2 0 0 1 13 0M18.5 18.5a9.2 9.2 0 0 1-13 0"/>
    `,
    globe_earth: `
      <circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.14"/>
      <path d="M3.5 9.5h17M3.5 14.5h17M12 3a13 13 0 0 1 3.5 9A13 13 0 0 1 12 21a13 13 0 0 1-3.5-9A13 13 0 0 1 12 3z"/>
    `,

    // ===== UNIT 6: CIRCUIT RESCUE =====
    battery_cell: `
      <rect x="3" y="7.5" width="16" height="9" rx="2" fill="currentColor" fill-opacity="0.16"/>
      <path d="M19 10.5h2v3h-2"/>
      <path d="M7.5 12h3M9 10.5v3M14 12h2.2"/>
    `,
    lightbulb: `
      <path d="M9 18h6M10 21h4"/>
      <path d="M8.5 14.5C7 13.3 6 11.5 6 9.5a6 6 0 1 1 12 0c0 2-1 3.8-2.5 5-.6.5-1 1.2-1 2v.5h-5v-.5c0-.8-.4-1.5-1-2z" fill="currentColor" fill-opacity="0.22"/>
    `,
    toggle_switch: `
      <rect x="3" y="7.5" width="18" height="9" rx="4.5" fill="currentColor" fill-opacity="0.16"/>
      <circle cx="16" cy="12" r="2.8" fill="currentColor"/>
    `,
    bolt_circuit: `
      <path d="M13 2.5L5.5 13h5.5l-1 8.5L18.5 11H13l0-8.5z" fill="currentColor" fill-opacity="0.24"/>
    `,
    plug_hazard: `
      <path d="M9 3v5M15 3v5"/>
      <path d="M7 8h10v3.5a5 5 0 0 1-10 0V8z" fill="currentColor" fill-opacity="0.18"/>
      <path d="M12 16.5V21"/>
    `,
    house_energy: `
      <path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9z" fill="currentColor" fill-opacity="0.15"/>
      <path d="M12.5 9.5L9.8 14h2.4l-.6 3.5 3-4.5h-2.4l.3-3.5z" fill="currentColor" stroke="none"/>
    `
  };

  // ภาพการ์ตูนวิทยาศาสตร์ 80x80 สำหรับคำถาม ตัวเลือก การ์ดจับคู่ และการคัดแยก
  const PICS = {
    // ===== ANIMALS =====
    fish: `
      <rect width="80" height="80" rx="22" fill="#D8F3FF"/>
      <path d="M56 40l14-11v22L56 40z" fill="#FF7B00"/>
      <ellipse cx="38" cy="40" rx="21" ry="15" fill="#FF7B00"/>
      <path d="M31 26c3 9 3 19 0 28M44 27c2 8 2 18 0 26" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
      <circle cx="26" cy="37" r="3" fill="#1E293B"/>
      <circle cx="25" cy="36" r="1" fill="#FFFFFF"/>
      <circle cx="15" cy="23" r="3" fill="#48CAE4"/>
      <circle cx="20" cy="16" r="2" fill="#90E0EF"/>
    `,
    tadpole: `
      <rect width="80" height="80" rx="22" fill="#D8F8E8"/>
      <path d="M44 41c10-7 20-4 25 0-5 4-15 7-25 0z" fill="#4D7C0F"/>
      <ellipse cx="32" cy="41" rx="16" ry="12" fill="#65A30D"/>
      <circle cx="24" cy="38" r="3" fill="#1E293B"/>
      <circle cx="23" cy="37" r="1" fill="#FFFFFF"/>
      <path d="M22 45q4 3 8 0" fill="none" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
      <path d="M14 60q18-5 36 0" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
    `,
    frog: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <ellipse cx="40" cy="60" rx="26" ry="7" fill="#22C55E"/>
      <ellipse cx="40" cy="45" rx="20" ry="15" fill="#4ADE80"/>
      <circle cx="28" cy="29" r="7" fill="#4ADE80"/>
      <circle cx="52" cy="29" r="7" fill="#4ADE80"/>
      <circle cx="28" cy="29" r="4" fill="#1E293B"/>
      <circle cx="52" cy="29" r="4" fill="#1E293B"/>
      <circle cx="27" cy="28" r="1.3" fill="#FFFFFF"/>
      <circle cx="51" cy="28" r="1.3" fill="#FFFFFF"/>
      <path d="M31 45q9 8 18 0" fill="none" stroke="#166534" stroke-width="3" stroke-linecap="round"/>
      <circle cx="25" cy="43" r="3" fill="#FDA4AF"/>
      <circle cx="55" cy="43" r="3" fill="#FDA4AF"/>
    `,
    hen: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <path d="M27 20c2-6 8-6 9-1 3-4 8-1 6 5H27z" fill="#EF4444"/>
      <ellipse cx="38" cy="45" rx="19" ry="16" fill="#F59E0B"/>
      <circle cx="30" cy="34" r="11" fill="#FBBF24"/>
      <path d="M19 34l-7 3 7 3v-6z" fill="#EA580C"/>
      <circle cx="27" cy="32" r="2.5" fill="#1E293B"/>
      <ellipse cx="59" cy="53" rx="8" ry="10" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
    `,
    cat: `
      <rect width="80" height="80" rx="22" fill="#FFEDD5"/>
      <path d="M20 34l3-17 13 10M60 34l-3-17-13 10" fill="#FB923C"/>
      <circle cx="40" cy="44" r="20" fill="#FDBA74"/>
      <circle cx="32" cy="41" r="3" fill="#1E293B"/>
      <circle cx="48" cy="41" r="3" fill="#1E293B"/>
      <polygon points="37,47 43,47 40,51" fill="#F43F5E"/>
      <path d="M16 45h10M16 50h10M54 45h10M54 50h10" stroke="#9A3412" stroke-width="2" stroke-linecap="round"/>
    `,
    rabbit: `
      <rect width="80" height="80" rx="22" fill="#FCE7F3"/>
      <ellipse cx="31" cy="22" rx="6" ry="15" fill="#FFFFFF" stroke="#F9A8D4" stroke-width="2"/>
      <ellipse cx="49" cy="22" rx="6" ry="15" fill="#FFFFFF" stroke="#F9A8D4" stroke-width="2"/>
      <ellipse cx="31" cy="23" rx="3" ry="10" fill="#F9A8D4"/>
      <ellipse cx="49" cy="23" rx="3" ry="10" fill="#F9A8D4"/>
      <circle cx="40" cy="48" r="18" fill="#FFFFFF"/>
      <circle cx="33" cy="45" r="2.8" fill="#1E293B"/>
      <circle cx="47" cy="45" r="2.8" fill="#1E293B"/>
      <circle cx="40" cy="50" r="3" fill="#F472B6"/>
    `,
    eagle: `
      <rect width="80" height="80" rx="22" fill="#E0F2FE"/>
      <path d="M10 42c12-14 22-12 30-4 8-8 18-10 30 4-10 4-20 7-30 12-10-5-20-8-30-12z" fill="#92400E"/>
      <circle cx="40" cy="34" r="11" fill="#FEF3C7"/>
      <path d="M36 36l4 8 4-8h-8z" fill="#F59E0B"/>
      <circle cx="36" cy="32" r="2.2" fill="#1E293B"/>
      <circle cx="44" cy="32" r="2.2" fill="#1E293B"/>
    `,
    elephant: `
      <rect width="80" height="80" rx="22" fill="#E0F2FE"/>
      <ellipse cx="20" cy="40" rx="11" ry="16" fill="#60A5FA"/>
      <ellipse cx="60" cy="40" rx="11" ry="16" fill="#60A5FA"/>
      <circle cx="40" cy="40" r="18" fill="#93C5FD"/>
      <path d="M36 43v15c0 5 8 5 8 0v-3" fill="none" stroke="#60A5FA" stroke-width="7" stroke-linecap="round"/>
      <circle cx="32" cy="36" r="2.8" fill="#1E293B"/>
      <circle cx="48" cy="36" r="2.8" fill="#1E293B"/>
      <circle cx="28" cy="43" r="3" fill="#FDA4AF"/>
      <circle cx="52" cy="43" r="3" fill="#FDA4AF"/>
    `,
    dog: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <ellipse cx="21" cy="42" rx="7" ry="14" fill="#B45309"/>
      <ellipse cx="59" cy="42" rx="7" ry="14" fill="#B45309"/>
      <circle cx="40" cy="42" r="18" fill="#FBBF24"/>
      <circle cx="33" cy="38" r="2.8" fill="#1E293B"/>
      <circle cx="47" cy="38" r="2.8" fill="#1E293B"/>
      <ellipse cx="40" cy="45" rx="5" ry="3.5" fill="#78350F"/>
      <path d="M37 52q3 5 6 0" fill="#FB7185"/>
    `,
    cow: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <path d="M22 24l-5-8 10 3M58 24l5-8-10 3" fill="#FDE68A"/>
      <circle cx="40" cy="41" r="19" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
      <path d="M25 30c6 2 8 8 3 12-4-2-6-7-3-12zM52 27c5 4 4 11-2 12-4-3-3-9 2-12z" fill="#334155"/>
      <ellipse cx="40" cy="51" rx="14" ry="9" fill="#FBCFE8"/>
      <circle cx="33" cy="38" r="2.5" fill="#1E293B"/>
      <circle cx="47" cy="38" r="2.5" fill="#1E293B"/>
      <circle cx="35" cy="51" r="2" fill="#9D174D"/>
      <circle cx="45" cy="51" r="2" fill="#9D174D"/>
    `,
    whale: `
      <rect width="80" height="80" rx="22" fill="#CFFAFE"/>
      <path d="M35 22c0-7-6-10-9-9M37 22c0-7 6-10 9-9" fill="none" stroke="#00B4D8" stroke-width="3" stroke-linecap="round"/>
      <path d="M15 47c0-14 14-21 29-19 10 1 16 10 22 8-2 8-8 15-17 16H19c-3 0-4-2-4-5z" fill="#0284C7"/>
      <path d="M18 49h27c-4 5-19 5-27 0z" fill="#E0F2FE"/>
      <circle cx="26" cy="41" r="2.6" fill="#FFFFFF"/>
      <circle cx="26" cy="41" r="1.3" fill="#0F172A"/>
    `,
    dolphin: `
      <rect width="80" height="80" rx="22" fill="#E0F7FF"/>
      <path d="M16 52c6-20 26-30 44-18-5 3-9 3-13 2-8 3-15 10-19 20l-8 4-4-8z" fill="#00B4D8"/>
      <path d="M36 25l5-8 4 9" fill="#0096C7"/>
      <circle cx="48" cy="32" r="2.3" fill="#0F172A"/>
      <path d="M12 62q14-5 28 0t28 0" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
    `,
    bat: `
      <rect width="80" height="80" rx="22" fill="#EDE9FE"/>
      <path d="M8 38c10-10 18-8 24-2l8-8 8 8c6-6 14-8 24 2-8 3-13 8-16 13-6-4-11-4-16 0-5-4-10-4-16 0-3-5-8-10-16-13z" fill="#6D4C41"/>
      <circle cx="40" cy="39" r="9" fill="#8D6E63"/>
      <circle cx="37" cy="38" r="2" fill="#FFFBEB"/>
      <circle cx="43" cy="38" r="2" fill="#FFFBEB"/>
    `,
    shark: `
      <rect width="80" height="80" rx="22" fill="#DBEAFE"/>
      <path d="M14 45c12-13 34-13 52-2-10 9-32 13-52 2z" fill="#3B82F6"/>
      <path d="M36 35l6-13 7 13" fill="#2563EB"/>
      <path d="M62 43l9-8v16l-9-8z" fill="#2563EB"/>
      <path d="M20 47c11 4 25 3 36-2" fill="#EFF6FF"/>
      <circle cx="25" cy="41" r="2.3" fill="#0F172A"/>
    `,
    octopus: `
      <rect width="80" height="80" rx="22" fill="#FFE4E6"/>
      <circle cx="40" cy="33" r="16" fill="#FB7185"/>
      <path d="M24 44c-6 8-4 15 2 14M32 46c-3 9-1 16 4 15M44 46c2 9 4 16 8 14M53 44c7 7 6 15 0 14" fill="none" stroke="#FB7185" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="34" cy="32" r="2.8" fill="#1E293B"/>
      <circle cx="46" cy="32" r="2.8" fill="#1E293B"/>
      <path d="M36 39q4 3 8 0" fill="none" stroke="#881337" stroke-width="2.2" stroke-linecap="round"/>
    `,
    snake: `
      <rect width="80" height="80" rx="22" fill="#ECFCCB"/>
      <path d="M22 56c0-10 36-8 36-18s-28-8-28-17c0-6 10-8 16-5" fill="none" stroke="#65A30D" stroke-width="10" stroke-linecap="round"/>
      <circle cx="46" cy="17" r="7" fill="#84CC16"/>
      <circle cx="48" cy="15" r="2" fill="#1E293B"/>
      <path d="M53 18l6-1M53 18l5 3" stroke="#EF4444" stroke-width="2" stroke-linecap="round"/>
    `,
    butterfly: `
      <rect width="80" height="80" rx="22" fill="#FEF9C3"/>
      <ellipse cx="26" cy="32" rx="14" ry="12" fill="#FF6B6B"/>
      <ellipse cx="54" cy="32" rx="14" ry="12" fill="#FF6B6B"/>
      <ellipse cx="28" cy="49" rx="11" ry="10" fill="#FFB703"/>
      <ellipse cx="52" cy="49" rx="11" ry="10" fill="#FFB703"/>
      <circle cx="25" cy="31" r="4" fill="#FFF3B0"/>
      <circle cx="55" cy="31" r="4" fill="#FFF3B0"/>
      <rect x="37" y="24" width="6" height="32" rx="3" fill="#334155"/>
      <path d="M38 24l-5-8M42 24l5-8" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>
    `,
    caterpillar: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <circle cx="58" cy="48" r="8" fill="#4ADE80"/>
      <circle cx="47" cy="45" r="9" fill="#22C55E"/>
      <circle cx="35" cy="47" r="9" fill="#4ADE80"/>
      <circle cx="23" cy="41" r="11" fill="#84CC16"/>
      <circle cx="20" cy="39" r="2.3" fill="#1E293B"/>
      <path d="M19 30l-3-6M25 30l3-6" stroke="#166534" stroke-width="2.2" stroke-linecap="round"/>
    `,
    chrysalis: `
      <rect width="80" height="80" rx="22" fill="#ECFDF5"/>
      <path d="M14 20h52" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
      <line x1="40" y1="20" x2="40" y2="28" stroke="#65A30D" stroke-width="3"/>
      <path d="M40 27c10 5 11 22 0 35-11-13-10-30 0-35z" fill="#10B981" stroke="#047857" stroke-width="2.5"/>
      <path d="M33 39h14M32 47h16" stroke="#A7F3D0" stroke-width="2" stroke-linecap="round"/>
    `,
    giraffe: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <rect x="33" y="34" width="14" height="32" rx="6" fill="#FBBF24"/>
      <circle cx="40" cy="29" r="13" fill="#FCD34D"/>
      <line x1="35" y1="17" x2="33" y2="10" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
      <line x1="45" y1="17" x2="47" y2="10" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
      <circle cx="33" cy="10" r="2.5" fill="#92400E"/>
      <circle cx="47" cy="10" r="2.5" fill="#92400E"/>
      <circle cx="36" cy="27" r="2.3" fill="#1E293B"/>
      <circle cx="44" cy="27" r="2.3" fill="#1E293B"/>
      <circle cx="38" cy="46" r="3.5" fill="#B45309"/>
      <circle cx="43" cy="56" r="3" fill="#B45309"/>
    `,
    squirrel: `
      <rect width="80" height="80" rx="22" fill="#FFEDD5"/>
      <path d="M50 55c14-2 17-22 5-28-8-4-11 6-7 13" fill="#EA580C"/>
      <circle cx="35" cy="45" r="14" fill="#F97316"/>
      <circle cx="31" cy="30" r="10" fill="#FB923C"/>
      <path d="M25 22l2-7 5 5M37 22l2-7-5 5" fill="#EA580C"/>
      <circle cx="28" cy="29" r="2.2" fill="#1E293B"/>
      <circle cx="21" cy="46" r="5" fill="#92400E"/>
    `,
    zebra: `
      <rect width="80" height="80" rx="22" fill="#F1F5F9"/>
      <circle cx="40" cy="40" r="19" fill="#FFFFFF" stroke="#334155" stroke-width="2.5"/>
      <path d="M25 30l10 4M23 40l11 2M55 30l-10 4M57 40l-11 2" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="40" cy="51" rx="10" ry="7" fill="#334155"/>
      <circle cx="34" cy="36" r="2.3" fill="#0F172A"/>
      <circle cx="46" cy="36" r="2.3" fill="#0F172A"/>
    `,
    shrimp: `
      <rect width="80" height="80" rx="22" fill="#FFE4E6"/>
      <path d="M52 28c-16-6-29 5-25 19 3 9 14 11 21 7" fill="none" stroke="#FB7185" stroke-width="11" stroke-linecap="round"/>
      <circle cx="54" cy="27" r="2.2" fill="#1E293B"/>
      <path d="M57 24l12-7M58 28l12-1" stroke="#F43F5E" stroke-width="2" stroke-linecap="round"/>
    `,
    owl: `
      <rect width="80" height="80" rx="22" fill="#E0E7FF"/>
      <ellipse cx="40" cy="44" rx="19" ry="21" fill="#8D6E63"/>
      <circle cx="32" cy="37" r="8" fill="#FEF08A"/>
      <circle cx="48" cy="37" r="8" fill="#FEF08A"/>
      <circle cx="32" cy="37" r="3.8" fill="#1E293B"/>
      <circle cx="48" cy="37" r="3.8" fill="#1E293B"/>
      <polygon points="37,44 43,44 40,50" fill="#F59E0B"/>
    `,
    lion: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <circle cx="40" cy="41" r="24" fill="#EA580C"/>
      <circle cx="40" cy="41" r="16" fill="#FBBF24"/>
      <circle cx="34" cy="38" r="2.5" fill="#1E293B"/>
      <circle cx="46" cy="38" r="2.5" fill="#1E293B"/>
      <polygon points="37,44 43,44 40,48" fill="#78350F"/>
      <path d="M35 50q5 4 10 0" fill="none" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/>
    `,
    bear: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <circle cx="24" cy="25" r="8" fill="#92400E"/>
      <circle cx="56" cy="25" r="8" fill="#92400E"/>
      <circle cx="40" cy="42" r="20" fill="#B45309"/>
      <ellipse cx="40" cy="47" rx="9" ry="7" fill="#FDE68A"/>
      <circle cx="33" cy="38" r="2.5" fill="#1E293B"/>
      <circle cx="47" cy="38" r="2.5" fill="#1E293B"/>
      <circle cx="40" cy="45" r="3" fill="#451A03"/>
    `,
    deer: `
      <rect width="80" height="80" rx="22" fill="#ECFCCB"/>
      <path d="M28 24l-6-12M25 17l-6 1M52 24l6-12M55 17l6 1" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
      <circle cx="40" cy="44" r="17" fill="#D97706"/>
      <circle cx="34" cy="41" r="2.5" fill="#1E293B"/>
      <circle cx="46" cy="41" r="2.5" fill="#1E293B"/>
      <circle cx="40" cy="49" r="3.2" fill="#451A03"/>
    `,
    grasshopper: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <ellipse cx="38" cy="46" rx="19" ry="8" fill="#65A30D"/>
      <circle cx="21" cy="43" r="7" fill="#84CC16"/>
      <path d="M38 45l12-16 9 23" fill="none" stroke="#4D7C0F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="19" cy="41" r="2" fill="#1E293B"/>
    `,
    buffalo_bird: `
      <rect width="80" height="80" rx="22" fill="#E0F2FE"/>
      <ellipse cx="40" cy="52" rx="22" ry="14" fill="#475569"/>
      <path d="M16 40c-5-8 2-15 9-10M64 40c5-8-2-15-9-10" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <circle cx="44" cy="29" r="7" fill="#F59E0B"/>
      <polygon points="51,29 56,31 51,33" fill="#EA580C"/>
      <circle cx="46" cy="28" r="1.6" fill="#1E293B"/>
    `,
    polar_bear: `
      <rect width="80" height="80" rx="22" fill="#BAE6FD"/>
      <circle cx="24" cy="26" r="7" fill="#FFFFFF"/>
      <circle cx="56" cy="26" r="7" fill="#FFFFFF"/>
      <circle cx="40" cy="43" r="19" fill="#FFFFFF"/>
      <ellipse cx="40" cy="48" rx="8" ry="6" fill="#E2E8F0"/>
      <circle cx="33" cy="39" r="2.5" fill="#0F172A"/>
      <circle cx="47" cy="39" r="2.5" fill="#0F172A"/>
      <circle cx="40" cy="46" r="3" fill="#0F172A"/>
    `,
    bee: `
      <rect width="80" height="80" rx="22" fill="#FEF9C3"/>
      <ellipse cx="34" cy="27" rx="8" ry="11" fill="#BAE6FD" opacity="0.85"/>
      <ellipse cx="46" cy="27" rx="8" ry="11" fill="#BAE6FD" opacity="0.85"/>
      <ellipse cx="40" cy="44" rx="18" ry="13" fill="#FFB703"/>
      <path d="M35 32v24M45 32v24" stroke="#1E293B" stroke-width="4.5"/>
      <circle cx="28" cy="42" r="2.3" fill="#1E293B"/>
    `,

    // ===== PLANTS =====
    roots: `
      <rect width="80" height="80" rx="22" fill="#E0F7FF"/>
      <rect x="4" y="42" width="72" height="34" rx="14" fill="#92400E"/>
      <line x1="40" y1="18" x2="40" y2="45" stroke="#22C55E" stroke-width="5" stroke-linecap="round"/>
      <path d="M40 32c-12-2-14-12-4-14 6 0 8 7 4 14zM40 29c12-2 14-12 4-14-6 0-8 7-4 14z" fill="#16A34A"/>
      <path d="M40 44v22M40 50l-13 12M40 53l14 11M33 57l-8 9M47 58l8 8" stroke="#FDE68A" stroke-width="3" stroke-linecap="round"/>
    `,
    flower: `
      <rect width="80" height="80" rx="22" fill="#FCE7F3"/>
      <line x1="40" y1="44" x2="40" y2="68" stroke="#22C55E" stroke-width="5" stroke-linecap="round"/>
      <circle cx="40" cy="20" r="9" fill="#FF4D8D"/>
      <circle cx="54" cy="30" r="9" fill="#FF4D8D"/>
      <circle cx="49" cy="46" r="9" fill="#FF4D8D"/>
      <circle cx="31" cy="46" r="9" fill="#FF4D8D"/>
      <circle cx="26" cy="30" r="9" fill="#FF4D8D"/>
      <circle cx="40" cy="34" r="9" fill="#FFB703"/>
    `,
    apple: `
      <rect width="80" height="80" rx="22" fill="#FFE4E6"/>
      <path d="M40 26c-12-5-22 6-20 20 2 13 12 20 20 17 8 3 18-4 20-17 2-14-8-25-20-20z" fill="#EF4444"/>
      <path d="M40 26v-9" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M41 19c8-5 14-1 11 5-4 3-9 1-11-5z" fill="#22C55E"/>
      <circle cx="30" cy="35" r="3.5" fill="#FCA5A5"/>
    `,
    leaf: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <path d="M18 60C18 30 38 16 62 18c2 24-12 44-44 42z" fill="#22C55E"/>
      <path d="M18 60L54 24M32 46l10-2M40 38l9-2" stroke="#BBF7D0" stroke-width="3" stroke-linecap="round"/>
    `,
    sun_plant: `
      <rect width="80" height="80" rx="22" fill="#E0F7FF"/>
      <circle cx="58" cy="22" r="11" fill="#FFB703"/>
      <line x1="34" y1="64" x2="34" y2="36" stroke="#22C55E" stroke-width="5" stroke-linecap="round"/>
      <path d="M34 48c-12-2-14-12-4-14 6 0 8 7 4 14zM34 44c12-2 14-12 4-14-6 0-8 7-4 14z" fill="#16A34A"/>
      <circle cx="18" cy="30" r="4" fill="#38BDF8"/>
    `,
    mango_tree: `
      <rect width="80" height="80" rx="22" fill="#ECFCCB"/>
      <rect x="35" y="44" width="10" height="24" rx="3" fill="#92400E"/>
      <circle cx="40" cy="31" r="19" fill="#22C55E"/>
      <circle cx="27" cy="36" r="13" fill="#16A34A"/>
      <circle cx="53" cy="36" r="13" fill="#16A34A"/>
      <ellipse cx="33" cy="33" rx="3.5" ry="5" fill="#FFB703"/>
      <ellipse cx="48" cy="35" rx="3.5" ry="5" fill="#FFB703"/>
    `,
    rice: `
      <rect width="80" height="80" rx="22" fill="#FEF9C3"/>
      <path d="M40 66V26M40 48c-8-12-16-18-22-18M40 44c8-12 16-18 22-18" fill="none" stroke="#65A30D" stroke-width="4" stroke-linecap="round"/>
      <circle cx="36" cy="24" r="3.5" fill="#EAB308"/>
      <circle cx="44" cy="22" r="3.5" fill="#EAB308"/>
      <circle cx="40" cy="17" r="3.5" fill="#EAB308"/>
    `,
    corn: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <ellipse cx="40" cy="38" rx="11" ry="20" fill="#FACC15"/>
      <path d="M40 62c-14-4-18-18-14-28 5 10 9 18 14 28zM40 62c14-4 18-18 14-28-5 10-9 18-14 28z" fill="#22C55E"/>
    `,
    bamboo: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <rect x="28" y="14" width="8" height="52" rx="3" fill="#16A34A"/>
      <rect x="44" y="18" width="8" height="48" rx="3" fill="#22C55E"/>
      <path d="M27 30h10M27 46h10M43 34h10M43 50h10" stroke="#DCFCE7" stroke-width="2.5"/>
    `,
    xylem: `
      <rect width="80" height="80" rx="22" fill="#E0F2FE"/>
      <rect x="33" y="16" width="14" height="48" rx="5" fill="#4ADE80"/>
      <path d="M40 58V24M35 30l5-7 5 7" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    `,
    stamen: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <path d="M24 58c8-16 24-16 32 0" fill="#FB7185"/>
      <path d="M40 54V26M30 54l-4-22M50 54l4-22" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="40" cy="23" rx="5" ry="3.5" fill="#F59E0B"/>
      <ellipse cx="25" cy="29" rx="5" ry="3.5" fill="#F59E0B"/>
      <ellipse cx="55" cy="29" rx="5" ry="3.5" fill="#F59E0B"/>
    `,
    sunflower: `
      <rect width="80" height="80" rx="22" fill="#FEF9C3"/>
      <line x1="40" y1="46" x2="40" y2="68" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
      <circle cx="40" cy="34" r="20" fill="#FFB703"/>
      <circle cx="40" cy="34" r="11" fill="#78350F"/>
    `,
    carrot: `
      <rect width="80" height="80" rx="22" fill="#FFEDD5"/>
      <path d="M35 24l-5-10M40 24V12M45 24l5-10" stroke="#22C55E" stroke-width="4" stroke-linecap="round"/>
      <path d="M28 26h24L40 66 28 26z" fill="#F97316"/>
      <path d="M34 36h8M36 46h7" stroke="#FDBA74" stroke-width="2.5" stroke-linecap="round"/>
    `,
    broccoli: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <rect x="35" y="42" width="10" height="22" rx="4" fill="#84CC16"/>
      <circle cx="30" cy="34" r="11" fill="#16A34A"/>
      <circle cx="50" cy="34" r="11" fill="#16A34A"/>
      <circle cx="40" cy="26" r="13" fill="#22C55E"/>
    `,
    tomato: `
      <rect width="80" height="80" rx="22" fill="#FFE4E6"/>
      <circle cx="40" cy="44" r="19" fill="#EF4444"/>
      <path d="M32 25l8 4 8-4-4 7 6 3-10-2-10 2 6-3-4-7z" fill="#16A34A"/>
      <circle cx="31" cy="38" r="3" fill="#FCA5A5"/>
    `,
    cabbage: `
      <rect width="80" height="80" rx="22" fill="#ECFCCB"/>
      <ellipse cx="40" cy="42" rx="17" ry="22" fill="#84CC16"/>
      <ellipse cx="40" cy="45" rx="11" ry="18" fill="#BEF264"/>
      <path d="M40 28v30" stroke="#ECFCCB" stroke-width="3" stroke-linecap="round"/>
    `,
    potato: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <ellipse cx="40" cy="43" rx="21" ry="15" fill="#D97706"/>
      <circle cx="31" cy="39" r="2" fill="#78350F"/>
      <circle cx="47" cy="46" r="2" fill="#78350F"/>
      <circle cx="43" cy="36" r="1.8" fill="#78350F"/>
    `,
    radish: `
      <rect width="80" height="80" rx="22" fill="#ECFCCB"/>
      <path d="M35 24l-5-10M40 24V12M45 24l5-10" stroke="#16A34A" stroke-width="4" stroke-linecap="round"/>
      <path d="M29 26h22L40 66 29 26z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
    `,
    pumpkin: `
      <rect width="80" height="80" rx="22" fill="#FFEDD5"/>
      <path d="M38 24c0-5 4-8 7-7" fill="none" stroke="#16A34A" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="29" cy="44" rx="11" ry="16" fill="#EA580C"/>
      <ellipse cx="51" cy="44" rx="11" ry="16" fill="#EA580C"/>
      <ellipse cx="40" cy="44" rx="13" ry="17" fill="#F97316"/>
    `,
    cactus: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <rect x="33" y="20" width="14" height="46" rx="7" fill="#22C55E"/>
      <path d="M33 42H23a5 5 0 0 1-5-5v-8M47 38h10a5 5 0 0 0 5-5v-7" fill="none" stroke="#16A34A" stroke-width="8" stroke-linecap="round"/>
      <circle cx="40" cy="18" r="5" fill="#FF4D8D"/>
    `,
    mushroom: `
      <rect width="80" height="80" rx="22" fill="#FFEDD5"/>
      <rect x="33" y="42" width="14" height="22" rx="5" fill="#FEF3C7"/>
      <path d="M16 44c2-18 46-18 48 0H16z" fill="#EF4444"/>
      <circle cx="30" cy="35" r="3.5" fill="#FFFFFF"/>
      <circle cx="43" cy="32" r="4" fill="#FFFFFF"/>
      <circle cx="52" cy="38" r="2.8" fill="#FFFFFF"/>
    `,
    seaweed: `
      <rect width="80" height="80" rx="22" fill="#CFFAFE"/>
      <path d="M28 64c-4-12 6-20 0-34M40 64c4-14-6-22 2-38M52 64c-4-10 6-18 0-30" fill="none" stroke="#10B981" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="46" cy="20" r="3" fill="#FFFFFF"/>
    `,
    photosynthesis: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <circle cx="20" cy="20" r="9" fill="#FFB703"/>
      <path d="M24 58C24 36 40 24 58 26c2 18-10 34-34 32z" fill="#22C55E"/>
      <circle cx="58" cy="48" r="4.5" fill="#38BDF8"/>
      <circle cx="64" cy="38" r="3" fill="#38BDF8"/>
    `,

    // ===== SPACE =====
    sun: `
      <rect width="80" height="80" rx="22" fill="#E0F7FF"/>
      <circle cx="40" cy="40" r="17" fill="#FFB703"/>
      <path d="M40 12v6M40 62v6M12 40h6M62 40h6M20 20l4 4M56 56l4 4M60 20l-4 4M24 56l-4 4" stroke="#FB8500" stroke-width="4" stroke-linecap="round"/>
      <circle cx="35" cy="38" r="2" fill="#78350F"/>
      <circle cx="45" cy="38" r="2" fill="#78350F"/>
      <path d="M36 44q4 4 8 0" fill="none" stroke="#78350F" stroke-width="2.2" stroke-linecap="round"/>
    `,
    full_moon: `
      <rect width="80" height="80" rx="22" fill="#1E3A8A"/>
      <circle cx="40" cy="40" r="20" fill="#FEF08A"/>
      <circle cx="33" cy="33" r="4" fill="#FDE047"/>
      <circle cx="47" cy="44" r="5" fill="#FDE047"/>
      <circle cx="18" cy="20" r="2" fill="#FFFFFF"/>
      <circle cx="63" cy="26" r="2.2" fill="#FFFFFF"/>
    `,
    earth: `
      <rect width="80" height="80" rx="22" fill="#DBEAFE"/>
      <circle cx="40" cy="40" r="22" fill="#0284C7"/>
      <path d="M26 28c6-2 11 3 9 9s-8 8-12 4-3-11 3-13zm20 6c7 1 11 9 7 15-4 5-11 4-12-2s-1-14 5-13z" fill="#22C55E"/>
    `,
    mercury: `
      <rect width="80" height="80" rx="22" fill="#E2E8F0"/>
      <circle cx="40" cy="40" r="18" fill="#94A3B8"/>
      <circle cx="33" cy="35" r="3.5" fill="#64748B"/>
      <circle cx="46" cy="45" r="4.5" fill="#64748B"/>
    `,
    venus: `
      <rect width="80" height="80" rx="22" fill="#1E3A8A"/>
      <circle cx="40" cy="40" r="19" fill="#FDE68A"/>
      <path d="M24 36q16-5 32 0M25 45q15 5 30 0" fill="none" stroke="#F59E0B" stroke-width="3"/>
      <circle cx="62" cy="18" r="2.5" fill="#FFFFFF"/>
    `,
    mars: `
      <rect width="80" height="80" rx="22" fill="#FFE4E6"/>
      <circle cx="40" cy="40" r="20" fill="#EF4444"/>
      <circle cx="33" cy="36" r="4" fill="#B91C1C"/>
      <circle cx="47" cy="45" r="5" fill="#B91C1C"/>
      <path d="M31 22q9-3 18 0" stroke="#FEE2E2" stroke-width="3" stroke-linecap="round"/>
    `,
    jupiter: `
      <rect width="80" height="80" rx="22" fill="#FFEDD5"/>
      <circle cx="40" cy="40" r="22" fill="#F59E0B"/>
      <path d="M19 33h42M18 41h44M20 49h40" stroke="#FDE68A" stroke-width="4"/>
      <ellipse cx="47" cy="46" rx="5" ry="3.2" fill="#DC2626"/>
    `,
    saturn: `
      <rect width="80" height="80" rx="22" fill="#E0F2FE"/>
      <circle cx="40" cy="40" r="16" fill="#F59E0B"/>
      <ellipse cx="40" cy="40" rx="30" ry="9" fill="none" stroke="#FB8500" stroke-width="5" transform="rotate(-16 40 40)"/>
    `,
    uranus: `
      <rect width="80" height="80" rx="22" fill="#CFFAFE"/>
      <circle cx="40" cy="40" r="18" fill="#06B6D4"/>
      <ellipse cx="40" cy="40" rx="8" ry="26" fill="none" stroke="#67E8F9" stroke-width="3"/>
    `,
    neptune: `
      <rect width="80" height="80" rx="22" fill="#DBEAFE"/>
      <circle cx="40" cy="40" r="19" fill="#2563EB"/>
      <path d="M24 36q16-4 32 0M26 45q14 4 28 0" fill="none" stroke="#93C5FD" stroke-width="3" stroke-linecap="round"/>
    `,
    day_night_earth: `
      <rect width="80" height="80" rx="22" fill="#E0F2FE"/>
      <path d="M40 18a22 22 0 0 0 0 44V18z" fill="#38BDF8"/>
      <path d="M40 18a22 22 0 0 1 0 44V18z" fill="#1E3A8A"/>
      <circle cx="22" cy="22" r="6" fill="#FFB703"/>
      <circle cx="54" cy="34" r="2" fill="#FEF08A"/>
    `,
    eclipse: `
      <rect width="80" height="80" rx="22" fill="#0F172A"/>
      <circle cx="40" cy="40" r="23" fill="#FFB703"/>
      <circle cx="40" cy="40" r="18" fill="#1E293B"/>
    `,
    rainbow: `
      <rect width="80" height="80" rx="22" fill="#E0F7FF"/>
      <path d="M14 54a26 26 0 0 1 52 0" fill="none" stroke="#FF595E" stroke-width="5"/>
      <path d="M19 54a21 21 0 0 1 42 0" fill="none" stroke="#FFB703" stroke-width="5"/>
      <path d="M24 54a16 16 0 0 1 32 0" fill="none" stroke="#38B000" stroke-width="5"/>
      <path d="M29 54a11 11 0 0 1 22 0" fill="none" stroke="#00B4D8" stroke-width="5"/>
    `,
    stars_sky: `
      <rect width="80" height="80" rx="22" fill="#1E3A8A"/>
      <path d="M26 20l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7zM54 38l2.5 5.5L62 46l-5.5 2.5L54 54l-2.5-5.5L46 46l5.5-2.5L54 38z" fill="#FDE047"/>
      <circle cx="52" cy="22" r="2.5" fill="#FFFFFF"/>
      <circle cx="26" cy="54" r="2.5" fill="#FFFFFF"/>
    `,

    // ===== ENVIRONMENT & MATERIALS =====
    bottle: `
      <rect width="80" height="80" rx="22" fill="#E0F7FF"/>
      <rect x="34" y="13" width="12" height="6" rx="2" fill="#0284C7"/>
      <rect x="28" y="21" width="24" height="44" rx="8" fill="#7DD3FC" stroke="#0284C7" stroke-width="2.5"/>
      <path d="M29 36h22M29 48h22" stroke="#E0F2FE" stroke-width="2.5"/>
    `,
    recycle_bin: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <path d="M24 24h32l-3 42H27l-3-42z" fill="#16A34A"/>
      <rect x="21" y="18" width="38" height="6" rx="3" fill="#15803D"/>
      <path d="M40 34l7 12H33l7-12z" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
    `,
    compost_bin: `
      <rect width="80" height="80" rx="22" fill="#ECFCCB"/>
      <path d="M24 24h32l-3 42H27l-3-42z" fill="#65A30D"/>
      <rect x="21" y="18" width="38" height="6" rx="3" fill="#4D7C0F"/>
      <path d="M34 48c0-9 7-14 14-13 1 7-4 14-14 13z" fill="#FEF08A"/>
    `,
    trash_bin: `
      <rect width="80" height="80" rx="22" fill="#FFEDD5"/>
      <path d="M24 24h32l-3 42H27l-3-42z" fill="#F97316"/>
      <rect x="21" y="18" width="38" height="6" rx="3" fill="#EA580C"/>
      <path d="M34 32v24M46 32v24" stroke="#FFEDD5" stroke-width="3" stroke-linecap="round"/>
    `,
    light_switch: `
      <rect width="80" height="80" rx="22" fill="#DCFCE7"/>
      <rect x="24" y="16" width="32" height="48" rx="8" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.5"/>
      <rect x="33" y="29" width="14" height="22" rx="4" fill="#22C55E"/>
      <circle cx="40" cy="44" r="3" fill="#FFFFFF"/>
    `,
    tote_bag: `
      <rect width="80" height="80" rx="22" fill="#ECFCCB"/>
      <path d="M30 28v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#15803D" stroke-width="4"/>
      <rect x="22" y="28" width="36" height="36" rx="7" fill="#FEF3C7" stroke="#CA8A04" stroke-width="2.5"/>
      <path d="M35 51c0-8 6-12 12-11 1 6-3 12-12 11z" fill="#22C55E"/>
    `,
    battery: `
      <rect width="80" height="80" rx="22" fill="#FFE4E6"/>
      <rect x="34" y="14" width="12" height="5" rx="2" fill="#64748B"/>
      <rect x="26" y="19" width="28" height="45" rx="6" fill="#EF4444"/>
      <rect x="26" y="19" width="28" height="14" rx="4" fill="#FBBF24"/>
      <path d="M42 36l-6 10h5l-2 9 7-11h-5l1-8z" fill="#FFFFFF"/>
    `,
    evaporation: `
      <rect width="80" height="80" rx="22" fill="#E0F7FF"/>
      <path d="M12 58q14-6 28 0t28 0" fill="none" stroke="#0284C7" stroke-width="5" stroke-linecap="round"/>
      <path d="M28 46c-3-6 3-12 0-18M40 46c-3-6 3-12 0-18M52 46c-3-6 3-12 0-18" fill="none" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="58" cy="18" r="7" fill="#FFB703"/>
    `,
    pan: `
      <rect width="80" height="80" rx="22" fill="#F1F5F9"/>
      <circle cx="34" cy="42" r="18" fill="#475569"/>
      <circle cx="34" cy="42" r="13" fill="#94A3B8"/>
      <path d="M51 36l17-8" stroke="#EA580C" stroke-width="6" stroke-linecap="round"/>
    `,
    wooden_spoon: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <ellipse cx="30" cy="30" rx="11" ry="14" fill="#D97706" transform="rotate(-35 30 30)"/>
      <path d="M38 38l24 24" stroke="#B45309" stroke-width="7" stroke-linecap="round"/>
    `,
    mitt: `
      <rect width="80" height="80" rx="22" fill="#FFE4E6"/>
      <path d="M26 58V30a13 13 0 0 1 26 0v28H26z" fill="#FF595E"/>
      <path d="M26 42l-9-6a5 5 0 0 1 6-8l6 5" fill="#FF595E"/>
    `,
    spoon: `
      <rect width="80" height="80" rx="22" fill="#E2E8F0"/>
      <ellipse cx="30" cy="28" rx="9" ry="13" fill="#94A3B8" transform="rotate(-35 30 28)"/>
      <path d="M38 36l24 24" stroke="#64748B" stroke-width="6" stroke-linecap="round"/>
    `,
    cooler: `
      <rect width="80" height="80" rx="22" fill="#DBEAFE"/>
      <rect x="18" y="30" width="44" height="32" rx="6" fill="#0284C7"/>
      <rect x="16" y="24" width="48" height="8" rx="4" fill="#FFFFFF"/>
      <path d="M40 39v14M33 46h14" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round"/>
    `,
    banana: `
      <rect width="80" height="80" rx="22" fill="#FEF9C3"/>
      <path d="M22 50c12 10 32 4 38-22-9 14-24 18-38 22z" fill="#FACC15" stroke="#EAB308" stroke-width="4" stroke-linejoin="round"/>
    `,
    box: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <rect x="20" y="26" width="40" height="34" rx="5" fill="#D97706"/>
      <path d="M20 36h40M40 26v18" stroke="#FDE68A" stroke-width="3.5"/>
    `,
    candy: `
      <rect width="80" height="80" rx="22" fill="#FCE7F3"/>
      <path d="M16 32l10 8-10 8V32zm48 0l-10 8 10 8V32z" fill="#EC4899"/>
      <rect x="25" y="29" width="30" height="22" rx="9" fill="#F472B6"/>
    `,
    can: `
      <rect width="80" height="80" rx="22" fill="#FFE4E6"/>
      <rect x="27" y="18" width="26" height="44" rx="6" fill="#EF4444"/>
      <rect x="27" y="18" width="26" height="6" rx="3" fill="#CBD5E1"/>
      <rect x="27" y="56" width="26" height="6" rx="3" fill="#CBD5E1"/>
      <path d="M27 38h26" stroke="#FFFFFF" stroke-width="4"/>
    `,
    tissue: `
      <rect width="80" height="80" rx="22" fill="#F1F5F9"/>
      <rect x="20" y="42" width="40" height="20" rx="5" fill="#38BDF8"/>
      <path d="M28 42c-2-14 8-22 14-14 6-6 14 2 10 14H28z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
    `,
    fallen_leaf: `
      <rect width="80" height="80" rx="22" fill="#FFEDD5"/>
      <path d="M20 58C22 32 38 18 60 20c0 22-14 38-40 38z" fill="#F97316"/>
      <path d="M20 58L52 26" stroke="#FED7AA" stroke-width="3" stroke-linecap="round"/>
    `,
    solar_panel: `
      <rect width="80" height="80" rx="22" fill="#E0F7FF"/>
      <circle cx="58" cy="18" r="8" fill="#FFB703"/>
      <polygon points="18,54 28,30 56,30 62,54" fill="#0284C7" stroke="#E0F2FE" stroke-width="2"/>
      <line x1="40" y1="54" x2="40" y2="64" stroke="#64748B" stroke-width="5"/>
    `,
    wind_turbine: `
      <rect width="80" height="80" rx="22" fill="#E0F7FF"/>
      <line x1="40" y1="34" x2="40" y2="66" stroke="#64748B" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M40 34L40 13M40 34l18 11M40 34L22 45" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="40" cy="34" r="4" fill="#FFB703"/>
    `,
    dam: `
      <rect width="80" height="80" rx="22" fill="#DBEAFE"/>
      <rect x="16" y="26" width="48" height="22" rx="4" fill="#94A3B8"/>
      <path d="M28 34v28M40 34v28M52 34v28" stroke="#0284C7" stroke-width="6" stroke-linecap="round"/>
    `,
    coal: `
      <rect width="80" height="80" rx="22" fill="#E2E8F0"/>
      <polygon points="18,56 26,34 42,30 58,38 62,56" fill="#334155"/>
      <polygon points="28,56 36,40 50,42 54,56" fill="#1E293B"/>
    `,
    oil_barrel: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <rect x="25" y="18" width="30" height="44" rx="5" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
      <path d="M25 32h30M25 48h30" stroke="#78350F" stroke-width="3"/>
      <path d="M40 35c5 6 5 10 0 10s-5-4 0-10z" fill="#1E293B"/>
    `,
    gas_flame: `
      <rect width="80" height="80" rx="22" fill="#DBEAFE"/>
      <path d="M40 16c12 14 16 26 8 38-5 7-19 7-24 0-8-12-4-24 16-38z" fill="#0284C7"/>
      <path d="M40 32c6 8 8 15 4 22-3 4-9 4-12 0-4-7-2-14 8-22z" fill="#38BDF8"/>
    `,
    co2_cloud: `
      <rect width="80" height="80" rx="22" fill="#E2E8F0"/>
      <circle cx="30" cy="42" r="12" fill="#94A3B8"/>
      <circle cx="44" cy="36" r="15" fill="#94A3B8"/>
      <circle cx="55" cy="44" r="10" fill="#94A3B8"/>
      <text x="29" y="46" font-size="12" font-weight="800" fill="#FFFFFF" font-family="sans-serif">CO2</text>
    `,
    rock: `
      <rect width="80" height="80" rx="22" fill="#E2E8F0"/>
      <ellipse cx="38" cy="46" rx="20" ry="13" fill="#64748B"/>
      <ellipse cx="48" cy="52" rx="12" ry="8" fill="#94A3B8"/>
    `,
    bread_mold: `
      <rect width="80" height="80" rx="22" fill="#FEF3C7"/>
      <rect x="20" y="24" width="40" height="36" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>
      <circle cx="33" cy="38" r="5" fill="#4D7C0F"/>
      <circle cx="46" cy="46" r="6" fill="#65A30D"/>
    `
  };

  // ภาพแบนเนอร์ SVG สำหรับใช้ในโหมดไฟล์เดี่ยว (Artifact)
  const BANNERS = {
    hero: `
      <svg viewBox="0 0 480 260" class="w-full h-full" role="img" aria-label="ภาพนักสำรวจวิทย์น้อย">
        <defs>
          <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#BAE6FD"/>
          </linearGradient>
        </defs>
        <rect width="480" height="260" rx="24" fill="url(#skyG)"/>
        <circle cx="410" cy="54" r="28" fill="#FFB703"/>
        <circle cx="410" cy="54" r="36" fill="#FFD166" opacity="0.35"/>
        <circle cx="295" cy="58" r="18" fill="#F59E0B"/>
        <ellipse cx="295" cy="58" rx="34" ry="8" fill="none" stroke="#FFFBEB" stroke-width="4" transform="rotate(-15 295 58)"/>
        <g fill="#FFFFFF" opacity="0.9">
          <circle cx="75" cy="58" r="18"/><circle cx="96" cy="54" r="22"/><circle cx="118" cy="60" r="16"/>
        </g>
        <path d="M0 190 Q130 150 260 185 T480 175 L480 260 L0 260 Z" fill="#4ADE80"/>
        <path d="M0 212 Q180 182 340 210 T480 202 L480 260 L0 260 Z" fill="#22C55E"/>
        <!-- ต้นไม้และดอกไม้ -->
        <line x1="125" y1="215" x2="125" y2="155" stroke="#15803D" stroke-width="7" stroke-linecap="round"/>
        <path d="M125 185c-20-4-24-22-7-25 11 0 14 12 7 25zM125 178c20-4 24-22 7-25-11 0-14 12-7 25z" fill="#16A34A"/>
        <circle cx="125" cy="144" r="14" fill="#FF4D8D"/>
        <circle cx="125" cy="144" r="6" fill="#FFB703"/>
        <!-- จรวดและกล้องสำรวจ -->
        <g transform="translate(205, 102)">
          <path d="M35 10c14 12 17 30 14 46H21c-3-16 0-34 14-46z" fill="#FF595E"/>
          <circle cx="35" cy="36" r="8" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M21 44l-10 14h10M49 44l10 14H49" fill="#FFB703"/>
          <path d="M28 56l7 18 7-18H28z" fill="#FF9F1C"/>
        </g>
        <!-- ปลาโลมาและกบ -->
        <circle cx="365" cy="192" r="20" fill="#86EFAC"/>
        <circle cx="357" cy="176" r="6" fill="#4ADE80"/><circle cx="373" cy="176" r="6" fill="#4ADE80"/>
        <circle cx="357" cy="176" r="3" fill="#0F172A"/><circle cx="373" cy="176" r="3" fill="#0F172A"/>
        <path d="M356 194q9 8 18 0" fill="none" stroke="#166534" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    quiz: `
      <svg viewBox="0 0 360 160" class="w-full h-full">
        <rect width="360" height="160" fill="#00B4D8"/>
        <circle cx="308" cy="36" r="20" fill="#FFD166"/>
        <path d="M0 124 Q90 96 180 120 T360 112 L360 160 L0 160 Z" fill="#38B000"/>
        <circle cx="88" cy="76" r="36" fill="#FFFFFF" opacity="0.22"/>
        <circle cx="88" cy="76" r="28" fill="#FF595E" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="88" cy="76" r="16" fill="#FFFFFF"/>
        <circle cx="88" cy="76" r="7" fill="#FF595E"/>
        <rect x="215" y="64" width="66" height="46" rx="10" fill="#FFB703" stroke="#FFFFFF" stroke-width="3"/>
        <path d="M248 42l5 10 11 1.5-8 7.8 2 11-10-5.2-10 5.2 2-11-8-7.8 11-1.5 5-10z" fill="#FFF3B0"/>
      </svg>
    `,
    sort: `
      <svg viewBox="0 0 360 160" class="w-full h-full">
        <rect width="360" height="160" fill="#2EC4B6"/>
        <path d="M0 122 Q110 100 220 122 T360 115 L360 160 L0 160 Z" fill="#80ED99"/>
        <rect x="52" y="70" width="66" height="54" rx="12" fill="#FFB703" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="147" y="70" width="66" height="54" rx="12" fill="#38B000" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="242" y="70" width="66" height="54" rx="12" fill="#FF595E" stroke="#FFFFFF" stroke-width="3"/>
        <circle cx="85" cy="40" r="16" fill="#FFF3B0"/>
        <circle cx="180" cy="36" r="16" fill="#DCFCE7"/>
        <circle cx="275" cy="40" r="16" fill="#FFE4E6"/>
      </svg>
    `,
    memory: `
      <svg viewBox="0 0 360 160" class="w-full h-full">
        <rect width="360" height="160" fill="#FFB703"/>
        <circle cx="54" cy="36" r="24" fill="#FFF3B0" opacity="0.4"/>
        <rect x="76" y="28" width="84" height="106" rx="16" fill="#FFFFFF" stroke="#00B4D8" stroke-width="4" transform="rotate(-8 118 81)"/>
        <circle cx="118" cy="80" r="20" fill="#38B000"/>
        <rect x="196" y="28" width="84" height="106" rx="16" fill="#FFFFFF" stroke="#FF595E" stroke-width="4" transform="rotate(8 238 81)"/>
        <circle cx="238" cy="80" r="20" fill="#00B4D8"/>
      </svg>
    `,
    blitz: `
      <svg viewBox="0 0 360 160" class="w-full h-full">
        <rect width="360" height="160" fill="#FF6B35"/>
        <circle cx="180" cy="84" r="44" fill="#FFD166" stroke="#FFFFFF" stroke-width="4"/>
        <circle cx="180" cy="84" r="34" fill="#FFFBEB"/>
        <path d="M180 60v24l16 10" fill="none" stroke="#EA580C" stroke-width="6" stroke-linecap="round"/>
        <circle cx="78" cy="84" r="26" fill="#38B000" stroke="#FFFFFF" stroke-width="3"/>
        <path d="M67 84l8 8 15-16" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
        <circle cx="282" cy="84" r="26" fill="#FF595E" stroke="#FFFFFF" stroke-width="3"/>
        <path d="M273 75l18 18M291 75l-18 18" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
      </svg>
    `
  };

  // ภาพปกเวกเตอร์สีสันสดใสสำหรับ 6 หน่วย ป.6 + ด่านบอส (ใช้แสดงสวยๆ ระหว่างรอภาพปก 3 มิติตอนท้าย)
  const UNIT_COVERS = {
    'nutri-chef': `
      <svg viewBox="0 0 640 400" class="poster-svg-cover" aria-hidden="true">
        <defs>
          <linearGradient id="u1bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FF9A62"/><stop offset="100%" stop-color="#FB7185"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#u1bg)"/>
        <circle cx="520" cy="80" r="95" fill="#FDE68A" opacity="0.28"/>
        <circle cx="110" cy="310" r="110" fill="#FFFFFF" opacity="0.16"/>
        <!-- จานอาหารแบ่งโซนโภชนาการ -->
        <circle cx="240" cy="195" r="112" fill="#FFFDF9" stroke="#FFFFFF" stroke-width="10"/>
        <circle cx="240" cy="195" r="88" fill="#FEF3C7"/>
        <path d="M240 107 A88 88 0 0 1 328 195 L240 195 Z" fill="#86EFAC"/>
        <path d="M240 195 L328 195 A88 88 0 0 1 240 283 Z" fill="#FCA5A5"/>
        <path d="M240 195 L240 283 A88 88 0 0 1 152 195 Z" fill="#FDE68A"/>
        <circle cx="205" cy="155" r="22" fill="#FFFFFF"/>
        <circle cx="275" cy="158" r="18" fill="#22C55E"/>
        <circle cx="282" cy="230" r="20" fill="#F97316"/>
        <circle cx="202" cy="232" r="16" fill="#FACC15"/>
        <!-- ท่อทางเดินอาหารเรืองแสงด้านขวา -->
        <path d="M430 78 C430 135 510 130 510 185 C510 245 415 245 415 295 C415 330 485 330 520 315" fill="none" stroke="#FFFBEB" stroke-width="28" stroke-linecap="round" opacity="0.9"/>
        <circle cx="435" cy="115" r="14" fill="#FBBF24"/>
        <circle cx="508" cy="190" r="14" fill="#34D399"/>
        <circle cx="425" cy="285" r="14" fill="#38BDF8"/>
      </svg>
    `,
    'separation-factory': `
      <svg viewBox="0 0 640 400" class="poster-svg-cover" aria-hidden="true">
        <defs>
          <linearGradient id="u2bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FBBF24"/><stop offset="100%" stop-color="#F97316"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#u2bg)"/>
        <circle cx="130" cy="95" r="85" fill="#FFFBEB" opacity="0.24"/>
        <!-- สายพานโรงงาน -->
        <rect x="40" y="255" width="560" height="48" rx="24" fill="#334155" stroke="#FFFFFF" stroke-width="6"/>
        <circle cx="95" cy="279" r="12" fill="#94A3B8"/><circle cx="205" cy="279" r="12" fill="#94A3B8"/>
        <circle cx="320" cy="279" r="12" fill="#94A3B8"/><circle cx="435" cy="279" r="12" fill="#94A3B8"/>
        <circle cx="545" cy="279" r="12" fill="#94A3B8"/>
        <!-- ถาดสารผสม -->
        <rect x="120" y="190" width="120" height="62" rx="14" fill="#FFFDF9" stroke="#CBD5E1" stroke-width="4"/>
        <circle cx="155" cy="222" r="10" fill="#64748B"/><circle cx="184" cy="215" r="9" fill="#D97706"/>
        <circle cx="208" cy="226" r="11" fill="#475569"/>
        <!-- แม่เหล็กตัวยูยักษ์ -->
        <path d="M148 75v55a32 32 0 0 0 64 0V75h-18v55a14 14 0 0 1-28 0V75h-18z" fill="#EF4444" stroke="#FFFFFF" stroke-width="4"/>
        <rect x="148" y="108" width="18" height="16" fill="#E2E8F0"/>
        <rect x="194" y="108" width="18" height="16" fill="#E2E8F0"/>
        <!-- กรวยกรองและบีกเกอร์น้ำใส -->
        <polygon points="365,95 495,95 448,168 412,168" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="5"/>
        <rect x="385" y="176" width="90" height="76" rx="14" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="5"/>
        <path d="M390 218h80v28a8 8 0 0 1-8 8h-64a8 8 0 0 1-8-8v-28z" fill="#38BDF8"/>
      </svg>
    `,
    'rock-fossil-lab': `
      <svg viewBox="0 0 640 400" class="poster-svg-cover" aria-hidden="true">
        <defs>
          <linearGradient id="u3bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#u3bg)"/>
        <!-- ชั้นหินตะกอนและภูเขาไฟ -->
        <path d="M0 295 Q160 250 340 288 T640 272 L640 400 L0 400 Z" fill="#92400E"/>
        <path d="M0 332 Q190 302 390 328 T640 314 L640 400 L0 400 Z" fill="#78350F"/>
        <!-- ภูเขาไฟแมกมา -->
        <polygon points="95,295 190,115 265,115 355,295" fill="#57534E"/>
        <path d="M190 115 Q228 145 265 115 L252 152 Q228 175 204 152 Z" fill="#F97316"/>
        <circle cx="215" cy="84" r="18" fill="#FDE68A" opacity="0.85"/>
        <circle cx="248" cy="68" r="12" fill="#FDBA74" opacity="0.8"/>
        <!-- ฟอสซิลแอมโมไนต์เรืองแสง -->
        <circle cx="465" cy="185" r="88" fill="#FEF3C7" stroke="#FFFFFF" stroke-width="8"/>
        <path d="M465 185a14 14 0 1 0 14 14a28 28 0 1 0-42-14a44 44 0 1 0 80-18a62 62 0 1 0-112 28" fill="none" stroke="#B45309" stroke-width="11" stroke-linecap="round"/>
      </svg>
    `,
    'eco-alert': `
      <svg viewBox="0 0 640 400" class="poster-svg-cover" aria-hidden="true">
        <defs>
          <linearGradient id="u4bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0EA5E9"/><stop offset="100%" stop-color="#10B981"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#u4bg)"/>
        <!-- ดวงอาทิตย์และลูกศรลมทะเล -->
        <circle cx="115" cy="95" r="46" fill="#FDE047"/>
        <path d="M210 110 C275 88 335 88 395 110" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.85"/>
        <path d="M376 92 L404 111 L374 128" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
        <!-- เมืองชายฝั่งและกังหันลม -->
        <path d="M0 245 Q175 190 340 245 L340 400 L0 400 Z" fill="#4ADE80"/>
        <rect x="70" y="195" width="54" height="62" rx="10" fill="#FFFDF9"/>
        <polygon points="62,198 97,165 132,198" fill="#F97316"/>
        <rect x="148" y="178" width="60" height="78" rx="10" fill="#FFFDF9"/>
        <polygon points="140,180 178,148 216,180" fill="#EC4899"/>
        <line x1="275" y1="155" x2="275" y2="245" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
        <path d="M275 155 L275 112 M275 155 L312 178 M275 155 L238 178" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
        <!-- ทะเลและเรือประมง -->
        <path d="M280 265 Q420 235 640 262 L640 400 L280 400 Z" fill="#0284C7"/>
        <path d="M430 240 L485 162 L498 240 Z" fill="#FFFBEB"/>
        <path d="M412 246 H538 L522 276 H428 Z" fill="#F97316" stroke="#FFFFFF" stroke-width="4"/>
      </svg>
    `,
    'eclipse-director': `
      <svg viewBox="0 0 640 400" class="poster-svg-cover" aria-hidden="true">
        <defs>
          <linearGradient id="u5bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1E1B4B"/><stop offset="100%" stop-color="#4338CA"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#u5bg)"/>
        <!-- ดวงดาว -->
        <circle cx="90" cy="65" r="3" fill="#FFFFFF"/><circle cx="260" cy="52" r="4" fill="#FDE68A"/>
        <circle cx="520" cy="70" r="3.5" fill="#FFFFFF"/><circle cx="575" cy="185" r="3" fill="#BAE6FD"/>
        <!-- ลำแสงเงามืด-เงามัว -->
        <polygon points="115,120 500,155 500,245 115,280" fill="#FDE047" opacity="0.14"/>
        <polygon points="315,172 505,194 505,206 315,228" fill="#0F172A" opacity="0.65"/>
        <!-- ดวงอาทิตย์ -->
        <circle cx="95" cy="200" r="78" fill="#FBBF24"/>
        <circle cx="95" cy="200" r="92" fill="#FDE047" opacity="0.25"/>
        <!-- ดวงจันทร์ -->
        <circle cx="315" cy="200" r="28" fill="#E2E8F0" stroke="#FFFFFF" stroke-width="4"/>
        <!-- โลกและดาวเทียม -->
        <circle cx="515" cy="200" r="56" fill="#0EA5E9" stroke="#BAE6FD" stroke-width="5"/>
        <path d="M490 175c14-4 22 8 16 19s-20 14-26 4 0-20 10-23zm38 14c15 2 22 18 14 29-8 10-21 8-24-4s0-27 10-25z" fill="#34D399"/>
        <rect x="432" y="96" width="28" height="18" rx="4" fill="#FDE047" transform="rotate(-20 446 105)"/>
        <rect x="470" y="82" width="28" height="18" rx="4" fill="#38BDF8" transform="rotate(-20 484 91)"/>
      </svg>
    `,
    'circuit-rescue': `
      <svg viewBox="0 0 640 400" class="poster-svg-cover" aria-hidden="true">
        <defs>
          <linearGradient id="u6bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0284C7"/><stop offset="100%" stop-color="#1E3A8A"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#u6bg)"/>
        <!-- เส้นวงจรขนานเรืองแสง -->
        <rect x="115" y="105" width="410" height="185" rx="28" fill="none" stroke="#FDE047" stroke-width="10" stroke-dasharray="18 12"/>
        <line x1="115" y1="198" x2="525" y2="198" stroke="#38BDF8" stroke-width="8"/>
        <!-- ถ่านไฟฉาย -->
        <rect x="75" y="150" width="84" height="96" rx="16" fill="#F97316" stroke="#FFFFFF" stroke-width="5"/>
        <rect x="98" y="136" width="38" height="16" rx="5" fill="#E2E8F0"/>
        <path d="M107 198h20M117 188v20" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
        <!-- หลอดไฟสว่างจ้า 2 ดวง -->
        <circle cx="330" cy="105" r="46" fill="#FEF08A" opacity="0.35"/>
        <circle cx="330" cy="105" r="30" fill="#FDE047" stroke="#FFFFFF" stroke-width="5"/>
        <circle cx="485" cy="198" r="46" fill="#FEF08A" opacity="0.35"/>
        <circle cx="485" cy="198" r="30" fill="#FDE047" stroke="#FFFFFF" stroke-width="5"/>
        <!-- สายฟ้าพลังไฟฟ้า -->
        <polygon points="340,210 302,268 328,268 320,318 362,254 336,254" fill="#FACC15" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>
      </svg>
    `,
    'boss-gauntlet': `
      <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" class="poster-svg-cover" aria-hidden="true">
        <defs>
          <linearGradient id="bossbg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F59E0B"/><stop offset="50%" stop-color="#EA580C"/><stop offset="100%" stop-color="#7C2D12"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#bossbg)"/>
        <circle cx="320" cy="185" r="145" fill="#FDE047" opacity="0.22"/>
        <!-- ปราสาทบอส ป.6 + มงกุฎทอง -->
        <path d="M180 315 V175 h42 v26 h30 v-52 h136 v52 h30 v-26 h42 v140 z" fill="#FFFBEB" stroke="#92400E" stroke-width="8" stroke-linejoin="round"/>
        <path d="M282 315 v-62 a38 38 0 0 1 76 0 v62 z" fill="#B45309"/>
        <path d="M250 128 L272 68 L302 98 L320 55 L338 98 L368 68 L390 128 Z" fill="#FDE047" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round"/>
        <!-- ดาว 6 ดวงล้อมรอบแทน 6 หน่วย -->
        <circle cx="135" cy="110" r="16" fill="#FB7185"/><circle cx="105" cy="205" r="16" fill="#FBBF24"/>
        <circle cx="145" cy="285" r="16" fill="#A78BFA"/><circle cx="505" cy="110" r="16" fill="#34D399"/>
        <circle cx="535" cy="205" r="16" fill="#818CF8"/><circle cx="495" cy="285" r="16" fill="#38BDF8"/>
      </svg>
    `
  };

  return {
    icon(name, cls = 'svg-icon') {
      const inner = UI_ICONS[name] || UI_ICONS.sparkle_all;
      return `<svg viewBox="0 0 24 24" class="${cls}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
    },
    pic(key, cls = 'svg-pic') {
      const inner = PICS[key] || PICS.earth;
      return `<svg viewBox="0 0 80 80" class="${cls}" aria-hidden="true">${inner}</svg>`;
    },
    banner(name) {
      return BANNERS[name] || BANNERS.hero;
    },
    unitCoverSvg(unitId) {
      return UNIT_COVERS[unitId] || UNIT_COVERS['boss-gauntlet'];
    }
  };
})();
