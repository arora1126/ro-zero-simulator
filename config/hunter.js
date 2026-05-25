const hunter_data = {
    title_c1: "ARCHER",
    title_c2: "HUNTER",
    title_c3: "SNIPER",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: ARCHER (ข้อมูลคลาส 1 สำหรับตรวจสอบเงื่อนไขสกิลทางผ่าน)
    // =========================================================================
    class1: [
        { id: "ar_owl", name_th: "Owl's Eye", name_en: "Owl's Eye", max: 10, type: "normal", img: "images/archer/owls_eye.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มค่าสเตตัส INT ให้กับตัวละครอย่างถาวร (เพิ่มความแรงของเหยี่ยวและกับดัก)", desc_en: "Skill Type: Passive\nDescription: Permanently increases the character's INT." },
        { id: "ar_vulture", name_th: "Vulture's Eye", name_en: "Vulture's Eye", max: 10, type: "normal", img: "images/archer/vultures_eye.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มระยะการโจมตีไกลและเพิ่มค่าความแม่นยำ (HIT) ให้แก่ตัวละครเมื่อใช้ธนู", desc_en: "Skill Type: Passive\nDescription: Permanently increases Hit rate and attack range for Bow weapons.", req: { ar_owl: 3 } },
        { id: "ar_double", name_th: "Double Strafe", name_en: "Double Strafe", max: 10, type: "normal", img: "images/archer/double_strafe.png", desc_th: "รูปแบบสกิล: Active (ต้องใช้ธนู)\nคำอธิบาย: ยิงลูกธนูออกไปอย่างรวดเร็วเป็นจำนวน 2 ดอกซ้อนใส่เป้าหมายเดี่ยวอย่างรุนแรง", desc_en: "Skill Type: Active\nDescription: Fires two arrows consecutively at a single target for heavy damage.", req: { ar_vulture: 5 } },
        { id: "ar_arrow_shower", name_th: "Arrow Shower", name_en: "Arrow Shower", max: 10, type: "normal", img: "images/archer/arrow_shower.png", desc_th: "รูปแบบสกิล: Active (โจมตีหมู่)\nคำอธิบาย: ยิงห่ากระสุนธนูโจมตีกลุ่มศัตรูในระยะ 3x3 ช่อง พร้อมผลักให้ศัตรูกระเด็นถอยหลังไป 2 ช่อง", desc_en: "Skill Type: Active (AoE)\nDescription: Shoots a volley of arrows dealing splash damage to a 3x3 area and knocking enemies back 2 cells.", req: { ar_double: 5 } },
        { id: "ar_concentration", name_th: "Concentration", name_en: "Improve Concentration", max: 10, type: "normal", img: "images/archer/improve_concentration.png", desc_th: "รูปแบบสกิล: Active (บัฟตัวเอง)\nคำอธิบาย: เพิ่มค่า DEX และ AGI ให้กับผู้ใช้เป็นเปอร์เซ็นต์ชั่วคราว พร้อมทั้งเปิดเผยศัตรูที่ซ่อนตัวอยู่รอบๆ", desc_en: "Skill Type: Active\nDescription: Temporarily increases DEX and AGI by a percentage and detects hidden enemies nearby.", req: { ar_vulture: 1 } }
    ],
    
    // =========================================================================
    // CLASS 2: HUNTER
    // =========================================================================
    class2: [
        { 
            id: "ht_skid_trap", 
            name_th: "Skid Trap", 
            name_en: "Skid Trap", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/skid_trap.png", 
            desc_th: "รูปแบบสกิล: Active (วางกับดัก)\nคำอธิบาย: วางกับดักกล้วยปัด! เมื่อศัตรูมาเหยียบจะลื่นไถลพุ่งไปข้างหน้าตามทิศทางเดิม", 
            desc_en: "Skill Type: Active (Trap)\nDescription: Places a trap that makes the target slide forward in the direction they were moving."
        },
        { 
            id: "ht_land_mine", 
            name_th: "Land Mine", 
            name_en: "Land Mine", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/land_mine.png", 
            desc_th: "รูปแบบสกิล: Active (กับดักดิน)\nคำอธิบาย: กับดักระเบิดดิน ทำความเสียหายธาตุ Earth ใส่ศัตรูที่มาเหยียบอย่างรุนแรง", 
            desc_en: "Skill Type: Active (Trap)\nDescription: Installs a land mine that inflicts heavy Earth elemental damage upon activation.",
            req: { ht_skid_trap: 1 }
        },
        { 
            id: "ht_ankle_snare", 
            name_th: "Ankle Snare", 
            name_en: "Ankle Snare", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/ankle_snare.png", 
            desc_th: "รูปแบบสกิล: Active (กับดักล็อคขา)\nคำอธิบาย: สกิลหากินสายแทรป! ล็อคเป้าหมายที่มาเหยียบให้อยู่กับที่ ไม่สามารถขยับเขยื้อนไปไหนได้ชั่วระยะเวลาหนึ่ง", 
            desc_en: "Skill Type: Active (Trap)\nDescription: Sets a trap that binds and immobilizes the enemy on the spot for a duration.",
            req: { ht_skid_trap: 1 }
        },
        { 
            id: "ht_shockwave", 
            name_th: "Shockwave Trap", 
            name_en: "Shockwave Trap", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/shockwave_trap.png", 
            desc_th: "รูปแบบสกิล: Active (กับดักสลายมานา)\nคำอธิบาย: เมื่อศัตรูมาเหยียบ จะทำการระเบิดทำลายค่า SP ของเป้าหมายทิ้งลดลงเป็นเปอร์เซ็นต์", 
            desc_en: "Skill Type: Active (Trap)\nDescription: Places a trap that drains a specific percentage of SP from the target.",
            req: { ht_ankle_snare: 1 }
        },
        { 
            id: "ht_sandman", 
            name_th: "Sandman", 
            name_en: "Sandman", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/sandman.png", 
            desc_th: "รูปแบบสกิล: Active (กับดักหลับ)\nคำอธิบาย: ปล่อยผงนิทราใส่พื้นที่รอบกับดัก มีโอกาสทำให้ศัตรูรอบๆ ติดสถานะ หลับ (Sleep)", 
            desc_en: "Skill Type: Active (Trap)\nDescription: Spreads sleep powder around the trap, inflicting the Sleep status on enemies within area.",
            req: { ht_ankle_snare: 1 }
        },
        { 
            id: "ht_flasher", 
            name_th: "Flasher", 
            name_en: "Flasher", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/flasher.png", 
            desc_th: "รูปแบบสกิล: Active (กับดักตาบอด)\nคำอธิบาย: ระเบิดแสงแฟลชส่องหน้าศัตรู มีโอกาสทำให้เป้าหมายติดสถานะ ตาบอด (Blind)", 
            desc_en: "Skill Type: Active (Trap)\nDescription: Emits a sudden flash upon contact, causing the Blind status to targets within range.",
            req: { ht_skid_trap: 1 }
        },
        { 
            id: "ht_freezing", 
            name_th: "Freezing Trap", 
            name_en: "Freezing Trap", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/freezing_trap.png", 
            desc_th: "รูปแบบสกิล: Active (กับดักแช่แข็ง)\nคำอธิบาย: ระเบิดไอเย็นรอบตัว มีโอกาสทำให้ศัตรูที่มาสัมผัสติดสถานะ แช่แข็ง (Freeze) ธาตุน้ำ", 
            desc_en: "Skill Type: Active (Trap)\nDescription: Releases a burst of frost, forcing a chance to Freeze enemies into Water property.",
            req: { ht_flasher: 1 }
        },
        { 
            id: "ht_blast_mine", 
            name_th: "Blast Mine", 
            name_en: "Blast Mine", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/blast_mine.png", 
            desc_th: "รูปแบบสกิล: Active (กับดักลม)\nคำอธิบาย: กับดักระเบิดลม ทำความเสียหายธาตุ Wind สามารถสั่งกดระเบิดจากระยะไกลหรือใช้ธนูยิงเพื่อดันสไลด์แทรปได้", 
            desc_en: "Skill Type: Active (Trap)\nDescription: Sets a Wind elemental explosive trap. Can be detonated remotely or pushed using arrows.",
            req: { ht_land_mine: 1, ht_sandman: 1 }
        },
        { 
            id: "ht_claymore", 
            name_th: "Claymore Trap", 
            name_en: "Claymore Trap", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/claymore_trap.png", 
            desc_th: "รูปแบบสกิล: Active (กับดักไฟหมู่)\nคำอธิบาย: ระเบิดเพลิงดินประสิวที่รุนแรงที่สุด สร้างความเสียหายเวทธาตุ Fire เป็นวงกว้าง (Splash Damage)", 
            desc_en: "Skill Type: Active (Trap)\nDescription: Triggers a large Fire elemental explosive trap, dealing widespread splash damage.",
            req: { ht_shockwave: 1, ht_blast_mine: 1 }
        },
        { 
            id: "ht_beast_strafing", 
            name_th: "Beast Strafing", 
            name_en: "Beast Strafing", 
            max: 2, 
            type: "normal", 
            img: "images/hunter/beast_strafing.png", 
            desc_th: "รูปแบบสกิล: Active (คอมโบต่อเนื่อง)\nคำอธิบาย: สกิลเฉพาะทางเมื่อยิงมอนสเตอร์ประเภทสัตว์ (Brute) หรือแมลง (Insect) หลังยิง Double Strafe จะสามารถกดคอมโบนี้ซ้ำเพื่อเบิ้ลดาเมจให้แรงขึ้นอีกขั้น", 
            desc_en: "Skill Type: Active\nDescription: Special combo skill. Allows an extra heavy follow-up shot right after Double Strafe against Brute and Insect monsters."
        },
        { 
            id: "ht_beast_bane", 
            name_th: "Beast Bane", 
            name_en: "Beast Bane", 
            max: 10, 
            type: "normal", 
            img: "images/hunter/beast_bane.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มพลังโจมตีทางกายภาพ (ATK) ต่อมอนสเตอร์ประเภทสัตว์ (Brute) และแมลง (Insect)", 
            desc_en: "Skill Type: Passive\nDescription: Permanently increases physical attack power against Brute and Insect type monsters."
        },
        { 
            id: "ht_falconry", 
            name_th: "Falconry Mastery", 
            name_en: "Falconry Mastery", 
            max: 1, 
            type: "normal", 
            img: "images/hunter/falconry_mastery.png", 
            desc_th: "รูปแบบสกิล: Passive (ปลดล็อคเหยี่ยว)\nคำอธิบาย: ปลดล็อคความสามารถในการเช่าและพกพา นกเหยี่ยวคู่ใจ (Falcon) จากสมาคมฮันเตอร์", 
            desc_en: "Skill Type: Passive\nDescription: Allows the character to rent and be accompanied by a Falcon companion.",
            req: { ht_beast_bane: 1 }
        },
        { 
            id: "ht_steel_crow", 
            name_th: "Steel Crow", 
            name_en: "Steel Crow", 
            max: 10, 
            type: "normal", 
            img: "images/hunter/steel_crow.png", 
            desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: ฝึกฝนกรงเล็บเหยี่ยว เพิ่มพลังโจมตีของนกเหยี่ยวอย่างถาวร", 
            desc_en: "Skill Type: Passive\nDescription: Permanently increases the attack damage dealt by the Falcon.",
            req: { ht_falconry: 1 }
        },
        { 
            id: "ht_blitz_beat", 
            name_th: "Blitz Beat", 
            name_en: "Blitz Beat", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/blitz_beat.png", 
            desc_th: "รูปแบบสกิล: Active / Auto-Trigger\nคำอธิบาย: สั่งให้เหยี่ยวพุ่งโฉบโจมตีหมู่ทะลุพลังป้องกัน หรือปล่อยบินอัตโนมัติตามค่า LUK เมื่อโจมตีปกติด้วยธนู", 
            desc_en: "Skill Type: Active / Auto-Trigger\nDescription: Commands the Falcon to deal flat ignore-DEF splash damage. Triggers automatically during normal bow attacks based on LUK.",
            req: { ht_steel_crow: 3 }
        },
        { 
            id: "ht_detect", 
            name_th: "Detecting", 
            name_en: "Detect / Phantasmic", 
            max: 4, 
            type: "normal", 
            img: "images/hunter/detect.png", 
            desc_th: "รูปแบบสกิล: Active (ใช้เหยี่ยวหาตัว)\nคำอธิบาย: ส่งเหยี่ยวบินไปสำรวจพื้นที่ระยะไกล เพื่อตรวจจับและบังคับให้ศัตรูที่มุดดินหรือพรางตัวอยู่ปรากฏตัวออกมาทันที", 
            desc_en: "Skill Type: Active\nDescription: Sends the Falcon to scan a targeted distance area, revealing any hidden or cloaked entities.",
            req: { ht_blitz_beat: 1 }
        },
        { 
            id: "ht_spring_trap", 
            name_th: "Spring Trap", 
            name_en: "Spring Trap", 
            max: 5, 
            type: "normal", 
            img: "images/hunter/spring_trap.png", 
            desc_th: "รูปแบบสกิล: Active (ทำลายกับดัก)\nคำอธิบาย: สั่งเหยี่ยวบินไปทำลายกับดักที่วางอยู่บนพื้นจากระยะไกลให้ระเบิดทิ้งอย่างปลอดภัย", 
            desc_en: "Skill Type: Active\nDescription: Sends the Falcon to safely trigger and dismantle a spotted trap from a long range.",
            req: { ht_detect: 3 }
        }
    ],
    
    // =========================================================================
    // CLASS 3: SNIPER
    // =========================================================================
    class3: [
        { 
            id: "sn_true_sight", 
            name_th: "True Sight", 
            name_en: "True Sight", 
            max: 10, 
            type: "normal", 
            img: "images/sniper/true_sight.png", 
            desc_th: "รูปแบบสกิล: Active (สุดยอดบัฟ)\nคำอธิบาย: เพ่งสมาธิขั้นสุด! เพิ่มค่าสถานะทุกค่า (All Stats +5) เพิ่มพลังโจมตี ค่า Hit และโอกาสเกิดคริติคอล (Critical) ขึ้นอย่างมหาศาล", 
            desc_en: "Skill Type: Active (Self-Buff)\nDescription: Focuses senses to briefly increase all stats by 5, alongside boosting ATK, Hit rate, and Critical chance.",
            req: { ar_owl: 10, ar_vulture: 10, ar_concentration: 10, ht_falconry: 1 }
        },
        { 
            id: "sn_falcon_assault", 
            name_th: "Falcon Assault", 
            name_en: "Falcon Assault", 
            max: 5, 
            type: "normal", 
            img: "images/sniper/falcon_assault.png", 
            desc_th: "รูปแบบสกิล: Active (เหยี่ยวสังหารเดี่ยว)\nคำอธิบาย: สั่งเหยี่ยวพุ่งชนกระแทกเป้าหมายเดี่ยวอย่างรุนแรงแบบทะลุการป้องกัน (Ignore DEF/Flee) ดาเมจขึ้นอยู่กับเลเวลสกิล ค่า INT และ DEX", 
            desc_en: "Skill Type: Active\nDescription: Signals the Falcon to perform a heavy single-target strike that completely ignores hard DEF and Flee.",
            req: { ht_blitz_beat: 5 }
        },
        { 
            id: "sn_sharp_shooting", 
            name_th: "Sharp Shooting", 
            name_en: "Sharp Shooting / Focused Shot", 
            max: 5, 
            type: "normal", 
            img: "images/sniper/sharp_shooting.png", 
            desc_th: "รูปแบบสกิล: Active (ยิงเจาะทะลวงแผง)\nคำอธิบาย: เล็งยิงกระสุนธนูพลังทำลายสูงทะลวงเป็นเส้นตรงโจมตีศัตรูทั้งหมดในแนววิถี มีโบนัสเพิ่มอัตราคริติคอลสูงมาก", 
            desc_en: "Skill Type: Active\nDescription: Fires a powerful piercing shot in a straight line, dealing high-critical damage to all targets in its path.",
            req: { ar_double: 5, ar_arrow_shower: 5 }
        },
        { 
            id: "sn_wind_walk", 
            name_th: "Wind Walker", 
            name_en: "Wind Walk", 
            max: 10, 
            type: "normal", 
            img: "images/sniper/wind_walk.png", 
            desc_th: "รูปแบบสกิล: Active (บัฟปาร์ตี้)\nคำอธิบาย: บัฟสายลมแห่งความเร็ว เพิ่มความเร็วการเคลื่อนที่ (Movement Speed) และเพิ่มอัตราการหลบหลีก (Flee) ให้แก่ทุกคนในปาร์ตี้", 
            desc_en: "Skill Type: Active (Party Buff)\nDescription: Channels the wind to temporarily increase movement speed and Flee rate for all nearby party members.",
            req: { ar_concentration: 10 }
        }
    ],

    // =========================================================================
    // แนวทางเซ็ตสกิล (Presets) สำหรับสายต่างๆ ของ Hunter / Sniper
    // =========================================================================
    presets: [
        {
            name: "สายยิงเร็วคริติคอลนกออโต้ (Agility/Luk Auto-Falcon)",
            levels: {
                ar_owl: 10, ar_vulture: 10, ar_double: 10, ar_concentration: 10, ar_arrow_shower: 1,
                ht_beast_bane: 1, ht_falconry: 1, ht_steel_crow: 10, ht_blitz_beat: 5, ht_beast_strafing: 2,
                sn_true_sight: 10, sn_wind_walk: 9
            }
        },
        {
            name: "สายเหยี่ยวสั่งตายเจาะเกราะ (Falcon Assault)",
            levels: {
                ar_owl: 10, ar_vulture: 10, ar_double: 10, ar_concentration: 10, ar_arrow_shower: 1,
                ht_beast_bane: 1, ht_falconry: 1, ht_steel_crow: 10, ht_blitz_beat: 5, ht_detect: 4, ht_spring_trap: 1,
                sn_true_sight: 10, sn_falcon_assault: 5, sn_wind_walk: 1
            }
        },
        {
            name: "สายวางกับดักดินระเบิดหมู่ (Trap Master / Claymore)",
            levels: {
                ar_owl: 10, ar_vulture: 10, ar_double: 5, ar_concentration: 10,
                ht_skid_trap: 1, ht_land_mine: 5, ht_ankle_snare: 5, ht_shockwave: 5, ht_sandman: 5, ht_flasher: 1, ht_blast_mine: 5, ht_claymore: 5,
                sn_true_sight: 10, sn_wind_walk: 7
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};