const rogue_data = {
    title_c1: "THIEF",
    title_c2: "ROGUE",
    title_c3: "STALKER",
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
    // CLASS 2: ROGUE
    // =========================================================================
    class2: [
        { 
            id: "rg_gank", 
            name_th: "Gank", 
            name_en: "Gank / Snatcher", 
            max: 10, 
            type: "normal", 
            img: "images/rogue/gank.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: มีโอกาสขโมยไอเทมจากมอนสเตอร์โดยอัตโนมัติขณะโจมตีปกติด้วยกายภาพ", 
            desc_en: "Skill Type: Passive\nDescription: Grants a chance to automatically steal an item from a monster during normal physical attacks.",
            req: { tf_steal: 1 }
        },
        { 
            id: "rg_mug", 
            name_th: "Mug", 
            name_en: "Mug / Steal Coin", 
            max: 10, 
            type: "normal", 
            img: "images/rogue/mug.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ขโมยเงิน (Zeny) จากมอนสเตอร์เป้าหมาย", 
            desc_en: "Skill Type: Active\nDescription: Steals Zeny from a targeted monster.",
            req: { rg_gank: 4 }
        },
        { 
            id: "rg_backstab", 
            name_th: "Back Stab", 
            name_en: "Back Stab", 
            max: 10, 
            type: "normal", 
            img: "images/rogue/back_stab.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ลอบโจมตีเป้าหมายจากทางด้านหลังอย่างรุนแรงโดยไม่มีวันพลาดเป้า (100% Hit)", 
            desc_en: "Skill Type: Active\nDescription: Attacks an enemy from behind, dealing massive damage. This attack never misses.",
            req: { rg_mug: 2 }
        },
        { 
            id: "rg_sightless", 
            name_th: "Sightless Mind", 
            name_en: "Sightless Mind / Raid", 
            max: 5, 
            type: "normal", 
            img: "images/rogue/sightless_mind.png", 
            desc_th: "รูปแบบสกิล: Active (ต้องอยู่ในสถานะ Hiding/Tunnel Drive)\nคำอธิบาย: โจมตีศัตรูรอบตัวในระยะ 3x3 ช่องในขณะที่ซ่อนตัวอยู่ มีโอกาสทำให้ศัตรูติดสถานะ มึน (Stun) และ ตาบอด (Blind)", 
            desc_en: "Skill Type: Active (Requires Hiding)\nDescription: Attacks all surrounding enemies within a 3x3 area while hidden, with a chance to inflict Stun and Blind.",
            req: { tf_hiding: 1, rg_backstab: 2 }
        },
        { 
            id: "rg_tunnel", 
            name_th: "Tunnel Drive", 
            name_en: "Tunnel Drive", 
            max: 5, 
            type: "normal", 
            img: "images/rogue/tunnel_drive.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: ช่วยให้สามารถเคลื่อนที่เดินไปมาได้ในขณะที่ใช้สกิล Hiding (มุดดินเดิน)", 
            desc_en: "Skill Type: Passive\nDescription: Allows movement while keeping the character hidden underground via the Hiding skill.",
            req: { tf_hiding: 1 }
        },
        { 
            id: "rg_striphelm", 
            name_th: "Strip Helm", 
            name_en: "Strip Helm", 
            max: 5, 
            type: "normal", 
            img: "images/rogue/strip_helm.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ปลดหมวกหรือเครื่องป้องกันส่วนศีรษะของเป้าหมายออก ทำให้ไม่ได้รับคุณสมบัติของไอเทมนั้นชั่วคราว", 
            desc_en: "Skill Type: Active\nDescription: Strips the target's equipped headgear, temporarily removing its stats and defense benefits.",
            req: { rg_tunnel: 2 }
        },
        { 
            id: "rg_stripshield", 
            name_th: "Strip Shield", 
            name_en: "Strip Shield", 
            max: 5, 
            type: "normal", 
            img: "images/rogue/strip_shield.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ปลดโล่ของเป้าหมายออก ส่งผลให้พลังป้องกันลดลงฮวบฮาบชั่วคราว", 
            desc_en: "Skill Type: Active\nDescription: Strips the target's equipped shield, temporarily disabling its defensive effects.",
            req: { rg_striphelm: 5 }
        },
        { 
            id: "rg_striparmor", 
            name_th: "Strip Armor", 
            name_en: "Strip Armor", 
            max: 5, 
            type: "normal", 
            img: "images/rogue/strip_armor.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ปลดชุดเกราะป้องกันร่างกายของเป้าหมายออกชั่วคราว", 
            desc_en: "Skill Type: Active\nDescription: Strips the target's equipped armor, disabling its core defense and cards.",
            req: { rg_stripshield: 5 }
        },
        { 
            id: "rg_stripweapon", 
            name_th: "Strip Weapon", 
            name_en: "Strip Weapon", 
            max: 5, 
            type: "normal", 
            img: "images/rogue/strip_weapon.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ปลดอาวุธของเป้าหมายออก ทำให้พลังโจมตีของศัตรูลดลงอย่างมหาศาลชั่วคราว", 
            desc_en: "Skill Type: Active\nDescription: Strips the target's equipped weapon, severely lowering their attack power.",
            req: { rg_striparmor: 5 }
        },
        { 
            id: "rg_sword_mast", 
            name_th: "Sword Mastery", 
            name_en: "Sword Mastery", 
            max: 10, 
            type: "normal", 
            img: "images/rogue/sword_mastery.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังโจมตีทางกายภาพเมื่อสวมใส่อาวุธประเภทมีด (Dagger) และดาบมือเดียว (One-Handed Sword)", 
            desc_en: "Skill Type: Passive\nDescription: Increases physical attack power when equipped with Dagger or One-Handed Sword weapons."
        },
        { 
            id: "rg_vulture", 
            name_th: "Vulture's Eye", 
            name_en: "Vulture's Eye", 
            max: 10, 
            type: "normal", 
            img: "images/rogue/vultures_eye.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มระยะการโจมตีไกลและเพิ่มค่าความแม่นยำ (HIT) ให้กับตัวละคร", 
            desc_en: "Skill Type: Passive\nDescription: Permanently increases Hit rate and attack range for bow weapons."
        },
        { 
            id: "rg_double_strafe", 
            name_th: "Double Strafe", 
            name_en: "Double Strafe", 
            max: 10, 
            type: "normal", 
            img: "images/rogue/double_strafe.png", 
            desc_th: "รูปแบบสกิล: Active (ต้องใช้ธนู)\nคำอธิบาย: ยิงลูกธนูออกไปอย่างรวดเร็วเป็นจำนวน 2 ดอกซ้อนใส่เป้าหมายเดี่ยวอย่างรุนแรง", 
            desc_en: "Skill Type: Active (Requires Bow)\nDescription: Fires two arrows consecutively at a single target for swift, heavy damage.",
            req: { rg_vulture: 5 }
        },
        { 
            id: "rg_compulsion", 
            name_th: "Compulsion Discount", 
            name_en: "Compulsion Discount", 
            max: 5, 
            type: "normal", 
            img: "images/rogue/compulsion_discount.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: ขู่บังคับร้านค้า! ได้รับส่วนลดในการซื้อไอเทมจาก NPC (สูงสุด 25% ที่เลเวล 5 เทียบเท่าดีลของพ่อค้า)", 
            desc_en: "Skill Type: Passive\nDescription: Forces a discount when purchasing items from NPC shops, up to 25% reduction."
        },
        { 
            id: "rg_gangster", 
            name_th: "Gangster's Paradise", 
            name_en: "Gangster's Paradise", 
            max: 1, 
            type: "normal", 
            img: "images/rogue/gangsters_paradise.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เมื่อมี Rogue นั่งอยู่ข้างๆ กันตั้งแต่ 2 คนขึ้นไป มอนสเตอร์ทั่วไปจะไม่เข้ามาโจมตีก่อน", 
            desc_en: "Skill Type: Passive\nDescription: When sitting next to other Rogues, non-aggressive monsters will not initiate attacks.",
            req: { rg_compulsion: 5 }
        },
        { 
            id: "rg_intimidate", 
            name_th: "Intimidate", 
            name_en: "Intimidate / Plagiarism", 
            max: 10, 
            type: "normal", 
            img: "images/rogue/intimidate.png", 
            desc_th: "รูปแบบสกิล: Passive / ก็อปปี้สกิล\nคำอธิบาย: สกิลคัดลอกเวทมนตร์! จดจำและนำสกิลโจมตีล่าสุดที่ตัวละครโดนโจมตีมาใช้เป็นของตัวเองได้ชั่วคราว", 
            desc_en: "Skill Type: Passive\nDescription: Plagiarizes the last active skill that damaged the character, allowing the user to cast it freely.",
            req: { rg_gangster: 1, rg_sightless: 5 }
        }
    ],
    
    // =========================================================================
    // CLASS 3: STALKER
    // =========================================================================
    class3: [
        { 
            id: "st_preserve", 
            name_th: "Preserve", 
            name_en: "Preserve", 
            max: 1, 
            type: "normal", 
            img: "images/stalker/preserve.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟล็อคสกิล)\nคำอธิบาย: สกิลล็อคจำความสามารถ! ป้องกันไม่ให้สกิลที่จำมาจาก Intimidate ถูกเปลี่ยนเป็นสกิลอื่นแม้ว่าจะโดนโจมตีด้วยสกิลใหม่ก็ตาม", 
            desc_en: "Skill Type: Active\nDescription: Locks the currently plagiarized skill from Intimidate, preventing it from being overwritten when damaged by other skills.",
            req: { rg_intimidate: 10 }
        },
        { 
            id: "st_reject_sword", 
            name_th: "Reject Sword", 
            name_en: "Reject Sword", 
            max: 5, 
            type: "normal", 
            img: "images/stalker/reject_sword.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟปัดดาบ)\nคำอธิบาย: มีโอกาสปัดและสะท้อนความเสียหายทางกายภาพระยะประชิดกลับไปยังผู้โจมตีครึ่งหนึ่งเป็นจำนวน 3 ครั้ง", 
            desc_en: "Skill Type: Active\nDescription: Grants a chance to reduce and reflect 50% of incoming physical melee damage back to the attacker up to 3 times.",
            req: { rg_intimidate: 5 }
        },
        { 
            id: "st_chasing_walk", 
            name_th: "Chasing Walk", 
            name_en: "Chasing Walk / Stealth", 
            max: 5, 
            type: "normal", 
            img: "images/stalker/chasing_walk.png", 
            desc_th: "รูปแบบสกิล: Active\nคำอธิบาย: ซ่อนตัวพรางตาขั้นสูงสุด สามารถเดินเคลื่อนที่ได้โดยไม่มีใครตรวจจับได้ แม้แต่สกิล Ruwach หรือ Sight ก็มองไม่เห็น พร้อมเพิ่มค่า STR หลังจากคลายสถานะ", 
            desc_en: "Skill Type: Active\nDescription: Enter absolute stealth. Cannot be detected by standard detection spells like Ruwach or Sight. Grants bonus STR upon reveal.",
            req: { rg_tunnel: 5 }
        }
    ],

    // =========================================================================
    // แนวทางเซ็ตสกิล (Presets) สำหรับสายต่างๆ ของ Rogue / Stalker
    // =========================================================================
    presets: [
        {
            name: "สายก็อปเวททลายโลก + บัฟล็อคสกิล (Plagiarism & Preserve)",
            levels: {
                tf_double: 0, tf_dodge: 10, tf_steal: 10, tf_hiding: 10, tf_envenom: 0,
                rg_gank: 4, rg_mug: 2, rg_backstab: 2, rg_sightless: 5, rg_compulsion: 5, rg_gangster: 1, rg_intimidate: 10, rg_tunnel: 5,
                st_preserve: 1, st_reject_sword: 5, st_chasing_walk: 5
            }
        },
        {
            name: "สายธนูยิงเบิ้ลเก็บเลเวลฟาร์มของ (Bow Rogue)",
            levels: {
                tf_double: 0, tf_dodge: 10, tf_steal: 10, tf_hiding: 2, tf_envenom: 10, tf_detoxify: 1,
                rg_vulture: 10, rg_double_strafe: 10, rg_gank: 10, rg_compulsion: 5,
                st_reject_sword: 3
            }
        },
        {
            name: "สายปลดอาวุธสุดป่วนกวนในกิลด์วอร์ (Full Stripper PvP)",
            levels: {
                tf_double: 0, tf_dodge: 10, tf_steal: 10, tf_hiding: 5, tf_envenom: 0,
                rg_tunnel: 5, rg_striphelm: 5, rg_stripshield: 5, rg_striparmor: 5, rg_stripweapon: 5, rg_sword_mast: 10,
                st_chasing_walk: 5
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};