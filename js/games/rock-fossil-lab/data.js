/* ข้อมูลเกม ป.6 หน่วยที่ 3: ล่าฟอสซิล & เตาหลอมวัฏจักรหิน (Rock & Fossil Lab)
 * อ้างอิงหลักสูตรวิทยาศาสตร์ ป.6 เล่ม 1 หน่วยที่ 3: หินและซากดึกดำบรรพ์
 * - ช่วงที่ 1: เตาหลอมวัฏจักรหิน (หินอัคนี / หินตะกอน / หินแปร + ประโยชน์ของหิน)
 * - ช่วงที่ 2: ขุดสำรวจฟอสซิลในชั้นหินตะกอน + ตีความสภาพแวดล้อมในอดีต
 */
window.SCIENCE_DATA = window.SCIENCE_DATA || {};

window.SCIENCE_DATA.rockFossil = (function () {
  /* 5 คันโยกกระบวนการทางธรณีวิทยาในเตาหลอมวัฏจักรหิน (ตรงหลักสูตร สสวท. ป.6 100%) */
  const processes = [
    {
      id: 'melt',
      name: 'หลอมเหลว',
      shortHint: 'หิน → แมกมา/ลาวา',
      keyHint: '1',
      icon: 'flame_magma',
      theme: 'coral',
      cycleTarget: 'magma',
      desc: 'หินเดิมได้รับความร้อนจัดใต้เปลือกโลกจนหลอมเหลวกลายเป็นแมกมา (หินหนืด)'
    },
    {
      id: 'cool_slow',
      name: 'เย็นตัวช้าใต้ดิน',
      shortHint: 'แมกมา → ผลึกใหญ่',
      keyHint: '2',
      icon: 'flame_magma',
      theme: 'amber',
      cycleTarget: 'igneous',
      desc: 'แมกมาเย็นตัวช้าๆ ใต้เปลือกโลก ตกผลึกแร่ขนาดใหญ่ เนื้อหยาบ แข็งแรง (หินอัคนีแทรกซอน)'
    },
    {
      id: 'cool_fast',
      name: 'เย็นตัวเร็วผิวโลก',
      shortHint: 'ลาวา → เนื้อละเอียด/พรุน',
      keyHint: '3',
      icon: 'flame_magma',
      theme: 'sky',
      cycleTarget: 'igneous',
      desc: 'ลาวาเย็นตัวรวดเร็วบนผิวโลก เกิดผลึกเล็กเนื้อละเอียดหรือมีรูพรุนฟองแก๊ส (หินอัคนีพุ)'
    },
    {
      id: 'sediment',
      name: 'ทับถม อัดแน่น เชื่อมประสาน',
      shortHint: 'ตะกอน → หินเป็นชั้น',
      keyHint: '4',
      icon: 'mountain_layers',
      theme: 'emerald',
      cycleTarget: 'sedimentary',
      desc: 'หินผุพัง กร่อน พัดพา ทับถม อัดแน่น และเชื่อมประสานตะกอนจนแข็งตัว (หินตะกอน)'
    },
    {
      id: 'metamorph',
      name: 'ความร้อน + ความดัน',
      shortHint: 'แปรสภาพหินเดิม',
      keyHint: '5',
      icon: 'gem_rock',
      theme: 'violet',
      cycleTarget: 'metamorphic',
      desc: 'หินเดิมได้รับความร้อนและความดันสูงใต้เปลือกโลกโดยไม่หลอมเหลว จนแปรสภาพ (หินแปร)'
    }
  ];

  /* คลังวัตถุดิบและหินทั้ง 3 ประเภท */
  const rocks = {
    magma: {
      id: 'magma',
      name: 'แมกมา / ลาวาร้อน',
      typeLabel: 'หินหนืดหลอมเหลว',
      cycleNode: 'magma',
      tone: 'coral',
      trait: 'หินหลอมเหลวร้อนจัดใต้เปลือกโลก'
    },
    shell_sediment: {
      id: 'shell_sediment',
      name: 'ตะกอนเปลือกหอย',
      typeLabel: 'ตะกอนวัตถุดิบ',
      cycleNode: 'sediment',
      tone: 'sky',
      trait: 'เศษเปลือกหอยและแคลเซียมคาร์บอเนตสะสมในทะเล'
    },
    mud_sediment: {
      id: 'mud_sediment',
      name: 'ตะกอนดินโคลน',
      typeLabel: 'ตะกอนวัตถุดิบ',
      cycleNode: 'sediment',
      tone: 'amber',
      trait: 'ตะกอนดินเหนียวเนื้อละเอียดทับถมกัน'
    },
    sand_sediment: {
      id: 'sand_sediment',
      name: 'ตะกอนเม็ดทราย',
      typeLabel: 'ตะกอนวัตถุดิบ',
      cycleNode: 'sediment',
      tone: 'amber',
      trait: 'เม็ดทรายที่ถูกน้ำและลมพัดพามาทับถม'
    },
    granite: {
      id: 'granite',
      name: 'หินแกรนิต',
      typeLabel: 'หินอัคนีแทรกซอน',
      cycleNode: 'igneous',
      tone: 'coral',
      trait: 'ผลึกแร่ขนาดใหญ่ เนื้อหยาบ แข็งแรงทนทาน',
      useCase: 'ทำครกหิน ปูพื้น และหินก่อสร้าง'
    },
    pumice: {
      id: 'pumice',
      name: 'หินพัมมิซ',
      typeLabel: 'หินอัคนีพุ',
      cycleNode: 'igneous',
      tone: 'amber',
      trait: 'มีรูพรุนฟองอากาศเต็มก้อน น้ำหนักเบา ลอยน้ำได้',
      useCase: 'ทำหินขัดผิวและวัสดุขัดถู'
    },
    basalt: {
      id: 'basalt',
      name: 'หินบะซอลต์',
      typeLabel: 'หินอัคนีพุ',
      cycleNode: 'igneous',
      tone: 'sky',
      trait: 'ลาวาเย็นตัวเร็วบนผิวโลก สีเทาเข้มเนื้อละเอียด แข็งแกร่งทนทาน',
      useCase: 'ทำหินก่อสร้างและปูพื้นถนน'
    },
    limestone: {
      id: 'limestone',
      name: 'หินปูน',
      typeLabel: 'หินตะกอน',
      cycleNode: 'sedimentary',
      tone: 'emerald',
      trait: 'เกิดจากการทับถมเชื่อมประสานเศษเปลือกหอยหรือตกตะกอนแคลเซียมคาร์บอเนต',
      useCase: 'ผลิตปูนซีเมนต์และปูนขาว'
    },
    shale: {
      id: 'shale',
      name: 'หินดินดาน',
      typeLabel: 'หินตะกอน',
      cycleNode: 'sedimentary',
      tone: 'emerald',
      trait: 'เนื้อละเอียด เรียงตัวเป็นชั้นบางๆ มักพบซากดึกดำบรรพ์',
      useCase: 'ทำอิฐ เซรามิก และแหล่งพบฟอสซิล'
    },
    sandstone: {
      id: 'sandstone',
      name: 'หินทราย',
      typeLabel: 'หินตะกอน',
      cycleNode: 'sedimentary',
      tone: 'emerald',
      trait: 'เม็ดทรายเชื่อมประสานกันแน่น เป็นชั้นสวยงาม',
      useCase: 'ทำหินลับมีดและแกะสลัก'
    },
    marble: {
      id: 'marble',
      name: 'หินอ่อน',
      typeLabel: 'หินแปร (จากหินปูน)',
      cycleNode: 'metamorphic',
      tone: 'violet',
      trait: 'แปรสภาพจากหินปูนด้วยความร้อนและความดัน ลวดลายสวยงาม',
      useCase: 'แกะสลักรูปปั้น ปูพื้น และโต๊ะหินอ่อน'
    },
    slate: {
      id: 'slate',
      name: 'หินชนวน',
      typeLabel: 'หินแปร (จากหินดินดาน)',
      cycleNode: 'metamorphic',
      tone: 'violet',
      trait: 'แปรสภาพจากหินดินดาน แซะเป็นแผ่นเรียบบาง แข็งทน',
      useCase: 'ทำกระดานชนวนและกระเบื้องมุงหลังคา'
    },
    gneiss: {
      id: 'gneiss',
      name: 'หินไนส์',
      typeLabel: 'หินแปร (จากหินแกรนิต)',
      cycleNode: 'metamorphic',
      tone: 'violet',
      trait: 'แปรสภาพจากหินแกรนิต มีริ้วแถบขนานสีเข้มสลับอ่อน แกร่งมาก',
      useCase: 'ทำครกหินและงานก่อสร้างรับแรงสูง'
    },
    quartzite: {
      id: 'quartzite',
      name: 'หินควอร์ตไซต์',
      typeLabel: 'หินแปร (จากหินทราย)',
      cycleNode: 'metamorphic',
      tone: 'violet',
      trait: 'แปรสภาพจากหินทราย เนื้อแกร่งเป็นประกายแวววาว',
      useCase: 'ทำกรวดก่อสร้างและวัสดุทนแรงเสียดสี'
    }
  };

  /* คลังออเดอร์เตาหลอม 8 แบบ (4 ออเดอร์ 1 ขั้น + 4 ออเดอร์ 2 ขั้น สุ่มเล่นรอบละ 4 ออเดอร์) */
  const forgeOrders = [
    {
      id: 'ord_granite',
      steps: 1,
      clientUse: 'ทำครกหินและพื้นแกร่ง',
      startRock: 'magma',
      targetRock: 'granite',
      sedimentHintRock: 'sandstone',
      clue: 'ทำให้แมกมาเย็นตัวช้าใต้เปลือกโลกเพื่อตกผลึกแร่ขนาดใหญ่',
      speech: 'ออเดอร์ทำครกหินและพื้นแกร่ง! ต้องการผลิตหินแกรนิต เลือกกระบวนการในเตาหลอมให้ถูกต้องนะ'
    },
    {
      id: 'ord_pumice',
      steps: 1,
      clientUse: 'ทำหินขัดผิวลอยน้ำได้',
      startRock: 'magma',
      targetRock: 'pumice',
      sedimentHintRock: 'sandstone',
      clue: 'ลาวาที่เย็นตัวเร็วบนผิวโลกจะกักฟองแก๊สจนเกิดรูพรุนเบา!',
      speech: 'ออเดอร์หินขัดผิวที่ลอยน้ำได้! ต้องการผลิตหินพัมมิซ เลือกกระบวนการให้ถูกต้องนะ'
    },
    {
      id: 'ord_limestone',
      steps: 1,
      clientUse: 'ผลิตปูนซีเมนต์ก่อสร้าง',
      startRock: 'shell_sediment',
      targetRock: 'limestone',
      sedimentHintRock: 'limestone',
      clue: 'นำตะกอนเปลือกหอยมาทับถม อัดแน่น และเชื่อมประสานเป็นหินตะกอน',
      speech: 'ออเดอร์ผลิตปูนซีเมนต์! ต้องการผลิตหินปูนจากตะกอนเปลือกหอย เลือกกระบวนการให้ถูกต้องนะ'
    },
    {
      id: 'ord_sandstone',
      steps: 1,
      clientUse: 'ทำหินลับมีดและแกะสลัก',
      startRock: 'sand_sediment',
      targetRock: 'sandstone',
      sedimentHintRock: 'sandstone',
      clue: 'นำตะกอนเม็ดทรายมาทับถม อัดแน่น และเชื่อมประสานกันเป็นหินตะกอน',
      speech: 'ออเดอร์ทำหินลับมีดและแกะสลัก! ต้องการผลิตหินทรายจากตะกอนเม็ดทราย เลือกกระบวนการให้ถูกต้องนะ'
    },
    {
      id: 'ord_marble',
      steps: 2,
      clientUse: 'แกะสลักรูปปั้นหินสีขาวสวย',
      startRock: 'shell_sediment',
      targetRock: 'marble',
      sedimentHintRock: 'limestone',
      clue: 'ขั้น 1: ทับถม อัดแน่น เชื่อมประสานตะกอนเปลือกหอยเป็น "หินปูน" → ขั้น 2: อัดความร้อน+ความดันเป็น "หินอ่อน"',
      speech: 'ออเดอร์ 2 ขั้น! ต้องการผลิตหินอ่อนสำหรับแกะสลักรูปปั้น ลองดูวัฏจักรหินแล้วทำทีละขั้นเลย'
    },
    {
      id: 'ord_slate',
      steps: 2,
      clientUse: 'ทำกระดานชนวนและกระเบื้องหลังคา',
      startRock: 'mud_sediment',
      targetRock: 'slate',
      sedimentHintRock: 'shale',
      clue: 'ขั้น 1: ทับถม อัดแน่น เชื่อมประสานตะกอนดินโคลนเป็น "หินดินดาน" → ขั้น 2: อัดความร้อน+ความดันเป็น "หินชนวน"',
      speech: 'ออเดอร์ 2 ขั้น! ต้องการผลิตหินชนวนสำหรับทำกระดานและหลังคา ลองดูวัฏจักรหินแล้วทำทีละขั้นเลย'
    },
    {
      id: 'ord_gneiss',
      steps: 2,
      clientUse: 'ทำเสาหินริ้วลายแข็งแกร่งพิเศษ',
      startRock: 'magma',
      targetRock: 'gneiss',
      sedimentHintRock: 'sandstone',
      clue: 'ขั้น 1: เย็นตัวช้าใต้ดินให้ได้ "หินแกรนิต" → ขั้น 2: อัดความร้อน+ความดันเป็น "หินไนส์"',
      speech: 'ออเดอร์ 2 ขั้น! ต้องการผลิตหินไนส์ลายริ้วแข็งแกร่งพิเศษ ลองดูวัฏจักรหินแล้วทำทีละขั้นเลย'
    },
    {
      id: 'ord_basalt',
      steps: 2,
      clientUse: 'ทำหินก่อสร้างและปูพื้นถนนแกร่ง',
      startRock: 'limestone',
      targetRock: 'basalt',
      sedimentHintRock: 'limestone',
      clue: 'ขั้น 1: หลอมเหลวหินปูนให้กลายเป็น "แมกมา/ลาวาร้อน" → ขั้น 2: เย็นตัวเร็วบนผิวโลกเป็น "หินบะซอลต์"',
      speech: 'ออเดอร์ 2 ขั้น! เปลี่ยนหินปูนในเตาให้กลายเป็นหินบะซอลต์สำหรับทำถนน ลองดูวัฏจักรหินแล้วทำทีละขั้นเลย'
    }
  ];

  /* กฎการเปลี่ยนชนิดหินจริงในเตาหลอมตามวัฏจักรหิน สสวท. ป.6 (บังคับผ่านแมกมาก่อนตกผลึกเป็นหินอัคนี) */
  function transformRock(currentRockId, processId, order) {
    const cur = rocks[currentRockId];
    if (!cur) return { blocked: true, hint: 'ไม่พบข้อมูลวัตถุดิบในเตา' };

    if (processId === 'melt') {
      if (currentRockId === 'magma') {
        return {
          blocked: true,
          hint: 'ตอนนี้เป็น "แมกมา / ลาวาร้อน" อยู่แล้ว! เลือกการเย็นตัวเพื่อตกผลึกเป็นหินอัคนีได้เลย'
        };
      }
      return {
        blocked: false,
        nextRock: 'magma',
        fx: 'melt',
        message: `หลอมเหลว "${cur.name}" ด้วยความร้อนจัดใต้เปลือกโลก → กลายเป็น "แมกมา / ลาวาร้อน"!`
      };
    }

    if (processId === 'cool_slow') {
      if (currentRockId !== 'magma') {
        return {
          blocked: true,
          hint: `ต้องกด "หลอมเหลว" ให้ "${cur.name}" กลายเป็นแมกมาก่อนนะ ถึงจะเย็นตัวช้าใต้ดินเป็นหินอัคนีแทรกซอนได้!`
        };
      }
      return {
        blocked: false,
        nextRock: 'granite',
        fx: 'magma_slow',
        message: 'แมกมาเย็นตัวช้าใต้ดิน → ตกผลึกใหญ่กลายเป็น "หินแกรนิต"!'
      };
    }

    if (processId === 'cool_fast') {
      if (currentRockId !== 'magma') {
        return {
          blocked: true,
          hint: `ต้องกด "หลอมเหลว" ให้ "${cur.name}" กลายเป็นแมกมา/ลาวาก่อนนะ ถึงจะเย็นตัวเร็วบนผิวโลกเป็นหินอัคนีพุได้!`
        };
      }
      const next = order && order.targetRock === 'basalt' ? 'basalt' : 'pumice';
      const nextMeta = rocks[next];
      return {
        blocked: false,
        nextRock: next,
        fx: 'magma_fast',
        message: `ลาวาเย็นตัวรวดเร็วบนผิวโลก → กลายเป็น "${nextMeta.name}" (${nextMeta.typeLabel})!`
      };
    }

    if (processId === 'sediment') {
      if (currentRockId === 'magma') {
        return {
          blocked: true,
          hint: 'แมกมาเป็นหินหนืดหลอมเหลว ยังผุพังเป็นตะกอนไม่ได้! ต้องให้เย็นตัวเป็นหินก่อนนะ'
        };
      }
      let next = (order && order.sedimentHintRock) || 'sandstone';
      if (currentRockId === 'shell_sediment') next = 'limestone';
      else if (currentRockId === 'mud_sediment') next = 'shale';
      else if (currentRockId === 'sand_sediment') next = 'sandstone';
      const nextMeta = rocks[next];
      return {
        blocked: false,
        nextRock: next,
        fx: 'sediment',
        message: `ทับถม อัดแน่น และเชื่อมประสานตะกอน → กลายเป็น "${nextMeta.name}" (${nextMeta.typeLabel})!`
      };
    }

    if (processId === 'metamorph') {
      if (cur.cycleNode === 'magma' || cur.cycleNode === 'sediment') {
        return {
          blocked: true,
          hint: `ต้องทำให้ "${cur.name}" แข็งตัวเป็นหินก่อน (เช่น เย็นตัวเป็นหินอัคนี หรือทับถมเชื่อมประสานเป็นหินตะกอน) แล้วค่อยอัดความร้อน+ความดันนะ!`
        };
      }
      const metaMap = {
        limestone: 'marble',
        shale: 'slate',
        granite: 'gneiss',
        sandstone: 'quartzite',
        pumice: 'gneiss',
        basalt: 'gneiss',
        marble: 'marble',
        slate: 'slate',
        gneiss: 'gneiss',
        quartzite: 'quartzite'
      };
      const next = metaMap[currentRockId] || 'gneiss';
      const nextMeta = rocks[next];
      return {
        blocked: false,
        nextRock: next,
        fx: 'metamorph',
        message: `อัดความร้อนและแรงดันสูง (ไม่หลอมเหลว) → "${cur.name}" แปรสภาพเป็น "${nextMeta.name}"!`
      };
    }

    return { blocked: true, hint: 'เลือกกระบวนการทางธรณีวิทยาเพื่อเปลี่ยนชนิดหิน' };
  }

  /* คลังโบนัส "ประโยชน์ของแร่ ป.6" (สสวท. หน่วยที่ 3) แสดงคั่นระหว่างช่วง 1 และช่วง 2 */
  const mineralBonuses = [
    {
      id: 'quartz',
      name: 'แร่ควอตซ์ (Quartz)',
      colorNote: 'ผลึกใสแข็งแกร่ง เป็นส่วนประกอบสำคัญในหินแกรนิตและทราย',
      correctUse: 'ผลิตกระจก แก้ว และชิ้นส่วนนาฬิกา',
      choices: [
        'ผลิตกระจก แก้ว และชิ้นส่วนนาฬิกา',
        'ทำแป้งฝุ่นทาตัวเนื้อเนียนนุ่ม',
        'ผสมยาสีฟันช่วยป้องกันฟันผุ'
      ],
      svg: `
        <svg viewBox="0 0 110 90" class="rf-mineral-svg" aria-hidden="true">
          <polygon points="55,8 72,30 68,78 42,78 38,30" fill="#E0F2FE" stroke="#0284C7" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="55,8 72,30 55,44 38,30" fill="#FFFFFF" opacity="0.85"/>
          <polygon points="30,36 42,46 42,78 24,78 22,50" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.6" stroke-linejoin="round"/>
          <polygon points="80,32 88,48 84,78 68,78 70,44" fill="#7DD3FC" stroke="#0284C7" stroke-width="2.6" stroke-linejoin="round"/>
        </svg>
      `
    },
    {
      id: 'gypsum',
      name: 'แร่ยิปซัม (Gypsum)',
      colorNote: 'เนื้ออ่อนสีขาว ขูดเป็นรอยง่าย',
      correctUse: 'ทำชอล์กเขียนกระดาน แผ่นฝ้าเพดาน และปูนปลาสเตอร์',
      choices: [
        'ทำชอล์กเขียนกระดาน แผ่นฝ้าเพดาน และปูนปลาสเตอร์',
        'ผลิตกระจกและเลนส์แว่นตา',
        'ทำไส้ดินสอดำเขียนหนังสือ'
      ],
      svg: `
        <svg viewBox="0 0 110 90" class="rf-mineral-svg" aria-hidden="true">
          <polygon points="24,68 32,26 78,22 86,62 60,78" fill="#FFFDF9" stroke="#94A3B8" stroke-width="3" stroke-linejoin="round"/>
          <path d="M32 26l28 18 26 18M60 44v34" fill="none" stroke="#CBD5E1" stroke-width="2.4"/>
          <path d="M38 36h26" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: 'fluorite',
      name: 'แร่ฟลูออไรต์ (Fluorite)',
      colorNote: 'ผลึกทรงลูกบาศก์สีม่วง-เขียวสวยงาม มีธาตุฟลูออรีน',
      correctUse: 'สกัดฟลูออไรด์ผสมยาสีฟันช่วยป้องกันฟันผุ',
      choices: [
        'สกัดฟลูออไรด์ผสมยาสีฟันช่วยป้องกันฟันผุ',
        'ทำแผ่นฝ้าเพดานและปูนปลาสเตอร์',
        'ทำครกหินและปูพื้นถนน'
      ],
      svg: `
        <svg viewBox="0 0 110 90" class="rf-mineral-svg" aria-hidden="true">
          <polygon points="55,14 82,28 82,62 55,76 28,62 28,28" fill="#C4B5FD" stroke="#6D28D9" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="55,14 82,28 55,42 28,28" fill="#EDE9FE"/>
          <polygon points="55,42 82,28 82,62 55,76" fill="#8B5CF6" opacity="0.72"/>
        </svg>
      `
    },
    {
      id: 'talc',
      name: 'แร่ทัลก์ (Talc)',
      colorNote: 'เป็นแร่ที่อ่อนที่สุดในธรรมชาติ สัมผัสลื่นมือสีขาวนวล',
      correctUse: 'บดละเอียดทำแป้งฝุ่นทาตัวและเครื่องสำอาง',
      choices: [
        'บดละเอียดทำแป้งฝุ่นทาตัวและเครื่องสำอาง',
        'ผลิตกระจก แก้ว และนาฬิกา',
        'ทำเสาเข็มและปูพื้นถนน'
      ],
      svg: `
        <svg viewBox="0 0 110 90" class="rf-mineral-svg" aria-hidden="true">
          <ellipse cx="55" cy="56" rx="34" ry="22" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3"/>
          <path d="M26 52c8-16 20-26 29-26s21 10 29 26c-14 10-44 10-58 0z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.4"/>
          <circle cx="44" cy="46" r="3" fill="#E2E8F0"/><circle cx="64" cy="44" r="2.5" fill="#E2E8F0"/>
        </svg>
      `
    }
  ];

  /* คลังสภาพแวดล้อมในอดีต 4 แบบ (พร้อมการ์ดภาพ SVG สีสดสำหรับช่วงที่ 2) */
  const environments = {
    ancient_sea: {
      id: 'ancient_sea',
      name: 'ทะเลโบราณ',
      sub: 'น้ำเค็ม / แนวปะการังน้ำตื้น',
      tone: 'sky',
      svg: `
        <svg viewBox="0 0 120 74" class="rf-env-svg" aria-hidden="true">
          <rect width="120" height="74" rx="14" fill="#E0F2FE"/>
          <circle cx="94" cy="18" r="10" fill="#FDE047"/>
          <path d="M0 36q15-8 30 0t30 0 30 0 30 0v38H0z" fill="#38BDF8"/>
          <path d="M0 48q20-6 40 0t40 0 40 0v26H0z" fill="#0284C7"/>
          <path d="M22 66c0-10 8-14 8-22M30 66c2-8 10-10 10-16" fill="none" stroke="#FB7185" stroke-width="4" stroke-linecap="round"/>
          <circle cx="72" cy="54" r="6" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
          <path d="M72 54a3 3 0 1 1 3-3" fill="none" stroke="#B45309" stroke-width="1.8"/>
        </svg>
      `
    },
    tropical_forest: {
      id: 'tropical_forest',
      name: 'ป่าชื้นเขตร้อนโบราณ',
      sub: 'พืชเฟิร์นหนาทึบ อากาศอบอุ่นชื้น',
      tone: 'emerald',
      svg: `
        <svg viewBox="0 0 120 74" class="rf-env-svg" aria-hidden="true">
          <rect width="120" height="74" rx="14" fill="#DCFCE7"/>
          <path d="M0 54q30-10 60 0t60 0v20H0z" fill="#22C55E"/>
          <rect x="26" y="34" width="8" height="28" rx="3" fill="#92400E"/>
          <circle cx="30" cy="28" r="16" fill="#16A34A"/>
          <rect x="78" y="30" width="9" height="32" rx="3" fill="#78350F"/>
          <circle cx="82" cy="24" r="18" fill="#15803D"/>
          <path d="M52 62c0-14 6-22 14-26M58 54l10-3M56 46l9-4" fill="none" stroke="#14532D" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `
    },
    mud_flat: {
      id: 'mud_flat',
      name: 'ลานโคลนริมน้ำยุคไดโนเสาร์',
      sub: 'พื้นดินชื้นริมตลิ่งที่มีสัตว์บกเดินผ่าน',
      tone: 'amber',
      svg: `
        <svg viewBox="0 0 120 74" class="rf-env-svg" aria-hidden="true">
          <rect width="120" height="74" rx="14" fill="#FEF3C7"/>
          <path d="M0 44h120v30H0z" fill="#D97706"/>
          <path d="M0 44q30-6 60 4t60-2v10H0z" fill="#38BDF8" opacity="0.65"/>
          <path d="M18 44l14-22 14 22z" fill="#B45309"/>
          <path d="M36 44l18-28 18 28z" fill="#92400E"/>
          <g fill="#78350F">
            <circle cx="62" cy="60" r="4"/><circle cx="56" cy="54" r="2.2"/><circle cx="62" cy="52" r="2.2"/><circle cx="68" cy="54" r="2.2"/>
            <circle cx="88" cy="62" r="4"/><circle cx="82" cy="56" r="2.2"/><circle cx="88" cy="54" r="2.2"/><circle cx="94" cy="56" r="2.2"/>
          </g>
        </svg>
      `
    },
    ancient_lake: {
      id: 'ancient_lake',
      name: 'ทะเลสาบน้ำจืดโบราณ',
      sub: 'แหล่งน้ำนิ่งที่มีตะกอนโคลนทับถมเร็ว',
      tone: 'violet',
      svg: `
        <svg viewBox="0 0 120 74" class="rf-env-svg" aria-hidden="true">
          <rect width="120" height="74" rx="14" fill="#EDE9FE"/>
          <path d="M0 42q28-14 58-4t62 2v34H0z" fill="#86EFAC"/>
          <ellipse cx="60" cy="54" rx="46" ry="14" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
          <path d="M48 54c6-5 14-5 20 0-6 5-14 5-20 0z" fill="#FFFFFF"/>
          <polygon points="68,54 75,50 75,58" fill="#FFFFFF"/>
        </svg>
      `
    }
  };

  /* คลังซากดึกดำบรรพ์ 5 ชนิด (สุ่ม 3 แหล่งขุดในแต่ละรอบ) */
  const fossils = [
    {
      id: 'ammonite',
      name: 'แอมโมไนต์ (หอยงวงช้างโบราณ)',
      shortName: 'แอมโมไนต์',
      fossilType: 'ซากดึกดำบรรพ์โครงร่างแข็ง',
      foundInRock: 'หินปูน / หินดินดาน (หินตะกอน)',
      envId: 'ancient_sea',
      fact: 'แอมโมไนต์เป็นสัตว์ทะเลโบราณ เมื่อพบในชั้นหินแสดงว่าพื้นที่นั้นเคยเป็นทะเลมาก่อน!',
      speech: 'ขุดพบแอมโมไนต์แล้ว! ลองทายซิว่าพื้นที่แห่งนี้ในอดีตเคยเป็นสภาพแวดล้อมแบบไหน',
      svg: `
        <svg viewBox="0 0 240 190" class="rf-fossil-svg" aria-hidden="true">
          <defs>
            <radialGradient id="rfAmmoGrad" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stop-color="#FEF3C7"/>
              <stop offset="65%" stop-color="#D97706"/>
              <stop offset="100%" stop-color="#78350F"/>
            </radialGradient>
          </defs>
          <ellipse cx="120" cy="98" rx="68" ry="62" fill="url(#rfAmmoGrad)" stroke="#451A03" stroke-width="4.5"/>
          <path d="M120 98c0-10 10-16 18-12 12 6 14 22 4 32-14 14-38 12-48-4-12-20-6-48 16-58 26-12 58 0 66 28 8 28-8 58-38 64" fill="none" stroke="#451A03" stroke-width="5" stroke-linecap="round"/>
          <g stroke="#78350F" stroke-width="3" stroke-linecap="round" opacity="0.7">
            <path d="M120 42v18M152 50l-10 15M174 78l-16 8M174 114l-16-6M148 144l-10-14M110 152l4-16M74 134l14-10M66 96l16 2M82 62l12 12"/>
          </g>
          <circle cx="120" cy="98" r="7" fill="#FEF3C7" stroke="#451A03" stroke-width="3"/>
        </svg>
      `
    },
    {
      id: 'fern',
      name: 'ใบเฟิร์นโบราณ',
      shortName: 'ใบเฟิร์นโบราณ',
      fossilType: 'ซากดึกดำบรรพ์รอยพิมพ์ทับ',
      foundInRock: 'หินดินดาน (หินตะกอน)',
      envId: 'tropical_forest',
      fact: 'รอยพิมพ์ใบเฟิร์นโบราณบ่งชี้ว่าบริเวณนี้ในอดีตเคยเป็นป่าชื้นเขตร้อนที่มีความอุดมสมบูรณ์!',
      speech: 'ขุดพบรอยพิมพ์ใบเฟิร์นโบราณแล้ว! พื้นที่นี้ในอดีตเคยเป็นสภาพแวดล้อมแบบไหนนะ',
      svg: `
        <svg viewBox="0 0 240 190" class="rf-fossil-svg" aria-hidden="true">
          <path d="M68 158C88 120 124 72 174 34" fill="none" stroke="#14532D" stroke-width="6" stroke-linecap="round"/>
          <g fill="#15803D" stroke="#052E16" stroke-width="2.4" stroke-linejoin="round">
            <path d="M84 136c-22-12-34-8-38 2 14 8 28 8 38-2z"/>
            <path d="M98 118c-24-12-38-8-42 2 16 8 30 8 42-2z"/>
            <path d="M114 98c-24-12-38-8-42 2 16 8 30 8 42-2z"/>
            <path d="M132 78c-20-11-32-7-36 2 14 7 26 7 36-2z"/>
            <path d="M150 58c-16-9-26-6-29 2 11 6 20 6 29-2z"/>
            <path d="M92 132c22 10 38 6 42-4-16-8-30-6-42 4z"/>
            <path d="M108 112c24 10 40 6 44-4-16-8-32-6-44 4z"/>
            <path d="M124 92c22 10 36 6 40-4-14-8-28-6-40 4z"/>
            <path d="M142 72c18 8 30 5 34-3-12-7-24-5-34 3z"/>
            <path d="M158 52c14 6 22 4 25-2-9-5-18-4-25 2z"/>
          </g>
        </svg>
      `
    },
    {
      id: 'dino_track',
      name: 'รอยเท้าไดโนเสาร์',
      shortName: 'รอยเท้าไดโนเสาร์',
      fossilType: 'ซากดึกดำบรรพ์ร่องรอย',
      foundInRock: 'หินทราย / หินโคลน (หินตะกอน)',
      envId: 'mud_flat',
      fact: 'รอยเท้าไดโนเสาร์เป็นซากดึกดำบรรพ์ร่องรอย แสดงว่าพื้นที่นี้เคยเป็นลานโคลนริมน้ำที่ไดโนเสาร์เดินผ่าน!',
      speech: 'ว้าว! ขุดพบรอยเท้าไดโนเสาร์แล้ว รอยเท้าขนาดใหญ่แบบนี้บอกสภาพแวดล้อมในอดีตแบบไหนนะ',
      svg: `
        <svg viewBox="0 0 240 190" class="rf-fossil-svg" aria-hidden="true">
          <g fill="#78350F" stroke="#451A03" stroke-width="4" stroke-linejoin="round">
            <path d="M94 120c0-18 12-30 26-30s26 12 26 30c0 16-10 34-26 34s-26-18-26-34z"/>
            <path d="M100 96L64 56c-6-8 2-18 10-12l36 36z"/>
            <path d="M112 88l8-56c2-10 14-10 16 0l8 56z"/>
            <path d="M140 96l36-40c8-6 16 4 10 12l-36 40z"/>
          </g>
          <g fill="#B45309" opacity="0.55">
            <ellipse cx="120" cy="124" rx="14" ry="18"/>
            <ellipse cx="82" cy="64" rx="6" ry="12" transform="rotate(-38 82 64)"/>
            <ellipse cx="120" cy="54" rx="6" ry="14"/>
            <ellipse cx="158" cy="64" rx="6" ry="12" transform="rotate(38 158 64)"/>
          </g>
        </svg>
      `
    },
    {
      id: 'ancient_fish',
      name: 'ปลาโบราณ',
      shortName: 'ปลาโบราณ',
      fossilType: 'ซากดึกดำบรรพ์โครงร่างแข็ง',
      foundInRock: 'หินดินดาน (หินตะกอน)',
      envId: 'ancient_lake',
      fact: 'ซากโครงกระดูกปลาโบราณที่สมบูรณ์มักเกิดในทะเลสาบหรือแหล่งน้ำนิ่งที่มีตะกอนโคลนปิดทับอย่างรวดเร็ว!',
      speech: 'ขุดพบโครงกระดูกปลาโบราณสุดสมบูรณ์! พื้นที่นี้ในอดีตเคยเป็นสภาพแวดล้อมแบบไหนนะ',
      svg: `
        <svg viewBox="0 0 240 190" class="rf-fossil-svg" aria-hidden="true">
          <g fill="none" stroke="#451A03" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M54 96c24-34 72-38 112-10l32-24-10 34 10 34-32-24c-40 28-88 24-112-10z" fill="#FEF3C7"/>
            <path d="M78 96h90"/>
            <path d="M98 74v44M114 70v52M130 72v48M146 78v36M160 84v24"/>
            <path d="M104 66l16-14 14 14M108 124l14 14 14-14"/>
          </g>
          <circle cx="74" cy="91" r="6" fill="#451A03"/>
        </svg>
      `
    },
    {
      id: 'coral',
      name: 'ปะการังโบราณ',
      shortName: 'ปะการังโบราณ',
      fossilType: 'ซากดึกดำบรรพ์โครงร่างแข็ง',
      foundInRock: 'หินปูน (หินตะกอน)',
      envId: 'ancient_sea',
      fact: 'ปะการังเจริญเติบโตได้ดีในทะเลน้ำตื้นที่อบอุ่นและมีแสงส่องถึง จึงช่วยบอกภูมิอากาศและทะเลโบราณได้!',
      speech: 'ขุดพบฟอสซิลปะการังโบราณแล้ว! แสดงว่าในอดีตบริเวณนี้เคยเป็นสภาพแวดล้อมแบบไหน',
      svg: `
        <svg viewBox="0 0 240 190" class="rf-fossil-svg" aria-hidden="true">
          <path d="M120 162V96M120 130l-34-34v-32M86 96l-24-14M120 116l36-32v-34M156 84l24-14M120 96l-14-42M120 96l16-46" fill="none" stroke="#9F1239" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M120 162V96M120 130l-34-34v-32M86 96l-24-14M120 116l36-32v-34M156 84l24-14M120 96l-14-42M120 96l16-46" fill="none" stroke="#FECDD3" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <g fill="#9F1239">
            <circle cx="86" cy="64" r="4"/><circle cx="106" cy="54" r="4"/><circle cx="136" cy="50" r="4"/><circle cx="156" cy="50" r="4"/>
          </g>
        </svg>
      `
    }
  ];

  /* วาดภาพ 3D Clay ของก้อนหิน / วัตถุดิบในเตาหลอม */
  function renderRockSvg(rockId, cls = 'rf-rock-svg') {
    const shapes = {
      magma: `
        <ellipse cx="100" cy="136" rx="64" ry="14" fill="rgba(239,68,68,0.28)"/>
        <path d="M44 124c-8-26 8-62 34-76 12-6 26-22 24-30 16 12 34 32 38 56 16 8 22 30 14 50-12 18-98 18-110 0z" fill="url(#rfMagmaG)" stroke="#991B1B" stroke-width="4"/>
        <path d="M74 118c0-18 12-34 26-44 14 10 26 26 26 44-16 8-36 8-52 0z" fill="#FDE047" opacity="0.88"/>
        <circle cx="82" cy="96" r="6" fill="#FFFFFF" opacity="0.7"/>
        <circle cx="118" cy="108" r="5" fill="#FED7AA" opacity="0.85"/>
      `,
      shell_sediment: `
        <ellipse cx="100" cy="136" rx="68" ry="14" fill="rgba(15,23,42,0.16)"/>
        <path d="M36 130c16-36 42-52 64-52s48 16 64 52c-22 12-106 12-128 0z" fill="#FEF3C7" stroke="#D97706" stroke-width="3.5"/>
        <g stroke="#BE123C" stroke-width="2.2">
          <path d="M62 118c0-12 16-16 24-6-4 8-12 12-24 6z" fill="#FDA4AF"/>
          <path d="M108 106c0-12 16-16 24-6-4 8-12 12-24 6z" fill="#FECDD3"/>
          <path d="M88 126c0-10 14-14 20-5-4 7-10 10-20 5z" fill="#FFF1F2"/>
        </g>
      `,
      mud_sediment: `
        <ellipse cx="100" cy="136" rx="68" ry="14" fill="rgba(15,23,42,0.16)"/>
        <path d="M34 130c16-34 40-48 66-48s50 14 66 48c-22 12-110 12-132 0z" fill="#B45309" stroke="#78350F" stroke-width="3.5"/>
        <path d="M52 118q48-12 96 0M62 104q38-10 76 0" fill="none" stroke="#FDE68A" stroke-width="3" opacity="0.55" stroke-linecap="round"/>
      `,
      sand_sediment: `
        <ellipse cx="100" cy="136" rx="68" ry="14" fill="rgba(15,23,42,0.16)"/>
        <path d="M34 130c18-38 42-54 66-54s48 16 66 54c-22 12-110 12-132 0z" fill="#FBBF24" stroke="#B45309" stroke-width="3.5"/>
        <g fill="#92400E" opacity="0.5">
          <circle cx="72" cy="114" r="3"/><circle cx="96" cy="98" r="2.8"/><circle cx="122" cy="112" r="3"/><circle cx="140" cy="122" r="2.6"/>
        </g>
      `,
      granite: `
        <ellipse cx="100" cy="138" rx="66" ry="14" fill="rgba(15,23,42,0.2)"/>
        <polygon points="44,122 56,56 106,36 154,60 162,118 124,140 66,138" fill="#E2E8F0" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="106,36 154,60 162,118 124,140 112,88" fill="#CBD5E1"/>
        <!-- ผลึกแร่ใหญ่สีดำ ขาว ชมพู -->
        <g>
          <rect x="68" y="72" width="12" height="10" rx="2" fill="#1E293B" transform="rotate(-12 74 77)"/>
          <rect x="94" y="56" width="14" height="11" rx="2" fill="#FDA4AF" transform="rotate(14 101 61)"/>
          <rect x="122" y="74" width="13" height="11" rx="2" fill="#1E293B" transform="rotate(-18 128 79)"/>
          <rect x="84" y="98" width="15" height="12" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
          <rect x="114" y="102" width="13" height="11" rx="2" fill="#FDA4AF" transform="rotate(20 120 107)"/>
          <rect x="64" y="106" width="12" height="10" rx="2" fill="#334155"/>
          <rect x="136" y="100" width="11" height="10" rx="2" fill="#FFFFFF"/>
        </g>
      `,
      pumice: `
        <ellipse cx="100" cy="138" rx="64" ry="13" fill="rgba(15,23,42,0.16)"/>
        <path d="M46 116c-6-32 14-64 52-68 38-4 64 20 60 56-4 28-28 36-58 36-32 0-50-6-54-24z" fill="#FEF3C7" stroke="#B45309" stroke-width="4"/>
        <!-- รูพรุนฟองอากาศเต็มก้อน -->
        <g fill="#D97706" opacity="0.65">
          <circle cx="72" cy="82" r="7"/><circle cx="96" cy="68" r="5.5"/><circle cx="126" cy="76" r="8"/>
          <circle cx="84" cy="108" r="6"/><circle cx="114" cy="102" r="7.5"/><circle cx="142" cy="104" r="5.5"/>
          <circle cx="64" cy="102" r="4.5"/><circle cx="102" cy="122" r="5"/><circle cx="132" cy="122" r="4.5"/>
        </g>
      `,
      basalt: `
        <ellipse cx="100" cy="138" rx="66" ry="14" fill="rgba(15,23,42,0.24)"/>
        <polygon points="48,128 42,74 74,42 134,46 158,82 148,132 88,140" fill="#334155" stroke="#0F172A" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="74,42 134,46 158,82 110,94 70,74" fill="#475569"/>
        <polygon points="110,94 158,82 148,132 88,140" fill="#1E293B"/>
        <g fill="#94A3B8" opacity="0.45">
          <circle cx="78" cy="66" r="2.2"/><circle cx="108" cy="64" r="2"/><circle cx="94" cy="106" r="2.2"/><circle cx="124" cy="112" r="2"/>
        </g>
      `,
      limestone: `
        <ellipse cx="100" cy="138" rx="66" ry="14" fill="rgba(15,23,42,0.18)"/>
        <rect x="44" y="54" width="112" height="82" rx="18" fill="#E7E5E4" stroke="#57534E" stroke-width="4"/>
        <path d="M46 82h108M46 108h108" stroke="#A8A29E" stroke-width="3.5" stroke-dasharray="10 6"/>
        <path d="M88 94c0-10 14-14 20-5-4 7-10 10-20 5z" fill="#D6D3D1" stroke="#57534E" stroke-width="2"/>
        <circle cx="128" cy="70" r="5" fill="#FFFFFF" opacity="0.7"/>
      `,
      shale: `
        <ellipse cx="100" cy="138" rx="68" ry="14" fill="rgba(15,23,42,0.2)"/>
        <g stroke="#334155" stroke-width="3.2" stroke-linejoin="round">
          <path d="M42 114h116l-8 20H50z" fill="#64748B"/>
          <path d="M40 94h120l-6 20H46z" fill="#94A3B8"/>
          <path d="M44 74h112l-6 20H50z" fill="#64748B"/>
          <path d="M50 56h100l-6 18H56z" fill="#CBD5E1"/>
        </g>
      `,
      sandstone: `
        <ellipse cx="100" cy="138" rx="66" ry="14" fill="rgba(15,23,42,0.18)"/>
        <rect x="44" y="54" width="112" height="82" rx="18" fill="#FDBA74" stroke="#C2410C" stroke-width="4"/>
        <path d="M46 78q54 8 108 0M46 104q54-8 108 0" fill="none" stroke="#EA580C" stroke-width="4" opacity="0.7"/>
        <g fill="#9A3412" opacity="0.45">
          <circle cx="68" cy="68" r="2.5"/><circle cx="102" cy="92" r="2.5"/><circle cx="136" cy="116" r="2.5"/>
        </g>
      `,
      marble: `
        <ellipse cx="100" cy="138" rx="66" ry="14" fill="rgba(15,23,42,0.18)"/>
        <polygon points="52,134 44,72 88,40 148,54 158,118 118,140" fill="#FFFFFF" stroke="#6D28D9" stroke-width="4" stroke-linejoin="round"/>
        <path d="M54 96q30-24 54-10t42-22M64 126q28-20 56-6t34-18" fill="none" stroke="#C4B5FD" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M62 72l20-16" stroke="#DDD6FE" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="132" cy="68" r="4" fill="#FDE047"/>
      `,
      slate: `
        <ellipse cx="100" cy="138" rx="68" ry="14" fill="rgba(15,23,42,0.22)"/>
        <g stroke="#1E1B4B" stroke-width="3.5" stroke-linejoin="round">
          <polygon points="44,124 62,102 158,108 142,134" fill="#334155"/>
          <polygon points="42,102 60,78 158,84 142,110" fill="#475569"/>
          <polygon points="46,78 68,54 156,62 138,86" fill="#64748B"/>
        </g>
        <path d="M72 64l64 5" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
      `,
      gneiss: `
        <ellipse cx="100" cy="138" rx="66" ry="14" fill="rgba(15,23,42,0.22)"/>
        <path d="M46 118c-4-34 14-66 54-72 40-6 60 22 58 58-2 26-26 36-58 36-32 0-50-4-54-22z" fill="#E2E8F0" stroke="#334155" stroke-width="4"/>
        <!-- ริ้วแถบขนานสีเข้มสลับอ่อนที่เป็นเอกลักษณ์ของหินไนส์ -->
        <path d="M52 78q48-16 96-2" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
        <path d="M48 100q52-14 106 0" fill="none" stroke="#6D28D9" stroke-width="7" stroke-linecap="round" opacity="0.72"/>
        <path d="M54 120q46-12 94 0" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
      `,
      quartzite: `
        <ellipse cx="100" cy="138" rx="64" ry="14" fill="rgba(15,23,42,0.18)"/>
        <polygon points="50,124 62,56 106,38 152,64 148,124 100,140" fill="#FCE7F3" stroke="#9D174D" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="106,38 152,64 102,94" fill="#FBCFE8"/>
        <path d="M74 72l12-10M118 96l10-8" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      `
    };
    const body = shapes[rockId] || shapes.granite;
    return `
      <svg viewBox="0 0 200 160" class="${cls}" aria-hidden="true">
        <defs>
          <linearGradient id="rfMagmaG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F97316"/>
            <stop offset="100%" stop-color="#DC2626"/>
          </linearGradient>
        </defs>
        ${body}
      </svg>
    `;
  }

  return {
    processes,
    rocks,
    forgeOrders,
    transformRock,
    mineralBonuses,
    environments,
    fossils,
    renderRockSvg
  };
})();
