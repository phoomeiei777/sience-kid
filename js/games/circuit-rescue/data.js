/* ข้อมูลเกม ป.6 หน่วยที่ 6: ช่างไฟจิ๋ว กู้เมืองมืด (Circuit Rescue)
 * ครอบคลุม 3 ช่วงตามหลักสูตร ป.6:
 *   1. แรงไฟฟ้า / ไฟฟ้าสถิต (ถูลูกโป่งดูดกระดาษ + แรงดูด-ผลักประจุ)
 *   2. บอร์ดต่อวงจรไฟฟ้า (วงจรปิด & ตัวนำ/ฉนวน + ถ่านอนุกรม + หลอดไฟขนาน & จำลองหลอดขาด)
 *   3. บ้านนักสืบค่าไฟ 4 ห้อง (ประหยัดไฟ + ความปลอดภัยไฟฟ้า + มิเตอร์เรียลไทม์)
 * แยกไฟล์ข้อมูลและงาน SVG เฉพาะหน่วยนี้ทั้งหมดเพื่อลด conflict กับหน่วยอื่น
 */
window.SCIENCE_DATA = window.SCIENCE_DATA || {};

window.SCIENCE_DATA.circuitRescue = (function () {
  /* ==================== ช่วงที่ 1: แล็บแรงไฟฟ้า / ไฟฟ้าสถิต ==================== */
  const staticLab = {
    chargeGoal: 5,
    pairs: [
      {
        id: 'minus_minus',
        leftCharge: '-',
        rightCharge: '-',
        answer: 'repel',
        leftLabel: 'ลูกโป่งประจุลบ (−)',
        rightLabel: 'ลูกโป่งประจุลบ (−)',
        leftColor: '#38BDF8',
        rightColor: '#0EA5E9',
        rightShape: 'balloon',
        fact: 'ประจุไฟฟ้าชนิดเดียวกัน (− กับ −) จะเกิดแรงผลักออกจากกัน!'
      },
      {
        id: 'plus_plus',
        leftCharge: '+',
        rightCharge: '+',
        answer: 'repel',
        leftLabel: 'ลูกโป่งประจุบวก (+)',
        rightLabel: 'ลูกโป่งประจุบวก (+)',
        leftColor: '#FB7185',
        rightColor: '#F97316',
        rightShape: 'balloon',
        fact: 'ประจุไฟฟ้าชนิดเดียวกัน (+ กับ +) จะเกิดแรงผลักออกจากกัน!'
      },
      {
        id: 'plus_minus',
        leftCharge: '+',
        rightCharge: '-',
        answer: 'attract',
        leftLabel: 'ลูกโป่งประจุบวก (+)',
        rightLabel: 'ลูกโป่งประจุลบ (−)',
        leftColor: '#FB7185',
        rightColor: '#38BDF8',
        rightShape: 'balloon',
        fact: 'ประจุไฟฟ้าต่างชนิดกัน (+ กับ −) จะเกิดแรงดึงดูดเข้าหากัน!'
      },
      {
        id: 'minus_neutral',
        leftCharge: '-',
        rightCharge: '0',
        answer: 'attract',
        leftLabel: 'ลูกโป่งประจุลบ (−)',
        rightLabel: 'เศษกระดาษ (เป็นกลาง)',
        leftColor: '#38BDF8',
        rightColor: '#FDE68A',
        rightShape: 'paper',
        fact: 'วัตถุที่มีประจุไฟฟ้าสามารถเหนี่ยวนำและดึงดูดวัตถุที่เป็นกลางได้!'
      }
    ]
  };

  /* ==================== ช่วงที่ 2: อุปกรณ์และภารกิจบอร์ดต่อวงจร ==================== */
  function renderComponentSvg(partId, opts = {}) {
    if (partId === 'battery') {
      const rev = Boolean(opts.reversed);
      /* normal: ซ้าย (-) ขวา (+); reversed: ซ้าย (+) ขวา (-) */
      return rev
        ? `
        <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
          <rect x="6" y="16" width="8" height="14" rx="3" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
          <rect x="14" y="8" width="66" height="30" rx="8" fill="#1E293B" stroke="#F8FAFC" stroke-width="2.4"/>
          <rect x="16" y="10" width="24" height="26" rx="6" fill="#EF4444"/>
          <rect x="40" y="10" width="38" height="26" rx="5" fill="#0EA5E9"/>
          <path d="M24 23h10M29 18v10" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
          <path d="M55 23h10" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `
        : `
        <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
          <rect x="74" y="16" width="8" height="14" rx="3" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
          <rect x="8" y="8" width="66" height="30" rx="8" fill="#1E293B" stroke="#F8FAFC" stroke-width="2.4"/>
          <rect x="10" y="10" width="38" height="26" rx="5" fill="#0EA5E9"/>
          <rect x="48" y="10" width="24" height="26" rx="6" fill="#EF4444"/>
          <path d="M23 23h10" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
          <path d="M55 23h10M60 18v10" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (partId === 'switch_part') {
      const closed = Boolean(opts.closed);
      return `
        <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
          <rect x="8" y="28" width="72" height="12" rx="6" fill="#334155" stroke="#CBD5E1" stroke-width="2"/>
          <circle cx="22" cy="28" r="6" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="66" cy="28" r="6" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2"/>
          ${
            closed
              ? `<path d="M22 28h44" stroke="#4ADE80" stroke-width="5" stroke-linecap="round"/>
                 <circle cx="44" cy="28" r="4.5" fill="#DCFCE7"/>`
              : `<path d="M22 28L60 10" stroke="#FB7185" stroke-width="5" stroke-linecap="round"/>
                 <circle cx="60" cy="10" r="4.5" fill="#FFE4E6"/>`
          }
        </svg>
      `;
    }

    if (partId === 'bulb') {
      const level = opts.level || 0; // 0 | 1 | 2 | 'broken'
      const isBroken = level === 'broken';
      const fill = isBroken ? '#475569' : level === 2 ? '#FEF08A' : level === 1 ? '#FDE68A' : '#E2E8F0';
      const stroke = isBroken ? '#94A3B8' : level >= 1 ? '#F59E0B' : '#64748B';
      return `
        <svg viewBox="0 0 64 64" class="cr-part-svg" aria-hidden="true">
          ${
            level === 2
              ? `<g stroke="#FDE047" stroke-width="3" stroke-linecap="round">
                   <path d="M32 3v6M10 12l5 4M54 12l-5 4M4 30h6M54 30h6"/>
                 </g>`
              : level === 1
              ? `<g stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round" opacity="0.8">
                   <path d="M32 5v4M13 15l3 3M51 15l-3 3"/>
                 </g>`
              : ''
          }
          <path d="M22 40c-5-4-8-9.5-8-15.5a18 18 0 1 1 36 0c0 6-3 11.5-8 15.5-1.5 1.4-2 3-2 5H24c0-2-.5-3.6-2-5z" fill="${fill}" stroke="${stroke}" stroke-width="2.6"/>
          ${
            isBroken
              ? `<path d="M23 18l8 8-6 6 9 6" fill="none" stroke="#F87171" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                 <path d="M26 42l3-8M38 42l-3-8" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>`
              : `<path d="M26 42v-9l4-4 4 4v9" fill="none" stroke="${level >= 1 ? '#D97706' : '#64748B'}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
          }
          <rect x="24" y="45" width="16" height="6" rx="2" fill="#94A3B8" stroke="#475569" stroke-width="1.8"/>
          <rect x="26" y="51" width="12" height="5" rx="2.5" fill="#64748B"/>
        </svg>
      `;
    }

    if (partId === 'wire') {
      return `
        <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
          <path d="M10 23c14-14 26 14 40 0 10-10 18-6 28 0" fill="none" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>
          <path d="M10 23c14-14 26 14 40 0 10-10 18-6 28 0" fill="none" stroke="#FEF08A" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="10" cy="23" r="5" fill="#FDE047" stroke="#B45309" stroke-width="2"/>
          <circle cx="78" cy="23" r="5" fill="#FDE047" stroke="#B45309" stroke-width="2"/>
        </svg>
      `;
    }

    if (partId === 'copper') {
      return `
        <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
          <rect x="10" y="16" width="68" height="14" rx="7" fill="#EA580C" stroke="#FED7AA" stroke-width="2.2"/>
          <path d="M16 20h56" stroke="#FDBA74" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="12" cy="23" r="4.5" fill="#FDE047" stroke="#9A3412" stroke-width="1.8"/>
          <circle cx="76" cy="23" r="4.5" fill="#FDE047" stroke="#9A3412" stroke-width="1.8"/>
        </svg>
      `;
    }

    if (partId === 'nail') {
      return `
        <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
          <rect x="10" y="11" width="10" height="24" rx="3.5" fill="#94A3B8" stroke="#475569" stroke-width="2"/>
          <polygon points="20,18 70,18 80,23 70,28 20,28" fill="#CBD5E1" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
          <path d="M24 21h42" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (partId === 'graphite') {
      return `
        <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
          <polygon points="10,23 22,16 74,16 74,30 22,30" fill="#FDE047" stroke="#A16207" stroke-width="2"/>
          <polygon points="10,23 22,16 22,30" fill="#FDE68A" stroke="#A16207" stroke-width="1.8"/>
          <polygon points="10,23 15,20 15,26" fill="#1E293B"/>
          <rect x="24" y="21" width="54" height="4" rx="2" fill="#334155"/>
          <circle cx="77" cy="23" r="3" fill="#1E293B"/>
        </svg>
      `;
    }

    if (partId === 'wood') {
      return `
        <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
          <rect x="10" y="14" width="68" height="18" rx="6" fill="#D97706" stroke="#78350F" stroke-width="2.2"/>
          <path d="M18 20c14-3 26 3 44-1M22 27c16 2 28-3 46 0" fill="none" stroke="#92400E" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (partId === 'broken_bulb') {
      return renderComponentSvg('bulb', { level: 'broken' });
    }

    if (partId === 'eraser') {
      return `
        <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
          <rect x="14" y="11" width="60" height="24" rx="6" fill="#FDA4AF" stroke="#BE123C" stroke-width="2.2"/>
          <rect x="14" y="11" width="24" height="24" rx="5" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.2"/>
          <path d="M44 19h22M44 26h14" stroke="#FFF1F2" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
      `;
    }

    /* ruler (ไม้บรรทัดพลาสติก) */
    return `
      <svg viewBox="0 0 88 46" class="cr-part-svg" aria-hidden="true">
        <rect x="10" y="13" width="68" height="20" rx="4" fill="#A7F3D0" stroke="#047857" stroke-width="2.2"/>
        <path d="M20 13v8M28 13v5M36 13v8M44 13v5M52 13v8M60 13v5M68 13v8" stroke="#047857" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  }

  const circuitParts = {
    battery: {
      id: 'battery',
      name: 'ถ่านไฟฉาย 1.5V',
      shortName: 'ถ่านไฟฉาย',
      tag: 'แหล่งกำเนิดไฟ',
      tone: 'amber',
      isConductor: true
    },
    switch_part: {
      id: 'switch_part',
      name: 'สวิตช์ไฟ',
      shortName: 'สวิตช์ไฟ',
      tag: 'เปิด-ปิดวงจร',
      tone: 'sky',
      isConductor: true
    },
    bulb: {
      id: 'bulb',
      name: 'หลอดไฟ',
      shortName: 'หลอดไฟ',
      tag: 'เครื่องใช้ไฟฟ้า',
      tone: 'yellow',
      isConductor: true
    },
    wire: {
      id: 'wire',
      name: 'สายไฟเชื่อม',
      shortName: 'สายไฟ',
      tag: 'ทางเดินกระแสไฟ',
      tone: 'amber',
      isConductor: true
    },
    copper: {
      id: 'copper',
      name: 'ลวดทองแดง',
      shortName: 'ลวดทองแดง',
      tag: 'วัสดุทดสอบ',
      tone: 'coral',
      isConductor: true,
      isTestMaterial: true
    },
    graphite: {
      id: 'graphite',
      name: 'ไส้ดินสอแกรไฟต์',
      shortName: 'ไส้ดินสอ',
      tag: 'วัสดุทดสอบ',
      tone: 'slate',
      isConductor: true,
      isTestMaterial: true
    },
    nail: {
      id: 'nail',
      name: 'ตะปูเหล็ก',
      shortName: 'ตะปูเหล็ก',
      tag: 'วัสดุทดสอบ',
      tone: 'slate',
      isConductor: true,
      isTestMaterial: true
    },
    eraser: {
      id: 'eraser',
      name: 'ยางลบ',
      shortName: 'ยางลบ',
      tag: 'วัสดุทดสอบ',
      tone: 'pink',
      isConductor: false,
      isTestMaterial: true
    },
    ruler: {
      id: 'ruler',
      name: 'ไม้บรรทัดพลาสติก',
      shortName: 'ไม้บรรทัด',
      tag: 'วัสดุทดสอบ',
      tone: 'emerald',
      isConductor: false,
      isTestMaterial: true
    },
    wood: {
      id: 'wood',
      name: 'แท่งไม้แห้ง',
      shortName: 'แท่งไม้แห้ง',
      tag: 'วัสดุทดสอบ',
      tone: 'amber',
      isConductor: false,
      isTestMaterial: true
    },
    broken_bulb: {
      id: 'broken_bulb',
      name: 'หลอดไส้ขาด',
      shortName: 'หลอดไส้ขาด',
      tag: 'ชำรุด!',
      tone: 'pink',
      isConductor: false,
      isBroken: true
    }
  };

  const circuitMissions = [
    {
      id: 'closed_conductor',
      stepLabel: 'ภารกิจ 1/4',
      title: 'วงจรปิด & ตัวนำไฟฟ้า (ระวังลัดวงจร!)',
      goal: 'เลือกวาง ถ่านไฟฉาย + หลอดไฟ + สวิตช์ + วัสดุที่นำไฟฟ้า ลงใน 4 ช่องให้ครบ แล้วสับสวิตช์เปิด (ON)',
      hint: 'ต้องมีหลอดไฟคั่นในวงจรเพื่อไม่ให้ลัดวงจร ส่วนตัวนำไฟฟ้าคือ ลวดทองแดง ตะปูเหล็ก และไส้ดินสอแกรไฟต์!',
      tray: ['battery', 'bulb', 'switch_part', 'copper', 'graphite', 'nail', 'eraser', 'ruler', 'wood'],
      slots: [
        { id: 'top_left', label: 'ช่องที่ 1', accepts: ['battery', 'bulb', 'switch_part', 'copper', 'graphite', 'nail', 'eraser', 'ruler', 'wood'], x: 175, y: 82 },
        { id: 'top_right', label: 'ช่องที่ 2', accepts: ['battery', 'bulb', 'switch_part', 'copper', 'graphite', 'nail', 'eraser', 'ruler', 'wood'], x: 465, y: 82 },
        { id: 'bottom_left', label: 'ช่องที่ 3', accepts: ['battery', 'bulb', 'switch_part', 'copper', 'graphite', 'nail', 'eraser', 'ruler', 'wood'], x: 175, y: 245 },
        { id: 'bottom_right', label: 'ช่องที่ 4', accepts: ['battery', 'bulb', 'switch_part', 'copper', 'graphite', 'nail', 'eraser', 'ruler', 'wood'], x: 465, y: 245 }
      ]
    },
    {
      id: 'series_battery',
      stepLabel: 'ภารกิจ 2/4',
      title: 'ต่อถ่านอนุกรม 2 ก้อน + กันลัดวงจร',
      goal: 'วางหลอดไฟและต่อถ่าน 2 ก้อนเรียงขั้ว (+ ต่อ −) ให้สว่างจ้า 100% (ระวัง! ลืมหลอดไฟจะลัดวงจร)',
      hint: 'วางหลอดไฟ 1 ดวง + ถ่าน 2 ก้อน แล้วกดปุ่ม "กลับขั้ว" ให้ลูกศรขั้ว (− → +) เรียงไปทางเดียวกันทั้ง 2 ก้อน',
      tray: ['battery', 'bulb', 'wire'],
      slots: [
        { id: 'top_load', label: 'ช่องด้านบน', accepts: ['battery', 'bulb', 'wire'], x: 320, y: 84 },
        { id: 'bat1', label: 'ช่องล่างซ้าย', accepts: ['battery', 'bulb', 'wire'], x: 200, y: 245 },
        { id: 'bat2', label: 'ช่องล่างขวา', accepts: ['battery', 'bulb', 'wire'], x: 440, y: 245 }
      ]
    },
    {
      id: 'parallel_house',
      stepLabel: 'ภารกิจ 3/4',
      title: 'เลือกเดินสาย: อนุกรม vs ขนาน + จำลองหลอดขาด',
      goal: 'วางหลอดไฟ 2 ห้อง เลือกรูปแบบการเดินสายที่ถูกต้อง แล้วกด "จำลองหลอดขาด!" ให้ห้องที่ 2 ยังสว่างอยู่!',
      hint: 'แบบอนุกรมมีทางเดินไฟเส้นเดียว (ขาด 1 หลอดดับทั้งบ้าน) ต้องสลับเป็น "เดินสายแบบขนาน" แล้วค่อยจำลองหลอดขาด!',
      tray: ['bulb', 'wire'],
      slots: [
        { id: 'bulb_living', label: 'ห้อง 1: ห้องนั่งเล่น', accepts: ['bulb', 'wire'], x: 320, y: 74 },
        { id: 'bulb_bed', label: 'ห้อง 2: ห้องนอน', accepts: ['bulb', 'wire'], x: 320, y: 168 }
      ]
    },
    {
      id: 'debug_city',
      stepLabel: 'ภารกิจ 4/4',
      title: 'ซ่อมวงจรเมืองมืดที่พัง (หาจุดเสีย 3 จุด!)',
      goal: 'วงจรบ้าน 2 ห้องนี้ไฟดับเพราะมีจุดเสียซ่อนอยู่ 3 จุด! ไล่ตรวจสอบ ซ่อมให้ครบ และสับสวิตช์หลัก ON เพื่อกู้เมือง',
      hint: 'ตรวจครบ 3 จุด: (1) กด "กลับขั้ว" ถ่านก้อนขวา, (2) เปลี่ยนยางลบตรงสายหลักเป็นตัวนำไฟฟ้า, (3) เปลี่ยนหลอดไส้ขาดห้อง 1 เป็นหลอดใหม่ แล้วสับสวิตช์ ON!',
      tray: ['bulb', 'copper', 'graphite', 'eraser', 'wood'],
      slots: [
        { id: 'bulb_living', label: 'ห้อง 1: ห้องนั่งเล่น', accepts: ['bulb', 'copper', 'graphite', 'eraser', 'wood'], x: 320, y: 74 },
        { id: 'bulb_bed', label: 'ห้อง 2: ห้องนอน', accepts: ['bulb', 'copper', 'graphite', 'eraser', 'wood'], x: 320, y: 168 },
        { id: 'feeder', label: 'จุดเชื่อมสายหลัก', accepts: ['bulb', 'copper', 'graphite', 'eraser', 'wood'], x: 108, y: 168 },
        { id: 'bat1', label: 'ถ่านสถานี 1', accepts: ['battery'], locked: true, x: 226, y: 248 },
        { id: 'bat2', label: 'ถ่านสถานี 2', accepts: ['battery'], locked: true, x: 414, y: 248 }
      ]
    }
  ];

  /* ==================== ช่วงที่ 3: บ้านนักสืบค่าไฟ 4 ห้อง ==================== */
  const houseStage = {
    startMeter: 12,
    maxMeter: 100,
    fixDrop: 8,
    speeds: {
      normal: 1.0,
      slow: 0.55
    },
    rooms: [
      { id: 'living', name: 'ห้องนั่งเล่น', tone: 'sky' },
      { id: 'bedroom', name: 'ห้องนอน', tone: 'violet' },
      { id: 'kitchen', name: 'ห้องครัว', tone: 'amber' },
      { id: 'study', name: 'ห้องทำงาน', tone: 'emerald' }
    ],
    hotspots: [
      {
        id: 'tv_idle',
        room: 'living',
        isIssue: true,
        kind: 'waste',
        load: 2.3,
        name: 'ทีวีเปิดทิ้งไว้',
        statusBad: 'ไม่มีคนดู!',
        statusFixed: 'ปิดแล้ว',
        fixTitle: 'ปิดทีวีเมื่อไม่มีคนดู!',
        fixTip: 'ช่วยลดค่าไฟและถนอมอายุการใช้งานเครื่องใช้ไฟฟ้า'
      },
      {
        id: 'frayed_cord',
        room: 'living',
        isIssue: true,
        kind: 'hazard',
        load: 2.9,
        name: 'สายไฟฉนวนขาด',
        statusBad: 'ไฟแลบอันตราย!',
        statusFixed: 'ถอดปลั๊กแล้ว',
        fixTitle: 'ถอดปลั๊กสายไฟที่ชำรุดทันที!',
        fixTip: 'สายไฟเปลือยเสี่ยงไฟดูดและไฟฟ้าลัดวงจร ห้ามใช้งานต่อ'
      },
      {
        id: 'ac_window',
        room: 'bedroom',
        isIssue: true,
        kind: 'waste',
        load: 2.7,
        name: 'แอร์ + หน้าต่างเปิด',
        statusBad: 'ความเย็นรั่ว!',
        statusFixed: 'ปิดหน้าต่างแล้ว',
        fixTitle: 'ปิดหน้าต่างขณะเปิดเครื่องปรับอากาศ!',
        fixTip: 'ช่วยไม่ให้แอร์ทำงานหนักเกินไปและประหยัดไฟได้มาก'
      },
      {
        id: 'study_lamp',
        room: 'bedroom',
        isIssue: false,
        kind: 'safe',
        load: 0,
        name: 'โคมไฟอ่านหนังสือ',
        statusBad: 'กำลังใช้งาน',
        statusFixed: 'ปกติปลอดภัย',
        safeTip: 'น้องกำลังเปิดโคมไฟอ่านหนังสืออย่างเหมาะสมและปลอดภัย จุดนี้ปกติจ้า!'
      },
      {
        id: 'fridge_open',
        room: 'kitchen',
        isIssue: true,
        kind: 'waste',
        load: 2.4,
        name: 'ตู้เย็นเปิดแง้มไว้',
        statusBad: 'เย็นรั่วไหล!',
        statusFixed: 'ปิดสนิทแล้ว',
        fixTitle: 'ปิดประตูตู้เย็นให้สนิททุกครั้ง!',
        fixTip: 'ลดการสูญเสียความเย็นและป้องกันคอมเพรสเซอร์ทำงานหนัก'
      },
      {
        id: 'wet_hand',
        room: 'kitchen',
        isIssue: true,
        kind: 'hazard',
        load: 3.1,
        name: 'มือเปียกจับปลั๊ก',
        statusBad: 'เสี่ยงไฟดูด!',
        statusFixed: 'เช็ดมือแห้งแล้ว',
        fixTitle: 'เช็ดมือให้แห้งก่อนจับปลั๊กไฟ!',
        fixTip: 'น้ำเป็นตัวนำไฟฟ้า มือเปียกสัมผัสปลั๊กเสี่ยงถูกไฟฟ้าดูดรุนแรง'
      },
      {
        id: 'overload_strip',
        room: 'study',
        isIssue: true,
        kind: 'hazard',
        load: 3.3,
        name: 'ปลั๊กพ่วงโหลดเกิน',
        statusBad: 'เสียบ 4 เครื่อง!',
        statusFixed: 'แยกปลั๊กแล้ว',
        fixTitle: 'ถอดเครื่องใช้ไฟฟ้ารวมปลั๊กพ่วงออก!',
        fixTip: 'เสียบหลายเครื่องกำลังไฟสูงในปลั๊กเดียวเสี่ยงสายร้อนและเพลิงไหม้'
      },
      {
        id: 'unplugged_fan',
        room: 'study',
        isIssue: false,
        kind: 'safe',
        load: 0,
        name: 'พัดลมถอดปลั๊กแล้ว',
        statusBad: 'เก็บเรียบร้อย',
        statusFixed: 'ปกติปลอดภัย',
        safeTip: 'ถอดปลั๊กพัดลมเมื่อเลิกใช้เรียบร้อยแล้ว ปลอดภัยและประหยัดไฟ จุดนี้ปกติจ้า!'
      }
    ]
  };

  function renderHotspotSvg(id, fixed) {
    if (id === 'tv_idle') {
      return `
        <svg viewBox="0 0 72 56" class="cr-hs-svg" aria-hidden="true">
          <rect x="8" y="6" width="56" height="36" rx="7" fill="#1E293B" stroke="#475569" stroke-width="2.4"/>
          <rect x="13" y="11" width="46" height="26" rx="4" fill="${fixed ? '#334155' : '#38BDF8'}"/>
          ${
            fixed
              ? `<circle cx="36" cy="24" r="3.5" fill="#64748B"/>`
              : `<path d="M18 30l9-10 8 7 10-12 9 15z" fill="#FEF08A" opacity="0.9"/>
                 <circle cx="52" cy="16" r="3" fill="#FFFFFF"/>`
          }
          <path d="M28 42h16M36 42v6M24 48h24" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `;
    }

    if (id === 'frayed_cord') {
      return `
        <svg viewBox="0 0 72 56" class="cr-hs-svg" aria-hidden="true">
          <path d="M8 34c10-14 20 12 30 0 10-12 18 4 26-2" fill="none" stroke="${fixed ? '#94A3B8' : '#334155'}" stroke-width="6" stroke-linecap="round"/>
          ${
            fixed
              ? `<rect x="28" y="22" width="16" height="14" rx="4" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
                 <path d="M32 29l3 3 5-6" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
              : `<path d="M31 28l8 4M32 35l7-5" stroke="#EA580C" stroke-width="2.4" stroke-linecap="round"/>
                 <polygon points="36,8 32,20 38,20 35,30 45,17 39,17" fill="#FACC15" stroke="#DC2626" stroke-width="1.6" stroke-linejoin="round"/>`
          }
        </svg>
      `;
    }

    if (id === 'ac_window') {
      return `
        <svg viewBox="0 0 72 56" class="cr-hs-svg" aria-hidden="true">
          <rect x="6" y="6" width="32" height="16" rx="5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
          <path d="M11 17h22" stroke="#0EA5E9" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="42" y="14" width="24" height="32" rx="4" fill="${fixed ? '#BAE6FD' : '#FEF3C7'}" stroke="#0369A1" stroke-width="2.2"/>
          <path d="M54 14v32M42 30h24" stroke="#0369A1" stroke-width="1.8"/>
          ${
            fixed
              ? `<path d="M15 26c3 4 7 4 10 0" fill="none" stroke="#38BDF8" stroke-width="2.4" stroke-linecap="round"/>`
              : `<path d="M18 24c8 6 18 4 28 8M15 32c10 5 20 3 31 8" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="4 3" stroke-linecap="round"/>
                 <path d="M46 18l16-6v36l-16-4z" fill="#7DD3FC" opacity="0.45"/>`
          }
        </svg>
      `;
    }

    if (id === 'study_lamp') {
      return `
        <svg viewBox="0 0 72 56" class="cr-hs-svg" aria-hidden="true">
          <path d="M16 46h40" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
          <rect x="34" y="34" width="20" height="10" rx="2.5" fill="#FFFFFF" stroke="#64748B" stroke-width="2"/>
          <path d="M44 34v10" stroke="#94A3B8" stroke-width="1.8"/>
          <path d="M22 44V26l10-10" fill="none" stroke="#475569" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M27 12l12 6-5 8-12-6z" fill="#38BDF8" stroke="#0369A1" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="34,24 50,36 28,36" fill="#FEF08A" opacity="0.55"/>
        </svg>
      `;
    }

    if (id === 'fridge_open') {
      return `
        <svg viewBox="0 0 72 56" class="cr-hs-svg" aria-hidden="true">
          <rect x="16" y="6" width="28" height="44" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.4"/>
          <path d="M16 22h28" stroke="#0284C7" stroke-width="2"/>
          ${
            fixed
              ? `<path d="M38 14v4M38 28v10" stroke="#0369A1" stroke-width="2.6" stroke-linecap="round"/>`
              : `<polygon points="44,8 60,12 60,48 44,50" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.2" stroke-linejoin="round"/>
                 <path d="M48 26c6-2 10 2 14 0M48 35c6-2 10 2 14 0" fill="none" stroke="#38BDF8" stroke-width="2.4" stroke-linecap="round"/>`
          }
        </svg>
      `;
    }

    if (id === 'wet_hand') {
      return `
        <svg viewBox="0 0 72 56" class="cr-hs-svg" aria-hidden="true">
          <rect x="44" y="12" width="20" height="28" rx="4" fill="#FFFFFF" stroke="#64748B" stroke-width="2.2"/>
          <circle cx="51" cy="24" r="2.2" fill="#1E293B"/><circle cx="57" cy="24" r="2.2" fill="#1E293B"/>
          <path d="M14 32c0-7 5-12 12-12h8a3 3 0 0 1 0 6h-5v12h-9a6 6 0 0 1-6-6z" fill="#FDE1C3" stroke="#C88B5D" stroke-width="2"/>
          ${
            fixed
              ? `<rect x="10" y="34" width="24" height="12" rx="4" fill="#4ADE80" stroke="#15803D" stroke-width="2"/>`
              : `<path d="M22 10c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.8"/>
                 <path d="M35 16c2 3 4 5 4 7a4 4 0 0 1-8 0c0-2 2-4 4-7z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.6"/>
                 <polygon points="44,10 38,20 43,20 40,28 49,17 44,17" fill="#FACC15" stroke="#DC2626" stroke-width="1.4"/>`
          }
        </svg>
      `;
    }

    if (id === 'overload_strip') {
      return `
        <svg viewBox="0 0 72 56" class="cr-hs-svg" aria-hidden="true">
          <rect x="8" y="32" width="56" height="16" rx="6" fill="#FFFFFF" stroke="#475569" stroke-width="2.4"/>
          <circle cx="18" cy="40" r="3.5" fill="#1E293B"/>
          <circle cx="30" cy="40" r="3.5" fill="#1E293B"/>
          <circle cx="42" cy="40" r="3.5" fill="#1E293B"/>
          <circle cx="54" cy="40" r="3.5" fill="#EF4444"/>
          ${
            fixed
              ? `<rect x="14" y="21" width="8" height="11" rx="2" fill="#0EA5E9" stroke="#0369A1" stroke-width="1.8"/>
                 <path d="M18 21V12" stroke="#0369A1" stroke-width="2.6" stroke-linecap="round"/>`
              : `<g fill="#475569" stroke="#1E293B" stroke-width="1.6">
                   <rect x="14" y="20" width="8" height="12" rx="2"/>
                   <rect x="26" y="20" width="8" height="12" rx="2"/>
                   <rect x="38" y="20" width="8" height="12" rx="2"/>
                   <rect x="50" y="20" width="8" height="12" rx="2"/>
                 </g>
                 <path d="M18 20L10 10M30 20L28 8M42 20L46 8M54 20L62 10" stroke="#64748B" stroke-width="2.4" stroke-linecap="round"/>
                 <polygon points="37,4 32,16 38,16 35,25 46,13 40,13" fill="#FACC15" stroke="#DC2626" stroke-width="1.6"/>`
          }
        </svg>
      `;
    }

    /* unplugged_fan (พัดลมถอดปลั๊กแล้ว — ปลอดภัย) */
    return `
      <svg viewBox="0 0 72 56" class="cr-hs-svg" aria-hidden="true">
        <circle cx="30" cy="22" r="14" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.4"/>
        <circle cx="30" cy="22" r="4" fill="#0284C7"/>
        <path d="M30 36v10M20 46h20" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
        <path d="M40 44c6 0 10-4 14-4" fill="none" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="53" y="36" width="9" height="8" rx="2" fill="#22C55E" stroke="#15803D" stroke-width="1.6"/>
        <path d="M62 38h4M62 42h4" stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `;
  }

  return {
    staticLab,
    circuitParts,
    circuitMissions,
    houseStage,
    renderComponentSvg,
    renderHotspotSvg
  };
})();
