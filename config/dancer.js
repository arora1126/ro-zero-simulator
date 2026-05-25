const dancer_data = {
    title_c1: "ARCHER",
    title_c2: "DANCER",
    title_c3: "GYPSY",
    max_c1_points: 49,
    max_c23_points: 69,
    presets: [
        {
            name: "สาย Arrow Vulcan",
            levels: {
                "owl_eye": 10,
                "vulture_eye": 10,
                "improve_concentration": 10,
                "double_strafe": 10,
                "arrow_shower": 9,
                "dancing_lesson": 10,
                "throw_arrow": 5,
                "arrow_vulcan": 10,
                "service_for_you": 10,
                "humming": 10,
                "fortune_kiss": 10
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ],
    class1: [
        { id: "owl_eye", name_th: "Owl's Eye", name_en: "Owl's Eye", max: 10, img: "https://placehold.co/50x50?text=Owl", desc_th: "เพิ่มค่า DEX อย่างถาวร", desc_en: "Permanently increases DEX." },
        { id: "vulture_eye", name_th: "Vulture's Eye", name_en: "Vulture's Eye", max: 10, img: "https://placehold.co/50x50?text=Vult", desc_th: "เพิ่มระยะการยิงและความแม่นยำ (HIT)", desc_en: "Increases range and HIT." },
        { id: "improve_concentration", name_th: "Improve Concentration", name_en: "Improve Concentration", max: 10, img: "https://placehold.co/50x50?text=Conc", desc_th: "เพิ่มค่า DEX และ AGI ชั่วคราว และเปิดเผยศพที่ซ่อนอยู่รอบตัว", desc_en: "Temporarily increases DEX and AGI." },
        { id: "double_strafe", name_th: "Double Strafe", name_en: "Double Strafe", max: 10, img: "https://placehold.co/50x50?text=DS", desc_th: "ยิงลูกธนูออกไป 2 ดอกพร้อมกันอย่างรวดเร็ว ทำความเสียหายรุนแรง", desc_en: "Fires two arrows consecutively at a single target." },
        { id: "arrow_shower", name_th: "Arrow Shower", name_en: "Arrow Shower", max: 10, img: "https://placehold.co/50x50?text=AS", desc_th: "ยิงฝนธนูโจมตีศัตรูเป็นกลุ่มในพื้นที่ 3x3 ช่อง และผลักให้กระเด็นถอยหลัง", desc_en: "Fires an arrow storm to damage a group of enemies." },
        { id: "arrow_crafting", name_th: "Arrow Crafting", name_en: "Arrow Crafting", type: "quest", img: "https://placehold.co/50x50?text=Craft", desc_th: "สกิลเควสต์: เปลี่ยนไอเทมต่าง ๆ ให้กลายเป็นลูกธนูตามประเภทของไอเทมนั้น", desc_en: "Quest Skill: Crafts arrows from materials." },
        { id: "charge_arrow", name_th: "Charge Arrow", name_en: "Charge Arrow", type: "quest", img: "https://placehold.co/50x50?text=Chg", desc_th: "สกิลเควสต์: ยิงลูกธนูที่รวบรวมพลังงานอย่างรุนแรง ผลักศัตรูให้กระเด็นถอยหลังไป 5 ช่อง", desc_en: "Quest Skill: Fires a powerful arrow that knocks back the target." }
    ],
    class2: [
        { id: "adaptation", name_th: "Adaptation to Circumstances", name_en: "Adaptation to Circumstances", max: 1, img: "https://placehold.co/50x50?text=Adapt", desc_th: "ยกเลิกสถานะการแสดงเต้นรำหรือการเล่นดนตรีที่กำลังใช้งานอยู่ทันที", desc_en: "Instantly cancels an ensemble or dance performance." },
        { id: "encore", name_th: "Encore", name_en: "Encore", max: 1, req: { "adaptation": 1 }, img: "https://placehold.co/50x50?text=Enco", desc_th: "แสดงทักษะการเต้นหรือเพลงล่าสุดอีกครั้ง โดยใช้ SP เพียงครึ่งเดียวจากปกติ", desc_en: "Repeats the last used performance with half SP cost." },
        { id: "lullaby", name_th: "Lullaby", name_en: "Lullaby", max: 1, img: "https://placehold.co/50x50?text=Lull", desc_th: "เพลงกล่อมเด็ก: มีโอกาสทำให้ศัตรูทุกคนในหน้าจอตกอยู่ในสถานะหลับ (Sleep)", desc_en: "Ensemble skill that has a chance to put nearby enemies to sleep." },
        { id: "mr_kim", name_th: "Mr. Kim A Rich Man", name_en: "Mr. Kim A Rich Man", max: 5, img: "https://placehold.co/50x50?text=Kim", desc_th: "เพิ่มค่าประสบการณ์ (EXP) ที่ได้รับจากการกำจัดมอนสเตอร์ในพื้นที่แสดงผล", desc_en: "Ensemble skill that increases EXP gained from killing monsters." },
        { id: "eternal_chaos", name_th: "Eternal Chaos", name_en: "Eternal Chaos", max: 1, img: "https://placehold.co/50x50?text=Chaos", desc_th: "ลดพลังป้องกัน (DEF) ของศัตรูทั้งหมดในพื้นที่ให้เหลือ 0 ชั่วคราว", desc_en: "Ensemble skill that reduces all enemies' DEF to 0 in the area." },
        { id: "drum_battlefield", name_th: "Drum of Battlefield", name_en: "Drum of Battlefield", max: 5, img: "https://placehold.co/50x50?text=Drum", desc_th: "เพิ่มพลังโจมตี (ATK) และพลังป้องกัน (DEF) ให้กับสมาชิกปาร์ตี้รอบตัว", desc_en: "Ensemble skill that increases ATK and DEF for party members." },
        { id: "ring_niblung", name_th: "The Ring of Nibelungen", name_en: "The Ring of Nibelungen", max: 5, img: "https://placehold.co/50x50?text=Ring", desc_th: "เพิ่มพลังโจมตีทางกายภาพประเภทเจาะเกาะหรือเพิ่มพลังโจมตีตามสัดส่วนคริติคอล", desc_en: "Ensemble skill that amplifies physical and critical damage." },
        { id: "lokis_wail", name_th: "Loki's Wail", name_en: "Loki's Wail", max: 1, img: "https://placehold.co/50x50?text=Loki", desc_th: "สร้างพื้นที่ห้ามใช้สกิลใด ๆ ทั้งสิ้นในบริเวณรอบตัว (มีผลทั้งผู้เล่นและศัตรู)", desc_en: "Ensemble skill that prevents anyone in the area from casting skills." },
        { id: "into_the_abyss", name_th: "Into the Abyss", name_en: "Into the Abyss", max: 1, img: "https://placehold.co/50x50?text=Abyss", desc_th: "ทำให้สมาชิกในปาร์ตี้ใช้สกิลต่าง ๆ ได้โดยไม่ต้องเสียวัตถุดิบหรือไอเทมเงื่อนไข", desc_en: "Ensemble skill that allows skill casting without consuming items." },
        { id: "invulnerable_siegfried", name_th: "Invulnerable Siegfried", name_en: "Invulnerable Siegfried", max: 5, img: "https://placehold.co/50x50?text=Sieg", desc_th: "เพิ่มความต้านทานต่อธาตุและสถานะผิดปกติทุกชนิดให้กับสมาชิกในพื้นที่", desc_en: "Ensemble skill that grants resistance against elemental and status ailments." },
        { id: "dancing_lesson", name_th: "Dancing Lesson", name_en: "Dancing Lesson", max: 10, img: "https://placehold.co/50x50?text=Dance", desc_th: "เพิ่มความรุนแรงของสกิลแส้และเพิ่มประสิทธิภาพให้กับเพลงเต้นรำทุกเพลง", desc_en: "Increases whip damage and mastery, enhancing all dance skills." },
        { id: "throw_arrow", name_th: "Throw Arrow", name_en: "Throw Arrow", max: 5, req: { "dancing_lesson": 2 }, img: "https://placehold.co/50x50?text=ThrA", desc_th: "ใช้แส้เหวี่ยงและยิงลูกธนูโจมตีเป้าหมายเดี่ยวอย่างรวดเร็ว", desc_en: "Fires an arrow at a target while equipped with a whip." },
        { id: "ugly_dance", name_th: "Ugly Dance", name_en: "Ugly Dance", max: 5, req: { "dancing_lesson": 4 }, img: "https://placehold.co/50x50?text=Ugly", desc_th: "เต้นระบำเพื่อลดค่า SP ของศัตรูทั้งหมดที่อยู่ในพื้นที่เต้นรำรอบตัวอย่างต่อเนื่อง", desc_en: "Drains SP from enemies within the performance range." },
        { id: "scream", name_th: "Scream", name_en: "Scream", max: 5, req: { "dancing_lesson": 1 }, img: "https://placehold.co/50x50?text=Scre", desc_th: "กรีดร้องเสียงดัง มีโอกาสสูงมากที่จะทำให้ศัตรูรอบตัวติดสถานะมึนงง (Stun)", desc_en: "Emits a loud shriek with a high chance to Stun surrounding targets." },
        { id: "humming", name_th: "Humming", name_en: "Humming", max: 10, req: { "dancing_lesson": 3 }, img: "https://placehold.co/50x50?text=Humm", desc_th: "ฮัมเพลงเพิ่มค่าความแม่นยำ (HIT) ให้กับเพื่อนร่วมปาร์ตี้ทุกคนในระยะส่งผล", desc_en: "Dance skill that increases HIT for all party members in range." },
        { id: "forget_me_not", name_th: "Forget Me Not", name_en: "Forget Me Not", max: 10, req: { "dancing_lesson": 1 }, img: "https://placehold.co/50x50?text=FMN", desc_th: "เต้นรำเพื่อลดความเร็วในการเคลื่อนที่และความเร็วในการโจมตี (ASPD) ของศัตรูลงอย่างมาก", desc_en: "Dance skill that significantly decreases enemy movement and attack speed." },
        { id: "fortune_kiss", name_th: "Fortune's Kiss", name_en: "Fortune's Kiss", max: 10, req: { "dancing_lesson": 5 }, img: "https://placehold.co/50x50?text=Fort", desc_th: "เพิ่มโอกาสการติดคริติคอล (Critical Rate) ให้กับสมาชิกปาร์ตี้ในระยะอย่างมาก", desc_en: "Dance skill that greatly boosts critical rate for allies." },
        { id: "service_for_you", name_th: "Service For You", name_en: "Service For You", max: 10, req: { "dancing_lesson": 4 }, img: "https://placehold.co/50x50?text=S4U", desc_th: "เต้นรำเพิ่มค่า Max SP และลดการใช้ SP ในการร่ายสกิลลงให้กับเพื่อนร่วมปาร์ตี้", desc_en: "Dance skill that increases Max SP and reduces SP consumption for allies." },
        { id: "charming_wink", name_th: "Charming Wink", name_en: "Charming Wink", type: "quest", img: "https://placehold.co/50x50?text=Wink", desc_th: "สกิลเควสต์: ส่งสายตาเสน่ห์ มีโอกาสทำให้มอนสเตอร์ประเภทกึ่งมนุษย์หลงเสน่ห์และหยุดโจมตี", desc_en: "Quest Skill: Winks at a monster to potentially induce Charm state." }
    ],
    class3: [
        { id: "arrow_vulcan", name_th: "Arrow Vulcan", name_en: "Arrow Vulcan", max: 10, req: { "throw_arrow": 5 }, img: "https://placehold.co/50x50?text=AV", desc_th: "สุดยอดสกิลโจมตี รัวยิงลูกธนูโจมตีเป้าหมายอย่างต่อเนื่อง 9 ครั้งอย่างรุนแรงด้วยแส้", desc_en: "Fires a rapid barrage of 9 arrows at a single target using a whip." },
        { id: "moonlit_water", name_th: "Moonlit Water Mill", name_en: "Moonlit Water Mill", max: 5, img: "https://placehold.co/50x50?text=Moon", desc_th: "สกิลคู่ประสาน: สร้างพื้นที่ปลอดภัยที่สมบูรณ์แบบ ป้องกันการโจมตีจากภายนอกเข้ามา", desc_en: "Ensemble skill that creates a defensive zone blocking external attacks." },
        { id: "marionette_control", name_th: "Marionette Control", name_en: "Marionette Control", max: 1, req: { "dancing_lesson": 5 }, img: "https://placehold.co/50x50?text=Mario", desc_th: "ควบคุมหุ่นเชิด: แบ่งปันค่าสเตตัสครึ่งหนึ่งของตนเองให้กับเพื่อนในปาร์ตี้ 1 คน", desc_en: "Shares half of your base stats with a chosen party member." },
        { id: "hermodes_rod", name_th: "Hermode's Rod", name_en: "Hermode's Rod", max: 5, req: { "dancing_lesson": 10 }, img: "https://placehold.co/50x50?text=Herm", desc_th: "ล้างบัฟและสถานะผิดปกติที่เกิดจากเวทมนตร์ทั้งหมดในพื้นที่แสดงผลออกไป", desc_en: "Clears magic effects and status anomalies in the performance area." },
        { id: "tarot_card", name_th: "Tarot Card of Fate", name_en: "Tarot Card of Fate", max: 5, img: "https://placehold.co/50x50?text=Tarot", desc_th: "สุ่มจั่วการ์ดทาโรต์ 1 ใบเพื่อมอบเอฟเฟกต์พิเศษแบบสุ่มให้กับเป้าหมาย (มีทั้งดีและร้ายมาก)", desc_en: "Draws a random Tarot card to apply a unique random effect on a target." },
        { id: "special_singer", name_th: "Special Singer", name_en: "Special Singer", max: 1, img: "https://placehold.co/50x50?text=Sing", desc_th: "เพิ่มประสิทธิภาพการฟื้นฟู SP ในระหว่างที่ทำการเต้นหรือร้องเพลง", desc_en: "Improves SP recovery efficiency while active in a performance." }
    ]
};
