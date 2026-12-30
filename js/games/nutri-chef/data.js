/* ข้อมูลเกม ป.6 หน่วยที่ 1: เชฟโภชนาการ & ตะลุยทางเดินอาหาร (Nutri-Chef)
 * แยกไฟล์ข้อมูลและภาพเวกเตอร์ SVG เฉพาะหน่วยนี้ทั้งหมดเพื่อลดโอกาส conflict กับหน่วยอื่น
 */
window.SCIENCE_DATA = window.SCIENCE_DATA || {};

window.SCIENCE_DATA.nutriChef = (function () {
  const MAX_PLATE_ITEMS = 6;

  /* 7 หลอดเป้าหมาย: พลังงาน (kcal) + สารอาหาร 6 หมู่ */
  const nutrients = [
    {
      key: 'kcal',
      label: 'พลังงาน',
      shortLabel: 'พลังงาน',
      unit: 'kcal',
      scaleMax: 950,
      color: '#F97316',
      shortOk: 'พลังงานพอดี!',
      shortLow: 'เพิ่มข้าว/เนื้อ',
      shortHigh: 'ลดของทอด/หวาน',
      tipLow: 'พลังงานยังน้อยไป ลองเพิ่มข้าว ขนมปัง หรือเนื้อสัตว์',
      tipHigh: 'พลังงานสูงเกินไป ลองลดของทอดหรือน้ำอัดลม',
      iconSvg: `
        <svg viewBox="0 0 32 32" class="nc-nutri-svg" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FFEDD5"/>
          <polygon points="18,6 10,17 15,17 14,26 22,15 17,15" fill="#F97316" stroke="#C2410C" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>
      `
    },
    {
      key: 'carb',
      label: 'คาร์โบไฮเดรต',
      shortLabel: 'คาร์บ',
      unit: 'ส่วน',
      scaleMax: 13,
      color: '#F59E0B',
      shortOk: 'พอดีแล้ว!',
      shortLow: 'เพิ่มข้าว/ขนมปัง',
      shortHigh: 'ลดแป้ง/น้ำหวาน',
      tipLow: 'ขาดคาร์โบไฮเดรต ลองเพิ่มข้าวสวยหรือขนมปังโฮลวีต',
      tipHigh: 'คาร์โบไฮเดรตเกินพอดี ลองลดแป้งหรือน้ำอัดลม',
      iconSvg: `
        <svg viewBox="0 0 32 32" class="nc-nutri-svg" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FEF3C7"/>
          <path d="M8 17c0-5 3.6-8 8-8s8 3 8 8z" fill="#FFFFFF" stroke="#D97706" stroke-width="1.6"/>
          <path d="M7 17h18l-2.5 7a3 3 0 0 1-2.8 2h-7.4a3 3 0 0 1-2.8-2L7 17z" fill="#F59E0B" stroke="#B45309" stroke-width="1.6"/>
        </svg>
      `
    },
    {
      key: 'protein',
      label: 'โปรตีน',
      shortLabel: 'โปรตีน',
      unit: 'ส่วน',
      scaleMax: 13,
      color: '#F43F5E',
      shortOk: 'พอดีแล้ว!',
      shortLow: 'เพิ่มไข่/ปลา/ไก่',
      shortHigh: 'ลดเนื้อสัตว์ลง',
      tipLow: 'โปรตีนยังไม่พอ ลองเพิ่มไข่ต้ม อกไก่ ปลานึ่ง หรือนมจืด',
      tipHigh: 'โปรตีนมากเกินความต้องการของมื้อนี้',
      iconSvg: `
        <svg viewBox="0 0 32 32" class="nc-nutri-svg" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FFE4E6"/>
          <ellipse cx="16" cy="17" rx="7.5" ry="9" fill="#FFFFFF" stroke="#E11D48" stroke-width="1.6"/>
          <circle cx="16" cy="19" r="4.2" fill="#FBBF24"/>
        </svg>
      `
    },
    {
      key: 'fat',
      label: 'ไขมัน',
      shortLabel: 'ไขมัน',
      unit: 'ส่วน',
      scaleMax: 9,
      color: '#EAB308',
      shortOk: 'พอดีแล้ว!',
      shortLow: 'เพิ่มปลา/อะโวคาโด',
      shortHigh: 'ลดของทอด/มัน',
      tipLow: 'ไขมันดีน้อยไปนิด ลองเพิ่มปลานึ่ง นมจืด หรืออะโวคาโด',
      tipHigh: 'ไขมันสูงเกินไป! หลีกเลี่ยงของทอดหรือลดไขมันลง',
      iconSvg: `
        <svg viewBox="0 0 32 32" class="nc-nutri-svg" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#FEF9C3"/>
          <path d="M16 7c4 5 7 8 7 12a7 7 0 0 1-14 0c0-4 3-7 7-12z" fill="#FACC15" stroke="#A16207" stroke-width="1.6"/>
          <circle cx="13.5" cy="19.5" r="1.6" fill="#FEFCE8"/>
        </svg>
      `
    },
    {
      key: 'vitamin',
      label: 'วิตามิน',
      shortLabel: 'วิตามิน',
      unit: 'ส่วน',
      scaleMax: 12,
      color: '#10B981',
      shortOk: 'พอดีแล้ว!',
      shortLow: 'เพิ่มผัก/ส้ม',
      shortHigh: 'มากเกินเกณฑ์',
      tipLow: 'ขาดวิตามิน ลองเพิ่มผักใบเขียวหรือส้มสด',
      tipHigh: 'วิตามินสูงเกินเกณฑ์',
      iconSvg: `
        <svg viewBox="0 0 32 32" class="nc-nutri-svg" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#DCFCE7"/>
          <path d="M9 23c1-9 6-14 14-14-1 8-6 13-14 14z" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
          <path d="M9 23l8-8" stroke="#15803D" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      key: 'mineral',
      label: 'เกลือแร่',
      shortLabel: 'เกลือแร่',
      unit: 'ส่วน',
      scaleMax: 12,
      color: '#8B5CF6',
      shortOk: 'พอดีแล้ว!',
      shortLow: 'เพิ่มนม/ผัก',
      shortHigh: 'มากเกินเกณฑ์',
      tipLow: 'ขาดเกลือแร่และแคลเซียม ลองเพิ่มผัก ปลานึ่ง หรือนมจืด',
      tipHigh: 'เกลือแร่สูงเกินเกณฑ์',
      iconSvg: `
        <svg viewBox="0 0 32 32" class="nc-nutri-svg" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#EDE9FE"/>
          <polygon points="16,6 24,13 20,25 12,25 8,13" fill="#A78BFA" stroke="#6D28D9" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M12 13h8l-4 10z" fill="#DDD6FE"/>
        </svg>
      `
    },
    {
      key: 'water',
      label: 'น้ำ',
      shortLabel: 'น้ำ',
      unit: 'ส่วน',
      scaleMax: 12,
      color: '#0EA5E9',
      shortOk: 'พอดีแล้ว!',
      shortLow: 'เพิ่มน้ำเปล่า',
      shortHigh: 'มากเกินเกณฑ์',
      tipLow: 'อย่าลืมน้ำเปล่าหรือผลไม้ฉ่ำน้ำเพื่อให้ร่างกายชุ่มชื้น',
      tipHigh: 'ปริมาณน้ำมากเกินเกณฑ์',
      iconSvg: `
        <svg viewBox="0 0 32 32" class="nc-nutri-svg" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#E0F2FE"/>
          <path d="M16 7c4 5 7 8 7 12a7 7 0 0 1-14 0c0-4 3-7 7-12z" fill="#38BDF8" stroke="#0369A1" stroke-width="1.6"/>
          <circle cx="13.5" cy="19.5" r="1.6" fill="#FFFFFF"/>
        </svg>
      `
    }
  ];

  /* ฟังก์ชันวาดสีหน้าตามอารมณ์เรียลไทม์ (waiting | happy | starry | worried) */
  function renderFaceExpression(mood, opts = {}) {
    const browColor = opts.browColor || '#5C320D';
    const hasGlasses = Boolean(opts.glasses);
    const glassesSvg = hasGlasses
      ? `
        <g stroke="#475569" stroke-width="2.4" fill="rgba(255,255,255,0.22)">
          <circle cx="74" cy="70" r="10.5"/>
          <circle cx="106" cy="70" r="10.5"/>
          <path d="M84.5 70h11M63.5 69l-7-2M116.5 69l7-2" fill="none"/>
        </g>
      `
      : '';

    if (mood === 'starry') {
      return `
        <!-- ตาเป็นประกายดาว + ยิ้มกว้างสุดดีใจ -->
        <g fill="#F59E0B" stroke="#92400E" stroke-width="1.2">
          <path d="M74 62l2.2 5.2 5.5.6-4.1 3.6 1.2 5.4-4.8-2.8-4.8 2.8 1.2-5.4-4.1-3.6 5.5-.6z"/>
          <path d="M106 62l2.2 5.2 5.5.6-4.1 3.6 1.2 5.4-4.8-2.8-4.8 2.8 1.2-5.4-4.1-3.6 5.5-.6z"/>
        </g>
        ${glassesSvg}
        <circle cx="62" cy="81" r="6" fill="#FDA4AF" opacity="0.7"/>
        <circle cx="118" cy="81" r="6" fill="#FDA4AF" opacity="0.7"/>
        <path d="M77 84q13 15 26 0z" fill="#E11D48" stroke="#9F1239" stroke-width="2" stroke-linejoin="round"/>
        <path d="M83 91q7 4 14 0" fill="#FDA4AF"/>
        <!-- ประกายวิ้งรอบศีรษะ -->
        <g fill="#FACC15" stroke="#B45309" stroke-width="1">
          <path d="M28 42l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>
          <path d="M152 38l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"/>
          <circle cx="38" cy="74" r="3"/><circle cx="144" cy="70" r="3.5"/>
        </g>
      `;
    }

    if (mood === 'worried') {
      return `
        <!-- คิ้วขมวด + เหงื่อตก + ปากหยักเตือนเมื่อหลอดเกิน -->
        <path d="M65 58l14 4M115 58l-14 4" stroke="${browColor}" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="74" cy="71" r="4.6" fill="#1E293B"/>
        <circle cx="106" cy="71" r="4.6" fill="#1E293B"/>
        <circle cx="72.5" cy="69.5" r="1.6" fill="#FFFFFF"/>
        <circle cx="104.5" cy="69.5" r="1.6" fill="#FFFFFF"/>
        ${glassesSvg}
        <path d="M126 48c4 5 7 9 7 13a7 7 0 0 1-14 0c0-4 3-8 7-13z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.8"/>
        <circle cx="124" cy="61" r="1.8" fill="#FFFFFF" opacity="0.85"/>
        <path d="M79 90q5.5-5 11 0t11 0" fill="none" stroke="#9A3412" stroke-width="2.8" stroke-linecap="round"/>
      `;
    }

    if (mood === 'happy') {
      return `
        <!-- ตาสดใส + ยิ้มอารมณ์ดี -->
        <path d="M65 59q9-4 16 0M99 59q7-4 16 0" fill="none" stroke="${browColor}" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="74" cy="70" r="4.8" fill="#1E293B"/>
        <circle cx="106" cy="70" r="4.8" fill="#1E293B"/>
        <circle cx="72.5" cy="68.3" r="1.8" fill="#FFFFFF"/>
        <circle cx="104.5" cy="68.3" r="1.8" fill="#FFFFFF"/>
        ${glassesSvg}
        <circle cx="63" cy="80" r="5.5" fill="#FDA4AF" opacity="0.65"/>
        <circle cx="117" cy="80" r="5.5" fill="#FDA4AF" opacity="0.65"/>
        <path d="M79 84q11 11 22 0z" fill="#FB7185" stroke="#9A3412" stroke-width="2.2" stroke-linejoin="round"/>
      `;
    }

    /* waiting: รออาหาร ยิ้มน่ารัก */
    return `
      <path d="M66 60q8-3 15 0M99 60q7-3 15 0" fill="none" stroke="${browColor}" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="74" cy="70" r="4.6" fill="#1E293B"/>
      <circle cx="106" cy="70" r="4.6" fill="#1E293B"/>
      <circle cx="72.5" cy="68.4" r="1.7" fill="#FFFFFF"/>
      <circle cx="104.5" cy="68.4" r="1.7" fill="#FFFFFF"/>
      ${glassesSvg}
      <circle cx="63" cy="80" r="5" fill="#FDA4AF" opacity="0.55"/>
      <circle cx="117" cy="80" r="5" fill="#FDA4AF" opacity="0.55"/>
      <path d="M81 86q9 7 18 0" fill="none" stroke="#9A3412" stroke-width="2.8" stroke-linecap="round"/>
    `;
  }

  /* วาดคาแรกเตอร์ครึ่งตัวสไตล์การ์ตูนสำหรับนั่งรออาหารเหนือจาน (viewBox="0 0 180 150") */
  function renderCustomerSvg(customerId, mood = 'waiting') {
    if (customerId === 'athlete') {
      const face = renderFaceExpression(mood, { browColor: '#1E293B' });
      return `
        <svg viewBox="0 0 180 150" class="nc-char-portrait-svg mood-${mood}" role="img" aria-label="พี่ภูมิ นักกีฬาเยาวชน">
          <!-- ลำตัวชุดกีฬา -->
          <path d="M36 150c6-28 24-42 54-42s48 14 54 42z" fill="#F97316" stroke="#C2410C" stroke-width="2.6"/>
          <path d="M36 150c4-20 14-32 28-38l8 38zM144 150c-4-20-14-32-28-38l-8 38z" fill="#1E293B"/>
          <path d="M74 108h32l-4 14H78z" fill="#FFFFFF"/>
          <text x="90" y="139" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF" font-family="Fredoka,sans-serif">06</text>
          <!-- คอและหู -->
          <rect x="80" y="96" width="20" height="16" rx="7" fill="#EBB484"/>
          <circle cx="52" cy="72" r="8" fill="#F7C99B" stroke="#C88B5D" stroke-width="2"/>
          <circle cx="128" cy="72" r="8" fill="#F7C99B" stroke="#C88B5D" stroke-width="2"/>
          <!-- ใบหน้า -->
          <ellipse cx="90" cy="68" rx="37" ry="39" fill="#F7C99B" stroke="#C88B5D" stroke-width="2.4"/>
          <!-- ผมตั้งนักกีฬา + ผ้าคาดหัวสีแดง -->
          <path d="M51 56c2-24 18-38 39-38 22 0 38 14 39 38-7-8-14-12-22-14l-5-8-10 8-7-9-9 9c-10 2-18 6-25 14z" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
          <path d="M52 50q38-10 76 0v9q-38-10-76 0z" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/>
          <path d="M55 54q35-9 70 0" fill="none" stroke="#FFFFFF" stroke-width="2.2" opacity="0.8"/>
          ${face}
          <!-- มือวางขอบโต๊ะ -->
          <ellipse cx="52" cy="144" rx="14" ry="8" fill="#F7C99B" stroke="#C88B5D" stroke-width="2"/>
          <ellipse cx="128" cy="144" rx="14" ry="8" fill="#F7C99B" stroke="#C88B5D" stroke-width="2"/>
        </svg>
      `;
    }

    if (customerId === 'elderly') {
      const face = renderFaceExpression(mood, { browColor: '#94A3B8', glasses: true });
      return `
        <svg viewBox="0 0 180 150" class="nc-char-portrait-svg mood-${mood}" role="img" aria-label="คุณตาสมชาย ผู้สูงอายุ">
          <!-- เสื้อเชิ้ตครีม + เสื้อกั๊กไหมพรมสีมิ้นต์ -->
          <path d="M36 150c6-28 24-42 54-42s48 14 54 42z" fill="#10B981" stroke="#047857" stroke-width="2.6"/>
          <path d="M72 108l18 28 18-28z" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
          <path d="M74 108l16 14 16-14" fill="none" stroke="#047857" stroke-width="2.2"/>
          <!-- คอและหู -->
          <rect x="80" y="96" width="20" height="16" rx="7" fill="#F2CAA7"/>
          <circle cx="52" cy="72" r="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <circle cx="128" cy="72" r="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <!-- ใบหน้า -->
          <ellipse cx="90" cy="68" rx="37" ry="39" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2.4"/>
          <!-- ผมสีเงินเรียบใจดี -->
          <path d="M52 58c1-22 17-37 38-37s37 15 38 37c-9-9-22-14-38-14s-29 5-38 14z" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2.2"/>
          <path d="M68 38q22-6 44 0" fill="none" stroke="#CBD5E1" stroke-width="2.2" stroke-linecap="round"/>
          ${face}
          <!-- มือวางขอบโต๊ะ -->
          <ellipse cx="52" cy="144" rx="14" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <ellipse cx="128" cy="144" rx="14" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
        </svg>
      `;
    }

    if (customerId === 'teen_girl') {
      const face = renderFaceExpression(mood, { browColor: '#3B2314' });
      return `
        <svg viewBox="0 0 180 150" class="nc-char-portrait-svg mood-${mood}" role="img" aria-label="พี่แพรว วัยรุ่นหญิง">
          <!-- ผมหางม้ายาวด้านหลัง -->
          <path d="M44 68c-8 18-10 38-4 54h16c-4-16-2-32 4-48zM136 68c8 18 10 38 4 54h-16c4-16 2-32-4-48z" fill="#3B2314" stroke="#231208" stroke-width="2"/>
          <!-- โบว์สีม่วงพาสเทลสองข้าง -->
          <circle cx="48" cy="64" r="6" fill="#A78BFA" stroke="#6D28D9" stroke-width="1.8"/>
          <circle cx="132" cy="64" r="6" fill="#A78BFA" stroke="#6D28D9" stroke-width="1.8"/>
          <!-- เสื้อนักเรียนมัธยมปกสีม่วงอ่อน -->
          <path d="M38 150c6-27 22-41 52-41s46 14 52 41z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.6"/>
          <path d="M68 109l22 20 22-20" fill="#EDE9FE" stroke="#8B5CF6" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M84 126l6 5 6-5-3 10h-6z" fill="#8B5CF6"/>
          <!-- คอและหู -->
          <rect x="81" y="96" width="18" height="15" rx="7" fill="#F3CCA8"/>
          <circle cx="52" cy="72" r="7.5" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <circle cx="128" cy="72" r="7.5" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <!-- ใบหน้า -->
          <ellipse cx="90" cy="68" rx="36" ry="38" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2.4"/>
          <!-- ผมหน้าม้าซีทรู -->
          <path d="M52 62c0-26 17-42 38-42s38 16 38 42c-7-11-16-17-26-18l-4 9-8-10-8 10-4-9c-10 1-19 7-26 18z" fill="#3B2314" stroke="#231208" stroke-width="2.2" stroke-linejoin="round"/>
          ${face}
          <!-- มือวางขอบโต๊ะ -->
          <ellipse cx="52" cy="144" rx="13" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <ellipse cx="128" cy="144" rx="13" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
        </svg>
      `;
    }

    if (customerId === 'office') {
      const face = renderFaceExpression(mood, { browColor: '#4A2816' });
      return `
        <svg viewBox="0 0 180 150" class="nc-char-portrait-svg mood-${mood}" role="img" aria-label="คุณน้าฟ้า พนักงานออฟฟิศ">
          <!-- ผมบ๊อบประบ่าด้านหลัง -->
          <path d="M46 60c-3 24-2 42 4 54h80c6-12 7-30 4-54z" fill="#5C3218" stroke="#3B1E0D" stroke-width="2"/>
          <!-- สูทสีฟ้าสดใส + เสื้อเชิ้ตขาว + สายคล้องบัตร -->
          <path d="M36 150c6-28 24-42 54-42s48 14 54 42z" fill="#0284C7" stroke="#0369A1" stroke-width="2.6"/>
          <path d="M72 108l18 32 18-32z" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1.8"/>
          <path d="M78 110l12 24 12-24" fill="none" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"/>
          <rect x="85" y="133" width="10" height="12" rx="2" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
          <!-- คอและหู -->
          <rect x="80" y="96" width="20" height="16" rx="7" fill="#F3CCA8"/>
          <circle cx="52" cy="72" r="7.5" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <circle cx="128" cy="72" r="7.5" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <!-- ใบหน้า -->
          <ellipse cx="90" cy="68" rx="36" ry="38" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2.4"/>
          <!-- ผมแสกข้างเรียบร้อย -->
          <path d="M52 60c1-25 17-40 38-40 22 0 38 15 38 40-10-12-26-18-44-16-14 2-24 8-32 16z" fill="#5C3218" stroke="#3B1E0D" stroke-width="2.2"/>
          ${face}
          <!-- มือวางขอบโต๊ะ -->
          <ellipse cx="52" cy="144" rx="13" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <ellipse cx="128" cy="144" rx="13" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
        </svg>
      `;
    }

    if (customerId === 'pregnant') {
      const face = renderFaceExpression(mood, { browColor: '#5C3218' });
      return `
        <svg viewBox="0 0 180 150" class="nc-char-portrait-svg mood-${mood}" role="img" aria-label="คุณแม่มายด์ หญิงตั้งครรภ์">
          <!-- มวยผมด้านบน + กิ๊บดอกไม้ -->
          <circle cx="90" cy="19" r="14" fill="#6B3E26" stroke="#4A2816" stroke-width="2.2"/>
          <circle cx="103" cy="24" r="5" fill="#F472B6" stroke="#BE185D" stroke-width="1.6"/>
          <!-- ชุดคลุมท้องสีชมพูอบอุ่น + ปกบัวสีครีม -->
          <path d="M35 150c6-28 24-42 55-42s49 14 55 42z" fill="#F472B6" stroke="#BE185D" stroke-width="2.6"/>
          <path d="M68 110c8 10 18 12 22 6 4 6 14 4 22-6-6-4-14-5-22-4-8-1-16 0-22 4z" fill="#FFF1F2" stroke="#F9A8D4" stroke-width="2"/>
          <!-- เข็มกลัดหัวใจดูแลเบบี๋ -->
          <path d="M90 138c-6-5-11-9-11-14a5.5 5.5 0 0 1 11-2 5.5 5.5 0 0 1 11 2c0 5-5 9-11 14z" fill="#FFF1F2" stroke="#BE185D" stroke-width="1.6"/>
          <!-- คอและหู -->
          <rect x="81" y="96" width="18" height="15" rx="7" fill="#F3CCA8"/>
          <circle cx="52" cy="72" r="7.5" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <circle cx="128" cy="72" r="7.5" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <!-- ใบหน้า -->
          <ellipse cx="90" cy="68" rx="36" ry="38" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2.4"/>
          <!-- ผมแสกกลางนุ่มนวล -->
          <path d="M52 62c1-25 17-39 38-39s37 14 38 39c-10-12-22-16-38-16s-28 4-38 16z" fill="#6B3E26" stroke="#4A2816" stroke-width="2.2"/>
          ${face}
          <!-- มือวางขอบโต๊ะ -->
          <ellipse cx="52" cy="144" rx="13" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
          <ellipse cx="128" cy="144" rx="13" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
        </svg>
      `;
    }

    if (customerId === 'worker') {
      const face = renderFaceExpression(mood, { browColor: '#1E293B' });
      return `
        <svg viewBox="0 0 180 150" class="nc-char-portrait-svg mood-${mood}" role="img" aria-label="ลุงเก่ง ช่างก่อสร้าง">
          <!-- เสื้อช่างสีน้ำเงินเข้ม + เสื้อกั๊กสะท้อนแสงสีส้มเหลือง -->
          <path d="M34 150c6-28 24-42 56-42s50 14 56 42z" fill="#1E3A8A" stroke="#1E293B" stroke-width="2.6"/>
          <path d="M54 112h16v38H46zM110 112h16l8 38h-24z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
          <rect x="49" y="132" width="21" height="5" fill="#FEF08A"/>
          <rect x="110" y="132" width="21" height="5" fill="#FEF08A"/>
          <!-- คอและหู -->
          <rect x="79" y="96" width="22" height="16" rx="7" fill="#E3A574"/>
          <circle cx="52" cy="74" r="8" fill="#F0BA8C" stroke="#B97B4C" stroke-width="2"/>
          <circle cx="128" cy="74" r="8" fill="#F0BA8C" stroke="#B97B4C" stroke-width="2"/>
          <!-- ใบหน้า -->
          <ellipse cx="90" cy="70" rx="37" ry="38" fill="#F0BA8C" stroke="#B97B4C" stroke-width="2.4"/>
          <!-- หมวกนิรภัยสีเหลืองสด -->
          <path d="M48 52c2-24 19-38 42-38s40 14 42 38z" fill="#FACC15" stroke="#A16207" stroke-width="2.6"/>
          <rect x="83" y="15" width="14" height="33" rx="5" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.8"/>
          <path d="M42 52h96a4 4 0 0 1 0 8H42a4 4 0 0 1 0-8z" fill="#EAB308" stroke="#A16207" stroke-width="2.2"/>
          ${face}
          <!-- มือวางขอบโต๊ะ -->
          <ellipse cx="52" cy="144" rx="14" ry="8" fill="#F0BA8C" stroke="#B97B4C" stroke-width="2"/>
          <ellipse cx="128" cy="144" rx="14" ry="8" fill="#F0BA8C" stroke="#B97B4C" stroke-width="2"/>
        </svg>
      `;
    }

    /* default: child (น้องมีน ชุดนักเรียนไทยคอปกขาว) */
    const face = renderFaceExpression(mood, { browColor: '#5C320D' });
    return `
      <svg viewBox="0 0 180 150" class="nc-char-portrait-svg mood-${mood}" role="img" aria-label="น้องมีน เด็กกำลังโต">
        <!-- ชุดนักเรียนเสื้อเชิ้ตขาว -->
        <path d="M38 150c6-27 22-41 52-41s46 14 52 41z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.6"/>
        <path d="M72 109l18 16 18-16" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="104" y="128" width="14" height="11" rx="2.5" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.6"/>
        <!-- คอและหู -->
        <rect x="81" y="96" width="18" height="15" rx="7" fill="#F3CCA8"/>
        <circle cx="52" cy="72" r="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
        <circle cx="128" cy="72" r="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
        <!-- ใบหน้า -->
        <ellipse cx="90" cy="68" rx="37" ry="39" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2.4"/>
        <!-- ผมม้าสีน้ำตาลอบอุ่น -->
        <path d="M51 62c0-26 17-42 39-42s39 16 39 42c-6-10-12-15-18-17l-6 7-8-9-11 9-8-8c-10 2-19 7-27 18z" fill="#6B3E26" stroke="#4A2816" stroke-width="2.2" stroke-linejoin="round"/>
        ${face}
        <!-- มือวางขอบโต๊ะ -->
        <ellipse cx="52" cy="144" rx="13" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
        <ellipse cx="128" cy="144" rx="13" ry="8" fill="#FDE1C3" stroke="#CE9B72" stroke-width="2"/>
      </svg>
    `;
  }

  /* ลูกค้า 7 วัย/กิจกรรม (สุ่ม 1 คนต่อรอบการเล่น — ปรับช่วงเป้าหมายให้สมจริงตามมื้ออาหารคนไทยและจัดได้ง่ายขึ้น) */
  const customers = [
    {
      id: 'child',
      name: 'น้องมีน',
      role: 'เด็กกำลังโต (11 ปี)',
      tagline: 'เน้นโปรตีน + เกลือแร่ สร้างกระดูกและกล้ามเนื้อ',
      focusKeys: ['protein', 'mineral'],
      speechHint: 'สวัสดีครับเชฟ! ผมกำลังโต อยากได้มื้อที่มีโปรตีน เกลือแร่ และพลังงานพอดีๆ ครับ',
      theme: 'coral',
      targets: {
        kcal: [420, 680],
        carb: [4, 8],
        protein: [5, 11],
        fat: [2, 5],
        vitamin: [4, 12],
        mineral: [4, 12],
        water: [4, 12]
      },
      svg: renderCustomerSvg('child', 'happy')
    },
    {
      id: 'athlete',
      name: 'พี่ภูมิ',
      role: 'นักกีฬาเยาวชน',
      tagline: 'ต้องการพลังงาน คาร์บ โปรตีน และน้ำสูงกว่าปกติ',
      focusKeys: ['kcal', 'carb', 'water'],
      speechHint: 'ซ้อมวิ่งมาเหนื่อยมากเลยเชฟ! ขอพลังงาน คาร์โบไฮเดรต โปรตีน และน้ำให้ถึงเป้าหน่อยนะ',
      theme: 'amber',
      targets: {
        kcal: [540, 860],
        carb: [6, 12],
        protein: [6, 12],
        fat: [2, 6],
        vitamin: [4, 12],
        mineral: [4, 12],
        water: [5, 12]
      },
      svg: renderCustomerSvg('athlete', 'happy')
    },
    {
      id: 'elderly',
      name: 'คุณตาสมชาย',
      role: 'ผู้สูงอายุ (68 ปี)',
      tagline: 'คุมพลังงานและไขมันต่ำ เน้นโปรตีนย่อยง่าย ผัก ผลไม้ และน้ำ',
      focusKeys: ['protein', 'vitamin', 'water'],
      speechHint: 'ตาขออาหารเบาๆ ไขมันน้อยๆ เน้นโปรตีนย่อยง่าย วิตามิน เกลือแร่ และน้ำนะหลาน',
      theme: 'emerald',
      targets: {
        kcal: [350, 560],
        carb: [3, 7],
        protein: [4, 10],
        fat: [1, 4],
        vitamin: [5, 12],
        mineral: [4, 12],
        water: [5, 12]
      },
      svg: renderCustomerSvg('elderly', 'happy')
    },
    {
      id: 'teen_girl',
      name: 'พี่แพรว',
      role: 'วัยรุ่นหญิง (15 ปี)',
      tagline: 'เน้นโปรตีน เกลือแร่ และวิตามิน พร้อมคุมไขมันให้พอดี',
      focusKeys: ['protein', 'mineral', 'vitamin'],
      speechHint: 'พี่กำลังโตเป็นสาว อยากได้โปรตีน เกลือแร่ และวิตามินครบๆ ไขมันไม่เกินนะเชฟ!',
      theme: 'violet',
      targets: {
        kcal: [400, 640],
        carb: [4, 8],
        protein: [5, 11],
        fat: [2, 4],
        vitamin: [5, 12],
        mineral: [5, 12],
        water: [4, 12]
      },
      svg: renderCustomerSvg('teen_girl', 'happy')
    },
    {
      id: 'office',
      name: 'คุณน้าฟ้า',
      role: 'พนักงานออฟฟิศ (32 ปี)',
      tagline: 'นั่งทำงานหน้าคอม เน้นพลังงานพอเหมาะ ผัก ผลไม้ และน้ำ',
      focusKeys: ['vitamin', 'water', 'protein'],
      speechHint: 'น้านั่งทำงานหน้าคอมทั้งวัน ขอพลังงานพอเหมาะ ไขมันไม่เกิน เน้นผัก ผลไม้ และน้ำนะจ๊ะ',
      theme: 'sky',
      targets: {
        kcal: [380, 580],
        carb: [3, 7],
        protein: [4, 10],
        fat: [1, 4],
        vitamin: [5, 12],
        mineral: [4, 12],
        water: [5, 12]
      },
      svg: renderCustomerSvg('office', 'happy')
    },
    {
      id: 'pregnant',
      name: 'คุณแม่มายด์',
      role: 'หญิงตั้งครรภ์ (29 ปี)',
      tagline: 'บำรุงคุณแม่และลูกน้อย เน้นโปรตีน เกลือแร่ วิตามิน และน้ำ',
      focusKeys: ['protein', 'mineral', 'vitamin'],
      speechHint: 'แม่ต้องบำรุงทั้งแม่และเบบี๋ ขอโปรตีน แคลเซียม เกลือแร่ วิตามิน และน้ำให้ครบนะเชฟ',
      theme: 'pink',
      targets: {
        kcal: [480, 760],
        carb: [5, 9],
        protein: [6, 12],
        fat: [2, 5],
        vitamin: [5, 12],
        mineral: [5, 12],
        water: [5, 12]
      },
      svg: renderCustomerSvg('pregnant', 'happy')
    },
    {
      id: 'worker',
      name: 'ลุงเก่ง',
      role: 'ช่างก่อสร้าง (40 ปี)',
      tagline: 'ใช้แรงงานหนัก ต้องการพลังงาน คาร์บ และโปรตีนสูง',
      focusKeys: ['kcal', 'carb', 'protein'],
      speechHint: 'ลุงทำงานก่อสร้างใช้แรงทั้งวัน ขอพลังงานกับคาร์โบไฮเดรตจัดเต็ม และโปรตีนให้ถึงเป้านะหลาน!',
      theme: 'amber',
      targets: {
        kcal: [560, 900],
        carb: [6, 12],
        protein: [6, 12],
        fat: [2, 6],
        vitamin: [4, 12],
        mineral: [4, 12],
        water: [5, 12]
      },
      svg: renderCustomerSvg('worker', 'happy')
    }
  ];

  /* หมวดหมู่ตัวกรองวัตถุดิบด้านบนกล่องเลือกวัตถุดิบ */
  const ingredientCategories = [
    { id: 'all', label: 'ทั้งหมด' },
    { id: 'carb', label: 'คาร์บ' },
    { id: 'protein', label: 'โปรตีน' },
    { id: 'vegfruit', label: 'ผัก-ผลไม้' },
    { id: 'drinkfat', label: 'นม-น้ำ-ไขมัน' }
  ];

  /* วัตถุดิบแยกชนิด 12 ชนิด (ไม่ใช่เมนูสำเร็จรูป) เพื่อให้เด็กประกอบจานด้วยตัวเอง */
  const ingredients = [
    {
      id: 'rice',
      name: 'ข้าวสวย',
      category: 'carb',
      groupLabel: 'คาร์บ',
      groupTheme: 'amber',
      primaryNutrient: 'carb',
      secondaryNutrients: ['protein'],
      boostTags: ['คาร์บ +4'],
      isDecoy: false,
      values: { kcal: 160, carb: 4, protein: 1, fat: 0, vitamin: 0, mineral: 0, water: 0 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <path d="M12 34c0-10 9-18 20-18s20 8 20 18z" fill="#FFFDF9" stroke="#E2E8F0" stroke-width="2.5"/>
          <circle cx="24" cy="26" r="2.2" fill="#E2E8F0"/><circle cx="32" cy="22" r="2.2" fill="#E2E8F0"/>
          <circle cx="40" cy="27" r="2.2" fill="#E2E8F0"/><circle cx="31" cy="29" r="2" fill="#E2E8F0"/>
          <path d="M9 34h46l-5 15a8 8 0 0 1-7.6 5.5H21.6A8 8 0 0 1 14 49L9 34z" fill="#FB923C" stroke="#C2410C" stroke-width="2.5"/>
          <path d="M16 40h32" stroke="#FED7AA" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: 'bread',
      name: 'ขนมปังโฮลวีต',
      category: 'carb',
      groupLabel: 'คาร์บ',
      groupTheme: 'amber',
      primaryNutrient: 'carb',
      secondaryNutrients: ['protein', 'fat', 'vitamin', 'mineral'],
      boostTags: ['คาร์บ +4'],
      isDecoy: false,
      values: { kcal: 150, carb: 4, protein: 1, fat: 1, vitamin: 1, mineral: 1, water: 0 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <path d="M14 26c0-9 8-14 18-14s18 5 18 14c3 2 4 6 2 10v14a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V36c-2-4-1-8 2-10z" fill="#D97706" stroke="#92400E" stroke-width="2.5"/>
          <path d="M18 28c0-6 6-10 14-10s14 4 14 10v20H18V28z" fill="#FEF3C7"/>
          <circle cx="26" cy="30" r="1.7" fill="#B45309"/><circle cx="36" cy="34" r="1.7" fill="#B45309"/>
          <circle cx="29" cy="40" r="1.7" fill="#B45309"/><circle cx="39" cy="27" r="1.5" fill="#B45309"/>
        </svg>
      `
    },
    {
      id: 'egg',
      name: 'ไข่ต้ม',
      category: 'protein',
      groupLabel: 'โปรตีน',
      groupTheme: 'coral',
      primaryNutrient: 'protein',
      secondaryNutrients: ['fat', 'vitamin', 'mineral'],
      boostTags: ['โปรตีน +3'],
      isDecoy: false,
      values: { kcal: 80, carb: 0, protein: 3, fat: 1, vitamin: 1, mineral: 1, water: 0 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <ellipse cx="32" cy="34" rx="19" ry="23" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
          <circle cx="32" cy="39" r="11" fill="#FBBF24" stroke="#F59E0B" stroke-width="2"/>
          <circle cx="28" cy="35" r="3" fill="#FEF3C7" opacity="0.9"/>
        </svg>
      `
    },
    {
      id: 'chicken',
      name: 'อกไก่ย่าง',
      category: 'protein',
      groupLabel: 'โปรตีน',
      groupTheme: 'coral',
      primaryNutrient: 'protein',
      secondaryNutrients: ['fat', 'mineral'],
      boostTags: ['โปรตีน +4'],
      isDecoy: false,
      values: { kcal: 140, carb: 0, protein: 4, fat: 1, vitamin: 0, mineral: 1, water: 0 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <path d="M14 38c0-13 11-22 25-21 10 1 15 8 13 18-2 11-12 17-24 16-9-1-14-5-14-13z" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
          <path d="M23 26l14 14M31 23l13 13M20 35l11 11" stroke="#92400E" stroke-width="2.8" stroke-linecap="round" opacity="0.65"/>
        </svg>
      `
    },
    {
      id: 'fish',
      name: 'ปลานึ่ง',
      category: 'protein',
      groupLabel: 'โปรตีน+ไขมันดี',
      groupTheme: 'coral',
      primaryNutrient: 'protein',
      secondaryNutrients: ['fat', 'mineral', 'vitamin'],
      boostTags: ['โปรตีน +4', 'ไขมัน +2'],
      isDecoy: false,
      values: { kcal: 130, carb: 0, protein: 4, fat: 2, vitamin: 1, mineral: 2, water: 0 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <path d="M46 32l11-10v20z" fill="#38BDF8" stroke="#0369A1" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M10 32c6-12 20-16 33-9 4 2 6 6 6 9s-2 7-6 9c-13 7-27 3-33-9z" fill="#7DD3FC" stroke="#0369A1" stroke-width="2.5"/>
          <circle cx="20" cy="30" r="2.6" fill="#0F172A"/>
          <path d="M29 25c3 4 3 10 0 14M36 26c2 3 2 9 0 12" fill="none" stroke="#0284C7" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: 'veggie',
      name: 'บรอกโคลี',
      category: 'vegfruit',
      groupLabel: 'วิตามิน+เกลือแร่',
      groupTheme: 'emerald',
      primaryNutrient: 'vitamin',
      secondaryNutrients: ['mineral', 'carb', 'protein', 'water'],
      boostTags: ['วิตามิน +4', 'เกลือแร่ +3'],
      isDecoy: false,
      values: { kcal: 40, carb: 1, protein: 1, fat: 0, vitamin: 4, mineral: 3, water: 1 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <path d="M26 36h12l-2 19a4 4 0 0 1-8 0l-2-19z" fill="#86EFAC" stroke="#15803D" stroke-width="2.5"/>
          <circle cx="21" cy="27" r="10" fill="#22C55E" stroke="#15803D" stroke-width="2.4"/>
          <circle cx="43" cy="27" r="10" fill="#22C55E" stroke="#15803D" stroke-width="2.4"/>
          <circle cx="32" cy="21" r="11" fill="#16A34A" stroke="#15803D" stroke-width="2.4"/>
          <circle cx="28" cy="18" r="2.5" fill="#86EFAC" opacity="0.8"/>
        </svg>
      `
    },
    {
      id: 'fruit',
      name: 'ส้มสด',
      category: 'vegfruit',
      groupLabel: 'วิตามิน',
      groupTheme: 'emerald',
      primaryNutrient: 'vitamin',
      secondaryNutrients: ['water', 'carb', 'mineral'],
      boostTags: ['วิตามิน +4', 'น้ำ +2'],
      isDecoy: false,
      values: { kcal: 60, carb: 1, protein: 0, fat: 0, vitamin: 4, mineral: 1, water: 2 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <circle cx="32" cy="36" r="19" fill="#FB923C" stroke="#C2410C" stroke-width="2.6"/>
          <path d="M32 17v-6" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
          <path d="M32 15c6-6 13-5 15 0-5 4-11 4-15 0z" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
          <circle cx="25" cy="30" r="3" fill="#FED7AA" opacity="0.85"/>
        </svg>
      `
    },
    {
      id: 'milk',
      name: 'นมจืด',
      category: 'drinkfat',
      groupLabel: 'โปรตีน+แคลเซียม',
      groupTheme: 'violet',
      primaryNutrient: 'protein',
      secondaryNutrients: ['mineral', 'fat', 'water', 'carb', 'vitamin'],
      boostTags: ['เกลือแร่ +4', 'โปรตีน +3'],
      isDecoy: false,
      values: { kcal: 120, carb: 1, protein: 3, fat: 2, vitamin: 1, mineral: 4, water: 2 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <path d="M21 20l5-9h12l5 9v33a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4V20z" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.6"/>
          <rect x="21" y="29" width="22" height="15" fill="#38BDF8"/>
          <path d="M21 20h22" stroke="#0284C7" stroke-width="2.2"/>
          <circle cx="32" cy="36.5" r="4" fill="#FFFFFF"/>
        </svg>
      `
    },
    {
      id: 'avocado',
      name: 'อะโวคาโด',
      category: 'drinkfat',
      groupLabel: 'ไขมันดี',
      groupTheme: 'amber',
      primaryNutrient: 'fat',
      secondaryNutrients: ['vitamin', 'carb', 'mineral'],
      boostTags: ['ไขมัน +3', 'วิตามิน +2'],
      isDecoy: false,
      values: { kcal: 100, carb: 1, protein: 0, fat: 3, vitamin: 2, mineral: 1, water: 0 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <path d="M32 10c10 0 18 16 18 28a18 18 0 0 1-36 0c0-12 8-28 18-28z" fill="#15803D" stroke="#14532D" stroke-width="2.5"/>
          <path d="M32 15c7 0 13 13 13 23a13 13 0 0 1-26 0c0-10 6-23 13-23z" fill="#BEF264"/>
          <circle cx="32" cy="39" r="7.5" fill="#92400E" stroke="#78350F" stroke-width="2"/>
          <circle cx="29.5" cy="36.5" r="2" fill="#D97706"/>
        </svg>
      `
    },
    {
      id: 'water',
      name: 'น้ำเปล่า',
      category: 'drinkfat',
      groupLabel: 'น้ำ',
      groupTheme: 'sky',
      primaryNutrient: 'water',
      secondaryNutrients: [],
      boostTags: ['น้ำ +4'],
      isDecoy: false,
      values: { kcal: 0, carb: 0, protein: 0, fat: 0, vitamin: 0, mineral: 0, water: 4 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <path d="M18 14h28l-4 40a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4l-4-40z" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.6"/>
          <path d="M20.5 28c4-2 8 2 11.5 0s7.5-2 11.5 0l-2.5 25a2 2 0 0 1-2 2H25a2 2 0 0 1-2-2l-2.5-25z" fill="#38BDF8"/>
          <circle cx="29" cy="40" r="2.2" fill="#FFFFFF" opacity="0.85"/>
          <circle cx="36" cy="46" r="1.6" fill="#FFFFFF" opacity="0.85"/>
        </svg>
      `
    },
    {
      id: 'fries',
      name: 'เฟรนช์ฟรายส์',
      category: 'carb',
      groupLabel: 'ไขมันสูง',
      groupTheme: 'danger',
      primaryNutrient: 'fat',
      secondaryNutrients: ['carb', 'protein'],
      boostTags: ['ไขมัน +6', 'คาร์บ +4'],
      isDecoy: true,
      values: { kcal: 280, carb: 4, protein: 1, fat: 6, vitamin: 0, mineral: 0, water: 0 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <rect x="20" y="12" width="6" height="24" rx="2" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
          <rect x="29" y="9" width="6" height="27" rx="2" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
          <rect x="38" y="13" width="6" height="23" rx="2" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
          <path d="M15 28h34l-4 26a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4l-4-26z" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5"/>
          <circle cx="32" cy="43" r="5" fill="#FDE047"/>
        </svg>
      `
    },
    {
      id: 'soda',
      name: 'น้ำอัดลม',
      category: 'drinkfat',
      groupLabel: 'น้ำตาลสูง',
      groupTheme: 'danger',
      primaryNutrient: 'carb',
      secondaryNutrients: ['water'],
      boostTags: ['คาร์บ +5'],
      isDecoy: true,
      values: { kcal: 190, carb: 5, protein: 0, fat: 0, vitamin: 0, mineral: 0, water: 1 },
      svg: `
        <svg viewBox="0 0 64 64" class="nc-food-svg" aria-hidden="true">
          <path d="M36 8l6 10" stroke="#F43F5E" stroke-width="3.5" stroke-linecap="round"/>
          <rect x="20" y="18" width="24" height="38" rx="6" fill="#EC4899" stroke="#9D174D" stroke-width="2.6"/>
          <rect x="20" y="30" width="24" height="12" fill="#FFFFFF" opacity="0.9"/>
          <path d="M26 36h12" stroke="#EC4899" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `
    }
  ];

  /* ข้อมูลช่วงที่ 2: ระบบย่อยอาหารแบบสรีระคนจริง (ปาก -> หลอดอาหาร -> กระเพาะอาหาร -> ลำไส้เล็ก) */
  const digestive = {
    speeds: {
      normal: 8000,
      slow: 12000
    },
    /* เส้นทาง SVG จริงใน viewBox="0 0 360 440" ไหลตามสรีระคน: ปาก -> หลอดอาหาร -> กระเพาะตัว J -> ขดลำไส้เล็ก */
    svgPathD:
      'M 118 86 C 138 85, 162 85, 174 92 C 182 97, 180 128, 180 184 C 180 198, 218 194, 224 216 C 229 236, 206 252, 180 250 C 162 248, 156 266, 174 282 C 196 296, 224 294, 222 310 C 220 326, 138 318, 138 334 C 138 350, 222 342, 220 358 C 218 374, 146 368, 148 382 C 150 392, 184 394, 204 392',
    /* จุดแมปเวลา t [0..1] -> สัดส่วนระยะทาง u [0..1] บน SVG path เพื่อให้แต่ละอวัยวะมีจังหวะกดที่พอดี */
    timeToPathMap: [
      { t: 0.0, u: 0.0 },
      { t: 0.24, u: 0.11 }, // ปาก (ชะลอเหมือนกำลังเคี้ยว)
      { t: 0.34, u: 0.23 }, // หลอดอาหาร (กลืนลงอย่างเป็นธรรมชาติ)
      { t: 0.60, u: 0.41 }, // กระเพาะอาหาร (คลุกเคล้าในกระเพาะรูปตัว J)
      { t: 0.67, u: 0.47 }, // ดูโอดินัมรับน้ำดีจากตับ
      { t: 1.0, u: 1.0 }    // ลำไส้เล็กขด
    ],
    /* จุดพิกัดสำรองสำหรับสภาพแวดล้อมที่ไม่มี DOM SVGPathElement (เช่น automated test) */
    trackPoints: [
      { t: 0.0, x: 118, y: 86 },
      { t: 0.14, x: 156, y: 87 },
      { t: 0.24, x: 176, y: 95 },
      { t: 0.34, x: 180, y: 184 },
      { t: 0.48, x: 222, y: 218 },
      { t: 0.60, x: 180, y: 250 },
      { t: 0.68, x: 174, y: 282 },
      { t: 0.78, x: 218, y: 312 },
      { t: 0.88, x: 142, y: 336 },
      { t: 0.95, x: 216, y: 360 },
      { t: 1.0, x: 204, y: 392 }
    ],
    organs: [
      {
        id: 'mouth',
        num: 1,
        label: 'ปาก',
        enLabel: 'Mouth',
        hintText: 'ย่อยคาร์โบไฮเดรต (น้ำลาย / อะไมเลส)',
        tMin: 0.02,
        tMax: 0.23,
        badgeTheme: 'sky',
        iconSvg: `
          <svg viewBox="0 0 36 36" class="nc-callout-icon-svg" aria-hidden="true">
            <circle cx="18" cy="18" r="16" fill="#E0F2FE"/>
            <path d="M9 17c3-5 15-5 18 0-2 7-16 7-18 0z" fill="#FB7185" stroke="#BE123C" stroke-width="1.8"/>
            <path d="M12 16h12" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
            <ellipse cx="18" cy="21" rx="4.5" ry="2.2" fill="#FDA4AF"/>
          </svg>
        `
      },
      {
        id: 'stomach',
        num: 2,
        label: 'กระเพาะอาหาร',
        enLabel: 'Stomach',
        hintText: 'ย่อยโปรตีน (น้ำย่อยกระเพาะ / เปปซิน)',
        tMin: 0.35,
        tMax: 0.59,
        badgeTheme: 'coral',
        iconSvg: `
          <svg viewBox="0 0 36 36" class="nc-callout-icon-svg" aria-hidden="true">
            <circle cx="18" cy="18" r="16" fill="#FFE4E6"/>
            <path d="M16 8v5c0 2 9 1 10 7 1 6-5 9-11 8-4-.6-6-3-5-5 1-2 4-1 5-2 2-1 1-4-1-5" fill="#FB7185" stroke="#BE123C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        `
      },
      {
        id: 'small_intestine',
        num: 3,
        label: 'ลำไส้เล็ก',
        enLabel: 'Small Intestine',
        hintText: 'ย่อยไขมัน & สารอาหาร (น้ำดี + น้ำย่อย)',
        tMin: 0.67,
        tMax: 0.97,
        badgeTheme: 'yellow',
        iconSvg: `
          <svg viewBox="0 0 36 36" class="nc-callout-icon-svg" aria-hidden="true">
            <circle cx="18" cy="18" r="16" fill="#FEF9C3"/>
            <path d="M11 13h14c2 0 2 4 0 4H11c-2 0-2 4 0 4h14c2 0 2 4 0 4H13" fill="none" stroke="#E11D48" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="25" cy="11" r="3" fill="#10B981"/>
          </svg>
        `
      }
    ],
    enzymes: [
      {
        id: 'carb',
        label: 'อะไมเลส',
        subLabel: 'คาร์โบไฮเดรต',
        keyHint: '1',
        theme: 'sky',
        validOrgans: ['mouth', 'small_intestine']
      },
      {
        id: 'protein',
        label: 'เปปซิน',
        subLabel: 'โปรตีน',
        keyHint: '2',
        theme: 'coral',
        validOrgans: ['stomach', 'small_intestine']
      },
      {
        id: 'fat',
        label: 'ลิเปส / น้ำดี',
        subLabel: 'ไขมัน',
        keyHint: '3',
        theme: 'yellow',
        validOrgans: ['small_intestine']
      }
    ],
    bolusArt: {
      carb: `
        <circle r="17" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>
        <path d="M-9 -1c0-6 5-9 9-9s9 3 9 9v6a3 3 0 0 1-3 3H-6a3 3 0 0 1-3-3v-6z" fill="#FBBF24" stroke="#B45309" stroke-width="1.6"/>
        <circle cx="-3" cy="1" r="1.5" fill="#92400E"/><circle cx="3" cy="-2" r="1.5" fill="#92400E"/><circle cx="2" cy="4" r="1.4" fill="#92400E"/>
      `,
      protein: `
        <circle r="17" fill="#FFE4E6" stroke="#F43F5E" stroke-width="3"/>
        <path d="M-9 2c0-7 6-11 12-9 5 1 7 6 5 11-2 5-8 6-13 4-3-1-4-3-4-6z" fill="#FB7185" stroke="#BE123C" stroke-width="1.6"/>
        <path d="M-4 -3l6 6M1 -5l5 5" stroke="#FFE4E6" stroke-width="2" stroke-linecap="round"/>
      `,
      fat: `
        <circle r="17" fill="#FEF9C3" stroke="#EAB308" stroke-width="3"/>
        <path d="M0 -11c5 6 9 10 9 14a9 9 0 0 1-18 0c0-4 4-8 9-14z" fill="#FACC15" stroke="#A16207" stroke-width="1.6"/>
        <circle cx="-3" cy="3" r="2.2" fill="#FEFCE8" opacity="0.9"/>
      `
    },
    boluses: [
      {
        id: 'b_carb_1',
        nutrient: 'carb',
        label: 'คาร์โบไฮเดรต',
        sampleName: 'แป้งจากข้าว',
        primaryNutrient: 'carb',
        secondaryNutrients: ['protein'],
        badgeText: 'C',
        color: '#38BDF8',
        validOrgans: ['mouth', 'small_intestine'],
        okByOrgan: {
          mouth: 'ย่อยคาร์โบไฮเดรตที่ปากสำเร็จ! เอนไซม์อะไมเลสในน้ำลายเริ่มย่อยแป้งทันที',
          small_intestine: 'ย่อยคาร์โบไฮเดรตที่ลำไส้เล็กสำเร็จ! แป้งถูกย่อยจนเป็นน้ำตาลพร้อมดูดซึม'
        },
        missTip: 'คาร์โบไฮเดรตต้องใช้อะไมเลสย่อยที่ "ปาก" หรือ "ลำไส้เล็ก" นะ!'
      },
      {
        id: 'b_prot_1',
        nutrient: 'protein',
        label: 'โปรตีน',
        sampleName: 'โปรตีนจากไข่',
        primaryNutrient: 'protein',
        secondaryNutrients: ['fat', 'vitamin', 'mineral'],
        badgeText: 'P',
        color: '#FB7185',
        validOrgans: ['stomach', 'small_intestine'],
        okByOrgan: {
          stomach: 'ย่อยโปรตีนที่กระเพาะอาหารสำเร็จ! เอนไซม์เปปซินเริ่มย่อยโปรตีนเป็นด่านแรก',
          small_intestine: 'ย่อยโปรตีนที่ลำไส้เล็กสำเร็จ! โปรตีนถูกย่อยจนพร้อมดูดซึม'
        },
        missTip: 'โปรตีนยังไม่ย่อยที่ปาก ต้องใช้เปปซินที่ "กระเพาะอาหาร" หรือ "ลำไส้เล็ก" นะ!'
      },
      {
        id: 'b_fat_1',
        nutrient: 'fat',
        label: 'ไขมัน',
        sampleName: 'หยดไขมันดี',
        primaryNutrient: 'fat',
        secondaryNutrients: ['vitamin', 'carb', 'mineral'],
        badgeText: 'F',
        color: '#FACC15',
        validOrgans: ['small_intestine'],
        okByOrgan: {
          small_intestine: 'ย่อยไขมันที่ลำไส้เล็กสำเร็จ! น้ำดีจากตับช่วยแตกตัวไขมันแล้วลิเปสย่อยต่อจนหมด'
        },
        missTip: 'ไขมันย่อยได้เฉพาะที่ "ลำไส้เล็ก" โดยใช้น้ำดีช่วยแตกตัว + ลิเปสนะ!'
      },
      {
        id: 'b_carb_2',
        nutrient: 'carb',
        label: 'คาร์โบไฮเดรต',
        sampleName: 'แป้งขนมปัง',
        primaryNutrient: 'carb',
        secondaryNutrients: ['protein', 'fat', 'mineral'],
        badgeText: 'C',
        color: '#38BDF8',
        validOrgans: ['mouth', 'small_intestine'],
        okByOrgan: {
          mouth: 'ย่อยแป้งขนมปังที่ปากสำเร็จ! เคี้ยวนานๆ จะหวานเพราะอะไมเลสทำงาน',
          small_intestine: 'ย่อยคาร์โบไฮเดรตที่ลำไส้เล็กสำเร็จ! ย่อยสมบูรณ์พร้อมใช้งาน'
        },
        missTip: 'แป้งขนมปังคือคาร์โบไฮเดรต ต้องกด "อะไมเลส" ที่ปากหรือลำไส้เล็กนะ!'
      },
      {
        id: 'b_prot_2',
        nutrient: 'protein',
        label: 'โปรตีน',
        sampleName: 'โปรตีนเนื้อปลา',
        primaryNutrient: 'protein',
        secondaryNutrients: ['fat', 'mineral', 'vitamin'],
        badgeText: 'P',
        color: '#FB7185',
        validOrgans: ['stomach', 'small_intestine'],
        okByOrgan: {
          stomach: 'ย่อยโปรตีนเนื้อปลาที่กระเพาะอาหารสำเร็จ! เปปซินทำงานแม่นมาก',
          small_intestine: 'ย่อยโปรตีนที่ลำไส้เล็กสำเร็จ! กลายเป็นกรดอะมิโนพร้อมดูดซึม'
        },
        missTip: 'โปรตีนเนื้อปลาต้องกด "เปปซิน" ตอนผ่านกระเพาะอาหารหรือลำไส้เล็ก!'
      },
      {
        id: 'b_fat_2',
        nutrient: 'fat',
        label: 'ไขมัน',
        sampleName: 'ไขมันจากอาหาร',
        primaryNutrient: 'fat',
        secondaryNutrients: ['protein', 'mineral'],
        badgeText: 'F',
        color: '#FACC15',
        validOrgans: ['small_intestine'],
        okByOrgan: {
          small_intestine: 'ย่อยไขมันที่ลำไส้เล็กสำเร็จ! น้ำดีกับลิเปสทำงานร่วมกันเป๊ะเลย'
        },
        missTip: 'ไขมันไม่ย่อยที่ปากหรือกระเพาะ ต้องรอปล่อย "ลิเปส/น้ำดี" ที่ลำไส้เล็กเท่านั้น!'
      }
    ]
  };

  return {
    MAX_PLATE_ITEMS,
    nutrients,
    customers,
    renderCustomerSvg,
    ingredientCategories,
    ingredients,
    digestive
  };
})();
