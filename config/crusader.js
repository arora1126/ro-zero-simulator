const crusader_data = {
    title_c1: "SWORDSMAN",
    title_c2: "CRUSADER",
    title_c3: "PALADIN",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: SWORDSMAN (ดึงมาจากข้อมูลหลักเพื่อใช้ตรวจสอบเงื่อนไขทางผ่าน)
    // =========================================================================
    class1: [
        { id: "sm_sword", name_th: "Sword Mastery", name_en: "Sword Mastery", max: 10, type: "normal", img: "images/swordsman/sword_mastery.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มความแรงเมื่อโจมตีด้วยดาบมือเดียวและดาบสองมือ", desc_en: "Skill Type: Passive\nDescription: Increases damage with One-Handed and Two-Handed Swords." },
        { id: "sm_twohand", name_th: "Two-Handed Sword Mastery", name_en: "Two-Handed Sword Mastery", max: 10, type: "normal", img: "images/swordsman/two_handed_sword_mastery.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มความแรงเมื่อโจมตีด้วยดาบสองมือ", desc_en: "Skill Type: Passive\nDescription: Increases damage with Two-Handed Swords." },
        { id: "sm_hp_rec", name_th: "Increase HP Recovery", name_en: "Increase HP Recovery", max: 10, type: "normal", img: "images/swordsman/increase_hp_recovery.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มอัตราการฟื้นฟู HP ทุกๆ 10 วินาที และเพิ่มผลของไอเทมฟื้นพลัง", desc_en: "Skill Type: Passive\nDescription: Increases HP recovery speed and healing item effectiveness." },
        { id: "sm_bash", name_th: "Bash", name_en: "Bash", max: 10, type: "normal", img: "images/swordsman/bash.png", desc_th: "รูปแบบสกิล: Active (เรียกใช้)\nคำอธิบาย: โจมตีเป้าหมายเดี่ยวอย่างรุนแรง", desc_en: "Skill Type: Active\nDescription: Inflicts heavy physical damage on a single target." },
        { id: "sm_provoke", name_th: "Provoke", name_en: "Provoke", max: 10, type: "normal", img: "images/swordsman/provoke.png", desc_th: "รูปแบบสกิล: Active (เรียกใช้)\nคำอธิบาย: ยั่วยุเป้าหมาย ลดพลังป้องกันแต่เพิ่ม พลังโจมตีให้เป้าหมาย", desc_en: "Skill Type: Active\nDescription: Provokes a target, reducing its DEF while increasing its ATK." },
        { id: "sm_magnum", name_th: "Magnum Break", name_en: "Magnum Break", max: 10, type: "normal", img: "images/swordsman/magnum_break.png", desc_th: "รูปแบบสกิล: Active (เรียกใช้)\nคำอธิบาย: โจมตีธาตุไฟเป็นวงกว้างรอบตัว ผลักเป้าหมายออกไป", desc_en: "Skill Type: Active\nDescription: Explodes into a fire elemental AoE attack, pushing enemies back." },
        { id: "sm_endure", name_th: "Endure", name_en: "Endure", max: 10, type: "normal", img: "images/swordsman/endure.png", desc_th: "รูปแบบสกิล: Active (เรียกใช้)\nคำอธิบาย: ทำให้ไม่ชะงักเมื่อโดนโจมตีระยะเวลาหนึ่ง และเพิ่ม พลังป้องกันเวท", desc_en: "Skill Type: Active\nDescription: Disables flinching from attacks for a duration and increases MDEF." },
        { id: "sm_spear_mast", name_th: "Spear Mastery", name_en: "Spear Mastery", max: 10, type: "normal", img: "images/swordsman/spear_mastery.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มความแรงเมื่อโจมตีด้วยอาวุธประเภทหอก", desc_en: "Skill Type: Passive\nDescription: Increases damage dealt with Spear type weapons." },
        { id: "sm_q_moving_hp", name_th: "Moving HP Recovery", name_en: "Moving HP Recovery", max: 0, type: "quest", img: "images/swordsman/moving_hp_recovery.png", desc_th: "รูปแบบสกิล: เควส\nคำอธิบาย: ทำให้สามารถฟื้นฟู HP ได้ในขณะที่กำลังเดินอยู่", desc_en: "Skill Type: Quest\nDescription: Allows HP to regenerate while moving." },
        { id: "sm_q_fatal_blow", name_th: "Fatal Blow", name_en: "Fatal Blow", max: 0, type: "quest", img: "images/swordsman/fatal_blow.png", desc_th: "รูปแบบสกิล: เควส\nคำอธิบาย: เพิ่มโอกาสทำให้เป้าหมายติดสถานะ Stun เมื่อใช้ Bash เลเวล 6 ขึ้นไป", desc_en: "Skill Type: Quest\nDescription: Grants a chance to Stun targets with Bash Lv. 6 or higher." },
        { id: "sm_q_auto_berserk", name_th: "Auto Berserk", name_en: "Auto Berserk", max: 0, type: "quest", img: "images/swordsman/auto_berserk.png", desc_th: "รูปแบบสกิล: เควส\nคำอธิบาย: ร่าย Provoke ใส่ตัวเองโดยอัตโนมัติเมื่อ HP ต่ำกว่า 25%", desc_en: "Skill Type: Quest\nDescription: Automatically casts Provoke on oneself when HP drops below 25%." }
    ],
    
    // =========================================================================
    // CLASS 2: CRUSADER
    // =========================================================================
    class2: [
        { 
            id: "cr_faith", 
            name_th: "Faith", 
            name_en: "Faith", 
            max: 10, 
            type: "normal", 
            img: "images/crusader/faith.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่ม Max HP และความต้านทานต่อการโจมตีธาตุศักดิ์สิทธิ์ (Holy)", 
            desc_en: "Skill Type: Passive\nDescription: Increases Max HP and resistance to Holy elemental attacks."
        },
        { 
            id: "cr_guard", 
            name_th: "Auto Guard", 
            name_en: "Auto Guard", 
            max: 10, 
            type: "normal", 
            img: "images/crusader/auto_guard.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: มีโอกาสบล็อกการโจมตีทางกายภาพเมื่อสวมใส่โล่ (มีอนิเมชั่นชะงัก)", 
            desc_en: "Skill Type: Active\nDescription: Provides a chance to block physical attacks while equipped with a Shield."
        },
        { 
            id: "cr_smite", 
            name_th: "Smite / Shield Charge", 
            name_en: "Smite / Shield Charge", 
            max: 5, 
            type: "normal", 
            img: "images/crusader/smite.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: กระแทกโล่ใส่เป้าหมาย ทำความเสียหายและผลักให้กระเด็นถอยหลัง", 
            desc_en: "Skill Type: Active\nDescription: Strikes an enemy with a shield, dealing damage and knocking them back.",
            req: { cr_guard: 5 }
        },
        { 
            id: "cr_boomerang", 
            name_th: "Shield Boomerang", 
            name_en: "Shield Boomerang", 
            max: 5, 
            type: "normal", 
            img: "images/crusader/shield_boomerang.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ขว้างโล่ออกไปโจมตีเป้าหมายระยะไกล ความแรงขึ้นอยู่กับน้ำหนักโล่", 
            desc_en: "Skill Type: Active\nDescription: Throws a shield to attack from a distance. Damage scales with shield weight.",
            req: { cr_smite: 3 }
        },
        { 
            id: "cr_reflect", 
            name_th: "Shield Reflect", 
            name_en: "Shield Reflect", 
            max: 10, 
            type: "normal", 
            img: "images/crusader/shield_reflect.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: สะท้อนความเสียหายทางกายภาพระยะประชิดกลับไปยังผู้โจมตี", 
            desc_en: "Skill Type: Active\nDescription: Reflects a percentage of melee physical damage back to the attacker.",
            req: { cr_boomerang: 3 }
        },
        { 
            id: "cr_holy_cross", 
            name_th: "Holy Cross", 
            name_en: "Holy Cross", 
            max: 10, 
            type: "normal", 
            img: "images/crusader/holy_cross.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: โจมตีเป้าหมายเดี่ยวเป็นธาตุ Holy มีโอกาสทำให้ติดสถานะตาบอด (Blind)", 
            desc_en: "Skill Type: Active\nDescription: Attacks a target with Holy elemental damage. Has a chance to inflict Blind."
        },
        { 
            id: "cr_grand_cross", 
            name_th: "Grand Cross", 
            name_en: "Grand Cross", 
            max: 10, 
            type: "normal", 
            img: "images/crusader/grand_cross.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ระเบิดวงเวทกากบาทศักดิ์สิทธิ์ ทำความเสียหายเวทและกายภาพรอบตัว (ผู้ใช้เสีย HP บางส่วน)", 
            desc_en: "Skill Type: Active\nDescription: Summons a holy cross on the ground, dealing Hybrid damage. Consumes user's HP.",
            req: { cr_holy_cross: 6, cr_faith: 10 }
        },
        { 
            id: "cr_sacrifice", 
            name_th: "Sacrifice / Devotion", 
            name_en: "Sacrifice / Devotion", 
            max: 5, 
            type: "normal", 
            img: "images/crusader/sacrifice.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: รับความเสียหายแทนสมาชิกในปาร์ตี้ตามระยะเวลาที่กำหนด", 
            desc_en: "Skill Type: Active\nDescription: Absorbs all damage taken by a designated party member for a duration.",
            req: { cr_grand_cross: 4, cr_reflect: 5 }
        },
        { 
            id: "cr_providence", 
            name_th: "Providence", 
            name_en: "Providence", 
            max: 5, 
            type: "normal", 
            img: "images/crusader/providence.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เพิ่มพลังป้องกันต่อการโจมตีธาตุ Demon และ Holy ให้กับเป้าหมาย", 
            desc_en: "Skill Type: Active\nDescription: Increases resistance against Demon race and Holy element attacks for a target.",
            req: { cr_faith: 10 } // ในตารางชี้มาจาก Faith และส่งต่อไป Defending Aura
        },
        { 
            id: "cr_defending", 
            name_th: "Defending Aura / Defend", 
            name_en: "Defending Aura / Defend", 
            max: 5, 
            type: "normal", 
            img: "images/crusader/defending_aura.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ลดความเสียหายจากการโจมตีระยะไกลลงอย่างมาก แต่ลดความเร็วการเคลื่อนที่ของผู้ใช้", 
            desc_en: "Skill Type: Active\nDescription: Greatly reduces incoming ranged physical damage, but lowers movement speed.",
            req: { cr_providence: 1 }
        },
        { 
            id: "cr_heal", 
            name_th: "Heal", 
            name_en: "Heal", 
            max: 10, 
            type: "normal", 
            img: "images/crusader/heal.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ฟื้นฟู HP ให้กับเป้าหมาย หรือทำความเสียหายธาตุ Holy ใส่ Undead", 
            desc_en: "Skill Type: Active\nDescription: Restores HP to a target, or deals Holy damage to Undead monsters.",
            req: { cr_faith: 5 }
        },
        { 
            id: "cr_cure", 
            name_th: "Cure", 
            name_en: "Cure", 
            max: 1, 
            type: "normal", 
            img: "images/crusader/cure.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: รักษาอาการผิดปกติเช่น ตาบอด (Blind) และติดพิษ (Poison)", 
            desc_en: "Skill Type: Active\nDescription: Cures a target from status ailments like Blind and Poison.",
            req: { cr_heal: 5 }
        },
        { 
            id: "cr_divine", 
            name_th: "Divine Protection", 
            name_en: "Divine Protection", 
            max: 10, 
            type: "normal", 
            img: "images/crusader/divine_protection.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังป้องกันทางกายภาพต่อมอนสเตอร์ประเภท Demon และ Undead", 
            desc_en: "Skill Type: Passive\nDescription: Increases physical defense against Demon and Undead type monsters.",
            req: { cr_cure: 1 }
        },
        { 
            id: "cr_demonbane", 
            name_th: "Demon Bane", 
            name_en: "Demon Bane", 
            max: 10, 
            type: "normal", 
            img: "images/crusader/demon_bane.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังโจมตีทางกายภาพต่อมอนสเตอร์ประเภท Demon และ Undead", 
            desc_en: "Skill Type: Passive\nDescription: Increases physical attack power against Demon and Undead type monsters.",
            req: { cr_divine: 3 }
        },
        { 
            id: "cr_spear_quicken", 
            name_th: "Spear Quicken", 
            name_en: "Spear Quicken", 
            max: 10, 
            type: "normal", 
            img: "images/crusader/spear_quicken.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: เพิ่มความเร็วในการโจมตี (ASPD) เมื่อสวมใส่หอกประเภทสองมือ", 
            desc_en: "Skill Type: Active\nDescription: Increases Attack Speed (ASPD) when equipped with a Two-Handed Spear.",
            req: { sm_spear_mast: 10 } // สกิลทางผ่านเชื่อมมาจากคลาส 1 Spear Mastery
        },
        { 
            id: "cr_riding", 
            name_th: "Peco Peco Riding", 
            name_en: "Peco Peco Riding", 
            max: 1, 
            type: "normal", 
            img: "images/crusader/peco_peco_riding.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: อนุญาตให้ผู้ใช้สามารถขี่นก Peco Peco ได้ เพิ่มความเร็วในการเคลื่อนที่", 
            desc_en: "Skill Type: Passive\nDescription: Enables the ability to ride a Peco Peco, increasing movement speed.",
            req: { sm_endure: 1 } // ทางผ่านชี้มาจาก Endure คลาส 1
        },
        { 
            id: "cr_cavalry", 
            name_th: "Cavalry Mastery", 
            name_en: "Cavalry Mastery", 
            max: 5, 
            type: "normal", 
            img: "images/crusader/cavalry_mastery.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: คืนความเร็วในการโจมตี (ASPD) ที่สูญเสียไปในระหว่างที่ขี่นก Peco Peco", 
            desc_en: "Skill Type: Passive\nDescription: Restores Attack Speed lost while riding a Peco Peco.",
            req: { cr_riding: 1 }
        },
        { 
            id: "cr_q_shrink", 
            name_th: "Shrink", 
            name_en: "Shrink", 
            max: 0, 
            type: "quest", 
            img: "images/crusader/shrink.png", 
            desc_th: "รูปแบบสกิล: เควส\nคำอธิบาย: มีโอกาสผลักเป้าหมายถอยหลังออกไปเมื่อบล็อกการโจมตีสำเร็จด้วย Auto Guard", 
            desc_en: "Skill Type: Quest\nDescription: Gives a chance to knock back enemies when Auto Guard successfully blocks."
        }
    ],
    
    // =========================================================================
    // CLASS 3: PALADIN
    // =========================================================================
    class3: [
        { 
            id: "pa_gospel", 
            name_th: "Battle Chant / Gospel", 
            name_en: "Battle Chant / Gospel", 
            max: 10, 
            type: "normal", 
            img: "images/paladin/battle_chant.png", 
            desc_th: "รูปแบบสกิล: Active (กางวงเวท)\nคำอธิบาย: ร่ายมนต์สนามรบ สุ่มล้างสถานะผิดปกติหรือแจกบัฟให้ปาร์ตี้ / ล้างบัฟและสุ่มสถานะแย่ให้ศัตรู", 
            desc_en: "Skill Type: Active\nDescription: Activates a battle aura that randomly buffs party members or debuffs enemies.",
            req: { cr_faith: 8, cr_demonbane: 5 }
        },
        { 
            id: "pa_martyr", 
            name_th: "Martyr's Reckoning / Sacrifice", 
            name_en: "Martyr's Reckoning / Sacrifice", 
            max: 5, 
            type: "normal", 
            img: "images/paladin/martyrs_reckoning.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ยอมเสีย HP ส่วนหนึ่งในทุกการโจมตี เพื่อเปลี่ยนเป็นพลังโจมตีทางกายภาพที่รุนแรงและไม่พลาดเป้า", 
            desc_en: "Skill Type: Active\nDescription: Consumes own HP to inflict high, un-dodgeable physical damage on targets.",
            req: { cr_faith: 10, cr_sacrifice: 3 }
        },
        { 
            id: "pa_pressure", 
            name_th: "Gloria Domini / Pressure", 
            name_en: "Gloria Domini / Pressure", 
            max: 5, 
            type: "normal", 
            img: "images/paladin/gloria_domini.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: อัญเชิญไม้กางเขนยักษ์หล่นทับเป้าหมาย ทำความเสียหายคงที่ (Fixed Damage) และลด SP ของเป้าหมาย", 
            desc_en: "Skill Type: Active\nDescription: Drops a massive cross onto a single target, dealing fixed damage and draining SP.",
            req: { cr_faith: 5, cr_boomerang: 5 }
        },
        { 
            id: "pa_rapid_smiting", 
            name_th: "Rapid Smiting / Shield Chain", 
            name_en: "Rapid Smiting / Shield Chain", 
            max: 5, 
            type: "normal", 
            img: "images/paladin/rapid_smiting.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: โจมตีเป้าหมายระยะไกลด้วยโล่อย่างต่อเนื่อง 5 ครั้ง พลังโจมตีขึ้นอยู่กับน้ำหนักและพลังตีบวกโล่", 
            desc_en: "Skill Type: Active\nDescription: Attacks a single target 5 times using a shield. Damage depends on shield weight and refine level.",
            req: { cr_smite: 5 }
        }
    ],

    // =========================================================================
    // แนวทางเซ็ตสกิล (Presets) สำหรับสายต่างๆ ของ Crusader / Paladin
    // =========================================================================
    presets: [
        {
            name: "สายแทงก์โล่/สะท้อน (Shield & Reflect)",
            levels: {
                sm_hp_rec: 10, sm_bash: 10, sm_provoke: 5, sm_magnum: 3, sm_endure: 10,
                cr_faith: 10, cr_guard: 10, cr_smite: 5, cr_boomerang: 5, cr_reflect: 10,
                cr_sacrifice: 5, cr_providence: 5, cr_defending: 5,
                pa_rapid_smiting: 5, pa_martyr: 3
            }
        },
        {
            name: "สายแกรนด์ครอสเวท (Grand Cross)",
            levels: {
                sm_hp_rec: 10, sm_bash: 10, sm_provoke: 5, sm_magnum: 3, sm_endure: 5,
                cr_faith: 10, cr_holy_cross: 6, cr_grand_cross: 10, cr_heal: 10, cr_cure: 1, 
                cr_divine: 3, cr_demonbane: 5, cr_guard: 5, cr_smite: 3,
                pa_gospel: 10, pa_pressure: 5
            }
        },
        {
            name: "สายหอกคริไว (Spear Quicken)",
            levels: {
                sm_hp_rec: 10, sm_bash: 10, sm_provoke: 5, sm_magnum: 3, sm_endure: 1, sm_spear_mast: 10,
                cr_faith: 10, cr_spear_quicken: 10, cr_riding: 1, cr_cavalry: 5, cr_heal: 10,
                cr_holy_cross: 6, cr_grand_cross: 4,
                pa_martyr: 5, pa_gospel: 5
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};