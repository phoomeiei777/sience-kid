/* คลังข้อความเกม "จริงหรือมั่ว สายฟ้าไว!" (Blitz) แยกตามระดับชั้น ป.1–ป.6 */
window.SCIENCE_DATA = window.SCIENCE_DATA || {};

window.SCIENCE_DATA.blitzStatements = [
    // JUNIOR
    { tier: 'junior', topic: 'animals', art: 'fish', text: 'ปลาหายใจใต้น้ำด้วยเหงือก', isTrue: true, reason: 'ถูกต้อง! เหงือกช่วยให้ปลาแลกเปลี่ยนแก๊สในน้ำได้' },
    { tier: 'junior', topic: 'animals', art: 'elephant', text: 'ช้างเป็นสัตว์ที่ออกลูกเป็นไข่', isTrue: false, reason: 'ไม่จริง! ช้างออกลูกเป็นตัวและเลี้ยงลูกด้วยน้ำนม' },
    { tier: 'junior', topic: 'plants', art: 'roots', text: 'รากของพืชส่วนใหญ่เจริญอยู่ใต้ดินเพื่อดูดน้ำ', isTrue: true, reason: 'ถูกต้อง! รากช่วยยึดลำต้นและดูดน้ำจากดิน' },
    { tier: 'junior', topic: 'plants', art: 'mango_tree', text: 'ต้นไม้เป็นสิ่งไม่มีชีวิต ไม่ต้องการน้ำและแสงแดด', isTrue: false, reason: 'ไม่จริง! ต้นไม้เป็นสิ่งมีชีวิตที่ต้องใช้น้ำและแสงแดดเติบโต' },
    { tier: 'junior', topic: 'space', art: 'sun', text: 'ดวงอาทิตย์ขึ้นทางทิศตะวันออกในตอนเช้า', isTrue: true, reason: 'ถูกต้อง! และตกลับขอบฟ้าทางทิศตะวันตกในตอนเย็น' },
    { tier: 'junior', topic: 'space', art: 'sun', text: 'ดวงอาทิตย์เป็นก้อนน้ำแข็งขนาดใหญ่ที่เย็นจัด', isTrue: false, reason: 'ไม่จริง! ดวงอาทิตย์ร้อนมากและให้แสงสว่างแก่โลก' },
    { tier: 'junior', topic: 'env', art: 'can', text: 'กระป๋องอะลูมิเนียมสามารถนำไปรีไซเคิลได้', isTrue: true, reason: 'ถูกต้อง! อะลูมิเนียมหลอมนำกลับมาแปรรูปใหม่ได้ดีมาก' },
    { tier: 'junior', topic: 'env', art: 'bottle', text: 'การทิ้งขยะพลาสติกลงทะเลเป็นอาหารที่ดีของสัตว์ทะเล', isTrue: false, reason: 'ไม่จริง! ขยะพลาสติกเป็นอันตรายร้ายแรงต่อเต่าและสัตว์ทะเล' },

    // MIDDLE
    { tier: 'middle', topic: 'animals', art: 'dolphin', text: 'โลมาและวาฬเป็นสัตว์เลี้ยงลูกด้วยน้ำนม ไม่ใช่ปลา', isTrue: true, reason: 'ถูกต้อง! โลมาและวาฬหายใจด้วยปอดและเลี้ยงลูกด้วยนม' },
    { tier: 'middle', topic: 'animals', art: 'bat', text: 'ค้างคาวจัดเป็นสัตว์จำพวกนกเพราะมีปีกบินได้', isTrue: false, reason: 'ไม่จริง! ค้างคาวเป็นสัตว์เลี้ยงลูกด้วยน้ำนมที่บินได้' },
    { tier: 'middle', topic: 'plants', art: 'potato', text: 'หัวมันฝรั่งที่เรากินคือส่วน "ลำต้นใต้ดิน" ของพืช', isTrue: true, reason: 'ถูกต้อง! สังเกตได้จากมีตาที่แตกหน่อเป็นต้นใหม่ได้' },
    { tier: 'middle', topic: 'plants', art: 'rice', text: 'ต้นข้าวเป็นพืชใบเลี้ยงคู่ที่มีรากแก้วขนาดใหญ่', isTrue: false, reason: 'ไม่จริง! ต้นข้าวเป็นพืชใบเลี้ยงเดี่ยว ระบบรากฝอย เส้นใบขนาน' },
    { tier: 'middle', topic: 'space', art: 'jupiter', text: 'ดาวพฤหัสบดีเป็นดาวเคราะห์ดวงใหญ่ที่สุดในระบบสุริยะ', isTrue: true, reason: 'ถูกต้อง! มีขนาดใหญ่กว่าโลกมากกว่า 1,300 เท่า' },
    { tier: 'middle', topic: 'space', art: 'day_night_earth', text: 'กลางวันและกลางคืนเกิดจากดวงอาทิตย์โคจรรอบโลกวันละรอบ', isTrue: false, reason: 'ไม่จริง! เกิดจากโลกหมุนรอบตัวเองครบ 1 รอบใน 24 ชั่วโมง' },
    { tier: 'middle', topic: 'env', art: 'pan', text: 'โลหะนำความร้อนได้ดีกว่าไม้และพลาสติก', isTrue: true, reason: 'ถูกต้อง! จึงใช้โลหะทำตัวหม้อและใช้พลาสติกหรือไม้ทำด้ามจับ' },
    { tier: 'middle', topic: 'env', art: 'battery', text: 'ถ่านไฟฉายหมดแล้วควรโยนลงถังหมักปุ๋ยต้นไม้', isTrue: false, reason: 'ไม่จริง! ถ่านไฟฉายเป็นขยะอันตราย มีสารเคมีปนเปื้อนดินได้' },

    // SENIOR
    { tier: 'senior', topic: 'animals', art: 'mushroom', text: 'เห็ดและราทำหน้าที่เป็น "ผู้ย่อยสลาย" ในระบบนิเวศ', isTrue: true, reason: 'ถูกต้อง! ช่วยย่อยสลายซากสิ่งมีชีวิตคืนธาตุอาหารสู่ดิน' },
    { tier: 'senior', topic: 'animals', art: 'lion', text: 'ในห่วงโซ่อาหาร ผู้บริโภคพืชจะได้รับพลังงานก่อนผู้ผลิตเสมอ', isTrue: false, reason: 'ไม่จริง! ผู้ผลิต (พืช) เป็นจุดเริ่มต้นรับพลังงานแสงอาทิตย์ก่อน' },
    { tier: 'senior', topic: 'plants', art: 'photosynthesis', text: 'พืชปล่อยแก๊สออกซิเจนออกมาจากกระบวนการสังเคราะห์ด้วยแสง', isTrue: true, reason: 'ถูกต้อง! พืชใช้ CO2 กับน้ำและแสง สร้างน้ำตาลและปล่อยออกซิเจน' },
    { tier: 'senior', topic: 'plants', art: 'cactus', text: 'กระบองเพชรเปลี่ยนใบเป็นหนามเพื่อช่วยคายน้ำให้เร็วขึ้น', isTrue: false, reason: 'ไม่จริง! เปลี่ยนเป็นหนามเพื่อ "ลดการคายน้ำ" ในทะเลทราย' },
    { tier: 'senior', topic: 'space', art: 'eclipse', text: 'สุริยุปราคาเกิดขึ้นเมื่อดวงจันทร์โคจรมาอยู่ระหว่างดวงอาทิตย์กับโลก', isTrue: true, reason: 'ถูกต้อง! เงาของดวงจันทร์จึงทอดลงมาบังแสงอาทิตย์บนโลก' },
    { tier: 'senior', topic: 'space', art: 'full_moon', text: 'ดวงจันทร์มีแสงสว่างในตัวเองเหมือนดวงอาทิตย์', isTrue: false, reason: 'ไม่จริง! ดวงจันทร์เป็นดาวบริวารที่สะท้อนแสงจากดวงอาทิตย์มาเข้าตาเรา' },
    { tier: 'senior', topic: 'env', art: 'wind_turbine', text: 'พลังงานแสงอาทิตย์และพลังงานลมจัดเป็นพลังงานหมุนเวียน', isTrue: true, reason: 'ถูกต้อง! เป็นพลังงานสะอาดที่ใช้ไม่หมดและไม่ปล่อยแก๊สเรือนกระจก' },
    { tier: 'senior', topic: 'env', art: 'coal', text: 'ถ่านหินและน้ำมันดิบเป็นพลังงานหมุนเวียนที่สร้างใหม่ได้ทุกวัน', isTrue: false, reason: 'ไม่จริง! เป็นเชื้อเพลิงฟอสซิลที่ใช้เวลาสร้างนับล้านปี ใช้แล้วหมดไป' }
  ];
