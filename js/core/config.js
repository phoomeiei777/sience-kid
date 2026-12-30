/* ข้อมูลแกนกลาง: โครงสร้างเกาะวิทยาศาสตร์ ป.6 (2 โลก เทอม 1–2, 6 หน่วย, ด่านบอส, เหรียญตรา 7 เหรียญ)
 * และยังคงข้อมูล tiers/topics/badges เดิมไว้เพื่อความเข้ากันได้กับมินิเกมเสริม 4 เกม
 */
window.SCIENCE_DATA = window.SCIENCE_DATA || {};

window.SCIENCE_DATA.p6Worlds = [
  {
    id: 'term1',
    label: 'เทอม 1',
    fullLabel: 'เล่ม 1 • เทอม 1',
    unitRange: 'หน่วย 1–3',
    icon: 'book_t1',
    theme: 'amber',
    bossPinClass: 'pin-observatory'
  },
  {
    id: 'term2',
    label: 'เทอม 2',
    fullLabel: 'เล่ม 2 • เทอม 2',
    unitRange: 'หน่วย 4–6',
    icon: 'book_t2',
    theme: 'sky',
    bossPinClass: 'pin-greenhouse'
  }
];

window.SCIENCE_DATA.p6Units = [
  {
    id: 'nutri-chef',
    unitNumber: 1,
    world: 'term1',
    shortName: 'เชฟโภชนาการ',
    title: 'เชฟโภชนาการ & ตะลุยทางเดินอาหาร',
    landmark: 'ครัวโภชนาการ',
    pinClass: 'pin-school',
    uiIcon: 'utensils',
    mechanicIcon: 'droplet_enzyme',
    accentTheme: 'coral',
    mechanicTag: 'จัดจาน + กดจังหวะ',
    phaseLabel: 'เฟส 2',
    cover: null, // เพิ่มเป็น 'assets/images/cover-u1.jpg' เมื่อสร้างภาพปก 3 มิติตอนท้าย
    standalonePage: 'games/unit1-nutri-chef.html',
    badgeId: 'p6_u1',
    topicsTag: 'อาหารและการย่อยอาหาร'
  },
  {
    id: 'separation-factory',
    unitNumber: 2,
    world: 'term1',
    shortName: 'โรงงานแยกสาร',
    title: 'โรงงานแยกสารสุดป่วน',
    landmark: 'โรงงานสายพาน',
    pinClass: 'pin-harbor',
    uiIcon: 'magnet',
    mechanicIcon: 'filter_funnel',
    accentTheme: 'amber',
    mechanicTag: 'สายพานแข่งเวลา',
    phaseLabel: 'เฟส 2',
    cover: null,
    standalonePage: 'games/unit2-separation.html',
    badgeId: 'p6_u2',
    topicsTag: 'การแยกสารเนื้อผสม'
  },
  {
    id: 'rock-fossil-lab',
    unitNumber: 3,
    world: 'term1',
    shortName: 'ล่าฟอสซิล',
    title: 'ล่าฟอสซิล & เตาหลอมวัฏจักรหิน',
    landmark: 'ถ้ำวัฏจักรหิน',
    pinClass: 'pin-greenhouse',
    uiIcon: 'hammer',
    mechanicIcon: 'fossil_shell',
    accentTheme: 'violet',
    mechanicTag: 'เตาหลอม + ขุดสำรวจ',
    phaseLabel: 'เฟส 2',
    cover: null,
    standalonePage: 'games/unit3-rock-fossil.html',
    badgeId: 'p6_u3',
    topicsTag: 'หินและซากดึกดำบรรพ์'
  },
  {
    id: 'eco-alert',
    unitNumber: 4,
    world: 'term2',
    shortName: 'เมืองชายฝั่ง',
    title: 'ผู้พิทักษ์เมืองชายฝั่ง',
    landmark: 'อ่าวลมบก-ลมทะเล',
    pinClass: 'pin-harbor',
    uiIcon: 'wind',
    mechanicIcon: 'shield_alert',
    accentTheme: 'emerald',
    mechanicTag: 'วางแผนรับมือภัย',
    phaseLabel: 'เฟส 3',
    cover: null,
    standalonePage: 'games/unit4-eco-alert.html',
    badgeId: 'p6_u4',
    topicsTag: 'ปรากฏการณ์ของโลกและภัยธรรมชาติ'
  },
  {
    id: 'eclipse-director',
    unitNumber: 5,
    world: 'term2',
    shortName: 'สุริยุปราคา',
    title: 'ผู้กำกับสุริยุปราคา',
    landmark: 'หอดูดาวอวกาศ',
    pinClass: 'pin-observatory',
    uiIcon: 'eclipse_sun',
    mechanicIcon: 'satellite',
    accentTheme: 'indigo',
    mechanicTag: 'จัดเงา + ดาวเทียม',
    phaseLabel: 'เฟส 3',
    cover: null,
    standalonePage: 'games/unit5-eclipse.html',
    badgeId: 'p6_u5',
    topicsTag: 'เงา อุปราคา และเทคโนโลยีอวกาศ'
  },
  {
    id: 'circuit-rescue',
    unitNumber: 6,
    world: 'term2',
    shortName: 'ช่างไฟจิ๋ว',
    title: 'ช่างไฟจิ๋ว กู้เมืองมืด',
    landmark: 'สถานีพลังงาน',
    pinClass: 'pin-school',
    uiIcon: 'lightbulb',
    mechanicIcon: 'bolt_circuit',
    accentTheme: 'sky',
    mechanicTag: 'ต่อวงจร + นักสืบไฟ',
    phaseLabel: 'เฟส 3',
    cover: null,
    standalonePage: 'games/unit6-circuit.html',
    badgeId: 'p6_u6',
    topicsTag: 'แรงไฟฟ้าและพลังงานไฟฟ้า'
  }
];

window.SCIENCE_DATA.p6Boss = {
  id: 'boss-gauntlet',
  unitNumber: 7,
  isBoss: true,
  world: 'boss',
  shortName: 'บอส ป.6',
  title: 'ปราสาทบอสสรุปรวม ป.6',
  landmark: 'ปราสาทบอส ป.6',
  uiIcon: 'crown_boss',
  mechanicIcon: 'boss_castle',
  accentTheme: 'gold',
  mechanicTag: 'รวมพลัง 6 หน่วย',
  requiredStars: 12,
  phaseLabel: 'เฟส 4',
  cover: null,
  standalonePage: 'games/boss-p6.html',
  badgeId: 'p6_boss',
  topicsTag: 'สรุปรวมวิทย์ ป.6 ทั้ง 6 หน่วย'
};

window.SCIENCE_DATA.p6Badges = [
  { id: 'p6_u1', unitId: 'nutri-chef', icon: 'utensils', theme: 'coral', name: 'เชฟโภชนาการ', rule: 'ผ่านด่านหน่วย 1 อาหารและการย่อยอาหาร' },
  { id: 'p6_u2', unitId: 'separation-factory', icon: 'magnet', theme: 'amber', name: 'จ้าวแยกสาร', rule: 'ผ่านด่านหน่วย 2 การแยกสารเนื้อผสม' },
  { id: 'p6_u3', unitId: 'rock-fossil-lab', icon: 'fossil_shell', theme: 'violet', name: 'นักล่าฟอสซิล', rule: 'ผ่านด่านหน่วย 3 หินและซากดึกดำบรรพ์' },
  { id: 'p6_u4', unitId: 'eco-alert', icon: 'shield_alert', theme: 'emerald', name: 'ผู้พิทักษ์ชายฝั่ง', rule: 'ผ่านด่านหน่วย 4 ปรากฏการณ์โลกและภัยธรรมชาติ' },
  { id: 'p6_u5', unitId: 'eclipse-director', icon: 'eclipse_sun', theme: 'indigo', name: 'ผู้กำกับอุปราคา', rule: 'ผ่านด่านหน่วย 5 เงา อุปราคา และอวกาศ' },
  { id: 'p6_u6', unitId: 'circuit-rescue', icon: 'lightbulb', theme: 'sky', name: 'ช่างไฟกู้เมือง', rule: 'ผ่านด่านหน่วย 6 แรงไฟฟ้าและพลังงานไฟฟ้า' },
  { id: 'p6_boss', unitId: 'boss-gauntlet', icon: 'crown_boss', theme: 'gold', name: 'แชมป์วิทย์ ป.6', rule: 'พิชิตด่านบอสสรุปรวมครบทั้ง 6 หน่วย' }
];

/* ข้อมูลเดิมสำหรับมินิเกมเสริม 4 เกม (Quiz, Sort, Memory, Blitz) */
window.SCIENCE_DATA.tiers = [
  {
    id: 'junior',
    shortLabel: 'ป.1–ป.2',
    label: 'ป.1–ป.2 นักสำรวจรุ่นจิ๋ว',
    icon: 'sprout_glass',
    colorClass: 'tier-green',
    desc: 'คำศัพท์เข้าใจง่าย สังเกตธรรมชาติและสิ่งรอบตัว'
  },
  {
    id: 'middle',
    shortLabel: 'ป.3–ป.4',
    label: 'ป.3–ป.4 นักสำรวจรุ่นเก่ง',
    icon: 'telescope',
    colorClass: 'tier-cyan',
    desc: 'วัฏจักรชีวิต ส่วนประกอบพืช ดาวเคราะห์ และการแยกสาร'
  },
  {
    id: 'senior',
    shortLabel: 'ป.5–ป.6',
    label: 'ป.5–ป.6 นักวิทยาศาสตร์น้อย',
    icon: 'rocket',
    colorClass: 'tier-amber',
    desc: 'ระบบนิเวศ การสังเคราะห์ด้วยแสง ดาราศาสตร์ และพลังงาน'
  }
];

window.SCIENCE_DATA.topics = [
  { id: 'all', label: 'รวมทุกหมวด', icon: 'sparkle_all', art: 'sparkle_all', isUiIcon: true },
  { id: 'animals', label: 'อาณาจักรสัตว์', icon: 'topic_animals', art: 'lion' },
  { id: 'plants', label: 'โลกของพืช', icon: 'topic_plants', art: 'sunflower' },
  { id: 'space', label: 'ระบบสุริยะ', icon: 'topic_space', art: 'saturn' },
  { id: 'env', label: 'สิ่งแวดล้อม', icon: 'topic_env', art: 'earth' }
];

window.SCIENCE_DATA.badges = [
  { id: 'first_win', icon: 'medal_star', name: 'ก้าวแรกนักสำรวจ', rule: 'เล่นจบเกมแรกสำเร็จ' },
  { id: 'quiz_master', icon: 'medal_target', name: 'แชมป์พิชิตคำถาม', rule: 'ได้ 3 ดาวในโหมดพิชิตคำถาม' },
  { id: 'eco_sorter', icon: 'medal_boxes', name: 'นักจำแนกมือโปร', rule: 'ได้ 3 ดาวในโหมดแยกหมวดหมู่' },
  { id: 'memory_wiz', icon: 'medal_brain', name: 'ความจำระดับอัจฉริยะ', rule: 'จับคู่ครบทุกใบในโหมดจับคู่คู่วิทย์' },
  { id: 'blitz_flash', icon: 'medal_bolt', name: 'สายฟ้าวิทย์ไว', rule: 'ทำคะแนนสายฟ้า 80+ ในโหมดจริงหรือมั่ว' },
  { id: 'star_20', icon: 'medal_crown', name: 'เหรียญทองนักวิทย์น้อย', rule: 'สะสมดาวรวมครบ 15 ดวงขึ้นไป' }
];
