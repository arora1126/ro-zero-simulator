const monk_data = {
    title_c1: "ACOLYTE",
    title_c2: "MONK",
    title_c3: "CHAMPION",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: ACOLYTE (ข้อมูลชุดคลาส 1 สำหรับตรวจสอบทางผ่านของมังค์)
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
    // CLASS 2: MONK
    // =========================================================================
    class2: [
        { 
            id: "mo_iron_fist", 
            name_th: "Iron Fists", 
            name_en: "Iron Fists", 
            max: 10, 
            type: "normal", 
            img: "images/monk/iron_fists.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังโจมตีทางกายภาพ (ATK) เมื่อสวมใส่อาวุธประเภทสนับมือ (Knuckle) หรือเมื่อโจมตีด้วยมือเปล่า", 
            desc_en: "Skill Type: Passive\nDescription: Increases physical attack power (ATK) when unarmed or equipped with Knuckle type weapons.",
            req: { ac_divine: 1 }
        },
        { 
            id: "mo_spiritual_fwd", 
            name_th: "Spiritual Frowardness", 
            name_en: "Spiritual Frowardness", 
            max: 5, 
            type: "normal", 
            img: "images/monk/spiritual_frowardness.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มอัตราการฟื้นฟู HP และ SP ในขณะที่ยืนนิ่งและกำลังนั่งพักผ่อน", 
            desc_en: "Skill Type: Passive\nDescription: Increases natural HP and SP recovery rates while standing still or sitting down."
        },
        { 
            id: "mo_summon_sphere", 
            name_th: "Summon Spirit Sphere", 
            name_en: "Summon Spirit Sphere", 
            max: 5, 
            type: "normal", 
            img: "images/monk/summon_spirit_sphere.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เรียกใช้แต้ม SP เพื่อสร้างลูกแก้ววิญญาณรอบตัว (สูงสุด 5 ลูก) เพื่อใช้เป็นวัตถุดิบของสกิลขั้นสูงและเพิ่มพลังโจมตีทะลุพลังป้องกัน", 
            desc_en: "Skill Type: Active\nDescription: Summons spirit spheres (Max 5) around the user, which grant ignore-DEF attack power and are consumed by advanced skills.",
            req: { mo_spiritual_fwd: 2 }
        },
        { 
            id: "mo_absorb_sphere", 
            name_th: "Absorb Spirit Sphere", 
            name_en: "Absorb Spirit Sphere", 
            max: 1, 
            type: "normal", 
            img: "images/monk/absorb_spirit_sphere.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ดูดซับลูกแก้ววิญญาณจากตนเองหรือเป้าหมายเพื่อฟื้นฟูค่า SP กลับคืนมา", 
            desc_en: "Skill Type: Active\nDescription: Absorbs spirit spheres from oneself or a target to restore SP.",
            req: { mo_summon_sphere: 5 }
        },
        { 
            id: "mo_raging_quad", 
            name_th: "Raging Quadruple Blow", 
            name_en: "Raging Quadruple Blow", 
            max: 10, 
            type: "normal", 
            img: "images/monk/raging_quadruple_blow.png", 
            desc_th: "รูปแบบสกิล: Passive / Combo Starter\nคำอธิบาย: มีโอกาสปล่อยการโจมตีคอมโบต่อเนื่อง 4 ครั้งโดยอัตโนมัติขณะโจมตีปกติ เป็นสกิลตั้งต้นของสายคอมโบ", 
            desc_en: "Skill Type: Passive / Combo Starter\nDescription: Has a chance to automatically execute a 4-hit physical combo during normal attacks.",
            req: { mo_iron_fist: 5 }
        },
        { 
            id: "mo_raging_thrust", 
            name_th: "Raging Thrust", 
            name_en: "Raging Thrust", 
            max: 10, 
            type: "normal", 
            img: "images/monk/raging_thrust.png", 
            desc_th: "รูปแบบสกิล: Active / Combo Follow-up\nคำอธิบาย: สกิลคอมโบขั้นที่ 2 กดใช้ในจังหวะหลังจากเกิด Raging Quadruple Blow เพื่อกระแทกเป้าหมายอย่างรุนแรง", 
            desc_en: "Skill Type: Active / Combo Follow-up\nDescription: The 2nd step in the combo chain. Can only be activated immediately after Raging Quadruple Blow.",
            req: { mo_raging_quad: 5 }
        },
        { 
            id: "mo_flee", 
            name_th: "Dodge", 
            name_en: "Dodge / Flee", 
            max: 10, 
            type: "normal", 
            img: "images/monk/flee.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มค่าอัตราการหลบหลีก (Flee Rate) ให้แก่ตัวละครอย่างถาวร", 
            desc_en: "Skill Type: Passive\nDescription: Permanently increases the character's Flee rate.",
            req: { mo_iron_fist: 5 }
        },
        { 
            id: "mo_occult_impaction", 
            name_th: "Occult Impaction", 
            name_en: "Occult Impaction", 
            max: 5, 
            type: "normal", 
            img: "images/monk/occult_impaction.png", 
            desc_th: "รูปแบบสกิล: Active (ใช้บอล 1 ลูก)\nคำอธิบาย: ซัดฝ่ามือวิญญาณโจมตีเป้าหมายระยะไกล ยิ่งเป้าหมายมี พลังป้องกัน (DEF) สูง สกิลนี้จะยิ่งทำความเสียหายแรงขึ้นแบบทวีคูณ", 
            desc_en: "Skill Type: Active (Consumes 1 sphere)\nDescription: Deals physical ranged damage to a target. Damage scales upwards based on the target's hard DEF.",
            req: { mo_summon_sphere: 5 }
        },
        { 
            id: "mo_throw_sphere", 
            name_th: "Throw Spirit Sphere", 
            name_en: "Throw Spirit Sphere", 
            max: 5, 
            type: "normal", 
            img: "images/monk/throw_spirit_sphere.png", 
            desc_th: "รูปแบบสกิล: Active (ใช้บอลตามเลเวลสกิล)\nคำอธิบาย: ขว้างลูกแก้ววิญญาณออกไปโจมตีเป้าหมายจากระยะไกลอย่างรุนแรงตามจำนวนลูกแก้วที่ขว้างออกไป", 
            desc_en: "Skill Type: Active (Consumes spheres)\nDescription: Throws multiple spirit spheres at a single target from a long range, dealing heavy multi-hit damage.",
            req: { mo_occult_impaction: 3 }
        },
        { 
            id: "mo_mental_sensing", 
            name_th: "Mental Sensing", 
            name_en: "Mental Sensing / Steel Body", 
            max: 5, 
            type: "normal", 
            img: "images/monk/steel_body.png", 
            desc_th: "รูปแบบสกิล: Active (ใช้บอล 5 ลูก)\nคำอธิบาย: กายาเหล็กไหล! ลดความเร็วในการเคลื่อนที่และการโจมตีลงอย่างมาก แต่เพิ่มค่า DEF และ MDEF เป็น 90 แต้มชั่วคราว", 
            desc_en: "Skill Type: Active (Consumes 5 spheres)\nDescription: Enters 'Steel Body' state, drastically reducing movement and attack speeds but maximizing DEF and MDEF to 90.",
            req: { mo_throw_sphere: 3 }
        },
        { 
            id: "mo_root", 
            name_th: "Root", 
            name_en: "Root / Dilemma", 
            max: 5, 
            type: "normal", 
            img: "images/monk/root.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: จับยึดตรึงตนเองและเป้าหมายให้อยู่กับที่ ไม่สามารถขยับหรือโจมตีปกติได้ทั้งคู่ชั่วขณะ", 
            desc_en: "Skill Type: Active\nDescription: Catches an attacking enemy, immobilizing both the user and the target, temporarily preventing normal attacks.",
            req: { mo_flee: 5 }
        },
        { 
            id: "mo_spirits_recovery", 
            name_th: "Spirits Recovery", 
            name_en: "Spirits Recovery / Snap", 
            max: 1, 
            type: "normal", 
            img: "images/monk/snap.png", 
            desc_th: "รูปแบบสกิล: Active (ใช้บอล 1 ลูก)\nคำอธิบาย: สกิลก้าวพริบตา! วาร์ปเคลื่อนย้ายตำแหน่งผู้ใช้ไปยังพื้นที่ที่คลิกในหน้าจอทันทีโดยไม่มีระยะเวลาร่าย", 
            desc_en: "Skill Type: Active (Consumes 1 sphere)\nDescription: Instantly teleports the user to the selected cell within sight without cast time.",
            req: { mo_root: 2, mo_mental_sensing: 3, mo_absorb_sphere: 1 }
        },
        { 
            id: "mo_guillotine_fist", 
            name_th: "Guillotine Fist", 
            name_en: "Guillotine Fist / Asura Aura", 
            max: 5, 
            type: "normal", 
            img: "images/monk/guillotine_fist.png", 
            desc_th: "รูปแบบสกิล: Active / Ultimate Finisher\nคำอธิบาย: อาชูร่า สไตรค์! สกิลไม้ตายที่รุนแรงที่สุดในเกม รวบรวม SP ทั้งหมดและลูกแก้ววิญญาณ 5 ลูก ต่อยเผด็จศึกเป้าหมายในนัดเดียว (หลังใช้ SP จะเหลือ 0 และห้ามฟื้น SP 5 วินาที)", 
            desc_en: "Skill Type: Active / Ultimate Finisher\nDescription: Unleashes the strongest strike by consuming all remaining SP and 5 spheres. Disables SP recovery for 5 seconds post-cast.",
            req: { mo_throw_sphere: 3, mo_raging_thrust: 3 }
        }
    ],
    
    // =========================================================================
    // CLASS 3: CHAMPION
    // =========================================================================
    class3: [
        { 
            id: "ch_raging_palm", 
            name_th: "Raging Palm Strike", 
            name_en: "Raging Palm Strike", 
            max: 5, 
            type: "normal", 
            img: "images/champion/raging_palm_strike.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ซัดฝ่ามือผลักเป้าหมายให้กระเด็นถอยหลังไปพร้อมสร้างความเสียหายทางกายภาพอย่างรุนแรง", 
            desc_en: "Skill Type: Active\nDescription: Strikes an enemy with the palm, dealing high physical damage and knocking them back.",
            req: { mo_iron_fist: 5, mo_summon_sphere: 5 }
        },
        { 
            id: "ch_glacier_fist", 
            name_th: "Glacier Fist", 
            name_en: "Glacier Fist", 
            max: 5, 
            type: "normal", 
            img: "images/champion/glacier_fist.png", 
            desc_th: "รูปแบบสกิล: Active / Combo Follow-up\nคำอธิบาย: สกิลคอมโบขั้นที่ 3 กดใช้ต่อเนื่องทันทีหลังจาก Raging Thrust มีโอกาสทำให้ศัตรูติดสถานะ แช่แข็ง (Freeze) หรือ มึน (Stun)", 
            desc_en: "Skill Type: Active / Combo Follow-up\nDescription: The 3rd step in the combo chain. Can only be executed after Raging Thrust, with a chance to Freeze or Stun.",
            req: { mo_raging_thrust: 5 }
        },
        { 
            id: "ch_chain_crush", 
            name_th: "Chain Crush Combo", 
            name_en: "Chain Crush Combo", 
            max: 10, 
            type: "normal", 
            img: "images/champion/chain_crush_combo.png", 
            desc_th: "รูปแบบสกิล: Active / Combo Finisher\nคำอธิบาย: คอมโบปิดฉากขั้นสุดท้าย! กระโดดทุบโจมตีศัตรูอย่างบ้าคลั่งหลายฮิตต่อเนื่องทันทีหลังจบจาก Glacier Fist (ใช้ลูกแก้ววิญญาณสูงสุด 2 ลูก)", 
            desc_en: "Skill Type: Active / Combo Finisher\nDescription: Ultimate combo finisher. Deals heavy multi-hit impact immediately following Glacier Fist. Consumes up to 2 spirit spheres.",
            req: { ch_glacier_fist: 3 }
        },
        { 
            id: "ch_zen", 
            name_th: "Zen", 
            name_en: "Zen / Dangerous Soul Collect", 
            max: 1, 
            type: "normal", 
            img: "images/champion/zen.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: รวบรวมสมาธิขั้นสุดยอด เรียกใช้และเสกลูกแก้ววิญญาณออกมาพร้อมกันทีเดียว 5 ลูกในนัดเดียวทันที", 
            desc_en: "Skill Type: Active\nDescription: Instantly summons the maximum limit of 5 spirit spheres simultaneously in a single cast.",
            req: { mo_absorb_sphere: 1 }
        }
    ],

    // =========================================================================
    // แนวทางเซ็ตสกิล (Presets) สำหรับสายต่างๆ ของ Monk / Champion
    // =========================================================================
    presets: [
        {
            name: "สายต่อคอมโบสุดมันส์ (Combo Striker)",
            levels: {
                ac_divine: 10, ac_demonbane: 10, ac_heal: 10, ac_increase_agi: 10, ac_blessing: 9,
                mo_iron_fist: 10, mo_flee: 10, mo_raging_quad: 10, mo_raging_thrust: 10, mo_spiritual_fwd: 2, mo_summon_sphere: 5,
                ch_glacier_fist: 5, ch_chain_crush: 10, ch_raging_palm: 5
            }
        },
        {
            name: "สายอาชูร่าหมัดเดียวจอด (Asura One-Shot)",
            levels: {
                ac_divine: 5, ac_heal: 10, ac_increase_agi: 10, ac_blessing: 10, ac_ruwach: 1, ac_teleport: 2, ac_warp: 4, ac_pneuma: 1,
                mo_iron_fist: 5, mo_spiritual_fwd: 2, mo_summon_sphere: 5, mo_absorb_sphere: 1, mo_occult_impaction: 3, mo_throw_sphere: 3, mo_raging_quad: 5, mo_raging_thrust: 3, mo_guillotine_fist: 5, mo_flee: 5, mo_root: 2, mo_mental_sensing: 3, mo_spirits_recovery: 1,
                ch_zen: 1
            }
        },
        {
            name: "สายตู้เย็นชนแก้ว (Steel Body Tank)",
            levels: {
                ac_divine: 5, ac_angelus: 10, ac_heal: 10, ac_increase_agi: 10, ac_blessing: 10,
                mo_iron_fist: 5, mo_spiritual_fwd: 2, mo_summon_sphere: 5, mo_occult_impaction: 3, mo_throw_sphere: 3, mo_mental_sensing: 5, mo_flee: 10,
                ch_raging_palm: 5
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};