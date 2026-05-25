const ninja_kagerou_data = {
    title_c1: "NINJA",
    title_c2: "KAGEROU", // หมายเหตุ: สามารถใช้ร่วมกับ Oboro ได้เนื่องจากโครงสร้างผังสกิลคล้ายกัน
    max_c1_points: 69,
    max_c23_points: 59,

    // =========================================================================
    // CLASS 1: NINJA (สกิลแน่นๆ ครบทั้งสายปา สายกายภาพ และสายเวทมนตร์)
    // =========================================================================
    class1: [
        // --- สายปาอาวุธลับ & กายภาพพื้นฐาน ---
        { id: "throwing_mastery", name_th: "Throwing Mastery", name_en: "Throwing Mastery", max: 10, img: "images/ninja/throwing_mastery.png", desc_th: "คำอธิบาย: เพิ่มพลังโจมตีให้กับอาวุธประเภทขว้างปาทั้งหมดอย่างถาวร" },
        { id: "throw_shuriken", name_th: "Throw Shuriken", name_en: "Throw Shuriken", max: 10, img: "images/ninja/throw_shuriken.png", desc_th: "คำอธิบาย: ขว้างดาวกระจาย (Shuriken) โจมตีเป้าหมายระยะไกลอย่างรวดเร็ว", req: { throwing_mastery: 1 } },
        { id: "throw_kunai", name_th: "Throw Kunai", name_en: "Throw Kunai", max: 5, img: "images/ninja/throw_kunai.png", desc_th: "คำอธิบาย: ปามีดบิน (Kunai) โจมตีสร้างความเสียหายทางกายภาพ 3 ครั้งซ้อนตามธาตุของมีดบิน", req: { throw_shuriken: 5 } },
        { id: "throw_huuma_shuriken", name_th: "Throw Huuma Shuriken", name_en: "Throw Huuma Shuriken", max: 5, img: "images/ninja/throw_huuma_shuriken.png", desc_th: "คำอธิบาย: ขว้างดาวกระจายยักษ์ฟักทองโจมตีเป้าหมายและพื้นที่โดยรอบสร้างความเสียหายรุนแรง", req: { throw_kunai: 5 } },
        { id: "throw_zeny", name_th: "Throw Zeny", name_en: "Throw Zeny", max: 10, img: "images/ninja/throw_zeny.png", desc_th: "คำอธิบาย: สกิลปาเงิน! ใช้เงิน Zeny ขว้างโจมตีศัตรูโดยไม่สนค่าพลังป้องกัน (DEF)", req: { throw_huuma_shuriken: 5 } },

        // --- สายหลบหลีก พรางตัว และจู่โจมเงา ---
        { id: "flip_tatami", name_th: "Flip Tatami", name_en: "Flip Tatami", max: 5, img: "images/ninja/flip_tatami.png", desc_th: "คำอธิบาย: ตวัดสาดเสื่อทาทามิขึ้นมาผลักศัตรูโดยรอบ และช่วยบล็อกการโจมตีระยะไกลชั่วขณะ" },
        { id: "haze_slasher", name_th: "Haze Slasher", name_en: "Haze Slasher", max: 10, img: "images/ninja/haze_slasher.png", desc_th: "คำอธิบาย: ฟันโจมตีพร้อมพรางตัวเข้าสู่สถานะซ่อนเงา (Hide)", req: { flip_tatami: 1 } },
        { id: "shadow_leap", name_th: "Shadow Leap", name_en: "Shadow Leap", max: 5, img: "images/ninja/shadow_leap.png", desc_th: "คำอธิบาย: กระโดดข้ามเงาเคลื่อนที่ไปยังพื้นที่เป้าหมายทันที (ใช้ได้เฉพาะตอนซ่อนเงา)", req: { haze_slasher: 5 } },
        { id: "shadow_slash", name_th: "Shadow Slash", name_en: "Shadow Slash", max: 5, img: "images/ninja/shadow_slash.png", desc_th: "คำอธิบาย: พุ่งเข้าฟันจากความมืดสร้างความเสียหายรุนแรงจากระยะไกล (ใช้ได้เฉพาะตอนซ่อนเงา)", req: { shadow_leap: 3 } },
        { id: "cicada_skin_shed", name_th: "Cicada Skin Shed", name_en: "Cicada Skin Shed", max: 5, img: "images/ninja/cicada_skin_shed.png", desc_th: "คำอธิบาย: สุดยอดวิชานินจา! ลอกคราบหลบหลีกการโจมตีกายภาพโดยอัตโนมัติพร้อมกระโดดถอยหลังถีบตัวหนี", req: { flip_tatami: 4 } },
        { id: "mirror_image", name_th: "Mirror Image", name_en: "Mirror Image", max: 10, img: "images/ninja/mirror_image.png", desc_th: "คำอธิบาย: วิชาแยกร่างสร้างหุ่นเงาขึ้นมาช่วยซับรับความเสียหายแทนตัวจริงได้หลายครั้ง", req: { cicada_skin_shed: 4, shadow_slash: 4 } },
        { id: "ninja_mastery", name_th: "Ninja Mastery", name_en: "Ninja Mastery", max: 10, img: "images/ninja/ninja_mastery.png", desc_th: "คำอธิบาย: สกิลพาสซีฟฟื้นฟูค่ามานา SP อัตโนมัติในขณะเคลื่อนที่หรือต่อสู้" },

        // --- สายคาถาเวทมนตร์นินจา (เพลิง / วารี / วายุ) ---
        { id: "flaming_petals", name_th: "Flaming Petals", name_en: "Flaming Petals", max: 10, img: "images/ninja/flaming_petals.png", desc_th: "คำอธิบาย: ร่ายคาถาเรียกกลีบดอกไม้เพลิงยิงโจมตีเป้าหมายเดี่ยวธาตุไฟ (คล้ายเวท Fire Bolt)", req: { ninja_mastery: 1 } },
        { id: "blaze_shield", name_th: "Blaze Shield", name_en: "Blaze Shield", max: 10, img: "images/ninja/blaze_shield.png", desc_th: "คำอธิบาย: กางกำแพงไฟล้อมรอบตัวนินจา ทำดาเมจไฟถี่ๆ และสกัดไม่ให้มอนสเตอร์เข้าใกล้", req: { flaming_petals: 5 } },
        { id: "exploding_dragon", name_th: "Exploding Dragon", name_en: "Exploding Dragon", max: 5, img: "images/ninja/exploding_dragon.png", desc_th: "คำอธิบาย: อัญเชิญมังกรไฟระเบิดทำลายล้างเป้าหมายและพื้นที่โดยรอบเป็นวงกว้าง", req: { blaze_shield: 7 } },
        { id: "freezing_spear", name_th: "Freezing Spear", name_en: "Freezing Spear", max: 10, img: "images/ninja/freezing_spear.png", desc_th: "คำอธิบาย: ยิงหอกน้ำแข็งกระหน่ำแทงเป้าหมายเดี่ยวธาตุน้ำ", req: { ninja_mastery: 1 } },
        { id: "watery_evasion", name_th: "Watery Evasion", name_en: "Watery Evasion", max: 10, img: "images/ninja/watery_evasion.png", desc_th: "คำอธิบาย: สร้างหนองน้ำจำลองบนพื้น ลดความเร็วเคลื่อนที่และค่า DEF ของศัตรูที่เหยียบ", req: { freezing_spear: 5 } },
        { id: "snow_flake_draft", name_th: "Snowflake Draft", name_en: "Snowflake Draft", max: 5, img: "images/ninja/snow_flake_draft.png", desc_th: "คำอธิบาย: เรียกอัญมณีหิมะยักษ์ตกลงมาสร้างความเสียหายธาตุน้ำเป็นกลุ่มและมีโอกาสแช่แข็งศัตรู", req: { watery_evasion: 7 } },
        { id: "wind_blade", name_th: "Wind Blade", name_en: "Wind Blade", max: 10, img: "images/ninja/wind_blade.png", desc_th: "คำอธิบาย: ปล่อยใบมีดสายลมตัดอากาศทำดาเมจเวทธาตุลมระยะไกลรวดเร็ว", req: { ninja_mastery: 1 } },
        { id: "lightning_jolt", name_th: "Lightning Jolt", name_en: "Lightning Jolt", max: 5, img: "images/ninja/lightning_jolt.png", desc_th: "คำอธิบาย: เรียกสายฟ้าผ่าโจมตีพื้นที่รอบตัวเป้าหมาย", req: { wind_blade: 5 } },
        { id: "first_wind", name_th: "First Wind", name_en: "First Wind", max: 5, img: "images/ninja/first_wind.png", desc_th: "คำอธิบาย: ปล่อยคลื่นพายุหมุนกวาดไปข้างหน้าทำความเสียหายธาตุลมเป็นแนวยาว", req: { lightning_jolt: 5 } },

        // --- สกิลบัฟและท่าไม้ตาย ---
        { id: "ninja_aura", name_th: "Ninja Aura", name_en: "Ninja Aura", max: 5, img: "images/ninja/ninja_aura.png", desc_th: "คำอธิบาย: รวบรวมสมาธิระเบิดออร่านินจา เพิ่มค่าสเตตัส INT และ STR ชั่วคราว และเป็นเงื่อนไขในการใช้ท่าไม้ตาย", req: { ninja_mastery: 5 } },
        { id: "killing_strike", name_th: "Killing Strike", name_en: "Killing Strike", max: 10, img: "images/ninja/killing_strike.png", desc_th: "คำอธิบาย: ท่าไม้ตายสุดท้าย! พุ่งเข้าโจมตีแลกชีวิต ปล่อยพลังโจมตีกายภาพรุนแรงตามปริมาณ HP ที่เหลืออยู่ของตนเอง", req: { ninja_aura: 1, shadow_slash: 5 } }
    ],

    // =========================================================================
    // CLASS 2: KAGEROU (คลาสอัปเกรด วิชาหุ่นเชิด คาถาอาคม และบัฟเสริมพลังเงา)
    // =========================================================================
    class2: [
        { id: "shadow_hiding", name_th: "Shadow Hiding", name_en: "Shadow Hiding", max: 1, img: "images/kagerou/shadow_hiding.png", desc_th: "คำอธิบาย: วิชาซ่อนเงาขั้นสูง หลบซ่อนตัวจากสายตาของศัตรูอย่างสมบูรณ์แบบ" },
        { id: "righthand_mastery", name_th: "Right-Hand Mastery", name_en: "Right-Hand Mastery", max: 5, img: "images/kagerou/righthand_mastery.png", desc_th: "คำอธิบาย: เพิ่มประสิทธิภาพของพลังโจมตีของอาวุธที่สวมใส่ในมือขวาเมื่อเล่นสายถืออาวุธคู่" },
        { id: "lefthand_mastery", name_th: "Left-Hand Mastery", name_en: "Left-Hand Mastery", max: 5, img: "images/kagerou/lefthand_mastery.png", desc_th: "คำอธิบาย: เพิ่มประสิทธิภาพของพลังโจมตีของอาวุธที่สวมใส่ในมือซ้ายเมื่อเล่นสายถืออาวุธคู่", req: { righthand_mastery: 3 } },
        { id: "cross_slash", name_th: "Cross Slash", name_en: "Cross Slash", max: 10, img: "images/kagerou/cross_slash.png", desc_th: "คำอธิบาย: ไขว้ดาบฟันเป็นรูปกากบาทสร้างรอยแผลทำความเสียหายทางกายภาพระยะไกลอย่างรุนแรงศัตรูเดี่ยว" },
        { id: "kunai_explosion", name_th: "Kunai Explosion", name_en: "Kunai Explosion", max: 5, img: "images/kagerou/kunai_explosion.png", desc_th: "คำอธิบาย: ปามีดบินติดระเบิดใส่เป้าหมาย ดาเมจจะระเบิดกระจายรอบๆ ตัวเป้าหมายสร้างความเสียหายเป็นกลุ่ม" },
        { id: "kunai_splash", name_th: "Kunai Splash", name_en: "Kunai Splash", max: 5, img: "images/kagerou/kunai_splash.png", desc_th: "คำอธิบาย: ซัดมีดบินกระจายออกรอบตัวทำความเสียหายกายภาพแก่ศัตรูทั้งหมดในระยะ" },
        { id: "swirling_petal", name_th: "Swirling Petal", name_en: "Swirling Petal", max: 10, img: "images/kagerou/swirling_petal.png", desc_th: "คำอธิบาย: หมุนควงดาวกระจายยักษ์สับศัตรูรอบตัวเป็นวงกว้าง ดาเมจแรงตามค่าสเตตัส STR และ DEX" },
        { id: "makibishi", name_th: "Makibishi", name_en: "Makibishi", max: 5, img: "images/kagerou/makibishi.png", desc_th: "คำอธิบาย: โปรยขวากหนามนินจาลงบนพื้น ศัตรูที่เดินมาเหยียบจะหยุดชะงักและติดสถานะ Stun" },
        { id: "pure_soul", name_th: "Pure Soul", name_en: "Pure Soul", max: 5, img: "images/kagerou/pure_soul.png", desc_th: "คำอธิบาย: เข้าสู่สมาธิขั้นสุดยอดเพื่อเร่งอัตราการฟื้นฟู HP และ SP อย่างรวดเร็วมหาศาลแลกกับการลดค่าพลังป้องกันลง" },
        { id: "illusion_shadow", name_th: "Illusion - Shadow", name_en: "Illusion - Shadow", max: 5, img: "images/kagerou/illusion_shadow.png", desc_th: "คำอธิบาย: วิชาภาพลวงตาเงา สร้างร่างปลอมขึ้นมาดึงดูดความสนใจและรับดาเมจแทน" },
        { id: "illusion_shock", name_th: "Illusion - Shock", name_en: "Illusion - Shock", max: 5, img: "images/kagerou/illusion_shock.png", desc_th: "คำอธิบาย: คาถาลวงตาช็อก สลับค่าพลังโจมตีและพลังป้องกันของเป้าหมายเพื่อสร้างความปั่นป่วน" },
        { id: "illusion_death", name_th: "Illusion - Death", name_en: "Illusion - Death", max: 5, img: "images/kagerou/illusion_death.png", desc_th: "คำอธิบาย: คาถาแห่งความตาย ส่งผลด้านลบต่อสเตตัสและการฟื้นฟูพลังชีวิตของเป้าหมายอย่างรุนแรง" },
        
        // --- หมวดอัญเชิญยันต์ธาตุ (Elemental Charms) ---
        { id: "fire_charm", name_th: "Fire Charm", name_en: "Fire Charm", max: 1, img: "images/kagerou/fire_charm.png", desc_th: "คำอธิบาย: อัญเชิญยันต์ธาตุไฟ ช่วยเพิ่มพลังโจมตีของสกิลนินจาธาตุไฟ และเปลี่ยนการโจมตีปกติให้เป็นธาตุไฟ" },
        { id: "ice_charm", name_th: "Ice Charm", name_en: "Ice Charm", max: 1, img: "images/kagerou/ice_charm.png", desc_th: "คำอธิบาย: อัญเชิญยันต์ธาตุน้ำ ช่วยเพิ่มพลังโจมตีของสกิลนินจาธาตุน้ำ และเปลี่ยนการโจมตีปกติให้เป็นธาตุน้ำ" },
        { id: "wind_charm", name_th: "Wind Charm", name_en: "Wind Charm", max: 1, img: "images/kagerou/wind_charm.png", desc_th: "คำอธิบาย: อัญเชิญยันต์ธาตุลม ช่วยเพิ่มพลังโจมตีของสกิลนินจาธาตุลม และเปลี่ยนการโจมตีปกติให้เป็นธาตุลม" },
        { id: "earth_charm", name_th: "Earth Charm", name_en: "Earth Charm", max: 1, img: "images/kagerou/earth_charm.png", desc_th: "คำอธิบาย: อัญเชิญยันต์ธาตุดิน ช่วยเพิ่มพลังโจมตีทางกายภาพและเพิ่มพลังป้องกัน DEF ของตัวนินจา" },
        
        // --- หมวดควบคุมและปลดปล่อยอาคม ---
        { id: "release_ninja_spell", name_th: "Release Ninja Spell", name_en: "Release Ninja Spell", max: 1, img: "images/kagerou/release_ninja_spell.png", desc_th: "คำอธิบาย: ปลดปล่อยพลังของยันต์ธาตุที่อัญเชิญไว้ทั้งหมด ระเบิดใส่เป้าหมายทันที" },
        { id: "cast_ninja_spell", name_th: "Cast Ninja Spell", name_en: "Cast Ninja Spell", max: 5, img: "images/kagerou/cast_ninja_spell.png", desc_th: "คำอธิบาย: เปิดใช้งานค่ายกลคาถานินจาลงบนพื้นเพื่อส่งผลบัฟพิเศษตามธาตุของยันต์ที่ใช้" },
        { id: "illusion_bewitch", name_th: "Illusion - Bewitch", name_en: "Illusion - Bewitch", max: 5, img: "images/kagerou/illusion_bewitch.png", desc_th: "คำอธิบาย: คาถาสะกดจิต ทำให้เป้าหมายสับสนและสลับเปลี่ยนตำแหน่งกับหุ่นเชิดเงา" },
        { id: "shadow_trampling", name_th: "Shadow Trampling", name_en: "Shadow Trampling", max: 5, img: "images/kagerou/shadow_trampling.png", desc_th: "คำอธิบาย: ตรึงเงาศัตรู! เหยียบเงาเป้าหมายทำให้อีกฝ่ายติดสถานะหยุดนิ่งเคลื่อนที่ไม่ได้ชั่วขณะ" },
        { id: "empty_shadow", name_th: "Empty Shadow", name_en: "Empty Shadow", max: 5, img: "images/kagerou/empty_shadow.png", desc_th: "คำอธิบาย: ร่ายมนต์ลบเงา ปลดเอฟเฟกต์สะท้อนความเสียหายและบัฟช่วยเหลือของเป้าหมายออกไป" },
        { id: "shadow_warrior", name_th: "Shadow Warrior", name_en: "Shadow Warrior", max: 5, img: "images/kagerou/shadow_warrior.png", desc_th: "คำอธิบาย: อัญเชิญนักรบเงา บัฟพิเศษทำให้ตัวละครมีโอกาสโจมตีปกติเบิ้ล Double Attack ได้กับอาวุธทุกประเภท" }
    ],

    // =========================================================================
    // แนวทางการเซ็ตสกิลพรีเซ็ต (Presets)
    // =========================================================================
    presets: [
        {
            name: "สายเวทมนตร์คาถามังกรไฟระเบิด (Magic Exploding Dragon Build)",
            levels: {
                ninja_mastery: 10, flaming_petals: 10, blaze_shield: 7, exploding_dragon: 5,
                freezing_spear: 5, watery_evasion: 5, wind_blade: 5, cicada_skin_shed: 5, ninja_aura: 5,
                fire_charm: 1, ice_charm: 1, wind_charm: 1, earth_charm: 1,
                release_ninja_spell: 1, cast_ninja_spell: 5, pure_soul: 5
            }
        },
        {
            name: "สายปาดาวกระจายยักษ์สับรัวๆ (Physical Swirling Petal Build)",
            levels: {
                throwing_mastery: 10, throw_shuriken: 5, throw_kunai: 5, throw_huuma_shuriken: 5,
                flip_tatami: 5, cicada_skin_shed: 5, mirror_image: 10, ninja_mastery: 5, ninja_aura: 5,
                righthand_mastery: 5, lefthand_mastery: 5, swirling_petal: 10, cross_slash: 5, shadow_warrior: 5
            }
        },
        {
            name: "สายมีดคู่จู่โจมพลิ้วไหว (Dual Dagger Shadow Warrior)",
            levels: {
                flip_tatami: 1, haze_slasher: 5, shadow_leap: 3, shadow_slash: 5,
                cicada_skin_shed: 5, mirror_image: 10, ninja_mastery: 5, ninja_aura: 5, killing_strike: 10,
                righthand_mastery: 5, lefthand_mastery: 5, cross_slash: 10, shadow_warrior: 5, shadow_hiding: 1
            }
        },
        {
            name: "รีเซ็ตสกิลทั้งหมด",
            levels: {}
        }
    ]
};