const assassin_data = {
    title_c1: "THIEF",
    title_c2: "ASSASSIN",
    title_c3: "ASSASSIN CROSS",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: THIEF (ข้อมูลคลาส 1 สำหรับตรวจสอบเงื่อนไขสกิลทางผ่าน)
    // =========================================================================
    class1: [
        { id: "tf_double", name_th: "Double Attack", name_en: "Double Attack", max: 10, type: "normal", img: "images/thief/double_attack.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: มีโอกาสโจมตีเบิ้ล 2 ครั้งเมื่อโจมตีด้วยอาวุธประเภทมีด (Dagger)", desc_en: "Skill Type: Passive\nDescription: Gives a chance to deal a 2-hit multiattack when equipped with a Dagger." },
        { id: "tf_dodge", name_th: "Improve Dodge", name_en: "Improve Dodge", max: 10, type: "normal", img: "images/thief/improve_dodge.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มค่าอัตราการหลบหลีก (Flee) ให้กับตัวละครอย่างถาวร", desc_en: "Skill Type: Passive\nDescription: Permanently increases the character's Flee rate." },
        { id: "tf_steal", name_th: "Steal", name_en: "Steal", max: 10, type: "normal", img: "images/thief/steal.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ขโมยไอเทมจากมอนสเตอร์ (โอกาสสำเร็จขึ้นอยู่กับค่า DEX ของผู้ใช้)", desc_en: "Skill Type: Active\nDescription: Steals an item from a monster. Success rate is influenced by DEX." },
        { id: "tf_hiding", name_th: "Hiding", name_en: "Hiding", max: 10, type: "normal", img: "images/thief/hiding.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: หลบซ่อนตัวใต้ดินเพื่อไม่ให้ศัตรูมองเห็น และหลบการโจมตีได้เกือบทุกประเภท (ใช้ SP ต่อเนื่อง)", desc_en: "Skill Type: Active\nDescription: Hides underground to avoid detection and escape attacks. Continuous SP drain.", req: { tf_steal: 5 } },
        { id: "tf_envenom", name_th: "Envenom", name_en: "Envenom", max: 10, type: "normal", img: "images/thief/envenom.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: โจมตีด้วยพิษทำความเสียหายธาตุ Poison และมีโอกาสทำให้เป้าหมายติดสถานะติดพิษ", desc_en: "Skill Type: Active\nDescription: Attacks with poison, dealing Poison elemental damage with a chance to inflict Poison status." },
        { id: "tf_detoxify", name_th: "Detoxify", name_en: "Detoxify", max: 1, type: "normal", img: "images/thief/detoxify.png", desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ล้างสถานะติดพิษ (Poison) ให้กับตนเองหรือเป้าหมาย", desc_en: "Skill Type: Active\nDescription: Cures oneself or a target from the Poison status.", req: { tf_envenom: 3 } }
    ],
    
    // =========================================================================
    // CLASS 2: ASSASSIN
    // =========================================================================
    class2: [
        { 
            id: "as_righthand", 
            name_th: "Right-Hand Mastery", 
            name_en: "Right-Hand Mastery", 
            max: 5, 
            type: "normal", 
            img: "images/assassin/right_hand_mastery.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: ฟื้นฟูพลังโจมตีของมือขวาเมื่อสวมใส่อาวุธคู่ (Dual Wield)", 
            desc_en: "Skill Type: Passive\nDescription: Restores the damage output of the right hand when dual-wielding weapons."
        },
        { 
            id: "as_lefthand", 
            name_th: "Left-Hand Mastery", 
            name_en: "Left-Hand Mastery", 
            max: 5, 
            type: "normal", 
            img: "images/assassin/left_hand_mastery.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังโจมตีของมือซ้ายเมื่อสวมใส่อาวุธคู่ (Dual Wield)", 
            desc_en: "Skill Type: Passive\nDescription: Increases the damage output of the left hand when dual-wielding weapons.",
            req: { as_righthand: 2 }
        },
        { 
            id: "as_katar", 
            name_th: "Katar Mastery", 
            name_en: "Katar Mastery", 
            max: 10, 
            type: "normal", 
            img: "images/assassin/katar_mastery.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังโจมตีอย่างถาวรเมื่อสวมใส่อาวุธประเภทกาตาร์ (Katar)", 
            desc_en: "Skill Type: Passive\nDescription: Permanently increases physical attack power when equipped with a Katar."
        },
        { 
            id: "as_sonic", 
            name_th: "Sonic Blow", 
            name_en: "Sonic Blow", 
            max: 10, 
            type: "normal", 
            img: "images/assassin/sonic_blow.png", 
            desc_th: "รูปแบบสกิล: Active (ต้องใช้กาตาร์)\nคำอธิบาย: โจมตีเป้าหมายอย่างรวดเร็วและรุนแรง 8 ครั้งซ้อน มีโอกาสทำให้เป้าหมายติดสถานะ มึน (Stun)", 
            desc_en: "Skill Type: Active (Requires Katar)\nDescription: Strikes a single target 8 times in rapid succession with a chance to inflict Stun.",
            req: { as_katar: 4 }
        },
        { 
            id: "as_grimtooth", 
            name_th: "Grimtooth", 
            name_en: "Grimtooth", 
            max: 5, 
            type: "normal", 
            img: "images/assassin/grimtooth.png", 
            desc_th: "รูปแบบสกิล: Active (ต้องใช้กาตาร์ + อยู่ในสถานะ Hiding)\nคำอธิบาย: พุ่งหนามโจมตีหมู่จากพื้นในระยะไกลโดยที่ผู้ใช้ยังคงซ่อนตัวอยู่", 
            desc_en: "Skill Type: Active (Requires Katar + Hiding)\nDescription: Fires a ranged area-of-effect strike from beneath the ground while remaining hidden.",
            req: { tf_hiding: 2, as_sonic: 5 }
        },
        { 
            id: "as_cloaking", 
            name_th: "Cloaking", 
            name_en: "Cloaking", 
            max: 10, 
            type: "normal", 
            img: "images/assassin/cloaking.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: พรางตัวติดกำแพงเพื่อเคลื่อนที่โดยที่ศัตรูไม่เห็น เลเวล 3 ขึ้นไปสามารถเดินในที่โล่งได้", 
            desc_en: "Skill Type: Active\nDescription: Blends into walls to move undetected. Lv.3+ allows moving freely in open areas.",
            req: { tf_hiding: 2 }
        },
        { 
            id: "as_venomdust", 
            name_th: "Venom Dust", 
            name_en: "Venom Dust", 
            max: 10, 
            type: "normal", 
            img: "images/assassin/venom_dust.png", 
            desc_th: "รูปแบบสกิล: Active (ใช้ Red Gemstone 1 ก้อน)\nคำอธิบาย: โปรยผงพิษลงบนพื้นสร้างหมอกพิษ ใครที่เดินผ่านจะติดสถานะพิษทันที", 
            desc_en: "Skill Type: Active\nDescription: Scatters poison dust on a targeted area. Inflicts Poison status on enemies walking through it.",
            req: { tf_envenom: 5 }
        },
        { 
            id: "as_venomsplisher", 
            name_th: "Venom Splasher", 
            name_en: "Venom Splasher", 
            max: 10, 
            type: "normal", 
            img: "images/assassin/venom_splasher.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ระเบิดพิษใส่เป้าหมายที่ติดพิษอยู่แล้ว เพื่อทำความเสียหายหมู่รอบข้างอย่างรุนแรง", 
            desc_en: "Skill Type: Active\nDescription: Detonates a poisoned target, dealing massive splash damage to surrounding enemies.",
            req: { tf_envenom: 5, as_venomdust: 5 }
        },
        { 
            id: "as_poisonreact", 
            name_th: "Poison React", 
            name_en: "Poison React", 
            max: 10, 
            type: "normal", 
            img: "images/assassin/poison_react.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟตอบโต้)\nคำอธิบาย: บัฟป้องกันและสวนกลับการโจมตีธาตุ Poison หรือสวนกลับด้วย Envenom อัตโนมัติเมื่อโดนตีทางกายภาพ", 
            desc_en: "Skill Type: Active\nDescription: Counters physical and Poison elemental attacks with an immediate Envenom strike.",
            req: { tf_envenom: 5 }
        }
    ],
    
    // =========================================================================
    // CLASS 3: ASSASSIN CROSS
    // =========================================================================
    class3: [
        { 
            id: "ax_advanced_katar", 
            name_th: "Advanced Katar Mastery", 
            name_en: "Advanced Katar Mastery", 
            max: 5, 
            type: "normal", 
            img: "images/assassin_cross:advanced_katar_mastery.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มเปอร์เซ็นต์พลังโจมตีให้กับการใช้อาวุธประเภทกาตาร์ขึ้นไปอีกขั้น", 
            desc_en: "Skill Type: Passive\nDescription: Further increases the percentage damage output when equipped with Katar weapons.",
            req: { as_katar: 7 }
        },
        { 
            id: "ax_enchant_deadly", 
            name_th: "Enchant Deadly Poison", 
            name_en: "Enchant Deadly Poison (EDP)", 
            max: 5, 
            type: "normal", 
            img: "images/assassin_cross:enchant_deadly_poison.png", 
            desc_th: "รูปแบบสกิล: Active (ใช้ Poison Bottle 1 ขวด)\nคำอธิบาย: สกิลบัฟเคลือบพิษร้ายแรง! เพิ่มพลังโจมตีของอาวุธขึ้นอย่างมหาศาลชั่วขณะ (เป็นสกิลหลักในการทำดาเมจสูงสุด)", 
            desc_en: "Skill Type: Active (Consumes 1 Poison Bottle)\nDescription: Coats the weapon with deadly poison, drastically increasing overall weapon attack power for a duration.",
            req: { as_venomdust: 5, as_poisonreact: 5 }
        },
        { 
            id: "ax_soul_breaker", 
            name_th: "Soul Breaker", 
            name_en: "Soul Breaker / Soul Destroyer", 
            max: 10, 
            type: "normal", 
            img: "images/assassin_cross:soul_breaker.png", 
            desc_th: "รูปแบบสกิล: Active (โจมตีระยะไกล)\nคำอธิบาย: ซัดคลื่นพลังจิตโจมตีเป้าหมายจากระยะไกล โดยคำนวณความเสียหายผสมผสานระหว่าง ATK และ INT ทะลุพลังป้องกันบางส่วน", 
            desc_en: "Skill Type: Active\nDescription: Fires a telekinetic shockwave from a distance. Damage calculation blends ATK and INT.",
            req: { tf_envenom: 5, as_soul_breaker: 0, as_poisonreact: 1 } // อิงตามเงื่อนไขสายเซ็ต
        },
        { 
            id: "ax_meteor_assault", 
            name_th: "Meteor Assault", 
            name_en: "Meteor Assault", 
            max: 10, 
            type: "normal", 
            img: "images/assassin_cross:meteor_assault.png", 
            desc_th: "รูปแบบสกิล: Active (โจมตีรอบตัว)\nคำอธิบาย: กระโดดหมุนตัวโจมตีรอบตัวในระยะ 5x5 ช่อง มีโอกาสทำให้ศัตรูติดสถานะ มึน (Stun), ตาบอด (Blind), หรือตกใจ (Fear)", 
            desc_en: "Skill Type: Active (AoE)\nDescription: Attacks all surrounding enemies within a 5x5 area with a chance to inflict Stun, Blind, or Fear.",
            req: { as_katar: 5, as_sonic: 5, as_cloaking: 3 }
        }
    ],

    // =========================================================================
    // แนวทางเซ็ตสกิล (Presets) สำหรับสายต่างๆ ของ Assassin / Assassin Cross
    // =========================================================================
    presets: [
        {
            name: "สายกาตาร์คริติคอล + EDP (Katar Crit)",
            levels: {
                tf_double: 0, tf_dodge: 10, tf_steal: 10, tf_hiding: 10, tf_envenom: 10, tf_detoxify: 1,
                as_katar: 10, as_sonic: 10, as_grimtooth: 5, as_cloaking: 4, as_venomdust: 5, as_poisonreact: 5,
                ax_advanced_katar: 5, ax_enchant_deadly: 5, ax_meteor_assault: 4
            }
        },
        {
            name: "สายมีดคู่ทลายกองทัพ (Dual Wield Dagger)",
            levels: {
                tf_double: 10, tf_dodge: 10, tf_steal: 10, tf_hiding: 2, tf_envenom: 10, tf_detoxify: 1,
                as_righthand: 5, as_lefthand: 5, as_cloaking: 10, as_venomdust: 5, as_poisonreact: 5,
                ax_enchant_deadly: 5
            }
        },
        {
            name: "สายโซเบรกเกอร์เวทผสมกายภาพ (Soul Breaker)",
            levels: {
                tf_double: 10, tf_dodge: 10, tf_steal: 10, tf_hiding: 2, tf_envenom: 10, tf_detoxify: 1,
                as_righthand: 5, as_lefthand: 5, as_cloaking: 3, as_poisonreact: 1,
                ax_soul_breaker: 10, ax_meteor_assault: 10
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};