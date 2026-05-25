// ข้อมูลการ์ดแสดงผลบนหน้าแรก
const JOBS_LIST = [
    { id: "swordsman", name: "Swordsman Line", sub: "Swordman → Knight / Lord Knight", img: "images/covers/swordsman.png" },
    { id: "mage", name: "Mage Line", sub: "Mage → Wizard / High Wizard", img: "images/covers/mage.png" },
    { id: "archer", name: "Archer Line", sub: "Archer → Hunter / Sniper", img: "images/covers/archer.png" },
    { id: "acolyte", name: "Acolyte Line", sub: "Acolyte → Priest / High Priest", img: "images/covers/acolyte.png" },
    { id: "merchant", name: "Merchant Line", sub: "Merchant → Blacksmith / Whitesmith", img: "images/covers/merchant.png" },
    { id: "thief", name: "Thief Line", sub: "Thief → Assassin / Assassin Cross", img: "images/covers/thief.png" }
];

const SKILLS_DATABASE = {
    swordsman: typeof swordsman_data !== 'undefined' ? swordsman_data : { title_c1: "SWORDSMAN", title_c2: "KNIGHT", title_c3: "LORD KNIGHT", max_c1_points: 49, max_c23_points: 69, class1: [], class2: [], class3: [] },
    mage: typeof mage_data !== 'undefined' ? mage_data : { title_c1: "MAGE", title_c2: "WIZARD", title_c3: "HIGH WIZARD", max_c1_points: 49, max_c23_points: 69, class1: [], class2: [], class3: [] },
    archer: typeof archer_data !== 'undefined' ? archer_data : { title_c1: "ARCHER", title_c2: "HUNTER", title_c3: "SNIPER", max_c1_points: 49, max_c23_points: 69, class1: [], class2: [], class3: [] },
    acolyte: typeof acolyte_data !== 'undefined' ? acolyte_data : { title_c1: "ACOLYTE", title_c2: "PRIEST", title_c3: "HIGH PRIEST", max_c1_points: 49, max_c23_points: 69, class1: [], class2: [], class3: [] },
    merchant: typeof merchant_data !== 'undefined' ? merchant_data : { title_c1: "MERCHANT", title_c2: "BLACKSMITH", title_c3: "WHITESMITH", max_c1_points: 49, max_c23_points: 69, class1: [], class2: [], class3: [] },
    thief: typeof thief_data !== 'undefined' ? thief_data : { title_c1: "THIEF", title_c2: "ASSASSIN", title_c3: "ASSASSIN CROSS", max_c1_points: 49, max_c23_points: 69, class1: [], class2: [], class3: [] }
};

let currentJobId = "";
let skillLevels = {};
let openDescriptions = {};

// โหลดข้อมูลเริ่มต้นและตั้งค่า Default เป็น Dark Mode
window.onload = function() {
    const savedTheme = localStorage.getItem('theme');
    
    // ปรับให้ Default เป็นโหมดมืด (ถ้ายังไม่เคยบันทึกค่า หรือ บันทึกไว้ว่าเป็น dark ให้เปิดดาร์กโหมด)
    if (savedTheme === 'dark' || savedTheme === null) {
        document.body.classList.add('dark');
        updateThemeIcons(true);
    } else {
        document.body.classList.remove('dark');
        updateThemeIcons(false);
    }

    const grid = document.getElementById('jobs-grid');
    grid.innerHTML = JOBS_LIST.map(job => `
        <div onclick="selectJob('${job.id}')" class="bg-white dark:bg-slate-800 rounded-2xl shadow-md overflow-hidden border border-gray-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition-all transform hover:-translate-y-1 flex flex-col justify-between p-4 h-64">
            <div class="w-full h-36 bg-gray-50 dark:bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
                <img src="${job.img}" alt="${job.name}" class="h-full object-contain" onerror="this.src='https://placehold.co/150x200?text=${job.name}'">
            </div>
            <div class="mt-2">
                <h2 class="text-lg font-bold text-gray-800 dark:text-white">${job.name}</h2>
                <p class="text-xs text-gray-500 dark:text-slate-400">${job.sub}</p>
            </div>
        </div>
    `).join('');
};

function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcons(isDark);
}

function updateThemeIcons(isDark) {
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    if (isDark) {
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    } else {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    }
}

function selectJob(jobId) {
    currentJobId = jobId;
    const jobData = SKILLS_DATABASE[jobId];
    
    skillLevels = {};
    let allSkills = [...(jobData.class1||[]), ...(jobData.class2||[]), ...(jobData.class3||[])];
    allSkills.forEach(s => { if (s.type !== 'quest') skillLevels[s.id] = 0; });
    openDescriptions = {};

    document.getElementById('home-page').classList.add('hidden');
    document.getElementById('simulator-page').classList.remove('hidden');
    
    document.getElementById('txt-c1-name').innerText = jobData.title_c1;
    document.getElementById('txt-c23-name').innerText = `${jobData.title_c2} / ${jobData.title_c3}`;
    document.getElementById('head-c1').innerText = jobData.title_c1;
    document.getElementById('head-c2').innerText = jobData.title_c2;
    document.getElementById('head-c3').innerText = jobData.title_c3;

    renderPresetButtons(jobData);
    renderAllColumns();
}

function goBack() {
    document.getElementById('simulator-page').classList.add('hidden');
    document.getElementById('home-page').classList.remove('hidden');
}

function generateSkillRow(skill) {
    const isEnglish = document.getElementById('chk-english').checked;
    const onlyShowSelected = document.getElementById('chk-selected').checked;
    const currentLvl = skillLevels[skill.id] || 0;

    if (onlyShowSelected && skill.type !== 'quest' && currentLvl === 0) return '';

    let leftPart = '';
    if (skill.type === 'quest') {
        leftPart = `<span class="text-xs font-semibold text-gray-500 dark:text-slate-400 w-14 text-left pl-1">Quest</span>`;
    } else {
        let options = `<option value="0" ${currentLvl === 0 ? 'selected' : ''}>0</option>`;
        for (let i = 1; i <= skill.max; i++) {
            options += `<option value="${i}" ${currentLvl === i ? 'selected' : ''}>${i}</option>`;
        }
        leftPart = `
            <div class="flex items-center space-x-1 w-14" onclick="event.stopPropagation()">
                <select onchange="handleSkillChange('${skill.id}', this.value)" class="bg-white dark:bg-slate-700 text-gray-700 dark:text-slate-100 text-xs font-bold rounded border border-gray-300 dark:border-slate-600 py-0.5 px-1 focus:outline-none focus:border-blue-400 cursor-pointer text-center appearance-none w-7">
                    ${options}
                </select>
                <span class="text-xs text-gray-400 dark:text-slate-400 font-medium">/ ${skill.max}</span>
            </div>
        `;
    }

    let bgClass = 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500';
    if (skill.type !== 'quest' && currentLvl > 0) {
        if (currentLvl === skill.max) {
            bgClass = 'bg-[#bbf7d0] dark:bg-emerald-950/80 border-green-400 dark:border-emerald-600 text-gray-900 dark:text-emerald-100';
        } else {
            bgClass = 'bg-[#dcfce7] dark:bg-emerald-900/40 border-green-300 dark:border-emerald-800 text-gray-900 dark:text-emerald-200';
        }
    }

    const skillName = isEnglish ? skill.name_en : skill.name_th;
    const rawDesc = isEnglish ? skill.desc_en : skill.desc_th;
    const skillDesc = rawDesc ? rawDesc.replace(/\n/g, '<br>') : '';
    const isOpen = openDescriptions[skill.id];

    return `
        <div onclick="toggleDescription('${skill.id}')" class="rounded shadow-sm border transition cursor-pointer select-none ${bgClass}">
            <div class="p-1.5 flex items-center justify-between">
                <div class="flex items-center space-x-3 flex-1 min-w-0">
                    ${leftPart}
                    <img src="${skill.img}" alt="${skillName}" class="w-6 h-6 rounded bg-gray-100 dark:bg-slate-700 flex-shrink-0 object-cover" onerror="this.src='https://placehold.co/50x50?text=Skill'">
                    <span class="text-xs font-medium text-gray-700 dark:text-slate-200 truncate">${skillName}</span>
                </div>
                <div class="text-gray-400 dark:text-slate-400 p-0.5">
                    <svg class="w-4 h-4 transform transition-transform ${isOpen ? 'rotate-180' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </div>
            </div>
            <div class="${isOpen ? '' : 'hidden'} px-3 pb-3 pt-1 text-[11px] text-gray-600 dark:text-slate-300 border-t border-gray-200/50 dark:border-slate-700/50 leading-relaxed bg-white/70 dark:bg-slate-900/70" onclick="event.stopPropagation()">
                ${skillDesc}
            </div>
        </div>
    `;
}

function handleSkillChange(skillId, value) {
    const currentLevel = parseInt(value || 0);
    skillLevels[skillId] = currentLevel;
    
    const jobData = SKILLS_DATABASE[currentJobId];
    let allSkills = [...(jobData.class1||[]), ...(jobData.class2||[]), ...(jobData.class3||[])];

    if (currentLevel > 0) {
        checkAndApplyRequirements(skillId, allSkills);
    }
    renderAllColumns();
}

function checkAndApplyRequirements(skillId, allSkills) {
    let foundSkill = allSkills.find(s => s.id === skillId);
    if (foundSkill && foundSkill.req) {
        for (const [reqId, reqMinLevel] of Object.entries(foundSkill.req)) {
            if ((skillLevels[reqId] || 0) < reqMinLevel) {
                skillLevels[reqId] = reqMinLevel;
                checkAndApplyRequirements(reqId, allSkills);
            }
        }
    }
}

function toggleDescription(skillId) {
    openDescriptions[skillId] = !openDescriptions[skillId];
    renderAllColumns();
}

function renderAllColumns() {
    const jobData = SKILLS_DATABASE[currentJobId];
    if(!jobData) return;

    document.getElementById('col-class1').innerHTML = (jobData.class1||[]).map(s => generateSkillRow(s)).join('');
    document.getElementById('col-class2').innerHTML = (jobData.class2||[]).map(s => generateSkillRow(s)).join('');
    document.getElementById('col-class3').innerHTML = (jobData.class3||[]).map(s => generateSkillRow(s)).join('');
    calculateAllPoints();
}

function calculateAllPoints() {
    const jobData = SKILLS_DATABASE[currentJobId];
    if(!jobData) return;

    let totalC1 = 0;
    (jobData.class1||[]).forEach(s => { if(s.type !== 'quest') totalC1 += skillLevels[s.id] || 0; });

    let totalC23 = 0;
    (jobData.class2||[]).forEach(s => { if(s.type !== 'quest') totalC23 += skillLevels[s.id] || 0; });
    (jobData.class3||[]).forEach(s => { if(s.type !== 'quest') totalC23 += skillLevels[s.id] || 0; });

    updateDisplayColor('c1-display', totalC1, jobData.max_c1_points);
    updateDisplayColor('c23-display', totalC23, jobData.max_c23_points);
}

function updateDisplayColor(elementId, current, max) {
    const elem = document.getElementById(elementId);
    elem.innerText = `${current} / ${max}`;
    if (current > max) {
        elem.className = "text-red-600 dark:text-red-400 font-black ml-1 text-base animate-pulse";
    } else if (current === max) {
        elem.className = "text-green-600 dark:text-emerald-400 font-bold ml-1 text-base";
    } else {
        elem.className = "text-blue-900 dark:text-blue-400 font-bold ml-1";
    }
}

function renderPresetButtons(jobData) {
    const container = document.getElementById('presets-container');
    if (!container) return;
    
    if (!jobData.presets || jobData.presets.length === 0) {
        container.innerHTML = `<span class="text-xs text-gray-400 italic">ไม่มีข้อมูลแนวทางสำหรับอาชีพนี้</span>`;
        return;
    }
    
    container.innerHTML = jobData.presets.map((preset, index) => {
        const isResetBtn = preset.name.includes("รีเซ็ต");
        let btnClass = "";
        
        if (isResetBtn) {
            btnClass = "bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/60 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50";
        } else {
            btnClass = "bg-gray-100 dark:bg-slate-700/60 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-blue-400 border border-gray-300 dark:border-slate-600";
        }
            
        return `
            <button onclick="applySkillPreset(${index})" class="text-xs font-bold py-1 px-3 rounded-md transition cursor-pointer ${btnClass}">
                ${preset.name}
            </button>
        `;
    }).join('');
}

function applySkillPreset(presetIndex) {
    const jobData = SKILLS_DATABASE[currentJobId];
    if (!jobData || !jobData.presets || !jobData.presets[presetIndex]) return;
    
    const selectedPreset = jobData.presets[presetIndex];
    let allSkills = [...(jobData.class1||[]), ...(jobData.class2||[]), ...(jobData.class3||[])];
    
    allSkills.forEach(s => {
        if (s.type !== 'quest') skillLevels[s.id] = 0;
    });
    
    if (selectedPreset.levels) {
        for (const [skillId, targetLevel] of Object.entries(selectedPreset.levels)) {
            if (skillLevels.hasOwnProperty(skillId)) {
                skillLevels[skillId] = targetLevel;
                if (targetLevel > 0) {
                    checkAndApplyRequirements(skillId, allSkills);
                }
            }
        }
    }
    renderAllColumns();
}