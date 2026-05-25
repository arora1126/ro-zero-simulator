const blacksmith_data = {
    title_c1: "MERCHANT",
    title_c2: "BLACKSMITH",
    title_c3: "WHITESMITH",
    max_c1_points: 49,
    max_c23_points: 69,
    
    // =========================================================================
    // CLASS 1: MERCHANT
    // =========================================================================
    class1: [
        { id: "enlarge_weight", name_th: "Enlarge Weight Limit", name_en: "Enlarge Weight Limit", max: 10, img: "images/merchant/enlarge_weight.png", desc_th: "รูปแบบสกิล: Passive\\nคำอธิบาย: เพิ่มขีดจำกัดน้ำหนักสูงสุดที่ตัวละครสามารถแบกรับได้ถาวร", desc_en: "Skill Type: Passive\\nDescription: Permanently increases the maximum weight capacity." },
        { id: "discount", name_th: "Discount", name_en: "Discount", max: 10, img: "images/merchant/discount.png", desc_th: "รูปแบบสกิล: Passive\\nคำอธิบาย: ซื้อไอเทมจาก NPC ได้ในราคาที่ถูกลงเป็นเปอร์เซ็นต์", desc_en: "Skill Type: Passive\\nDescription: Allows purchasing items from NPCs at a discounted price.", req: { enlarge_weight: 3 } },
        { id: "overcharge", name_th: "Overcharge", name_en: "Overcharge", max: 10, img: "images/merchant/overcharge.png", desc_th: "รูปแบบสกิล: Passive\\nคำอธิบาย: ขายไอเทมให้กับ NPC ได้ในราคาที่สูงขึ้นเป็นเปอร์เซ็นต์", desc_en: "Skill Type: Passive\\nDescription: Allows selling items to NPCs at an increased price.", req: { discount: 3 } },
        { id: "pushcart", name_th: "Pushcart", name_en: "Pushcart / Item Cart", max: 10, img: "images/merchant/pushcart.png", desc_th: "รูปแบบสกิล: Passive\\nคำอธิบาย: ทำให้สามารถเช่ารถเข็นมาใช้งานเพื่อเก็บไอเทมเพิ่มได้ และลดโทษความเร็วการเคลื่อนที่", desc_en: "Skill Type: Passive\\nDescription: Enables the rental of a pushcart and restores normal movement speed.", req: { enlarge_weight: 5 } },
        { id: "vending", name_th: "Vending", name_en: "Vending", max: 10, img: "images/merchant/vending.png", desc_th: "รูปแบบสกิล: Active (ต้องมีรถเข็น)\\nคำอธิบาย: ตั้งร้านค้าเพื่อขายไอเทมให้กับผู้เล่นอื่น เลเวลที่สูงขึ้นจะเพิ่มสล็อตวางของ", desc_en: "Skill Type: Active\\nDescription: Opens a shop to sell items to other players using a cart.", req: { pushcart: 3 } },
        { id: "mammonite", name_th: "Mammonite", name_en: "Mammonite", max: 10, img: "images/merchant/mammonite.png", desc_th: "รูปแบบสกิล: Active (ใช้เงินฟาด)\\nคำอธิบาย: โจมตีเป้าหมายอย่างรุนแรงอย่างมหาศาล โดยต้องแลกกับการเสียเงิน Zeny ทุกครั้งที่ใช้งาน", desc_en: "Skill Type: Active\\nDescription: Deals massive physical damage to a single target at the cost of Zeny per hit." },
        { id: "cart_revolution", name_th: "Cart Revolution", name_en: "Cart Revolution", type: "quest", img: "images/merchant/cart_revolution.png", desc_th: "สกิลเควสต์: ฟาดรถเข็นโจมตีหมู่รอบตัวในระยะ 3x3 ช่อง พร้อมผลักศัตรูให้กระเด็นถอยหลัง", desc_en: "Quest Skill: Swings the cart to deal AoE damage and knockback nearby enemies." },
        { id: "change_cart", name_th: "Change Cart", name_en: "Change Cart", type: "quest", img: "images/merchant/change_cart.png", desc_th: "สกิลเควสต์: เปลี่ยนรูปร่างหน้าตาและดีไซน์ของรถเข็นตามระดับเลเวลของตัวละคร", desc_en: "Quest Skill: Changes the appearance of the equipped pushcart." },
        { id: "loud_exclamation", name_th: "Loud Exclamation", name_en: "Loud Exclamation / Crazy Uproar", type: "quest", img: "images/merchant/loud_exclamation.png", desc_th: "สกิลเควสต์: ตะโกนขู่กรรโชกเพื่อเพิ่มค่า STR ของตนเองชั่วคราว", desc_en: "Quest Skill: Shouts to temporarily boost own STR status." }
    ],
    
    // =========================================================================
    // CLASS 2: BLACKSMITH
    // =========================================================================
    class2: [
        { id: "iron_tempering", name_th: "Iron Tempering", name_en: "Iron Tempering", max: 5, img: "images/blacksmith/iron_tempering.png", desc_th: "คำอธิบาย: เพิ่มโอกาสความสำเร็จในการหลอมหรือผลิตแร่ Iron และ Steel" },
        { id: "steel_tempering", name_th: "Steel Tempering", name_en: "Steel Tempering", max: 5, req: { "iron_tempering": 1 }, img: "images/blacksmith/steel_tempering.png", desc_th: "คำอธิบาย: เพิ่มโอกาสความสำเร็จในการหลอมหรือผลิตแร่ Steel" },
        { id: "enchanted_stone", name_th: "Enchanted Stone Crafting", name_en: "Enchanted Stone Crafting", max: 5, req: { "iron_tempering": 1 }, img: "images/blacksmith/enchanted_stone.png", desc_th: "คำอธิบาย: เพิ่มโอกาสความสำเร็จในการสร้างหินธาตุสำหรับนำไปหลอมอาวุธธาตุ" },
        { id: "research_smith", name_th: "Research Oridecon / Smith Weapon", name_en: "Smith Weapon Mastery", max: 10, req: { "steel_tempering": 1 }, img: "images/blacksmith/smith_weapon.png", desc_th: "คำอธิบาย: เพิ่มอัตราความสำเร็จในการตีบวกอาวุธเลเวล 1-4 ขึ้นอย่างถาวร" },
        { id: "hilt_binding", name_th: "Hilt Binding", name_en: "Hilt Binding", max: 1, img: "images/blacksmith/hilt_binding.png", desc_th: "คำอธิบาย: เพิ่มพลังโจมตี (ATK) +4 ถาวร และขยายระยะเวลาของบัฟอาวุธทั้งหมดออกไปอีก" },
        { id: "weaponry_research", name_th: "Weaponry Research", name_en: "Weaponry Research", max: 10, req: { "hilt_binding": 1 }, img: "images/blacksmith/weaponry_research.png", desc_th: "คำอธิบาย: เพิ่มพลังโจมตี (ATK) และเพิ่มค่าความแม่นยำ (HIT) ให้แก่ตัวละครอย่างมากถาวร" },
        { id: "weapon_perfection", name_th: "Weapon Perfection", name_en: "Weapon Perfection", max: 5, req: { "weaponry_research": 2 }, img: "images/blacksmith/weapon_perfection.png", desc_th: "คำอธิบาย: สกิลบัฟปาร์ตี้สุดเทพ! ยกเลิกบทลงโทษขนาดของมอนสเตอร์ ทำให้อาวุธโจมตี ขนาดเล็ก/กลาง/ใหญ่ ได้แรงเต็ม 100% เสมอ" },
        { id: "over_thrust", name_th: "Over Thrust", name_en: "Over Thrust", max: 5, req: { "weaponry_research": 3 }, img: "images/blacksmith/over_thrust.png", desc_th: "คำอธิบาย: เพิ่มพลังโจมตี (ATK) ของตัวเราและสมาชิกทุกคนในปาร์ตี้ชั่วคราว" },
        { id: "adrenal_rush", name_th: "Adrenaline Rush", name_en: "Adrenaline Rush", max: 5, req: { "weaponry_research": 2 }, img: "images/blacksmith/adrenaline_rush.png", desc_th: "คำอธิบาย: เร่งความเร็วการโจมตี (ASPD) ให้กับตัวเองและปาร์ตี้อย่างมหาศาลเมื่อสวมใส่อาวุธประเภท ขวาน (Axe) หรือกระบอง (Mace)" },
        { id: "maximize_power", name_th: "Maximize Power", name_en: "Maximize Power", max: 5, img: "images/blacksmith/maximize_power.png", desc_th: "คำอธิบาย: บังคับให้อาวุธแสดงผลความเสียหายที่รุนแรงที่สุด (Max Damage) ทุกครั้งที่โจมตี โดยแลกกับการเสียค่า SP อย่างต่อเนื่อง" },
        { id: "skin_tempering", name_th: "Skin Tempering", name_en: "Skin Tempering", max: 5, img: "images/blacksmith/skin_tempering.png", desc_th: "คำอธิบาย: เพิ่มพลังป้องกัน (DEF) และเพิ่มความต้านทานต่อการโจมตีธาตุไฟ" }
    ],
    
    // =========================================================================
    // CLASS 3: WHITESMITH
    // =========================================================================
    class3: [
        { id: "cart_termination", name_th: "Cart Termination", name_en: "Cart Termination", max: 10, req: { "adrenal_rush": 5, "weapon_perfection": 3, "over_thrust": 3 }, img: "images/blacksmith/cart_termination.png", desc_th: "คำอธิบาย: สกิลโจมตีหลักสุดโหด! ควบรถเข็นพุ่งชนกระแทกเป้าหมายเดี่ยวอย่างรุนแรงตามน้ำหนักของในรถเข็น มีโอกาสทำให้ศัตรูติด Stun ทันที (เสียเงิน Zeny)" },
        { id: "maximum_overthrust", name_th: "Maximum Overthrust", name_en: "Maximum Overthrust", max: 5, req: { "over_thrust": 5 }, img: "images/blacksmith/maximum_overthrust.png", desc_th: "คำอธิบาย: บัฟเพิ่มพลังโจมตีทางกายภาพ (ATK) ของตัวเองขึ้นสูงสุดถึง 100% แลกกับการเสีย Zeny" },
        { id: "shatter_weapon", name_th: "Shatter Weapon", name_en: "Shatter Weapon", max: 5, req: { "weaponry_research": 5 }, img: "images/blacksmith/shatter_weapon.png", desc_th: "คำอธิบาย: โจมตีขัดขวางศัตรู มีโอกาสทำลายอาวุธที่ฝ่ายตรงข้ามสวมใส่อยู่ทันที" },
        { id: "melt_down", name_th: "Melt Down", name_en: "Melt Down", max: 10, img: "images/blacksmith/melt_down.png", desc_th: "คำอธิบาย: เมื่อโจมตีกายภาพปกติ จะมีโอกาสทำลายทั้งอาวุธและเสื้อเกราะของศัตรูไปพร้อมๆ กันชั่วขณะ" },
        { id: "weapon_refine", name_th: "Weapon Refine", name_en: "Weapon Refine", max: 10, img: "images/blacksmith/weapon_refine.png", desc_th: "คำอธิบาย: ตีบวกสัญจร! ทำให้สามารถตีบวกอัปเกรดอาวุธได้ทุกที่ทุกเวลาโดยไม่ต้องพึ่งพาเตาตีบวกของ NPC" }
    ],

    // Presets แนะนำสายการเล่น
    presets: [
        {
            name: "สายทุบรถเข็นดาเมจฆาตกร (Cart Termination GVG/PVP)",
            levels: {
                enlarge_weight: 5, pushcart: 10, mammonite: 10,
                hilt_binding: 1, weaponry_research: 10, weapon_perfection: 5, over_thrust: 5, adrenal_rush: 5, maximize_power: 5, skin_tempering: 5,
                cart_termination: 10, maximum_overthrust: 5, melt_down: 4
            }
        },
        {
            name: "สายพ่อค้าสร้างอาวุธ หลอมแร่ตีบวก (Pure Forging / Crafter)",
            levels: {
                enlarge_weight: 10, discount: 5, overcharge: 5, pushcart: 5,
                iron_tempering: 5, steel_tempering: 5, enchanted_stone: 5, research_smith: 10, hilt_binding: 1, weaponry_research: 10,
                weapon_refine: 10
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};