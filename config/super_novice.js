const super_novice_data = {
    title_c1: "SUPER NOVICE",
    title_c2: "SUPER NOVICE (EXPANDED)",
    max_c1_points: 98,
    max_c2_points: 59,
    
    // =========================================================================
    // คอลัมน์ซ้าย: SUPER NOVICE (52 สกิล)
    // =========================================================================
    class1: [
        { id: "sword_mastery", name_th: "Sword Mastery", name_en: "Sword Mastery", max: 10, img: "https://placehold.co/50x50?text=Sword", desc_th: "เพิ่มพลังโจมตีเมื่อสวมใส่อาวุธประเภทดาบมือเดียวและดาบสองมือ" },
        { id: "increase_hp_recovery", name_th: "Increase HP Recovery", name_en: "Increase HP Recovery", max: 10, img: "https://placehold.co/50x50?text=HP", desc_th: "เพิ่มอัตราการฟื้นฟูพลังชีวิต (HP) โดยอัตโนมัติทุกๆ 10 วินาที" },
        { id: "bash", name_th: "Bash", name_en: "Bash", max: 10, img: "https://placehold.co/50x50?text=Bash", desc_th: "โจมตีเป้าหมายเดี่ยวอย่างรุนแรงด้วยพลังกายภาพ มีโอกาสทำให้ศัตรูติดสถานะมึนงง" },
        { id: "provoke", name_th: "Provoke", name_en: "Provoke", max: 10, img: "https://placehold.co/50x50?text=Pro", desc_th: "ยั่วยุศัตรู ลดพลังป้องกัน (DEF) ของเป้าหมายลงแต่จะเพิ่มพลังโจมตีของเป้าหมายขึ้น" },
        { id: "magnum_break", name_th: "Magnum Break", name_en: "Magnum Break", max: 10, img: "https://placehold.co/50x50?text=Mag", desc_th: "ระเบิดพลังไฟโจมตีศัตรูโดยรอบเป็นกลุ่ม และเพิ่มพลังโจมตีธาตุไฟชั่วขณะ" },
        { id: "endure", name_th: "Endure", name_en: "Endure", max: 10, img: "https://placehold.co/50x50?text=End", desc_th: "ทำให้ร่างกายไม่ชะงักเมื่อถูกโจมตี และเพิ่มพลังป้องกันเวทมนตร์ (MDEF)" },
        { id: "increase_sp_recovery", name_th: "Increase SP Recovery", name_en: "Increase SP Recovery", max: 10, img: "https://placehold.co/50x50?text=SP", desc_th: "เพิ่มอัตราการฟื้นฟูค่ามานา (SP) โดยอัตโนมัติทุกๆ 10 วินาที" },
        { id: "sight", name_th: "Sight", name_en: "Sight", max: 1, img: "https://placehold.co/50x50?text=Sight", desc_th: "เรียกพรายแสงรอบตัวเพื่อเปิดเผยตำแหน่งของศัตรูที่ล่องหนหรือซ่อนตัวอยู่" },
        { id: "napalm_beat", name_th: "Napalm Beat", name_en: "Napalm Beat", max: 10, img: "https://placehold.co/50x50?text=Nap", desc_th: "ปล่อยพลังจิตโจมตีเป้าหมายและศัตรูข้างเคียงในระยะธาตุวิญญาณ" },
        { id: "safety_wall", name_th: "Safety Wall", name_en: "Safety Wall", max: 10, img: "https://placehold.co/50x50?text=SW", desc_th: "สร้างกำแพงเวทมนตร์บนพื้นเพื่อบล็อกการโจมตีกายภาพระยะประชิดได้อย่างสมบูรณ์" },
        { id: "soul_strike", name_th: "Soul Strike", name_en: "Soul Strike", max: 10, img: "https://placehold.co/50x50?text=Soul", desc_th: "อัญเชิญวิญญาณโจมตีเป้าหมายอย่างรวดเร็ว สร้างความเสียหายรุนแรงต่อธาตุผีดิบและวิญญาณ" },
        { id: "cold_bolt", name_th: "Cold Bolt", name_en: "Cold Bolt", max: 10, img: "https://placehold.co/50x50?text=Cold", desc_th: "ร่ายคาถาเรียกหอกน้ำแข็งตกลงมาโจมตีเป้าหมายเดี่ยวตามจำนวนเลเวลของสกิล" },
        { id: "frost_diver", name_th: "Frost Diver", name_en: "Frost Diver", max: 10, img: "https://placehold.co/50x50?text=Frost", desc_th: "โจมตีด้วยเวทมนตร์น้ำแข็ง มีโอกาสทำให้เป้าหมายติดสถานะแช่แข็ง (Freeze)" },
        { id: "stone_curse", name_th: "Stone Curse", name_en: "Stone Curse", max: 10, img: "https://placehold.co/50x50?text=Stone", desc_th: "สาปเป้าหมายให้กลายเป็นหิน ทำให้พลังป้องกันลดลงและเปลี่ยนเป็นธาตุดิน" },
        { id: "fire_ball", name_th: "Fire Ball", name_en: "Fire Ball", max: 10, img: "https://placehold.co/50x50?text=FB", desc_th: "ยิงลูกบอลเพลิงระเบิดใส่เป้าหมายและสร้างความเสียหายกระจายรอบๆ" },
        { id: "fire_wall", name_th: "Fire Wall", name_en: "Fire Wall", max: 10, img: "https://placehold.co/50x50?text=FW", desc_th: "สร้างกำแพงไฟบนพื้น สกัดกั้นไม่ให้ศัตรูเดินผ่านและทำความเสียหายต่อเนื่อง" },
        { id: "fire_bolt", name_th: "Fire Bolt", name_en: "Fire Bolt", max: 10, img: "https://placehold.co/50x50?text=Bolt", desc_th: "ร่ายคาถาเรียกหอกเพลิงตกลงมาโจมตีเป้าหมายเดี่ยวอย่างรุนแรง" },
        { id: "lightning_bolt", name_th: "Lightning Bolt", name_en: "Lightning Bolt", max: 10, img: "https://placehold.co/50x50?text=LB", desc_th: "ร่ายคาถาเรียกสายฟ้าฟาดโจมตีเป้าหมายเดี่ยวธาตุลม" },
        { id: "thunder_storm", name_th: "Thunder Storm", name_en: "Thunder Storm", max: 10, img: "https://placehold.co/50x50?text=TS", desc_th: "เรียกพายุสายฟ้าโจมตีเวทมนตร์ธาตุลมเป็นวงกว้างในพื้นที่เป้าหมาย" },
        { id: "divine_protection", name_th: "Divine Protection", name_en: "Divine Protection", max: 10, img: "https://placehold.co/50x50?text=DP", desc_th: "เพิ่มพลังป้องกันกายภาพถาวรเมื่อถูกโจมตีโดยมอนสเตอร์ประเภท Demon และ Undead" },
        { id: "demon_bane", name_th: "Demon Bane", name_en: "Demon Bane", max: 10, img: "https://placehold.co/50x50?text=DB", desc_th: "เพิ่มพลังโจมตีทางกายภาพถาวรต่อมอนสเตอร์ประเภท Demon และ Undead" },
        { id: "ruwach", name_th: "Ruwach", name_en: "Ruwach", max: 1, img: "https://placehold.co/50x50?text=Ruw", desc_th: "เปิดเผยศัตรูที่พรางตัวในระยะรอบตัว และทำความเสียหายธาตุแสงเล็กน้อย" },
        { id: "pneuma", name_th: "Pneuma", name_en: "Pneuma", max: 1, img: "https://placehold.co/50x50?text=Pne", desc_th: "สร้างโล่ล่องหนขนาด 3x3 ช่องบนพื้น บล็อกการโจมตีระยะไกลทุกชนิด 100%" },
        { id: "teleport", name_th: "Teleport", name_en: "Teleport", max: 2, img: "https://placehold.co/50x50?text=Tele", desc_th: "วาร์ปสุ่มตำแหน่งในแผนที่เดียวกัน หรือวาร์ปกลับจุดบันทึกพิกัด" },
        { id: "warp_portal", name_th: "Warp Portal", name_en: "Warp Portal", max: 4, img: "https://placehold.co/50x50?text=Warp", desc_th: "เปิดประตูมิติเพื่อส่งตัวเองและสมาชิกในปาร์ตี้ไปยังพิกัดที่บันทึกไว้" },
        { id: "heal", name_th: "Heal", name_en: "Heal", max: 10, img: "https://placehold.co/50x50?text=Heal", desc_th: "ฟื้นฟูพลังชีวิต (HP) ให้กับเป้าหมาย หรือสร้างความเสียหายธาตุแสงใส่พวก Undead" },
        { id: "increase_agility", name_th: "Increase Agility", name_en: "Increase Agility", max: 10, img: "https://placehold.co/50x50?text=IA", desc_th: "เพิ่มค่า AGI และความเร็วในการเคลื่อนที่ให้กับเป้าหมายชั่วคราว" },
        { id: "decrease_agility", name_th: "Decrease Agility", name_en: "Decrease Agility", max: 10, img: "https://placehold.co/50x50?text=DA", desc_th: "ลดค่า AGI และความเร็วในการเคลื่อนที่ของศัตรูลงชั่วคราว" },
        { id: "aqua_benedicta", name_th: "Aqua Benedicta", name_en: "Aqua Benedicta", max: 1, img: "https://placehold.co/50x50?text=Aqua", desc_th: "สร้างน้ำมนต์ศักดิ์สิทธิ์ (Holy Water) เมื่อยืนอยู่ในพื้นที่ที่มีน้ำ" },
        { id: "signum_crucis", name_th: "Signum Crucis", name_en: "Signum Crucis", max: 10, img: "https://placehold.co/50x50?text=Sig", desc_th: "สวดส่งวิญญาณ ลดพลังป้องกัน (DEF) ของมอนสเตอร์ Undead และ Demon ทั้งหน้าจอ" },
        { id: "angelus", name_th: "Angelus", name_en: "Angelus", max: 10, img: "https://placehold.co/50x50?text=Ang", desc_th: "สวดรับพรอันศักดิ์สิทธิ์ เพิ่มค่าพลังป้องกันกายภาพกลุ่มตามค่า VIT ให้ปาร์ตี้" },
        { id: "blessing", name_th: "Blessing", name_en: "Blessing", max: 10, img: "https://placehold.co/50x50?text=Bles", desc_th: "ประทานพรมหาเทพ เพิ่มค่า STR, INT และ DEX ให้กับเป้าหมายชั่วคราว" },
        { id: "cure", name_th: "Cure", name_en: "Cure", max: 1, img: "https://placehold.co/50x50?text=Cure", desc_th: "รักษาเป้าหมายจากสถานะผิดปกติประเภท ตาบอด (Blind), เป็นอัมพาต (Freeze) และใบ้ (Silence)" },
        { id: "enlarge_weight_limit", name_th: "Enlarge Weight Limit", name_en: "Enlarge Weight Limit", max: 10, img: "https://placehold.co/50x50?text=Weight", desc_th: "เพิ่มขีดจำกัดสูงสุดในการแบกรับน้ำหนักไอเทมของตัวละครถาวร" },
        { id: "discount", name_th: "Discount", name_en: "Discount", max: 10, img: "https://placehold.co/50x50?text=Disc", desc_th: "ช่วยให้ซื้อสินค้าจาก NPC ได้ในราคาประหยัดลงตามเลเวลสกิล" },
        { id: "overcharge", name_th: "Overcharge", name_en: "Overcharge", max: 10, img: "https://placehold.co/50x50?text=Over", desc_th: "ช่วยให้ขายไอเทมขยะให้กับ NPC ได้ในราคาที่สูงขึ้นกว่าปกติ" },
        { id: "pushcart", name_th: "Pushcart", name_en: "Pushcart", max: 10, img: "https://placehold.co/50x50?text=Cart", desc_th: "ปลดล็อกความสามารถในการเช่าและใช้งานรถเข็นเก็บของ และลดโทษความเร็วเคลื่อนที่" },
        { id: "item_appraisal", name_th: "Item Appraisal", name_en: "Item Appraisal", max: 1, img: "https://placehold.co/50x50?text=App", desc_th: "แว่นขยายเคลื่อนที่! ส่องดูคุณสมบัติและระบุไอเทมปริศนา (Magnifier)" },
        { id: "vending", name_th: "Vending", name_en: "Vending", max: 10, img: "https://placehold.co/50x50?text=Vend", desc_th: "เปิดร้านค้าส่วนตัวเพื่อตั้งขายไอเทมให้กับผู้เล่นคนอื่นในแผนที่" },
        { id: "mammonite", name_th: "Mammonite", name_en: "Mammonite", max: 10, img: "https://placehold.co/50x50?text=Mam", desc_th: "วิชาใช้เงินฟาด! โจมตีกายภาพรุนแรงมหาศาลโดยแลกกับการเสียเงิน Zeny ทุกครั้ง" },
        { id: "owls_eye", name_th: "Owl's Eye", name_en: "Owl's Eye", max: 10, img: "https://placehold.co/50x50?text=Owl", desc_th: "เนตรนกฮูก เพิ่มค่าเตตัสความแม่นยำและพลังโจมตีระยะไกล DEX ถาวร" },
        { id: "improve_concentration", name_th: "Improve Concentration", name_en: "Improve Concentration", max: 10, img: "https://placehold.co/50x50?text=Conc", desc_th: "รวบรวมสมาธิ เพิ่มค่าความเร็วเคลื่อนที่และเพิ่มค่าสเตตัส DEX/AGI เป็นเปอร์เซ็นต์" },
        { id: "double_attack", name_th: "Double Attack", name_en: "Double Attack", max: 10, img: "https://placehold.co/50x50?text=Double", desc_th: "มีโอกาสโจมตีปกติเบิ้ล 2 ครั้งซ้อนอัตโนมัติเมื่อสวมใส่อาวุธประเภทมีดสั้น" },
        { id: "improve_dodge", name_th: "Improve Dodge", name_en: "Improve Dodge", max: 10, img: "https://placehold.co/50x50?text=Dodge", desc_th: "เพิ่มค่าการหลบหลีก (FLEE) พื้นฐานให้กับตัวละครอย่างถาวร" },
        { id: "steal", name_th: "Steal", name_en: "Steal", max: 10, img: "https://placehold.co/50x50?text=Steal", desc_th: "วิชาขโมยของ! แอบล้วงกระเป๋าขโมยไอเทมจากมอนสเตอร์ในขณะที่ยังมีชีวิตอยู่" },
        { id: "hiding", name_th: "Hiding", name_en: "Hiding", max: 10, img: "https://placehold.co/50x50?text=Hide", desc_th: "มุดดินพรางตัว หลบหลีกการตรวจจับและการโจมตีทั่วไปของศัตรู" },
        { id: "envenom", name_th: "Envenom", name_en: "Envenom", max: 10, img: "https://placehold.co/50x50?text=Env", desc_th: "แทงโจมตีด้วยพิษ ทำความเสียหายกายภาพธาตุพิษและมีโอกาสทำให้เป้าหมายติดพิษ" },
        { id: "detoxify", name_th: "Detoxify", name_en: "Detoxify", max: 1, img: "https://placehold.co/50x50?text=Detox", desc_th: "ขับพิษออกจากร่างกาย รักษาตัวเองหรือเพื่อนร่วมทีมจากสถานะติดพิษ (Poison)" },
        { id: "mace_mastery", name_th: "Mace Mastery", name_en: "Mace Mastery", max: 10, img: "https://placehold.co/50x50?text=Mace", desc_th: "เพิ่มพลังโจมตีทางกายภาพเมื่อสวมใส่อาวุธประเภทกระบอง (Mace)" },
        { id: "earth_spike", name_th: "Earth Spike", name_en: "Earth Spike", max: 5, img: "https://placehold.co/50x50?text=Earth", desc_th: "เรียกเสาหินพุ่งขึ้นมาจากใต้ดินกระแทกเป้าหมายเดี่ยวสร้างความเสียหายธาตุดิน" },
        { id: "axe_mastery", name_th: "Axe Mastery", name_en: "Axe Mastery", max: 10, img: "https://placehold.co/50x50?text=Axe", desc_th: "เพิ่มพลังโจมตีทางกายภาพเมื่อสวมใส่อาวุธประเภทขวาน (Axe)" },
        { id: "cart_boost", name_th: "Cart Boost", name_en: "Cart Boost", max: 1, img: "https://placehold.co/50x50?text=Boost", desc_th: "เร่งพลังรถเข็น เพิ่มความเร็วในการเคลื่อนที่ของตัวละครขึ้นชั่วคราวอย่างรวดเร็ว" }
    ],
    
    // =========================================================================
    // คอลัมน์ขวา: SUPER NOVICE (EXPANDED) (47 สกิล)
    // =========================================================================
    class2: [
        { id: "impositio_manus", name_th: "Impositio Manus", name_en: "Impositio Manus", max: 5, img: "https://placehold.co/50x50?text=Impo", desc_th: "บัฟศักดิ์สิทธิ์เพิ่มพลังโจมตี (ATK) ของอาวุธที่เป้าหมายสวมใส่ชั่วคราว" },
        { id: "aspersio", name_th: "Aspersio", name_en: "Aspersio", max: 5, img: "https://placehold.co/50x50?text=Asper", desc_th: "ใช้น้ำมนต์ชโลมอาวุธ เปลี่ยนพลังโจมตีกายภาพของเป้าหมายให้กลายเป็นธาตุศักดิ์สิทธิ์" },
        { id: "sanctuary", name_th: "Sanctuary", name_en: "Sanctuary", max: 10, img: "https://placehold.co/50x50?text=Sanc", desc_th: "กางอาณาเขตมนต์รักษากลุ่มบนพื้น ฟื้นฟู HP คนเหยียบ และผลักทำร้ายพวกผีดิบ" },
        { id: "status_recovery", name_th: "Status Recovery", name_en: "Status Recovery", max: 1, img: "https://placehold.co/50x50?text=Stat", desc_th: "คลายคำสาป ฟื้นฟูเป้าหมายจากสถานะผิดปกติ แช่แข็ง มึนงง หรือหลับลึก" },
        { id: "magnificat", name_th: "Magnificat", name_en: "Magnificat", max: 5, img: "https://placehold.co/50x50?text=Magni", desc_th: "สวดมนต์สรรเสริญ เร่งความเร็วการฟื้นฟูค่า HP และ SP ของปาร์ตี้ขึ้นเป็น 2 เท่า" },
        { id: "gloria", name_th: "Gloria", name_en: "Gloria", max: 5, img: "https://placehold.co/50x50?text=Glo", desc_th: "เสียงเพลงแห่งความรุ่งโรจน์ บัฟเพิ่มค่าโชคดี LUK +30 ให้ปาร์ตี้ทั้งหมดชั่วคราว" },
        { id: "fire_pillar", name_th: "Fire Pillar", name_en: "Fire Pillar", max: 10, img: "https://placehold.co/50x50?text=FP", desc_th: "กับดักเสาไฟบนพื้น ระเบิดทำดาเมจเวทไฟรุนแรงใส่ศัตรูที่เดินมาเหยียบโดยไม่คิดค่า MDEF" },
        { id: "sightrasher", name_th: "Sightrasher", name_en: "Sightrasher", max: 10, img: "https://placehold.co/50x50?text=SightR", desc_th: "ระเบิดลูกไฟวิญญาณจากสกิล Sight กระจายออกไปรอบตัวทุกทิศทางทำดาเมจไฟกลุ่ม" },
        { id: "meteor_storm", name_th: "Meteor Storm", name_en: "Meteor Storm", max: 10, img: "https://placehold.co/50x50?text=MS", desc_th: "มหาเวทอัญเชิญฝนดาวตกกระหน่ำโจมตีพื้นที่วงกว้าง มีโอกาสทำให้ศัตรูติดมึนงงกลุ่ม" },
        { id: "jupitel_thunder", name_th: "Jupitel Thunder", name_en: "Jupitel Thunder", max: 10, img: "https://placehold.co/50x50?text=JT", desc_th: "ยิงก้อนพลังงานสายฟ้าอัดกระแทกศัตรู ทำดาเมจลมถี่ๆ พร้อมผลักให้กระเด็นถอยหลัง" },
        { id: "lord_of_vermilion", name_th: "Lord of Vermilion", name_en: "Lord of Vermilion", max: 10, img: "https://placehold.co/50x50?text=LoV", desc_th: "มหาเวทพายุอสนีบาตสาดสายฟ้าฟาดถล่มพื้นที่ขนาดใหญ่ทำความเสียหายธาตุลมรุนแรง" },
        { id: "water_ball", name_th: "Water Ball", name_en: "Water Ball", max: 5, img: "https://placehold.co/50x50?text=WB", desc_th: "สูบน้ำจากพื้นยิงเป็นกระสุนวารีกระหน่ำแทงใส่เป้าหมายอย่างบ้าคลั่งดาเมจสูงมาก" },
        { id: "ice_wall", name_th: "Ice Wall", name_en: "Ice Wall", max: 10, img: "https://placehold.co/50x50?text=IceW", desc_th: "สร้างกำแพงน้ำแข็งหนาทึบบนพื้นเพื่อปิดกั้นขวางทางเดินหรือขังมอนสเตอร์ไว้" },
        { id: "frost_nova", name_th: "Frost Nova", name_en: "Frost Nova", max: 10, img: "https://placehold.co/50x50?text=FrostN", desc_th: "ระเบิดไอเย็นรอบตัวทำความเสียหายธาตุน้ำแก่ศัตรูทั้งหมดและมีโอกาสแช่แข็งอย่างรวดเร็ว" },
        { id: "storm_gust", name_th: "Storm Gust", name_en: "Storm Gust", max: 10, img: "https://placehold.co/50x50?text=SG", desc_th: "มหาเวทพายุน้ำแข็งคะนอง โจมตีกลุ่มเป็นวงกว้าง ศัตรูที่โดนครบ 3 ครั้งจะโดนแช่แข็งทันที" },
        { id: "heavens_drive", name_th: "Heaven's Drive", name_en: "Heaven's Drive", max: 5, img: "https://placehold.co/50x50?text=HD", desc_th: "ระเบิดแผ่นดินพุ่งทะยานแทงทะลวงพื้นโจมตีศัตรูเป็นกลุ่มธาตุดิน" },
        { id: "quagmire", name_th: "Quagmire", name_en: "Quagmire", max: 5, img: "https://placehold.co/50x50?text=Quag", desc_th: "สร้างหนองน้ำโคลนดูด ลดความเร็วการเคลื่อนที่และหักค่าสเตตัส AGI/DEX ของศัตรูลงครึ่งหนึ่ง" },
        { id: "sense", name_th: "Sense", name_en: "Sense", max: 1, img: "https://placehold.co/50x50?text=Sense", desc_th: "ส่องดูข้อมูลอย่างละเอียดของมอนสเตอร์ ทั้งค่า HP, สเตตัส, ธาตุ และประเภทของมัน" },
        { id: "hilt_binding", name_th: "Hilt Binding", name_en: "Hilt Binding", max: 1, img: "https://placehold.co/50x50?text=HiltB", desc_th: "ศาสตร์การพันด้ามอาวุธ เพิ่มพลังโจมตี ATK และช่วยป้องกันไม่ให้อาวุธหลุดมือชั่วคราว" },
        { id: "weaponry_research", name_th: "Weaponry Research", name_en: "Weaponry Research", max: 10, img: "https://placehold.co/50x50?text=WeapR", desc_th: "วิจัยอาวุธขั้นสูง เพิ่มค่าความแม่นยำ HIT และเพิ่มพลังโจมตี ATK ถาวรโดยไม่สนพลังป้องกัน" },
        { id: "repair_weapon", name_th: "Repair Weapon", name_en: "Repair Weapon", max: 1, img: "https://placehold.co/50x50?text=RepW", desc_th: "ช่างซ่อมสัญจร! สามารถซ่อมแซมอาวุธและชุดเกราะที่เสียหายพังทลายได้ทุกที่ทุกเวลา" },
        { id: "skid_trap", name_th: "Skid Trap", name_en: "Skid Trap", max: 5, img: "https://placehold.co/50x50?text=Skid", desc_th: "วางกับดักเปลือกกล้วยบนพื้น ศัตรูที่มาเหยียบจะลื่นไถลกระเด็นไปตามทิศทาง" },
        { id: "land_mine", name_th: "Land Mine", name_en: "Land Mine", max: 5, img: "https://placehold.co/50x50?text=Mine", desc_th: "วางระเบิดกับดักใต้พื้นดิน ระเบิดทำความเสียหายกายภาพธาตุดินรุนแรงใส่คนที่เหยียบ" },
        { id: "beast_bane", name_th: "Beast Bane", name_en: "Beast Bane", max: 10, img: "https://placehold.co/50x50?text=Beast", desc_th: "เพิ่มพลังโจมตีทางกายภาพอย่างรุนแรงต่อมอนสเตอร์ประเภทสัตว์ (Animal) และแมลง (Insect)" },
        { id: "enchant_poison", name_th: "Enchant Poison", name_en: "Enchant Poison", max: 10, img: "https://placehold.co/50x50?text=EncP", desc_th: "เคลือบพิษร้ายลงบนอาวุธ เปลี่ยนพลังโจมตีปกติให้เป็นธาตุพิษ และมีโอกาสทำให้ศัตรูติดพิษ" },
        { id: "poison_react", name_th: "Poison React", name_en: "Poison React", max: 10, img: "https://placehold.co/50x50?text=PReact", desc_th: "บัฟสวนกลับพิษ เมื่อโดนโจมตีด้วยธาตุพิษจะทำการสวนกลับอัตโนมัติด้วยความรุนแรง" },
        { id: "venom_dust", name_th: "Venom Dust", name_en: "Venom Dust", max: 10, img: "https://placehold.co/50x50?text=VDust", desc_th: "สาดผงพิษสร้างพื้นที่หมอกพิษบนพื้น ศัตรูทุกคนที่เดินผ่านจะติดสถานะติดพิษทันที" },
        { id: "venom_splasher", name_th: "Venom Splasher", name_en: "Venom Splasher", max: 10, img: "https://placehold.co/50x50?text=VSplash", desc_th: "ฝังระเบิดพิษลงบนตัวศัตรูที่ติดพิษอยู่เพื่อระเบิดทำดาเมจกลุ่มรอบตัวเป้าหมายรุนแรง" },
        { id: "snatcher", name_th: "Snatcher", name_en: "Snatcher", max: 10, img: "https://placehold.co/50x50?text=Snatch", desc_th: "ขโมยอัตโนมัติ! มีโอกาสสุ่มขโมยไอเทมจากมอนสเตอร์ในขณะโจมตีกายภาพปกติ" },
        { id: "back_stab", name_th: "Back Stab", name_en: "Back Stab", max: 10, img: "https://placehold.co/50x50?text=BStab", desc_th: "ลอบแทงข้างหลัง! โจมตีกายภาพใส่เป้าหมายจากด้านหลังแบบไร้การหลบหลีกและทำดาเมจแรงทวีคูณ" },
        { id: "tunnel_drive", name_th: "Tunnel Drive", name_en: "Tunnel Drive", max: 5, img: "https://placehold.co/50x50?text=Tunnel", desc_th: "วิชามุดดินเคลื่อนที่ อนุญาตให้ขยับเคลื่อนที่ไปมาได้ในขณะที่ยังอยู่ในสถานะมุดดิน Hiding" },
        { id: "raid", name_th: "Raid", name_en: "Raid", max: 5, img: "https://placehold.co/50x50?text=Raid", desc_th: "โจมตีฉับพลัน! โผล่ขึ้นมาจากดินทำดาเมจกายภาพรอบตัวพร้อมทำให้ศัตรูติดสถานะมืดมนและมึนงง" },
        { id: "faith", name_th: "Faith", name_en: "Faith", max: 10, img: "https://placehold.co/50x50?text=Faith", desc_th: "หลักศรัทธาอันแรงกล้า เพิ่มพลังชีวิต Max HP สูงสุด และต้านทานความเสียหายธาตุศักดิ์สิทธิ์" },
        { id: "auto_guard", name_th: "Auto Guard", name_en: "Auto Guard", max: 10, img: "https://placehold.co/50x50?text=AGuard", desc_th: "ตั้งการ์ดโล่อัตโนมัติ มีโอกาสบล็อกการโจมตีกายภาพทุกชนิดให้ไร้ผล (ต้องสวมโล่)" },
        { id: "shield_charge", name_th: "Shield Charge", name_en: "Shield Charge", max: 5, img: "https://placehold.co/50x50?text=SCharge", desc_th: "ใช้โล่กระแทกเป้าหมายเดี่ยวอย่างรุนแรง ผลักให้กระเด็นถอยหลังและมีโอกาสติดมึนงง" },
        { id: "shield_boomerang", name_th: "Shield Boomerang", name_en: "Shield Boomerang", max: 5, img: "https://placehold.co/50x50?text=SBoom", desc_th: "ขว้างโล่บินออกไปโจมตีเป้าหมายระยะไกล ดาเมจความรุนแรงขึ้นอยู่กับน้ำหนักและพลังตีบวกของโล่" },
        { id: "holy_cross", name_th: "Holy Cross", name_en: "Holy Cross", max: 10, img: "https://placehold.co/50x50?text=HCross", desc_th: "กางเขนศักดิ์สิทธิ์ โจมตีกายภาพธาตุแสงสองครั้งซ้อน มีโอกาสทำให้เป้าหมายติดสถานะตาบอด" },
        { id: "iron_hand", name_th: "Iron Hand", name_en: "Iron Hand", max: 10, img: "https://placehold.co/50x50?text=IronH", desc_th: "วิชาหมัดเหล็ก เพิ่มพลังโจมตีทางกายภาพถาวรเมื่อต่อสู้ด้วยมือเปล่า (ไม่ใส่อาวุธ)" },
        { id: "call_spirits", name_th: "Call Spirits", name_en: "Call Spirits", max: 5, img: "https://placehold.co/50x50?text=CallS", desc_th: "รวบรวมลมปราณเรียกบอลจิตวิญญาณมาลอยรอบตัวเพื่อใช้เป็นวัตถุดิบในการออกท่าโจมตีขั้นสูง" },
        { id: "absorb_spirits", name_th: "Absorb Spirits", name_en: "Absorb Spirits", max: 1, img: "https://placehold.co/50x50?text=AbsS", desc_th: "ดูดซับลูกบอลจิตวิญญาณเพื่อฟื้นฟูค่ามานา SP กลับคืนมาให้แก่ตนเอง" },
        { id: "dodge", name_th: "Dodge", name_en: "Dodge", max: 10, img: "https://placehold.co/50x50?text=Dodge2", desc_th: "เพิ่มค่าการหลบหลีก (FLEE) และเพิ่มโอกาสหลบหลีกการโจมตีทางกายภาพอย่างสมบูรณ์ถาวร" },
        { id: "explosion_spirits", name_th: "Explosion Spirits", name_en: "Explosion Spirits", max: 5, img: "https://placehold.co/50x50?text=ExpS", desc_th: "ระเบิดพลังปราณเข้าสู่สถานะ Fury เพิ่มอัตราการติดคริติคอลอย่างมหาศาลชั่วขณะ" },
        { id: "magic_crasher", name_th: "Magic Crasher", name_en: "Magic Crasher", max: 1, img: "https://placehold.co/50x50?text=MCrash", desc_th: "ใช้พลังเวทมนตร์ MATK มาแปลงเป็นดาเมจพุ่งโจมตีกายภาพใส่เป้าหมายเดี่ยวระยะไกล" },
        { id: "dangerous_soul_collect", name_th: "Dangerous Soul Collect", name_en: "Dangerous Soul Collect", max: 1, img: "https://placehold.co/50x50?text=DSColl", desc_th: "รวบรวมลมปราณขั้นสุดยอด เรียกบอลจิตวิญญาณออกมาพร้อมกันสูงสุด 5 ลูกทันทีในครั้งเดียว" },
        { id: "break_through", name_th: "Break Through", name_en: "Break Through", max: 5, img: "https://placehold.co/50x50?text=BreakT", desc_th: "ทลายขีดจำกัดพลังกาย เพิ่มค่าสเตตัส ATK, MaxHP, MaxSP และความเร็วโจมตีอย่างมากแลกกับการลด HP ต่อเนื่อง" },
        { id: "help_angel", name_th: "Help Angel!", name_en: "Help Angel!", max: 1, img: "https://placehold.co/50x50?text=Angel", desc_th: "ตะโกนเรียกนางฟ้าลงมาช่วยอวยพร ฟื้นฟูค่าพลังชีวิตและมานาทั้งหมดทันทีในยามวิกฤต" },
        { id: "transcendence", name_th: "Transcendence", name_en: "Transcendence", max: 5, img: "https://placehold.co/50x50?text=Trans", desc_th: "สภาวะก้าวข้ามขีดจำกัด เพิ่มความต้านทานสถานะผิดปกติและเพิ่มประสิทธิภาพของสกิลซูเปอร์โนวิซทั้งหมด" }
    ],

    // =========================================================================
    // ระบบ PRESETS ตัวอย่างแนวทางการอัปสกิล (Skill Guide Presets)
    // =========================================================================
    presets: [
        {
            name: "สายบู้กายภาพคริทุบรถเข็น (Physical Melee Build)",
            levels: {
                sword_mastery: 10, increase_hp_recovery: 10, bash: 10, magnum_break: 10,
                enlarge_weight_limit: 5, pushcart: 10, cart_boost: 1, double_attack: 10, improve_dodge: 10,
                hilt_binding: 1, weaponry_research: 10, faith: 10, auto_guard: 10,
                iron_hand: 10, call_spirits: 5, explosion_spirits: 5, break_through: 5, transcendence: 5
            }
        },
        {
            name: "สายมหาเวททำลายล้างสี่ธาตุ (Grand Mage Spellcaster Build)",
            levels: {
                increase_sp_recovery: 10, sight: 1, safety_wall: 10,
                fire_bolt: 10, cold_bolt: 10, lightning_bolt: 10, thunder_storm: 10,
                meteor_storm: 10, lord_of_vermilion: 10, storm_gust: 10, quagmire: 5,
                magic_crasher: 1, help_angel: 1, transcendence: 5
            }
        },
        {
            name: "สายซัพพอร์ตอวยพรปาร์ตี้ (Full Support / Buff Build)",
            levels: {
                divine_protection: 10, heal: 10, increase_agility: 10, blessing: 10, angelus: 10,
                sanctuary: 10, magnificat: 5, gloria: 5, status_recovery: 1, pneuma: 1,
                discount: 10, overcharge: 10, vending: 10, help_angel: 1
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};