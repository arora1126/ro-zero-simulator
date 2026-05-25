const gunslinger_data = {
    title_c1: "GUNSLINGER",
    title_c2: "REBEL",
    title_c3: "NIGHT WATCH",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: GUNSLINGER
    // =========================================================================
    class1: [
        { id: "flip_coin", name_th: "Flip Coin", name_en: "Flip Coin", max: 5, img: "images/gunslinger/flip_coin.png", desc_th: "รูปแบบสกิล: Active\\nคำอธิบาย: สะสมเหรียญ (Coins) สูงสุด 10 เหรียญ เพื่อนำไปใช้เป็นเงื่อนไขในการเปิดใช้งานสกิลขั้นสูงอื่นๆ", desc_en: "Skill Type: Active\\nDescription: Flips a coin to accumulate up to 10 coins, which are required for high-tier skills." },
        { id: "single_action", name_th: "Single Action", name_en: "Single Action", max: 10, img: "images/gunslinger/single_action.png", desc_th: "รูปแบบสกิล: Passive\\nคำอธิบาย: เพิ่มค่าความแม่นยำ (HIT) และความเร็วในการโจมตี (ASPD) เมื่อสวมใส่อาวุธปืนทุกประเภท", desc_en: "Skill Type: Passive\\nDescription: Increases HIT and ASPD permanently when wielding any firearm weapon." },
        { id: "snake_eye", name_th: "Snake Eyes", name_en: "Snake Eyes", max: 10, img: "images/gunslinger/snake_eye.png", desc_th: "รูปแบบสกิล: Passive\\nคำอธิบาย: ขยายระยะการยิงโจมตีปกติและระยะของสกิลให้ไกลขึ้นสูงสุด 10 ช่อง (สำหรับปืนทุกประเภท)", desc_en: "Skill Type: Passive\\nDescription: Increases the attack and skill range of all firearms by up to 10 cells.", req: { single_action: 1 } },
        { id: "tracking", name_th: "Tracking", name_en: "Tracking", max: 10, img: "images/gunslinger/tracking.png", desc_th: "รูปแบบสกิล: Active (เล็งเป้าเดี่ยว)\\nคำอธิบาย: ใช้เวลาเล็งเป้าหมายอย่างแม่นยำเพื่อยิงนัดเดียวทำความเสียหายกายภาพอย่างรุนแรง ทะลุค่าหลบหลีกศัตรู", desc_en: "Skill Type: Active\\nDescription: Locks onto a target to deliver a single, high-damage, undodgeable shot.", req: { snake_eye: 5 } },
        { id: "disarm", name_th: "Disarm", name_en: "Disarm", max: 5, img: "images/gunslinger/disarm.png", desc_th: "รูปแบบสกิล: Active (ปลดอาวุธ)\\nคำอธิบาย: ยิงสกัดไปที่มือของเป้าหมาย มีโอกาสทำให้ศัตรูถูกถอดอาวุธที่สวมใส่อยู่ออกทันที", desc_en: "Skill Type: Active\\nDescription: Shoots at the enemy's hands with a chance to unequip their weapon.", req: { tracking: 7 } },
        { id: "magnum_break", name_th: "Magnum Shot", name_en: "Magnum Shot", max: 10, img: "images/gunslinger/magnum_shot.png", desc_th: "รูปแบบสกิล: Active (ปืนพกคู่)\\nคำอธิบาย: ยิงรัวใส่เป้าหมายอย่างรวดเร็ว ทำดาเมจธาตุไฟ พร้อมผลักศัตรูให้กระเด็นถอยหลังไป 2 ช่อง", desc_en: "Skill Type: Active\\nDescription: Fires a powerful elemental fire shot that knocks the target back 2 cells.", req: { single_action: 5 } },
        { id: "rapid_shower", name_th: "Rapid Shower", name_en: "Rapid Shower", max: 10, img: "images/gunslinger/rapid_shower.png", desc_th: "รูปแบบสกิล: Active (ปืนพกคู่รัว)\\nคำอธิบาย: ยิงกระสุนปืนพกถล่มเป้าหมายเดี่ยวอย่างรวดเร็วต่อเนื่อง 5 นัดซ้อน (ดาเมจสูงและไวมาก)", desc_en: "Skill Type: Active\\nDescription: Rapidly fires 5 continuous shots into a single target using Revolvers.", req: { magnum_break: 5 } },
        { id: "desperado", name_th: "Desperado", name_en: "Desperado", max: 10, img: "images/gunslinger/desperado.png", desc_th: "รูปแบบสกิล: Active (หมุนตัวยิงรอบตัว)\\nคำอธิบาย: สกิลฟาร์มยอดฮิต! ควงปืนพกคู่หมุนตัวสาดกระสุนปืนกระจาย 10 นัดรอบตัว ยิ่งศัตรูอยู่ใกล้ ยิ่งโดนหลายฮิต", desc_en: "Skill Type: Active (AoE)\\nDescription: Rapidly fires spinning shots at all surrounding targets up to 10 hits.", req: { rapid_shower: 5 } },
        { id: "dust", name_th: "Dust", name_en: "Dust", max: 10, img: "images/gunslinger/dust.png", desc_th: "รูปแบบสกิล: Active (ปืนลูกซองประชิด)\\nคำอธิบาย: ยิงปืนลูกซองอัดกระแทกเป้าหมายในระยะประชิด ทำดาเมจมหาศาลพร้อมผลักศัตรูให้กระเด็นถอยหลังไปไกล", desc_en: "Skill Type: Active\\nDescription: Fires a heavy Shotgun blast to a close-range target, causing high knockback.", req: { single_action: 5 } },
        { id: "full_bust", name_th: "Full Blast", name_en: "Full Blast", max: 10, img: "images/gunslinger/full_blast.png", desc_th: "รูปแบบสกิล: Active (ปืนลูกซองหมู่)\\nคำอธิบาย: ระเบิดกระสุนลูกซองโจมตีเป้าหมายและศัตรูโดยรอบทั้งหมดเป็นรูปพัดทางด้านหน้า", desc_en: "Skill Type: Active\\nDescription: Fires a devastating Shotgun blast dealing massive AoE damage in a cone forward.", req: { dust: 5 } },
        { id: "spread_attack", name_th: "Spread Attack", name_en: "Spread Attack", max: 10, img: "images/gunslinger/spread_attack.png", desc_th: "รูปแบบสกิล: Active (ปืนกลเบา)\\nคำอธิบาย: ใช้ปืนกลเบา (Gatling) สาดกระสุนโจมตีเป็นวงกว้างในพื้นที่ 5x5 ช่องรอบเป้าหมาย", desc_en: "Skill Type: Active (AoE)\\nDescription: Uses a Gatling gun to spray bullets over a 5x5 area around the target.", req: { single_action: 5 } },
        { id: "ground_drift", name_th: "Ground Drift", name_en: "Ground Drift", max: 10, img: "images/gunslinger/ground_drift.png", desc_th: "รูปแบบสกิล: Active (ปืนยิงลูกระเบิด)\\nคำอธิบาย: ยิงลูกระเบิดลงบนพื้นเพื่อทำหน้าที่เป็นกับดักระเบิดเวลา เมื่อศัตรูเหยียบจะระเบิดทำความเสียหายธาตุดิน", desc_en: "Skill Type: Active\\nDescription: Launches a grenade onto the ground that acts as a timed element mine.", req: { single_action: 5 } }
    ],
    
    // =========================================================================
    // CLASS 2: REBEL
    // =========================================================================
    class2: [
        { id: "rich_coin", name_th: "Rich's Coin", name_en: "Rich's Coin", max: 1, img: "images/gunslinger/rich_coin.png", desc_th: "คำอธิบาย: เสกเหรียญคราวเดียว 10 เหรียญทันที โดยไม่ต้องกดเสกทีละเหรียญให้เสียเวลา", req: { flip_coin: 5 } },
        { id: "platinum_alter", name_th: "Platinum Alter", name_en: "Platinum Alter", max: 5, img: "images/gunslinger/platinum_alter.png", desc_th: "คำอธิบาย: ใช้เหรียญทั้งหมดเพื่อสร้างเกราะบาเรียป้องกันดาเมจ พร้อมบัฟเพิ่มพลังโจมตีทางกายภาพอย่างมาก", req: { rich_coin: 1 } },
        { id: "fallen_angel", name_th: "Fallen Angel", name_en: "Fallen Angel", max: 5, img: "images/gunslinger/fallen_angel.png", desc_th: "คำอธิบาย: สกิลพุ่งสุดโกงของปืนพก! พุ่งตัวไปยังพิกัดเป้าหมายอย่างรวดเร็ว และสามารถร่าย Desperado ต่อได้ทันที", req: { desperado: 10 } },
        { id: "fire_dance", name_th: "Fire Dance", name_en: "Fire Dance", max: 5, img: "images/gunslinger/fire_dance.png", desc_th: "คำอธิบาย: ควงปืนพกหมุนตัวเต้นรำสาดกระสุนทำความเสียหายรอบตัว 5x5 ช่อง (กดรัวตามความเร็วสแปม)", req: { fallen_angel: 1 } },
        { id: "shatter_storm", name_th: "Shatter Storm", name_en: "Shatter Storm", max: 5, img: "images/gunslinger/shatter_storm.png", desc_th: "คำอธิบาย: ยิงกระสุนทำลายล้างทำความเสียหายหมู่รอบตัวเป้าหมาย พร้อมมีโอกาสทำลายหมวก/เครื่องป้องกันส่วนหัวของข้าศึก", req: { full_bust: 10 } },
        { id: "vanishing_buster", name_th: "Vanishing Buster", name_en: "Vanishing Buster", max: 5, img: "images/gunslinger/vanishing_buster.png", desc_th: "คำอธิบาย: นัดเดียวจอด! ยิงลูกซองขจัดบัฟ ลบล้างผลของสกิลช่วยเหลือและเวทมนตร์คุ้มกันทั้งหมดบนตัวเป้าหมาย", req: { shatter_storm: 3 } },
        { id: "round_trip", name_th: "Round Trip", name_en: "Round Trip", max: 5, img: "images/gunslinger/round_trip.png", desc_th: "คำอธิบาย: สาดกระสุนปืนกล Gatling หมุนรอบทิศทางเป็นคลื่นพายุหมุน ผลักศัตรูทั้งหมดในหน้าจอให้กระเด็นออกไป", req: { spread_attack: 10 } },
        { id: "dragon_tail", name_th: "Dragon Tail", name_en: "Dragon Tail", max: 5, img: "images/gunslinger/dragon_tail.png", desc_th: "คำอธิบาย: ยิงมิสไซล์ระเบิดนำวิถีโจมตีเป้าหมายทั้งหมดที่ติดสัญกรณ์เป้าหมาย (Crimson Marker)", req: { ground_drift: 10 } },
        { id: "crimson_marker", name_th: "Crimson Marker", name_en: "Crimson Marker", max: 1, img: "images/gunslinger/crimson_marker.png", desc_th: "คำอธิบาย: ยิงเลเซอร์มาร์กหน้าใส่อริเพื่อลดค่าหลบหลีก (FLEE) ของข้าศึก และใช้ล็อกเป้ามิสไซล์" }
    ],
    
    // =========================================================================
    // CLASS 3: NIGHT WATCH
    // =========================================================================
    class3: [
        { id: "only_one_bullet", name_th: "Only One Bullet", name_en: "Only One Bullet", max: 5, img: "images/gunslinger/only_one_bullet.png", desc_th: "คำอธิบาย: นัดเดียวปลิดชีพ! ยิงกระสุนสไนเปอร์นัดเดียวทะลวงการป้องกันเวทและกายภาพอย่างรุนแรงแบบคริติคอลคูณสอง", req: { tracking: 10 } },
        { id: "spiral_shooting", name_th: "Spiral Shooting", name_en: "Spiral Shooting", max: 5, img: "images/gunslinger/spiral_shooting.png", desc_th: "คำอธิบาย: ยิงกระสุนหมุนควงสว่านเจาะทะลุกกวาดศัตรูเป็นเส้นตรงทางด้านหน้า ทำความเสียหายสูงมาก", req: { only_one_bullet: 2 } },
        { id: "magazine_for_peace", name_th: "Magazine for Peace", name_en: "Magazine for Peace", max: 10, img: "images/gunslinger/magazine_for_peace.png", desc_th: "คำอธิบาย: บัฟขั้นสูงสุดของสายปืน! เพิ่มพลังโจมตีทางกายภาพระยะไกล (Ranged Damage) และเพิ่มอัตราฟื้นฟู SP อัตโนมัติ" }
    ],

    presets: [
        {
            name: "สายควงปืนพกพุ่งยิงฟาร์มไว (Revolver Desperado + Fallen Angel)",
            levels: {
                flip_coin: 5, single_action: 10, magnum_break: 5, rapid_shower: 5, desperado: 10, snake_eye: 5,
                rich_coin: 1, platinum_alter: 5, fallen_angel: 5, fire_dance: 5, crimson_marker: 1,
                magazine_for_peace: 10
            }
        },
        {
            name: "สายลูกซองยิงระเบิดถอดเกราะล้างบัฟ (Shotgun Vanishing Buster)",
            levels: {
                flip_coin: 5, single_action: 10, dust: 5, full_bust: 10, snake_eye: 5, tracking: 10,
                rich_coin: 1, platinum_alter: 5, shatter_storm: 5, vanishing_buster: 5, crimson_marker: 1,
                only_one_bullet: 5, spiral_shooting: 2, magazine_for_peace: 5
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};