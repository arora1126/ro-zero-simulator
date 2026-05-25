const priest_data = {
    title_c1: "ACOLYTE",
    title_c2: "PRIEST",
    title_c3: "HIGH PRIEST",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: ACOLYTE (ข้อมูลคลาส 1 สำหรับตรวจสอบเงื่อนไขสกิลทางผ่าน)
    // =========================================================================
    class1: [
        { id: "ac_divine", name_th: "Divine Protection", name_en: "Divine Protection", max: 10, type: "normal", img: "images/acolyte/divine_protection.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังป้องกันกายภาพ (DEF) ต่อมอนสเตอร์ประเภท Demon และ Undead", desc_en: "Skill Type: Passive\nDescription: Increases physical defense against Demon and Undead monsters." },
        { id: "ac_demonbane", name_th: "Demon Bane", name_en: "Demon Bane", max: 10, type: "normal", img: "images/acolyte/demon_bane.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังโจมตีทางกายภาพ (ATK) ต่อมอนสเตอร์ประเภท Demon และ Undead", desc_en: "Skill Type: Passive\nDescription: Increases physical attack power against Demon and Undead monsters.", req: { ac_divine: 3 } },
        { id: "ac_ruwach", name_th: "Ruwach", name_en: "Ruwach", max: 1, type: "normal", img: "images/acolyte/ruwach.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เปิดเผยศัตรูที่ซ่อนตัวอยู่รอบตัวในระยะ 5x5 ช่อง และทำความเสียหายธาตุ Holy", desc_en: "Skill Type: Active\nDescription: Detects hidden enemies within a 5x5 area and deals Holy elemental damage." },
        { id: "ac_teleport", name_th: "Teleportation", name_en: "Teleportation", max: 2, type: "normal", img: "images/acolyte/teleportation.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เลเวล 1 สุ่มวาร์ปในแผนที่ปัจจุบัน, เลเวล 2 วาร์ปกลับไปยังจุดเซฟล่าสุด", desc_en: "Skill Type: Active\nDescription: Lv.1 Teleports randomly on the current map. Lv.2 Teleports back to the save point.", req: { ac_ruwach: 1 } },
        { id: "ac_warp", name_th: "Warp Portal", name_en: "Warp Portal", max: 4, type: "normal", img: "images/acolyte/warp_portal.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เปิดประตูมิติเพื่อวาร์ปสมาชิกในปาร์ตี้ไปยังแผนที่ที่เคยบันทึกไว้ (ใช้ Blue Gemstone)", desc_en: "Skill Type: Active\nDescription: Creates a portal to transport party members to a memoized map. Consumes 1 Blue Gemstone.", req: { ac_teleport: 2 } },
        { id: "ac_pneuma", name_th: "Pneuma", name_en: "Pneuma", max: 1, type: "normal", img: "images/acolyte/pneuma.png", desc_th: "รูปแบบสกิล: Active (ลงพื้น)\nคำอธิบาย: สร้างโล่ลมป้องกันการโจมตีทางกายภาพระยะไกล 100% ในระยะ 3x3 ช่อง", desc_en: "Skill Type: Active\nDescription: Creates a 3x3 shield on the ground that blocks all ranged physical attacks.", req: { ac_warp: 4 } },
        { id: "ac_heal", name_th: "Heal", name_en: "Heal", max: 10, type: "normal", img: "images/acolyte/heal.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ฟื้นฟูค่า HP ให้เป้าหมาย หรือใช้ทำความเสียหายธาตุ Holy ใส่ตัวละครประเภท Undead", desc_en: "Skill Type: Active\nDescription: Restores HP to a target or deals Holy damage to Undead monsters." },
        { id: "ac_cure", name_th: "Cure", name_en: "Cure", max: 1, type: "normal", img: "images/acolyte/cure.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: รักษาเป้าหมายจากสถานะผิดปกติ: Silence, Blind, และ Chaos", desc_en: "Skill Type: Active\nDescription: Cures a target from Silence, Blind, and Chaos statuses.", req: { ac_heal: 2 } },
        { id: "ac_increase_agi", name_th: "Increase AGI", name_en: "Increase AGI", max: 10, type: "normal", img: "images/acolyte/increase_agi.png", desc_th: "รูปแบบสกิล: Active (บัฟ)\nคำอธิบาย: เพิ่มค่า AGI และความเร็วในการเคลื่อนที่ให้กับเป้าหมาย (เสีย HP 15 หน่วย)", desc_en: "Skill Type: Active\nDescription: Increases a target's AGI and movement speed. Consumes 15 HP.", req: { ac_heal: 3 } },
        { id: "ac_decrease_agi", name_th: "Decrease AGI", name_en: "Decrease AGI", max: 10, type: "normal", img: "images/acolyte/decrease_agi.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: มีโอกาสลดค่า AGI และความเร็วในการเคลื่อนที่ของเป้าหมายลง", desc_en: "Skill Type: Active\nDescription: Reduces an enemy's AGI and movement speed with a success rate.", req: { ac_increase_agi: 1 } },
        { id: "ac_aqua_benedicta", name_th: "Aqua Benedicta", name_en: "Aqua Benedicta", max: 1, type: "normal", img: "images/acolyte/aqua_benedicta.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: สร้างไอเทม Holy Water โดยผู้ใช้ต้องยืนอยู่ในน้ำ (เสีย Empty Bottle 1 ใบ)", desc_en: "Skill Type: Active\nDescription: Creates Holy Water while standing in water. Consumes 1 Empty Bottle." },
        { id: "ac_angelus", name_th: "Angelus", name_en: "Angelus", max: 10, type: "normal", img: "images/acolyte/angelus.png", desc_th: "รูปแบบสกิล: Active (บัฟปาร์ตี้)\nคำอธิบาย: เพิ่มพลังป้องกัน Soft DEF (จากค่า VIT) ให้แก่ทุกคนในปาร์ตี้ในหน้าจอ", desc_en: "Skill Type: Active\nDescription: Temporarily increases VIT-based defense for all party members within the screen.", req: { ac_divine: 3 } },
        { id: "ac_blessing", name_th: "Blessing", name_en: "Blessing", max: 10, type: "normal", img: "images/acolyte/blessing.png", desc_th: "รูปแบบสกิล: Active (บัฟ)\nคำอธิบาย: เพิ่มค่า STR, INT, และ DEX ให้กับเป้าหมาย หรือใช้ลดค่า สเตตัสของ Undead/Demon ลงครึ่งหนึ่ง", desc_en: "Skill Type: Active\nDescription: Increases STR, INT, and DEX of a target. Reduces DEX and INT of Undead/Demon targets by 50%.", req: { ac_divine: 5 } }
    ],
    
    // =========================================================================
    // CLASS 2: PRIEST
    // =========================================================================
    class2: [
        { 
            id: "pr_mace_mast", 
            name_th: "Mace Mastery", 
            name_en: "Mace Mastery", 
            max: 10, 
            type: "normal", 
            img: "images/priest/mace_mastery.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังโจมตีเมื่อสวมใส่อาวุธประเภทกระบอง (Mace)", 
            desc_en: "Skill Type: Passive\nDescription: Increases attack power when equipped with Mace type weapons."
        },
        { 
            id: "pr_impose", 
            name_th: "Impositio Manus", 
            name_en: "Impositio Manus", 
            max: 5, 
            type: "normal", 
            img: "images/priest/impositio_manus.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟ)\nคำอธิบาย: เพิ่มพลังโจมตีทางกายภาพ (ATK) ให้กับเป้าหมายเป็นเวลา 1 นาที", 
            desc_en: "Skill Type: Active\nDescription: Temporarily increases the physical attack power (ATK) of a target."
        },
        { 
            id: "pr_suffragium", 
            name_th: "Suffragium", 
            name_en: "Suffragium", 
            max: 3, 
            type: "normal", 
            img: "images/priest/suffragium.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟ)\nคำอธิบาย: ลดระยะเวลาการร่ายเวท (Cast Time) ในการร่ายครั้งถัดไปของเป้าหมาย", 
            desc_en: "Skill Type: Active\nDescription: Reduces the casting time of the target's next skill invocation.",
            req: { pr_impose: 2 }
        },
        { 
            id: "pr_aspersion", 
            name_th: "Aspersio", 
            name_en: "Aspersio", 
            max: 5, 
            type: "normal", 
            img: "images/priest/aspersio.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟ)\nคำอธิบาย: เปลี่ยนคุณสมบัติการโจมตีของอาวุธเป้าหมายให้เป็นธาตุศักดิ์สิทธิ์ (Holy) (ใช้ Holy Water 1 ขวด)", 
            desc_en: "Skill Type: Active\nDescription: Enchants a target's weapon with the Holy element. Consumes 1 Holy Water.",
            req: { ac_aqua_benedicta: 1, pr_impose: 3 }
        },
        { 
            id: "pr_b_armor", 
            name_th: "Benedictio Sanctissimi Sacramenti", 
            name_en: "B.S. Sacramenti / Benedictio", 
            max: 5, 
            type: "normal", 
            img: "images/priest/benedictio.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟชุดเกราะ)\nคำอธิบาย: เปลี่ยนคุณสมบัติชุดเกราะของเป้าหมายและผู้รอบข้างให้เป็นธาตุ Holy (ใช้ Blue Gemstone 1 เม็ด)", 
            desc_en: "Skill Type: Active\nDescription: Enchants the armor of target and surrounding allies with Holy element. Consumes 1 Blue Gemstone.",
            req: { pr_aspersion: 5, ac_angelus: 2 }
        },
        { 
            id: "pr_status_rec", 
            name_th: "Status Recovery", 
            name_en: "Status Recovery", 
            max: 1, 
            type: "normal", 
            img: "images/priest/status_recovery.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: รักษาเป้าหมายจากการติดสถานะ แช่แข็ง (Freeze), หิน (Stone Curse), และ มึน (Stun) หากใช้ใส่ Undead จะทำให้ติดตาบอด", 
            desc_en: "Skill Type: Active\nDescription: Cures a target from Stun, Freeze, and Stone Curse. Blinds Undead monsters.",
            req: { ac_cure: 1 }
        },
        { 
            id: "pr_resurrection", 
            name_th: "Resurrection", 
            name_en: "Resurrection", 
            max: 4, 
            type: "normal", 
            img: "images/priest/resurrection.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ชุบชีวิตตัวละครที่เสียชีวิต เลเวลสูงขึ้นจะฟื้นฟู HP มากขึ้นและร่ายไวขึ้น (ใช้ Blue Gemstone 1 เม็ด)", 
            desc_en: "Skill Type: Active\nDescription: Revives a dead character. Higher levels restore more HP and reduce cast time. Consumes 1 Blue Gemstone.",
            req: { ac_increase_agi: 4, pr_status_rec: 1 }
        },
        { 
            id: "pr_slow_poison", 
            name_th: "Slow Poison", 
            name_en: "Slow Poison", 
            max: 4, 
            type: "normal", 
            img: "images/priest/slow_poison.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ชะลอผลความเสียหายจากพิษของเป้าหมายลงชั่วคราว", 
            desc_en: "Skill Type: Active\nDescription: Temporarily stops the target from taking damage from Poison status.",
            req: { ac_cure: 1 }
        },
        { 
            id: "pr_kyrie", 
            name_th: "Kyrie Eleison", 
            name_en: "Kyrie Eleison", 
            max: 10, 
            type: "normal", 
            img: "images/priest/kyrie_eleison.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟโล่)\nคำอธิบาย: สร้างบาเรียป้องกันความเสียหายทางกายภาพตามสัดส่วน Max HP ของเป้าหมาย ป้องกันได้สูงสุดตามจำนวนครั้งหรือจนกว่าเกราะแตก", 
            desc_en: "Skill Type: Active\nDescription: Generates a shield around a target that blocks physical damage based on target's Max HP.",
            req: { ac_angelus: 2 }
        },
        { 
            id: "pr_magnificat", 
            name_th: "Magnificat", 
            name_en: "Magnificat", 
            max: 5, 
            type: "normal", 
            img: "images/priest/magnificat.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟปาร์ตี้)\nคำอธิบาย: เพิ่มความเร็วในการฟื้นฟู HP และ SP เป็น 2 เท่าให้กับทุกคนในปาร์ตี้", 
            desc_en: "Skill Type: Active\nDescription: Doubles the HP and SP natural regeneration rate of all party members."
        },
        { 
            id: "pr_gloria", 
            name_th: "Gloria", 
            name_en: "Gloria", 
            max: 5, 
            type: "normal", 
            img: "images/priest/gloria.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟปาร์ตี้)\nคำอธิบาย: เพิ่มค่า LUK +30 ให้แก่สมาชิกทุกคนในปาร์ตี้ชั่วคราว", 
            desc_en: "Skill Type: Active\nDescription: Temporarily grants LUK +30 to all party members within range.",
            req: { pr_kyrie: 4, pr_magnificat: 3 }
        },
        { 
            id: "pr_lex_divina", 
            name_th: "Lex Divina", 
            name_en: "Lex Divina", 
            max: 10, 
            type: "normal", 
            img: "images/priest/lex_divina.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: มีโอกาสทำให้เป้าหมายติดสถานะ ใบ้ (Silence) ไม่สามารถใช้สกิลได้ชั่วคราว", 
            desc_en: "Skill Type: Active\nDescription: Has a chance to inflict the Silence status on a target, preventing skill usage."
        },
        { 
            id: "pr_lex_aeterna", 
            name_th: "Lex Aeterna", 
            name_en: "Lex Aeterna", 
            max: 1, 
            type: "normal", 
            img: "images/priest/lex_aeterna.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ทำให้อานุภาพการโจมตีหรือความเสียหายครั้งถัดไปที่เป้าหมายได้รับ แรงขึ้นเป็น 2 เท่า (Double Damage)", 
            desc_en: "Skill Type: Active\nDescription: Makes the target receive double damage from the very next attack it takes.",
            req: { pr_lex_divina: 5 }
        },
        { 
            id: "pr_turn_undead", 
            name_th: "Turn Undead", 
            name_en: "Turn Undead", 
            max: 10, 
            type: "normal", 
            img: "images/priest/turn_undead.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: มีโอกาสสังหารมอนสเตอร์ประเภท Undead ในทันที (หากล้มเหลวจะทำความเสียหายธาตุ Holy ขนาดใหญ่แทน)", 
            desc_en: "Skill Type: Active\nDescription: Instantly kills an Undead monster with a success rate, or deals Holy damage if failed.",
            req: { ac_ruwach: 1, pr_lex_divina: 3 }
        },
        { 
            id: "pr_magnus", 
            name_th: "Magnus Exorcismus", 
            name_en: "Magnus Exorcismus", 
            max: 10, 
            type: "normal", 
            img: "images/priest/magnus_exorcismus.png", 
            desc_th: "รูปแบบสกิล: Active (กางวงเวทลงพื้น)\nคำอธิบาย: สร้างวงเวทกากบาทศักดิ์สิทธิ์ขนาดใหญ่ ทำความเสียหายธาตุ Holy ต่อเนื่อง รุนแรงเฉพาะมอนสเตอร์ Undead และ Demon (ใช้ Blue Gemstone 1 เม็ด)", 
            desc_en: "Skill Type: Active\nDescription: Summons a grand holy area that deals continuous Holy damage to Undead and Demon monsters. Consumes 1 Blue Gemstone.",
            req: { pr_turn_undead: 3, pr_b_armor: 3, pr_lex_aeterna: 1 }
        },
        { 
            id: "pr_sanctuary", 
            name_th: "Sanctuary", 
            name_en: "Sanctuary", 
            max: 10, 
            type: "normal", 
            img: "images/priest/sanctuary.png", 
            desc_th: "รูปแบบสกิล: Active (กางวงเวทลงพื้น)\nคำอธิบาย: สร้างพื้นที่ศักดิ์สิทธิ์ ค่อยๆ ฟื้นฟู HP ให้ผู้ที่ยืนอยู่ และจะผลักพร้อมทำความเสียหายใส่ Undead/Demon (ใช้ Blue Gemstone 1 เม็ด)", 
            desc_en: "Skill Type: Active\nDescription: Creates a holy area that regenerates HP of allies inside, while dealing damage and knocking back Undead/Demon. Consumes 1 Blue Gemstone.",
            req: { ac_heal: 7 }
        },
        { 
            id: "pr_safety_wall", 
            name_th: "Safety Wall", 
            name_en: "Safety Wall", 
            max: 10, 
            type: "normal", 
            img: "images/priest/safety_wall.png", 
            desc_th: "รูปแบบสกิล: Active (ลงพื้น)\nคำอธิบาย: สร้างกำแพงเวทมนตร์บล็อกการโจมตีทางกายภาพระยะประชิดได้ 100% ตามจำนวนครั้งที่กำหนด (ใช้ Blue Gemstone 1 เม็ด)", 
            desc_en: "Skill Type: Active\nDescription: Creates a barrier that blocks a set number of melee physical attacks on a single cell. Consumes 1 Blue Gemstone.",
            req: { pr_sanctuary: 3 }
        }
    ],
    
    // =========================================================================
    // CLASS 3: HIGH PRIEST
    // =========================================================================
    class3: [
        { 
            id: "hp_assumptio", 
            name_th: "Assumptio", 
            name_en: "Assumptio", 
            max: 5, 
            type: "normal", 
            img: "images/paladin/assumptio.png", // ใช้รูปโล่แสงชมพู/แดงคู่ใจ
            desc_th: "รูปแบบสกิล: Active (บัฟ)\nคำอธิบาย: เพิ่มพลังป้องกัน DEF และ MDEF ของเป้าหมายขึ้นเป็น 2 เท่าชั่วคราว (ไม่สามารถใช้ร่วมกับ Kyrie Eleison ได้)", 
            desc_en: "Skill Type: Active\nDescription: Doubles the target's hard DEF and MDEF for a duration. Cannot be used alongside Kyrie Eleison.",
            req: { ac_angelus: 5, pr_increase_agi: 3, pr_resurrection: 1 } // เช็คอิงสายซัพพอร์ตพระไฮพรีส
        },
        { 
            id: "hp_basilica", 
            name_th: "Basilica", 
            name_en: "Basilica", 
            max: 5, 
            type: "normal", 
            img: "images/paladin/basilica.png", 
            desc_th: "รูปแบบสกิล: Active (กางอาณาเขต)\nคำอธิบาย: สร้างพื้นที่ศักดิ์สิทธิ์บล็อกการโจมตีจากภายนอกทั้งหมด 100% (ผู้ร่ายห้ามขยับตัว เสีย Blue/Yellow/Red Gemstone อย่างละ 1 เม็ด)", 
            desc_en: "Skill Type: Active\nDescription: Creates an absolute defensive zone. No entity can enter or deal damage across the barrier. Consumes 1 Blue, Yellow, and Red Gemstone.",
            req: { ac_angelus: 5, pr_b_armor: 2, pr_resurrection: 1 }
        },
        { 
            id: "hp_meditatio", 
            name_th: "Meditatio", 
            name_en: "Meditatio", 
            max: 10, 
            type: "normal", 
            img: "images/paladin/meditatio.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มอัตราการฟื้นฟู SP, เพิ่มปริมาณความแรงในการฮีล (Heal Amount) และเพิ่ม Max SP ของผู้ใช้", 
            desc_en: "Skill Type: Passive\nDescription: Increases SP recovery rate, Max SP, and significantly boosts overall healing effectiveness.",
            req: { pr_magnificat: 5, pr_lex_divina: 5 }
        },
        { 
            id: "hp_mana_recharge", 
            name_th: "Mana Recharge", 
            name_en: "Mana Recharge", 
            max: 5, 
            type: "normal", 
            img: "images/paladin/mana_recharge.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: ลดปริมาณการใช้แต้ม SP (SP Consumption) ในการร่ายสกิลทุกประเภทลงตามเลเวลสกิล", 
            desc_en: "Skill Type: Passive\nDescription: Permanently decreases the SP consumption of all skills used by the character.",
            req: { pr_mace_mast: 10 }
        }
    ],

    // =========================================================================
    // แนวทางเซ็ตสกิล (Presets) สำหรับสายต่างๆ ของ Priest / High Priest
    // =========================================================================
    presets: [
        {
            name: "สายซัพพอร์ตเต็มสูบ (Full Support)",
            levels: {
                ac_divine: 5, ac_angelus: 10, ac_blessing: 10, ac_heal: 10, ac_increase_agi: 10, ac_ruwach: 1, ac_teleport: 2, ac_warp: 1,
                pr_kyrie: 10, pr_magnificat: 5, pr_gloria: 5, pr_impose: 3, pr_suffragium: 3, pr_aspersion: 4, pr_status_rec: 1, pr_resurrection: 4, pr_sanctuary: 7, pr_safety_wall: 1,
                hp_assumptio: 5, hp_meditatio: 10
            }
        },
        {
            name: "สายเวทแมกนัสปราบผี (Magnus Exorcismus)",
            levels: {
                ac_divine: 5, ac_blessing: 10, ac_heal: 10, ac_increase_agi: 10, ac_ruwach: 1, ac_teleport: 2, ac_warp: 1,
                pr_lex_divina: 5, pr_lex_aeterna: 1, pr_turn_undead: 3, pr_impose: 3, pr_aspersion: 5, pr_b_armor: 3, pr_magnus: 10, pr_magnificat: 5, pr_kyrie: 4, pr_resurrection: 1, pr_status_rec: 1,
                hp_meditatio: 10, hp_assumptio: 3
            }
        },
        {
            name: "สายพระบู๊ทุบกระบอง (Battle Priest)",
            levels: {
                ac_divine: 5, ac_blessing: 10, ac_heal: 10, ac_increase_agi: 10, ac_demonbane: 10, ac_angelus: 3, ac_ruwach: 1,
                pr_mace_mast: 10, pr_impose: 5, pr_aspersion: 5, pr_magnificat: 5, pr_gloria: 5, pr_kyrie: 4,
                hp_mana_recharge: 5, hp_meditatio: 5
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};