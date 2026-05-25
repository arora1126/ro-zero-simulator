const wizard_data = {
    title_c1: "MAGE",
    title_c2: "WIZARD",
    title_c3: "HIGH WIZARD",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: MAGE (เวทมนตร์พื้นฐานและเงื่อนไขทางผ่าน)
    // =========================================================================
    class1: [
        { id: "increase_sp", name_th: "Increase SP Recovery", name_en: "Increase SP Recovery", max: 10, img: "images/mage/increase_sp.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มอัตราการฟื้นฟูค่า SP อัตโนมัติทุกๆ 10 วินาทีในขณะที่ยืนหรือนั่งเฉยๆ", desc_en: "Skill Type: Passive\nDescription: Boosts automatic SP recovery speed while standing or sitting." },
        { id: "sight", name_th: "Sight", name_en: "Sight", max: 1, img: "images/mage/sight.png", desc_th: "รูปแบบสกิล: Active (เวทไฟ)\nคำอธิบาย: เรียกดวงไฟรอบตัวเพื่อตรวจจับและเปิดเผยศัตรูที่ซ่อนตัวอยู่รอบๆ", desc_en: "Skill Type: Active\nDescription: Summons a fireball to detect hidden or cloaked enemies nearby." },
        { id: "fire_bolt", name_th: "Fire Bolt", name_en: "Fire Bolt", max: 10, img: "images/mage/fire_bolt.png", desc_th: "รูปแบบสกิล: Active (เวทเป้าหมายเดี่ยว)\nคำอธิบาย: ร่ายเปลวเพลิงตกใส่เป้าหมายตามจำนวนเลเวลของสกิล ทำความเสียหายธาตุไฟอย่างรุนแรง", desc_en: "Skill Type: Active\nDescription: Drops a barrage of fiery bolts on a single target." },
        { id: "fire_ball", name_th: "Fire Ball", name_en: "Fire Ball", max: 10, img: "images/mage/fire_ball.png", desc_th: "รูปแบบสกิล: Active (เวทหมู่)\nคำอธิบาย: ยิงลูกบอลเพลิงระเบิดใส่เป้าหมายและรอบข้างในระยะ 5x5 ช่อง", desc_en: "Skill Type: Active (AoE)\nDescription: Explodes a ball of fire dealing damage to target and nearby enemies.", req: { fire_bolt: 4 } },
        { id: "sight_rasher", name_th: "Sightrasher", name_en: "Sightrasher", max: 10, img: "images/mage/sight_rasher.png", desc_th: "รูปแบบสกิล: Active (ใช้คู่กับ Sight)\nคำอธิบาย: ยิงดวงไฟกระจายออกจากตัว 8 ทิศทาง ผลักศัตรูรอบตัวให้กระเด็นถอยหลังไป", desc_en: "Skill Type: Active\nDescription: Shoots Fireballs outwards in 8 directions from the caster.", req: { fire_ball: 5, sight: 1 } },
        { id: "cold_bolt", name_th: "Cold Bolt", name_en: "Cold Bolt", max: 10, img: "images/mage/cold_bolt.png", desc_th: "รูปแบบสกิล: Active (เวทเป้าหมายเดี่ยว)\nคำอธิบาย: เรียกแท่งน้ำแข็งยิงถล่มใส่เป้าหมายเดี่ยว ทำความเสียหายธาตุน้ำ", desc_en: "Skill Type: Active\nDescription: Drops ice spears on a single target from above." },
        { id: "frost_diver", name_th: "Frost Diver", name_en: "Frost Diver", max: 10, img: "images/mage/frost_diver.png", desc_th: "รูปแบบสกิล: Active (แช่แข็ง)\nคำอธิบาย: ยิงพลังน้ำแข็ง มีโอกาสสูงที่จะทำให้ศัตรูติดสถานะ แช่แข็ง (Freeze) และเปลี่ยนธาตุเป็นธาตุน้ำ", desc_en: "Skill Type: Active\nDescription: Freezes an enemy, converting their elemental attribute to Water.", req: { cold_bolt: 5 } },
        { id: "lightning_bolt", name_th: "Lightning Bolt", name_en: "Lightning Bolt", max: 10, img: "images/mage/lightning_bolt.png", desc_th: "รูปแบบสกิล: Active (เวทเป้าหมายเดี่ยว)\nคำอธิบาย: ผ่าสายฟ้าใส่เป้าหมายเดี่ยว ทำความเสียหายธาตุลมอย่างรวดเร็ว", desc_en: "Skill Type: Active\nDescription: Strikes a single target with lightning bolts." },
        { id: "thunder_storm", name_th: "Thunderstorm", name_en: "Thunderstorm", max: 10, img: "images/mage/thunder_storm.png", desc_th: "รูปแบบสกิล: Active (เวทหมู่ลงพื้นที่)\nคำอธิบาย: เรียกพายุสายฟ้าโจมตีกระหน่ำศัตรูทั้งหมดในพื้นที่ 5x5 ช่อง", desc_en: "Skill Type: Active (AoE)\nDescription: Summons a devastating thunderstorm over a target area.", req: { lightning_bolt: 4 } },
        { id: "napalm_beat", name_th: "Napalm Beat", name_en: "Napalm Beat", max: 10, img: "images/mage/napalm_beat.png", desc_th: "รูปแบบสกิล: Active (เวทวิญญาณหมู่)\nคำอธิบาย: โจมตีด้วยคลื่นพลังจิตกระจายความเสียหายธาตุวิญญาณใส่กลุ่มเป้าหมาย", desc_en: "Skill Type: Active\nDescription: Strikes a target and adjacent enemies with telekinetic psychic waves." },
        { id: "soul_strike", name_th: "Soul Strike", name_en: "Soul Strike", max: 10, img: "images/mage/soul_strike.png", desc_th: "รูปแบบสกิล: Active (ยิงไวไร้ดีเลย์)\nคำอธิบาย: เรียกวิญญาณโจมตีศัตรูอย่างรวดเร็ว ทำดาเมจแรงเป็นพิเศษกับมอนสเตอร์ประเภทผีดิบ (Undead)", desc_en: "Skill Type: Active\nDescription: Channelling spiritual energy to fast-strike ghosts/undead targets.", req: { napalm_beat: 4 } },
        { id: "safety_wall", name_th: "Safety Wall", name_en: "Safety Wall", max: 10, img: "images/mage/safety_wall.png", desc_th: "รูปแบบสกิล: Active (โล่ป้องกันกายภาพ)\nคำอธิบาย: สร้างกำแพงแสงบนพื้นที่ 1 ช่อง บล็อกการโจมตีทางกายภาพระยะประชิดได้ 100% ตามจำนวนครั้งที่กำหนด", desc_en: "Skill Type: Active\nDescription: Creates a barrier protecting whoever stands inside from short-range physical hits.", req: { soul_strike: 5, napalm_beat: 7 } },
        { id: "energy_coat", name_th: "Energy Coat", name_en: "Energy Coat", type: "quest", img: "images/mage/energy_coat.png", desc_th: "สกิลเควสต์: กางบาเรียพลังงาน ใช้ค่า SP ช่วยรับและลดทอนความเสียหายทางกายภาพที่ได้รับลง", desc_en: "Quest Skill: Creates an energy shield that consumes SP to reduce physical damage taken." }
    ],
    
    // =========================================================================
    // CLASS 2: WIZARD (มหาเวทเวทมนตร์วงกว้าง)
    // =========================================================================
    class2: [
        { id: "fire_pillar", name_th: "Fire Pillar", name_en: "Fire Pillar", max: 10, img: "images/wizard/fire_pillar.png", desc_th: "คำอธิบาย: เสาเพลิงกับดักเวทมนตร์ใต้เท้า ทะลุพลังป้องกัน (MDEF) ของเป้าหมาย", req: { sight_rasher: 2, fire_ball: 5 } },
        { id: "sight_blaster", name_th: "Sight Blaster", name_en: "Sight Blaster", max: 1, img: "images/wizard/sight_blaster.png", desc_th: "คำอธิบาย: เสริมดวงไฟ Sight ให้ลอยชนและเด้งผลักศัตรูที่พยายามวิ่งเข้าใกล้ตัวให้กระเด็นออกไป", req: { sight_rasher: 2 } },
        { id: "meteor_storm", name_th: "Meteor Storm", name_en: "Meteor Storm", max: 10, img: "images/wizard/meteor_storm.png", desc_th: "คำอธิบาย: อภิมหาเวทไฟ! อัญเชิญอุกกาบาตยักษ์ถล่มพื้นที่ มีโอกาสทำให้ศัตรูติดสถานะ มึนงง (Stun)", req: { sight_rasher: 2, fire_pillar: 2 } },
        { id: "water_ball", name_th: "Water Ball", name_en: "Water Ball", max: 5, img: "images/wizard/water_ball.png", desc_th: "คำอธิบาย: รัวกระสุนน้ำแข็งโจมตีเป้าหมายอย่างรวดเร็วและรุนแรงมาก (เงื่อนไข: ต้องยืนบนพื้นน้ำเท่านั้น)", req: { cold_bolt: 1 } },
        { id: "frost_nova", name_th: "Frost Nova", name_en: "Frost Nova", max: 10, img: "images/wizard/frost_nova.png", desc_th: "คำอธิบาย: ปล่อยวงแหวนน้ำแข็งระเบิดออกจากตัวรอบทิศทาง แช่แข็งศัตรูที่ล้อมรอบทันที", req: { frost_diver: 3, water_ball: 1 } },
        { id: "storm_gust", name_th: "Storm Gust", name_en: "Storm Gust", max: 10, img: "images/wizard/storm_gust.png", desc_th: "คำอธิบาย: เวทน้ำแข็งพายุหิมะยอดฮิต! แช่แข็งศัตรูทั้งหมดในพิกัดเมื่อโดนครบ 3 ฮิต", req: { frost_nova: 3, jupitel_thunder: 5 } },
        { id: "jupitel_thunder", name_th: "Jupitel Thunder", name_en: "Jupitel Thunder", max: 10, img: "images/wizard/jupitel_thunder.png", desc_th: "คำอธิบาย: ยิงบอลสายฟ้าอัดเป้าหมายเดี่ยวอย่างรุนแรงพร้อมผลักให้กระเด็นถอยหลังไปไกล", req: { lightning_bolt: 1 } },
        { id: "lord_of_vermilion", name_th: "Lord of Vermilion", name_en: "Lord of Vermilion", max: 10, img: "images/wizard/lord_of_vermilion.png", desc_th: "คำอธิบาย: อภิมหาเวทพายุสายฟ้าสลับฟันปลา สาดความเสียหายธาตุลมเป็นจำนวนฮิตที่ถี่มากทั่วทั้งหน้าจอ", req: { jupitel_thunder: 5, thunder_storm: 1 } },
        { id: "earth_spike", name_th: "Earth Spike", name_en: "Earth Spike", max: 5, img: "images/wizard/earth_spike.png", desc_th: "คำอธิบาย: เสยเสาหินจากพื้นขึ้นมาทิ่มแทงเป้าหมายเดี่ยว ทำความเสียหายธาตุดิน", req: { stone_curse: 1 } },
        { id: "heaven_drive", name_th: "Heaven's Drive", name_en: "Heaven's Drive", max: 5, img: "images/wizard/heaven_drive.png", desc_th: "คำอธิบาย: เวทดินวงกว้าง บดขยี้พื้นดินทำความเสียหายศัตรูในพื้นที่ และขุดศัตรูที่มุดดินอยู่ขึ้นมาได้", req: { earth_spike: 3 } },
        { id: "quagmire", name_th: "Quagmire", name_en: "Quagmire", max: 5, img: "images/wizard/quagmire.png", desc_th: "คำอธิบาย: สร้างบึงโคลนดูด ลดค่าความเร็วในการเดิน (Movement Speed), AGI และ DEX ของศัตรูลงครึ่งหนึ่ง", req: { heaven_drive: 1 } },
        { id: "sense_split", name_th: "Sense", name_en: "Sense", max: 1, img: "images/wizard/sense.png", desc_th: "คำอธิบาย: ตรวจสอบรายละเอียด ค่า HP, ธาตุ, และสเตตัสทั้งหมดของมอนสเตอร์เป้าหมายอย่างละเอียด" },
        { id: "ice_wall", name_th: "Ice Wall", name_en: "Ice Wall", max: 10, img: "images/wizard/ice_wall.png", desc_th: "คำอธิบาย: เสกกำแพงน้ำแข็งกั้นบล็อกเส้นทางเดินของศัตรูหรือบอสไม่ให้เดินผ่านได้ชั่วคราว", req: { frost_diver: 1 } }
    ],
    
    // =========================================================================
    // CLASS 3: HIGH WIZARD (มหาเวทมนตร์ขั้นสูง คลาส 3)
    // =========================================================================
    class3: [
        { id: "ganbantein", name_th: "Ganbantein", name_en: "Ganbantein", max: 1, img: "images/wizard/ganbantein.png", desc_th: "คำอธิบาย: ร่ายมนตร์ทำลายล้างเวทมนตร์พื้นดินทั้งหมดในระยะ 3x3 ช่อง (สามารถลบ Safety Wall, Pneuma ได้)", req: { sense_split: 1, ice_wall: 1 } },
        { id: "gravitation", name_th: "Gravitation Field", name_en: "Gravitation Field", max: 5, img: "images/wizard/gravitation.png", desc_th: "คำอธิบาย: สร้างสนามแรงโน้มถ่วงทับถมพื้นที่ ทำความเสียหายคงที่ทะลุการป้องกันใส่ศัตรูทุกตัวในระยะอย่างต่อเนื่อง", req: { quagmire: 1, magic_crasher: 1, ganbantein: 1 } },
        { id: "magic_crasher", name_th: "Magic Crasher", name_en: "Magic Crasher", max: 1, img: "images/wizard/magic_crasher.png", desc_th: "คำอธิบาย: ใช้พลังเวทมนตร์ยิงโจมตีทางกายภาพใส่เป้าหมาย โดยคำนวณความแรงจากค่า MATK ของตนเองแทน ATK", req: { jupitel_thunder: 5 } },
        { id: "mystical_amp", name_th: "Mystical Amplification", name_en: "Mystical Amplification", max: 10, img: "images/wizard/mystical_amp.png", desc_th: "คำอธิบาย: สกิลบัฟที่สำคัญที่สุด! เพิ่มพลังโจมตีเวทมนตร์ (MATK) ในการร่ายเวทครั้งต่อไปสูงสุดถึง 50%", }
    ],

    // =========================================================================
    // แนวทางการเซ็ตสกิลพรีเซ็ต (Presets)
    // =========================================================================
    presets: [
        {
            name: "สายเก็บเลเวลฟาร์มมหาเวทคู่ (Storm Gust + Meteor)",
            levels: {
                increase_sp: 4, fire_bolt: 4, fire_ball: 5, sight: 1, sight_rasher: 2, cold_bolt: 5, frost_diver: 1, lightning_bolt: 1, thunder_storm: 1,
                fire_pillar: 2, meteor_storm: 10, jupitel_thunder: 5, storm_gust: 10, earth_spike: 1, sense_split: 1, ice_wall: 1,
                mystical_amp: 10, magic_crasher: 1, ganbantein: 1
            }
        },
        {
            name: "สายกิลด์วอร์ควบคุมพื้นที่ (Quagmire + Amp + SG)",
            levels: {
                increase_sp: 5, fire_bolt: 4, fire_ball: 5, sight: 1, sight_rasher: 2, cold_bolt: 5, frost_diver: 3, lightning_bolt: 1, thunder_storm: 1,
                jupitel_thunder: 5, frost_nova: 3, storm_gust: 10, earth_spike: 3, heaven_drive: 1, quagmire: 5, sense_split: 1, ice_wall: 1,
                mystical_amp: 10, magic_crasher: 1, ganbantein: 1
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};