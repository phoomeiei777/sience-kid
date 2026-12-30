/* ข้อมูลเกม ป.6 หน่วยที่ 2: โรงงานแยกสารสุดป่วน (Separation Factory)
 * แยกข้อมูล สารประกอบย่อย เครื่องมือทั้ง 5 ชนิด คลังถาดสารผสม 3 เวฟ และภาพเวกเตอร์ SVG เฉพาะหน่วยนี้
 * อ้างอิงหลักสูตรวิทยาศาสตร์ ป.6 เล่ม 1 หน่วยที่ 2: การแยกสารเนื้อผสม
 */
window.SCIENCE_DATA = window.SCIENCE_DATA || {};

window.SCIENCE_DATA.separationFactory = (function () {
  /* 5 สถานีเครื่องมือแยกสารทางกายภาพ ป.6 */
  const tools = [
    {
      id: 'magnet',
      name: 'แม่เหล็ก',
      shortHint: 'ดูดสารแม่เหล็ก',
      keyHint: '1',
      icon: 'magnet',
      theme: 'coral',
      methodName: 'การใช้แม่เหล็กดึงดูด',
      scienceNote: 'ใช้แยกสารแม่เหล็ก เช่น ผงเหล็ก ตะปู คลิปเหล็ก ออกจากสารอื่นที่ไม่ใช่สารแม่เหล็ก'
    },
    {
      id: 'hand_pick',
      name: 'หยิบออก',
      shortHint: 'หยิบชิ้นใหญ่ชัด',
      keyHint: '2',
      icon: 'hand_pick',
      theme: 'amber',
      methodName: 'การหยิบออก',
      scienceNote: 'ใช้แยกของแข็งชิ้นใหญ่ที่มองเห็นรูปร่าง สี หรือขนาดแตกต่างกันชัดเจน'
    },
    {
      id: 'sieve',
      name: 'ตะแกรงร่อน',
      shortHint: 'ร่อนของแข็งต่างขนาด',
      keyHint: '3',
      icon: 'sieve',
      theme: 'violet',
      methodName: 'การร่อนด้วยตะแกรง',
      scienceNote: 'ใช้แยกของแข็งกับของแข็งที่มีขนาดอนุภาคต่างกันชัดเจน โดยอนุภาคเล็กจะลอดรูตะแกรงลงไป'
    },
    {
      id: 'filter_funnel',
      name: 'กระดาษกรอง',
      shortHint: 'กรองของแข็งจากน้ำ',
      keyHint: '4',
      icon: 'filter_funnel',
      theme: 'sky',
      methodName: 'การกรอง',
      scienceNote: 'ใช้แยกของแข็งที่ไม่ละลายน้ำออกจากของเหลว ของแข็งจะค้างบนกระดาษกรอง ส่วนของเหลวไหลผ่านได้'
    },
    {
      id: 'beaker_alum',
      name: 'สารส้ม/รินออก',
      shortHint: 'ตกตะกอนน้ำขุ่น',
      keyHint: '5',
      icon: 'beaker_alum',
      theme: 'emerald',
      methodName: 'การตกตะกอนและรินออก',
      scienceNote: 'แกว่งสารส้มช่วยให้อนุภาคแขวนลอยขนาดเล็กในน้ำขุ่นจับตัวตกตะกอนก้นภาชนะ แล้วรินน้ำใสออก'
    }
  ];

  /* นิยามสารแต่ละชนิด (สมบัติทางกายภาพ + ป้ายสี + สีประกอบภาพ 3D Clay) */
  const substances = {
    // สารแม่เหล็ก (Magnetic)
    iron_filings: {
      id: 'iron_filings',
      name: 'ผงตะไบเหล็ก',
      shortName: 'ผงเหล็ก',
      category: 'magnetic',
      color: '#334155',
      accent: '#94A3B8',
      badgeTone: 'coral'
    },
    paperclips: {
      id: 'paperclips',
      name: 'คลิปหนีบเหล็ก',
      shortName: 'คลิปเหล็ก',
      category: 'magnetic',
      color: '#475569',
      accent: '#CBD5E1',
      badgeTone: 'coral'
    },
    iron_nails: {
      id: 'iron_nails',
      name: 'ตะปูเหล็ก',
      shortName: 'ตะปูเหล็ก',
      category: 'magnetic',
      color: '#334155',
      accent: '#CBD5E1',
      badgeTone: 'coral'
    },

    // ของแข็งชิ้นใหญ่หยิบออกได้ (Large Pickable)
    big_pebbles: {
      id: 'big_pebbles',
      name: 'ก้อนกรวดใหญ่',
      shortName: 'กรวดใหญ่',
      category: 'large_solid',
      color: '#78716C',
      accent: '#D6D3D1',
      badgeTone: 'amber'
    },
    shells: {
      id: 'shells',
      name: 'เปลือกหอย',
      shortName: 'เปลือกหอย',
      category: 'large_solid',
      color: '#FDA4AF',
      accent: '#FFF1F2',
      badgeTone: 'amber'
    },
    black_beans: {
      id: 'black_beans',
      name: 'เมล็ดถั่วดำ',
      shortName: 'ถั่วดำ',
      category: 'large_solid',
      color: '#1E1B4B',
      accent: '#818CF8',
      badgeTone: 'amber'
    },
    dry_leaves: {
      id: 'dry_leaves',
      name: 'ใบไม้แห้ง',
      shortName: 'ใบไม้แห้ง',
      category: 'large_solid',
      color: '#B45309',
      accent: '#FDE68A',
      badgeTone: 'amber'
    },

    // ของแข็งขนาดกลาง (ร่อนออกจากผงละเอียดได้)
    small_gravel: {
      id: 'small_gravel',
      name: 'กรวดเม็ดเล็ก',
      shortName: 'กรวดเล็ก',
      category: 'medium_solid',
      color: '#92400E',
      accent: '#FCD34D',
      badgeTone: 'violet'
    },
    rice_grains: {
      id: 'rice_grains',
      name: 'เมล็ดข้าวสาร',
      shortName: 'ข้าวสาร',
      category: 'medium_solid',
      color: '#FFFBEB',
      accent: '#FDE68A',
      badgeTone: 'violet'
    },
    mung_beans: {
      id: 'mung_beans',
      name: 'เมล็ดถั่วเขียว',
      shortName: 'ถั่วเขียว',
      category: 'medium_solid',
      color: '#15803D',
      accent: '#86EFAC',
      badgeTone: 'violet'
    },

    // ของแข็งละเอียด / ไม่ละลายน้ำ (ใช้ตะแกรงร่อนเมื่อแห้ง หรือกระดาษกรองเมื่อปนน้ำ)
    fine_sand: {
      id: 'fine_sand',
      name: 'ทรายละเอียด',
      shortName: 'ทราย',
      category: 'fine_solid',
      color: '#D97706',
      accent: '#FDE68A',
      badgeTone: 'sky'
    },
    flour: {
      id: 'flour',
      name: 'แป้งทำขนม',
      shortName: 'แป้งละเอียด',
      category: 'fine_solid',
      color: '#F8FAFC',
      accent: '#E2E8F0',
      badgeTone: 'sky'
    },
    tea_leaves: {
      id: 'tea_leaves',
      name: 'กากใบชา',
      shortName: 'ใบชา',
      category: 'insoluble_solid',
      color: '#166534',
      accent: '#4ADE80',
      badgeTone: 'sky'
    },
    coconut_pulp: {
      id: 'coconut_pulp',
      name: 'กากมะพร้าว',
      shortName: 'กากมะพร้าว',
      category: 'insoluble_solid',
      color: '#FEF3C7',
      accent: '#FDE68A',
      badgeTone: 'sky'
    },

    // ตะกอนแขวนลอยละเอียดในน้ำขุ่น (ต้องใช้สารส้มตกตะกอน/รินออก)
    mud_sediment: {
      id: 'mud_sediment',
      name: 'ตะกอนโคลนขุ่น',
      shortName: 'ตะกอนโคลน',
      category: 'suspended_mud',
      color: '#92400E',
      accent: '#D97706',
      badgeTone: 'emerald'
    },
    clay_cloud: {
      id: 'clay_cloud',
      name: 'ฝุ่นดินแขวนลอย',
      shortName: 'น้ำคลองขุ่น',
      category: 'suspended_mud',
      color: '#A16207',
      accent: '#CA8A04',
      badgeTone: 'emerald'
    },

    // ของเหลวฐาน (Base liquids ที่ต้องการแยกให้ใสสะอาด)
    water: {
      id: 'water',
      name: 'น้ำใส',
      shortName: 'น้ำใส',
      category: 'liquid',
      color: '#38BDF8',
      accent: '#BAE6FD',
      badgeTone: 'sky'
    },
    tea_liquid: {
      id: 'tea_liquid',
      name: 'น้ำชาใส',
      shortName: 'น้ำชาใส',
      category: 'liquid',
      color: '#EA580C',
      accent: '#FDBA74',
      badgeTone: 'amber'
    },
    coconut_milk: {
      id: 'coconut_milk',
      name: 'น้ำกะทิขาว',
      shortName: 'น้ำกะทิ',
      category: 'liquid',
      color: '#FFFBEB',
      accent: '#FEF3C7',
      badgeTone: 'amber'
    }
  };

  /* ข้อมูลเวฟทั้ง 3 ระดับความยาก */
  const waves = [
    {
      wave: 1,
      title: 'เวฟ 1: มือใหม่เข้ากะ',
      subtitle: 'แยกสาร 1 ขั้นตอน • ทำความรู้จักเครื่องมือทั้ง 5',
      count: 3,
      timeNormal: 30,
      timeSlow: 48,
      beltSpeed: 1
    },
    {
      wave: 2,
      title: 'เวฟ 2: สายพานเร่งเครื่อง',
      subtitle: 'แยกสาร 2 ขั้นต่อเนื่อง • สลับลำดับได้ตามหลักวิทย์!',
      count: 3,
      timeNormal: 40,
      timeSlow: 62,
      beltSpeed: 1.35
    },
    {
      wave: 3,
      title: 'เวฟ 3: โรงงานโอเวอร์โหลด!',
      subtitle: 'แยกสาร 3 ขั้นตอนสุดป่วน • แยกทีละชั้นจนบริสุทธิ์!',
      count: 3,
      timeNormal: 52,
      timeSlow: 78,
      beltSpeed: 1.65
    }
  ];

  /* คลังถาดสารผสมทั้งหมด แบ่งตามเวฟ (สุ่มเลือกเวฟละ 3 ถาด เพื่อให้แต่ละรอบสดใหม่)
   * - container: 'tray' (ถาดของแห้ง 3D) | 'beaker' (บีกเกอร์ของเหลว 3D)
   * - components: รายการสารทั้งหมดที่ปนกันในตอนแรก
   * - targetClean: สารบริสุทธิ์ปลายทางที่ต้องการเหลือไว้เมื่อแยกสิ่งเจือปนออกครบ
   * - stepsNeeded: จำนวนขั้นตอนที่ต้องแยกจริง
   */
  const mixturePool = {
    1: [
      {
        id: 'w1_iron_sand',
        title: 'ผงเหล็กปนทรายละเอียด',
        goalLabel: 'แยกผงเหล็กออกให้เหลือทรายสะอาด',
        container: 'tray',
        components: ['iron_filings', 'fine_sand'],
        targetClean: 'fine_sand',
        stepsNeeded: 1,
        speech: 'ถาดนี้มีผงตะไบเหล็กปนทรายละเอียด ใช้อุปกรณ์อะไรดึงผงเหล็กออกดีนะ'
      },
      {
        id: 'w1_pebbles_rice',
        title: 'ก้อนกรวดใหญ่ปนข้าวสาร',
        goalLabel: 'แยกก้อนกรวดใหญ่ออกให้เหลือข้าวสาร',
        container: 'tray',
        components: ['big_pebbles', 'rice_grains'],
        targetClean: 'rice_grains',
        stepsNeeded: 1,
        speech: 'ข้าวสารมีก้อนกรวดก้อนใหญ่ปนอยู่ เห็นชัดแบบนี้เลือกเครื่องมือไหนดี'
      },
      {
        id: 'w1_gravel_sand',
        title: 'กรวดเม็ดเล็กปนทรายละเอียด',
        goalLabel: 'ร่อนแยกกรวดเล็กออกจากทรายละเอียด',
        container: 'tray',
        components: ['small_gravel', 'fine_sand'],
        targetClean: 'fine_sand',
        stepsNeeded: 1,
        speech: 'กรวดเม็ดเล็กกับทรายละเอียดขนาดต่างกันเยอะเลย ใช้เครื่องมือร่อนแยกกันเถอะ'
      },
      {
        id: 'w1_tea_water',
        title: 'กากใบชาในน้ำชา',
        goalLabel: 'กรองกากใบชาออกให้ได้น้ำชาใส',
        container: 'beaker',
        components: ['tea_leaves', 'tea_liquid'],
        targetClean: 'tea_liquid',
        stepsNeeded: 1,
        speech: 'น้ำชามีกากใบชาลอยปนอยู่ แยกของแข็งออกจากของเหลวด้วยวิธีไหนดี'
      },
      {
        id: 'w1_mud_water',
        title: 'น้ำโคลนขุ่น',
        goalLabel: 'ทำให้ตะกอนโคลนตกตะกอนแล้วรินน้ำใส',
        container: 'beaker',
        components: ['mud_sediment', 'water'],
        targetClean: 'water',
        stepsNeeded: 1,
        speech: 'น้ำโคลนขุ่นมีตะกอนละเอียดแขวนลอยเต็มไปหมด ใช้อะไรช่วยตกตะกอนดีนะ'
      },
      {
        id: 'w1_coconut_milk',
        title: 'กากมะพร้าวปนน้ำกะทิ',
        goalLabel: 'กรองกากมะพร้าวออกให้ได้น้ำกะทิเนียนใส',
        container: 'beaker',
        components: ['coconut_pulp', 'coconut_milk'],
        targetClean: 'coconut_milk',
        stepsNeeded: 1,
        speech: 'คั้นกะทิเสร็จแล้วยังมีกากมะพร้าวปนอยู่ ใช้อะไรกรองออกดี'
      }
    ],
    2: [
      {
        id: 'w2_iron_gravel_sand',
        title: 'ผงเหล็ก + กรวดเล็ก + ทราย',
        goalLabel: 'แยกผงเหล็กและกรวดเล็กออกให้เหลือทรายละเอียด',
        container: 'tray',
        components: ['iron_filings', 'small_gravel', 'fine_sand'],
        targetClean: 'fine_sand',
        stepsNeeded: 2,
        speech: 'ถาดนี้มี 3 อย่างปนกัน ผงเหล็ก กรวดเล็ก และทรายละเอียด แยกทีละขั้นเลย!'
      },
      {
        id: 'w2_shells_sand_water',
        title: 'เปลือกหอย + ทราย + น้ำทะเล',
        goalLabel: 'แยกเปลือกหอยและทรายออกให้ได้น้ำใส',
        container: 'beaker',
        components: ['shells', 'fine_sand', 'water'],
        targetClean: 'water',
        stepsNeeded: 2,
        speech: 'น้ำทะเลมีทั้งเปลือกหอยชิ้นใหญ่และทรายปนอยู่ แยกเปลือกหอยแล้วค่อยกรองทรายนะ'
      },
      {
        id: 'w2_iron_mud_water',
        title: 'ตะปูเหล็ก + น้ำโคลนขุ่น',
        goalLabel: 'ดึงตะปูเหล็กออกและแกว่งสารส้มให้น้ำใส',
        container: 'beaker',
        components: ['iron_nails', 'mud_sediment', 'water'],
        targetClean: 'water',
        stepsNeeded: 2,
        speech: 'ในน้ำโคลนขุ่นมีตะปูเหล็กจมอยู่ด้วย ดึงเหล็กออกแล้วค่อยทำให้ตะกอนตกก้นแก้วนะ'
      },
      {
        id: 'w2_beans_rice_flour',
        title: 'ถั่วดำ + ข้าวสาร + แป้งละเอียด',
        goalLabel: 'หยิบถั่วดำและร่อนข้าวสารออกให้เหลือแป้งละเอียด',
        container: 'tray',
        components: ['black_beans', 'rice_grains', 'flour'],
        targetClean: 'flour',
        stepsNeeded: 2,
        speech: 'แป้งทำขนมมีถั่วดำเม็ดใหญ่กับข้าวสารปนอยู่ แยกของแข็ง 2 ขั้นเลย!'
      },
      {
        id: 'w2_clips_sand_water',
        title: 'คลิปเหล็ก + ทราย + น้ำ',
        goalLabel: 'แยกคลิปเหล็กและทรายออกให้ได้น้ำใส',
        container: 'beaker',
        components: ['paperclips', 'fine_sand', 'water'],
        targetClean: 'water',
        stepsNeeded: 2,
        speech: 'บีกเกอร์นี้มีคลิปหนีบเหล็กกับทรายปนในน้ำ แยกเหล็กออกก่อนแล้วค่อยกรองทรายนะ'
      }
    ],
    3: [
      {
        id: 'w3_pebbles_iron_sand_water',
        title: 'กรวดใหญ่ + ผงเหล็ก + ทราย + น้ำ',
        goalLabel: 'แยกสาร 3 ขั้นให้ได้น้ำใสบริสุทธิ์!',
        container: 'beaker',
        components: ['big_pebbles', 'iron_filings', 'fine_sand', 'water'],
        targetClean: 'water',
        stepsNeeded: 3,
        speech: 'ภารกิจ 3 ขั้น! มีก้อนกรวดใหญ่ ผงเหล็ก และทรายปนในน้ำ แยกชิ้นใหญ่กับเหล็กออกก่อนแล้วค่อยกรองทราย!'
      },
      {
        id: 'w3_leaves_iron_mud_water',
        title: 'ใบไม้แห้ง + ตะปูเหล็ก + น้ำคลองขุ่น',
        goalLabel: 'ทำน้ำคลองให้ใสสะอาดครบ 3 ขั้น!',
        container: 'beaker',
        components: ['dry_leaves', 'iron_nails', 'clay_cloud', 'water'],
        targetClean: 'water',
        stepsNeeded: 3,
        speech: 'น้ำคลองขุ่นมีทั้งใบไม้แห้งและตะปูเหล็กปนอยู่ แยกใบไม้กับตะปูออกก่อนแล้วค่อยแกว่งสารส้ม!'
      },
      {
        id: 'w3_clips_shells_gravel_sand',
        title: 'คลิปเหล็ก + เปลือกหอย + กรวดเล็ก + ทราย',
        goalLabel: 'แยกสารของแข็ง 3 ขั้นให้เหลือทรายละเอียด!',
        container: 'tray',
        components: ['paperclips', 'shells', 'small_gravel', 'fine_sand'],
        targetClean: 'fine_sand',
        stepsNeeded: 3,
        speech: 'ถาดของแห้งสุดป่วน! มีคลิปเหล็ก เปลือกหอย กรวดเล็ก และทรายละเอียด แยกทีละชั้นเลย!'
      },
      {
        id: 'w3_beans_iron_rice_flour',
        title: 'ถั่วดำ + ผงเหล็ก + ข้าวสาร + แป้ง',
        goalLabel: 'แยกสาร 3 ขั้นให้ได้แป้งทำขนมบริสุทธิ์!',
        container: 'tray',
        components: ['black_beans', 'iron_filings', 'rice_grains', 'flour'],
        targetClean: 'flour',
        stepsNeeded: 3,
        speech: 'ถาดแป้งโรงงานป่วนหนัก! แยกผงเหล็ก ถั่วดำ และข้าวสารออกให้หมดจนเหลือแป้งละเอียด!'
      }
    ]
  };

  /* วาดภาพสารผสมบนถาด 3D Clay หรือ บีกเกอร์ 3D แบบเรียลไทม์ตาม components ที่เหลืออยู่จริง */
  function renderContainerSvg(mixture, remainingIds, activeFx) {
    const has = (id) => remainingIds.includes(id);
    const hasLiquid = remainingIds.some((id) => substances[id] && substances[id].category === 'liquid');
    const isBeaker = mixture.container === 'beaker' || hasLiquid;
    const isMuddy = has('mud_sediment') || has('clay_cloud');
    const isClean = remainingIds.length <= 1;

    // เลือกสีของเหลวหลัก
    let liquidTop = '#7DD3FC';
    let liquidBody = '#38BDF8';
    let liquidDeep = '#0284C7';
    if (has('tea_liquid')) {
      liquidTop = '#FDBA74';
      liquidBody = '#EA580C';
      liquidDeep = '#9A3412';
    } else if (has('coconut_milk')) {
      liquidTop = '#FFFFFF';
      liquidBody = '#FEF9C3';
      liquidDeep = '#FDE68A';
    }
    if (isMuddy) {
      liquidTop = '#D99B52';
      liquidBody = '#A16207';
      liquidDeep = '#713F12';
    }

    // วาดชั้นสารประกอบแต่ละชนิดภายในภาชนะ
    const layers = [];

    if (!isBeaker) {
      // ฐานของแห้งละเอียดในถาด 3D
      if (has('fine_sand')) {
        layers.push(`
          <g class="sf-layer sf-layer-sand">
            <ellipse cx="140" cy="116" rx="88" ry="28" fill="#F59E0B"/>
            <path d="M56 116c18-24 52-34 84-34s66 10 84 34c-24 14-56 20-84 20s-60-6-84-20z" fill="url(#sfSandGrad)"/>
            <g fill="#B45309" opacity="0.45">
              <circle cx="88" cy="112" r="2.2"/><circle cx="106" cy="102" r="1.8"/><circle cx="128" cy="118" r="2"/>
              <circle cx="152" cy="104" r="2.2"/><circle cx="174" cy="115" r="1.8"/><circle cx="192" cy="108" r="2"/>
              <circle cx="118" cy="126" r="1.6"/><circle cx="164" cy="125" r="1.8"/>
            </g>
          </g>
        `);
      } else if (has('flour')) {
        layers.push(`
          <g class="sf-layer sf-layer-flour">
            <ellipse cx="140" cy="116" rx="88" ry="28" fill="#E2E8F0"/>
            <path d="M56 116c20-26 54-36 84-36s64 10 84 36c-24 14-56 20-84 20s-60-6-84-20z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
            <g fill="#CBD5E1" opacity="0.7">
              <circle cx="98" cy="108" r="2.5"/><circle cx="136" cy="96" r="2"/><circle cx="176" cy="110" r="2.5"/>
            </g>
          </g>
        `);
      }

      // ข้าวสาร (เม็ดขาวรี)
      if (has('rice_grains')) {
        layers.push(`
          <g class="sf-layer sf-layer-rice">
            <ellipse cx="140" cy="116" rx="84" ry="26" fill="#FEF9C3" opacity="0.7"/>
            <g fill="#FFFDF7" stroke="#D97706" stroke-width="1.3">
              <ellipse cx="92" cy="108" rx="7" ry="3.2" transform="rotate(-22 92 108)"/>
              <ellipse cx="114" cy="102" rx="7" ry="3.2" transform="rotate(14 114 102)"/>
              <ellipse cx="138" cy="98" rx="7" ry="3.2" transform="rotate(-8 138 98)"/>
              <ellipse cx="162" cy="104" rx="7" ry="3.2" transform="rotate(25 162 104)"/>
              <ellipse cx="186" cy="110" rx="7" ry="3.2" transform="rotate(-18 186 110)"/>
              <ellipse cx="104" cy="120" rx="7" ry="3.2" transform="rotate(12 104 120)"/>
              <ellipse cx="130" cy="117" rx="7" ry="3.2" transform="rotate(-16 130 117)"/>
              <ellipse cx="154" cy="122" rx="7" ry="3.2" transform="rotate(9 154 122)"/>
              <ellipse cx="176" cy="120" rx="7" ry="3.2" transform="rotate(-20 176 120)"/>
            </g>
          </g>
        `);
      }

      // กรวดเม็ดเล็ก (เหลี่ยมสีน้ำตาล-ส้มกลาง)
      if (has('small_gravel')) {
        layers.push(`
          <g class="sf-layer sf-layer-gravel" stroke="#78350F" stroke-width="1.6" stroke-linejoin="round">
            <polygon points="82,110 92,102 100,108 95,116 84,116" fill="#D97706"/>
            <polygon points="112,98 122,92 130,98 125,107 113,105" fill="#B45309"/>
            <polygon points="148,100 158,94 166,102 160,110 148,108" fill="#F59E0B"/>
            <polygon points="178,106 189,100 196,109 189,117 177,114" fill="#B45309"/>
            <polygon points="122,118 134,112 142,120 135,128 123,125" fill="#D97706"/>
            <polygon points="158,118 168,112 177,120 171,128 159,125" fill="#92400E"/>
            <polygon points="98,122 108,116 116,123 110,130 99,128" fill="#F59E0B"/>
          </g>
        `);
      }
    } else {
      // โหมดบีกเกอร์ 3D (ของเหลว)
      layers.push(`
        <g class="sf-layer sf-layer-liquid">
          <path d="M74 68h132v62c0 16-28 24-66 24s-66-8-66-24V68z" fill="${liquidBody}" opacity="0.86"/>
          <ellipse cx="140" cy="68" rx="66" ry="15" fill="${liquidTop}" stroke="${liquidDeep}" stroke-width="1.8" opacity="0.95"/>
          <path d="M84 80v46c0 8 14 14 30 16" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.32"/>
        </g>
      `);

      // ตะกอนโคลนแขวนลอยขุ่นในน้ำ
      if (isMuddy) {
        layers.push(`
          <g class="sf-layer sf-layer-mud">
            <ellipse cx="115" cy="96" rx="22" ry="9" fill="#78350F" opacity="0.48"/>
            <ellipse cx="162" cy="112" rx="26" ry="10" fill="#78350F" opacity="0.44"/>
            <ellipse cx="132" cy="128" rx="32" ry="9" fill="#451A03" opacity="0.42"/>
            <g fill="#FEF3C7" opacity="0.45">
              <circle cx="98" cy="88" r="2.6"/><circle cx="122" cy="108" r="3"/><circle cx="148" cy="92" r="2.4"/>
              <circle cx="174" cy="102" r="2.8"/><circle cx="158" cy="124" r="2.6"/><circle cx="108" cy="122" r="2.5"/>
            </g>
          </g>
        `);
      }

      // ทรายจมก้นบีกเกอร์
      if (has('fine_sand')) {
        layers.push(`
          <g class="sf-layer sf-layer-beaker-sand">
            <path d="M77 128c16-10 40-14 63-14s47 4 63 14c-6 14-31 22-63 22s-57-8-63-22z" fill="url(#sfSandGrad)"/>
            <g fill="#92400E" opacity="0.55">
              <circle cx="102" cy="134" r="2"/><circle cx="128" cy="128" r="2.2"/><circle cx="152" cy="135" r="2"/>
              <circle cx="175" cy="132" r="2"/><circle cx="138" cy="140" r="1.8"/>
            </g>
          </g>
        `);
      }

      // กากใบชาลอยในน้ำชา
      if (has('tea_leaves')) {
        layers.push(`
          <g class="sf-layer sf-layer-tea" fill="#14532D" stroke="#052E16" stroke-width="1.4">
            <path d="M96 86q10-8 18 2q-10 8-18-2z"/>
            <path d="M134 76q12-7 19 3q-11 7-19-3z"/>
            <path d="M162 92q11-8 18 2q-9 8-18-2z"/>
            <path d="M114 114q10-7 17 2q-10 7-17-2z"/>
            <path d="M150 120q10-7 18 2q-10 7-18-2z"/>
          </g>
        `);
      }

      // กากมะพร้าวขาวลอยในน้ำกะทิ
      if (has('coconut_pulp')) {
        layers.push(`
          <g class="sf-layer sf-layer-coconut" fill="#FFFFFF" stroke="#D97706" stroke-width="1.4">
            <rect x="94" y="76" width="16" height="6" rx="3" transform="rotate(-14 102 79)"/>
            <rect x="132" y="72" width="18" height="6" rx="3" transform="rotate(10 141 75)"/>
            <rect x="164" y="80" width="15" height="6" rx="3" transform="rotate(-18 171 83)"/>
            <rect x="114" y="96" width="16" height="6" rx="3" transform="rotate(15 122 99)"/>
            <rect x="150" y="104" width="16" height="6" rx="3" transform="rotate(-10 158 107)"/>
          </g>
        `);
      }
    }

    // ของแข็งชิ้นใหญ่ (หยิบออกได้) — วาดเด่นชัดทั้งในถาดและบีกเกอร์
    if (has('big_pebbles')) {
      const yOff = isBeaker ? 16 : 0;
      layers.push(`
        <g class="sf-layer sf-layer-pebbles" stroke="#44403C" stroke-width="2" stroke-linejoin="round">
          <path d="M88 ${108 + yOff}c-4-10 8-18 19-14 9 3 12 13 6 19-8 7-21 4-25-5z" fill="#A8A29E"/>
          <path d="M138 ${100 + yOff}c-3-11 10-18 22-14 10 3 12 14 5 20-8 7-24 5-27-6z" fill="#78716C"/>
          <path d="M174 ${112 + yOff}c-4-9 7-17 18-13 9 3 10 12 4 18-7 6-19 4-22-5z" fill="#D6D3D1"/>
        </g>
      `);
    }

    if (has('shells')) {
      const yOff = isBeaker ? 12 : 0;
      layers.push(`
        <g class="sf-layer sf-layer-shells" stroke="#BE123C" stroke-width="1.8" stroke-linejoin="round">
          <path d="M92 ${114 + yOff}c0-14 18-18 26-8-5 10-14 14-26 8z" fill="#FDA4AF"/>
          <path d="M96 ${111 + yOff}l16-6M100 ${114 + yOff}l14-3" stroke="#FFF1F2" stroke-width="1.4"/>
          <path d="M156 ${108 + yOff}c0-14 18-18 26-8-5 10-14 14-26 8z" fill="#FECDD3"/>
          <path d="M160 ${105 + yOff}l16-6M164 ${108 + yOff}l14-3" stroke="#FFFFFF" stroke-width="1.4"/>
        </g>
      `);
    }

    if (has('black_beans')) {
      layers.push(`
        <g class="sf-layer sf-layer-beans" stroke="#0F172A" stroke-width="1.8">
          <ellipse cx="98" cy="104" rx="10" ry="7" fill="#1E1B4B" transform="rotate(-18 98 104)"/>
          <ellipse cx="136" cy="96" rx="10" ry="7" fill="#312E81" transform="rotate(14 136 96)"/>
          <ellipse cx="172" cy="108" rx="10" ry="7" fill="#1E1B4B" transform="rotate(-12 172 108)"/>
          <ellipse cx="120" cy="119" rx="10" ry="7" fill="#1E1B4B" transform="rotate(20 120 119)"/>
          <circle cx="96" cy="102" r="1.8" fill="#A5B4FC" stroke="none"/>
          <circle cx="134" cy="94" r="1.8" fill="#A5B4FC" stroke="none"/>
          <circle cx="170" cy="106" r="1.8" fill="#A5B4FC" stroke="none"/>
        </g>
      `);
    }

    if (has('dry_leaves')) {
      layers.push(`
        <g class="sf-layer sf-layer-leaves" stroke="#78350F" stroke-width="1.8" stroke-linejoin="round">
          <path d="M90 74c12-12 28-10 34 2-12 10-26 10-34-2z" fill="#D97706"/>
          <path d="M92 74l30 1" stroke="#FEF3C7" stroke-width="1.4"/>
          <path d="M148 70c14-11 28-7 34 5-13 9-26 7-34-5z" fill="#B45309"/>
          <path d="M150 70l30 4" stroke="#FDE68A" stroke-width="1.4"/>
        </g>
      `);
    }

    // สารแม่เหล็ก (ผงเหล็ก / คลิปเหล็ก / ตะปูเหล็ก) — เงาวาวสีโลหะเด่นชัด
    if (has('iron_filings')) {
      const yOff = isBeaker ? 18 : 0;
      layers.push(`
        <g class="sf-layer sf-layer-iron" stroke="#0F172A" stroke-width="1.4" stroke-linecap="round">
          <g fill="#334155">
            <rect x="86" y="${98 + yOff}" width="12" height="4" rx="2" transform="rotate(-24 92 ${100 + yOff})"/>
            <rect x="116" y="${108 + yOff}" width="13" height="4" rx="2" transform="rotate(18 122 ${110 + yOff})"/>
            <rect x="144" y="${94 + yOff}" width="12" height="4" rx="2" transform="rotate(-14 150 ${96 + yOff})"/>
            <rect x="166" y="${106 + yOff}" width="13" height="4" rx="2" transform="rotate(26 172 ${108 + yOff})"/>
            <rect x="132" y="${116 + yOff}" width="12" height="4" rx="2" transform="rotate(-28 138 ${118 + yOff})"/>
            <rect x="184" y="${98 + yOff}" width="11" height="4" rx="2" transform="rotate(12 189 ${100 + yOff})"/>
          </g>
          <g fill="#E2E8F0" stroke="none">
            <circle cx="91" cy="${99 + yOff}" r="1.4"/><circle cx="149" cy="${95 + yOff}" r="1.4"/><circle cx="171" cy="${107 + yOff}" r="1.4"/>
          </g>
        </g>
      `);
    }

    if (has('paperclips')) {
      const yOff = isBeaker ? 14 : 0;
      layers.push(`
        <g class="sf-layer sf-layer-clips" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round">
          <rect x="96" y="${96 + yOff}" width="24" height="10" rx="5" transform="rotate(-16 108 ${101 + yOff})"/>
          <rect x="150" y="${98 + yOff}" width="24" height="10" rx="5" transform="rotate(20 162 ${103 + yOff})"/>
          <rect x="122" y="${112 + yOff}" width="24" height="10" rx="5" transform="rotate(-8 134 ${117 + yOff})"/>
          <rect x="98" y="${98 + yOff}" width="20" height="6" rx="3" stroke="#E2E8F0" stroke-width="1.2" transform="rotate(-16 108 ${101 + yOff})"/>
          <rect x="152" y="${100 + yOff}" width="20" height="6" rx="3" stroke="#E2E8F0" stroke-width="1.2" transform="rotate(20 162 ${103 + yOff})"/>
        </g>
      `);
    }

    if (has('iron_nails')) {
      const yOff = isBeaker ? 24 : 0;
      layers.push(`
        <g class="sf-layer sf-layer-nails" stroke="#0F172A" stroke-width="1.6" stroke-linecap="round">
          <g transform="rotate(-18 112 ${106 + yOff})">
            <rect x="96" y="${103 + yOff}" width="32" height="5" rx="2" fill="#64748B"/>
            <rect x="93" y="${100 + yOff}" width="5" height="11" rx="2" fill="#94A3B8"/>
          </g>
          <g transform="rotate(16 164 ${108 + yOff})">
            <rect x="148" y="${105 + yOff}" width="32" height="5" rx="2" fill="#475569"/>
            <rect x="145" y="${102 + yOff}" width="5" height="11" rx="2" fill="#CBD5E1"/>
          </g>
        </g>
      `);
    }

    // ประกายวิ้งเมื่อแยกสารจนสะอาดบริสุทธิ์!
    const cleanSparkles = isClean
      ? `
        <g class="sf-clean-sparkles" fill="#FACC15" stroke="#B45309" stroke-width="1.2">
          <path d="M52 46l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
          <path d="M226 42l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"/>
          <circle cx="216" cy="86" r="4" fill="#34D399" stroke="#047857"/>
          <circle cx="64" cy="88" r="3.5" fill="#38BDF8" stroke="#0284C7"/>
        </g>
      `
      : '';

    // เอฟเฟกต์แอนิเมชันเครื่องมือ 5 แบบเมื่อใช้ถูก!
    let fxOverlay = '';
    if (activeFx === 'magnet') {
      fxOverlay = `
        <g class="sf-fx sf-fx-magnet">
          <path d="M118 8v28a22 22 0 0 0 44 0V8h-12v28a10 10 0 0 1-20 0V8h-12z" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/>
          <rect x="118" y="8" width="12" height="11" fill="#E2E8F0" stroke="#475569" stroke-width="2"/>
          <rect x="150" y="8" width="12" height="11" fill="#E2E8F0" stroke="#475569" stroke-width="2"/>
          <path d="M114 54q26 12 52 0M122 65q18 9 36 0" fill="none" stroke="#38BDF8" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
          <g fill="#334155">
            <rect x="124" y="48" width="8" height="3.5" rx="1.5" transform="rotate(-20 128 50)"/>
            <rect x="148" y="50" width="8" height="3.5" rx="1.5" transform="rotate(24 152 52)"/>
          </g>
        </g>
      `;
    } else if (activeFx === 'hand_pick') {
      fxOverlay = `
        <g class="sf-fx sf-fx-hand">
          <path d="M132 6l-14 48M148 6l14 48" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>
          <path d="M132 6l-14 48M148 6l14 48" stroke="#FEF3C7" stroke-width="2" stroke-linecap="round"/>
          <circle cx="140" cy="54" r="11" fill="#FBBF24" stroke="#92400E" stroke-width="2.4"/>
        </g>
      `;
    } else if (activeFx === 'sieve') {
      fxOverlay = `
        <g class="sf-fx sf-fx-sieve">
          <ellipse cx="140" cy="40" rx="64" ry="16" fill="#EDE9FE" stroke="#6D28D9" stroke-width="3.5"/>
          <path d="M76 40v14c0 12 28 20 64 20s64-8 64-20V40" fill="rgba(167,139,250,0.45)" stroke="#6D28D9" stroke-width="3"/>
          <path d="M100 54v16M120 57v17M140 58v17M160 57v17M180 54v16" stroke="#5B21B6" stroke-width="2.2"/>
          <g fill="#F59E0B">
            <circle cx="112" cy="84" r="3"/><circle cx="132" cy="90" r="3"/><circle cx="152" cy="86" r="3"/><circle cx="168" cy="92" r="2.8"/>
          </g>
        </g>
      `;
    } else if (activeFx === 'filter_funnel') {
      fxOverlay = `
        <g class="sf-fx sf-fx-filter">
          <path d="M94 16h92l-34 42v24l-24 10V58L94 16z" fill="#FFFFFF" stroke="#0284C7" stroke-width="3" stroke-linejoin="round"/>
          <ellipse cx="140" cy="16" rx="46" ry="9" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>
          <path d="M140 94c4 6 7 10 7 14a7 7 0 0 1-14 0c0-4 3-8 7-14z" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
        </g>
      `;
    } else if (activeFx === 'beaker_alum') {
      fxOverlay = `
        <g class="sf-fx sf-fx-alum">
          <polygon points="140,14 156,30 148,50 132,50 124,30" fill="#E0F2FE" stroke="#0EA5E9" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M108 66a32 10 0 1 0 64 0" fill="none" stroke="#34D399" stroke-width="3.2" stroke-dasharray="6 4"/>
          <path d="M122 86v18M140 82v22M158 86v18" stroke="#10B981" stroke-width="2.6" stroke-linecap="round"/>
        </g>
      `;
    }

    if (isBeaker) {
      return `
        <svg viewBox="0 0 280 180" class="sf-container-svg is-beaker ${isClean ? 'is-clean' : ''}" role="img" aria-label="${mixture.title}">
          <defs>
            <linearGradient id="sfSandGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FCD34D"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>
            <linearGradient id="sfGlassRim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#BAE6FD"/>
              <stop offset="50%" stop-color="#FFFFFF"/>
              <stop offset="100%" stop-color="#7DD3FC"/>
            </linearGradient>
          </defs>
          <!-- เงาตกกระทบบนสายพาน 3D -->
          <ellipse cx="140" cy="158" rx="82" ry="15" fill="rgba(15,23,42,0.2)"/>
          <!-- ฐานรองถาดสีส้ม-ทอง -->
          <ellipse cx="140" cy="150" rx="78" ry="16" fill="#F59E0B" stroke="#B45309" stroke-width="3"/>
          <!-- ตัวบีกเกอร์แก้ว 3D ด้านหลัง -->
          <path d="M68 42h144v90c0 18-32 27-72 27s-72-9-72-27V42z" fill="rgba(224,242,254,0.42)" stroke="#0284C7" stroke-width="3.2"/>
          <!-- ชั้นสารภายในบีกเกอร์ -->
          ${layers.join('')}
          <!-- ขีดวัดปริมาตร + แสงสะท้อนแก้วด้านหน้า -->
          <g stroke="#0369A1" stroke-width="2" opacity="0.55" stroke-linecap="round">
            <path d="M84 74h12M84 94h18M84 114h12"/>
          </g>
          <path d="M62 42c6 0 6-6 12-6h132c6 0 6 6 12 6" fill="none" stroke="#0284C7" stroke-width="3.2" stroke-linecap="round"/>
          <ellipse cx="140" cy="42" rx="72" ry="14" fill="url(#sfGlassRim)" fill-opacity="0.35" stroke="#0284C7" stroke-width="3"/>
          <path d="M196 58v64" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.55"/>
          ${cleanSparkles}
          ${fxOverlay}
        </svg>
      `;
    }

    // ถาดโลหะ/ดินปั้น 3D สำหรับของแห้ง
    return `
      <svg viewBox="0 0 280 180" class="sf-container-svg is-tray ${isClean ? 'is-clean' : ''}" role="img" aria-label="${mixture.title}">
        <defs>
          <linearGradient id="sfSandGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FDE047"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
          <linearGradient id="sfTrayBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FBBF24"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
          <linearGradient id="sfTrayInner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FEF3C7"/>
            <stop offset="100%" stop-color="#FDE68A"/>
          </linearGradient>
        </defs>
        <!-- เงาตกกระทบบนสายพาน 3D -->
        <ellipse cx="140" cy="154" rx="108" ry="18" fill="rgba(15,23,42,0.22)"/>
        <!-- ขอบข้างถาด 3D -->
        <path d="M30 108h220l-14 34c-6 14-46 22-96 22s-90-8-96-22L30 108z" fill="url(#sfTrayBody)" stroke="#92400E" stroke-width="3.2" stroke-linejoin="round"/>
        <!-- พื้นในถาด -->
        <ellipse cx="140" cy="108" rx="110" ry="38" fill="url(#sfTrayInner)" stroke="#B45309" stroke-width="3.5"/>
        <ellipse cx="140" cy="112" rx="96" ry="30" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2"/>
        <!-- ชั้นสารผสมภายในถาด -->
        ${layers.join('')}
        <!-- ขอบหน้าถาดให้ดูมีมิติลึก 3D -->
        <path d="M36 116c18 20 56 30 104 30s86-10 104-30" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>
        ${cleanSparkles}
        ${fxOverlay}
      </svg>
    `;
  }

  /* ไอคอนภาพย่อของสารแต่ละชนิด (28x28) เพื่อแสดงบนป้ายสารขนาดใหญ่ให้เด็กเห็นภาพชัดทันที */
  function renderSubstanceMiniSvg(subId) {
    const map = {
      iron_filings: `
        <rect x="6" y="10" width="12" height="4" rx="2" fill="#334155" transform="rotate(-24 12 12)"/>
        <rect x="13" y="17" width="13" height="4" rx="2" fill="#1E293B" transform="rotate(18 19 19)"/>
        <rect x="7" y="20" width="10" height="3.5" rx="1.7" fill="#475569" transform="rotate(-10 12 22)"/>
        <circle cx="11" cy="11" r="1.4" fill="#E2E8F0"/><circle cx="19" cy="18" r="1.4" fill="#E2E8F0"/>
      `,
      paperclips: `
        <rect x="7" y="10" width="18" height="10" rx="5" fill="none" stroke="#334155" stroke-width="2.6" transform="rotate(-20 16 15)"/>
        <rect x="10" y="12" width="12" height="6" rx="3" fill="none" stroke="#94A3B8" stroke-width="1.6" transform="rotate(-20 16 15)"/>
      `,
      iron_nails: `
        <g transform="rotate(-30 16 16)">
          <rect x="9" y="14" width="17" height="4.2" rx="2" fill="#475569" stroke="#0F172A" stroke-width="1.2"/>
          <rect x="6" y="11" width="4.5" height="10" rx="1.8" fill="#94A3B8" stroke="#0F172A" stroke-width="1.2"/>
        </g>
      `,
      big_pebbles: `
        <path d="M7 18c-2-6 5-11 12-9 6 2 8 8 4 12-5 5-14 3-16-3z" fill="#A8A29E" stroke="#44403C" stroke-width="1.8"/>
        <circle cx="13" cy="14" r="2" fill="#E7E5E4"/>
      `,
      shells: `
        <path d="M7 20c0-10 12-13 18-6-3 7-10 10-18 6z" fill="#FDA4AF" stroke="#BE123C" stroke-width="1.8"/>
        <path d="M10 18l11-4M12 20l10-2" stroke="#FFF1F2" stroke-width="1.5"/>
      `,
      black_beans: `
        <ellipse cx="13" cy="14" rx="6.5" ry="4.5" fill="#1E1B4B" stroke="#0F172A" stroke-width="1.4" transform="rotate(-22 13 14)"/>
        <ellipse cx="20" cy="20" rx="6" ry="4.2" fill="#312E81" stroke="#0F172A" stroke-width="1.4" transform="rotate(18 20 20)"/>
        <circle cx="12" cy="12.5" r="1.3" fill="#A5B4FC"/>
      `,
      dry_leaves: `
        <path d="M7 19c7-11 16-12 19-4-6 8-14 10-19 4z" fill="#D97706" stroke="#78350F" stroke-width="1.8"/>
        <path d="M9 18l14-4" stroke="#FEF3C7" stroke-width="1.5" stroke-linecap="round"/>
      `,
      small_gravel: `
        <polygon points="7,17 12,11 17,15 14,21 8,20" fill="#D97706" stroke="#78350F" stroke-width="1.5"/>
        <polygon points="16,13 22,9 26,14 23,19 17,18" fill="#B45309" stroke="#78350F" stroke-width="1.5"/>
        <polygon points="14,21 20,18 24,23 19,26 14,25" fill="#F59E0B" stroke="#78350F" stroke-width="1.4"/>
      `,
      rice_grains: `
        <g fill="#FFFDF7" stroke="#D97706" stroke-width="1.4">
          <ellipse cx="12" cy="12" rx="5.5" ry="2.6" transform="rotate(-25 12 12)"/>
          <ellipse cx="20" cy="15" rx="5.5" ry="2.6" transform="rotate(20 20 15)"/>
          <ellipse cx="14" cy="21" rx="5.5" ry="2.6" transform="rotate(-12 14 21)"/>
        </g>
      `,
      fine_sand: `
        <path d="M5 23c3-8 8-12 11-12s8 4 11 12z" fill="#F59E0B" stroke="#B45309" stroke-width="1.6"/>
        <circle cx="12" cy="18" r="1.4" fill="#92400E"/><circle cx="17" cy="16" r="1.4" fill="#92400E"/><circle cx="20" cy="20" r="1.4" fill="#92400E"/>
      `,
      flour: `
        <path d="M5 23c3-9 8-13 11-13s8 4 11 13z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.6"/>
        <circle cx="13" cy="17" r="1.4" fill="#CBD5E1"/><circle cx="18" cy="19" r="1.4" fill="#CBD5E1"/>
      `,
      tea_leaves: `
        <path d="M8 14q7-6 12 1q-7 6-12-1z" fill="#15803D" stroke="#052E16" stroke-width="1.3"/>
        <path d="M12 22q7-6 12 1q-7 6-12-1z" fill="#166534" stroke="#052E16" stroke-width="1.3"/>
      `,
      coconut_pulp: `
        <rect x="7" y="10" width="12" height="4.5" rx="2.2" fill="#FFFFFF" stroke="#D97706" stroke-width="1.4" transform="rotate(-16 13 12)"/>
        <rect x="12" y="18" width="13" height="4.5" rx="2.2" fill="#FEF3C7" stroke="#D97706" stroke-width="1.4" transform="rotate(14 18 20)"/>
      `,
      mud_sediment: `
        <path d="M16 6c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z" fill="#A16207" stroke="#713F12" stroke-width="1.8"/>
        <circle cx="14" cy="19" r="1.8" fill="#FDE68A" opacity="0.75"/><circle cx="19" cy="21" r="1.5" fill="#451A03" opacity="0.6"/>
      `,
      clay_cloud: `
        <path d="M16 6c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z" fill="#B45309" stroke="#78350F" stroke-width="1.8"/>
        <ellipse cx="16" cy="20" rx="4.5" ry="2.2" fill="#451A03" opacity="0.45"/>
      `,
      water: `
        <path d="M16 6c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.8"/>
        <circle cx="13.5" cy="18.5" r="2" fill="#FFFFFF" opacity="0.85"/>
      `,
      tea_liquid: `
        <path d="M16 6c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z" fill="#EA580C" stroke="#9A3412" stroke-width="1.8"/>
        <circle cx="13.5" cy="18.5" r="1.8" fill="#FED7AA" opacity="0.85"/>
      `,
      coconut_milk: `
        <path d="M16 6c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z" fill="#FFFDF7" stroke="#D97706" stroke-width="1.8"/>
        <circle cx="13.5" cy="18.5" r="1.8" fill="#FEF08A"/>
      `
    };
    const inner = map[subId] || `<circle cx="16" cy="16" r="8" fill="#94A3B8"/>`;
    return `<svg viewBox="0 0 32 32" class="sf-sub-mini-svg" aria-hidden="true">${inner}</svg>`;
  }

  return {
    tools,
    substances,
    waves,
    mixturePool,
    renderContainerSvg,
    renderSubstanceMiniSvg
  };
})();
