const sage_data = {
    title_c1: "MAGE",
    title_c2: "SAGE",
    title_c3: "PROFESSOR",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: MAGE (ใช้โครงสร้างเดียวกับ Wizard เพื่อเป็นทางผ่านสกิล)
    // =========================================================================
    class1: [
        { id: "increase_sp", name_th: "Increase SP Recovery", name_en: "Increase SP Recovery", max: 10, img: "images/mage/increase_sp.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มอัตราการฟื้นฟูค่า SP อัตโนมัติทุกๆ 10 วินาทีในขณะที่ยืนหรือนั่งเฉยๆ", desc_en: "Skill Type: Passive\nDescription: Boosts automatic SP recovery speed while standing or sitting." },
        { id: "sight", name_th: "Sight", name_en: "Sight", max: 1, img: "images/mage/sight.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เรียกดวงไฟรอบตัวเพื่อตรวจจับและเปิดเผยศัตรูที่ซ่อนตัวอยู่รอบๆ", desc_en: "Skill Type: Active\nDescription: Summons a fireball to detect hidden or cloaked enemies nearby." },
        { id: "fire_bolt", name_th: "Fire Bolt", name_en: "Fire Bolt", max: 10, img: "images/mage/fire_bolt.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ร่ายเปลวเพลิงตกใส่เป้าหมาย ทำความเสียหายธาตุไฟอย่างรุนแรง", desc_en: "Skill Type: Active\nDescription: Drops a barrage of fiery bolts on a single target." },
        { id: "fire_ball", name_th: "Fire Ball", name_en: "Fire Ball", max: 10, img: "images/mage/fire_ball.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ยิงลูกบอลเพลิงระเบิดใส่เป้าหมายและรอบข้างในระยะ 5x5 ช่อง", desc_en: "Skill Type: Active (AoE)\nDescription: Explodes a ball of fire dealing damage to target and nearby enemies.", req: { fire_bolt: 4 } },
        { id: "cold_bolt", name_th: "Cold Bolt", name_en: "Cold Bolt", max: 10, img: "images/mage/cold_bolt.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เรียกแท่งน้ำแข็งยิงถล่มใส่เป้าหมายเดี่ยว ทำความเสียหายธาตุน้ำ", desc_en: "Skill Type: Active\nDescription: Drops ice spears on a single target from above." },
        { id: "frost_diver", name_th: "Frost Diver", name_en: "Frost Diver", max: 10, img: "images/mage/frost_diver.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ยิงพลังน้ำแข็ง มีโอกาสทำให้ศัตรูติดสถานะ แช่แข็ง (Freeze)", desc_en: "Skill Type: Active\nDescription: Freezes an enemy, converting their elemental attribute to Water.", req: { cold_bolt: 5 } },
        { id: "lightning_bolt", name_th: "Lightning Bolt", name_en: "Lightning Bolt", max: 10, img: "images/mage/lightning_bolt.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ผ่าสายฟ้าใส่เป้าหมายเดี่ยว ทำความเสียหายธาตุลมอย่างรวดเร็ว", desc_en: "Skill Type: Active\nDescription: Strikes a single target with lightning bolts." },
        { id: "thunder_storm", name_th: "Thunderstorm", name_en: "Thunderstorm", max: 10, img: "images/mage/thunder_storm.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เรียกพายุสายฟ้าโจมตีกระหน่ำศัตรูทั้งหมดในพื้นที่ 5x5 ช่อง", desc_en: "Skill Type: Active (AoE)\nDescription: Summons a devastating thunderstorm over a target area.", req: { lightning_bolt: 4 } },
        { id: "napalm_beat", name_th: "Napalm Beat", name_en: "Napalm Beat", max: 10, img: "images/mage/napalm_beat.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: โจมตีด้วยคลื่นพลังจิตกระจายความเสียหายธาตุวิญญาณใส่กลุ่มเป้าหมาย", desc_en: "Skill Type: Active\nDescription: Strikes a target and adjacent enemies with telekinetic psychic waves." },
        { id: "soul_strike", name_th: "Soul Strike", name_en: "Soul Strike", max: 10, img: "images/mage/soul_strike.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เรียกวิญญาณโจมตีศัตรูอย่างรวดเร็ว ทำดาเมจแรงเป็นพิเศษกับกลุ่ม Undead", desc_en: "Skill Type: Active\nDescription: Channelling spiritual energy to fast-strike ghosts/undead targets.", req: { napalm_beat: 4 } },
        { id: "safety_wall", name_th: "Safety Wall", name_en: "Safety Wall", max: 10, img: "images/mage/safety_wall.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: สร้างกำแพงแสงบนพื้นที่ 1 ช่อง บล็อกการโจมตีทางกายภาพระยะประชิดได้ 100%", desc_en: "Skill Type: Active\nDescription: Creates a barrier protecting whoever stands inside from short-range physical hits.", req: { soul_strike: 5, napalm_beat: 7 } },
        { id: "energy_coat", name_th: "Energy Coat", name_en: "Energy Coat", type: "quest", img: "images/mage/energy_coat.png", desc_th: "สกิลเควสต์: กางบาเรียพลังงาน ใช้ค่า SP ช่วยรับและลดทอนความเสียหายทางกายภาพที่ได้รับลง", desc_en: "Quest Skill: Creates an energy shield that consumes SP to reduce physical damage taken." }
    ],
    
    // =========================================================================
    // CLASS 2: SAGE (เวทมนตร์สนับสนุน, เคลือบธาตุ และยกเลิกเวท)
    // =========================================================================
    class2: [
        { id: "study", name_th: "Study", name_en: "Study / Book Mastery", max: 10, img: "images/sage/study.png", desc_th: "คำอธิบาย: เพิ่มพลังโจมตีและความเร็วในการโจมตี (ASPD) เมื่อสวมใส่อาวุธประเภทหนังสือ" },
        { id: "cast_cancel", name_th: "Cast Cancel", name_en: "Cast Cancel", max: 5, img: "images/sage/cast_cancel.png", desc_th: "คำอธิบาย: ยกเลิกเวทมนตร์ที่ตัวเองกำลังร่ายอยู่ทันทีเพื่อเปลี่ยนไปใช้สกิลอื่นได้ทันท่วงที", req: { study: 2 } },
        { id: "free_cast", name_th: "Free Cast", name_en: "Free Cast", max: 10, img: "images/sage/free_cast.png", desc_th: "คำอธิบาย: สกิลเด็ดของเซจ! ทำให้สามารถเดินและโจมตีปกติได้ในขณะที่กำลังร่ายเวทมนตร์อยู่", req: { cast_cancel: 1 } },
        { id: "hindsight", name_th: "Hindsight", name_en: "Hindsight / Auto Spell", max: 10, img: "images/sage/auto_spell.png", desc_th: "คำอธิบาย: เมื่อโจมตีกายภาพปกติ มีโอกาสร่ายเวทมนตร์ (เช่น Bolt) ออกไปโดยอัตโนมัติโดยไม่เสีย SP และเวลาเปิดร่าย", req: { free_cast: 4 } },
        { id: "dispell", name_th: "Dispell", name_en: "Dispell", max: 5, img: "images/sage/dispell.png", desc_th: "คำอธิบาย: สกิลโกงในกิลด์วอร์! มีโอกาสลบล้างบัฟ สเตตัส และเวทมนตร์ช่วยเหลือทั้งหมดออกจากตัวเป้าหมาย", req: { spell_breaker: 3 } },
        { id: "spell_breaker", name_th: "Spell Breaker", name_en: "Spell Breaker", max: 5, img: "images/sage/spell_breaker.png", desc_th: "คำอธิบาย: ขัดขวางและยกเลิกการร่ายเวทมนตร์ของศัตรูทันที พร้อมดูดซับ SP ของข้าศึกมาเป็นของตัวเอง", req: { cast_cancel: 1 } },
        
        // กลุ่มเคลือบธาตุให้อาวุธ (Endeavors / Endow)
        { id: "seismic_weapon", name_th: "Seismic Weapon", name_en: "Seismic Weapon (Endow Earth)", max: 5, img: "images/sage/seismic_weapon.png", desc_th: "คำอธิบาย: เปลี่ยนพลังโจมตีอาวุธของเพื่อนร่วมทีมให้กลายเป็น ธาตุดิน ชั่วคราว", req: { earth_spike: 1 } },
        { id: "frost_weapon", name_th: "Frost Weapon", name_en: "Frost Weapon (Endow Water)", max: 5, img: "images/sage/frost_weapon.png", desc_th: "คำอธิบาย: เปลี่ยนพลังโจมตีอาวุธของเพื่อนร่วมทีมให้กลายเป็น ธาตุน้ำ ชั่วคราว", req: { cold_bolt: 1 } },
        { id: "lightning_loader", name_th: "Lightning Loader", name_en: "Lightning Loader (Endow Wind)", max: 5, img: "images/sage/lightning_loader.png", desc_th: "คำอธิบาย: เปลี่ยนพลังโจมตีอาวุธของเพื่อนร่วมทีมให้กลายเป็น ธาตุลม ชั่วคราว", req: { lightning_bolt: 1 } },
        { id: "flame_launcher", name_th: "Flame Launcher", name_en: "Flame Launcher (Endow Fire)", max: 5, img: "images/sage/flame_launcher.png", desc_th: "คำอธิบาย: เปลี่ยนพลังโจมตีอาวุธของเพื่อนร่วมทีมให้กลายเป็น ธาตุไฟ ชั่วคราว", req: { fire_bolt: 1 } },
        
        // กลุ่มเปลี่ยนพื้นธาตุ (Elemental Fields)
        { id: "volcano", name_th: "Volcano", name_en: "Volcano", max: 5, img: "images/sage/volcano.png", desc_th: "คำอธิบาย: เปลี่ยนพื้นดินโดยรอบให้เป็นภูเขาไฟ เพิ่มพลังโจมตีธาตุไฟ และเพิ่มพลังโจมตี (ATK) ให้กับทุกคนบนพื้นที่", req: { flame_launcher: 2 } },
        { id: "deluge", name_th: "Deluge", name_en: "Deluge", max: 5, img: "images/sage/deluge.png", desc_th: "คำอธิบาย: สร้างพรมน้ำบนพื้น เพิ่มพลังโจมตีธาตุน้ำ, เพิ่ม Max HP และทำให้สามารถใช้สกิล Water Ball บนพื้นที่นี้ได้", req: { frost_weapon: 2 } },
        { id: "whirlwind", name_th: "Whirlwind", name_en: "Whirlwind", max: 5, img: "images/sage/whirlwind.png", desc_th: "คำอธิบาย: สร้างพายุหมุนบนพื้น เพิ่มพลังโจมตีธาตุลม และขยายระยะเวลาผลของสกิล Safety Wall", req: { lightning_loader: 2 } },
        { id: "magnetic_earth", name_th: "Magnetic Earth", name_en: "Magnetic Earth / Land Protector", max: 5, img: "images/sage/land_protector.png", desc_th: "คำอธิบาย: สกิลกันเวทขั้นเทพ! ปูพื้นวิญญาณบล็อกและป้องกันเวทมนตร์ลงพื้นทุกชนิด (เช่น Storm Gust, Safety Wall, Pneuma) ไม่ให้ทำงานในบริเวณนี้", req: { volcano: 2, deluge: 2, whirlwind: 2 } }
    ],
    
    // =========================================================================
    // CLASS 3: PROFESSOR (SCHOLAR)
    // =========================================================================
    class3: [
        { id: "mind_breaker", name_th: "Mind Breaker", name_en: "Mind Breaker", max: 5, img: "images/sage/mind_breaker.png", desc_th: "คำอธิบาย: ก่อกวนจิตใจศัตรู ลดพลังป้องกันเวท (MDEF) ลง 60% แต่จะไปเพิ่มพลังโจมตีเวท (MATK) ให้เป้าหมายแทน (นิยมใช้บัฟเพื่อน)" },
        { id: "soul_burn", name_th: "Soul Burn", name_en: "Soul Burn", max: 5, img: "images/sage/soul_burn.png", desc_th: "คำอธิบาย: เผาผลาญจิตวิญญาณ! มีโอกาสทำลายค่า SP ของศัตรูทั้งหมดให้เหลือ 0 ทันที หากสำเร็จศัตรูจะได้รับดาเมจตามจำนวน SP ที่สูญเสียไป", req: { mind_breaker: 2 } },
        { id: "soul_change", name_th: "Soul Change", name_en: "Soul Change", max: 1, img: "images/sage/soul_change.png", desc_th: "คำอธิบาย: สลับค่า SP ที่เหลืออยู่ของตนเองกับเป้าหมาย (นิยมสลับเติม SP ให้พระหรือวิซาร์ดในตี้)", req: { spell_breaker: 2 } },
        { id: "health_conversion", name_th: "Health Conversion", name_en: "Health Conversion / Indulge", max: 5, img: "images/sage/indulge.png", desc_th: "คำอธิบาย: สละเลือดเพื่อเปลี่ยนเป็นมานา! เปลี่ยนค่า HP ของตนเองจำนวนหนึ่งมาฟื้นฟูเป็นค่า SP ทันที" }
    ],

    // =========================================================================
    // แนวทางการเซ็ตสกิลพรีเซ็ต (Presets)
    // =========================================================================
    presets: [
        {
            name: "สายกิลด์วอร์ ซัพพอร์ตตัดเวท (GVG Land Protector + Dispell)",
            levels: {
                increase_sp: 5, fire_bolt: 4, fire_ball: 5, cold_bolt: 5, lightning_bolt: 5,
                study: 2, cast_cancel: 1, spell_breaker: 3, dispell: 5,
                seismic_weapon: 1, frost_weapon: 2, lightning_loader: 2, flame_launcher: 2,
                volcano: 2, deluge: 2, whirlwind: 2, magnetic_earth: 5,
                health_conversion: 5, soul_change: 1, mind_breaker: 2, soul_burn: 5
            }
        },
        {
            name: "สายหวดหนังสือออโต้สเปล (Auto Spell / Hindsight Build)",
            levels: {
                increase_sp: 10, fire_bolt: 10, cold_bolt: 10, lightning_bolt: 10,
                study: 10, cast_cancel: 1, free_cast: 10, hindsight: 10,
                health_conversion: 5, soul_change: 1
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};