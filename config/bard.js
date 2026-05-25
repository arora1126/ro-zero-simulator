const bard_data = {
    title_c1: "ARCHER",
    title_c2: "BARD",
    title_c3: "CLOWN",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: ARCHER (ข้อมูลคลาส 1 สำหรับตรวจสอบเงื่อนไขสกิลทางผ่าน)
    // =========================================================================
    class1: [
        { id: "owl_eye", name_th: "Owl's Eye", name_en: "Owl's Eye", max: 10, img: "images/archer/owls_eye.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มค่าสเตตัส DEX ให้กับตัวละครอย่างถาวร", desc_en: "Skill Type: Passive\nDescription: Permanently increases the character's DEX." },
        { id: "vulture_eye", name_th: "Vulture's Eye", name_en: "Vulture's Eye", max: 10, img: "images/archer/vultures_eye.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มระยะการโจมตีไกลและเพิ่มค่าความแม่นยำ (HIT) ให้แก่ตัวละครเมื่อใช้ธนู", desc_en: "Skill Type: Passive\nDescription: Permanently increases Hit rate and attack range for Bow weapons.", req: { owl_eye: 3 } },
        { id: "double_strafe", name_th: "Double Strafe", name_en: "Double Strafe", max: 10, img: "images/archer/double_strafe.png", desc_th: "รูปแบบสกิล: Active (ต้องใช้ธนู)\nคำอธิบาย: ยิงลูกธนูออกไปอย่างรวดเร็วเป็นจำนวน 2 ดอกซ้อนใส่เป้าหมายเดี่ยวอย่างรุนแรง", desc_en: "Skill Type: Active\nDescription: Fires two arrows consecutively at a single target for heavy damage.", req: { vulture_eye: 5 } },
        { id: "arrow_shower", name_th: "Arrow Shower", name_en: "Arrow Shower", max: 10, img: "images/archer/arrow_shower.png", desc_th: "รูปแบบสกิล: Active (โจมตีหมู่)\nคำอธิบาย: ยิงห่ากระสุนธนูโจมตีกลุ่มศัตรูในระยะ 3x3 ช่อง พร้อมผลักให้ศัตรูกระเด็นถอยหลังไป 2 ช่อง", desc_en: "Skill Type: Active (AoE)\nDescription: Shoots a volley of arrows dealing splash damage to a 3x3 area and knocking enemies back 2 cells.", req: { double_strafe: 5 } },
        { id: "improve_concentration", name_th: "Improve Concentration", name_en: "Improve Concentration", max: 10, img: "images/archer/improve_concentration.png", desc_th: "รูปแบบสกิล: Active (บัฟตัวเอง)\nคำอธิบาย: เพิ่มค่า DEX และ AGI ให้กับผู้ใช้เป็นเปอร์เซ็นต์ชั่วคราว พร้อมทั้งเปิดเผยศัตรูที่ซ่อนตัวอยู่รอบๆ", desc_en: "Skill Type: Active\nDescription: Temporarily increases DEX and AGI by a percentage and detects hidden enemies nearby.", req: { vulture_eye: 1 } },
        { id: "arrow_crafting", name_th: "Arrow Crafting", name_en: "Arrow Crafting", type: "quest", img: "images/archer/arrow_crafting.png", desc_th: "สกิลเควสต์: เปลี่ยนไอเทมต่าง ๆ ให้กลายเป็นลูกธนูตามประเภทของไอเทมนั้น", desc_en: "Quest Skill: Crafts arrows from materials." },
        { id: "charge_arrow", name_th: "Charge Arrow", name_en: "Charge Arrow", type: "quest", img: "images/archer/charge_arrow.png", desc_th: "สกิลเควสต์: ยิงลูกธนูที่รวบรวมพลังงานอย่างรุนแรง ผลักศัตรูให้กระเด็นถอยหลังไป 5 ช่อง", desc_en: "Quest Skill: Fires a powerful arrow that knocks back the target." }
    ],
    
    // =========================================================================
    // CLASS 2: BARD
    // =========================================================================
    class2: [
        { 
            id: "adaptation", 
            name_th: "Adaptation to Circumstances", 
            name_en: "Adaptation to Circumstances", 
            max: 1, 
            img: "images/bard/adaptation.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ยกเลิกสถานะการบรรเลงบทเพลงหรือการเต้นรำที่กำลังใช้งานอยู่ทันที", 
            desc_en: "Skill Type: Active\nDescription: Instantly cancels an ensemble or musical performance." 
        },
        { 
            id: "encore", 
            name_th: "Encore", 
            name_en: "Encore", 
            max: 1, 
            req: { "adaptation": 1 }, 
            img: "images/bard/encore.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: บรรเลงบทเพลงหรือทักษะการเต้นล่าสุดอีกครั้ง โดยใช้ SP เพียงครึ่งเดียวจากปกติ", 
            desc_en: "Skill Type: Active\nDescription: Repeats the last used performance with half SP cost." 
        },
        { 
            id: "lullaby", 
            name_th: "Lullaby", 
            name_en: "Lullaby", 
            max: 1, 
            img: "images/bard/lullaby.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงคู่ Ensemble)\nคำอธิบาย: เพลงกล่อมเด็ก! ต้องใช้ Dancer ยืนคู่กันเพื่อบรรเลง มีโอกาสทำให้ศัตรูรอบตัวติดสถานะ หลับ (Sleep) ทุกๆ 3 วินาที", 
            desc_en: "Skill Type: Active (Ensemble)\nDescription: A duet performance with a Dancer that attempts to put surrounding targets to Sleep periodically." 
        },
        { 
            id: "mr_kim", 
            name_th: "Mr. Kim A Rich Man", 
            name_en: "Mr. Kim A Rich Man / Mental Sensing", 
            max: 5, 
            img: "images/bard/mental_sensing.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงคู่คูณ EXP)\nคำอธิบาย: เพลงเศรษฐีคิม! บรรเลงร่วมกับ Dancer เพื่อเพิ่มค่าประสบการณ์ (EXP) ที่ได้รับจากการฆ่ามอนสเตอร์สูงสุดถึง 200%", 
            desc_en: "Skill Type: Active (Ensemble)\nDescription: A duet performance with a Dancer that grants a massive EXP bonus for monsters defeated within the area." 
        },
        { 
            id: "eternal_chaos", 
            name_th: "Eternal Chaos", 
            name_en: "Eternal Chaos", 
            max: 1, 
            img: "images/bard/eternal_chaos.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงคู่หักพลังป้องกัน)\nคำอธิบาย: บรรเลงร่วมกับ Dancer เพื่อลดพลังป้องกัน (DEF) ของศัตรูทั้งหมดในพื้นที่ให้เหลือ 0 ชั่วคราว", 
            desc_en: "Skill Type: Active (Ensemble)\nDescription: Ensemble skill that reduces all enemies' DEF to 0 in the area." 
        },
        { 
            id: "drum_battlefield", 
            name_th: "Drum of Battlefield", 
            name_en: "Drum of Battlefield", 
            max: 5, 
            img: "images/bard/drum_of_battlefield.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงคู่เพิ่มสเตตัสบู๊)\nคำอธิบาย: บรรเลงเสียงกลองศึกร่วมกับ Dancer เพื่อเพิ่มพลังโจมตี (ATK) และพลังป้องกัน (DEF) ให้กับสมาชิกปาร์ตี้รอบตัว", 
            desc_en: "Skill Type: Active (Ensemble)\nDescription: Ensemble skill that increases ATK and DEF for party members." 
        },
        { 
            id: "ring_niblung", 
            name_th: "The Ring of Nibelungen", 
            name_en: "The Ring of Nibelungen", 
            max: 5, 
            img: "images/bard/ring_of_nibelungen.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงคู่เพิ่มพลังโจมตี)\nคำอธิบาย: เพิ่มพลังโจมตีทางกายภาพประเภทเจาะเกราะหรือเพิ่มพลังโจมตีตามสัดส่วนคริติคอลให้แก่ปาร์ตี้", 
            desc_en: "Skill Type: Active (Ensemble)\nDescription: Ensemble skill that amplifies physical and critical damage." 
        },
        { 
            id: "lokis_wail", 
            name_th: "Loki's Wail", 
            name_en: "Loki's Wail", 
            max: 1, 
            img: "images/bard/lokis_wail.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงคู่ใบ้พื้นที่กิลด์วอร์)\nคำอธิบาย: สร้างพื้นที่ห้ามใช้สกิลใดๆ ทั้งสิ้นในบริเวณรอบตัว (มีผลบังคับทั้งผู้เล่นและศัตรู ยกเว้นผู้ร่าย)", 
            desc_en: "Skill Type: Active (Ensemble)\nDescription: Ensemble skill that prevents anyone in the area from casting skills." 
        },
        { 
            id: "into_the_abyss", 
            name_th: "Into the Abyss", 
            name_en: "Into the Abyss / Down Enemy", 
            max: 1, 
            img: "images/bard/into_the_abyss.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงคู่ลดเงื่อนไขวัตถุดิบ)\nคำอธิบาย: ทำให้สมาชิกในปาร์ตี้สามารถกดใช้สกิลต่างๆ ได้โดยไม่ต้องเสียวัตถุดิบเร่งปฏิกิริยาหรือไอเทมเงื่อนไข (เช่น Gemstone)", 
            desc_en: "Skill Type: Active (Ensemble)\nDescription: Ensemble skill that allows skill casting without consuming items or catalysts." 
        },
        { 
            id: "invulnerable_siegfried", 
            name_th: "Invulnerable Siegfried", 
            name_en: "Invulnerable Siegfried / Classical Mode", 
            max: 5, 
            img: "images/bard/classical_mode.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงคู่ต้านสถานะ)\nคำอธิบาย: เพลงสรรเสริญนักรบ! เพิ่มความต้านทานต่อพลังโจมตีธาตุและต้านสถานะผิดปกติทุกชนิดให้กับสมาชิกในพื้นที่", 
            desc_en: "Skill Type: Active (Ensemble)\nDescription: Ensemble skill that grants resistance against elemental and status ailments." 
        },
        { 
            id: "music_lessons", 
            name_th: "Music Lessons", 
            name_en: "Music Lessons / Instrument Mastery", 
            max: 10, 
            img: "images/bard/music_lessons.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังโจมตีและความแรงของผลสกิลเพลงเมื่อสวมใส่อาวุธประเภทเครื่องดนตรี (Instrument)", 
            desc_en: "Skill Type: Passive\nDescription: Increases physical damage with Musical Instruments and enhances performance skill effects."
        },
        { 
            id: "musical_strike", 
            name_th: "Musical Strike", 
            name_en: "Musical Strike", 
            max: 5, 
            req: { "music_lessons": 1 }, 
            img: "images/bard/musical_strike.png", 
            desc_th: "รูปแบบสกิล: Active (ต้องใช้เครื่องดนตรี)\nคำอธิบาย: ดีดเครื่องดนตรีปล่อยคลื่นเสียงโจมตีเป้าหมายเดี่ยวระยะไกลอย่างรุนแรง", 
            desc_en: "Skill Type: Active (Requires Instrument)\nDescription: Fires a soundwave strike at a single target from a distance using an instrument."
        },
        { 
            id: "dissonance", 
            name_th: "Dissonance", 
            name_en: "Dissonance", 
            max: 5, 
            req: { "music_lessons": 3 }, 
            img: "images/bard/dissonance.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงโจมตีหมู่)\nคำอธิบาย: บรรเลงเพลงเสียงเพี้ยนทำความเสียหายแบบคงที่ทะลุ DEF ใส่ศัตรูรอบตัวทั้งหมดชั่วระยะเวลาหนึ่ง", 
            desc_en: "Skill Type: Active (Performance)\nDescription: Plays a discordant melody that deals defense-ignoring flat damage to all nearby enemies."
        },
        { 
            id: "frost_joker", 
            name_th: "Frost Joker", 
            name_en: "Frost Joker / Unbarring Octave", 
            max: 5, 
            req: { "dissonance": 3 }, 
            img: "images/bard/frost_joker.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ตบมุกแป้กจนหนาวสั่น! มีโอกาสทำให้ศัตรูทั้งหมดในหน้าจอติดสถานะ แช่แข็ง (Freeze) ไม่เว้นแม้แต่เพื่อนในปาร์ตี้ (ยกเว้นผู้ใช้)", 
            desc_en: "Skill Type: Active\nDescription: Tells a terrible joke that has a chance to Freeze all targets on screen (including party members)."
        },
        { 
            id: "the_whistle", 
            name_th: "The Whistle", 
            name_en: "The Whistle", 
            max: 10, 
            req: { "music_lessons": 3 }, 
            img: "images/bard/the_whistle.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงบัฟปาร์ตี้)\nคำอธิบาย: เป่าปากเพิ่มค่าอัตราการหลบหลีก (Flee) และ Perfect Dodge ให้แก่เพื่อนทุกคนในระยะส่งผล", 
            desc_en: "Skill Type: Active (Performance)\nDescription: Plays a whistling tune that boosts the Flee and Perfect Dodge rates of all nearby allies."
        },
        { 
            id: "poem_of_bragi", 
            name_th: "Poem of Bragi", 
            name_en: "Poem of Bragi / Assassin Cross of Sunset", 
            max: 10, 
            req: { "music_lessons": 5 }, 
            img: "images/bard/poem_of_bragi.png", 
            desc_th: "รูปแบบสกิล: Active (สุดยอดบัฟลดร่าย/ดีเลย์)\nคำอธิบาย: สกิลบรากิในตำนาน! ลดเวลาการร่ายเวทมนตร์ (Cast Time) และลดดีเลย์หลังใช้สกิล (After-Cast Delay) ให้เพื่อนในปาร์ตี้อย่างมหาศาล", 
            desc_en: "Skill Type: Active (Performance)\nDescription: Celebrated song that drastically reduces variable casting time and skill global cooldowns for allies."
        },
        { 
            id: "apple_of_idun", 
            name_th: "Apple of Idun", 
            name_en: "Apple of Idun / Idun's Apple", 
            max: 10, 
            req: { "music_lessons": 4 }, 
            img: "images/bard/apple_of_idun.png", 
            desc_th: "รูปแบบสกิล: Active (เพลงบัฟเพิ่มเลือด)\nคำอธิบาย: บทเพลงแห่งแอปเปิ้ลทองคำ เพิ่มค่า Max HP และฟื้นฟูค่า HP ให้เพื่อนร่วมปาร์ตี้ต่อเนื่องทุกๆ 6 วินาที", 
            desc_en: "Skill Type: Active (Performance)\nDescription: Increases maximum HP capacity and periodically regenerates HP for party members inside the zone."
        },
        { 
            id: "charming_wink", 
            name_th: "Charming Wink", 
            name_en: "Charming Wink", 
            type: "quest", 
            img: "images/bard/charming_wink.png", 
            desc_th: "สกิลเควสต์: ส่งสายตาเสน่ห์ มีโอกาสทำให้มอนสเตอร์ประเภทกึ่งมนุษย์หลงเสน่ห์และหยุดโจมตี", 
            desc_en: "Quest Skill: Winks at a monster to potentially induce Charm state." 
        }
    ],
    
    // =========================================================================
    // CLASS 3: CLOWN (MINSTREL)
    // =========================================================================
    class3: [
        { 
            id: "arrow_vulcan", 
            name_th: "Arrow Vulcan", 
            name_en: "Arrow Vulcan", 
            max: 10, 
            req: { "musical_strike": 5 }, 
            img: "images/bard/arrow_vulcan.png", 
            desc_th: "รูปแบบสกิล: Active (สกิลโจมตีหลักคลาส 3)\nคำอธิบาย: ท่าไม้ตายสายดีดสะบัด! ระดมยิงห่าธนูผ่านเครื่องดนตรีโจมตีเป้าหมายเดี่ยวอย่างรุนแรงต่อเนื่อง 9 ฮิตติดต่อกัน", 
            desc_en: "Skill Type: Active\nDescription: Launches a devastating multi-hit physical strike, dealing 9 rapid consecutive hits using an Instrument or Bow."
        },
        { 
            id: "moonlit_water", 
            name_th: "Moonlit Water Mill", 
            name_en: "Moonlit Water Mill", 
            max: 5, 
            img: "images/bard/moonlit_water.png", 
            desc_th: "รูปแบบสกิล: Active (สกิลประสานกิลด์วอร์)\nคำอธิบาย: สร้างพื้นที่ปลอดภัยที่สมบูรณ์แบบ ป้องกันการโจมตีจากกายภาพและเวทมนตร์จากภายนอกไม่ให้ทำดาเมจเข้ามาในพื้นที่ได้", 
            desc_en: "Skill Type: Active (Ensemble)\nDescription: Ensemble skill that creates a defensive zone blocking external attacks." 
        },
        { 
            id: "marionette_control", 
            name_th: "Marionette Control", 
            name_en: "Marionette Control", 
            max: 1, 
            req: { "music_lessons": 5 }, 
            img: "images/bard/marionette_control.png", 
            desc_th: "รูปแบบสกิล: Active (สละสเตตัส)\nคำอธิบาย: แบ่งปันค่าสเตตัสครึ่งหนึ่งของตนเองไปเพิ่มให้กับเพื่อนร่วมปาร์ตี้ 1 คนชั่วขณะเพื่อเร่งความสามารถเพื่อน", 
            desc_en: "Skill Type: Active\nDescription: Shares half of the user's core status stats with a single designated party member."
        },
        { 
            id: "hermodes_rod", 
            name_th: "Hermode's Rod", 
            name_en: "Hermode's Rod", 
            max: 5, 
            req: { "music_lessons": 10 }, 
            img: "images/bard/hermodes_rod.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: บรรเลงคลื่นล้างบัฟและสถานะผิดปกติที่เกิดจากเวทมนตร์ทั้งหมดในพื้นที่แสดงผลออกไป (ยกเว้นบัฟประเภทเพลงเต้น)", 
            desc_en: "Skill Type: Active\nDescription: Clears magic effects and status anomalies in the performance area." 
        },
        { 
            id: "tarot_card", 
            name_th: "Tarot Card of Fate", 
            name_en: "Tarot Card of Fate", 
            max: 5, 
            img: "images/bard/tarot_card.png", 
            desc_th: "รูปแบบสกิล: Active (ดวงล้วนๆ)\nคำอธิบาย: สุ่มจั่วการ์ดทาโรต์ 1 ใบเพื่อมอบเอฟเฟกต์พิเศษแบบสุ่มให้กับเป้าหมายเดี่ยว (มีผลลัพธ์ทั้งด้านดีเลิศและด้านร้ายแรงมาก)", 
            desc_en: "Skill Type: Active\nDescription: Draws a random Tarot card to apply a unique random effect on a target." 
        },
        { 
            id: "special_singer", 
            name_th: "Special Singer", 
            name_en: "Special Singer", 
            max: 1, 
            img: "images/bard/special_singer.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มประสิทธิภาพการฟื้นฟูค่า SP ตามปกติของตัวละครในระหว่างที่ทำการเปิดเพลงหรือร้องบทเพลงประสาน", 
            desc_en: "Skill Type: Passive\nDescription: Improves SP recovery efficiency while active in a performance." 
        }
    ],

    // =========================================================================
    // แนวทางเซ็ตสกิล (Presets) สำหรับสายต่างๆ ของ Bard / Clown
    // =========================================================================
    presets: [
        {
            name: "สายบรากิซัพพอร์ตเวทร่ายไว (Full Support Bragi)",
            levels: {
                owl_eye: 10, vulture_eye: 10, double_strafe: 5, improve_concentration: 10,
                music_lessons: 10, musical_strike: 3, dissonance: 3, adaptation: 1, encore: 1, poem_of_bragi: 10, apple_of_idun: 10,
                marionette_control: 1, arrow_vulcan: 10
            }
        },
        {
            name: "สาย Solo Arrow Vulcan (DPS ดาเมจเดี่ยว)",
            levels: {
                owl_eye: 10, vulture_eye: 10, double_strafe: 10, arrow_shower: 5, improve_concentration: 10,
                music_lessons: 10, musical_strike: 5, dissonance: 3, frost_joker: 5, adaptation: 1, encore: 1,
                arrow_vulcan: 10, marionette_control: 1
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};