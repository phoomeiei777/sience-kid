/* ข้อมูลเกม ป.6 หน่วยที่ 4: ผู้พิทักษ์เมืองชายฝั่ง (Eco-Alert)
 * อ้างอิงหลักสูตรวิทยาศาสตร์ ป.6 เล่ม 2 หน่วยที่ 4: ปรากฏการณ์ของโลกและภัยธรรมชาติ
 * - ช่วงที่ 1: ลมบก–ลมทะเล และมรสุมของประเทศไทย (4 รอบ)
 * - ช่วงที่ 2: ภัยธรรมชาติและการปฏิบัติตนให้ปลอดภัย (สุ่ม 4 จาก 5 ภัยหลัก)
 * - ช่วงที่ 3: ปรากฏการณ์เรือนกระจกและมาตรการลดก๊าซเรือนกระจก (3 รอบ + อัปเกรดเมืองสีเขียว)
 */
window.SCIENCE_DATA = window.SCIENCE_DATA || {};

window.SCIENCE_DATA.ecoAlert = (function () {
  /* ช่วงที่ 1: ลมบก-ลมทะเล (2 รอบ) + มรสุมของประเทศไทย (2 รอบ) — เน้นคิดวิเคราะห์กลไกจริง ระดับข้อสอบ ป.6 */
  const windMissions = [
    {
      id: 'breeze_day',
      phase: 1,
      badge: 'ภารกิจท่าเรือ • เวลา 13:00 น. (กลางวัน)',
      title: 'เรือประมงกำลังจะแล่นกลับเข้าฝั่งตอนบ่ายโมง!',
      prompt: 'เหตุใดเวลากลางวันจึงมีลมช่วยพัดพาเรือประมงกลับเข้าสู่ชายฝั่งได้สะดวก?',
      sceneMode: 'day',
      hideWindUntilAnswered: true,
      landTemp: '36°C (ร้อนเร็ว)',
      seaTemp: '26°C (เย็นกว่า)',
      windDir: 'sea-to-land',
      boatPos: 'sea',
      boatSuccessPos: 'sailing-in',
      speech: 'เวลาบ่ายโมงตอนกลางวัน เหตุใดจึงมีลมช่วยพัดพาเรือประมงกลับเข้าสู่ชายฝั่งได้สะดวก ลองวิเคราะห์สมบัติความร้อนของพื้นดินกับน้ำทะเลดูนะ',
      choices: [
        {
          id: 'sea_breeze_mech',
          label: 'พื้นดินร้อนเร็วกว่าน้ำทะเล อากาศเหนือดินลอยขึ้น ลมจากทะเลจึงพัดเข้าฝั่ง',
          sub: 'เกิด "ลมทะเล" พัดเข้าหาชายฝั่งในเวลากลางวัน',
          icon: 'boat_in',
          correct: true
        },
        {
          id: 'swap_land_sea',
          label: 'น้ำทะเลร้อนเร็วกว่าพื้นดิน อากาศเหนือทะเลลอยขึ้น ลมจากฝั่งจึงพัดออกทะเล',
          sub: 'เกิด "ลมบก" ที่ช่วยดันคลื่นน้ำเข้าหาฝั่ง',
          icon: 'boat_out',
          correct: false
        },
        {
          id: 'equal_temp',
          label: 'พื้นดินและน้ำทะเลร้อนเท่ากันตลอดวัน ลมจึงพัดเข้าฝั่งตามแรงดึงดูดดวงอาทิตย์',
          sub: 'แรงโน้มถ่วงของดวงอาทิตย์ดึงมวลอากาศเข้าฝั่ง',
          icon: 'sun_hot',
          correct: false
        }
      ],
      explainOk: 'ถูกต้อง! ตอนกลางวันพื้นดินรับความร้อนเร็วกว่าน้ำทะเล อากาศร้อนเหนือฝั่งลอยสูงขึ้น อากาศเย็นกว่าเหนือทะเลจึงพัดเข้ามาแทนที่ เรียกว่า "ลมทะเล"',
      explainWrong: 'จำหลักง่ายๆ: "ดินร้อนเร็ว–เย็นเร็ว ส่วนน้ำร้อนช้า–เย็นช้า" ตอนกลางวันฝั่งจึงร้อนกว่าทะเล อากาศเหนือฝั่งลอยขึ้น ทำให้ "ลมทะเล" พัดจากทะเลเข้าฝั่งนะ!'
    },
    {
      id: 'breeze_night',
      phase: 1,
      badge: 'ภารกิจท่าเรือ • เวลา 22:00 น. (กลางคืน)',
      title: 'ชาวประมงเตรียมออกเรือหาปลาตอนสี่ทุ่ม!',
      prompt: 'ข้อใดอธิบายการเปลี่ยนแปลงอุณหภูมิและทิศทางลมในเวลากลางคืนได้ถูกต้อง?',
      sceneMode: 'night',
      hideWindUntilAnswered: true,
      landTemp: '22°C (เย็นเร็ว)',
      seaTemp: '27°C (อุ่นกว่า)',
      windDir: 'land-to-sea',
      boatPos: 'harbor',
      boatSuccessPos: 'sailing-out',
      speech: 'เวลาสี่ทุ่มตอนกลางคืน ชาวประมงเตรียมออกเรือหาปลา ข้อใดอธิบายการคายความร้อนและทิศทางลมตอนกลางคืนได้ถูกต้อง',
      choices: [
        {
          id: 'land_breeze_mech',
          label: 'พื้นดินคายความร้อนเร็วกว่าน้ำทะเล ลมเย็นจากฝั่งจึงพัดออกสู่ทะเล',
          sub: 'เกิด "ลมบก" ช่วยพัดเรือประมงออกหาปลาตอนกลางคืน',
          icon: 'boat_out',
          correct: true
        },
        {
          id: 'wrong_water_cool',
          label: 'น้ำทะเลคายความร้อนเร็วกว่าพื้นดิน ลมเย็นจากทะเลจึงพัดเข้าหาฝั่ง',
          sub: 'เกิด "ลมทะเล" พัดต่อเนื่องทั้งกลางวันและกลางคืน',
          icon: 'boat_in',
          correct: false
        },
        {
          id: 'no_sun_no_wind',
          label: 'ไม่มีแสงอาทิตย์ พื้นดินและน้ำทะเลจึงเย็นลงเท่ากันและไม่เกิดลมพัด',
          sub: 'อากาศสงบนิ่ง ชาวประมงต้องรอออกเรือตอนกลางวัน',
          icon: 'anchor',
          correct: false
        }
      ],
      explainOk: 'เยี่ยมมาก! ตอนกลางคืนพื้นดินคายความร้อนเร็วกว่าน้ำทะเล อากาศเหนือน้ำทะเลจึงอุ่นกว่าและลอยตัวขึ้น ลมเย็นจากฝั่งพัดออกไปแทนที่ เรียกว่า "ลมบก"!',
      explainWrong: 'ตอนกลางคืนพื้นดินเย็นเร็วกว่าน้ำทะเล อากาศเหนือน้ำทะเลจึงอุ่นกว่าและลอยสูงขึ้น ทำให้ "ลมบก" พัดจากฝั่งออกสู่ทะเลนะ!'
    },
    {
      id: 'monsoon_sw',
      phase: 1,
      badge: 'พยากรณ์อากาศ • ช่วงเดือน พ.ค.–ต.ค.',
      title: 'ลมประจำฤดูพัดจากมหาสมุทรอินเดียเข้าสู่แผ่นดินไทย!',
      prompt: 'ลมนี้คือมรสุมชนิดใด และส่งผลต่อสภาพอากาศของประเทศไทยอย่างไร?',
      sceneMode: 'monsoon_sw',
      landTemp: 'แผ่นดินร้อน',
      seaTemp: 'หอบไอน้ำจากทะเล',
      windDir: 'sea-to-land',
      boatPos: 'harbor',
      boatSuccessPos: 'harbor',
      speech: 'ช่วงเดือนพฤษภาคมถึงตุลาคม มีลมประจำฤดูพัดจากมหาสมุทรอินเดียเข้าสู่แผ่นดินไทย ลมนี้คือมรสุมชนิดใดและทำให้เกิดฤดูอะไร',
      choices: [
        {
          id: 'sw_rainy',
          label: 'มรสุมตะวันตกเฉียงใต้ พัดพาไอน้ำจากทะเล ทำให้ประเทศไทยเข้าสู่ฤดูฝน',
          sub: 'มีความชื้นสูงและมีฝนตกชุกเกือบทั่วประเทศ',
          icon: 'rain_cloud',
          correct: true
        },
        {
          id: 'ne_wrong',
          label: 'มรสุมตะวันออกเฉียงเหนือ พัดจากแผ่นดินใหญ่ ทำให้ไทยตอนบนฝนตกหนัก',
          sub: 'นำพายุฝนมาจากทวีปเอเชียตอนบนเข้าสู่ไทย',
          icon: 'rain_cloud',
          correct: false
        },
        {
          id: 'sw_dry',
          label: 'มรสุมตะวันตกเฉียงใต้ พัดจากแผ่นดินออกสู่ทะเล ทำให้อากาศแห้งและหนาว',
          sub: 'ความชื้นลดต่ำลง ทำให้เข้าสู่ฤดูหนาวทั่วประเทศ',
          icon: 'snowflake',
          correct: false
        }
      ],
      explainOk: 'ถูกต้อง! ช่วง พ.ค.–ต.ค. คือ "มรสุมตะวันตกเฉียงใต้" พัดจากมหาสมุทรอินเดียเข้าสู่แผ่นดิน หอบความชื้นจำนวนมากทำให้เกิดฤดูฝนของไทย!',
      explainWrong: 'พ.ค.–ต.ค. เป็นช่วงของ "มรสุมตะวันตกเฉียงใต้" ที่พัดจากมหาสมุทรอินเดีย (ทะเล) เข้าสู่แผ่นดิน จึงหอบไอน้ำมาก่อให้เกิดฤดูฝนนะ!'
    },
    {
      id: 'monsoon_ne',
      phase: 1,
      badge: 'พยากรณ์อากาศ • ช่วงเดือน พ.ย.–ก.พ.',
      title: 'มวลอากาศเย็นจากแผ่นดินใหญ่ (จีน) พัดลงใต้ผ่านอ่าวไทย!',
      prompt: 'มรสุมตะวันออกเฉียงเหนือส่งผลต่อ "ไทยตอนบน" และ "ภาคใต้ฝั่งอ่าวไทย" แตกต่างกันอย่างไร?',
      sceneMode: 'monsoon_ne',
      landTemp: 'มวลอากาศเย็นแห้ง',
      seaTemp: 'อ่าวไทยมีความชื้น',
      windDir: 'land-to-sea',
      boatPos: 'harbor',
      boatSuccessPos: 'harbor',
      speech: 'ช่วงเดือนพฤศจิกายนถึงกุมภาพันธ์ มรสุมตะวันออกเฉียงเหนือพัดจากจีนลงใต้ผ่านอ่าวไทย ส่งผลต่อไทยตอนบนและภาคใต้ฝั่งอ่าวไทยแตกต่างกันอย่างไร',
      choices: [
        {
          id: 'north_cold_south_rain',
          label: 'ไทยตอนบนอากาศหนาวและแห้ง ส่วนภาคใต้ฝั่งอ่าวไทยมีฝนตกชุก',
          sub: 'เพราะลมพัดผ่านอ่าวไทยจึงหอบไอน้ำขึ้นฝั่งภาคใต้',
          icon: 'snowflake',
          correct: true
        },
        {
          id: 'both_dry',
          label: 'ทั้งไทยตอนบนและภาคใต้ฝั่งอ่าวไทยอากาศแห้งและไม่มีฝนตกเลย',
          sub: 'เพราะเป็นมวลอากาศเย็นที่พัดมาจากแผ่นดินทั้งหมด',
          icon: 'sun_hot',
          correct: false
        },
        {
          id: 'north_rain_south_dry',
          label: 'ไทยตอนบนฝนตกชุกที่สุดในรอบปี ส่วนภาคใต้ฝั่งอ่าวไทยแห้งแล้ง',
          sub: 'เพราะไอน้ำสะสมและกลั่นตัวเฉพาะทางภาคเหนือ',
          icon: 'rain_cloud',
          correct: false
        }
      ],
      explainOk: 'สุดยอด! มรสุมตะวันออกเฉียงเหนือพัดจากแผ่นดินใหญ่ทำให้ไทยตอนบน "หนาวและแห้ง" แต่เมื่อพัดผ่านอ่าวไทยจะรับไอน้ำทำให้ "ภาคใต้ฝั่งอ่าวไทยมีฝนตกชุก"!',
      explainWrong: 'มรสุมตะวันออกเฉียงเหนือพัดความหนาวแห้งมาที่ไทยตอนบน แต่พอพัดผ่านทะเลอ่าวไทยจะหอบไอน้ำขึ้นฝั่ง ทำให้ภาคใต้ฝั่งอ่าวไทยมีฝนตกชุกนะ!'
    }
  ];

  /* ช่วงที่ 2: ศูนย์เตือนภัยพิบัติชายฝั่ง (คลัง 5 ภัย สสวท. ป.6 สุ่มเล่น 4 เหตุการณ์ — ตัวหลอกสมจริงไม่เฉลยโต้งๆ) */
  const disasterPool = [
    {
      id: 'dis_tsunami',
      phase: 2,
      badge: 'เหตุการณ์ชายฝั่ง • สัญญาณผิดปกติ',
      title: 'รู้สึกแผ่นดินไหว จากนั้นน้ำทะเลลดระดับหายไปอย่างรวดเร็ว!',
      prompt: 'หากอยู่บริเวณชายหาดและพบเหตุการณ์นี้ ข้อใดคือการตัดสินใจที่ปลอดภัยและถูกหลักวิทยาศาสตร์ที่สุด?',
      sceneMode: 'tsunami',
      speech: 'รู้สึกแผ่นดินไหวที่ชายฝั่ง จากนั้นน้ำทะเลลดระดับลงอย่างรวดเร็วผิดปกติ ข้อใดคือการตัดสินใจที่ปลอดภัยที่สุด',
      choices: [
        {
          id: 'high_ground',
          label: 'รีบอพยพขึ้นที่สูงหรืออาคารสูงแข็งแรงทันที แม้ยังไม่เห็นคลื่นสูง',
          sub: 'น้ำลดฮวบคือสัญญาณเตือนคลื่นยักษ์สึนามิที่กำลังจะซัดเข้าฝั่ง',
          icon: 'evac_high',
          correct: true
        },
        {
          id: 'small_boat_shore',
          label: 'รีบขึ้นเรือเล็กแล่นออกไปจอดบริเวณน้ำตื้นใกล้ชายหาดเพื่อหลบน้ำ',
          sub: 'เรือที่ลอยอยู่ในน้ำตื้นจะยกตัวตามระดับน้ำได้อย่างปลอดภัย',
          icon: 'boat_out',
          correct: false
        },
        {
          id: 'wait_tide',
          label: 'รอสังเกตการณ์ริมชายหาดอีก 15 นาทีเพื่อดูว่าใช่น้ำลงตามปกติหรือไม่',
          sub: 'ปรากฏการณ์น้ำขึ้น–น้ำลงสามารถลดลงอย่างรวดเร็วได้เช่นกัน',
          icon: 'danger_beach',
          correct: false
        }
      ],
      explainOk: 'ถูกต้อง! น้ำทะเลลดฮวบหลังแผ่นดินไหวคือสัญญาณเตือน "สึนามิ" (คลื่นจะยิ่งสูงและรุนแรงเมื่อเข้าสู่น้ำตื้น) ต้องรีบหนีขึ้นที่สูงทันที!',
      explainWrong: 'คลื่นสึนามิเมื่อเข้าเขตน้ำตื้นจะมีความสูงและแรงปะทะมหาศาล ห้ามรอสังเกตการณ์และห้ามลงเรือใกล้น้ำตื้น ต้องรีบอพยพขึ้นที่สูงทันที!'
    },
    {
      id: 'dis_flood',
      phase: 2,
      badge: 'เหตุการณ์น้ำหลาก • ระดับน้ำสูงขึ้น',
      title: 'น้ำท่วมเอ่อเข้ามาในชั้นล่างของบ้านจนใกล้ระดับปลั๊กไฟ!',
      prompt: 'วิธีจัดการระบบไฟฟ้าในบ้านข้อใดปลอดภัยที่สุดและป้องกันไฟดูดได้จริง?',
      sceneMode: 'flood',
      speech: 'น้ำท่วมเอ่อเข้าชั้นล่างของบ้านจนใกล้ระดับปลั๊กไฟ วิธีจัดการระบบไฟฟ้าข้อใดปลอดภัยที่สุด',
      choices: [
        {
          id: 'cut_breaker_dry',
          label: 'ยืนบนพื้นที่แห้งแล้วรีบสับคัตเอาต์ตัดไฟทั้งบ้าน ก่อนย้ายขึ้นที่สูง',
          sub: 'ตัดกระแสไฟฟ้าจากต้นทางเพื่อป้องกันไฟรั่วลงสู่น้ำ',
          icon: 'cut_power',
          correct: true
        },
        {
          id: 'unplug_in_water',
          label: 'รีบเดินลุยน้ำไปถอดปลั๊กทีวีและตู้เย็นออกทีละเครื่องก่อนขึ้นชั้นบน',
          sub: 'ช่วยลดความเสียหายของเครื่องใช้ไฟฟ้าแต่ละชิ้นได้โดยตรง',
          icon: 'danger_shock',
          correct: false
        },
        {
          id: 'switch_off_lights',
          label: 'กดปิดเฉพาะสวิตช์หลอดไฟตามห้องก็เพียงพอ ไม่ต้องสับคัตเอาต์หลัก',
          sub: 'เมื่อปิดสวิตช์ไฟแล้วจะไม่มีกระแสไฟฟ้าไหลมาที่ปลั๊กไฟ',
          icon: 'danger_shock',
          correct: false
        }
      ],
      explainOk: 'เยี่ยมมาก! น้ำเป็นตัวนำไฟฟ้า ห้ามลุยน้ำไปจับปลั๊กและปิดแค่สวิตช์ไฟไม่ช่วยตัดไฟที่ปลั๊ก ต้องยืนบนพื้นแห้งแล้วสับคัตเอาต์หลักทันที!',
      explainWrong: 'อันตราย! น้ำนำไฟฟ้าได้ดี การลุยน้ำไปถอดปลั๊กเสี่ยงถูกไฟดูด และปิดแค่สวิตช์ไฟยังมีไฟเลี้ยงที่เต้ารับ ต้องสับคัตเอาต์ตัดไฟหลักจากพื้นที่แห้งนะ!'
    },
    {
      id: 'dis_landslide',
      phase: 2,
      badge: 'เหตุการณ์พื้นที่ลาดชัน • ฝนตกสะสม',
      title: 'ฝนตกหนักบนภูเขา 2 วันติด ลำธารเริ่มเปลี่ยนเป็นสีขุ่นแดง!',
      prompt: 'ข้อใดอธิบายสาเหตุของปรากฏการณ์นี้และวิธีเอาตัวรอดได้ถูกต้อง?',
      sceneMode: 'landslide',
      speech: 'ฝนตกหนักบนภูเขาติดต่อกันสองวัน น้ำในลำธารเปลี่ยนเป็นสีขุ่นแดง ข้อใดอธิบายสาเหตุและวิธีเอาตัวรอดได้ถูกต้อง',
      choices: [
        {
          id: 'saturated_evac',
          label: 'ดินอุ้มน้ำจนชุ่มและรับน้ำหนักไม่ไหว ต้องอพยพออกห่างเชิงเขาและทางน้ำไหลทันที',
          sub: 'น้ำสีขุ่นแดงและเสียงครืนเป็นสัญญาณเตือน "ดินถล่ม"',
          icon: 'evac_high',
          correct: true
        },
        {
          id: 'stay_house_slope',
          label: 'น้ำฝนชะล้างใบไม้บนเขา ควรหลบอยู่ในบ้านปูนชั้นล่างริมเชิงเขาจนฝนหยุด',
          sub: 'ผนังบ้านปูนสามารถกันกระแสน้ำและเศษดินได้ปลอดภัยกว่าออกไปข้างนอก',
          icon: 'danger_rock',
          correct: false
        },
        {
          id: 'cross_red_stream',
          label: 'น้ำในลำธารกำลังจะแห้ง ควรรีบเดินข้ามลำธารสีแดงไปอีกฝั่งของหุบเขา',
          sub: 'การข้ามลำธารจะช่วยให้พ้นจากเขตฝนตกหนักได้เร็วที่สุด',
          icon: 'danger_rock',
          correct: false
        }
      ],
      explainOk: 'ถูกต้อง! เมื่อฝนตกสะสมจนดินบนเขาอุ้มน้ำไม่ไหวจะเกิด "ดินถล่ม" โดยมีน้ำป่าสีขุ่นแดงเป็นสัญญาณเตือน ต้องรีบอพยพออกห่างเชิงเขาและทางน้ำไหล!',
      explainWrong: 'น้ำสีขุ่นแดงคือตะกอนดินโคลนจากยอดเขา เป็นสัญญาณเตือนดินถล่ม บ้านริมเขาและลำธารอันตรายมาก ต้องรีบอพยพออกห่างลาดเชิงเขาทันที!'
    },
    {
      id: 'dis_earthquake',
      phase: 2,
      badge: 'เหตุการณ์ฉุกเฉิน • พื้นสั่นสะเทือน',
      title: 'อาคารเรียนชั้น 4 สั่นไหวรุนแรงและหลอดไฟแกว่งขณะกำลังเรียน!',
      prompt: 'ในจังหวะที่อาคารกำลังสั่นสะเทือน ข้อใดคือวิธีปฏิบัติที่ถูกต้องตามหลักความปลอดภัย?',
      sceneMode: 'earthquake',
      speech: 'อาคารเรียนชั้นสี่กำลังสั่นไหวรุนแรงขณะเกิดแผ่นดินไหว ในจังหวะที่ตึกกำลังสั่นควรปฏิบัติตนอย่างไรจึงจะปลอดภัยที่สุด',
      choices: [
        {
          id: 'drop_cover_hold',
          label: 'หมอบ–ป้อง–เกาะ ใต้โต๊ะแข็งแรง ห่างกระจก รอหยุดสั่นจึงลงทางบันไดสู่ที่โล่ง',
          sub: 'ป้องกันสิ่งของ/ฝ้าเพดานหล่นใส่ศีรษะและหลีกเลี่ยงลิฟต์',
          icon: 'drop_cover',
          correct: true
        },
        {
          id: 'rush_elevator',
          label: 'รีบวิ่งออกจากห้องเรียนไปกดลิฟต์ลงชั้นล่างให้เร็วที่สุดขณะตึกกำลังสั่น',
          sub: 'ลิฟต์พาลดระดับลงถึงพื้นดินได้เร็วกว่าการเดินลงบันได',
          icon: 'danger_lift',
          correct: false
        },
        {
          id: 'stand_near_window',
          label: 'ยืนชิดหน้าต่างกระจกเพื่อสังเกตสภาพด้านนอกและขอความช่วยเหลือได้ง่าย',
          sub: 'โครงหน้าต่างอะลูมิเนียมเป็นจุดที่ยึดเกาะได้มั่นคงที่สุด',
          icon: 'danger_lift',
          correct: false
        }
      ],
      explainOk: 'สุดยอด! ขณะแผ่นดินไหวห้ามใช้ลิฟต์ (เสี่ยงไฟดับติดค้าง) และอยู่ห่างกระจก ให้ "หมอบ–ป้อง–เกาะ" ใต้โต๊ะแข็งแรง แล้วค่อยลงบันไดเมื่อหยุดสั่น!',
      explainWrong: 'ขณะตึกสั่นห้ามใช้ลิฟต์เพราะอาจไฟดับหรือสลิงขาด และห้ามยืนใกล้กระจกเพราะอาจแตกบาดได้ ต้อง "หมอบ–ป้อง–เกาะ" ใต้โต๊ะแข็งแรงก่อนนะ!'
    },
    {
      id: 'dis_erosion',
      phase: 2,
      badge: 'เหตุการณ์ชายฝั่ง • ตลิ่งพังทลาย',
      title: 'คลื่นลมมรสุมซัดชายหาดหายไปปีละหลายเมตรจนประชิดถนน!',
      prompt: 'แนวทางใดช่วยแก้ปัญหาการกัดเซาะชายฝั่งได้อย่างยั่งยืนโดยสอดคล้องกับธรรมชาติ?',
      sceneMode: 'erosion',
      speech: 'คลื่นลมมรสุมกำลังกัดเซาะชายหาดพังทลายเข้ามาประชิดถนน แนวทางใดช่วยลดการกัดเซาะชายฝั่งได้อย่างยั่งยืนตามหลักธรรมชาติ',
      choices: [
        {
          id: 'mangrove_bamboo',
          label: 'ฟื้นฟูป่าชายเลนร่วมกับปักแนวไม้ไผ่ชะลอคลื่น ให้ตะกอนดินทับถมตามธรรมชาติ',
          sub: 'รากป่าชายเลนช่วยยึดหน้าดินและดูดซับแรงปะทะของคลื่น',
          icon: 'mangrove_ico',
          correct: true
        },
        {
          id: 'dredge_sand_only',
          label: 'ขุดทรายจากชายหาดข้างเคียงมาถมทับทุกเดือนโดยไม่ต้องลดความแรงคลื่น',
          sub: 'ช่วยเพิ่มความหนาของพื้นทรายได้ทันทีโดยไม่ใช้ต้นไม้',
          icon: 'danger_beach',
          correct: false
        },
        {
          id: 'clear_roots',
          label: 'ถางแนวต้นไม้ริมชายฝั่งออกเพื่อไม่ให้รากไม้ดันดินทรายแตกหลุดลงทะเล',
          sub: 'พื้นหาดที่เรียบโล่งช่วยให้คลื่นไหลผ่านโดยไม่เกิดการปะทะ',
          icon: 'danger_smoke',
          correct: false
        }
      ],
      explainOk: 'ถูกต้อง! การปักไม้ไผ่ชะลอคลื่นและปลูก "ป่าชายเลน" ช่วยลดพลังงานคลื่นและให้รากยึดตะกอนดิน แก้การกัดเซาะชายฝั่งได้ยั่งยืน!',
      explainWrong: 'การขุดทรายที่อื่นมาถมจะทำให้หาดข้างเคียงพังแทน และการถางต้นไม้ยิ่งทำให้ดินหลุดง่าย ต้องปลูกป่าชายเลนและชะลอแรงคลื่นนะ!'
    }
  ];

  /* ช่วงที่ 3: ปรากฏการณ์เรือนกระจก & ก๊าซเรือนกระจก (3 รอบ — ทดสอบความเข้าใจจริงระดับ ป.6) */
  const greenhouseMissions = [
    {
      id: 'gh_concept',
      phase: 3,
      badge: 'ภารกิจกู้เมืองร้อน • ขั้นที่ 1/3',
      title: 'ทำไม "ปรากฏการณ์เรือนกระจก" จึงมีทั้งประโยชน์และโทษต่อโลก?',
      prompt: 'ข้อใดอธิบายบทบาทของก๊าซเรือนกระจกในชั้นบรรยากาศโลกได้ถูกต้องที่สุด?',
      sceneMode: 'greenhouse',
      upgradeOnSuccess: 'solar',
      speech: 'ทำไมปรากฏการณ์เรือนกระจกจึงมีทั้งประโยชน์และโทษต่อโลก ข้อใดอธิบายบทบาทของก๊าซเรือนกระจกในชั้นบรรยากาศโลกได้ถูกต้องที่สุด',
      choices: [
        {
          id: 'balanced_good',
          label: 'ระดับพอดีช่วยกักเก็บความร้อนให้โลกอบอุ่นเหมาะแก่สิ่งมีชีวิต แต่มากไปทำโลกร้อน',
          sub: 'หากไม่มีเลย อุณหภูมิกลางคืนของโลกจะหนาวจัดจนสิ่งมีชีวิตอยู่ไม่ได้',
          icon: 'eco_earth',
          correct: true
        },
        {
          id: 'zero_is_best',
          label: 'ก๊าซเรือนกระจกเป็นมลพิษล้วนๆ ยิ่งลดให้เหลือ 0% โลกจะยิ่งมีอุณหภูมิคงที่',
          sub: 'ชั้นบรรยากาศโลกไม่จำเป็นต้องกักเก็บความร้อนจากดวงอาทิตย์',
          icon: 'danger_smoke',
          correct: false
        },
        {
          id: 'reflect_all_sun',
          label: 'ก๊าซเรือนกระจกช่วยสะท้อนแสงอาทิตย์ออกไปทั้งหมด ทำให้โลกเย็นลงเรื่อยๆ',
          sub: 'ส่งผลให้น้ำแข็งขั้วโลกขยายตัวมากขึ้นทุกปี',
          icon: 'snowflake',
          correct: false
        }
      ],
      explainOk: 'เก่งมาก! ปรากฏการณ์เรือนกระจกในระดับสมดุลช่วยให้โลกอบอุ่นพอเหมาะ แต่ถ้ามีก๊าซเรือนกระจกมากเกินไปจะเกิดภาวะโลกร้อน (ติดตั้งโซลาร์เซลล์แล้ว!)',
      explainWrong: 'ถ้าไม่มีก๊าซเรือนกระจกเลย โลกจะหนาวจัดมาก! ประโยชน์คือช่วยกักเก็บความร้อนให้พอดี แต่โทษจะเกิดเมื่อมีก๊าซเรือนกระจกมากเกินสมดุลนะ'
    },
    {
      id: 'gh_energy',
      phase: 3,
      badge: 'อัปเกรดพลังงานสะอาด • ขั้นที่ 2/3',
      title: 'เกจ CO₂ พุ่งสูง! ต้องแก้ที่ชนิดก๊าซและแหล่งกำเนิดให้ตรงจุด!',
      prompt: 'ข้อใดจับคู่ "ก๊าซเรือนกระจก" กับ "วิธีลดการปล่อยก๊าซ" ได้ถูกต้องตามหลักวิทยาศาสตร์?',
      sceneMode: 'greenhouse',
      upgradeOnSuccess: 'turbine',
      speech: 'เกจคาร์บอนไดออกไซด์พุ่งสูงมาก ข้อใดจับคู่ก๊าซเรือนกระจกกับวิธีลดการปล่อยก๊าซได้ถูกต้องตามหลักวิทยาศาสตร์',
      choices: [
        {
          id: 'cut_co2_clean',
          label: 'ลด CO₂ จากการเผาไหม้เชื้อเพลิงฟอสซิล ด้วยพลังงานลม โซลาร์เซลล์ และประหยัดไฟ',
          sub: 'CO₂ และมีเทน (CH₄) เป็นก๊าซเรือนกระจกหลักจากกิจกรรมมนุษย์',
          icon: 'turbine_ico',
          correct: true
        },
        {
          id: 'cut_o2_wrong',
          label: 'ลดก๊าซออกซิเจน (O₂) ด้วยการลดจำนวนต้นไม้ในเขตเมืองชายฝั่ง',
          sub: 'ก๊าซออกซิเจนเป็นก๊าซเรือนกระจกที่กักเก็บความร้อนสูงที่สุด',
          icon: 'danger_smoke',
          correct: false
        },
        {
          id: 'cut_n2_wrong',
          label: 'ลดก๊าซไนโตรเจน (N₂) ด้วยการใช้รถยนต์น้ำมันแทนรถไฟฟ้าและจักรยาน',
          sub: 'การเผาไหม้น้ำมันเชื้อเพลิงช่วยดูดซับก๊าซเรือนกระจกในอากาศ',
          icon: 'danger_smoke',
          correct: false
        }
      ],
      explainOk: 'ยอดเยี่ยม! ออกซิเจนและไนโตรเจนไม่ใช่ก๊าซเรือนกระจก แต่ CO₂ และมีเทนใช่! การใช้พลังงานลม/โซลาร์และประหยัดไฟช่วยลด CO₂ ได้ตรงจุด (ติดตั้งกังหันลมแล้ว!)',
      explainWrong: 'ระวังสับสน! ก๊าซเรือนกระจกสำคัญคือ CO₂, มีเทน (CH₄), ไอน้ำ และ CFCs (ไม่ใช่ออกซิเจน) จึงต้องลดการเผาไหม้เชื้อเพลิงด้วยพลังงานสะอาดนะ!'
    },
    {
      id: 'gh_forest',
      phase: 3,
      badge: 'ฟื้นฟูธรรมชาติชายฝั่ง • ขั้นที่ 3/3',
      title: 'หากภาวะโลกร้อนรุนแรงขึ้น เมืองชายฝั่งจะเกิดผลกระทบใด และแก้อย่างไร?',
      prompt: 'ข้อใดระบุ "ผลกระทบของภาวะโลกร้อนต่อชายฝั่ง" และ "แนวทางบรรเทา" ได้ถูกต้อง?',
      sceneMode: 'greenhouse',
      upgradeOnSuccess: 'mangrove',
      speech: 'โค้งสุดท้ายแล้ว! หากภาวะโลกร้อนรุนแรงขึ้น เมืองชายฝั่งจะเกิดผลกระทบอะไร และควรบรรเทาด้วยวิธีใดจึงจะได้ผลจริง',
      choices: [
        {
          id: 'sea_rise_mangrove',
          label: 'น้ำแข็งขั้วโลกละลายทำระดับน้ำทะเลสูงขึ้น แก้ด้วยปลูกป่าชายเลนและคัดแยกขยะ',
          sub: 'ต้นไม้ช่วยดูดซับ CO₂ และลดก๊าซมีเทนจากการหมักหมมของขยะ',
          icon: 'mangrove_ico',
          correct: true
        },
        {
          id: 'sea_dry_burn',
          label: 'น้ำทะเลจะระเหยแห้งหายไปจากโลก แก้ด้วยเผาขยะเพื่อลดปริมาณขยะบนฝั่ง',
          sub: 'เมื่ออากาศร้อน น้ำทะเลจะหายออกไปนอกชั้นบรรยากาศโลก',
          icon: 'danger_smoke',
          correct: false
        },
        {
          id: 'sea_freeze_ac',
          label: 'อุณหภูมิน้ำทะเลจะลดลงจนเป็นน้ำแข็ง แก้ด้วยเปิดเครื่องปรับอากาศช่วยระบายความร้อน',
          sub: 'เครื่องปรับอากาศช่วยดูดความร้อนออกจากบรรยากาศโลกได้',
          icon: 'snowflake',
          correct: false
        }
      ],
      explainOk: 'ภารกิจสำเร็จ! ภาวะโลกร้อนทำให้น้ำแข็งขั้วโลกละลายและระดับน้ำทะเลสูงขึ้น การปลูกป่าชายเลนและคัดแยกขยะช่วยดูดซับ CO₂ และลดมีเทน ทำให้เมืองเย็นสดใสแล้ว!',
      explainWrong: 'ภาวะโลกร้อนทำให้น้ำแข็งขั้วโลกละลายและระดับน้ำทะเลสูงขึ้น (เสี่ยงท่วมเมืองชายฝั่ง) การปลูกป่าชายเลนและคัดแยกขยะช่วยลด CO₂ และมีเทนได้จริงนะ!'
    }
  ];

  /* ไอคอนภาพย่อสำหรับปุ่มตัวเลือก (36x36 SVG สีสด เข้าใจง่ายทันที) */
  function renderChoiceIconSvg(iconId) {
    const map = {
      boat_in: `
        <path d="M26 11H12m0 0l4-4m-4 4l4 4" fill="none" stroke="#0284C7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18 14v9l8-4-8-5z" fill="#F97316" stroke="#C2410C" stroke-width="1.6"/>
        <path d="M9 24h18l-2.5 5h-13L9 24z" fill="#F59E0B" stroke="#92400E" stroke-width="1.8"/>
      `,
      boat_out: `
        <path d="M10 11h14m0 0l-4-4m4 4l-4 4" fill="none" stroke="#10B981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M16 14v9l8-4-8-5z" fill="#38BDF8" stroke="#0284C7" stroke-width="1.6"/>
        <path d="M9 24h18l-2.5 5h-13L9 24z" fill="#F59E0B" stroke="#92400E" stroke-width="1.8"/>
      `,
      anchor: `
        <circle cx="18" cy="10" r="3" fill="none" stroke="#475569" stroke-width="2.4"/>
        <path d="M18 13v15M12 18h12M10 23a8 8 0 0 0 16 0" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
      `,
      rain_cloud: `
        <path d="M11 21h14a5 5 0 0 0 0-10 6.5 6.5 0 0 0-12.5-1.5A4.5 4.5 0 0 0 11 21z" fill="#93C5FD" stroke="#0284C7" stroke-width="2"/>
        <path d="M13 24l-2 5M19 24l-2 5M25 24l-2 5" stroke="#0284C7" stroke-width="2.4" stroke-linecap="round"/>
      `,
      snowflake: `
        <g stroke="#0284C7" stroke-width="2.4" stroke-linecap="round">
          <path d="M18 7v22M7 18h22M10.5 10.5l15 15M25.5 10.5l-15 15"/>
        </g>
        <circle cx="18" cy="18" r="3.5" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
      `,
      sun_hot: `
        <circle cx="18" cy="18" r="7" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
        <path d="M18 6v3M18 27v3M6 18h3M27 18h3M9.5 9.5l2 2M24.5 24.5l2 2M26.5 9.5l-2 2M11.5 24.5l-2 2" stroke="#EA580C" stroke-width="2.2" stroke-linecap="round"/>
      `,
      evac_high: `
        <path d="M5 29l11-18 8 11 7-9v16H5z" fill="#34D399" stroke="#047857" stroke-width="2" stroke-linejoin="round"/>
        <path d="M16 19V9m0 0l-4 4m4-4l4 4" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      `,
      cut_power: `
        <rect x="8" y="6" width="20" height="24" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
        <polygon points="19,10 13,19 18,19 17,26 23,17 18,17" fill="#EF4444" stroke="#991B1B" stroke-width="1.2"/>
      `,
      drop_cover: `
        <path d="M6 15h24M9 15v13M27 15v13" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
        <circle cx="18" cy="21" r="3.5" fill="#FBBF24" stroke="#92400E" stroke-width="1.6"/>
        <path d="M13 28c0-3 2-4.5 5-4.5s5 1.5 5 4.5" fill="#38BDF8" stroke="#0284C7" stroke-width="1.6"/>
      `,
      mangrove_ico: `
        <circle cx="18" cy="13" r="8" fill="#22C55E" stroke="#15803D" stroke-width="2"/>
        <path d="M18 21v8M18 23l-6 6M18 23l6 6" stroke="#78350F" stroke-width="2.6" stroke-linecap="round"/>
      `,
      turbine_ico: `
        <path d="M18 18v12M13 30h10" stroke="#475569" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M18 18V7M18 18l9 5M18 18l-9 5" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
        <circle cx="18" cy="18" r="2.6" fill="#FBBF24" stroke="#0284C7" stroke-width="1.5"/>
      `,
      eco_earth: `
        <circle cx="18" cy="18" r="11" fill="#38BDF8" stroke="#0284C7" stroke-width="2.2"/>
        <path d="M11 16c3-4 7-3 9 0s4 4 2 8c-4 2-9 1-11-3z" fill="#22C55E"/>
        <circle cx="18" cy="18" r="14" fill="none" stroke="#10B981" stroke-width="1.8" stroke-dasharray="4 3"/>
      `,
      danger_beach: `
        <path d="M5 25q6-5 13 0t13 0v5H5z" fill="#38BDF8"/>
        <polygon points="18,6 29,25 7,25" fill="#FEF08A" stroke="#DC2626" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M18 13v5" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="18" cy="21.5" r="1.4" fill="#DC2626"/>
      `,
      danger_shock: `
        <circle cx="18" cy="18" r="12" fill="#FFE4E6" stroke="#E11D48" stroke-width="2.2"/>
        <polygon points="20,9 12,19 18,19 16,27 24,17 18,17" fill="#E11D48"/>
      `,
      danger_rock: `
        <circle cx="18" cy="18" r="12" fill="#FEF3C7" stroke="#DC2626" stroke-width="2.2"/>
        <polygon points="11,24 14,14 22,12 26,22 18,26" fill="#78716C" stroke="#44403C" stroke-width="1.8"/>
      `,
      danger_lift: `
        <rect x="9" y="8" width="18" height="20" rx="3" fill="#FFE4E6" stroke="#E11D48" stroke-width="2.2"/>
        <path d="M18 8v20M13 14l10 10M23 14l-10 10" stroke="#E11D48" stroke-width="2.2" stroke-linecap="round"/>
      `,
      danger_smoke: `
        <rect x="11" y="21" width="14" height="9" rx="2" fill="#64748B" stroke="#334155" stroke-width="1.8"/>
        <circle cx="15" cy="15" r="5" fill="#94A3B8"/>
        <circle cx="22" cy="12" r="6" fill="#64748B"/>
      `
    };
    const inner = map[iconId] || map.eco_earth;
    return `<svg viewBox="0 0 36 36" class="ea-choice-svg" aria-hidden="true">${inner}</svg>`;
  }

  /* วาดฉากเมืองชายฝั่ง 2.5D แบบไดนามิก (กลางวัน/กลางคืน/ทิศลม/เรือ/ภัยพิบัติ/อัปเกรดสีเขียว) */
  function renderCoastalSceneSvg(opts) {
    const mode = opts.sceneMode || 'day';
    const upgrades = opts.upgrades || {};
    const boatPos = opts.boatPos || 'harbor';
    const showShield = Boolean(opts.showShield);
    const co2Level = typeof opts.co2Level === 'number' ? opts.co2Level : 40;

    // โทนท้องฟ้าตามเหตุการณ์
    let skyTop = '#38BDF8';
    let skyBot = '#E0F2FE';
    if (mode === 'night') {
      skyTop = '#1E1B4B';
      skyBot = '#312E81';
    } else if (mode === 'monsoon_sw' || mode === 'flood' || mode === 'landslide') {
      skyTop = '#475569';
      skyBot = '#94A3B8';
    } else if (mode === 'monsoon_ne') {
      skyTop = '#7DD3FC';
      skyBot = '#F0F9FF';
    } else if (mode === 'tsunami' || mode === 'earthquake') {
      skyTop = '#F97316';
      skyBot = '#FED7AA';
    } else if (mode === 'greenhouse') {
      if (co2Level >= 75) {
        skyTop = '#C2410C';
        skyBot = '#FDBA74';
      } else if (co2Level >= 50) {
        skyTop = '#F59E0B';
        skyBot = '#FEF3C7';
      } else {
        skyTop = '#0EA5E9';
        skyBot = '#DCFCE7';
      }
    }

    // ดวงอาทิตย์ / ดวงจันทร์ / ดาว / เมฆลอย + นกนางนวล
    let celestial = `
      <g class="ea-sun-group">
        <circle cx="545" cy="48" r="34" fill="#FEF08A" opacity="0.34" class="ea-sun-halo"/>
        <circle cx="545" cy="48" r="24" fill="#FDE047" stroke="#F59E0B" stroke-width="3"/>
      </g>
      <g class="ea-cloud-drift is-slow" fill="#FFFFFF" opacity="0.9">
        <path d="M110 56h64a12 12 0 0 0 0-24 18 18 0 0 0-34-4 13 13 0 0 0-30 28z"/>
      </g>
      <g class="ea-cloud-drift is-fast" fill="#FFFFFF" opacity="0.82">
        <path d="M310 46h54a10 10 0 0 0 0-20 15 15 0 0 0-28-3 11 11 0 0 0-26 23z"/>
      </g>
      <g class="ea-gull-fly" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round">
        <path d="M232 68q6-7 12 0q6-7 12 0"/>
        <path d="M256 80q5-6 10 0q5-6 10 0"/>
      </g>
    `;
    if (mode === 'night') {
      celestial = `
        <path class="ea-moon-float" d="M554 32a20 20 0 1 0 16 32 16 16 0 1 1-16-32z" fill="#FEF08A" stroke="#FACC15" stroke-width="2"/>
        <g class="ea-stars-twinkle" fill="#FFFFFF">
          <circle cx="110" cy="34" r="2.4"/><circle cx="180" cy="52" r="1.9"/><circle cx="290" cy="28" r="2.6"/>
          <circle cx="410" cy="42" r="2.1"/><circle cx="475" cy="26" r="2.4"/><circle cx="356" cy="56" r="1.8"/>
        </g>
      `;
    } else if (mode === 'monsoon_sw' || mode === 'flood' || mode === 'landslide') {
      celestial = `
        <g class="ea-cloud-drift is-fast" fill="#CBD5E1" stroke="#64748B" stroke-width="2.2">
          <path d="M130 62h92a18 18 0 0 0 0-36 26 26 0 0 0-50-4A18 18 0 0 0 130 62z"/>
          <path d="M400 58h98a18 18 0 0 0 0-36 26 26 0 0 0-50-4A18 18 0 0 0 400 58z"/>
        </g>
        <g class="ea-rain-lines" stroke="#BAE6FD" stroke-width="2.5" stroke-linecap="round">
          <path d="M140 70l-12 36M180 72l-12 36M225 68l-12 36M285 74l-12 36M345 68l-12 36M420 66l-12 36M475 70l-12 36M530 68l-12 36"/>
        </g>
      `;
    }

    // ระดับน้ำทะเล (กรณีสึนามิน้ำลดฮวบ + คลื่นยักษ์ก่อตัว / ปกติคลื่น 2 ชั้นซัดเข้าออก!)
    const seaX = mode === 'tsunami' ? 470 : 320;
    const seaSvg =
      mode === 'tsunami'
        ? `
          <!-- พื้นทรายแห้งเมื่อน้ำทะเลลดฮวบ! -->
          <path d="M315 178h165v70H315z" fill="#FDE68A"/>
          <g class="ea-fish-flop" fill="#38BDF8" stroke="#0369A1" stroke-width="1.6">
            <ellipse cx="385" cy="212" rx="11" ry="5"/>
            <polygon points="396,212 403,207 403,217"/>
            <ellipse cx="430" cy="224" rx="9" ry="4"/>
            <polygon points="439,224 445,220 445,228"/>
          </g>
          <!-- กำแพงคลื่นสึนามิก่อตัวและโยกสูงขึ้น -->
          <g class="ea-tsunami-swell">
            <path d="M475 152q24-30 52 0t113 10v86H475z" fill="#0284C7" stroke="#0369A1" stroke-width="3"/>
            <path d="M475 152q22-24 44 0" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
          </g>
        `
        : `
          <path class="ea-wave-back" d="M${seaX - 10} 174q36-10 72 0t72 0 72 0 114 0v74H${seaX - 10}z" fill="#0EA5E9"/>
          <path class="ea-wave-band" d="M${seaX - 10} 194q34-8 68 0t68 0 68 0 126 0v54H${seaX - 10}z" fill="#0284C7" opacity="0.88"/>
          <path class="ea-wave-band" d="M350 186q22-5 44 0M450 206q26-5 52 0M540 190q22-5 44 0" fill="none" stroke="#E0F2FE" stroke-width="3" stroke-linecap="round" opacity="0.78"/>
        `;

    // ลูกศรทิศลมพัด + ลูกศรอากาศร้อนลอยขึ้น (Convection Plumes) สำหรับช่วงที่ 1
    let windOverlay = '';
    if (opts.windDir === 'sea-to-land') {
      windOverlay = `
        <g class="ea-heat-rise" stroke="#F97316" stroke-width="3.2" stroke-linecap="round" fill="none">
          <path d="M168 122V94m0 0l-6 7m6-7l6 7"/>
          <path d="M236 122V94m0 0l-6 7m6-7l6 7"/>
        </g>
        <g class="ea-wind-arrows is-left">
          <path d="M510 116H360m0 0l16-12m-16 12l16 12" fill="none" stroke="#0284C7" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M490 92H395" fill="none" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="10 8" stroke-linecap="round"/>
        </g>
      `;
    } else if (opts.windDir === 'land-to-sea') {
      windOverlay = `
        <g class="ea-heat-rise" stroke="#FBBF24" stroke-width="3.2" stroke-linecap="round" fill="none">
          <path d="M482 152v-28m0 0l-6 7m6-7l6 7"/>
          <path d="M542 152v-28m0 0l-6 7m6-7l6 7"/>
        </g>
        <g class="ea-wind-arrows is-right">
          <path d="M320 116h150m0 0l-16-12m16 12l-16 12" fill="none" stroke="#10B981" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M340 92h95" fill="none" stroke="#6EE7B7" stroke-width="3.5" stroke-dasharray="10 8" stroke-linecap="round"/>
        </g>
      `;
    }

    const tempBadges =
      opts.landTemp && opts.seaTemp
        ? `
          <g class="ea-temp-badges">
            <rect x="64" y="206" width="142" height="28" rx="14" fill="rgba(255,255,255,0.94)" stroke="#F59E0B" stroke-width="2.2"/>
            <text x="135" y="224" text-anchor="middle" font-size="13" font-weight="700" fill="#9A3412" font-family="Prompt,sans-serif">ฝั่ง: ${opts.landTemp}</text>
            <rect x="422" y="206" width="154" height="28" rx="14" fill="rgba(255,255,255,0.94)" stroke="#0284C7" stroke-width="2.2"/>
            <text x="499" y="224" text-anchor="middle" font-size="13" font-weight="700" fill="#0369A1" font-family="Prompt,sans-serif">ทะเล: ${opts.seaTemp}</text>
          </g>
        `
        : '';

    // เรือประมงบนทะเล (โคลงเคลงบนคลื่นตลอดเวลา และแล่นเข้า/ออกจริงเมื่อสั่งการถูก!)
    let boatBaseX = 390;
    if (boatPos === 'sea' || boatPos === 'sailing-in') boatBaseX = 500;
    else if (boatPos === 'harbor' || boatPos === 'sailing-out') boatBaseX = 380;
    const boatSvg =
      mode === 'tsunami'
        ? ''
        : `
          <g transform="translate(${boatBaseX}, 152)">
            <g class="ea-boat-motion pos-${boatPos}">
              <g class="ea-boat-bob">
                <path d="M24 0v26l22-11L24 0z" fill="#F97316" stroke="#C2410C" stroke-width="2"/>
                <path d="M22 4v22L8 20 22 4z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
                <path d="M0 28h54l-7 13H7L0 28z" fill="#FBBF24" stroke="#92400E" stroke-width="2.4" stroke-linejoin="round"/>
                <circle cx="18" cy="34" r="2.4" fill="#92400E"/><circle cx="34" cy="34" r="2.4" fill="#92400E"/>
              </g>
            </g>
          </g>
        `;

    // แอนิเมชันภัยพิบัติเฉพาะทาง (เคลื่อนไหวต่อเนื่อง!)
    let disasterFx = '';
    if (mode === 'flood') {
      disasterFx = `
        <g class="ea-flood-rise">
          <path d="M-10 176q45-6 90 0t90 0 90 0 90 0v72H-10z" fill="rgba(14,165,233,0.68)"/>
          <path d="M20 192q35-5 70 0M160 196q35-5 70 0" fill="none" stroke="#E0F2FE" stroke-width="3" stroke-linecap="round"/>
        </g>
      `;
    } else if (mode === 'landslide') {
      disasterFx = `
        <path d="M74 114c22 14 42 36 68 62H92c-16-24-26-42-18-62z" fill="#9A3412" opacity="0.86"/>
        <g class="ea-boulder-roll" fill="#78716C" stroke="#44403C" stroke-width="2">
          <circle cx="96" cy="136" r="8"/><circle cx="114" cy="152" r="10"/><circle cx="128" cy="166" r="7.5"/>
        </g>
      `;
    } else if (mode === 'earthquake') {
      disasterFx = `
        <g class="ea-quake-rings" fill="none" stroke="#EF4444" stroke-width="3.2" stroke-dasharray="8 6">
          <ellipse cx="205" cy="196" rx="44" ry="12"/>
          <ellipse cx="205" cy="196" rx="84" ry="22"/>
          <ellipse cx="205" cy="196" rx="126" ry="32"/>
        </g>
      `;
    } else if (mode === 'erosion') {
      disasterFx = `
        <path d="M312 164l18 14-14 14 20 16" fill="none" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
        <path class="ea-erosion-crash" d="M326 168q14-18 30 0" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>
      `;
    } else if (mode === 'greenhouse' && co2Level >= 50) {
      disasterFx = `
        <g class="ea-smog-rise" fill="#475569" opacity="${co2Level >= 75 ? '0.52' : '0.28'}">
          <circle cx="150" cy="76" r="22"/><circle cx="182" cy="70" r="26"/><circle cx="218" cy="78" r="20"/>
          <circle cx="310" cy="64" r="22"/><circle cx="344" cy="68" r="18"/>
        </g>
      `;
    }

    // อัปเกรดเมืองสีเขียว (โผล่ขึ้นจริงพร้อมแอนิเมชันหมุน/เอนลู่ลม/ประกายแดด!)
    const solarSvg = upgrades.solar
      ? `
        <g class="ea-upgrade-pop ea-solar-glint">
          <polygon points="154,136 184,136 190,148 148,148" fill="#1D4ED8" stroke="#93C5FD" stroke-width="2"/>
          <path d="M168 136v12M151 142h36" stroke="#BAE6FD" stroke-width="1.3"/>
          <polygon points="222,140 250,140 255,151 217,151" fill="#1D4ED8" stroke="#93C5FD" stroke-width="2"/>
        </g>
      `
      : '';

    const turbineSvg = upgrades.turbine
      ? `
        <g class="ea-upgrade-pop">
          <g transform="translate(52, 82)">
            <rect x="-2.5" y="0" width="5" height="52" rx="2" fill="#FFFFFF" stroke="#64748B" stroke-width="1.6"/>
            <g class="ea-turbine-blades">
              <path d="M0 0L0-24M0 0L21 12M0 0L-21 12" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="4" fill="#38BDF8" stroke="#0284C7" stroke-width="1.8"/>
            </g>
          </g>
          <g transform="translate(106, 94) scale(0.84)">
            <rect x="-2.5" y="0" width="5" height="50" rx="2" fill="#FFFFFF" stroke="#64748B" stroke-width="1.6"/>
            <g class="ea-turbine-blades">
              <path d="M0 0L0-24M0 0L21 12M0 0L-21 12" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="4" fill="#38BDF8" stroke="#0284C7" stroke-width="1.8"/>
            </g>
          </g>
        </g>
      `
      : '';

    const mangroveSvg = upgrades.mangrove
      ? `
        <g class="ea-upgrade-pop">
          <g class="ea-tree-sway" transform="translate(298, 152)">
            <path d="M12 24v10M12 26l-7 8M12 26l7 8" stroke="#78350F" stroke-width="2.6" stroke-linecap="round"/>
            <circle cx="12" cy="16" r="12" fill="#16A34A" stroke="#14532D" stroke-width="2"/>
          </g>
          <g class="ea-tree-sway is-delay" transform="translate(322, 156)">
            <path d="M12 22v10M12 24l-6 8M12 24l6 8" stroke="#78350F" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="12" cy="15" r="11" fill="#22C55E" stroke="#14532D" stroke-width="2"/>
          </g>
        </g>
      `
      : '';

    const shieldSvg = showShield
      ? `
        <path class="ea-shield-dome" d="M118 192c0-78 48-114 102-114s102 36 102 114" fill="rgba(52,211,153,0.22)" stroke="#10B981" stroke-width="4.5" stroke-dasharray="10 6"/>
      `
      : '';

    // ลำแสงประภาคารสาดส่อง (เห็นชัดเป็นพิเศษในตอนกลางคืนและพายุ)
    const lighthouseBeam = `
      <polygon class="ea-lighthouse-beam" points="296,126 392,102 392,146" fill="#FEF08A" opacity="${mode === 'night' ? '0.45' : '0.22'}"/>
    `;

    return `
      <svg viewBox="0 0 640 248" class="ea-scene-svg mode-${mode} ${mode === 'earthquake' ? 'is-quake' : ''}" role="img" aria-label="ฉากเมืองชายฝั่ง 2.5 มิติ">
        <defs>
          <linearGradient id="eaSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${skyTop}"/>
            <stop offset="100%" stop-color="${skyBot}"/>
          </linearGradient>
        </defs>
        <!-- ท้องฟ้า -->
        <rect width="640" height="248" fill="url(#eaSkyGrad)"/>
        ${celestial}

        <!-- ภูเขาด้านหลังเมือง -->
        <path d="M-10 184L68 88l74 96z" fill="#15803D" stroke="#14532D" stroke-width="2.5"/>
        <path d="M52 184l72-78 78 78z" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>
        ${turbineSvg}

        <!-- พื้นดินและชายหาด -->
        <path d="M0 174h326c16 0 28 16 28 74H0z" fill="#86EFAC"/>
        <path d="M276 174h56c16 0 28 16 28 74h-96z" fill="#FDE68A"/>

        <!-- ทะเลและคลื่น -->
        ${seaSvg}

        <!-- บ้านเรือนเมืองชายฝั่ง (3 หลัง + ประภาคาร) -->
        <g class="ea-town-houses">
          <!-- บ้านหลังที่ 1 -->
          <rect x="144" y="148" width="48" height="36" rx="5" fill="#FFFDF9" stroke="#92400E" stroke-width="2.4"/>
          <polygon points="138,150 168,126 198,150" fill="#F97316" stroke="#9A3412" stroke-width="2.4" stroke-linejoin="round"/>
          <rect x="162" y="162" width="12" height="22" rx="3" fill="#F59E0B"/>
          <!-- บ้านหลังที่ 2 -->
          <rect x="212" y="152" width="46" height="32" rx="5" fill="#FFF7ED" stroke="#92400E" stroke-width="2.4"/>
          <polygon points="206,154 235,132 264,154" fill="#0EA5E9" stroke="#0369A1" stroke-width="2.4" stroke-linejoin="round"/>
          <rect x="223" y="162" width="11" height="11" rx="2" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.6"/>
          <rect x="240" y="162" width="11" height="11" rx="2" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.6"/>
          <!-- ประภาคารริมชายฝั่ง -->
          <path d="M276 184l6-54h14l6 54z" fill="#FFFFFF" stroke="#991B1B" stroke-width="2.2"/>
          <rect x="279" y="146" width="20" height="10" fill="#EF4444"/>
          <rect x="277" y="164" width="24" height="10" fill="#EF4444"/>
          <rect x="282" y="122" width="14" height="10" rx="2" fill="#FEF08A" stroke="#D97706" stroke-width="2"/>
          <polygon points="279,122 289,112 299,122" fill="#EF4444" stroke="#991B1B" stroke-width="2"/>
        </g>

        ${solarSvg}
        ${mangroveSvg}
        ${lighthouseBeam}
        ${boatSvg}
        ${windOverlay}
        ${disasterFx}
        ${shieldSvg}
        ${tempBadges}
      </svg>
    `;
  }

  return {
    windMissions,
    disasterPool,
    greenhouseMissions,
    renderChoiceIconSvg,
    renderCoastalSceneSvg
  };
})();
