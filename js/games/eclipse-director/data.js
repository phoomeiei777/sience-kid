/* ข้อมูลเกม ป.6 หน่วยที่ 5: ผู้กำกับสุริยุปราคา (Eclipse Director)
 * อ้างอิงหลักสูตรวิทยาศาสตร์ ป.6 เล่ม 2 หน่วยที่ 5: เงา อุปราคา และเทคโนโลยีอวกาศ
 * - ช่วงที่ 1: ซิมูเลเตอร์จัดวงโคจรอุปราคา คำนวณเงามืด (Umbra) และเงามัว (Penumbra) เรียลไทม์
 * - ช่วงที่ 2: ศูนย์ปล่อยดาวเทียมอวกาศ 4 ประเภท (อุตุนิยมวิทยา / สำรวจทรัพยากร THEOS / สื่อสาร Thaicom / นำทาง GPS)
 */
window.SCIENCE_DATA = window.SCIENCE_DATA || {};

window.SCIENCE_DATA.eclipseDirector = (function () {
  /* คลัง 5 ปรากฏการณ์อุปราคา (สุ่มเล่น 4 ภารกิจต่อรอบ: สุริยุปราคา 2 + จันทรุปราคา 2) */
  const eclipseCatalog = {
    solar_total: {
      id: 'solar_total',
      kind: 'solar',
      name: 'สุริยุปราคาเต็มดวง',
      tag: 'กลางวัน • เงามืดดวงจันทร์ตกบนโลก',
      prompt: 'จัดตำแหน่งและระยะห่างของดวงจันทร์ให้บังดวงอาทิตย์มิดทั้งดวงจนเห็นแสงโคโรนา!',
      clue: 'เลื่อนดวงจันทร์ไปอยู่ระหว่างดวงอาทิตย์กับโลก (ฝั่งซ้ายของโลก) และปรับระยะให้ "ใกล้โลก" จนปลายเงามืดแตะผิวโลก',
      speech: 'ภารกิจผู้กำกับ! จัดวงโคจรให้เกิดสุริยุปราคาเต็มดวง โดยบังดวงอาทิตย์มิดทั้งดวงจนเห็นแสงโคโรนา',
      explain: 'สุริยุปราคาเต็มดวงเกิดเมื่อ ดวงอาทิตย์–ดวงจันทร์–โลก เรียงตรงกัน และดวงจันทร์อยู่ใกล้โลกพอดีจนกรวย "เงามืด" ตกลงบนผิวโลก!'
    },
    solar_annular: {
      id: 'solar_annular',
      kind: 'solar',
      name: 'สุริยุปราคาวงแหวน',
      tag: 'กลางวัน • ขอบสว่างเป็นวงแหวนไฟ',
      prompt: 'จัดตำแหน่งและระยะของดวงจันทร์ให้บังกลางดวงอาทิตย์ แต่เหลือขอบสว่างเป็น "วงแหวนไฟ"!',
      clue: 'เลื่อนดวงจันทร์ไปอยู่ระหว่างดวงอาทิตย์กับโลก (ฝั่งซ้ายของโลก) แล้วปรับระยะให้ "ไกลโลก" จนปลายเงามืดไปไม่ถึงผิวโลก',
      speech: 'ภารกิจผู้กำกับ! จัดวงโคจรให้เกิดสุริยุปราคาวงแหวน เห็นขอบดวงอาทิตย์สว่างเป็นวงแหวนไฟรอบดวงจันทร์',
      explain: 'สุริยุปราคาวงแหวนเกิดเมื่อดวงจันทร์อยู่ระหว่างดวงอาทิตย์กับโลกในระยะ "ไกลโลก" ปลายกรวยเงามืดจึงสั้นกว่าจะถึงผิวโลก!'
    },
    solar_partial: {
      id: 'solar_partial',
      kind: 'solar',
      name: 'สุริยุปราคาบางส่วน',
      tag: 'กลางวัน • ผิวโลกอยู่ในเขตเงามัว',
      prompt: 'จัดตำแหน่งดวงจันทร์ให้บังดวงอาทิตย์เพียงบางส่วน โดยให้ "เงามัว" ทาบบนผิวโลก!',
      clue: 'เลื่อนดวงจันทร์ไปฝั่งซ้ายของโลก แต่ให้เยื้องขึ้นหรือลงจากแนวเส้นตรงเล็กน้อยเพื่อให้เงามัวตกลงบนโลก',
      speech: 'ภารกิจผู้กำกับ! จัดวงโคจรให้เกิดสุริยุปราคาบางส่วน เห็นดวงอาทิตย์แหว่งไปบางส่วนภายใต้เขตเงามัว',
      explain: 'สุริยุปราคาบางส่วนเกิดเมื่อผู้สังเกตบนโลกอยู่ในเขต "เงามัว" ของดวงจันทร์ จึงเห็นดวงอาทิตย์ถูกบังเพียงบางส่วน!'
    },
    lunar_total: {
      id: 'lunar_total',
      kind: 'lunar',
      name: 'จันทรุปราคาเต็มดวง',
      tag: 'กลางคืน • พระจันทร์สีแดงอิฐในเงามืดโลก',
      prompt: 'จัดตำแหน่งดวงจันทร์ให้เคลื่อนเข้าไปใน "เงามืดของโลก" ทั้งดวงจนกลายเป็นสีแดงอิฐ!',
      clue: 'เลื่อนดวงจันทร์ไปอยู่ด้านหลังโลก (ฝั่งขวาของโลก) ให้ตรงแนวเส้นตรงกลางกรวยเงามืดของโลกพอดี',
      speech: 'ภารกิจผู้กำกับ! จัดวงโคจรให้เกิดจันทรุปราคาเต็มดวง ดวงจันทร์อยู่ในเงามืดของโลกทั้งดวงจนเห็นเป็นสีแดงอิฐ',
      explain: 'จันทรุปราคาเต็มดวงเกิดในคืนวันเพ็ญเมื่อ ดวงอาทิตย์–โลก–ดวงจันทร์ เรียงตรงกัน และดวงจันทร์เข้าสู่ "เงามืดของโลก" ทั้งดวง!'
    },
    lunar_partial: {
      id: 'lunar_partial',
      kind: 'lunar',
      name: 'จันทรุปราคาบางส่วน',
      tag: 'กลางคืน • ดวงจันทร์แหว่งเข้าเงามืดบางส่วน',
      prompt: 'จัดตำแหน่งดวงจันทร์ให้เคลื่อนเข้าสู่ขอบ "เงามืดของโลก" เพียงบางส่วนจนเห็นดวงจันทร์เว้าแหว่ง!',
      clue: 'เลื่อนดวงจันทร์ไปด้านหลังโลก (ฝั่งขวาของโลก) แต่เยื้องขึ้นหรือลงเล็กน้อยให้อยู่ตรงขอบระหว่างเงามืดกับเงามัวของโลก',
      speech: 'ภารกิจผู้กำกับ! จัดวงโคจรให้เกิดจันทรุปราคาบางส่วน ให้ดวงจันทร์เข้าสู่เงามืดของโลกเพียงบางส่วน',
      explain: 'จันทรุปราคาบางส่วนเกิดเมื่อดวงจันทร์เคลื่อนเข้าไปใน "เงามืดของโลก" เพียงบางส่วน และอีกส่วนยังอยู่ในเงามัว!'
    }
  };

  /* คำนวณสถานะอุปราคาจากมุม (0..360°) และระยะห่างจากโลก (0=ใกล้, 100=ไกล) */
  function normalizeAngle(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function classifyOrbit(angleDeg, dist) {
    const a = normalizeAngle(angleDeg);
    const solarDiff = Math.abs(a - 180);
    const lunarDiff = Math.min(a, 360 - a);

    if (solarDiff <= 7.5) {
      if (dist <= 51) {
        return { id: 'solar_total', label: 'สุริยุปราคาเต็มดวง', solarDiff, lunarDiff };
      }
      return { id: 'solar_annular', label: 'สุริยุปราคาวงแหวน', solarDiff, lunarDiff };
    }
    if (solarDiff <= 22) {
      return { id: 'solar_partial', label: 'สุริยุปราคาบางส่วน', solarDiff, lunarDiff };
    }
    if (lunarDiff <= 8.5) {
      return { id: 'lunar_total', label: 'จันทรุปราคาเต็มดวง', solarDiff, lunarDiff };
    }
    if (lunarDiff <= 23) {
      return { id: 'lunar_partial', label: 'จันทรุปราคาบางส่วน', solarDiff, lunarDiff };
    }
    return { id: 'none', label: 'ยังไม่เกิดอุปราคา', solarDiff, lunarDiff };
  }

  /* 4 สถานีปล่อยดาวเทียมอวกาศ (ช่วงที่ 2) */
  const satellites = [
    {
      id: 'weather',
      name: 'ดาวเทียมอุตุนิยมวิทยา',
      example: 'เช่น Himawari / Meteosat',
      shortHint: 'ตรวจเมฆ พายุ พยากรณ์อากาศ',
      keyHint: '1',
      theme: 'sky',
      icon: 'wind'
    },
    {
      id: 'resource',
      name: 'ดาวเทียมสำรวจทรัพยากร',
      example: 'เช่น ธีออส (THEOS) ของไทย',
      shortHint: 'สำรวจป่า ไฟป่า น้ำท่วม เกษตร',
      keyHint: '2',
      theme: 'emerald',
      icon: 'globe_earth'
    },
    {
      id: 'comm',
      name: 'ดาวเทียมสื่อสาร',
      example: 'เช่น ไทยคม (Thaicom)',
      shortHint: 'ส่งสัญญาณทีวี อินเทอร์เน็ต',
      keyHint: '3',
      theme: 'violet',
      icon: 'radar_signal'
    },
    {
      id: 'nav',
      name: 'ดาวเทียมนำทาง',
      example: 'เช่น ระบบ GPS',
      shortHint: 'ระบุพิกัด นำทางเรือ/เครื่องบิน',
      keyHint: '4',
      theme: 'amber',
      icon: 'satellite'
    }
  ];

  /* 4 ภารกิจปล่อยดาวเทียมแนวคิดวิเคราะห์ ป.6 (ไม่บอกชื่อประเภทดาวเทียมในโจทย์) */
  const satelliteMissions = [
    {
      id: 'sat_storm',
      eventVisual: 'typhoon',
      badge: 'ภารกิจอวกาศ • ฝั่งอ่าวไทย',
      title: 'กลุ่มเมฆขนาดมหึมากำลังก่อตัวหมุนวนกลางทะเล!',
      prompt: 'ศูนย์เตือนภัยต้องติดตามทิศทางลมและปริมาณเมฆฝนตลอด 24 ชั่วโมง ควรปล่อยดาวเทียมชนิดใด?',
      targetSat: 'weather',
      speech: 'กลุ่มเมฆขนาดมหึมากำลังก่อตัวหมุนวนกลางทะเล ศูนย์เตือนภัยต้องติดตามทิศทางพายุและพยากรณ์อากาศ ควรปล่อยดาวเทียมชนิดใด',
      explain: 'ถูกต้อง! "ดาวเทียมอุตุนิยมวิทยา" (เช่น Himawari) ใช้ถ่ายภาพกลุ่มเมฆ ติดตามพายุหมุน และพยากรณ์สภาพอากาศ!'
    },
    {
      id: 'sat_wildfire',
      eventVisual: 'wildfire',
      badge: 'ภารกิจอวกาศ • ภาคเหนือและพื้นที่ป่า',
      title: 'เกิดจุดความร้อนไฟป่าลุกลามหลายจุดบนเทือกเขาสูง!',
      prompt: 'เจ้าหน้าที่ต้องถ่ายภาพความละเอียดสูงเพื่อประเมินพื้นที่ป่าเสียหายและพื้นที่เกษตร ควรใช้ดาวเทียมชนิดใด?',
      targetSat: 'resource',
      speech: 'เกิดไฟป่าลุกลามบนเทือกเขาสูง เจ้าหน้าที่ต้องถ่ายภาพประเมินพื้นที่ป่าไม้และทรัพยากรธรรมชาติ ควรปล่อยดาวเทียมชนิดใด',
      explain: 'เยี่ยมมาก! "ดาวเทียมสำรวจทรัพยากร" (เช่น ดาวเทียมธีออส THEOS ของไทย) ใช้ติดตามไฟป่า ป่าไม้ น้ำท่วม และพื้นที่เกษตร!'
    },
    {
      id: 'sat_signal',
      eventVisual: 'signal_lost',
      badge: 'ภารกิจอวกาศ • ชุมชนห่างไกลบนดอย',
      title: 'หมู่บ้านกลางหุบเขาถูกตัดขาด ไม่มีสัญญาณโทรทัศน์และอินเทอร์เน็ต!',
      prompt: 'ต้องส่งต่อคลื่นสัญญาณข้ามภูเขาและถ่ายทอดการเรียนทางไกลให้ถึงโรงเรียน ควรใช้ดาวเทียมชนิดใด?',
      targetSat: 'comm',
      speech: 'หมู่บ้านกลางหุบเขาถูกตัดขาด ไม่มีสัญญาณโทรทัศน์และอินเทอร์เน็ต ต้องส่งต่อคลื่นสัญญาณทางไกล ควรปล่อยดาวเทียมชนิดใด',
      explain: 'สุดยอด! "ดาวเทียมสื่อสาร" (เช่น ดาวเทียมไทยคม Thaicom) ทำหน้าที่ทวนและส่งต่อสัญญาณโทรทัศน์ โทรศัพท์ และอินเทอร์เน็ต!'
    },
    {
      id: 'sat_ship',
      eventVisual: 'lost_ship',
      badge: 'ภารกิจอวกาศ • กลางมหาสมุทร',
      title: 'เรือวิจัยหลงทิศกลางหมอกหนา ส่งสัญญาณขอพิกัดด่วน!',
      prompt: 'ทีมกู้ภัยต้องระบุตำแหน่งละติจูด–ลองจิจูดที่แม่นยำและนำร่องเรือกลับฝั่ง ควรใช้ดาวเทียมชนิดใด?',
      targetSat: 'nav',
      speech: 'เรือวิจัยหลงทิศกลางหมอกหนา ทีมกู้ภัยต้องระบุพิกัดตำแหน่งที่แม่นยำเพื่อนำทางเรือกลับฝั่ง ควรปล่อยดาวเทียมชนิดใด',
      explain: 'ถูกต้อง! "ดาวเทียมนำทาง" (เช่น ระบบ GPS) ใช้ระบุพิกัดตำแหน่งบนพื้นโลกและนำทางเรือ เครื่องบิน รถยนต์ และภารกิจกู้ภัย!'
    }
  ];

  /* คำนวณเรขาคณิตของเวทีอวกาศ SVG (viewBox="0 0 600 280") */
  function computeOrbitGeometry(angleDeg, dist) {
    const sunX = 54;
    const sunY = 140;
    const sunR = 42;
    const earthX = 350;
    const earthY = 140;
    const earthR = 32;
    const moonR = 13;

    const a = normalizeAngle(angleDeg);
    const rad = (a * Math.PI) / 180;
    const orbitR = 72 + (Math.max(0, Math.min(100, dist)) / 100) * 44; // 72..116
    const moonX = earthX + Math.cos(rad) * orbitR;
    const moonY = earthY + Math.sin(rad) * orbitR;

    // กรวยเงามืดของดวงจันทร์ยาว 62px ไปทางขวา (ใกล้โลก -> ปลายกรวยแตะผิวโลก; ไกลโลก -> สั้นกว่าจะถึงโลก!)
    const moonUmbraTipX = moonX + 62;
    const moonUmbraPoints = `${moonX.toFixed(1)},${(moonY - moonR).toFixed(1)} ${moonUmbraTipX.toFixed(1)},${moonY.toFixed(1)} ${moonX.toFixed(1)},${(moonY + moonR).toFixed(1)}`;
    const moonPenEndX = Math.min(590, moonX + 145);
    const moonPenPoints = `${moonX.toFixed(1)},${(moonY - moonR).toFixed(1)} ${moonPenEndX.toFixed(1)},${(moonY - 34).toFixed(1)} ${moonPenEndX.toFixed(1)},${(moonY + 34).toFixed(1)} ${moonX.toFixed(1)},${(moonY + moonR).toFixed(1)}`;

    // กรวยเงามืดและเงามัวของโลกทอดไปทางขวาเสมอ
    const earthUmbraPoints = `${earthX},${earthY - earthR} 588,${earthY - 7} 588,${earthY + 7} ${earthX},${earthY + earthR}`;
    const earthPenPoints = `${earthX},${earthY - earthR} 588,${earthY - 68} 588,${earthY + 68} ${earthX},${earthY + earthR}`;

    const cls = classifyOrbit(a, dist);
    const isMoonInEarthShadow = cls.id === 'lunar_total' || cls.id === 'lunar_partial';

    return {
      sunX,
      sunY,
      sunR,
      earthX,
      earthY,
      earthR,
      moonX,
      moonY,
      moonR,
      orbitR,
      moonUmbraPoints,
      moonPenPoints,
      earthUmbraPoints,
      earthPenPoints,
      isMoonInEarthShadow,
      classification: cls
    };
  }

  /* วาดจอมอนิเตอร์ "ภาพที่เห็นจากโลก" สดๆ ตามมุมและระยะห่างของดวงจันทร์ */
  function renderTelescopeSvg(angleDeg, dist) {
    const a = normalizeAngle(angleDeg);
    const cls = classifyOrbit(a, dist);
    const solarOffset = a - 180; // 0 = ตรงกลางดวงอาทิตย์
    const lunarOffset = a > 180 ? a - 360 : a; // 0 = ตรงกลางเงามืดโลก

    // โหมดมองเห็นดวงอาทิตย์ (ฝั่งสุริยุปราคา)
    if (Math.abs(solarOffset) <= 36) {
      const sunR = 34;
      // ระยะใกล้โลก (dist=0) ดวงจันทร์ดูใหญ่กว่าดวงอาทิตย์ (r=38), ระยะไกลโลก (dist=100) เล็กกว่า (r=26)
      const appMoonR = 38 - (dist / 100) * 12;
      const dx = solarOffset * 2.5;
      const dy = solarOffset * 0.45;
      const isTotal = cls.id === 'solar_total';
      const isAnnular = cls.id === 'solar_annular';

      return `
        <svg viewBox="0 0 180 140" class="ed-scope-svg" role="img" aria-label="ภาพที่เห็นจากโลก: ${cls.label}">
          <defs>
            <radialGradient id="edCorona" cx="50%" cy="50%" r="50%">
              <stop offset="52%" stop-color="#FEF08A" stop-opacity="0.95"/>
              <stop offset="76%" stop-color="#F59E0B" stop-opacity="0.4"/>
              <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="180" height="140" rx="16" fill="${isTotal ? '#0B1026' : '#1E293B'}"/>
          ${isTotal ? `<circle cx="90" cy="70" r="60" fill="url(#edCorona)" class="ed-corona-pulse"/>` : ''}
          ${isAnnular ? `<circle cx="90" cy="70" r="46" fill="url(#edCorona)"/>` : ''}
          <!-- ดวงอาทิตย์ -->
          <circle cx="90" cy="70" r="${sunR}" fill="#FDE047" stroke="#F59E0B" stroke-width="2.5"/>
          <!-- ดวงจันทร์บังหน้าดวงอาทิตย์ -->
          <circle cx="${(90 + dx).toFixed(1)}" cy="${(70 + dy).toFixed(1)}" r="${appMoonR.toFixed(1)}" fill="#0F172A" stroke="${isTotal ? '#FEF08A' : '#334155'}" stroke-width="${isTotal ? '1.8' : '1'}"/>
          <text x="90" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#E2E8F0" font-family="Prompt,sans-serif">${cls.label}</text>
        </svg>
      `;
    }

    // โหมดมองเห็นดวงจันทร์ (ฝั่งจันทรุปราคา)
    if (Math.abs(lunarOffset) <= 36) {
      const isTotal = cls.id === 'lunar_total';
      const shDx = lunarOffset * 2.4;
      const moonFill = isTotal ? '#B45309' : '#E2E8F0';
      return `
        <svg viewBox="0 0 180 140" class="ed-scope-svg" role="img" aria-label="ภาพที่เห็นจากโลก: ${cls.label}">
          <defs>
            <clipPath id="edMoonClip"><circle cx="90" cy="68" r="34"/></clipPath>
          </defs>
          <rect width="180" height="140" rx="16" fill="#0B1026"/>
          <g fill="#FFFFFF" opacity="0.7">
            <circle cx="26" cy="24" r="1.4"/><circle cx="152" cy="30" r="1.6"/><circle cx="34" cy="102" r="1.2"/><circle cx="146" cy="96" r="1.4"/>
          </g>
          <!-- ดวงจันทร์ -->
          <circle cx="90" cy="68" r="34" fill="${moonFill}" stroke="${isTotal ? '#EA580C' : '#94A3B8'}" stroke-width="2.4"/>
          <g fill="${isTotal ? '#7C2D12' : '#CBD5E1'}" opacity="0.6" clip-path="url(#edMoonClip)">
            <circle cx="78" cy="58" r="7"/><circle cx="104" cy="76" r="9"/><circle cx="96" cy="52" r="5"/>
          </g>
          <!-- เงามืดของโลกทอดทับดวงจันทร์ -->
          ${
            !isTotal
              ? `<circle cx="${(90 - shDx).toFixed(1)}" cy="68" r="40" fill="rgba(15, 23, 42, 0.88)" clip-path="url(#edMoonClip)"/>`
              : `<circle cx="90" cy="68" r="34" fill="rgba(185, 28, 28, 0.34)"/>`
          }
          <text x="90" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="${isTotal ? '#FDBA74' : '#E2E8F0'}" font-family="Prompt,sans-serif">${cls.label}</text>
        </svg>
      `;
    }

    // นอกแนวอุปราคา
    return `
      <svg viewBox="0 0 180 140" class="ed-scope-svg" role="img" aria-label="ภาพที่เห็นจากโลก: ยังไม่เกิดอุปราคา">
        <rect width="180" height="140" rx="16" fill="#0F172A"/>
        <g fill="#FFFFFF" opacity="0.75">
          <circle cx="30" cy="28" r="1.5"/><circle cx="148" cy="24" r="1.6"/><circle cx="136" cy="94" r="1.3"/><circle cx="42" cy="98" r="1.4"/>
        </g>
        <circle cx="62" cy="64" r="22" fill="#FDE047" stroke="#F59E0B" stroke-width="2"/>
        <circle cx="122" cy="64" r="14" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>
        <text x="90" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#94A3B8" font-family="Prompt,sans-serif">ยังไม่ตรงแนวอุปราคา</text>
      </svg>
    `;
  }

  /* วาดฉากโลกจากอวกาศสำหรับช่วงที่ 2 (เหตุการณ์บนโลก + ดาวเทียมโคจรและคลื่นเรดาร์) */
  function renderSatelliteStageSvg(mission, launchedSatId) {
    const ev = mission.eventVisual;
    let eventMarker = '';
    if (ev === 'typhoon') {
      eventMarker = `
        <g class="ed-event-spin" transform="translate(310, 122)">
          <circle r="24" fill="rgba(224,242,254,0.35)" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="14 8"/>
          <circle r="12" fill="rgba(56,189,248,0.65)" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="8 6"/>
          <circle r="4" fill="#FFFFFF"/>
        </g>
      `;
    } else if (ev === 'wildfire') {
      eventMarker = `
        <g class="ed-event-pulse" transform="translate(274, 110)">
          <circle r="20" fill="rgba(239,68,68,0.3)"/>
          <path d="M0-14c6 7 10 12 10 18a10 10 0 0 1-20 0c0-6 4-11 10-18z" fill="#F97316" stroke="#FEF08A" stroke-width="2"/>
          <path d="M0-4c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z" fill="#FEF08A"/>
        </g>
      `;
    } else if (ev === 'signal_lost') {
      eventMarker = `
        <g class="ed-event-pulse" transform="translate(284, 108)">
          <circle r="20" fill="rgba(167,139,250,0.3)"/>
          <path d="M0 14V-6M-9-2a12 12 0 0 1 18 0M-14-7a18 18 0 0 1 28 0" fill="none" stroke="#FDE047" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M-8 8l16-16" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
        </g>
      `;
    } else {
      eventMarker = `
        <g class="ed-event-pulse" transform="translate(324, 146)">
          <circle r="19" fill="rgba(251,191,36,0.32)"/>
          <path d="M-12 2h24l-4 8h-16z" fill="#FBBF24" stroke="#78350F" stroke-width="2"/>
          <path d="M0-10v12l10-6z" fill="#FFFFFF"/>
          <text y="-14" text-anchor="middle" font-size="10" font-weight="800" fill="#FEF08A" font-family="Fredoka,sans-serif">SOS</text>
        </g>
      `;
    }

    const satelliteOrbiter = launchedSatId
      ? `
        <g class="ed-sat-orbit-group">
          <!-- ลำแสงเรดาร์สแกนลงสู่โลก -->
          <polygon class="ed-radar-cone" points="418,68 320,130 356,144" fill="rgba(56,189,248,0.28)" stroke="#7DD3FC" stroke-width="1.6" stroke-dasharray="5 4"/>
          <!-- ตัวดาวเทียมกางแผงโซลาร์ -->
          <g transform="translate(422, 62) rotate(-20)">
            <rect x="-32" y="-7" width="22" height="14" rx="2" fill="#2563EB" stroke="#BAE6FD" stroke-width="1.8"/>
            <rect x="10" y="-7" width="22" height="14" rx="2" fill="#2563EB" stroke="#BAE6FD" stroke-width="1.8"/>
            <rect x="-10" y="-10" width="20" height="20" rx="4" fill="#FBBF24" stroke="#92400E" stroke-width="2"/>
            <path d="M0 10v8M-7 18q7 5 14 0" fill="none" stroke="#E2E8F0" stroke-width="2.4" stroke-linecap="round"/>
          </g>
        </g>
      `
      : '';

    return `
      <svg viewBox="0 0 600 236" class="ed-sat-stage-svg" role="img" aria-label="ฉากโลกจากอวกาศและวงโคจรดาวเทียม">
        <defs>
          <radialGradient id="edSpaceBg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#1E1B4B"/>
            <stop offset="100%" stop-color="#090D1F"/>
          </radialGradient>
          <radialGradient id="edEarthGrad" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="70%" stop-color="#0284C7"/>
            <stop offset="100%" stop-color="#0369A1"/>
          </radialGradient>
        </defs>
        <rect width="600" height="236" fill="url(#edSpaceBg)"/>
        <!-- ดาวระยิบระยับ -->
        <g class="ea-stars-twinkle" fill="#FFFFFF">
          <circle cx="52" cy="36" r="2"/><circle cx="118" cy="72" r="1.5"/><circle cx="164" cy="28" r="2.2"/>
          <circle cx="482" cy="40" r="2"/><circle cx="540" cy="88" r="1.8"/><circle cx="514" cy="186" r="2.2"/>
          <circle cx="84" cy="192" r="1.8"/><circle cx="430" cy="198" r="1.6"/>
        </g>
        <!-- วงโคจรดาวเทียม -->
        <ellipse cx="300" cy="126" rx="164" ry="74" transform="rotate(-14 300 126)" fill="none" stroke="rgba(165,180,252,0.45)" stroke-width="2.5" stroke-dasharray="8 7"/>
        <!-- โลก 3D -->
        <circle cx="300" cy="126" r="74" fill="url(#edEarthGrad)" stroke="#7DD3FC" stroke-width="3.5"/>
        <!-- แผ่นดินทวีปเอเชีย/ไทย -->
        <path d="M254 88c14-14 42-16 56-4 12 10 8 28-4 36-8 6-6 22-16 32-12 10-28 4-36-10-10-16-14-40 0-54z" fill="#22C55E" opacity="0.9"/>
        <path d="M318 134c12-6 28 2 34 14 4 10-4 24-18 26-14 2-24-10-22-22 1-8 2-15 6-18z" fill="#16A34A" opacity="0.88"/>
        <!-- ฐานปล่อยจรวดด้านซ้ายล่าง -->
        <g transform="translate(88, 174)">
          <rect x="-24" y="18" width="48" height="14" rx="5" fill="#475569" stroke="#CBD5E1" stroke-width="2"/>
          <g class="${launchedSatId ? 'ed-rocket-blast' : ''}">
            <path d="M0-24c8 8 10 20 10 34h-20c0-14 2-26 10-34z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
            <path d="M0-24c4 4 6 9 7 14h-14c1-5 3-10 7-14z" fill="#EF4444"/>
            <circle cx="0" cy="-1" r="4" fill="#38BDF8"/>
            <polygon points="-10,2 -17,12 -10,10" fill="#F97316"/>
            <polygon points="10,2 17,12 10,10" fill="#F97316"/>
            ${launchedSatId ? `<polygon points="-6,10 0,32 6,10" fill="#FDE047"/>` : ''}
          </g>
        </g>

        ${eventMarker}
        ${satelliteOrbiter}
      </svg>
    `;
  }

  return {
    eclipseCatalog,
    normalizeAngle,
    classifyOrbit,
    computeOrbitGeometry,
    renderTelescopeSvg,
    satellites,
    satelliteMissions,
    renderSatelliteStageSvg
  };
})();
