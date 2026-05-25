const alchemist_data = {
    title_c1: "MERCHANT",
    title_c2: "ALCHEMIST",
    title_c3: "CREATOR",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: MERCHANT (สกิลพื้นฐานพ่อค้าและเงื่อนไขทางผ่าน)
    // =========================================================================
    class1: [
        { id: "enlarge_weight", name_th: "Enlarge Weight Limit", name_en: "Enlarge Weight Limit", max: 10, img: "images/merchant/enlarge_weight.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: เพิ่มขีดจำกัดน้ำหนักสูงสุดที่ตัวละครสามารถแบกรับได้ถาวร", desc_en: "Skill Type: Passive\nDescription: Permanently increases the maximum weight capacity." },
        { id: "discount", name_th: "Discount", name_en: "Discount", max: 10, img: "images/merchant/discount.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: ซื้อไอเทมจาก NPC ได้ในราคาที่ถูกลงเป็นเปอร์เซ็นต์", desc_en: "Skill Type: Passive\nDescription: Allows purchasing items from NPCs at a discounted price.", req: { enlarge_weight: 3 } },
        { id: "overcharge", name_th: "Overcharge", name_en: "Overcharge", max: 10, img: "images/merchant/overcharge.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: ขายไอเทมให้กับ NPC ได้ในราคาที่สูงขึ้นเป็นเปอร์เซ็นต์", desc_en: "Skill Type: Passive\nDescription: Allows selling items to NPCs at an increased price.", req: { discount: 3 } },
        { id: "pushcart", name_th: "Pushcart", name_en: "Pushcart / Item Cart", max: 10, img: "images/merchant/pushcart.png", desc_th: "รูปแบบสกิล: Passive\nคำอธิบาย: ทำให้สามารถเช่ารถเข็นมาใช้งานเพื่อเก็บไอเทมเพิ่มได้ และเลเวลที่เพิ่มขึ้นจะลดโทษความเร็วในการเคลื่อนที่ลง", desc_en: "Skill Type: Passive\nDescription: Enables the rental of a pushcart and restores normal movement speed as level increases.", req: { enlarge_weight: 5 } },
        { id: "vending", name_th: "Vending", name_en: "Vending", max: 10, img: "images/merchant/vending.png", desc_th: "รูปแบบสกิล: Active (ต้องมีรถเข็น)\nคำอธิบาย: ตั้งร้านค้าเพื่อขายไอเทมให้กับผู้เล่นอื่น เลเวลที่สูงขึ้นจะเพิ่มสล็อตในการวางขายไอเทม", desc_en: "Skill Type: Active\nDescription: Opens a shop to sell items to other players using a cart.", req: { pushcart: 3 } },
        { id: "mammonite", name_th: "Mammonite", name_en: "Mammonite", max: 10, img: "images/merchant/mammonite.png", desc_th: "รูปแบบสกิล: Active (ใช้เงินฟาด)\nคำอธิบาย: โจมตีเป้าหมายอย่างรุนแรงอย่างมหาศาล โดยต้องแลกกับการเสียเงิน Zeny ทุกครั้งที่ใช้งาน", desc_en: "Skill Type: Active\nDescription: Deals massive physical damage to a single target at the cost of Zeny per hit." },
        { id: "cart_revolution", name_th: "Cart Revolution", name_en: "Cart Revolution", type: "quest", img: "images/merchant/cart_revolution.png", desc_th: "สกิลเควสต์: ฟาดรถเข็นโจมตีหมู่รอบตัวในระยะ 3x3 ช่อง พร้อมผลักศัตรูให้กระเด็นถอยหลัง", desc_en: "Quest Skill: Swings the cart to deal AoE damage and knockback nearby enemies." },
        { id: "change_cart", name_th: "Change Cart", name_en: "Change Cart", type: "quest", img: "images/merchant/change_cart.png", desc_th: "สกิลเควสต์: เปลี่ยนรูปร่างหน้าตาและดีไซน์ของรถเข็นตามระดับเลเวลของตัวละคร", desc_en: "Quest Skill: Changes the appearance of the equipped pushcart." },
        { id: "loud_exclamation", name_th: "Loud Exclamation", name_en: "Loud Exclamation / Crazy Uproar", type: "quest", img: "images/merchant/loud_exclamation.png", desc_th: "สกิลเควสต์: ตะโกนขู่กรรโชกเพื่อเพิ่มค่า STR ของตนเองชั่วคราว", desc_en: "Quest Skill: Shouts to temporarily boost own STR status." }
    ],
    
    // =========================================================================
    // CLASS 2: ALCHEMIST (นักปรุงยาและปาขวด)
    // =========================================================================
    class2: [
        { id: "axe_mastery", name_th: "Axe Mastery", name_en: "Axe Mastery", max: 10, img: "images/alchemist/axe_mastery.png", desc_th: "คำอธิบาย: เพิ่มพลังโจมตีทางกายภาพอย่างถาวรเมื่อสวมใส่อาวุธประเภท ขวาน และ ดาบมือเดียว" },
        { id: "learning_potion", name_th: "Learning Potion", name_en: "Learning Potion", max: 10, img: "images/alchemist/learning_potion.png", desc_th: "คำอธิบาย: เพิ่มโอกาสความสำเร็จในการปรุงยา และเพิ่มประสิทธิภาพการฟื้นฟูของยาเมื่อกดใช้งาน", max: 10 },
        { id: "pharmacy", name_th: "Pharmacy", name_en: "Pharmacy / Potion Research", max: 10, img: "images/alchemist/pharmacy.png", desc_th: "คำอธิบาย: สกิลหลักสายผลิต! ใช้ผสมไอเทมวัตถุดิบเพื่อผลิตน้ำยาฟื้นพลัง, ขวดยาพิษ และขวดยาปาชนิดต่างๆ", req: { learning_potion: 1 } },
        
        // สกิลสายปาขวดป่วนและทำลาย (Offensive Potions)
        { id: "demon_striker", name_th: "Demon Demonstration", name_en: "Demon Demonstration / Bomb", max: 5, img: "images/alchemist/bomb.png", desc_th: "คำอธิบาย: ปาขวดไฟ (Fire Bottle) ลงพื้น สร้างพื้นที่เปลวเพลิงเผาไหม้เป้าหมายต่อเนื่อง และมีโอกาสทำลายอาวุธของศัตรู", req: { pharmacy: 4 } },
        { id: "acid_terror", name_th: "Acid Terror", name_en: "Acid Terror", max: 5, img: "images/alchemist/acid_terror.png", desc_th: "คำอธิบาย: ปาขวดกรด (Acid Bottle) โจมตีระยะไกล มีโอกาสสูงที่จะทำให้ศัตรูติดสถานะเลือดออก (Bleeding) และทำลายเกราะเสื้อของศัตรูทันที", req: { pharmacy: 5 } },
        { id: "chemical_protection_weapon", name_th: "Chemical Protection (Weapon)", name_en: "Chemical Protection (Weapon)", max: 5, img: "images/alchemist/cp_weapon.png", desc_th: "คำอธิบาย: เคลือบปกป้องอาวุธของเพื่อนร่วมทีมไม่ให้ถูกทำลายหรือถูกถอดออกในระหว่างการต่อสู้", req: { demon_striker: 3 } },
        { id: "chemical_protection_shield", name_th: "Chemical Protection (Shield)", name_en: "Chemical Protection (Shield)", max: 5, img: "images/alchemist/cp_shield.png", desc_th: "คำอธิบาย: เคลือบปกป้องโล่ของเพื่อนร่วมทีมไม่ให้ถูกทำลายหรือถูกถอดออกชั่วคราว", req: { chemical_protection_weapon: 3 } },
        { id: "chemical_protection_armor", name_th: "Chemical Protection (Armor)", name_en: "Chemical Protection (Armor)", max: 5, img: "images/alchemist/cp_armor.png", desc_th: "คำอธิบาย: เคลือบปกป้องเสื้อเกราะของเพื่อนร่วมทีมจากการถูกปาขวดกรดหรือสกิลถอดเกราะทุกชนิด", req: { chemical_protection_shield: 3 } },
        { id: "chemical_protection_helm", name_th: "Chemical Protection (Helm)", name_en: "Chemical Protection (Helm)", max: 5, img: "images/alchemist/cp_helm.png", desc_th: "คำอธิบาย: เคลือบปกป้องหมวก/เครื่องป้องกันส่วนหัวให้กับเป้าหมาย", req: { chemical_protection_armor: 3 } },
        
        // สกิลสายสิ่งมีชีวิตประดิษฐ์ (Homunculus System)
        { id: "bioethics", name_th: "Bioethics", name_en: "Bioethics", type: "quest", img: "images/alchemist/bioethics.png", desc_th: "สกิลเควสต์: ปลดล็อกองค์ความรู้ชีวจริยธรรมเพื่อเข้าสู่ระบบการเลี้ยงดู Homunculus" },
        { id: "call_homunculus", name_th: "Call Homunculus", name_en: "Call Homunculus", max: 1, img: "images/alchemist/call_homunculus.png", desc_th: "คำอธิบาย: ใช้ขวด Embryo เพื่ออัญเชิญสิ่งมีชีวิตประดิษฐ์ Homunculus ออกมาช่วยสู้รบ", req: { bioethics: 1 } },
        { id: "vaporize", name_th: "Vaporize", name_en: "Vaporize / Rest", max: 1, img: "images/alchemist/vaporize.png", desc_th: "คำอธิบาย: สั่งให้ Homunculus กลับเข้าไปพักผ่อนในสถานะโปร่งแสง (ไม่สามารถใช้ได้หาก Homunculus กำลังติดสถานะผิดปกติอยู่)", req: { call_homunculus: 1 } },
        { id: "homunculus_resurrection", name_th: "Homunculus Resurrection", name_en: "Homunculus Resurrection", max: 5, img: "images/alchemist/resurrection.png", desc_th: "คำอธิบาย: ชุบชีวิต Homunculus ที่เสียชีวิตในการต่อสู้ให้ฟื้นกลับมา", req: { call_homunculus: 1 } }
    ],
    
    // =========================================================================
    // CLASS 3: CREATOR (BIOCHEMIST)
    // =========================================================================
    class3: [
        { id: "acid_demonstration", name_th: "Acid Demonstration", name_en: "Acid Demonstration (AD)", max: 10, img: "images/alchemist/acid_demonstration.png", desc_th: "คำอธิบาย: ท่าไม้ตายสูงสุด! ปาขวดไฟและขวดกรดพร้อมกัน 10 ชุดรวด ดาเมจจะรุนแรงขึ้นอย่างมหาศาลตามค่า VIT ของศัตรูและค่า MATK/ATK ของผู้ใช้", req: { demon_striker: 5, acid_terror: 5 } },
        { id: "full_chemical_protection", name_th: "Full Chemical Protection", name_en: "Full Chemical Protection (FCP)", max: 5, img: "images/alchemist/fcp.png", desc_th: "คำอธิบาย: สุดยอดสกิลบัฟกิลด์วอร์! ร่ายเวทครั้งเดียวเคลือบปกป้องอุปกรณ์สวมใส่ทั้ง 4 ส่วน (อาวุธ โล่ เสื้อ หมวก) พร้อมกันทันที", req: { chemical_protection_helm: 5 } },
        { id: "potion_pitcher", name_th: "Potion Pitcher", name_en: "Potion Pitcher / Slim Potion Pitcher", max: 5, img: "images/alchemist/potion_pitcher.png", desc_th: "คำอธิบาย: ปาขวดน้ำยาฟื้นพลัง (สลิม) กระจายฟื้นฟูค่า HP ให้กับสมาชิกปาร์ตี้ทุกคนรอบตัวในบริเวณกว้างได้อย่างรวดเร็ว", req: { pharmacy: 1 } }
    ],

    // =========================================================================
    // แนวทางการเซ็ตสกิลพรีเซ็ต (Presets)
    // =========================================================================
    presets: [
        {
            name: "สายปาระเบิดขวดเบิสท์ดาเมจ (Acid Demonstration Build)",
            levels: {
                enlarge_weight: 5, pushcart: 5, vending: 1, mammonite: 10,
                learning_potion: 10, pharmacy: 5, demon_striker: 5, acid_terror: 5,
                acid_demonstration: 10, potion_pitcher: 5, axe_mastery: 10
            }
        },
        {
            name: "สายกิลด์วอร์ซัพพอร์ตเคลือบป้องกัน (Full Support FCP)",
            levels: {
                enlarge_weight: 5, pushcart: 5, discount: 3, overcharge: 3,
                learning_potion: 5, pharmacy: 5, demon_striker: 3, acid_terror: 3,
                chemical_protection_weapon: 3, chemical_protection_shield: 3, chemical_protection_armor: 3, chemical_protection_helm: 5,
                full_chemical_protection: 5, potion_pitcher: 5, call_homunculus: 1, vaporize: 1
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};