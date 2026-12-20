const SURAHS_FULL = Array.from({length: 114}, (_, i) => ({id: i+1, name: ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"][i] }));

const ASMAUL_HUSNA = [
    { number: 1, name: "الله", transliteration: "Allah", meaning: "الاسم الأعظم، إله الخلق كلهم" },
    { number: 2, name: "الرحمن", transliteration: "Ar-Rahman", meaning: "ذو الرحمة الواسعة لجميع الخلق" },
    { number: 3, name: "الرحيم", transliteration: "Ar-Rahim", meaning: "الذي يرحم المؤمنين خاصة" },
    { number: 4, name: "الملك", transliteration: "Al-Malik", meaning: "مالك الملك والملكوت" },
    { number: 5, name: "القدوس", transliteration: "Al-Quddus", meaning: "المنزه عن كل نقص" },
    { number: 6, name: "السلام", transliteration: "As-Salam", meaning: "الذي سلم من كل عيب" },
    { number: 7, name: "المؤمن", transliteration: "Al-Mu'min", meaning: "الذي أمن عباده من ظلمه" },
    { number: 8, name: "المهيمن", transliteration: "Al-Muhaymin", meaning: "الشاهد على خلقه" },
    { number: 9, name: "العزيز", transliteration: "Al-Aziz", meaning: "القوي الذي لا يغالب" },
    { number: 10, name: "الجبار", transliteration: "Al-Jabbar", meaning: "الذي يجبر الكسر" },
    { number: 11, name: "المتكبر", transliteration: "Al-Mutakabbir", meaning: "المتصف بالكبرياء والعظمة" },
    { number: 12, name: "الخالق", transliteration: "Al-Khaliq", meaning: "المقدر للأشياء" },
    { number: 13, name: "البارئ", transliteration: "Al-Bari'", meaning: "الذي أنشأ الخلق" },
    { number: 14, name: "المصور", transliteration: "Al-Musawwir", meaning: "مصور الأجسام بأشكالها" },
    { number: 15, name: "الغفار", transliteration: "Al-Ghaffar", meaning: "الذي يغفر الذنوب" },
    { number: 16, name: "القهار", transliteration: "Al-Qahhar", meaning: "الذي قهر العباد" },
    { number: 17, name: "الوهاب", transliteration: "Al-Wahhab", meaning: "كثير العطاء" },
    { number: 18, name: "الرزاق", transliteration: "Ar-Razzaq", meaning: "الذي يرزق العباد" },
    { number: 19, name: "الفتاح", transliteration: "Al-Fattah", meaning: "الذي يفتح أبواب الرزق" },
    { number: 20, name: "العليم", transliteration: "Al-'Alim", meaning: "العالم بكل شيء" },
    { number: 21, name: "القابض", transliteration: "Al-Qabid", meaning: "قابض الأرواح" },
    { number: 22, name: "الباسط", transliteration: "Al-Basit", meaning: "باسط الأرزاق" },
    { number: 23, name: "الخافض", transliteration: "Al-Khafid", meaning: "خافض الجبارين" },
    { number: 24, name: "الرافع", transliteration: "Ar-Rafi'", meaning: "رافع المؤمنين" },
    { number: 25, name: "المعز", transliteration: "Al-Mu'izz", meaning: "معز المؤمنين" },
    { number: 26, name: "المذل", transliteration: "Al-Mudhill", meaning: "مذل الكافرين" },
    { number: 27, name: "السميع", transliteration: "As-Sami'", meaning: "الذي يسمع الأصوات" },
    { number: 28, name: "البصير", transliteration: "Al-Basir", meaning: "الذي يبصر كل شيء" },
    { number: 29, name: "الحكم", transliteration: "Al-Hakam", meaning: "أحكم الحاكمين" },
    { number: 30, name: "العدل", transliteration: "Al-'Adl", meaning: "ذو العدل في حكمه" },
    { number: 31, name: "اللطيف", transliteration: "Al-Latif", meaning: "الذي يلطف بعباده" },
    { number: 32, name: "الخبير", transliteration: "Al-Khabir", meaning: "العالم ببواطن الأمور" },
    { number: 33, name: "الحليم", transliteration: "Al-Halim", meaning: "الذي لا يعجل بالعقوبة" },
    { number: 34, name: "العظيم", transliteration: "Al-'Azim", meaning: "ذو العظمة" },
    { number: 35, name: "الغفور", transliteration: "Al-Ghafur", meaning: "الذي يغفر الذنوب" },
    { number: 36, name: "الشكور", transliteration: "Ash-Shakur", meaning: "الذي يثيب على القليل" },
    { number: 37, name: "العلي", transliteration: "Al-'Aliyy", meaning: "العالي على خلقه" },
    { number: 38, name: "الكبير", transliteration: "Al-Kabir", meaning: "العظيم في ذاته" },
    { number: 39, name: "الحفيظ", transliteration: "Al-Hafiz", meaning: "الحافظ لخلقه" },
    { number: 40, name: "المقيت", transliteration: "Al-Muqit", meaning: "المقدر للأقوات" },
    { number: 41, name: "الحسيب", transliteration: "Al-Hasib", meaning: "الذي يحاسب العباد" },
    { number: 42, name: "الجليل", transliteration: "Al-Jalil", meaning: "ذو الجلال والإكرام" },
    { number: 43, name: "الكريم", transliteration: "Al-Karim", meaning: "الذي يعطي ولا ينفد عطاؤه" },
    { number: 44, name: "الرقيب", transliteration: "Ar-Raqib", meaning: "المراقب لأعمال العباد" },
    { number: 45, name: "المجيب", transliteration: "Al-Mujib", meaning: "الذي يجيب دعوة الداعين" },
    { number: 46, name: "الواسع", transliteration: "Al-Wasi'", meaning: "الذي وسعت رحمته كل شيء" },
    { number: 47, name: "الحكيم", transliteration: "Al-Hakim", meaning: "المحكم لأفعاله" },
    { number: 48, name: "الودود", transliteration: "Al-Wadud", meaning: "الذي يحب عباده" },
    { number: 49, name: "المجيد", transliteration: "Al-Majid", meaning: "ذو المجد والكرم" },
    { number: 50, name: "الباعث", transliteration: "Al-Ba'ith", meaning: "الباعث للخلق بعد الموت" },
    { number: 51, name: "الشهيد", transliteration: "Ash-Shahid", meaning: "الشاهد على خلقه" },
    { number: 52, name: "الحق", transliteration: "Al-Haqq", meaning: "الموجود حقاً" },
    { number: 53, name: "الوكيل", transliteration: "Al-Wakil", meaning: "الذي يتولى أمور خلقه" },
    { number: 54, name: "القوي", transliteration: "Al-Qawiyy", meaning: "شديد القوة" },
    { number: 55, name: "المتين", transliteration: "Al-Matin", meaning: "شديد القوة أيضاً" },
    { number: 56, name: "الولي", transliteration: "Al-Waliyy", meaning: "المتولي لأمور عباده" },
    { number: 57, name: "الحميد", transliteration: "Al-Hamid", meaning: "المحمود في أقواله وأفعاله" },
    { number: 58, name: "المحصي", transliteration: "Al-Muhsi", meaning: "الذي أحصى كل شيء" },
    { number: 59, name: "المبدئ", transliteration: "Al-Mubdi'", meaning: "الذي بدأ الخلق" },
    { number: 60, name: "المعيد", transliteration: "Al-Mu'id", meaning: "الذي يعيد الخلق بعد الموت" },
    { number: 61, name: "المحيي", transliteration: "Al-Muhyi", meaning: "الذي يحيي الموتى" },
    { number: 62, name: "المميت", transliteration: "Al-Mumit", meaning: "الذي يميت الخلق" },
    { number: 63, name: "الحي", transliteration: "Al-Hayy", meaning: "الذي له الحياة الكاملة" },
    { number: 64, name: "القيوم", transliteration: "Al-Qayyum", meaning: "القيام على كل شيء" },
    { number: 65, name: "الواجد", transliteration: "Al-Wajid", meaning: "الذي لا يعجزه شيء" },
    { number: 66, name: "الماجد", transliteration: "Al-Majid", meaning: "الذي له المجد" },
    { number: 67, name: "الواحد", transliteration: "Al-Wahid", meaning: "المنفرد بذاته" },
    { number: 68, name: "الأحد", transliteration: "Al-Ahad", meaning: "الذي لا شريك له" },
    { number: 69, name: "الصمد", transliteration: "As-Samad", meaning: "المقصود في الحوائج" },
    { number: 70, name: "القادر", transliteration: "Al-Qadir", meaning: "الذي يقدر على كل شيء" },
    { number: 71, name: "المقتدر", transliteration: "Al-Muqtadir", meaning: "القوي المقتدر" },
    { number: 72, name: "المقدم", transliteration: "Al-Muqaddim", meaning: "الذي يقدم ما يشاء" },
    { number: 73, name: "المؤخر", transliteration: "Al-Mu'akhkhir", meaning: "الذي يؤخر ما يشاء" },
    { number: 74, name: "الأول", transliteration: "Al-Awwal", meaning: "الذي ليس قبله شيء" },
    { number: 75, name: "الأخر", transliteration: "Al-Akhir", meaning: "الذي ليس بعده شيء" },
    { number: 76, name: "الظاهر", transliteration: "Az-Zahir", meaning: "الذي ظهر فوق كل شيء" },
    { number: 77, name: "الباطن", transliteration: "Al-Batin", meaning: "الذي بطن عن إدراك الخلق" },
    { number: 78, name: "الوالى", transliteration: "Al-Wali", meaning: "المالك المتصرف" },
    { number: 79, name: "المتعالي", transliteration: "Al-Muta'ali", meaning: "المرتفع عن صفات الخلق" },
    { number: 80, name: "البر", transliteration: "Al-Barr", meaning: "اللطيف بعباده" },
    { number: 81, name: "التواب", transliteration: "At-Tawwab", meaning: "الذي يتوب على عباده" },
    { number: 82, name: "المنتقم", transliteration: "Al-Muntaqim", meaning: "الذي ينتقم من الكافرين" },
    { number: 83, name: "العفو", transliteration: "Al-'Afuww", meaning: "الذي يعفو عن الذنوب" },
    { number: 84, name: "الرؤوف", transliteration: "Ar-Ra'uf", meaning: "الذي يرحم عباده" },
    { number: 85, name: "مالك الملك", transliteration: "Malik-ul-Mulk", meaning: "مالك الملك والملكوت" },
    { number: 86, name: "ذو الجلال والإكرام", transliteration: "Dhul-Jalali wal-Ikram", meaning: "صاحب الجلال والكرم" },
    { number: 87, name: "المقسط", transliteration: "Al-Muqsit", meaning: "الذي يقسط بالعدل" },
    { number: 88, name: "الجامع", transliteration: "Al-Jami'", meaning: "الذي يجمع الخلق" },
    { number: 89, name: "الغني", transliteration: "Al-Ghaniyy", meaning: "الغني عن خلقه" },
    { number: 90, name: "المغني", transliteration: "Al-Mughni", meaning: "الذي يغني عباده" },
    { number: 91, name: "المانع", transliteration: "Al-Mani'", meaning: "الذي يمنع ما يشاء" },
    { number: 92, name: "الضار", transliteration: "Ad-Darr", meaning: "الذي يضر من يشاء" },
    { number: 93, name: "النافع", transliteration: "An-Nafi'", meaning: "الذي ينفع من يشاء" },
    { number: 94, name: "النور", transliteration: "An-Nur", meaning: "الذي ينير السماوات والأرض" },
    { number: 95, name: "الهادي", transliteration: "Al-Hadi", meaning: "الذي يهدي عباده" },
    { number: 96, name: "البديع", transliteration: "Al-Badi'", meaning: "الذي خلق الخلق لا عن مثال" },
    { number: 97, name: "الباقي", transliteration: "Al-Baqi", meaning: "الباقي بعد فناء خلقه" },
    { number: 98, name: "الوارث", transliteration: "Al-Warith", meaning: "الذي يرث الأرض ومن عليها" },
    { number: 99, name: "الرشيد", transliteration: "Ar-Rashid", meaning: "الذي أرشد خلقه" },
    { number: 100, name: "الصبور", transliteration: "As-Sabur", meaning: "الذي لا يعجل بالعقوبة" }
];

// متغيرات لتخزين الأسماء المفضلة
let favoriteAsma = JSON.parse(localStorage.getItem('favoriteAsma')) || [];

// عرض أسماء الله الحسنى
function showAsmaulHusnaView() {
    const container = document.getElementById('dynamicView');
    container.innerHTML = `
        <div style="padding: 0 24px;">
            <!-- مقدمة القسم -->
            <div style="background: linear-gradient(135deg, #10B98120, #10B98105); border-radius: 24px; padding: 20px; margin-bottom: 20px; text-align: center; border: 1px solid #10B98130;">
                <i class="fas fa-heart" style="font-size: 2.5rem; color: #10B981;"></i>
                <h2 style="color: var(--primary); margin: 10px 0;">📿 أسماء الله الحسنى</h2>
                <p style="color: var(--text-muted);">"وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا" (الأعراف: 180)</p>
            </div>
            
            <!-- أزرار التحكم -->
            <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-bottom: 20px;">
                <button class="cat-btn" onclick="showRandomAsma()" style="background: var(--primary); color: #000;">
                    <i class="fas fa-random"></i> اسم عشوائي
                </button>
                <button class="cat-btn" onclick="showAllAsma()" style="background: var(--surface-2);">
                    <i class="fas fa-list"></i> عرض جميع الأسماء
                </button>
                <button class="cat-btn" onclick="showFavoriteAsma()" style="background: var(--surface-2);">
                    <i class="fas fa-star"></i> المفضلة (${favoriteAsma.length})
                </button>
            </div>
            
            <!-- منطقة العرض -->
            <div id="asmaContent">
                <div style="text-align: center; padding: 40px;">
                    <i class="fas fa-info-circle"></i> اختر أحد الخيارات أعلاه لعرض أسماء الله الحسنى
                </div>
            </div>
        </div>
    `;
}

// عرض اسم عشوائي
function showRandomAsma() {
    const randomIndex = Math.floor(Math.random() * ASMAUL_HUSNA.length);
    const asma = ASMAUL_HUSNA[randomIndex];
    const isFavorite = favoriteAsma.some(f => f.number === asma.number);
    
    const container = document.getElementById('asmaContent');
    container.innerHTML = `
        <div style="background: var(--surface); border-radius: 24px; padding: 30px; text-align: center; border: 1px solid var(--border);">
            <div style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 10px;">الاسم رقم ${asma.number}</div>
            <div style="font-size: 3rem; font-weight: bold; color: var(--primary); margin: 15px 0;">${asma.name}</div>
            <div style="font-size: 1rem; color: var(--text-muted); margin-bottom: 15px;">${asma.transliteration}</div>
            <div style="background: var(--surface-2); border-radius: 16px; padding: 15px; margin: 15px 0;">
                <strong>📖 المعنى:</strong><br>${asma.meaning}
            </div>
            <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
                <button class="cat-btn" onclick="toggleFavoriteAsma(${asma.number}, '${asma.name}', '${asma.meaning}')" style="background: ${isFavorite ? '#EF4444' : '#10B981'}; color: #fff;">
                    <i class="fas ${isFavorite ? 'fa-trash' : 'fa-star'}"></i> ${isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                </button>
                <button class="cat-btn" onclick="showRandomAsma()" style="background: var(--primary); color: #000;">
                    <i class="fas fa-random"></i> اسم آخر
                </button>
                <button class="cat-btn" onclick="shareAsma('${asma.name}', '${asma.meaning}')" style="background: var(--surface-2);">
                    <i class="fas fa-share-alt"></i> مشاركة
                </button>
            </div>
        </div>
    `;
}

function showAllAsma() {
    let html = `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px;">
    `;
    
    ASMAUL_HUSNA.forEach(asma => {
        const isFavorite = favoriteAsma.some(f => f.number === asma.number);
        html += `
            <div style="background: var(--surface); border-radius: 20px; padding: 15px; text-align: center; border: 1px solid var(--border);">
                <div style="font-size: 0.7rem; color: var(--text-muted);">#${asma.number}</div>
                <div style="font-size: 1.5rem; font-weight: bold; color: var(--primary); margin: 8px 0;">${asma.name}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">${asma.transliteration}</div>
                <div style="font-size: 0.75rem; margin-top: 8px; color: var(--text);">${asma.meaning.substring(0, 60)}${asma.meaning.length > 60 ? '...' : ''}</div>
                <button class="cat-btn" style="margin-top: 10px; padding: 5px 10px; font-size: 0.7rem;" onclick="showAsmaDetail(${asma.number})">
                    <i class="fas fa-eye"></i> تفاصيل
                </button>
            </div>
        `;
    });
    
    html += `</div>`;
    document.getElementById('asmaContent').innerHTML = html;
}

// عرض تفاصيل اسم محدد
function showAsmaDetail(number) {
    const asma = ASMAUL_HUSNA.find(a => a.number === number);
    if (!asma) return;
    
    const isFavorite = favoriteAsma.some(f => f.number === asma.number);
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 450px; max-height: 70vh;">
            <div class="modal-header">
                <h3>${asma.name}</h3>
                <div class="btn-icon" onclick="this.closest('.modal-overlay').remove()"><i class="fas fa-times"></i></div>
            </div>
            <div class="modal-body" style="text-align: center;">
                <div style="font-size: 0.8rem; color: var(--text-muted);">الاسم رقم ${asma.number}</div>
                <div style="font-size: 2.5rem; font-weight: bold; color: var(--primary); margin: 15px 0;">${asma.name}</div>
                <div style="font-size: 1rem; color: var(--text-muted); margin-bottom: 15px;">${asma.transliteration}</div>
                <div style="background: var(--surface-2); border-radius: 16px; padding: 15px;">
                    <strong>📖 المعنى:</strong><br>${asma.meaning}
                </div>
                <div style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
                    <button class="cat-btn" onclick="toggleFavoriteAsma(${asma.number}, '${asma.name}', '${asma.meaning}'); this.closest('.modal-overlay').remove();" style="background: ${isFavorite ? '#EF4444' : '#10B981'}; color: #fff;">
                        <i class="fas ${isFavorite ? 'fa-trash' : 'fa-star'}"></i> ${isFavorite ? 'إزالة' : 'إضافة للمفضلة'}
                    </button>
                    <button class="cat-btn" onclick="shareAsma('${asma.name}', '${asma.meaning}')" style="background: var(--surface-2);">
                        <i class="fas fa-share-alt"></i> مشاركة
                    </button>
                </div>
            </div>
            <div class="modal-footer">
                <button class="cat-btn" onclick="this.closest('.modal-overlay').remove()">إغلاق</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// عرض الأسماء المفضلة
function showFavoriteAsma() {
    if (favoriteAsma.length === 0) {
        document.getElementById('asmaContent').innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <i class="fas fa-star fa-2x" style="color: var(--text-muted);"></i>
                <p style="margin-top: 15px;">لا توجد أسماء مفضلة بعد</p>
                <p style="font-size: 0.8rem;">اضغط على نجمة ☆ بجانب أي اسم لإضافته للمفضلة</p>
            </div>
        `;
        return;
    }
    
    let html = `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px;">
    `;
    
    favoriteAsma.forEach(fav => {
        html += `
            <div style="background: var(--surface); border-radius: 20px; padding: 15px; text-align: center; border: 2px solid #F59E0B;">
                <div style="font-size: 0.7rem; color: var(--text-muted);">#${fav.number}</div>
                <div style="font-size: 1.5rem; font-weight: bold; color: var(--primary); margin: 8px 0;">${fav.name}</div>
                <div style="font-size: 0.75rem; margin-top: 8px; color: var(--text);">${fav.meaning.substring(0, 60)}${fav.meaning.length > 60 ? '...' : ''}</div>
                <button class="cat-btn" style="margin-top: 10px; background: #EF4444; color: #fff; padding: 5px 10px; font-size: 0.7rem;" onclick="toggleFavoriteAsma(${fav.number}, '${fav.name}', '${fav.meaning}')">
                    <i class="fas fa-trash"></i> إزالة
                </button>
            </div>
        `;
    });
    
    html += `</div>`;
    document.getElementById('asmaContent').innerHTML = html;
}

// إضافة/إزالة من المفضلة
function toggleFavoriteAsma(number, name, meaning) {
    const index = favoriteAsma.findIndex(f => f.number === number);
    
    if (index === -1) {
        favoriteAsma.push({ number, name, meaning });
        toast(`✅ تم إضافة "${name}" إلى المفضلة`);
    } else {
        favoriteAsma.splice(index, 1);
        toast(`❌ تم إزالة "${name}" من المفضلة`);
    }
    
    localStorage.setItem('favoriteAsma', JSON.stringify(favoriteAsma));
   
    
    const currentContent = document.getElementById('asmaContent')?.innerHTML;
    if (currentContent && currentContent.includes('الاسم رقم')) {
        showRandomAsma();
    }
}

function shareAsma(name, meaning) {
    const text = `📿 اسم الله الحسنى: ${name}\n📖 المعنى: ${meaning}\n\n🤲 اللهم إنك عفو تحب العفو فاعف عنا`;
    
    if (navigator.share) {
        navigator.share({
            title: `اسم الله ${name}`,
            text: text
        }).catch(() => {
            copyToClipboard(text);
        });
    } else {
        copyToClipboard(text);
    }
}


const originalShowSection = window.showSection;
window.showSection = function(section, title, desc, icon) {
    if (section === 'asmaa') {
        showAsmaulHusnaView();
        document.getElementById('homeView').style.display = 'none';
        document.getElementById('dynamicView').style.display = 'block';
        document.getElementById('activeSectionBar').style.display = 'flex';
        document.getElementById('mainHeader').style.display = 'none';
        document.getElementById('activeIcon').innerHTML = `<i class="fas ${icon}"></i>`;
        document.getElementById('activeTitle').innerHTML = title;
        document.getElementById('activeDesc').innerHTML = desc;
        return;
    }
    originalShowSection(section, title, desc, icon);
};

const RECITERS = window.QURAN_RECITERS || [];

const RADIOS_DATA = [
    { id: 1, name: "إذاعة إبراهيم الأخضر", url: "https://backup.qurango.net/radio/ibrahim_alakdar", desc: "تلاوات خاشعة" },
    { id: 2, name: "إذاعة الشيخ أبو بكر الشاطري", url: "https://backup.qurango.net/radio/shaik_abu_bakr_al_shatri", desc: "تلاوات متميزة" },
    { id: 3, name: "إذاعة أحمد العجمي", url: "https://backup.qurango.net/radio/ahmad_alajmy", desc: "تلاوات عذبة" },
    { id: 4, name: "إذاعة أحمد الحواشي", url: "https://backup.qurango.net/radio/ahmad_alhawashi", desc: "تلاوات مؤثرة" },
    { id: 5, name: "إذاعة أحمد صابر", url: "https://backup.qurango.net/radio/ahmad_saber", desc: "تلاوات خاشعة" },
    { id: 6, name: "إذاعة أحمد نعينع", url: "https://backup.qurango.net/radio/ahmad_nauina", desc: "تلاوات عذبة" },
    { id: 7, name: "إذاعة أكرم العلاقمي", url: "https://backup.qurango.net/radio/akram_alalaqmi", desc: "تلاوات متميزة" },
    { id: 8, name: "إذاعة إدريس أبكر", url: "https://backup.qurango.net/radio/idrees_abkr", desc: "تلاوات خاشعة" },
    { id: 9, name: "إذاعة الزين محمد أحمد", url: "https://backup.qurango.net/radio/alzain_mohammad_ahmad", desc: "تلاوات عذبة" },
    { id: 10, name: "إذاعة القارئ ياسين", url: "https://backup.qurango.net/radio/alqaria_yassen", desc: "تلاوات متميزة" },
    { id: 11, name: "إذاعة العيون الكوشي", url: "https://backup.qurango.net/radio/aloyoon_alkoshi", desc: "تلاوات خاشعة" },
    { id: 12, name: "إذاعة توفيق الصايغ", url: "https://backup.qurango.net/radio/tawfeeq_assayegh", desc: "تلاوات عذبة" },
    { id: 13, name: "إذاعة جمال شاكر عبد الله", url: "https://backup.qurango.net/radio/jamal_shaker_abdullah", desc: "تلاوات متميزة" },
    { id: 14, name: "إذاعة خالد القحطاني", url: "https://backup.qurango.net/radio/khaled_alqahtani", desc: "تلاوات خاشعة" },
    { id: 15, name: "إذاعة خالد عبد الكافي", url: "https://backup.qurango.net/radio/khalid_abdulkafi", desc: "تلاوات عذبة" },
    { id: 16, name: "إذاعة خليفة الطنيجي", url: "https://backup.qurango.net/radio/khalifa_altunaiji", desc: "تلاوات متميزة" },
    { id: 17, name: "إذاعة سعد الغامدي", url: "https://backup.qurango.net/radio/saad_alghamdi", desc: "تلاوات خاشعة" },
    { id: 18, name: "إذاعة سعود الشريم", url: "https://backup.qurango.net/radio/saud_alshuraim", desc: "تلاوات عذبة" },
    { id: 19, name: "إذاعة سهل ياسين", url: "https://backup.qurango.net/radio/sahl_yassin", desc: "تلاوات متميزة" },
    { id: 20, name: "إذاعة زكي داغستاني", url: "https://backup.qurango.net/radio/zaki_daghistani", desc: "تلاوات خاشعة" },
    { id: 21, name: "إذاعة سيد رمضان", url: "https://backup.qurango.net/radio/sayeed_ramadan", desc: "تلاوات عذبة" },
    { id: 22, name: "إذاعة شيرزاد عبد الرحمن طاهر", url: "https://backup.qurango.net/radio/shirazad_taher", desc: "تلاوات متميزة" },
    { id: 23, name: "إذاعة صابر عبد الحكم", url: "https://backup.qurango.net/radio/saber_abdulhakm", desc: "تلاوات خاشعة" },
    { id: 24, name: "إذاعة صلاح البدير", url: "https://backup.qurango.net/radio/salah_albudair", desc: "تلاوات عذبة" },
    { id: 25, name: "إذاعة صلاح الهاشم", url: "https://backup.qurango.net/radio/salah_alhashim", desc: "تلاوات متميزة" },
    { id: 26, name: "إذاعة صلاح بو خاطر", url: "https://backup.qurango.net/radio/slaah_bukhatir", desc: "تلاوات خاشعة" },
    { id: 27, name: "إذاعة عادل ريان", url: "https://backup.qurango.net/radio/adel_ryyan", desc: "تلاوات عذبة" },
    { id: 28, name: "إذاعة عبد الباري الثبيتي", url: "https://backup.qurango.net/radio/abdelbari_altoubayti", desc: "تلاوات متميزة" },
    { id: 29, name: "إذاعة عبد الباري محمد", url: "https://backup.qurango.net/radio/abdulbari_mohammad", desc: "تلاوات خاشعة" },
    { id: 30, name: "إذاعة عبد الباسط عبد الصمد", url: "https://backup.qurango.net/radio/abdulbasit_abdulsamad", desc: "تلاوات عذبة - أشهر قراء العالم" },
    { id: 31, name: "إذاعة عبد الرحمن السديس", url: "https://backup.qurango.net/radio/abdulrahman_alsudaes", desc: "تلاوات متميزة - إمام الحرم" },
    { id: 32, name: "إذاعة عبد العزيز الأحمد", url: "https://backup.qurango.net/radio/abdul_aziz_alahmad", desc: "تلاوات خاشعة" },
    { id: 33, name: "إذاعة عبد الله المطرود", url: "https://backup.qurango.net/radio/abdullah_almattrod", desc: "تلاوات عذبة" },
    { id: 34, name: "إذاعة عبد الله بصفر", url: "https://backup.qurango.net/radio/abdullah_basfer", desc: "تلاوات متميزة" },
    { id: 35, name: "إذاعة عبد الله خياط", url: "https://backup.qurango.net/radio/abdullah_khayyat", desc: "تلاوات خاشعة" },
    { id: 36, name: "إذاعة عبد الله عواد الجهني", url: "https://backup.qurango.net/radio/abdullah_aljohany", desc: "تلاوات عذبة" },
    { id: 37, name: "إذاعة علي بن عبد الرحمن الحذيفي", url: "https://backup.qurango.net/radio/ali_alhuthaifi", desc: "تلاوات متميزة" },
    { id: 38, name: "إذاعة علي جابر", url: "https://backup.qurango.net/radio/ali_jaber", desc: "تلاوات خاشعة - إمام الحرم سابقاً" },
    { id: 39, name: "إذاعة فارس عباد", url: "https://backup.qurango.net/radio/fares_abbad", desc: "تلاوات عذبة" },
    { id: 40, name: "إذاعة ناصر القطامي", url: "https://backup.qurango.net/radio/nasser_alqatami", desc: "تلاوات متميزة" },
    { id: 41, name: "إذاعة نبيل الرفاعي", url: "https://backup.qurango.net/radio/nabil_al_rifay", desc: "تلاوات خاشعة" },
    { id: 42, name: "إذاعة وليد النائحي", url: "https://backup.qurango.net/radio/waleed_alnaehi", desc: "تلاوات عذبة" },
    { id: 43, name: "إذاعة ياسر الدوسري", url: "https://backup.qurango.net/radio/yasser_aldosari", desc: "تلاوات متميزة - إمام الحرم" },
    { id: 44, name: "إذاعة ياسر القرشي", url: "https://backup.qurango.net/radio/yasser_alqurashi", desc: "تلاوات خاشعة" },
    { id: 45, name: "إذاعة ماهر المعيقلي", url: "https://backup.qurango.net/radio/maher", desc: "تلاوات عذبة - إمام الحرم" },
    { id: 46, name: "إذاعة محمد الطبلاوي", url: "https://backup.qurango.net/radio/mohammad_altablaway", desc: "تلاوات متميزة" },
    { id: 47, name: "إذاعة محمد اللحيدان", url: "https://backup.qurango.net/radio/mohammed_allohaidan", desc: "تلاوات خاشعة" },
    { id: 48, name: "إذاعة محمد أيوب", url: "https://backup.qurango.net/radio/mohammed_ayyub", desc: "تلاوات عذبة - إمام الحرم سابقاً" },
    { id: 49, name: "إذاعة محمد جبريل", url: "https://backup.qurango.net/radio/mohammed_jibreel", desc: "تلاوات متميزة" },
    { id: 50, name: "إذاعة محمد صديق المنشاوي", url: "https://backup.qurango.net/radio/mohammed_siddiq_alminshawi", desc: "تلاوات خاشعة - صاحب الحنجرة الذهبية" },
    { id: 51, name: "إذاعة محمود خليل الحصري", url: "https://backup.qurango.net/radio/mahmoud_khalil_alhussary", desc: "تلاوات عذبة - شيخ القراء" },
    { id: 52, name: "إذاعة محمود علي البنا", url: "https://backup.qurango.net/radio/mahmoud_ali__albanna", desc: "تلاوات متميزة" },
    { id: 53, name: "إذاعة مشاري العفاسي", url: "https://backup.qurango.net/radio/mishary_alafasi", desc: "تلاوات خاشعة - أشهر قراء العالم" },
    { id: 54, name: "إذاعة مصطفى إسماعيل", url: "https://backup.qurango.net/radio/mustafa_ismail", desc: "تلاوات عذبة - صاحب النغمات الخالدة" },
    { id: 55, name: "إذاعة خالد الجليل", url: "https://backup.qurango.net/radio/khalid_aljileel", desc: "تلاوات متميزة" },
    { id: 56, name: "إذاعة بندر بليلة", url: "https://backup.qurango.net/radio/bandar_balilah", desc: "تلاوات خاشعة - إمام الحرم" },
    { id: 57, name: "إذاعة هزاع البلوشي", url: "https://backup.qurango.net/radio/hazza", desc: "تلاوات عذبة" },
    { id: 58, name: "إذاعة عبد الله الموسى", url: "https://backup.qurango.net/radio/abdullah_almousa", desc: "تلاوات متميزة" },
    { id: 59, name: "إذاعة خالد المهنا", url: "https://backup.qurango.net/radio/khalid_almohana", desc: "تلاوات خاشعة" },
    { id: 60, name: "إذاعة عادل الكلباني", url: "https://backup.qurango.net/radio/adel_alkhalbany", desc: "تلاوات عذبة" }
];

const HADITHS_DATA = [
    { text: "«إنما الأعمالُ بالنيات، وإنما لكل امرئ ما نوى»", source: "رواه البخاري ومسلم", explanation: "هذا الحديث أصل عظيم في الإسلام، وهو معيار لقبول الأعمال." },
    { text: "«الدين النصيحة» قلنا: لمن؟ قال: «لله، ولكتابه، ولرسوله، ولأئمة المسلمين وعامتهم»", source: "رواه مسلم", explanation: "النصيحة ركن من أركان الدين." },
    { text: "«لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه»", source: "رواه البخاري ومسلم", explanation: "حب الخير للآخرين من كمال الإيمان." },
    { text: "«من كان يؤمن بالله واليوم الآخر فليقل خيراً أو ليصمت»", source: "رواه البخاري ومسلم", explanation: "اللسان نعمة عظيمة، والتحكم فيه من علامات الإيمان." },
    { text: "«اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن»", source: "رواه الترمذي", explanation: "التقوى في السر والعلن، ومحو السيئات بالحسنات." },
    { text: "«المسلم من سلم المسلمون من لسانه ويده»", source: "رواه البخاري ومسلم", explanation: "الإسلام يقتضي السلامة والأمان للناس كلهم." },
    { text: "«لا يدخل الجنة من لا يأمن جاره بوائقه»", source: "رواه مسلم", explanation: "الإيذاء للجار من كبائر الذنوب ومانع من دخول الجنة." },
    { text: "«الراحمون يرحمهم الرحمن، ارحموا من في الأرض يرحمكم من في السماء»", source: "رواه الترمذي وأبو داود", explanation: "الرحمة صفة عظيمة يحبها الله." },
    { text: "«تبسمك في وجه أخيك صدقة»", source: "رواه الترمذي", explanation: "حتى الابتسامة البسيطة لها أجر في الإسلام." },
    { text: "«الكلمة الطيبة صدقة»", source: "رواه البخاري", explanation: "الكلمة الحسنة لها أجر عظيم." },
    { text: "«ألا أخبركم بأفضل من درجة الصيام والصلاة والصدقة؟» قالوا: بلى، قال: «إصلاح ذات بين»", source: "رواه أبو داود والترمذي", explanation: "إصلاح العلاقات بين الناس أفضل من العبادة النافلة." },
    { text: "«مثل المؤمنين في توادهم وتراحمهم كمثل الجسد الواحد، إذا اشتكى منه عضو تداعى له سائر الجسد بالحمى والسهر»", source: "رواه مسلم", explanation: "وحدة المسلمين وتكاتفهم من أعظم مقومات الأمة." },
    { text: "«لا تحاسدوا، ولا تناجشوا، ولا تباغضوا، ولا تدابروا، وكونوا عباد الله إخواناً»", source: "رواه البخاري ومسلم", explanation: "العداوة والبغضاء مذمومة في الإسلام." },
    { text: "«المؤمن للمؤمن كالبنيان يشد بعضه بعضاً»", source: "رواه البخاري ومسلم", explanation: "تكاتف المسلمين كتكاتف البنيان." },
    { text: "«لا يدخل الجنة قاطع»", source: "رواه البخاري", explanation: "قاطع الرحم لا يدخل الجنة." },
    { text: "«أحب البلاد إلى الله مساجدها، وأبغض البلاد إلى الله أسواقها»", source: "رواه مسلم", explanation: "المساجد أحب الأماكن إلى الله." },
    { text: "«صلاة الجماعة تفضل صلاة الفذ بسبع وعشرين درجة»", source: "رواه البخاري ومسلم", explanation: "فضل صلاة الجماعة عظيم." },
    { text: "«من غشنا فليس منا»", source: "رواه مسلم", explanation: "الغش والخداع محرمان." },
    { text: "«الحياء من الإيمان»", source: "رواه البخاري ومسلم", explanation: "الحياء خلق إيماني عظيم." },
    { text: "«لا يزني الزاني حين يزني وهو مؤمن، ولا يسرق السارق حين يسرق وهو مؤمن»", source: "رواه البخاري ومسلم", explanation: "الكبائر تنقص الإيمان." },
    { text: "«من حسن إسلام المرء تركه ما لا يعنيه»", source: "رواه الترمذي", explanation: "علامة حسن الإسلام الاهتمام بما ينفع." },
    { text: "«المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف، وفي كل خير»", source: "رواه مسلم", explanation: "القوة المادية والمعنوية محمودة." },
    { text: "«احرص على ما ينفعك، واستعن بالله ولا تعجز»", source: "رواه مسلم", explanation: "العزيمة والحرص على النافع." },
    { text: "«ما أصاب عبداً هم ولا حزن إلا كفر الله عنه بها»", source: "رواه أحمد", explanation: "المصائب تكفر الذنوب." },
    { text: "«عجباً لأمر المؤمن، إن أمره كله خير»", source: "رواه مسلم", explanation: "المؤمن في كل أحواله خير." },
    { text: "«من سلك طريقاً يلتمس فيه علماً سهل الله له به طريقاً إلى الجنة»", source: "رواه مسلم", explanation: "فضل طلب العلم." },
    { text: "«طلب العلم فريضة على كل مسلم»", source: "رواه ابن ماجه", explanation: "تعلم العلم الشرعي واجب." },
    { text: "«من يرد الله به خيراً يفقهه في الدين»", source: "رواه البخاري ومسلم", explanation: "الفقه في الدين علامة الخير." },
    { text: "«كفى بالمرء إثماً أن يحدث بكل ما سمع»", source: "رواه مسلم", explanation: "نقل كل ما يُسمع خطأ." },
    { text: "«الندم توبة»", source: "رواه ابن ماجه", explanation: "الندم على الذنب أول مراتب التوبة." },
    { text: "«كل بني آدم خطاء، وخير الخطائين التوابون»", source: "رواه الترمذي", explanation: "الإنسان معرض للخطأ والتوبة محبوبة." },
    { text: "«لو لم تذنبوا لذهب الله بكم، ولجاء بقوم يذنبون ثم يستغفرون فيغفر لهم»", source: "رواه مسلم", explanation: "حاجة البشر للمغفرة." },
    { text: "«من تاب قبل أن تطلع الشمس من مغربها تاب الله عليه»", source: "رواه مسلم", explanation: "باب التوبة مفتوح." },
    { text: "«ما من عبد يستر على عبد في الدنيا إلا ستر الله عليه يوم القيامة»", source: "رواه مسلم", explanation: "ستر عيوب الناس سبب لستر الله." },
    { text: "«من نفس عن مؤمن كربة من كرب الدنيا نفس الله عنه كربة من كرب يوم القيامة»", source: "رواه مسلم", explanation: "تفريج الكرب عن الناس." },
    { text: "«من يسر على معسر يسر الله عليه في الدنيا والآخرة»", source: "رواه مسلم", explanation: "التيسير على المدينين." },
    { text: "«من ستر مسلماً ستره الله في الدنيا والآخرة»", source: "رواه البخاري ومسلم", explanation: "ستر عيوب الناس." },
    { text: "«اتقوا الظلم فإن الظلم ظلمات يوم القيامة»", source: "رواه مسلم", explanation: "تحريم الظلم والعدوان." },
    { text: "«لعن الله الراشي والمرتشي»", source: "رواه أبو داود والترمذي", explanation: "الرشوة من كبائر الذنوب." },
    { text: "«لا ضرر ولا ضرار»", source: "رواه ابن ماجه", explanation: "قاعدة عظيمة في الإسلام." },
    { text: "«إياكم والظن، فإن الظن أكذب الحديث»", source: "رواه البخاري ومسلم", explanation: "الظن السيئ مذموم." },
    { text: "«لا تغضب»", source: "رواه البخاري", explanation: "الغضب يفسد الدين والدنيا." },
    { text: "«ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب»", source: "رواه البخاري ومسلم", explanation: "القوة الحقيقية في ضبط النفس." },
    { text: "«إذا غضب أحدكم وهو قائم فليجلس، فإن ذهب عنه الغضب وإلا فليضطجع»", source: "رواه أبو داود", explanation: "تغيير الوضعية يساعد على زوال الغضب." },
    { text: "«لا تدخلوا الجنة حتى تؤمنوا، ولا تؤمنوا حتى تحابوا»", source: "رواه مسلم", explanation: "المحبة شرط لدخول الجنة." },
    { text: "«تهادوا تحابوا»", source: "رواه البخاري في الأدب المفرد", explanation: "الهدية سبب للمحبة." },
    { text: "«للمؤمن على المؤمن ست خصال: يعوده إذا مرض، ويشهد جنازته إذا مات، ويجيبه إذا دعاه، ويسلم عليه إذا لقيه، ويشمته إذا عطس، وينصح له إذا غاب أو شهد»", source: "رواه مسلم", explanation: "حقوق المسلم على أخيه المسلم." },
    { text: "«حق المسلم على المسلم خمس: رد السلام، وعيادة المريض، واتباع الجنائز، وإجابة الدعوة، وتشميت العاطس»", source: "رواه البخاري ومسلم", explanation: "حقوق واجبة بين المسلمين." },
    { text: "«لا يحل لمسلم أن يهجر أخاه فوق ثلاث ليال»", source: "رواه البخاري ومسلم", explanation: "الهجران بين المسلمين ممنوع." },
    { text: "«المسلم أخو المسلم، لا يظلمه ولا يسلمه»", source: "رواه البخاري ومسلم", explanation: "الأخوة الإيمانية." },
    { text: "«من كان يؤمن بالله واليوم الآخر فليكرم ضيفه»", source: "رواه البخاري ومسلم", explanation: "إكرام الضيف من الإيمان." },
    { text: "«ما من مسلم يغرس غرساً أو يزرع زرعاً فيأكل منه طير أو إنسان أو بهيمة إلا كان له به صدقة»", source: "رواه البخاري ومسلم", explanation: "فضل الزراعة والغرس." },
    { text: "«ما أكل أحد طعاماً قط خيراً من أن يأكل من عمل يده»", source: "رواه البخاري", explanation: "فضل الكسب الحلال." },
    { text: "«لأن يحتطب أحدكم حزمة على ظهره خير له من أن يسأل أحداً فيعطيه أو يمنعه»", source: "رواه البخاري ومسلم", explanation: "العفة عن السؤال." },
    { text: "«اليد العليا خير من اليد السفلى»", source: "رواه البخاري ومسلم", explanation: "العطاء خير من الأخذ." },
    { text: "«ما من يوم يصبح العباد فيه إلا ملكان ينزلان فيقول أحدهما: اللهم أعط منفقاً خلفاً، ويقول الآخر: اللهم أعط ممسكاً تلفاً»", source: "رواه البخاري ومسلم", explanation: "فضل الإنفاق والصدقة." },
    { text: "«اتقوا النار ولو بشق تمرة»", source: "رواه البخاري ومسلم", explanation: "التصدق بالقليل خير من لا شيء." },
    { text: "«ما نقصت صدقة من مال»", source: "رواه مسلم", explanation: "الصدقة لا تنقص المال بل تباركه." },
    { text: "«سيد الاستغفار: اللهم أنت ربي لا إله إلا أنت خلقتني وأنا عبدك...»", source: "رواه البخاري", explanation: "أفضل صيغ الاستغفار." },
    { text: "«من قال: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، في يوم مائة مرة كانت له عدل عشر رقاب»", source: "رواه البخاري ومسلم", explanation: "فضل هذا الذكر." },
    { text: "«كلمتان خفيفتان على اللسان ثقيلتان في الميزان حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم»", source: "رواه البخاري ومسلم", explanation: "فضل التسبيح." },
    { text: "«لأن أقول سبحان الله والحمد لله ولا إله إلا الله والله أكبر أحب إلي مما طلعت عليه الشمس»", source: "رواه مسلم", explanation: "فضل هذه الأذكار." },
    { text: "«من صلى على حين يموت وهو صائم دخل الجنة»", source: "رواه أحمد", explanation: "فضل ختم الحياة بالصلاة على النبي ﷺ." },
    { text: "«أكثروا من الصلاة علي يوم الجمعة»", source: "رواه أبو داود", explanation: "فضل الصلاة على النبي يوم الجمعة." },
    { text: "«من صلى علي صلاة صلى الله عليه بها عشراً»", source: "رواه مسلم", explanation: "فضل الصلاة على النبي ﷺ." },
    { text: "«من قال حين يسمع النداء: اللهم رب هذه الدعوة التامة والصلاة القائمة آت محمداً الوسيلة والفضيلة»", source: "رواه البخاري", explanation: "فضل الدعاء بعد الأذان." },
    { text: "«من توضأ فأحسن الوضوء ثم قال: أشهد أن لا إله إلا الله وأشهد أن محمداً عبده ورسوله، فتحت له أبواب الجنة الثمانية»", source: "رواه مسلم", explanation: "فضل الدعاء بعد الوضوء." },
    { text: "«من قال إذا أوى إلى فراشه: لا إله إلا الله وحده لا شريك له... ثم قال: حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم، غفرت ذنوبه»", source: "رواه أبو داود", explanation: "أذكار النوم." },
    { text: "«إذا أوى أحدكم إلى فراشه فلينفض فراشه بداخلة إزاره، فإنه لا يدري ما خلفه عليه، ثم ليقل: باسمك ربي وضعت جنبي وبك أرفعه...»", source: "رواه البخاري ومسلم", explanation: "دعاء النوم." },
    { text: "«ما من مسلم يصاب بمصيبة فيقول ما أمره الله: إنا لله وإنا إليه راجعون، اللهم أجرني في مصيبتي واخلف لي خيراً منها إلا آجره الله في مصيبته وأخلف له خيراً منها»", source: "رواه مسلم", explanation: "فضل الاسترجاع عند المصيبة." },
    { text: "«من تعار من الليل فقال: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، سبحان الله والحمد لله ولا إله إلا الله والله أكبر ولا حول ولا قوة إلا بالله، ثم قال: اللهم اغفر لي، أو دعا استجيب له»", source: "رواه البخاري", explanation: "فضل دعاء الليل." },
    { text: "«الدنيا سجن المؤمن وجنة الكافر»", source: "رواه مسلم", explanation: "زهد المؤمن في الدنيا." },
    { text: "«ما لي وللدنيا، إنما مثلي ومثل الدنيا كراكب قال في ظل شجرة ثم راح وتركها»", source: "رواه الترمذي", explanation: "الدنيا ظل زائل." },
    { text: "«كن في الدنيا كأنك غريب أو عابر سبيل»", source: "رواه البخاري", explanation: "الزهد في الدنيا." },
    { text: "«لو كانت الدنيا تعدل عند الله جناح بعوضة ما سقى كافراً منها شربة ماء»", source: "رواه الترمذي", explanation: "قلة قيمة الدنيا عند الله." },
    { text: "«حب الدنيا رأس كل خطيئة»", source: "رواه البيهقي", explanation: "الانشغال بالدنيا سبب للمعاصي." },
    { text: "«من كانت الدنيا همه فرق الله عليه أمره وجعل فقره بين عينيه ولم يأته من الدنيا إلا ما كتب له، ومن كانت الآخرة همه جمع الله له أمره وجعل غناه في قلبه وأتته الدنيا وهي راغمة»", source: "رواه ابن ماجه", explanation: "فضل الاهتمام بالآخرة." },
    { text: "«ألا أخبركم عني وعن الدنيا؟ إنما مثلي ومثل الدنيا كراكب سار في يوم صائف فاستظل تحت شجرة ساعة ثم راح وتركها»", source: "رواه أحمد", explanation: "الدنيا ظل زائل." },
    { text: "«من أحب لقاء الله أحب الله لقاءه، ومن كره لقاء الله كره الله لقاءه»", source: "رواه البخاري ومسلم", explanation: "الاستعداد للموت." },
    { text: "«أكثروا ذكر هادم اللذات: الموت»", source: "رواه الترمذي", explanation: "ذكر الموت يزهد في الدنيا." },
    { text: "«ما من نفس تموت لها عند الله خير يسرها أن ترجع إلى الدنيا وأن لها الدنيا وما فيها إلا الشهيد»", source: "رواه مسلم", explanation: "فضل الشهادة." },
    { text: "«من سأل الله الشهادة بصدق بلغه الله منازل الشهداء وإن مات على فراشه»", source: "رواه مسلم", explanation: "فضل نية الشهادة." },
    { text: "«ما يسرني أن لي أحداً ذهباً فأتصدق به قبل أن أموت»", source: "رواه البخاري", explanation: "التصدق قبل الموت." },
    { text: "«إذا مات ابن آدم انقطع عمله إلا من ثلاث: صدقة جارية، أو علم ينتفع به، أو ولد صالح يدعو له»", source: "رواه مسلم", explanation: "الأعمال التي تستمر بعد الموت." },
    { text: "«المؤمن يأكل في معى واحد، والكافر يأكل في سبعة أمعاء»", source: "رواه البخاري ومسلم", explanation: "الاقتصاد في الأكل." },
    { text: "«ما ملأ ابن آدم وعاء شراً من بطنه، بحسب ابن آدم لقيمات يقمن صلبه»", source: "رواه الترمذي", explanation: "الإسراف في الأكل مذموم." },
    { text: "«لا حسد إلا في اثنتين: رجل آتاه الله مالاً فسلطه على هلكته في الحق، ورجل آتاه الله حكمة فهو يقضي بها ويعلمها»", source: "رواه البخاري ومسلم", explanation: "الحسد المذموم والمحمود." },
    { text: "«المؤمن مرآة المؤمن»", source: "رواه أبو داود", explanation: "المؤمن ينصح أخاه." },
    { text: "«مثل الجليس الصالح والجليس السوء كحامل المسك ونافخ الكير»", source: "رواه البخاري ومسلم", explanation: "أهمية اختيار الصحبة." },
    { text: "«المرء على دين خليله، فلينظر أحدكم من يخالل»", source: "رواه أبو داود والترمذي", explanation: "تأثير الصديق على دين المرء." },
    { text: "«الصيام جنة»", source: "رواه البخاري ومسلم", explanation: "الصيام وقاية من النار." },
    { text: "«من صام رمضان إيماناً واحتساباً غفر له ما تقدم من ذنبه»", source: "رواه البخاري ومسلم", explanation: "فضل صيام رمضان." },
    { text: "«من قام رمضان إيماناً واحتساباً غفر له ما تقدم من ذنبه»", source: "رواه البخاري ومسلم", explanation: "فضل قيام رمضان." },
    { text: "«من صام يوماً في سبيل الله باعد الله وجهه عن النار سبعين خريفاً»", source: "رواه البخاري ومسلم", explanation: "فضل الصيام لله." },
    { text: "«الحج المبرور ليس له جزاء إلا الجنة»", source: "رواه البخاري ومسلم", explanation: "فضل الحج المبرور." },
    { text: "«العمرة إلى العمرة كفارة لما بينهما»", source: "رواه البخاري ومسلم", explanation: "فضل العمرة." },
    { text: "«من حج فلم يرفث ولم يفسق خرج من ذنوبه كيوم ولدته أمه»", source: "رواه البخاري ومسلم", explanation: "شروط الحج المبرور." },
    { text: "«لا تسبوا الدهر، فإن الله هو الدهر»", source: "رواه مسلم", explanation: "النهي عن سب الدهر." },
    { text: "«من قتل عصفوراً عبثاً عج إلى الله يوم القيامة يقول: يا رب إن فلاناً قتلني عبثاً ولم يقتلني لمنفعة»", source: "رواه النسائي", explanation: "النهي عن قتل الحيوان عبثاً." },
    { text: "«في كل كبد رطبة أجر»", source: "رواه البخاري", explanation: "فضل الإحسان للحيوان." },
    { text: "«اتقوا الله في هذه البهائم المعجمة، فاركبوها صالحة وكلوها صالحة»", source: "رواه أبو داود", explanation: "الرفق بالحيوان." },
    { text: "«دخلت امرأة النار في هرة ربطتها فلا هي أطعمتها ولا هي أرسلتها تأكل من خشاش الأرض»", source: "رواه البخاري ومسلم", explanation: "عذاب من ظلم الحيوان." },
    { text: "«إن الله كتب الإحسان على كل شيء، فإذا قتلتم فأحسنوا القتلة، وإذا ذبحتم فأحسنوا الذبح»", source: "رواه مسلم", explanation: "الإحسان في كل شيء." },
    { text: "«من حسن إسلام المرء تركه ما لا يعنيه»", source: "رواه الترمذي", explanation: "حسن الإسلام بالانشغال بما ينفع." },
    { text: "«لا يستقيم إيمان عبد حتى يستقيم قلبه، ولا يستقيم قلبه حتى يستقيم لسانه»", source: "رواه أحمد", explanation: "ارتباط اللسان بالقلب والإيمان." },
    { text: "«ألا إن في الجسد مضغة إذا صلحت صلح الجسد كله، وإذا فسدت فسد الجسد كله، ألا وهي القلب»", source: "رواه البخاري ومسلم", explanation: "أهمية صلاح القلب." },
    { text: "«لا تغضب»", source: "رواه البخاري", explanation: "الغضب يفسد الدين والدنيا." },
    { text: "«إن الله حرم عليكم عقوق الأمهات، ووأد البنات، ومنعاً وهات، وكره لكم قيل وقال، وكثرة السؤال، وإضاعة المال»", source: "رواه البخاري ومسلم", explanation: "محرمات يجب اجتنابها." },
    { text: "«إياكم والظن، فإن الظن أكذب الحديث»", source: "رواه البخاري ومسلم", explanation: "الظن السيئ مذموم." },
    { text: "«لا تدخلوا الجنة حتى تؤمنوا، ولا تؤمنوا حتى تحابوا»", source: "رواه مسلم", explanation: "المحبة شرط لدخول الجنة." },
    { text: "«من سعادة ابن آدم رضاه بما قضى الله، ومن شقوة ابن آدم تركه الاستخارة وسخطه بما قضى الله»", source: "رواه الترمذي", explanation: "الرضا بالقضاء من السعادة." },
    { text: "«احرص على ما ينفعك، واستعن بالله ولا تعجز»", source: "رواه مسلم", explanation: "العزيمة والحرص على النافع مع التوكل." },
    { text: "«طلبُ العلمِ فريضةٌ على كلِّ مسلمٍ»", source: "رواه ابن ماجه وصححه الألباني", explanation: "الحث على تعلّم أمور الدين التي لا يسع المسلم جهلها." },
    { text: "«من سلك طريقاً يلتمس فيه علماً، سهل الله له به طريقاً إلى الجنة»", source: "رواه مسلم", explanation: "عِظم فضل طريق العلم الشرعي وتيسير الله لصاحبه طريق الجنة." },
    { text: "«خيرُكم مَن تعلَّم القرآنَ وعلَّمَهُ»", source: "رواه البخاري", explanation: "من أعظم أبواب الخير الاشتغال بالقرآن تعلماً وتعليماً." },
    { text: "«اقرؤوا القرآنَ فإنَّهُ يأتي يومَ القيامةِ شفيعاً لأصحابِهِ»", source: "رواه مسلم", explanation: "القرآن يشفع لقارئه العامل به يوم القيامة." },
    { text: "«أحبُّ الأعمالِ إلى اللهِ أدومُها وإن قلَّ»", source: "رواه البخاري ومسلم", explanation: "المداومة على العمل الصالح ولو كان يسيراً خير من الانقطاع." },
    { text: "«من صام رمضانَ إيماناً واحتساباً غُفر له ما تقدَّم من ذنبِهِ»", source: "رواه البخاري ومسلم", explanation: "صيام رمضان بإيمان بالله واحتساب للأجر سبب لمغفرة الذنوب." },
    { text: "«من قام ليلةَ القدرِ إيماناً واحتساباً غُفر له ما تقدَّم من ذنبِهِ»", source: "رواه البخاري ومسلم", explanation: "إحياء ليلة القدر بالصلاة والطاعة إيماناً واحتساباً يغفر الذنوب." },
    { text: "«الصلواتُ الخمسُ، والجمعةُ إلى الجمعةِ، كفَّاراتٌ لما بينهنَّ ما لم تُغشَ الكبائرُ»", source: "رواه مسلم", explanation: "تكفير الصغائر بالصلوات والجمعة بشرط اجتناب الكبائر." },
    { text: "«أقربُ ما يكونُ العبدُ من ربِّهِ وهو ساجدٌ، فأكثروا الدعاءَ»", source: "رواه مسلم", explanation: "السجود مظنة القرب من الله فينبغي الإكثار فيه من الدعاء." },
    { text: "«الدعاءُ هو العبادةُ»", source: "رواه الترمذي وصححه الألباني", explanation: "الدعاء من أجلّ العبادات وأظهرها افتقاراً إلى الله." },
    { text: "«لا يردُّ القضاءَ إلا الدعاءُ، ولا يزيدُ في العمرِ إلا البرُّ»", source: "رواه الترمذي وحسنه الألباني", explanation: "أهمية الدعاء وبر الوالدين في دفع البلاء وتوسيع البركة." },
    { text: "«من لزم الاستغفارَ جعل اللهُ له من كلِّ همٍّ فرجاً، ومن كلِّ ضيقٍ مخرجاً، ورزقه من حيث لا يحتسبُ»", source: "رواه أبو داود وابن ماجه", explanation: "ثمرات ملازمة الاستغفار في تفريج الكروب وتيسير الرزق." },
    { text: "«سيدُ الاستغفارِ أن يقولَ: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك...»", source: "رواه البخاري", explanation: "أجمع صيغ الاستغفار وأعظمها لمن قالها موقناً بها." },
    { text: "«من قال: سبحان الله وبحمده، في يومٍ مائةَ مرةٍ، حُطَّت خطاياه وإن كانت مثلَ زبدِ البحرِ»", source: "رواه البخاري ومسلم", explanation: "تسبيحة يسيرة بأجر عظيم يمحو الله بها الخطايا." },
    { text: "«أفضلُ الذكرِ: لا إله إلا اللهُ، وأفضلُ الدعاءِ: الحمدُ للهِ»", source: "رواه الترمذي وابن ماجه", explanation: "بيان فضل التوحيد والتحميد على سائر الأذكار والأدعية." },
    { text: "«مَن صلَّى عليَّ صلاةً صلَّى اللهُ عليه بها عشراً»", source: "رواه مسلم", explanation: "الصلاة على النبي ﷺ سبب لنزول رحمة الله وثنائه على المصلي." },
    { text: "«رغم أنفُ ثم رغم أنفُ ثم رغم أنفُ» قيل: من يا رسول الله؟ قال: «من أدرك أبويه عند الكبر أحدهما أو كلاهما فلم يدخلِ الجنةَ»", source: "رواه مسلم", explanation: "عِظم فرص بر الوالدين عند الكبر وأثره في دخول الجنة." },
    { text: "«برُّوا آباءكم تبرَّكم أبناؤكم، وعفُّوا تعفَّ نساؤكم»", source: "رواه الطبراني وحسنه الألباني", explanation: "الجزاء من جنس العمل في البر والعفة." },
    { text: "«من أحبَّ أن يُبسطَ له في رزقِهِ، وأن يُنسأَ له في أثرِهِ، فليصلْ رحمَهُ»", source: "رواه البخاري ومسلم", explanation: "صلة الرحم تزيد في الرزق وتبارك في العمر والأثر." },
    { text: "«أنا وكافلُ اليتيمِ في الجنةِ هكذا» وأشار بالسبابة والوسطى وفرّج بينهما شيئاً", source: "رواه البخاري", explanation: "علوّ منزلة كفالة اليتيم والإحسان إليه." },
    { text: "«الساعي على الأرملةِ والمسكينِ كالمجاهدِ في سبيلِ اللهِ»", source: "رواه البخاري ومسلم", explanation: "أجر عظيم لمن يقوم على شؤون الأرامل والمساكين." },
    { text: "«ما زال جبريلُ يوصيني بالجارِ حتى ظننتُ أنَّهُ سيورثُهُ»", source: "رواه البخاري ومسلم", explanation: "شدة التأكيد على حفظ حق الجار والإحسان إليه." },
    { text: "«إنَّ الصدقَ يهدي إلى البرِّ، وإنَّ البرَّ يهدي إلى الجنةِ»", source: "رواه البخاري ومسلم", explanation: "الصدق أصل كل خير وموصل إلى البر والجنة، بينما الكذب يهدي إلى الفجور." },
    { text: "«آيةُ المنافقِ ثلاثٌ: إذا حدَّثَ كذبَ، وإذا وعدَ أخلفَ، وإذا اؤتُمنَ خانَ»", source: "رواه البخاري ومسلم", explanation: "التحذير من خصال النفاق العملي والتمسك بالصدق والأمانة." },
    { text: "«لا يدخلُ الجنةَ مَن كان في قلبِهِ مثقالُ ذرةٍ من كِبرٍ»", source: "رواه مسلم", explanation: "الكِبر بطر الحق وغمط الناس، وهو من أخطر أمراض القلب." },
    { text: "«إنَّ اللهَ جميلٌ يحبُّ الجمالَ، الكِبرُ بطرُ الحقِّ وغمطُ الناسِ»", source: "رواه مسلم", explanation: "الفرق بين الجمال المباح في الهيئة واللباس وبين الكِبر المذموم." },
    { text: "«لا يلدغُ المؤمنُ من جُحرٍ واحدٍ مرتينِ»", source: "رواه البخاري ومسلم", explanation: "فطنة المؤمن وحذره وعدم تكرار الخطأ أو الخديعة." },
    { text: "«إنَّ اللهَ رفيقٌ يحبُّ الرفقَ في الأمرِ كلِّهِ»", source: "رواه البخاري ومسلم", explanation: "الرفق واللين يزيّن كل أمر ويقرّب القلوب." },
    { text: "«ما كان الرفقُ في شيءٍ إلا زانَهُ، ولا نُزعَ من شيءٍ إلا شانَهُ»", source: "رواه مسلم", explanation: "أثر الرفق في إجمال الأمور وأثر العنف والغلظة في تشويهها." },
    { text: "«إنَّما بُعثتُ لأتمِّمَ مكارمَ الأخلاقِ»", source: "رواه البيهقي وصححه الألباني", explanation: "رسالة النبي ﷺ جاءت لتكميل محاسن الأخلاق وتزكية النفوس." },
    { text: "«من كان يؤمنُ باللهِ واليومِ الآخرِ فليكرمْ ضيفَهُ»", source: "رواه البخاري ومسلم", explanation: "إكرام الضيف من سنن المرسلين وشيم الكرام." },
    { text: "«يسِّروا ولا تعسِّروا، وبشِّروا ولا تنفِّروا»", source: "رواه البخاري ومسلم", explanation: "منهج التيسير والتبشير في الدعوة والتعليم والمعاملة." },
    { text: "«طوبى لمَن شغلهُ عيبُهُ عن عيوبِ الناسِ»", source: "رواه البزار وصححه الألباني", explanation: "انشغال الإنسان بإصلاح نفسه وعيوبه خير له من تتبع عثرات الناس." },
    { text: "«اغتنمْ خمساً قبلَ خمسٍ: شبابَكَ قبلَ هرمِكَ، وصحتَكَ قبلَ سقمِكَ، وغناك قبلَ فقرك، وفراغَكَ قبلَ شغلك، وحياتَكَ قبلَ موتك»", source: "رواه الحاكم وصححه الألباني", explanation: "وصية نبوية جامعة لاغتنام أوقات القوة والصحة والفراغ والحياة." },
    { text: "«تعرَّفْ إلى اللهِ في الرخاءِ يعرفْكَ في الشدةِ»", source: "رواه أحمد والترمذي وصححه الألباني", explanation: "المداومة على الطاعة في أوقات العافية تجلب عون الله وقت الشدائد." },
    { text: "«ارفعْ قلمَكَ عن ثلاثةٍ: عن النائمِ حتى يستيقظَ، وعن الصبيِّ حتى يحتلمَ، وعن المجنونِ حتى يعقلَ»", source: "رواه أبو داود وصححه الألباني", explanation: "رفع التكليف والوزر عن فاقدي الأهلية أو الإدراك." },
    { text: "«لا يشكرُ اللهَ مَن لا يشكرُ الناسَ»", source: "رواه أبو داود والترمذي وصححه الألباني", explanation: "الاعتراف بفضل الناس وشكرهم جزء من شكر الله المنعم." },
    { text: "«من دلَّ على خيرٍ فله مثلُ أجرِ فاعلِهِ»", source: "رواه مسلم", explanation: "الدلالة على الخير والإرشاد إليه يثمر أجراً مستمراً دون نقص من أجر الفاعل." },
    { text: "«من دعا إلى هدىً كان له من الأجرِ مثلُ أجورِ مَن تبعَهُ، لا ينقصُ ذلك من أجورِهم شيئاً»", source: "رواه مسلم", explanation: "فضل الدعوة إلى الهدى ونشر العلم النافع." },
    { text: "«إياكم والحسدَ، فإنَّ الحسدَ يأكلُ الحسناتِ كما تأكلُ النارُ الحطبَ»", source: "رواه أبو داود وصححه الألباني", explanation: "خطورة الحسد وتمني زوال النعمة عن الغير على دين العبد." }

];

const AZKAR_COMPLETE = {
    // ========== أذكار الصباح (20) ==========
    morning: [
        { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ", count: 1 },
        { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ", count: 1 },
        { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ", count: 1 },
        { text: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ", count: 1 },
        { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", count: 7 },
        { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", count: 3 },
        { text: "رَضِيتُ بِاللَّهِ رَبّاً، وَبِالْإِسْلَامِ دِيناً، وَبِمُحَمَّدٍ نَبِيّاً", count: 3 },
        { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", count: 3 },
        { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي", count: 1 },
        { text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ", count: 1 },
        { text: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", count: 1 },
        { text: "سُبْحَانَ اللَّهِ (33 مرة) - الْحَمْدُ لِلَّهِ (33 مرة) - اللَّهُ أَكْبَرُ (33 مرة) - لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 1 },
        { text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", count: 100 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 10 },
        { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ", count: 10 },
        { text: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً", count: 1 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ رَبُّ الْعَرْشِ الْكَرِيمِ", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَصْبَحْتُ فِي نِعْمَةٍ وَعَافِيَةٍ وَسِتْرٍ، فَأَتِمَّ نِعْمَتَكَ عَلَيَّ وَعَافِيَتَكَ وَسَتْرَكَ فِي الدُّنْيَا وَالْآخِرَةِ", count: 1 }
    ],
    // ========== أذكار المساء (20) ==========
    evening: [
        { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ", count: 1 },
        { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ", count: 1 },
        { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ", count: 1 },
        { text: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ", count: 1 },
        { text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ", count: 7 },
        { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", count: 3 },
        { text: "رَضِيتُ بِاللَّهِ رَبّاً، وَبِالْإِسْلَامِ دِيناً، وَبِمُحَمَّدٍ نَبِيّاً", count: 3 },
        { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", count: 3 },
        { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي", count: 1 },
        { text: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءاً أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ", count: 1 },
        { text: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", count: 1 },
        { text: "سُبْحَانَ اللَّهِ (33 مرة) - الْحَمْدُ لِلَّهِ (33 مرة) - اللَّهُ أَكْبَرُ (33 مرة) - لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 1 },
        { text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", count: 100 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 10 },
        { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ", count: 10 },
        { text: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً", count: 1 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ رَبُّ الْعَرْشِ الْكَرِيمِ", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ فِي نِعْمَةٍ وَعَافِيَةٍ وَسِتْرٍ، فَأَتِمَّ نِعْمَتَكَ عَلَيَّ وَعَافِيَتَكَ وَسَتْرَكَ فِي الدُّنْيَا وَالْآخِرَةِ", count: 1 }
    ],
    // ========== أذكار النوم (10) ==========
    sleep: [
        { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", count: 1 },
        { text: "اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا", count: 1 },
        { text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ", count: 3 },
        { text: "بِاسْمِكَ رَبِّ وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ", count: 1 },
        { text: "اللَّهُمَّ إِنَّكَ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ", count: 1 },
        { text: "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ، اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ", count: 1 },
        { text: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ", count: 1 },
        { text: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلاً، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلاً", count: 1 },
        { text: "سُبْحَانَ اللَّهِ (33) - الْحَمْدُ لِلَّهِ (33) - اللَّهُ أَكْبَرُ (34)", count: 1 },
        { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ، وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ", count: 3 }
    ],
    // ========== أذكار الاستيقاظ (5) ==========
    wakeup: [
        { text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", count: 1 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، رَبِّ اغْفِرْ لِي", count: 1 },
        { text: "الْحَمْدُ لِلَّهِ الَّذِي رَدَّ عَلَيَّ رُوحِي، وَعَافَانِي فِي جَسَدِي، وَأَذِنَ لِي بِذِكْرِهِ", count: 1 },
        { text: "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِأُولِي الْأَلْبَابِ (آخر سورة آل عمران)", count: 1 },
        { text: "اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ نُورُ السَّمَاوَاتِ وَالْأَرْضِ، وَلَكَ الْحَمْدُ أَنْتَ قَيَّامُ السَّمَاوَاتِ وَالْأَرْضِ، وَلَكَ الْحَمْدُ أَنْتَ رَبُّ السَّمَاوَاتِ وَالْأَرْضِ وَمَنْ فِيهِنَّ، أَنْتَ الْحَقُّ، وَوَعْدُكَ الْحَقُّ، وَقَوْلُكَ الْحَقُّ، وَلِقَاؤُكَ الْحَقُّ، وَالْجَنَّةُ حَقٌّ، وَالنَّارُ حَقٌّ، وَالسَّاعَةُ حَقٌّ، اللَّهُمَّ لَكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وَإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، وَإِلَيْكَ حَاكَمْتُ، فَاغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ، لَا إِلَهَ إِلَّا أَنْتَ", count: 1 }
    ],
    // ========== أذكار بعد الصلاة (10) ==========
    afterPrayer: [
        { text: "أَسْتَغْفِرُ اللَّهَ (ثلاثاً) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ", count: 1 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ", count: 1 },
        { text: "سُبْحَانَ اللَّهِ (33) - الْحَمْدُ لِلَّهِ (33) - اللَّهُ أَكْبَرُ (33) - لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 1 },
        { text: "آيَةُ الْكُرْسِيِّ: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...", count: 1 },
        { text: "قُلْ هُوَ اللَّهُ أَحَدٌ (3 مرات)", count: 3 },
        { text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ (3 مرات)", count: 3 },
        { text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ (3 مرات)", count: 3 },
        { text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً", count: 1 },
        { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، عَلَيْكَ تَوَكَّلْتُ وَأَنْتَ رَبُّ الْعَرْشِ الْعَظِيمِ، مَا شَاءَ اللَّهُ كَانَ وَمَا لَمْ يَشَأْ لَمْ يَكُنْ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ، أَعْلَمُ أَنَّ اللَّهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، وَأَنَّ اللَّهَ قَدْ أَحَاطَ بِكُلِّ شَيْءٍ عِلْماً، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ كُلِّ دَابَّةٍ أَنْتَ آخِذٌ بِنَاصِيَتِهَا، إِنَّ رَبِّي عَلَى صِرَاطٍ مُسْتَقِيمٍ", count: 1 }
    ],
    
    food: [
        { text: "بِسْمِ اللَّهِ (قبل الأكل)", count: 1 },
        { text: "بِسْمِ اللَّهِ فِي أَوَّلِهِ وَآخِرِهِ (إذا نسي التسمية)", count: 1 },
        { text: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ (بعد الأكل)", count: 1 },
        { text: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ", count: 1 },
        { text: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ", count: 1 }
    ],
    // ========== أذكار دخول المنزل والخروج (5) ==========
    home: [
        { text: "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا (عند الدخول)", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ، بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا", count: 1 },
        { text: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ (عند الخروج)", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ", count: 1 },
        { text: "آمَنْتُ بِاللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", count: 1 }
    ],
    
    mosque: [
        { text: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ (عند دخول المسجد)", count: 1 },
        { text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ (عند الخروج من المسجد)", count: 1 },
        { text: "أَعُوذُ بِاللَّهِ الْعَظِيمِ وَبِوَجْهِهِ الْكَرِيمِ وَسُلْطَانِهِ الْقَدِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ (عند دخول المسجد)", count: 1 },
        { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ", count: 1 }
    ],
    // ========== أذكار الوضوء (4) ==========
    wudu: [
        { text: "بِسْمِ اللَّهِ (عند بدء الوضوء)", count: 1 },
        { text: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي وَوَسِّعْ لِي فِي دَارِي وَبَارِكْ لِي فِي رِزْقِي", count: 1 },
        { text: "اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ (بعد الوضوء)", count: 1 },
        { text: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّداً عَبْدُهُ وَرَسُولُهُ (بعد الوضوء)", count: 1 }
    ],
    // ========== أذكار الأذان (2) ==========
    adhan: [
        { text: "يَقُولُ مِثْلَ مَا يَقُولُ الْمُؤَذِّنُ (عند سماع الأذان)", count: 1 },
        { text: "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّداً الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَاماً مَحْمُوداً الَّذِي وَعَدْتَهُ (بعد الأذان)", count: 1 }
    ],
    // ========== أذكار الكرب والهم (3) ==========
    distress: [
        { text: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ رَبُّ الْعَرْشِ الْكَرِيمِ", count: 1 },
        { text: "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ", count: 1 },
        { text: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", count: 1 }
    ],
    // ========== أذكار عامة (10) ==========
    general: [
        { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", count: 100 },
        { text: "سُبْحَانَ اللَّهِ الْعَظِيمِ", count: 100 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ", count: 100 },
        { text: "اللَّهُ أَكْبَرُ", count: 100 },
        { text: "الْحَمْدُ لِلَّهِ", count: 100 },
        { text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", count: 100 },
        { text: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ", count: 100 },
        { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ", count: 100 },
        { text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 10 },
        { text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ", count: 100 }
    ]
};

const AZKAR_CATEGORIES = [
    { id: "morning", name: "أذكار الصباح (20)" },
    { id: "evening", name: "أذكار المساء (20)" },
    { id: "sleep", name: "أذكار النوم (10)" },
    { id: "wakeup", name: "أذكار الاستيقاظ (5)" },
    { id: "afterPrayer", name: "أذكار بعد الصلاة (10)" },
    { id: "food", name: "أذكار الطعام والشراب (5)" },
    { id: "home", name: "أذكار الدخول والخروج (5)" },
    { id: "mosque", name: "أذكار المسجد (4)" },
    { id: "wudu", name: "أذكار الوضوء (4)" },
    { id: "adhan", name: "أذكار الأذان (2)" },
    { id: "distress", name: "أذكار الكرب والهم (3)" },
    { id: "general", name: "أذكار عامة (10)" }
];

const DUAS_DATA = {
    // أدعية من السنة النبوية
    sunnah: [
        { name: "دعاء جوامع الخير", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ خَيْرِ مَا سَأَلَكَ عَبْدُكَ وَنَبِيُّكَ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا عَاذَ بِهِ عَبْدُكَ وَنَبِيُّكَ", source: "رواه ابن ماجه وصححه الألباني" },
        { name: "دعاء صلاح الدين والدنيا", text: "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي، وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي، وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ، وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ", source: "رواه مسلم" },
        { name: "دعاء الاستعاذة من زوال النعمة", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ", source: "رواه مسلم" },
        { name: "دعاء الاستعاذة من الهم والعجز", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ", source: "رواه البخاري" },
        { name: "دعاء الهدى والتقى والعفاف", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى", source: "رواه مسلم" },
        { name: "دعاء ثبات القلب", text: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ", source: "رواه الترمذي" },
        { name: "دعاء تصريف القلوب", text: "اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ", source: "رواه مسلم" },
        { name: "دعاء الاستعاذة من شر النفس", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ سَمْعِي، وَمِنْ شَرِّ بَصَرِي، وَمِنْ شَرِّ لِسَانِي، وَمِنْ شَرِّ قَلْبِي، وَمِنْ شَرِّ مَنِيِّي", source: "رواه أبو داود والترمذي" },
        { name: "دعاء الاستعاذة من البرص والجنون", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ، وَالْجُنُونِ، وَالْجُذَامِ، وَمِنْ سَيِّئِ الْأَسْقَامِ", source: "رواه أبو داود" },
        { name: "دعاء الاستخارة", text: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ...", source: "رواه البخاري" },
        { name: "دعاء الاستعاذة من الجوع والخيانة", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُوعِ فَإِنَّهُ بِئْسَ الضَّجِيعُ، وَأَعُوذُ بِكَ مِنَ الْخِيَانَةِ فَإِنَّهَا بِئْسَتِ الْبِطَانَةُ", source: "رواه أبو داود والنسائي" },
        { name: "دعاء الاستعاذة من الكسل والهرم", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكَسَلِ وَالْهَرَمِ، وَالْمَأْثَمِ وَالْمَغْرَمِ، وَمِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ النَّارِ وَعَذَابِ النَّارِ", source: "رواه البخاري ومسلم" },
        { name: "دعاء تقوى النفس وتزكيتها", text: "اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا", source: "رواه مسلم" },
        { name: "دعاء العافية في الدنيا والآخرة", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي", source: "رواه أبو داود وابن ماجه" },
        { name: "دعاء ليلة القدر", text: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", source: "رواه الترمذي" },
        { name: "دعاء الريح والمطر", text: "اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا، اللَّهُمَّ عَلَى الْآكَامِ وَالظِّرَابِ، وَبُطُونِ الْأَوْدِيَةِ، وَمَنَابِتِ الشَّجَرِ", source: "متفق عليه" },
        { name: "دعاء ركوب الدابة والسفر", text: "اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ وَالْخَلِيفَةُ فِي الْأَهْلِ", source: "رواه مسلم" },
        { name: "دعاء الاستعاذة من منكرات الأخلاق", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ مُنْكَرَاتِ الْأَخْلَاقِ وَالْأَعْمَالِ وَالْأَهْوَاءِ", source: "رواه الترمذي" }
    ],
    // أدعية التوبة والاستغفار
    repentance: [
        { name: "سيد الاستغفار", text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ", source: "رواه البخاري" },
        { name: "دعاء التوبة", text: "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْماً كَثِيراً وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ", source: "رواه البخاري ومسلم" },
        { name: "دعاء الاستغفار", text: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ", source: "رواه الترمذي" },
        { name: "دعاء المغفرة", text: "اللَّهُمَّ اغْفِرْ لِي خَطِيئَتِي وَجَهْلِي، وَإِسْرَافِي فِي أَمْرِي، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، اللَّهُمَّ اغْفِرْ لِي جِدِّي وَهَزْلِي، وَخَطَئِي وَعَمْدِي، وَكُلُّ ذَلِكَ عِنْدِي", source: "رواه البخاري ومسلم" }
    ],
    
    // أدعية من القرآن الكريم
quranic: [
    { 
        name: "دعاء آدم وحواء عليهما السلام", 
        text: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", 
        source: "الأعراف: 23" 
    },
    { 
        name: "دعاء نوح عليه السلام", 
        text: "رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَلَا تَزِدِ الظَّالِمِينَ إِلَّا تَبَارًا", 
        source: "نوح: 28" 
    },
    { 
        name: "دعاء إبراهيم عليه السلام", 
        text: "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ", 
        source: "البقرة: 127" 
    },
    { 
        name: "دعاء إبراهيم وإسماعيل عليهما السلام", 
        text: "رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِن ذُرِّيَّتِنَا أُمَّةً مُّسْلِمَةً لَّكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا إِنَّكَ أَنتَ التَّوَّابُ الرَّحِيمُ", 
        source: "البقرة: 128" 
    },
    { 
        name: "دعاء إبراهيم عليه السلام", 
        text: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ", 
        source: "إبراهيم: 40" 
    },
    { 
        name: "دعاء إبراهيم عليه السلام", 
        text: "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ", 
        source: "إبراهيم: 41" 
    },
    { 
        name: "دعاء إبراهيم عليه السلام", 
        text: "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ", 
        source: "الصافات: 100" 
    },
    { 
        name: "دعاء إبراهيم عليه السلام", 
        text: "رَبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ", 
        source: "الممتحنة: 4" 
    },
    { 
        name: "دعاء يوسف عليه السلام", 
        text: "رَبِّ قَدْ آتَيْتَنِي مِنَ الْمُلْكِ وَعَلَّمْتَنِي مِن تَأْوِيلِ الْأَحَادِيثِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ", 
        source: "يوسف: 101" 
    },
    { 
        name: "دعاء يعقوب عليه السلام", 
        text: "إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ وَأَعْلَمُ مِنَ اللَّهِ مَا لَا تَعْلَمُونَ", 
        source: "يوسف: 86" 
    },
    { 
        name: "دعاء أيوب عليه السلام", 
        text: "رَبِّ إِنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ", 
        source: "الأنبياء: 83" 
    },
    { 
        name: "دعاء يونس عليه السلام", 
        text: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ", 
        source: "الأنبياء: 87" 
    },
    { 
        name: "دعاء زكريا عليه السلام", 
        text: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ", 
        source: "الأنبياء: 89" 
    },
    { 
        name: "دعاء زكريا عليه السلام", 
        text: "رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ", 
        source: "آل عمران: 38" 
    },
    { 
        name: "دعاء موسى عليه السلام", 
        text: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي", 
        source: "طه: 25-28" 
    },
    { 
        name: "دعاء موسى عليه السلام", 
        text: "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي", 
        source: "القصص: 16" 
    },
    { 
        name: "دعاء موسى عليه السلام", 
        text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", 
        source: "البقرة: 201" 
    },
    { 
        name: "دعاء سليمان عليه السلام", 
        text: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ", 
        source: "النمل: 19" 
    },
    { 
        name: "دعاء سليمان عليه السلام", 
        text: "رَبِّ اغْفِرْ لِي وَهَبْ لِي مُلْكًا لَّا يَنبَغِي لِأَحَدٍ مِّن بَعْدِي إِنَّكَ أَنتَ الْوَهَّابُ", 
        source: "ص: 35" 
    },
    { 
        name: "دعاء عيسى عليه السلام", 
        text: "اللَّهُمَّ رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ تَكُونُ لَنَا عِيدًا لِّأَوَّلِنَا وَآخِرِنَا وَآيَةً مِّنكَ وَارْزُقْنَا وَأَنتَ خَيْرُ الرَّازِقِينَ", 
        source: "المائدة: 114" 
    },
    { 
        name: "دعاء أصحاب الكهف", 
        text: "رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا", 
        source: "الكهف: 10" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ", 
        source: "آل عمران: 8" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا آمَنَّا فَاغْفِرْ لَنَا وَارْحَمْنَا وَأَنتَ خَيْرُ الرَّاحِمِينَ", 
        source: "المؤمنون: 109" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا", 
        source: "الفرقان: 74" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَّحْمَةً وَعِلْمًا فَاغْفِرْ لِلَّذِينَ تَابُوا وَاتَّبَعُوا سَبِيلَكَ وَقِهِمْ عَذَابَ الْجَحِيمِ", 
        source: "غافر: 7" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا اكْشِفْ عَنَّا الْعَذَابَ إِنَّا مُؤْمِنُونَ", 
        source: "الدخان: 12" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ", 
        source: "آل عمران: 147" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ", 
        source: "البقرة: 286" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ", 
        source: "البقرة: 250" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا آمَنَّا بِمَا أَنزَلْتَ وَاتَّبَعْنَا الرَّسُولَ فَاكْتُبْنَا مَعَ الشَّاهِدِينَ", 
        source: "آل عمران: 53" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ", 
        source: "آل عمران: 16" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", 
        source: "الأعراف: 23" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ", 
        source: "إبراهيم: 40" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ الْمَصِيرُ", 
        source: "الممتحنة: 4" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ", 
        source: "التحريم: 8" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", 
        source: "آل عمران: 173" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ", 
        source: "الأنبياء: 87" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا لَا تَجْعَلْنَا مَعَ الْقَوْمِ الظَّالِمِينَ", 
        source: "الأعراف: 47" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا", 
        source: "الكهف: 10" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبِّ زِدْنِي عِلْمًا", 
        source: "طه: 114" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ", 
        source: "الأنبياء: 89" 
    },
    { 
        name: "دعاء المؤمنين", 
        text: "رَبَّنَا وَآتِنَا مَا وَعَدتَّنَا عَلَىٰ رُسُلِكَ وَلَا تُخْزِنَا يَوْمَ الْقِيَامَةِ إِنَّكَ لَا تُخْلِفُ الْمِيعَادَ", 
        source: "آل عمران: 194" 
    }
], 
    // أدعية الرزق والمال
    sustenance: [
        { name: "دعاء الرزق", text: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ", source: "رواه الترمذي" },
        { name: "دعاء الغنى", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى", source: "رواه مسلم" },
        { name: "دعاء البركة", text: "اللَّهُمَّ بَارِكْ لِي فِيمَا رَزَقْتَنِي، وَقِنِي شَرَّ مَا قَضَيْتَ، إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", source: "دعاء مأثور" },
        { name: "دعاء القناعة", text: "اللَّهُمَّ اقْسِمْ لَنَا مِنْ خَشْيَتِكَ مَا يَحُولُ بَيْنَنَا وَبَيْنَ مَعَاصِيكَ، وَمِنْ طَاعَتِكَ مَا تُبَلِّغُنَا بِهِ جَنَّتَكَ، وَمِنَ الْيَقِينِ مَا تُهَوِّنُ بِهِ عَلَيْنَا مَصَائِبَ الدُّنْيَا", source: "رواه الترمذي" },
        { name: "دعاء التوسعة", text: "رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي", source: "سورة طه" }
    ],
    // أدعية السفر
    travel: [
        { name: "دعاء السفر", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ فِي سَفَرِي هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ وَالْخَلِيفَةُ فِي الْأَهْلِ", source: "رواه مسلم" },
        { name: "دعاء ركوب السيارة", text: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ", source: "رواه مسلم" },
        { name: "دعاء السفر بالطائرة", text: "اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، اللَّهُمَّ احْفَظْنَا وَاحْفَظْ مَعَنَا وَبَلِّغْنَا مَا نَرْجُو", source: "دعاء مأثور" },
        { name: "دعاء العودة من السفر", text: "آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ", source: "رواه مسلم" },
        { name: "دعاء الإقامة", text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", source: "رواه مسلم" }
    ],
    // أدعية الاستسقاء (المطر)
    rain: [
        { name: "دعاء الاستسقاء", text: "اللَّهُمَّ اسْقِنَا غَيْثاً مُغِيثاً مَرِيئاً مَرِيعاً نَافِعاً غَيْرَ ضَارٍّ، عَاجِلاً غَيْرَ آجِلٍ", source: "رواه أبو داود" },
        { name: "دعاء نزول المطر", text: "اللَّهُمَّ صَيِّباً نَافِعاً", source: "رواه البخاري" },
        { name: "دعاء بعد المطر", text: "مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ", source: "رواه البخاري" },
        { name: "دعاء الريح", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا فِيهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا فِيهَا وَشَرِّ مَا أُرْسِلَتْ بِهِ", source: "رواه مسلم" },
        { name: "دعاء الرعد", text: "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ", source: "دعاء مأثور" }
    ],
    // أدعية الصباح والمساء
    dayNight: [
        { name: "دعاء الصباح", text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ فَتْحَهُ وَنَصْرَهُ وَنُورَهُ وَبَرَكَتَهُ وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ", source: "رواه أبو داود" },
        { name: "دعاء المساء", text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ فَتْحَهَا وَنَصْرَهَا وَنُورَهَا وَبَرَكَتَهَا وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا", source: "رواه أبو داود" },
        { name: "دعاء الرقية", text: "بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنٍ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ", source: "رواه مسلم" },
        { name: "دعاء الكرب", text: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ رَبُّ الْعَرْشِ الْكَرِيمِ", source: "رواه البخاري ومسلم" }
    ],
    // أدعية الأنبياء (25 نبياً ورسولاً)
    prophets: [
        { name: "دعاء آدم عليه السلام", text: "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", source: "الأعراف: 23" },
        { name: "دعاء إدريس عليه السلام", text: "اللَّهُمَّ ارْفَعْنِي عِلْماً وَاجْعَلْنِي مِنَ الصَّابِرِينَ الشَّاكِرِينَ", source: "دعاء مأثور عنه" },
        { name: "دعاء نوح عليه السلام", text: "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَنْ دَخَلَ بَيْتِيَ مُؤْمِناً وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ", source: "نوح: 28" },
        { name: "دعاء هود عليه السلام", text: "رَبِّ انْصُرْنِي بِمَا كَذَّبُونِ", source: "المؤمنون: 39" },
        { name: "دعاء صالح عليه السلام", text: "رَبِّ انْصُرْنِي بِمَا كَذَّبُونِ", source: "المؤمنون: 39" },
        { name: "دعاء إبراهيم عليه السلام", text: "رَبِّ اجْعَلْ هَذَا الْبَلَدَ آمِناً وَاجْنُبْنِي وَبَنِيَّ أَنْ نَعْبُدَ الْأَصْنَامَ", source: "إبراهيم: 35" },
        { name: "دعاء إبراهيم وإسماعيل", text: "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ، رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِنْ ذُرِّيَّتِنَا أُمَّةً مُسْلِمَةً لَكَ", source: "البقرة: 127-128" },
        { name: "دعاء إسماعيل عليه السلام", text: "رَبِّ أَقِمِ الصَّلَاةَ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ", source: "إبراهيم: 40" },
        { name: "دعاء إسحاق ويعقوب", text: "رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِنْ ذُرِّيَّتِنَا أُمَّةً مُسْلِمَةً لَكَ", source: "البقرة: 128" },
        { name: "دعاء لوط عليه السلام", text: "رَبِّ انْصُرْنِي عَلَى الْقَوْمِ الْمُفْسِدِينَ", source: "العنكبوت: 30" },
        { name: "دعاء يعقوب عليه السلام", text: "إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ وَأَعْلَمُ مِنَ اللَّهِ مَا لَا تَعْلَمُونَ", source: "يوسف: 86" },
        { name: "دعاء يوسف عليه السلام", text: "رَبِّ قَدْ آتَيْتَنِي مِنَ الْمُلْكِ وَعَلَّمْتَنِي مِنْ تَأْوِيلِ الْأَحَادِيثِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ أَنْتَ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ، تَوَفَّنِي مُسْلِماً وَأَلْحِقْنِي بِالصَّالِحِينَ", source: "يوسف: 101" },
        { name: "دعاء أيوب عليه السلام", text: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ", source: "الأنبياء: 83" },
        { name: "دعاء شعيب عليه السلام", text: "رَبَّنَا افْتَحْ بَيْنَنَا وَبَيْنَ قَوْمِنَا بِالْحَقِّ وَأَنْتَ خَيْرُ الْفَاتِحِينَ", source: "الأعراف: 89" },
        { name: "دعاء موسى عليه السلام", text: "رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي، وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي", source: "طه: 25-28" },
        { name: "دعاء موسى وهارون", text: "رَبَّنَا إِنَّنَا نَخَافُ أَنْ يَفْرُطَ عَلَيْنَا أَوْ أَنْ يَطْغَى", source: "طه: 45" },
        { name: "دعاء هارون عليه السلام", text: "يَا أُمَّ لَا تَأْخُذْ بِلِحْيَتِي وَلَا بِرَأْسِي إِنِّي خَشِيتُ أَنْ تَقُولَ فَرَّقْتَ بَيْنَ بَنِي إِسْرَائِيلَ", source: "طه: 94" },
        { name: "دعاء الخضر عليه السلام", text: "وَمَا فَعَلْتُهُ عَنْ أَمْرِي ذَلِكَ تَأْوِيلُ مَا لَمْ تَسْطِعْ عَلَيْهِ صَبْراً", source: "الكهف: 82" },
        { name: "دعاء إلياس عليه السلام", text: "رَبِّ هَبْ لِي حُكْماً وَأَلْحِقْنِي بِالصَّالِحِينَ", source: "دعاء مأثور عنه" },
        { name: "دعاء اليسع عليه السلام", text: "رَبِّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ", source: "دعاء مأثور عنه" },
        { name: "دعاء يونس عليه السلام", text: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", source: "الأنبياء: 87" },
        { name: "دعاء ذو الكفل عليه السلام", text: "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي", source: "دعاء مأثور عنه" },
        { name: "دعاء داود عليه السلام", text: "رَبِّ اغْفِرْ لِي وَهَبْ لِي مُلْكاً لَا يَنْبَغِي لِأَحَدٍ مِنْ بَعْدِي إِنَّكَ أَنْتَ الْوَهَّابُ", source: "ص: 35" },
        { name: "دعاء سليمان عليه السلام", text: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحاً تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ", source: "النمل: 19" },
        { name: "دعاء زكريا عليه السلام", text: "رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ", source: "آل عمران: 38" },
        { name: "دعاء يحيى عليه السلام", text: "رَبِّ هَبْ لِي حُكْماً وَأَلْحِقْنِي بِالصَّالِحِينَ", source: "دعاء مأثور عنه" },
        { name: "دعاء عيسى عليه السلام", text: "اللَّهُمَّ رَبَّنَا أَنْزِلْ عَلَيْنَا مَائِدَةً مِنَ السَّمَاءِ تَكُونُ لَنَا عِيداً لِأَوَّلِنَا وَآخِرِنَا وَآيَةً مِنْكَ وَارْزُقْنَا وَأَنْتَ خَيْرُ الرَّازِقِينَ", source: "المائدة: 114" },
        { name: "دعاء محمد ﷺ", text: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ، رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ", source: "إبراهيم: 40-41" }
    ],
    // أدعية عامة متنوعة
    general: [
        { name: "دعاء الهم والحزن", text: "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ سَمَّيْتَ بِهِ نَفْسَكَ أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ أَوْ عَلَّمْتَهُ أَحَداً مِنْ خَلْقِكَ أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي وَنُورَ صَدْرِي وَجَلَاءَ حُزْنِي وَذَهَابَ هَمِّي", source: "رواه أحمد" },
        { name: "دعاء الضيق", text: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ", source: "رواه النسائي" },
        { name: "دعاء الهداية", text: "اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالسَّدَادَ", source: "رواه مسلم" },
        { name: "دعاء الثبات", text: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ", source: "رواه الترمذي" },
        { name: "دعاء الولد الصالح", text: "رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ", source: "سورة آل عمران" },
        { name: "دعاء الوالدين", text: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيراً", source: "سورة الإسراء" },
        { name: "دعاء تفريج الهم", text: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", source: "سورة الأنبياء" },
        { name: "دعاء قضاء الدين", text: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ", source: "رواه الترمذي" },
        { name: "دعاء الصحة", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي", source: "رواه أبو داود" },
        { name: "دعاء الشكر", text: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ", source: "رواه أبو داود" },
        { name: "دعاء الحفظ", text: "اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي", source: "رواه أبو داود" },
        { name: "دعاء الخوف", text: "اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ", source: "رواه أبو داود" },
        { name: "دعاء الحاجة", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ وَأَتَوَجَّهُ إِلَيْكَ بِنَبِيِّكَ مُحَمَّدٍ نَبِيِّ الرَّحْمَةِ، يَا مُحَمَّدُ إِنِّي أَتَوَجَّهُ بِكَ إِلَى رَبِّي فِي حَاجَتِي هَذِهِ لِتُقْضَى لِي", source: "رواه الترمذي" },
        { name: "دعاء النور", text: "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُوراً، وَفِي لِسَانِي نُوراً، وَفِي سَمْعِي نُوراً، وَفِي بَصَرِي نُوراً، وَمِنْ فَوْقِي نُوراً، وَمِنْ تَحْتِي نُوراً، وَعَنْ يَمِينِي نُوراً، وَعَنْ شِمَالِي نُوراً، وَمِنْ أَمَامِي نُوراً، وَمِنْ خَلْفِي نُوراً", source: "رواه البخاري ومسلم" },
        { name: "دعاء العلم النافع", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً", source: "رواه ابن ماجه" },
        { name: "دعاء الصبر", text: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْراً وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ", source: "سورة البقرة" },
        { name: "دعاء الجنة", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَعُوذُ بِكَ مِنَ النَّارِ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ", source: "رواه ابن ماجه" },
        { name: "دعاء الخشوع", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ قَلْبٍ لَا يَخْشَعُ، وَدُعَاءٍ لَا يُسْمَعُ، وَمِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ عِلْمٍ لَا يَنْفَعُ، أَعُوذُ بِكَ مِنْ هَؤُلَاءِ الْأَرْبَعِ", source: "رواه الترمذي" },
        { name: "دعاء الراحة", text: "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ", source: "رواه أبو داود" },
        { name: "دعاء المغفرة للوالدين", text: "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ", source: "سورة إبراهيم" }
    ]
};

const DUA_CATEGORIES = [
    { id: "sunnah", name: "أدعية من السنة النبوية" },
    { id: "repentance", name: "دعاء التوبة والاستغفار" },
    { id: "sustenance", name: "دعاء الرزق والغنى" },
    { id: "travel", name: "دعاء السفر" },
    { id: "rain", name: "دعاء الاستسقاء والمطر" },
    { id: "dayNight", name: "أدعية الصباح والمساء" },
    { id: "prophets", name: "أدعية الأنبياء (28 دعاء)" },
    { id: "general", name: "أدعية عامة متنوعة" }
];

const ALL_QUESTIONS = [
    // 1-10: أساسيات الإسلام
    { question: "ما هي أول صلاة فرضت على المسلمين؟", options: ["الفجر", "الظهر", "العصر", "المغرب"], correct: 0, explanation: "صلاة الفجر هي أول صلاة فرضت على المسلمين." },
    { question: "كم عدد السور في القرآن الكريم؟", options: ["110", "113", "114", "115"], correct: 2, explanation: "القرآن الكريم يحتوي على 114 سورة." },
    { question: "ما هي السورة التي تسمى قلب القرآن؟", options: ["الفاتحة", "البقرة", "يس", "الرحمن"], correct: 2, explanation: "سورة يس تسمى قلب القرآن." },
    { question: "كم عدد أركان الإسلام؟", options: ["3", "4", "5", "6"], correct: 2, explanation: "أركان الإسلام خمسة: الشهادة، الصلاة، الزكاة، الصوم، الحج." },
    { question: "ما هي أعظم سورة في القرآن؟", options: ["الفاتحة", "الإخلاص", "الكرسي", "يس"], correct: 0, explanation: "الفاتحة هي أعظم سورة في القرآن." },
    { question: "من هو أول الأنبياء؟", options: ["نوح", "إدريس", "آدم", "إبراهيم"], correct: 2, explanation: "آدم عليه السلام هو أول الأنبياء." },
    { question: "ما هي السورة التي تسمى عروس القرآن؟", options: ["الرحمن", "يس", "الواقعة", "النبأ"], correct: 0, explanation: "سورة الرحمن تسمى عروس القرآن." },
    { question: "كم عدد آيات سورة الفاتحة؟", options: ["5", "6", "7", "8"], correct: 2, explanation: "سورة الفاتحة مكونة من 7 آيات." },
    { question: "من هو الصحابي الملقب بأسد الله؟", options: ["عمر بن الخطاب", "علي بن أبي طالب", "حمزة بن عبد المطلب", "خالد بن الوليد"], correct: 2, explanation: "حمزة بن عبد المطلب عم النبي ﷺ هو أسد الله." },
    { question: "ما هي السورة التي ليس فيها بسم الله الرحمن الرحيم؟", options: ["الفاتحة", "الإخلاص", "التوبة", "الناس"], correct: 2, explanation: "سورة التوبة هي الوحيدة التي لا تبدأ بالبسملة." },
    
    // 11-20: الصلاة والعبادات
    { question: "كم عدد الركعات في صلاة العشاء؟", options: ["2", "3", "4", "5"], correct: 2, explanation: "صلاة العشاء 4 ركعات فرض." },
    { question: "من هو النبي الذي كلمه الله مباشرة؟", options: ["إبراهيم", "موسى", "عيسى", "محمد"], correct: 1, explanation: "موسى عليه السلام كليم الله." },
    { question: "من هو خاتم الأنبياء؟", options: ["عيسى", "موسى", "إبراهيم", "محمد"], correct: 3, explanation: "محمد ﷺ خاتم الأنبياء والمرسلين." },
    { question: "كم عدد أسماء الله الحسنى؟", options: ["99", "100", "101", "102"], correct: 0, explanation: "لله تسعة وتسعون اسماً." },
    { question: "ما هي الصلاة الوسطى؟", options: ["الفجر", "الظهر", "العصر", "المغرب"], correct: 2, explanation: "صلاة العصر هي الصلاة الوسطى." },
    { question: "من هو صاحب الحوت؟", options: ["إبراهيم", "موسى", "يونس", "يوسف"], correct: 2, explanation: "يونس عليه السلام صاحب الحوت." },
    { question: "ما هي السورة التي تمنع صاحبها من عذاب القبر؟", options: ["الفاتحة", "الملك", "يس", "الواقعة"], correct: 1, explanation: "سورة الملك تمنع عذاب القبر." },
    { question: "من هو النبي الذي بنى السفينة؟", options: ["إبراهيم", "نوح", "هود", "صالح"], correct: 1, explanation: "نوح عليه السلام بنى السفينة." },
    { question: "ما هو أول مسجد وضع على وجه الأرض؟", options: ["المسجد الأقصى", "المسجد الحرام", "المسجد النبوي", "مسجد قباء"], correct: 0, explanation: "المسجد الأقصى هو أول مسجد وضع على الأرض." },
    { question: "كم مرة ذكر اسم محمد في القرآن؟", options: ["2", "3", "4", "5"], correct: 2, explanation: "ذكر اسم محمد 4 مرات في القرآن." },
    
    // 21-30: سور وآيات
    { question: "ما هي أطول سورة في القرآن؟", options: ["آل عمران", "البقرة", "النساء", "المائدة"], correct: 1, explanation: "سورة البقرة هي أطول سورة في القرآن الكريم." },
    { question: "ما هي السورة التي تسمى فاتحة الكتاب؟", options: ["الإخلاص", "الفاتحة", "الفلق", "الناس"], correct: 1, explanation: "الفاتحة تسمى أم الكتاب و فاتحة الكتاب." },
    { question: "كم عدد أجزاء القرآن الكريم؟", options: ["20", "25", "30", "35"], correct: 2, explanation: "القرآن الكريم مقسم إلى 30 جزءاً." },
    { question: "ما هي السورة التي تبدأ ب (الم)؟", options: ["البقرة", "الفاتحة", "الإخلاص", "الناس"], correct: 0, explanation: "سورة البقرة تبدأ بالحروف المقطعة (الم)." },
    { question: "ما هي السورة التي تسمى سورة المنافقين؟", options: ["المنافقون", "التوبة", "الحشر", "المجادلة"], correct: 0, explanation: "سورة المنافقون تتحدث عن صفات المنافقين." },
    { question: "ما هي السورة التي تسمى سورة النساء الصغرى؟", options: ["الطلاق", "النساء", "الممتحنة", "الحجرات"], correct: 0, explanation: "سورة الطلاق تسمى النساء الصغرى." },
    { question: "كم عدد السور المكية؟", options: ["82", "86", "90", "94"], correct: 1, explanation: "السور المكية حوالي 86 سورة." },
    { question: "كم عدد السور المدنية؟", options: ["18", "22", "26", "28"], correct: 3, explanation: "السور المدنية حوالي 28 سورة." },
    { question: "ما هي السورة التي تسمى سنام القرآن؟", options: ["البقرة", "آل عمران", "الفاتحة", "يس"], correct: 0, explanation: "سورة البقرة تسمى سنام القرآن." },
    { question: "ما هي الآية التي تسمى آية الكرسي؟", options: ["آية 255 من البقرة", "آية 1 من الإخلاص", "آية 30 من يس", "آية 50 من الكهف"], correct: 0, explanation: "آية الكرسي هي الآية 255 من سورة البقرة." },
    
    // 31-40: أحاديث نبوية
    { question: "ما هو الحديث الذي يقول: 'إنما الأعمال بالنيات'؟", options: ["رواه البخاري", "رواه مسلم", "رواه الترمذي", "رواه أحمد"], correct: 0, explanation: "الحديث رواه البخاري ومسلم." },
    { question: "من هو أول من أسلم من الرجال؟", options: ["أبو بكر الصديق", "علي بن أبي طالب", "عمر بن الخطاب", "عثمان بن عفان"], correct: 0, explanation: "أبو بكر الصديق هو أول من أسلم من الرجال." },
    { question: "من هو أول من أسلم من الصبيان؟", options: ["الزبير بن العوام", "عبد الرحمن بن عوف", "علي بن أبي طالب", "سعد بن أبي وقاص"], correct: 2, explanation: "علي بن أبي طالب أول من أسلم من الصبيان." },
    { question: "من هو أول من أسلم من الموالي؟", options: ["بلال بن رباح", "زيد بن حارثة", "عمار بن ياسر", "صهيب الرومي"], correct: 1, explanation: "زيد بن حارثة أول من أسلم من الموالي." },
    { question: "من هو صاحب الهجرتين؟", options: ["عثمان بن عفان", "عبد الرحمن بن عوف", "عمار بن ياسر", "أبو سلمة"], correct: 2, explanation: "عمار بن ياسر هاجر إلى الحبشة ثم إلى المدينة." },
    { question: "من هو صاحب سر النبي ﷺ؟", options: ["حذيفة بن اليمان", "علي بن أبي طالب", "عمر بن الخطاب", "أبو بكر الصديق"], correct: 0, explanation: "حذيفة بن اليمان كان يعلم أسماء المنافقين." },
    { question: "من هو الذي كان يلقب بأمين الأمة؟", options: ["أبو عبيدة بن الجراح", "أبو بكر الصديق", "عمر بن الخطاب", "عثمان بن عفان"], correct: 0, explanation: "أبو عبيدة بن الجراح أمين الأمة." },
    { question: "من هو أول مؤذن في الإسلام؟", options: ["بلال بن رباح", "عبد الله بن زيد", "أبو محذورة", "عمر بن الخطاب"], correct: 0, explanation: "بلال بن رباح أول مؤذن في الإسلام." },
    { question: "من هو الذي لقب بذي النورين؟", options: ["عمر بن الخطاب", "علي بن أبي طالب", "عثمان بن عفان", "أبو بكر الصديق"], correct: 2, explanation: "عثمان بن عفان تزوج ابنتي النبي ﷺ." },
    { question: "من هو الذي لقب بالصديق؟", options: ["عمر بن الخطاب", "علي بن أبي طالب", "أبو بكر الصديق", "عثمان بن عفان"], correct: 2, explanation: "أبو بكر الصديق لقب بالصديق." },
    
    // 41-50: سيرة وشمائل
    { question: "في أي عام ولد النبي محمد ﷺ؟", options: ["عام الفيل", "عام الحزن", "عام الإسراء", "عام الهجرة"], correct: 0, explanation: "ولد النبي ﷺ في عام الفيل." },
    { question: "كم كان عمر النبي ﷺ عندما بعث؟", options: ["35 سنة", "40 سنة", "45 سنة", "50 سنة"], correct: 1, explanation: "بعث النبي ﷺ وعمره 40 سنة." },
    { question: "كم كان عمر النبي ﷺ عندما توفي؟", options: ["60 سنة", "63 سنة", "65 سنة", "70 سنة"], correct: 1, explanation: "توفي النبي ﷺ وعمره 63 سنة." },
    { question: "من هي أم المؤمنين خديجة بنت خويلد؟", options: ["أول زوجات النبي", "أم فاطمة", "أم القاسم", "جميع ما سبق"], correct: 3, explanation: "خديجة أول زوجات النبي وأم فاطمة وأم القاسم." },
    { question: "من هي أم المؤمنين عائشة بنت أبي بكر؟", options: ["أم عبد الله", "أم المؤمنين", "أحب الناس إلى النبي", "جميع ما سبق"], correct: 3, explanation: "عائشة هي أم عبد الله وأم المؤمنين وأحب الناس إلى النبي." },
    { question: "من هو عم النبي الذي مات كافراً؟", options: ["حمزة", "العباس", "أبو لهب", "أبو طالب"], correct: 2, explanation: "أبو لهب مات كافراً." },
    { question: "من هو عم النبي الذي أسلم؟", options: ["أبو لهب", "أبو طالب", "حمزة والعباس", "لا أحد"], correct: 2, explanation: "حمزة والعباس أسلما." },
    { question: "ما هي غزوة الفرقان؟", options: ["بدر", "أحد", "الخندق", "تبوك"], correct: 0, explanation: "غزوة بدر تسمى الفرقان." },
    { question: "في أي غزوة جرح وجه النبي ﷺ وكسرت رباعيته؟", options: ["بدر", "أحد", "الخندق", "حنين"], correct: 1, explanation: "في غزوة أحد جرح وجه النبي ﷺ." },
    { question: "ما هي آخر غزوة غزاها النبي ﷺ؟", options: ["بدر", "أحد", "الخندق", "تبوك"], correct: 3, explanation: "غزوة تبوك آخر غزوات النبي ﷺ." },
    
    // 51-60: أركان الإسلام والإيمان
    { question: "ما هو الركن الثاني من أركان الإسلام؟", options: ["الصلاة", "الزكاة", "الصوم", "الشهادة"], correct: 0, explanation: "أركان الإسلام: الشهادة، الصلاة، الزكاة، الصوم، الحج." },
    { question: "ما هو الركن الثالث من أركان الإسلام؟", options: ["الصلاة", "الزكاة", "الصوم", "الحج"], correct: 1, explanation: "الزكاة هي الركن الثالث." },
    { question: "ما هو الركن الرابع من أركان الإسلام؟", options: ["الصلاة", "الزكاة", "الصوم", "الحج"], correct: 2, explanation: "صوم رمضان هو الركن الرابع." },
    { question: "ما هو الركن الخامس من أركان الإسلام؟", options: ["الصلاة", "الزكاة", "الصوم", "الحج"], correct: 3, explanation: "حج البيت هو الركن الخامس." },
    { question: "من هو أول من جمع القرآن في مصحف واحد؟", options: ["أبو بكر الصديق", "عمر بن الخطاب", "عثمان بن عفان", "علي بن أبي طالب"], correct: 2, explanation: "عثمان بن عفان جمع القرآن في مصحف واحد." },
    { question: "من هو كاتب الوحي الذي لقب بكاتم السر؟", options: ["زيد بن ثابت", "عبد الله بن مسعود", "أبي بن كعب", "معاوية بن أبي سفيان"], correct: 0, explanation: "زيد بن ثابت كان كاتب الوحي." },
    { question: "ما هي أول صلاة صلاها النبي ﷺ بعد نزول الوحي؟", options: ["الفجر", "الظهر", "العصر", "المغرب"], correct: 1, explanation: "صلى النبي ﷺ مع جبريل صلاة الظهر أولاً." },
    { question: "كم عدد الركعات في صلاة الجمعة؟", options: ["2", "4", "3", "1"], correct: 0, explanation: "صلاة الجمعة ركعتان." },
    { question: "ما هي السورة التي تقرأ في صلاة الجمعة؟", options: ["الجمعة والمنافقون", "الأعلى والغاشية", "الفاتحة والإخلاص", "يس والرحمن"], correct: 0, explanation: "يقرأ في الجمعة سورة الجمعة والمنافقون." },
    { question: "ما هي صلاة الخوف؟", options: ["صلاة في السفر", "صلاة في الحرب", "صلاة في المطر", "صلاة في المرض"], correct: 1, explanation: "صلاة الخوف تصلى في الحرب." },
    
    // 61-70: متنوعات
    { question: "من هو النبي الذي عاش ألف سنة إلا خمسين عاماً؟", options: ["نوح", "إدريس", "آدم", "شيث"], correct: 0, explanation: "نوح عليه السلام لبث في قومه 950 سنة." },
    { question: "من هو النبي الذي ألقاه قومه في النار؟", options: ["موسى", "عيسى", "إبراهيم", "هود"], correct: 2, explanation: "إبراهيم عليه السلام ألقي في النار." },
    { question: "من هو النبي الذي أمره الله بذبح ابنه؟", options: ["إسحاق", "إسماعيل", "يعقوب", "يوسف"], correct: 1, explanation: "إبراهيم أمر بذبح ابنه إسماعيل." },
    { question: "ما هي المعجزة التي أعطيت لموسى عليه السلام؟", options: ["العصا واليد", "الناقة", "إحياء الموتى", "شق القمر"], correct: 0, explanation: "موسى أوتي العصا واليد البيضاء." },
    { question: "ما هي المعجزة التي أعطيت لعيسى عليه السلام؟", options: ["العصا", "الناقة", "إحياء الموتى", "شق القمر"], correct: 2, explanation: "عيسى كان يحيي الموتى بإذن الله." },
    { question: "ما هي المعجزة التي أعطيت لمحمد ﷺ؟", options: ["القرآن", "العصا", "الناقة", "إحياء الموتى"], correct: 0, explanation: "القرآن هو أعظم معجزة للنبي ﷺ." },
    { question: "ما هي السورة التي تسمى سورة الحواريين؟", options: ["الصف", "المائدة", "آل عمران", "النساء"], correct: 0, explanation: "سورة الصف تسمى سورة الحواريين." },
    { question: "ما هي السورة التي تسمى سورة بني إسرائيل؟", options: ["الإسراء", "البقرة", "آل عمران", "النساء"], correct: 0, explanation: "سورة الإسراء تسمى سورة بني إسرائيل." },
    { question: "من هو الصحابي الذي لقب بسيف الله المسلول؟", options: ["خالد بن الوليد", "علي بن أبي طالب", "حمزة بن عبد المطلب", "أبو بكر الصديق"], correct: 0, explanation: "خالد بن الوليد هو سيف الله المسلول." },
    { question: "من هو الصحابي الذي لقب بترجمان القرآن؟", options: ["عبد الله بن عباس", "عبد الله بن مسعود", "عبد الله بن عمر", "أبي بن كعب"], correct: 0, explanation: "ابن عباس ترجمان القرآن." }
];

// ===================== دوال مساعدة =====================
let currentPlaylist = [];
let currentIndex = 0;
let currentMode = 'read';   
let pendingReciter = null;
let currentPage = 1;
let currentQuestion = null;
let answered = false;
let qiblaBearing = 0;
let currentHadith = null;
let countdownInterval = null;

const audio = document.getElementById('audioPlayer');

function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.style.whiteSpace = 'normal';
    t.style.maxWidth = '90%';
    t.style.textAlign = 'center';
    t.style.lineHeight = '1.5';
    t.innerHTML = msg.replace(/\n/g, '<br>');
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4000);
}

function updateDates() {
    const now = new Date();
    const fmt = (loc) => new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
    let hijri = '';
    try { hijri = fmt('ar-SA-u-ca-islamic-umalqura'); }
    catch (e) { try { hijri = fmt('ar-SA-u-ca-islamic'); } catch (e2) { hijri = ''; } }
    const hEl = document.getElementById('hijriDate');
    if (hEl) {
        hEl.textContent = hijri;
        if (hEl.closest('.dp-row')) hEl.closest('.dp-row').style.display = hijri ? '' : 'none';
    }
    const gEl = document.getElementById('gregorianDate');
    if (gEl) gEl.textContent = fmt('ar-EG-u-ca-gregory');
    const nEl = document.getElementById('dateNum');
    if (nEl) nEl.textContent = new Intl.DateTimeFormat('ar-EG', { day: 'numeric' }).format(now);
    const dEl = document.getElementById('dayName');
    if (dEl) dEl.textContent = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(now);
}

function goHome() {
    document.getElementById('homeView').style.display = 'block';
    document.getElementById('dynamicView').style.display = 'none';
    document.getElementById('activeSectionBar').style.display = 'none';
    document.getElementById('mainHeader').style.display = 'flex';
    closeFullPlayer();
    if (countdownInterval) clearInterval(countdownInterval);
}

function showSection(section, title, desc, icon) {
    updateMushafHeaderControl(section === 'quran');
    document.getElementById('homeView').style.display = 'none';
    document.getElementById('dynamicView').style.display = 'block';
    document.getElementById('activeSectionBar').style.display = 'flex';
    document.getElementById('mainHeader').style.display = 'none';
    document.getElementById('activeIcon').innerHTML = `<i class="fas ${icon}"></i>`;
    document.getElementById('activeTitle').innerHTML = title;
    document.getElementById('activeDesc').innerHTML = desc;
    
    if (section === 'quran') showQuranView();
    else if (section === 'azkar') showAzkarView();
    else if (section === 'hadith') showHadithView();
    else if (section === 'dua') showDuaView();
    else if (section === 'questions') showQuestionsView();
    else if (section === 'prophets') showProphetsView();
    else if (section === 'prayer') showPrayerView();
    else if (section === 'radios') showRadiosView();
    else if (section === 'lessons') showLessonsView();
    else if (section === 'seerah') showSeerahView();
    else if (section === 'quranStories') showQuranStoriesView();
    else if (section === 'tajweed') showTajweedView();
    else if (section === 'tafseer') showTafseerView();
    else if (section === 'ruqyah') showRuqyahView();
    else if (section === 'api') showApiView();
    else if (section === 'dawah') showDawahView();
    else if (section === 'ayahpicker') { if (window.showAyahpickerView) window.showAyahpickerView(); }
    
    
    
}

function formatTimeTo12(time24) {
    const [hours, minutes] = time24.split(':');
    let hour = parseInt(hours);
    const ampm = hour >= 12 ? 'م' : 'ص';
    hour = hour % 12;
    hour = hour ? hour : 12;
    return `${hour}:${minutes} ${ampm}`;
}

// ===================== المصحف =====================
function initTopReciters() {
    const container = document.getElementById('topReciters');
    container.innerHTML = RECITERS.slice(0, 20).map(r => `
        <div class="reciter-pill" onclick="openReciter(${r.id})">
            <img src="${r.img}" class="reciter-img">
            <span class="reciter-name">${r.name}</span>
        </div>
    `).join('');
}
initTopReciters();

function openReciter(id) {
    currentMode = 'audio';
    pendingReciter = id;
    showSection('quran', 'المصحف الشريف', 'قراءة واستماع', 'fa-book-quran');
}

function showQuranView() {
    const container = document.getElementById('dynamicView');
    container.innerHTML = `
        <div class="tab-btns">
            <div class="tab-btn ${currentMode === 'read' ? 'active' : ''}" onclick="setMode('read')"><i class="fas fa-book-open"></i> قراءة القرآن</div>
            <div class="tab-btn ${currentMode === 'audio' ? 'active' : ''}" onclick="setMode('audio')"><i class="fas fa-headphones"></i> تلاوات صوتية</div>
        </div>
        <div id="quranContent"></div>
    `;
    if (currentMode === 'read') {
        showQuranIndex();
    } else {
        currentMode = 'audio';
        showRecitersList();
        if (pendingReciter) { selectReciter(pendingReciter); pendingReciter = null; }
    }
}

function setMode(mode) {
    if (window.AppNav) AppNav.dismiss('reader');  
    currentMode = mode;
    showQuranView();
}

// المصحف محلي 
let localQuranData = null;

async function getLocalQuran() {
    if (!localQuranData) {
        try {
            const res = await fetch('quran.json');
            const json = await res.json();
            localQuranData = json.data?.surahs || json.surahs || json;
        } catch (e) {
            console.error("تعذر قراءة quran.json محلياً", e);
            throw e;
        }
    }
    return localQuranData;
}

// ---------- بيانات المصحف: 
let quranMeta = null;

async function getQuranMeta() {
    const surahs = await getLocalQuran();
    if (!quranMeta) {
        const pages = Array.from({ length: 605 }, () => []);
        const list = [];
        surahs.forEach((sr, i) => {
            const id = sr.number || (i + 1);
            const ayahs = sr.ayahs || [];
            list.push({
                id,
                name: (SURAHS_FULL[id - 1] && SURAHS_FULL[id - 1].name) || sr.name,
                count: ayahs.length,
                page: (ayahs[0] && ayahs[0].page) || 1,
                type: sr.revelationType === 'Medinan' ? 'مدنية' : (sr.revelationType === 'Meccan' ? 'مكية' : '')
            });
            ayahs.forEach(a => { if (a.page >= 1 && a.page <= 604) pages[a.page].push({ s: id, a }); });
        });
        quranMeta = { pages, list };
    }
    return quranMeta;
}

function normAr(t) {
    return String(t || '')
        .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
        .replace(/[ٱأإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
        .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .trim().toLowerCase();
}

const MUSHAF_FRAMES = [
  { id: 'classic-gold',  name: 'ذهبي مصحفي',   sw: '#C69738', bg: '#FBF7EC', fg: '#1C1917' },
  { id: 'madinah-green', name: 'أخضر مدني',    sw: '#15803D', bg: '#F3FAF6', fg: '#0F291E' },
  { id: 'royal-blue',    name: 'أزرق ملكي',    sw: '#1E40AF', bg: '#F2F6FC', fg: '#0F172A' },
  { id: 'sky-cyan',      name: 'لبني سماوي',    sw: '#0284C7', bg: '#F0F9FF', fg: '#082F49' },
  { id: 'ivory-sand',    name: 'عاجي رملي',    sw: '#D97706', bg: '#FFFDF8', fg: '#292524' },
  { id: 'night-gold',    name: 'ليلي ذهبي',    sw: '#D4AF37', bg: '#0F172A', fg: '#F8FAFC' }
];
function getMushafFrame() {
  try {
    const v = localStorage.getItem('alfath.mushaf.frame');
    if (MUSHAF_FRAMES.some(f => f.id === v)) return v;
  } catch (e) {}
  return 'night-gold';
}
function applyFrameStyleToFs(el, frameId) {
  const f = MUSHAF_FRAMES.find(x => x.id === frameId) || MUSHAF_FRAMES[0];
  el.setAttribute('data-mframe', f.id);
  el.style.background = f.bg;
  el.style.color = f.fg;
  el.style.border = '3px double ' + f.sw;
  el.querySelectorAll('span[style*="font-family:\'Amiri\'"]').forEach(sp => { sp.style.color = f.fg; });
  el.querySelectorAll('span[style*="border-radius:50%"]').forEach(num => {
    num.style.background = f.sw + '22';
    num.style.color = f.sw;
    num.style.border = '1.5px solid ' + f.sw;
  });
}
function setMushafFrame(id) {
  if (!MUSHAF_FRAMES.some(f => f.id === id)) id = 'night-gold';
  try { localStorage.setItem('alfath.mushaf.frame', id); } catch (e) {}
  const mp = document.getElementById('mqPage');
  if (mp) mp.setAttribute('data-mframe', id);
  const fsp = document.getElementById('fsMqPage');
  if (fsp) applyFrameStyleToFs(fsp, id);
  document.querySelectorAll('[data-mframe-set]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.mframeSet === id));
  });
}
function syncMushafFrameButtons() {
  const cur = getMushafFrame();
  document.querySelectorAll('[data-mframe-set]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.mframeSet === cur));
  });
}
function updateMushafHeaderControl(show) {
  const dl = document.getElementById('mushafDownloadsBtn');
  const panel = document.getElementById('mushafFramePanel');
  if (dl) dl.style.display = show ? 'inline-flex' : 'none';
  if (panel) panel.style.display = 'none';
  if (show) syncMushafFrameButtons();
}
function toggleMushafFramePanel(e) {
  if (e) e.stopPropagation();
  const panel = document.getElementById('mushafFramePanel');
  if (!panel) return;
  const open = panel.style.display === 'none';
  if (open) syncMushafFrameButtons();
  panel.style.display = open ? 'block' : 'none';
  const btn = document.getElementById('mushafFrameToggle');
  if (btn) btn.setAttribute('aria-expanded', String(open));
}
document.addEventListener('click', (e) => {
  const panel = document.getElementById('mushafFramePanel');
  if (!panel || panel.style.display === 'none') return;
  if (e.target.closest && e.target.closest('#mushafFramePanel, #mushafFrameToggle')) return;
  panel.style.display = 'none';
  const btn = document.getElementById('mushafFrameToggle');
  if (btn) btn.setAttribute('aria-expanded', 'false');
});
window.MUSHAF_FRAMES = MUSHAF_FRAMES;
window.getMushafFrame = getMushafFrame;
window.setMushafFrame = setMushafFrame;


// فصل البسملة عن أول 
function splitBismillah(text) {
    const words = String(text).trim().split(/\s+/);
    if (words.length < 5) return null;
    const first4 = words.slice(0, 4).map(w => normAr(w)).join(' ');
    if (first4 === 'بسم الله الرحمن الرحيم') {
        return { bism: words.slice(0, 4).join(' '), rest: words.slice(4).join(' ') };
    }
    return null;
}

const toArabicNum = n => Number(n).toLocaleString('ar-EG', { useGrouping: false });

// ---------- الفهرس ----------
async function showQuranIndex() {
    const box = document.getElementById('quranContent');
    if (!box) return;
    box.innerHTML = `<div class="mq-loading"><i class="fas fa-spinner fa-spin"></i> جاري تحميل الفهرس...</div>`;
    
    let meta;
    try {
        meta = await getQuranMeta();
    } catch (e) {
        box.innerHTML = `<div class="mq-error">تعذر تحميل المصحف.<br>تأكد من وجود ملف quran.json بجانب index.html</div>`;
        return;
    }
    if (document.getElementById('quranContent') !== box) return;

    const resume = (lastRead && lastRead.date && lastRead.page)
        ? `<button type="button" class="mq-resume" onclick="openQuranPage(${lastRead.page})">
               <i class="fas fa-bookmark"></i>
               <span>متابعة القراءة<small>${lastRead.surahName ? 'سورة ' + lastRead.surahName + ' • ' : ''}صفحة ${toArabicNum(lastRead.page)}</small></span>
               <i class="fas fa-chevron-left"></i>
           </button>` : '';

    box.innerHTML = `
        ${resume}
        <div class="mq-search">
            <i class="fas fa-search"></i>
            <input id="mqSearch" type="search" placeholder="ابحث عن سورة بالاسم أو الرقم" autocomplete="off">
        </div>
        <div class="mq-list" id="mqList">
            ${meta.list.map(m => `
                <button type="button" class="mq-row" data-q="${normAr(m.name)}" data-n="${m.id}" onclick="openSurahReader(${m.id})">
                    <span class="mq-no">${toArabicNum(m.id)}</span>
                    <span class="mq-info">
                        <span class="mq-name">سورة ${m.name}</span>
                        <span class="mq-meta">${m.type ? m.type + ' • ' : ''}${toArabicNum(m.count)} آية</span>
                    </span>
                    <span class="mq-pg">${toArabicNum(m.id)}</span>
                </button>`).join('')}
            <div class="mq-empty" id="mqEmpty" style="display:none">لا توجد سورة بهذا الاسم</div>
        </div>
    `;

    // تفعيل البحث
    document.getElementById('mqSearch').addEventListener('input', function () {
        const q = normAr(this.value);
        let shown = 0;
        document.querySelectorAll('#mqList .mq-row').forEach(r => {
            const ok = !q || r.dataset.q.indexOf(q) > -1 || r.dataset.n === q;
            r.style.display = ok ? '' : 'none';
            if (ok) shown++;
        });
        document.getElementById('mqEmpty').style.display = shown ? 'none' : 'block';
    });
}

async function openSurahReader(id) {
    try {
        const meta = await getQuranMeta();
        const m = meta.list.find(x => x.id === id);
        openQuranPage(m ? m.page : 1);
    } catch (e) { toast('تعذر تحميل المصحف'); }
}

function openQuranPage(page) {
    // الدخول للصفحات = خطوة جديدة في سجل الرجوع، فيرجع زر الرجوع للفهرس
    if (window.AppNav) {
        AppNav.run(function () {
            if (!AppNav.isTop('reader')) {
                AppNav.push('reader', function (quiet) {
                    if (!quiet && currentMode === 'read' && document.getElementById('quranContent')) showQuranIndex();
                });
            }
        });
    }
    loadPage(page);
}

function closeQuranReader() {
    if (window.AppNav && AppNav.isTop('reader')) history.back();
    else showQuranIndex();
}

// ---------- قراءة بالصفحات + وضع ملء الشاشة مع التفسير ----------
async function loadPage(page) {
    page = Math.min(604, Math.max(1, parseInt(page, 10) || 1));
    currentPage = page;
    currentMode = 'read';
    const box = document.getElementById('quranContent');
    if (!box) return;

    let meta;
    try {
        meta = await getQuranMeta();
    } catch (e) {
        box.innerHTML = `<div class="mq-error">تعذر تحميل المصحف.<br>تأكد من وجود ملف quran.json بجانب index.html</div>`;
        return;
    }
    if (currentPage !== page || document.getElementById('quranContent') !== box) return;

    const entries = meta.pages[page] || [];
    let body = '';
    entries.forEach(({ s, a }) => {
        let text = a.text;
        if (a.numberInSurah === 1) {
            const nm = (SURAHS_FULL[s - 1] && SURAHS_FULL[s - 1].name) || '';
            body += `<div class="mq-surah-banner">سورة ${nm}</div>`;
            if (s !== 1 && s !== 9) {
                const sp = splitBismillah(text);
                if (sp) { body += `<div class="mq-bismillah">${sp.bism}</div>`; text = sp.rest; }
            }
        }
        body += `<span class="mq-ayah">${escapeChatHTML(text)}</span><span class="mq-num">${toArabicNum(a.numberInSurah)}</span> `;
    });

    const first = entries[0];
    const headSurah = first ? 'سورة ' + ((SURAHS_FULL[first.s - 1] && SURAHS_FULL[first.s - 1].name) || '') : '';
    const juz = first && first.a.juz ? 'الجزء ' + toArabicNum(first.a.juz) : '';

    box.innerHTML = `
        <div class="mq-toolbar">
            <button type="button" class="cat-btn" onclick="closeQuranReader()"><i class="fas fa-list"></i> الفهرس</button>
            <button type="button" class="mq-frame-btn" id="mushafFrameToggle" aria-expanded="false" aria-label="لون إطار المصحف" title="لون إطار المصحف" onclick="toggleMushafFramePanel(event)"><i class="fas fa-palette"></i></button>
            <label class="mq-jump">صفحة
                <input type="number" min="1" max="604" value="${page}" inputmode="numeric" onchange="loadPage(this.value)">
                / ${toArabicNum(604)}
            </label>
        </div>
        <div class="mq-page" id="mqPage" data-mframe="${getMushafFrame()}">
            <div class="mq-page-head"><span>${headSurah}</span><span>${juz}</span></div>
            <div class="mq-text">${body || 'لا توجد آيات في هذه الصفحة'}</div>
            <div class="mq-page-foot">${toArabicNum(page)}</div>
        </div>

        <!-- أزرار السابق / التالي -->
        <div class="mq-nav">
            <button type="button" class="cat-btn" onclick="loadPage(${page - 1})" ${page <= 1 ? 'disabled' : ''}><i class="fas fa-chevron-right"></i> السابق</button>
            <button type="button" class="cat-btn" onclick="loadPage(${page + 1})" ${page >= 604 ? 'disabled' : ''}>التالي <i class="fas fa-chevron-left"></i></button>
        </div>

        <!-- زر التفسير -->
        <div style="text-align: center; margin: 15px 0;">
            <button id="tafseerPageBtn" class="cat-btn" style="background: #F59E0B; color: #000; padding: 12px 28px; font-weight: bold;">
                <i class="fas fa-book"></i> 📖 تفسير آيات هذه الصفحة
            </button>
        </div>
        <div id="pageTafseerArea" style="display: none; background: var(--surface); border-radius: 20px; padding: 15px; margin: 15px 0; border: 1px solid var(--border);">
            <div style="display: flex; gap: 10px; margin-bottom: 15px; flex-wrap: wrap; justify-content: center;">
                <button id="tafMuyassarPageBtn" class="cat-btn" style="background: #F59E0B; color: #000;">📘 التفسير الميسر</button>
                <button id="tafJalalaynPageBtn" class="cat-btn" style="background: var(--surface-2);">📙 تفسير الجلالين</button>
            </div>
            <div id="tafseerPageContent" style="line-height: 1.8; max-height: 500px; overflow-y: auto;">
                <div style="text-align:center; color: var(--text-muted); padding: 20px;">
                    <i class="fas fa-info-circle"></i> اختر نوع التفسير لعرضه
                </div>
            </div>
        </div>

        <!-- زر ملء الشاشة -->
        <div style="text-align: center; margin: 15px 0;">
            <button id="fullscreenPageBtn" class="cat-btn" style="background: var(--primary); color: #000; padding: 12px 30px; font-weight: bold; font-size: 1rem;">
                <i class="fas fa-expand"></i> عرض بملء الشاشة
            </button>
        </div>

        <div class="mq-hint">اسحب الصفحة لليمين للصفحة التالية، ولليسار للصفحة السابقة</div>
    `;

    // السحب بالإصبع
    const pageEl = document.getElementById('mqPage');
    let x0 = 0, y0 = 0;
    pageEl.addEventListener('touchstart', e => { x0 = e.changedTouches[0].clientX; y0 = e.changedTouches[0].clientY; }, { passive: true });
    pageEl.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            const target = dx > 0 ? currentPage + 1 : currentPage - 1;
            if (target >= 1 && target <= 604) loadPage(target);
        }
    }, { passive: true });

    // ====== منطق التفسير (زي ما هو بالظبط) ======
    const tafseerBtn = document.getElementById('tafseerPageBtn');
    const tafseerArea = document.getElementById('pageTafseerArea');
    let currentPageTafseerType = 'muyassar';

    if (tafseerBtn && tafseerArea) {
        tafseerBtn.onclick = () => {
            const isHidden = tafseerArea.style.display === 'none';
            tafseerArea.style.display = isHidden ? 'block' : 'none';
            if (isHidden) {
                tafseerArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };
    }

    async function renderPageTafseer(type) {
        const contentDiv = document.getElementById('tafseerPageContent');
        if (!contentDiv) return;
        currentPageTafseerType = type;

        const muyBtn = document.getElementById('tafMuyassarPageBtn');
        const jalBtn = document.getElementById('tafJalalaynPageBtn');
        if (muyBtn && jalBtn) {
            muyBtn.style.background = type === 'muyassar' ? '#F59E0B' : 'var(--surface-2)';
            muyBtn.style.color = type === 'muyassar' ? '#000' : 'var(--text)';
            jalBtn.style.background = type === 'jalalayn' ? '#F59E0B' : 'var(--surface-2)';
            jalBtn.style.color = type === 'jalalayn' ? '#000' : 'var(--text)';
        }

        contentDiv.innerHTML = `<div style="text-align:center; padding: 20px;"><i class="fas fa-spinner fa-spin fa-2x"></i><p>جاري تحميل التفسير...</p></div>`;

        let allHtml = '';
        for (let i = 0; i < entries.length; i++) {
            const { s, a } = entries[i];
            const ayahId = `${s}:${a.numberInSurah}`;
            const tafseerText = type === 'muyassar'
                ? await fetchTafseerMuyassar(ayahId)
                : await fetchTafseerJalalayn(ayahId);

            allHtml += `
                <div style="margin-bottom: 20px; border-bottom: 1px solid var(--border); padding-bottom: 14px;">
                    <div style="font-weight: bold; color: #F59E0B; margin-bottom: 6px;">
                        🔹 الآية ${a.numberInSurah} ${entries.length > 1 ? '(سورة ' + SURAHS_FULL[s-1].name + ')' : ''}
                    </div>
                    <div style="font-family: 'Amiri', serif; font-size: 1.05rem; color: var(--primary); margin: 8px 0; text-align: center; line-height: 1.8;">
                        ${a.text}
                    </div>
                    <div style="color: var(--text); font-size: 0.9rem; line-height: 1.7;">
                        ${tafseerText}
                    </div>
                </div>
            `;
        }
        contentDiv.innerHTML = allHtml || '<div style="text-align:center;">لا توجد آيات</div>';
    }

    document.getElementById('tafMuyassarPageBtn')?.addEventListener('click', () => renderPageTafseer('muyassar'));
    document.getElementById('tafJalalaynPageBtn')?.addEventListener('click', () => renderPageTafseer('jalalayn'));
    // ====== نهاية منطق التفسير ======

    // زر ملء الشاشة
    document.getElementById('fullscreenPageBtn')?.addEventListener('click', () => {
        openFullscreenReader(page);
    });

    const mv = document.getElementById('mainView'); if (mv) mv.scrollTop = 0;

    if (first) {
        lastRead = {
            surah: first.s, ayah: first.a.numberInSurah, page,
            date: new Date().toISOString(),
            surahName: (SURAHS_FULL[first.s - 1] && SURAHS_FULL[first.s - 1].name) || ''
        };
        try { localStorage.setItem('lastRead', JSON.stringify(lastRead)); } catch (e) {}
    }
}

// ===================== وضع ملء الشاشة للقراءة + التفسير =====================
async function openFullscreenReader(startPage) {
    let page = startPage;
    let tafseerType = 'muyassar';
    let showTafseer = false;
    let meta;

    try {
        meta = await getQuranMeta();
    } catch (e) {
        toast('تعذر تحميل المصحف');
        return;
    }

    // إنشاء الحاوية
    const overlay = document.createElement('div');
    overlay.id = 'fullscreenReaderOverlay';
    overlay.style.cssText = `
        position: fixed; inset: 0; z-index: 9999;
        background: var(--bg);
        display: flex; flex-direction: column;
        direction: rtl;
        animation: fadeInUp 0.3s ease;
    `;
    document.body.appendChild(overlay);

    // إضافة خطوة في سجل الرجوع
    if (window.AppNav) {
        AppNav.run(function () {
            AppNav.push('fullscreen-reader', function () {
                overlay.remove();
            });
        });
    }

    // دالة رسم المحتوى
    async function render() {
        const entries = meta.pages[page] || [];
        let body = '';
        entries.forEach(({ s, a }) => {
            let text = a.text;
            if (a.numberInSurah === 1) {
                const nm = (SURAHS_FULL[s - 1] && SURAHS_FULL[s - 1].name) || '';
                body += `<div style="text-align:center; font-weight:bold; color: #F59E0B; font-size:1.3rem; margin: 15px 0 10px;">سورة ${nm}</div>`;
                if (s !== 1 && s !== 9) {
                    const sp = splitBismillah(text);
                    if (sp) { body += `<div style="text-align:center; font-family:'Amiri',serif; color:var(--primary); font-size:1.2rem; margin-bottom:15px;">${sp.bism}</div>`; text = sp.rest; }
                }
            }
            body += `<span style="font-family:'Amiri',serif; font-size:1.5rem; line-height:2.2; color:var(--text);">${escapeChatHTML(text)}</span><span style="display:inline-block; background:#F59E0B; color:#000; border-radius:50%; width:28px; height:28px; text-align:center; line-height:28px; font-size:0.85rem; font-weight:bold; margin: 0 4px; vertical-align:middle;">${toArabicNum(a.numberInSurah)}</span> `;
        });

        const first = entries[0];
        const headSurah = first ? 'سورة ' + ((SURAHS_FULL[first.s - 1] && SURAHS_FULL[first.s - 1].name) || '') : '';
        const juz = first && first.a.juz ? 'الجزء ' + toArabicNum(first.a.juz) : '';

        // حفظ موضع القراءة عند كل صفحة (مثل القراءة العادية)
        if (first) {
            lastRead = {
                surah: first.s, ayah: first.a.numberInSurah, page,
                date: new Date().toISOString(),
                surahName: (SURAHS_FULL[first.s - 1] && SURAHS_FULL[first.s - 1].name) || ''
            };
            try { localStorage.setItem('lastRead', JSON.stringify(lastRead)); } catch (e) {}
        }

        let tafseerHtml = '';
        if (showTafseer) {
            tafseerHtml = `<div id="fsTafseerBox" style="background: var(--surface); border-radius: 20px; padding: 15px; margin-top: 15px; border: 1px solid var(--border);">
                <div style="display:flex; gap:10px; margin-bottom:15px; justify-content:center; flex-wrap:wrap;">
                    <button class="cat-btn" onclick="fsSetTafseer('muyassar')" style="background:${tafseerType==='muyassar'?'#F59E0B':'var(--surface-2)'}; color:${tafseerType==='muyassar'?'#000':'var(--text)'};">📘 الميسر</button>
                    <button class="cat-btn" onclick="fsSetTafseer('jalalayn')" style="background:${tafseerType==='jalalayn'?'#F59E0B':'var(--surface-2)'}; color:${tafseerType==='jalalayn'?'#000':'var(--text)'};">📙 الجلالين</button>
                </div>
                <div id="fsTafseerContent" style="max-height: 45vh; overflow-y:auto; line-height:1.8;">
                    <div style="text-align:center; color:var(--text-muted); padding:20px;"><i class="fas fa-spinner fa-spin"></i> جاري التحميل...</div>
                </div>
            </div>`;
        }

        overlay.innerHTML = `
            <!-- شريط علوي -->
            <div style="display:flex; align-items:center; justify-content:space-between; padding: 12px 16px; background: var(--surface); border-bottom: 1px solid var(--border); flex-wrap:wrap; gap:10px;">
                <button onclick="closeFullscreenReader()" style="background:none; border:none; color:var(--text); font-size:1.3rem; cursor:pointer; padding:8px;">
                    <i class="fas fa-times"></i>
                </button>
                <div style="display:flex; flex-direction:column; align-items:center; flex:1; min-width:0;">
                    <div style="font-weight:bold; color:var(--primary); font-size:1rem;">${headSurah}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted);">${juz} • صفحة ${toArabicNum(page)} / ${toArabicNum(604)}</div>
                </div>
                <div style="display:flex; gap:8px;">
                    <button onclick="fsToggleTafseer()" style="background:${showTafseer?'#F59E0B':'var(--surface-2)'}; color:${showTafseer?'#000':'var(--text)'}; border:none; padding:8px 14px; border-radius:30px; cursor:pointer; font-size:0.85rem; font-weight:bold;">
                        <i class="fas fa-book"></i> التفسير
                    </button>
                </div>
            </div>

            <!-- منطقة المحتوى (قابلة للتمرير) -->
            <div style="flex:1; overflow-y:auto; padding: 20px 24px;">
                <div id="fsMqPage" data-mframe="${getMushafFrame()}" style="border-radius: 20px; padding: 24px; text-align: justify;">
                    ${body || '<div style="text-align:center; padding:40px; color:var(--text-muted);">لا توجد آيات</div>'}
                </div>
                ${tafseerHtml}
                <div style="height: 20px;"></div>
            </div>

            <!-- شريط سفلي للتنقل -->
            <div style="display:flex; justify-content:space-between; align-items:center; padding: 12px 16px; background: var(--surface); border-top: 1px solid var(--border); gap:10px;">
                <button onclick="fsNavigate(-1)" ${page<=1?'disabled':''} style="background:var(--surface-2); border:1px solid var(--border); color:var(--text); padding:10px 20px; border-radius:30px; cursor:pointer; ${page<=1?'opacity:0.4;':''}">
                    <i class="fas fa-chevron-right"></i> السابق
                </button>
                <div style="font-size:0.9rem; color:var(--text-muted);">صفحة ${toArabicNum(page)}</div>
                <button onclick="fsNavigate(1)" ${page>=604?'disabled':''} style="background:var(--surface-2); border:1px solid var(--border); color:var(--text); padding:10px 20px; border-radius:30px; cursor:pointer; ${page>=604?'opacity:0.4;':''}">
                    التالي <i class="fas fa-chevron-left"></i>
                </button>
            </div>
        `;

        // تمرير لأعلى
        const scrollArea = overlay.querySelector('div[style*="overflow-y:auto"]');
        if (scrollArea) scrollArea.scrollTop = 0;

        // السحب بالإصبع داخل وضع ملء الشاشة
        const fsPage = document.getElementById('fsMqPage');
        let sx = 0, sy = 0;
        fsPage.addEventListener('touchstart', e => { sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY; }, { passive: true });
        fsPage.addEventListener('touchend', e => {
            const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                fsNavigate(dx > 0 ? 1 : -1);
            }
        }, { passive: true });

        // تحميل التفسير إذا كان مفعلاً
        const fsBoxEl = document.getElementById('fsMqPage'); if (fsBoxEl) applyFrameStyleToFs(fsBoxEl, getMushafFrame());
        if (showTafseer) {
            await loadFsTafseer(entries, tafseerType);
        }
    }

    // دالة تحميل التفسير
    async function loadFsTafseer(entries, type) {
        const contentDiv = document.getElementById('fsTafseerContent');
        if (!contentDiv) return;
        let html = '';
        for (let i = 0; i < entries.length; i++) {
            const { s, a } = entries[i];
            const ayahId = `${s}:${a.numberInSurah}`;
            const tafseerText = type === 'muyassar'
                ? await fetchTafseerMuyassar(ayahId)
                : await fetchTafseerJalalayn(ayahId);
            html += `
                <div style="margin-bottom:18px; border-bottom:1px solid var(--border); padding-bottom:12px;">
                    <div style="font-weight:bold; color:#F59E0B; margin-bottom:6px;">
                        🔹 الآية ${a.numberInSurah} ${entries.length > 1 ? '(سورة ' + SURAHS_FULL[s-1].name + ')' : ''}
                    </div>
                    <div style="font-family:'Amiri',serif; font-size:1rem; color:var(--primary); margin:8px 0; text-align:center;">
                        ${a.text}
                    </div>
                    <div style="color:var(--text); font-size:0.9rem;">
                        ${tafseerText}
                    </div>
                </div>
            `;
        }
        contentDiv.innerHTML = html || '<div style="text-align:center; color:var(--text-muted);">لا توجد آيات</div>';
    }

    // دوال مساعدة عامة
    window.fsNavigate = function(direction) {
        const target = page + direction;
        if (target < 1 || target > 604) return;
        page = target;
        render();
    };

    window.fsToggleTafseer = function() {
        showTafseer = !showTafseer;
        render();
    };

    window.fsSetTafseer = function(type) {
        tafseerType = type;
        render();
    };

    window.closeFullscreenReader = function() {
        if (window.AppNav && AppNav.isTop('fullscreen-reader')) {
            history.back();
        } else {
            overlay.remove();
        }
    };

    // رسم أولي
    await render();
}

function showRecitersList() {
    const container = document.getElementById('quranContent');
    container.innerHTML = `
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:15px; margin:0 24px">
            ${RECITERS.map(r => `
                <div class="reciter-card" onclick="selectReciter(${r.id})">
                    <div class="reciter-avatar">${r.name.charAt(0)}</div>
                    <div>${r.name}</div>
                </div>
            `).join('')}
        </div>
        <div id="surahList" style="margin:20px 24px"></div>
    `;
}

function selectReciter(id) {
    const reciter = RECITERS.find(r => r.id === id);
    
    // تحديد السيرفر الصحيح
    let serverUrl = reciter.server;
    if (!reciter.working && reciter.altServer) {
        serverUrl = reciter.altServer;
    }
    
    currentPlaylist = SURAHS_FULL.map(s => ({
        id: s.id,
        title: s.name,
        artist: reciter.name,
        url: `${serverUrl}${String(s.id).padStart(3, '0')}.mp3`,
        img: reciter.img
    }));
    
    const container = document.getElementById('surahList');
    if (container) {
        container.innerHTML = currentPlaylist.map((s, i) => `
            <div class="track-row" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin: 0 0 10px 0;">
                <div style="display: flex; align-items: center; gap: 15px; flex: 1;">
                    <div class="track-idx">${i+1}</div>
                    <div class="track-data">
                        <div class="track-title">سورة ${s.title}</div>
                        <div class="track-sub">${s.artist}</div>
                    </div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button class="cat-btn" onclick="playTrack(${i})" style="background: var(--primary); color: #000; padding: 6px 12px;">
                        <i class="fas fa-play"></i> تشغيل
                    </button>
                </div>
            </div>
        `).join('');
        
        // ✅ رسالة من سطرين
        toast(`🎧 تم اختيار القارئ: ${reciter.name}\n📜 جميع السور في أسفل الموقع`);
    }
}

function playTrack(index) {
    currentIndex = index;
    const track = currentPlaylist[index];
    audio.src = track.url;
    audio.play();
    updatePlayerUI(track);
    document.getElementById('miniPlayer').classList.add('show');
}

// ===================== عرض الأذكار (معدل) =====================
function showAzkarView() {
    const container = document.getElementById('dynamicView');
    
   
    const orderedCategories = [
        { id: "morning", name: "🌅 أذكار الصباح", icon: "fa-sun" },
        { id: "evening", name: "🌙 أذكار المساء", icon: "fa-moon" },
        { id: "sleep", name: "😴 أذكار النوم", icon: "fa-bed" },
        { id: "wakeup", name: "☀️ أذكار الاستيقاظ", icon: "fa-sunrise" },
        { id: "afterPrayer", name: "🕌 بعد الصلاة", icon: "fa-mosque" },
        { id: "food", name: "🍽️ الطعام والشراب", icon: "fa-utensils" },
        { id: "home", name: "🏠 الدخول والخروج", icon: "fa-door-open" },
        { id: "mosque", name: "🕌 المسجد", icon: "fa-place-of-worship" },
        { id: "wudu", name: "💧 الوضوء", icon: "fa-hand-sparkles" },
        { id: "adhan", name: "🔊 الأذان", icon: "fa-bullhorn" },
        { id: "distress", name: "🤲 الكرب والهم", icon: "fa-hand-holding-heart" },
        { id: "general", name: "📿 أذكار عامة", icon: "fa-pray" }
    ];
    
    container.innerHTML = `
        <div style="padding: 0 16px;">
            <!-- عداد التسبيح في المنتصف أعلى الصفحة -->
            <div style="display: flex; justify-content: center; margin-bottom: 25px;">
                <button class="cat-btn" onclick="showTasbeehCounter()" style="
                    background: linear-gradient(135deg, var(--primary) 0%, #B49025 100%);
                    color: #000;
                    padding: 14px 40px;
                    border-radius: 60px;
                    font-size: 1.1rem;
                    font-weight: bold;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    box-shadow: 0 8px 25px rgba(212, 175, 55, 0.3);
                    transition: transform 0.2s;
                " onmouseenter="this.style.transform='scale(1.05)'" onmouseleave="this.style.transform='scale(1)'">
                    <i class="fas fa-circle" style="font-size: 1.2rem;"></i>
                    📿 عداد التسبيح
                    <span style="background: rgba(0,0,0,0.15); padding: 2px 12px; border-radius: 30px; font-size: 0.8rem;">
                        ${getTotalTasbeehCount()}
                    </span>
                </button>
            </div>
            
            <!-- الأقسام في شبكة 3 أعمدة -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 20px;">
                ${orderedCategories.map((cat, i) => `
                    <div onclick="loadAzkar('${cat.id}')" style="
                        background: var(--surface);
                        border-radius: 16px;
                        padding: 16px 10px;
                        text-align: center;
                        border: 2px solid ${i < 3 ? 'var(--primary)' : 'var(--border)'};
                        cursor: pointer;
                        transition: all 0.2s;
                        box-shadow: ${i < 3 ? '0 4px 15px rgba(212, 175, 55, 0.15)' : 'none'};
                    " onmouseenter="this.style.transform='translateY(-3px)'; this.style.boxShadow='0 8px 25px rgba(0,0,0,0.15)'" 
                       onmouseleave="this.style.transform='translateY(0)'; this.style.boxShadow='${i < 3 ? '0 4px 15px rgba(212, 175, 55, 0.15)' : 'none'}'">
                        <div style="font-size: 1.8rem; margin-bottom: 5px;">${cat.icon ? `<i class="fas ${cat.icon}"></i>` : ''}</div>
                        <div style="font-size: 0.8rem; font-weight: bold; color: var(--text);">${cat.name}</div>
                        <div style="font-size: 0.65rem; color: var(--text-muted); margin-top: 3px;">
                            ${AZKAR_COMPLETE[cat.id]?.length || 0} ذكر
                        </div>
                        ${i < 3 ? `<div style="font-size: 0.55rem; color: var(--primary); margin-top: 4px;">⭐ مميز</div>` : ''}
                    </div>
                `).join('')}
            </div>
            
            <!-- منطقة عرض الأذكار -->
            <div id="azkarList" style="margin-top: 10px;"></div>
        </div>
    `;
    
    
    loadAzkar('morning');
}

// تحديث دالة loadAzkar لتظهر الأذكار بشكل منظم
function loadAzkar(cat, btn) {
    const azkar = AZKAR_COMPLETE[cat];
    if (!azkar) return;
    
    const container = document.getElementById('azkarList');
    if (!container) return;
    
    // الحصول على اسم القسم
    const categoryNames = {
        morning: "🌅 أذكار الصباح",
        evening: "🌙 أذكار المساء",
        sleep: "😴 أذكار النوم",
        wakeup: "☀️ أذكار الاستيقاظ",
        afterPrayer: "🕌 أذكار بعد الصلاة",
        food: "🍽️ أذكار الطعام والشراب",
        home: "🏠 أذكار الدخول والخروج",
        mosque: "🕌 أذكار المسجد",
        wudu: "💧 أذكار الوضوء",
        adhan: "🔊 أذكار الأذان",
        distress: "🤲 أذكار الكرب والهم",
        general: "📿 أذكار عامة"
    };
    
    const catName = categoryNames[cat] || cat;
    
    container.innerHTML = `
        <div style="background: var(--surface); border-radius: 20px; padding: 16px; border: 1px solid var(--border); margin-bottom: 15px;">
            <h3 style="color: var(--primary); margin-bottom: 12px; text-align: center;">${catName}</h3>
            <div style="display: flex; flex-direction: column; gap: 10px;">
                ${azkar.map((z, i) => `
                    <div class="azkar-card" onclick="countZikr(this, ${z.count})" style="
                        background: var(--surface-2);
                        border-radius: 16px;
                        padding: 14px 16px;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        gap: 12px;
                        cursor: pointer;
                        transition: all 0.2s;
                        border-right: 3px solid transparent;
                    " onmouseenter="this.style.borderRightColor='var(--primary)'" 
                       onmouseleave="this.style.borderRightColor='transparent'">
                        <div style="flex: 1; font-size: 0.95rem; line-height: 1.6; color: var(--text);">${z.text}</div>
                        <div class="azkar-count" style="
                            background: var(--primary);
                            color: #000;
                            padding: 4px 14px;
                            border-radius: 30px;
                            font-size: 0.8rem;
                            font-weight: bold;
                            min-width: 35px;
                            text-align: center;
                            flex-shrink: 0;
                        ">${z.count}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
   
    document.querySelectorAll('#azkarCats .cat-btn')?.forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}


function countZikr(el, max) {
    const countSpan = el.querySelector('.azkar-count');
    if (!countSpan) return;
    
    let current = parseInt(countSpan.innerText);
    if (isNaN(current)) current = max;
    
    if (current > 1) {
        countSpan.innerText = current - 1;
        // تحديث العداد الكلي
        updateTotalTasbeehDisplay();
        if (navigator.vibrate) navigator.vibrate(30);
    } else {
        el.classList.add('done');
        countSpan.innerText = '✓';
        el.style.opacity = '0.7';
        if (navigator.vibrate) navigator.vibrate([30, 30, 30]);
    }
    toast('✅ تسبيحة');
}


let filteredHadiths = [...HADITHS_DATA];
let currentSearchTerm = '';

function showHadithView() {
    const container = document.getElementById('dynamicView');
    container.innerHTML = `
        <div style="margin: 0 24px 20px;">
            <!-- حقل البحث -->
            <div style="background: var(--surface); border-radius: 20px; padding: 15px; margin-bottom: 20px; border: 1px solid var(--border);">
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <div style="flex: 1; position: relative;">
                        <i class="fas fa-search" style="position: absolute; right: 15px; top: 50%; transform: translateY(-50%); color: var(--text-muted);"></i>
                        <input type="text" id="searchHadithInput" placeholder="اكتب موضوع البحث (مثل: الرحمة، الصلاة، البخاري)..." style="
                            width: 100%;
                            padding: 12px 40px 12px 15px;
                            background: var(--surface-2);
                            border: 1px solid var(--border);
                            border-radius: 30px;
                            color: var(--text);
                            font-size: 0.9rem;
                            outline: none;
                        ">
                    </div>
                    <button class="cat-btn" id="searchBtn" style="background: var(--primary); color: #000;">
                        <i class="fas fa-search"></i> بحث
                    </button>
                </div>
                <div id="searchInfo" style="margin-top: 10px; font-size: 0.75rem; color: var(--text-muted); display: none;">
                    <i class="fas fa-info-circle"></i> <span id="searchResultCount"></span>
                </div>
            </div>
            
            <!-- عرض الحديث العشوائي أو نتائج البحث -->
            <div id="hadithDisplayArea">
                <div class="hadith-card" id="hadithCard">
                    <div class="hadith-text" id="hadithText">—</div>
                    <div class="hadith-source" id="hadithSource"></div>
                    <div class="hadith-explanation" id="hadithExplanation"></div>
                </div>
                <div style="display:flex; gap:10px; margin: 15px 0;">
                    <button class="cat-btn" onclick="randomHadith()"><i class="fas fa-random"></i> حديث عشوائي</button>
                    <button class="cat-btn" onclick="copyHadith()"><i class="fas fa-copy"></i> نسخ الحديث</button>
                </div>
            </div>
            
            <!-- نتائج البحث المتعددة -->
            <div id="searchResultsArea" style="display: none;">
                <div style="margin-bottom: 15px;">
                    <h4 style="color: var(--primary); margin-bottom: 10px;"><i class="fas fa-list"></i> نتائج البحث</h4>
                </div>
                <div id="searchResultsList" style="display: flex; flex-direction: column; gap: 15px;"></div>
            </div>
        </div>
    `;
    
    // إضافة حدث البحث عند الضغط على الزر
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchHadithInput');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            performSearchAndClear();
        });
    }
    
    // إضافة حدث البحث عند الضغط على Enter
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearchAndClear();
            }
        });
    }
    
    randomHadith();
}

function performSearchAndClear() {
    const searchInput = document.getElementById('searchHadithInput');
    const searchTerm = searchInput.value.trim();
    
    if (!searchTerm) {
        toast('الرجاء إدخال كلمة للبحث');
        return;
    }
    
    // حفظ كلمة البحث للتمييز
    currentSearchTerm = searchTerm;
    const term = searchTerm.toLowerCase();
    
    // البحث في جميع الأحاديث
    filteredHadiths = HADITHS_DATA.filter(hadith => {
        return hadith.text.toLowerCase().includes(term) ||
               hadith.source.toLowerCase().includes(term) ||
               hadith.explanation.toLowerCase().includes(term);
    });
    
    const resultCount = filteredHadiths.length;
    
    // مسح حقل البحث
    searchInput.value = '';
    
    if (resultCount === 0) {
        document.getElementById('searchInfo').style.display = 'block';
        document.getElementById('searchResultCount').innerHTML = `🔍 لم يتم العثور على نتائج لـ "${searchTerm}"`;
        document.getElementById('hadithDisplayArea').style.display = 'none';
        document.getElementById('searchResultsArea').style.display = 'none';
        return;
    }
    
    // عرض نتائج البحث
    document.getElementById('searchInfo').style.display = 'block';
    document.getElementById('searchResultCount').innerHTML = `🔍 تم العثور على ${resultCount} حديث${resultCount > 1 ? 'اً' : ''} عن "${searchTerm}"`;
    document.getElementById('hadithDisplayArea').style.display = 'none';
    document.getElementById('searchResultsArea').style.display = 'block';
    
    // عرض قائمة النتائج
    const resultsContainer = document.getElementById('searchResultsList');
    resultsContainer.innerHTML = filteredHadiths.map((hadith, index) => `
        <div class="hadith-card" style="cursor: pointer;" onclick="showHadithFromSearch(${index})">
            <div class="hadith-text">${highlightText(hadith.text, searchTerm)}</div>
            <div class="hadith-source" style="margin-top: 10px;">📚 المصدر: ${hadith.source}</div>
            <div class="hadith-explanation" style="margin-top: 8px;">💡 الشرح: ${highlightText(hadith.explanation.substring(0, 150), searchTerm)}${hadith.explanation.length > 150 ? '...' : ''}</div>
            <div style="margin-top: 10px; font-size: 0.7rem; color: var(--primary);">
                <i class="fas fa-chevron-left"></i> اضغط لقراءة الحديث كاملاً
            </div>
        </div>
    `).join('');
    
    toast(`🔍 تم العثور على ${resultCount} حديث`);
}

function showHadithFromSearch(index) {
    const hadith = filteredHadiths[index];
    currentHadith = hadith;
    
    // عرض الحديث في منطقة العرض الرئيسية
    document.getElementById('hadithText').innerHTML = highlightText(hadith.text, currentSearchTerm);
    document.getElementById('hadithSource').innerHTML = `📚 المصدر: ${hadith.source}`;
    document.getElementById('hadithExplanation').innerHTML = `💡 الشرح: ${highlightText(hadith.explanation, currentSearchTerm)}`;
    
    // إظهار منطقة العرض وإخفاء نتائج البحث
    document.getElementById('hadithDisplayArea').style.display = 'block';
    document.getElementById('searchResultsArea').style.display = 'none';
    document.getElementById('searchInfo').style.display = 'none';
    
    // تمرير إلى الأعلى
    document.getElementById('hadithDisplayArea').scrollIntoView({ behavior: 'smooth' });
}

function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<span style="background: var(--primary); color: #000; padding: 2px 4px; border-radius: 6px; font-weight: bold;">$1</span>');
}

function randomHadith() {
    const random = HADITHS_DATA[Math.floor(Math.random() * HADITHS_DATA.length)];
    currentHadith = random;
    document.getElementById('hadithText').innerHTML = random.text;
    document.getElementById('hadithSource').innerHTML = `📚 المصدر: ${random.source}`;
    document.getElementById('hadithExplanation').innerHTML = `💡 الشرح: ${random.explanation}`;
    
    // إظهار منطقة العرض وإخفاء نتائج البحث
    document.getElementById('hadithDisplayArea').style.display = 'block';
    document.getElementById('searchResultsArea').style.display = 'none';
    document.getElementById('searchInfo').style.display = 'none';
}

function copyHadith() {
    if (currentHadith) {
        navigator.clipboard.writeText(`${currentHadith.text}\n\nالمصدر: ${currentHadith.source}\n\nالشرح: ${currentHadith.explanation}`);
        toast('تم نسخ الحديث');
    }
}


// =====================================================================================
// ===================== واجهة فاخرة مشتركة (الأدعية + قصص الأنبياء + قصص القرآن) =====================
// =====================================================================================

// ---------- الأنماط (تُحقن مرة واحدة) + المسافة بين هيدر القسم والمحتوى ----------
(function injectPremiumStyles() {
    if (document.getElementById('premiumUiStyles')) return;

    const star = 'data:image/svg+xml;utf8,' + encodeURIComponent(
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><g fill='none' stroke='white' stroke-width='1'>" +
        "<rect x='22' y='22' width='56' height='56'/><rect x='22' y='22' width='56' height='56' transform='rotate(45 50 50)'/>" +
        "<circle cx='50' cy='50' r='40'/><circle cx='50' cy='50' r='30'/></g></svg>"
    );

    const css = `
/* مسافة بسيطة بين هيدر القسم (المصحف، الأدعية...) والمحتوى */
#dynamicView{padding-top:18px}

.pz-wrap,.pz-overlay{--pz-gold:#D4AF37;--pz-gold-soft:rgba(212,175,55,.14);--pz-gold-line:rgba(212,175,55,.38)}
[data-theme="light"] .pz-wrap,[data-theme="light"] .pz-overlay{--pz-gold:#A07A12;--pz-gold-soft:rgba(160,122,18,.12);--pz-gold-line:rgba(160,122,18,.35)}
.pz-wrap{padding:0 16px 32px;max-width:880px;margin:0 auto}

/* ===== البانر ===== */
.pz-hero{position:relative;overflow:hidden;isolation:isolate;border-radius:28px;padding:28px 20px 24px;text-align:center;color:#fff;margin-bottom:18px;
  background:radial-gradient(120% 90% at 85% -10%,rgba(255,255,255,.22),transparent 55%),linear-gradient(140deg,var(--pz-a1),var(--pz-a2));
  box-shadow:0 20px 40px -18px var(--pz-a1),inset 0 0 0 1px rgba(255,255,255,.14)}
.pz-hero::before{content:"";position:absolute;width:260px;height:260px;left:-70px;top:-80px;background:url("${star}") center/contain no-repeat;opacity:.16;z-index:-1;animation:pz-spin 80s linear infinite}
.pz-hero::after{content:"";position:absolute;width:180px;height:180px;right:-50px;bottom:-70px;background:url("${star}") center/contain no-repeat;opacity:.12;z-index:-1;animation:pz-spin 60s linear infinite reverse}
.pz-hero-ico{width:64px;height:64px;margin:0 auto 12px;border-radius:20px;display:grid;place-items:center;font-size:1.7rem;color:#fff;background:rgba(255,255,255,.16);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35),0 8px 20px rgba(0,0,0,.18)}
.pz-hero h2{font-family:'Amiri',serif;font-size:1.7rem;margin:0 0 4px;color:#fff;font-weight:700}
.pz-orn{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px auto 10px;color:#FFE9A6;font-size:.85rem}
.pz-orn::before,.pz-orn::after{content:"";height:1px;width:56px;background:linear-gradient(90deg,transparent,rgba(255,233,166,.9))}
.pz-orn::after{transform:scaleX(-1)}
.pz-verse{font-family:'Amiri',serif;font-size:1.18rem;line-height:2;color:#fff;margin:0}
.pz-ref{display:block;font-family:inherit;font-size:.74rem;color:rgba(255,255,255,.75);margin-top:2px}
.pz-stats{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin-top:14px}
.pz-stat{padding:6px 14px;border-radius:999px;font-size:.76rem;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.25);color:#fff}
.pz-stat b{color:#FFE9A6;margin-inline-end:5px;font-size:.9rem}

/* ===== البحث والعناوين ===== */
.pz-search{position:relative;margin-bottom:16px}
.pz-search i{position:absolute;top:50%;right:16px;transform:translateY(-50%);color:var(--text-muted);pointer-events:none}
.pz-search input{width:100%;box-sizing:border-box;padding:14px 44px 14px 16px;border-radius:16px;border:1px solid var(--border);background:var(--surface);color:var(--text);font:inherit;font-size:.92rem;outline:none;transition:border-color .2s,box-shadow .2s}
.pz-search input:focus{border-color:var(--pz-a1);box-shadow:0 0 0 4px var(--pz-gold-soft)}
.pz-title{display:flex;align-items:center;gap:10px;margin:4px 2px 12px;color:var(--text);font-weight:700;font-size:.95rem}
.pz-title::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--border))}
.pz-title span{order:3;color:var(--text-muted);font-weight:500;font-size:.75rem}
.pz-foot{text-align:center;margin:22px 0 4px;font-size:.78rem;color:var(--text-muted)}
.pz-empty{grid-column:1/-1;text-align:center;padding:36px 16px;color:var(--text-muted)}
.pz-empty i{font-size:2rem;display:block;margin-bottom:10px;color:var(--pz-gold)}

/* ===== بطاقات الأنبياء والقصص ===== */
.pz-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
@media(min-width:640px){.pz-grid{grid-template-columns:repeat(3,1fr);gap:14px}}
.pz-card{position:relative;overflow:hidden;cursor:pointer;text-align:center;padding:20px 12px 16px;border-radius:22px;background:var(--surface);border:1px solid var(--border);
  transition:transform .25s ease,box-shadow .25s ease,border-color .25s;animation:pz-rise .5s backwards;animation-delay:calc(var(--i,0)*35ms);-webkit-tap-highlight-color:transparent;outline:none}
.pz-card::before{content:"";position:absolute;inset:0 0 auto 0;height:3px;background:linear-gradient(90deg,transparent,var(--pz-gold),transparent);opacity:.55}
.pz-card:hover,.pz-card:focus-visible{transform:translateY(-4px);border-color:var(--pz-gold);box-shadow:0 14px 30px -14px rgba(0,0,0,.45)}
.pz-card:active{transform:scale(.97)}
.pz-badge{position:relative;width:56px;height:56px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:1.25rem;font-weight:700;font-family:'Amiri',serif;background:linear-gradient(140deg,var(--pz-a1),var(--pz-a2));box-shadow:0 8px 18px -6px var(--pz-a1)}
.pz-badge::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:1.5px solid var(--pz-gold);opacity:.7}
.pz-card h4{margin:0 0 4px;font-family:'Amiri',serif;font-size:1.12rem;color:var(--text);font-weight:700;line-height:1.5}
.pz-desc{font-size:.74rem;line-height:1.6;color:var(--text-muted);min-height:2.4em}
.pz-chip{display:inline-flex;align-items:center;justify-content:center;gap:5px;max-width:100%;margin-top:10px;padding:4px 10px;border-radius:999px;font-size:.68rem;line-height:1.5;color:var(--pz-gold);background:var(--pz-gold-soft)}

/* ===== أقسام الأدعية (شرائح أفقية) ===== */
.pz-chips{display:flex;gap:8px;overflow-x:auto;margin:0 -16px 8px;padding:4px 16px 12px;scroll-snap-type:x proximity;scrollbar-width:none}
.pz-chips::-webkit-scrollbar{display:none}
.pz-cat{flex:0 0 auto;scroll-snap-align:center;display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text);font:inherit;font-size:.84rem;cursor:pointer;transition:all .2s;white-space:nowrap}
.pz-cat i{color:var(--pz-a1)}
.pz-cat small{font-size:.68rem;padding:1px 7px;border-radius:999px;background:var(--pz-gold-soft);color:var(--pz-gold)}
.pz-cat.active{color:#fff;border-color:transparent;background:linear-gradient(135deg,var(--pz-a1),var(--pz-a2));box-shadow:0 8px 18px -8px var(--pz-a1)}
.pz-cat.active i{color:#fff}
.pz-cat.active small{background:rgba(255,255,255,.22);color:#fff}

/* ===== بطاقات الأدعية ===== */
.pz-list{display:flex;flex-direction:column;gap:12px}
.pz-dua{position:relative;overflow:hidden;padding:16px 18px 12px;border-radius:22px;background:var(--surface);border:1px solid var(--border);cursor:pointer;
  transition:transform .25s,border-color .25s,box-shadow .25s;animation:pz-rise .45s backwards;animation-delay:calc(var(--i,0)*40ms);-webkit-tap-highlight-color:transparent}
.pz-dua::before{content:"";position:absolute;top:0;bottom:0;right:0;width:4px;background:linear-gradient(180deg,var(--pz-a1),var(--pz-gold));opacity:.85}
.pz-dua:hover{transform:translateY(-3px);border-color:var(--pz-gold);box-shadow:0 14px 30px -16px rgba(0,0,0,.5)}
.pz-dua:active{transform:scale(.985)}
.pz-dua-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.pz-dua-num{flex:0 0 auto;width:34px;height:34px;border-radius:12px;display:grid;place-items:center;font-size:.85rem;font-weight:700;color:#fff;background:linear-gradient(140deg,var(--pz-a1),var(--pz-a2))}
.pz-dua-name{flex:1;min-width:0;font-weight:700;color:var(--text);font-size:.98rem;line-height:1.5}
.pz-dua-text{font-family:'Amiri',serif;font-size:1.14rem;line-height:2;color:var(--text);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.pz-dua-bot{display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:10px;border-top:1px dashed var(--border)}
.pz-src{flex:1;display:flex;align-items:center;gap:6px;font-size:.72rem;color:var(--text-muted);min-width:0}
.pz-src i{color:var(--pz-gold)}
.pz-mini{width:34px;height:34px;border-radius:11px;border:1px solid var(--border);background:transparent;color:var(--text-muted);display:grid;place-items:center;cursor:pointer;transition:all .2s;font-size:.85rem}
.pz-mini:hover{color:var(--pz-gold);border-color:var(--pz-gold)}
.pz-tag{flex:0 0 auto;font-size:.66rem;padding:2px 8px;border-radius:999px;background:var(--pz-gold-soft);color:var(--pz-gold)}

/* ===== نافذة القراءة الفاخرة ===== */
.modal-overlay.pz-overlay{position:fixed;inset:0;z-index:2000;display:flex;align-items:flex-end;justify-content:center;padding:0;background:rgba(2,6,23,.74);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:pz-fade .25s both}
.modal-overlay.pz-overlay.pz-fullpage{align-items:stretch;padding:0;background:var(--bg);backdrop-filter:none;-webkit-backdrop-filter:none}
.pz-sheet{position:relative;width:100%;max-width:760px;height:92vh;height:92dvh;display:flex;flex-direction:column;overflow:hidden;border-radius:30px 30px 0 0;background:var(--surface);border:1px solid var(--border);border-bottom:0;box-shadow:0 -20px 60px rgba(0,0,0,.45);animation:pz-slide .38s cubic-bezier(.2,.9,.3,1) both}
.pz-sheet.pz-fullpage{max-width:none;width:100%;height:100vh;height:100dvh;max-height:none;border-radius:0;border:0;box-shadow:none;background:var(--bg)}
.pz-sheet.pz-fullpage .pz-grab{display:none}
.pz-sheet.pz-fullpage .pz-sh{padding:calc(14px + env(safe-area-inset-top,0px)) 56px 16px}
.pz-sheet.pz-fullpage .pz-x{top:calc(12px + env(safe-area-inset-top,0px));left:auto;right:14px;width:40px;height:40px;border-radius:12px}
.pz-sheet.pz-fullpage .pz-tb{max-width:740px;width:100%;margin:0 auto;box-sizing:border-box;background:var(--bg)}
.pz-sheet.pz-fullpage .pz-sb{padding:18px 16px 32px}
.pz-sheet.pz-fullpage .pz-read{max-width:720px}
.pz-sheet.pz-compact{height:auto;max-height:90vh;max-height:90dvh}
@media(min-width:760px){
  .modal-overlay.pz-overlay:not(.pz-fullpage){align-items:center;padding:24px}
  .pz-sheet:not(.pz-fullpage){height:min(88vh,880px);border-radius:30px;border-bottom:1px solid var(--border)}
  .pz-sheet.pz-compact{height:auto}
}
.pz-sh{position:relative;flex:0 0 auto;overflow:hidden;isolation:isolate;padding:12px 60px 16px;text-align:center;color:#fff;
  background:radial-gradient(120% 100% at 80% -20%,rgba(255,255,255,.22),transparent 55%),linear-gradient(140deg,var(--pz-a1),var(--pz-a2))}
.pz-sh::before{content:"";position:absolute;width:220px;height:220px;left:-60px;top:-70px;background:url("${star}") center/contain no-repeat;opacity:.15;z-index:-1;animation:pz-spin 80s linear infinite}
.pz-grab{width:42px;height:4px;border-radius:4px;background:rgba(255,255,255,.4);margin:0 auto 12px}
.pz-x{position:absolute;top:14px;left:14px;width:38px;height:38px;border-radius:12px;border:0;background:rgba(255,255,255,.18);color:#fff;display:grid;place-items:center;cursor:pointer;font-size:1rem;transition:background .2s}
.pz-x:hover{background:rgba(255,255,255,.32)}
.pz-sh h3{margin:2px 0 4px;font-family:'Amiri',serif;font-size:1.5rem;color:#fff;font-weight:700;line-height:1.5}
.pz-sub{font-size:.8rem;color:rgba(255,255,255,.9)}
.pz-sh .pz-chip{background:rgba(255,255,255,.16);color:#FFE9A6;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
.pz-tb{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px;border-bottom:1px solid var(--border);background:var(--surface)}
.pz-tb-g{display:flex;gap:6px;align-items:center}
.pz-tbtn{min-width:36px;height:36px;padding:0 10px;border-radius:11px;border:1px solid var(--border);background:transparent;color:var(--text);cursor:pointer;font:inherit;font-size:.85rem;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:all .2s}
.pz-tbtn:hover:not(:disabled){border-color:var(--pz-gold);color:var(--pz-gold)}
.pz-tbtn:disabled{opacity:.4;cursor:default}
.pz-tbtn.pz-static{cursor:default;pointer-events:none;color:var(--text-muted);border-style:dashed}
.pz-count{font-size:.78rem;color:var(--text-muted)}
.pz-prog{flex:0 0 3px;height:3px;background:var(--border)}
.pz-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--pz-a1),var(--pz-gold));transition:width .12s}
.pz-sb{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:20px 14px 30px;background:var(--bg)}
.pz-read{max-width:660px;margin:0 auto;padding:24px 20px;border-radius:22px;background:#162033;border:1px solid rgba(212,175,55,.22);box-shadow:0 10px 30px rgba(0,0,0,.22);font-family:'Amiri','Noto Naskh Arabic',serif;font-size:var(--pz-fs,1.22rem);line-height:2.25;color:#F1F5F9;text-align:justify;letter-spacing:.01em}
[data-theme="light"] .pz-read{background:#FBF8F1;border-color:rgba(160,122,18,.26);box-shadow:0 8px 24px rgba(15,23,42,.06);color:#1E293B}
.pz-read p{margin:0 0 1.15em}
.pz-read h3{font-size:1.18em;color:var(--pz-gold);margin:1.5em 0 .65em;text-align:center}
.pz-read strong{color:var(--pz-gold)}
.pz-ayah{display:block;margin:1em 0;padding:.7em 1em;border-radius:16px;text-align:center;color:var(--pz-gold);background:var(--pz-gold-soft);border:1px solid var(--pz-gold-line);line-height:2.2}
.pz-end{margin:26px auto 0;text-align:center;color:var(--pz-gold);font-size:1.1rem;letter-spacing:8px}
.pz-load{text-align:center;padding:60px 10px;color:var(--text-muted)}
.pz-spin{width:46px;height:46px;margin:0 auto 14px;border-radius:50%;border:3px solid var(--pz-gold-soft);border-top-color:var(--pz-gold);animation:pz-spin .9s linear infinite}
.pz-missing{text-align:center;padding:34px 12px;color:var(--text-muted);line-height:1.9}
.pz-missing .pz-mi{width:74px;height:74px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;font-size:1.8rem;color:var(--pz-gold);background:var(--pz-gold-soft)}
.pz-missing b{display:block;color:var(--text);font-size:1.05rem}
.pz-missing code{display:inline-block;direction:ltr;margin-top:6px;padding:3px 12px;border-radius:10px;background:rgba(128,128,128,.16);color:var(--text);font-size:.85rem}
.pz-sf{flex:0 0 auto;display:flex;gap:8px;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--border);background:var(--surface)}
.pz-btn{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;border-radius:14px;border:1px solid var(--border);background:transparent;color:var(--text);font:inherit;font-size:.88rem;cursor:pointer;transition:all .2s;white-space:nowrap}
.pz-btn:hover:not(:disabled){border-color:var(--pz-gold);color:var(--pz-gold)}
.pz-btn:disabled{opacity:.4;cursor:default}
.pz-btn.icon{flex:0 0 46px}
.pz-btn.main{flex:1.4;border:0;color:#fff;background:linear-gradient(135deg,var(--pz-a1),var(--pz-a2));box-shadow:0 10px 20px -10px var(--pz-a1)}
.pz-btn.main:hover:not(:disabled){color:#fff;filter:brightness(1.1)}

/* عرض الدعاء داخل النافذة */
.pz-frame{position:relative;margin:14px auto 6px;max-width:560px;padding:34px 20px 26px;border-radius:26px;border:1px solid var(--pz-gold-line);text-align:center;background:linear-gradient(180deg,var(--pz-gold-soft),transparent)}
.pz-frame::before{content:"❖";position:absolute;top:-14px;left:50%;transform:translateX(-50%);padding:0 12px;background:var(--surface);color:var(--pz-gold);font-size:1.1rem}
.pz-dua-big{font-family:'Amiri',serif;font-size:var(--pz-fs,1.5rem);line-height:2.3;color:var(--text)}
.pz-src-big{display:inline-flex;align-items:center;gap:8px;margin-top:18px;padding:6px 14px;border-radius:999px;font-size:.8rem;color:var(--pz-gold);background:var(--pz-gold-soft)}

@keyframes pz-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes pz-fade{from{opacity:0}to{opacity:1}}
@keyframes pz-slide{from{transform:translateY(60px);opacity:0}to{transform:none;opacity:1}}
@keyframes pz-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.pz-card,.pz-dua,.pz-sheet,.pz-hero::before,.pz-hero::after,.pz-sh::before{animation:none!important}}
`;
    const s = document.createElement('style');
    s.id = 'premiumUiStyles';
    s.textContent = css;
    document.head.appendChild(s);
})();

// ---------- أدوات مشتركة ----------
const PZ = {
    cache: new Map(),
    acc: {
        prophets: ['#10B981', '#047857'],
        stories:  ['#E11D74', '#881337'],
        dua:      ['#8B5CF6', '#5B21B6']
    },
    esc: s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    num: n => Number(n).toLocaleString('ar-EG', { useGrouping: false }),
    norm: t => (typeof normAr === 'function' ? normAr(t) : String(t || '').toLowerCase()),

    copyText: async function (text, msg) {
        try { await navigator.clipboard.writeText(text); }
        catch (e) {
            const ta = document.createElement('textarea');
            ta.value = text; ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); } catch (_) {}
            ta.remove();
        }
        if (msg) toast(msg);
    },
    share: async function (title, text) {
        if (navigator.share) {
            try { await navigator.share({ title: title, text: text }); return; }
            catch (e) { if (e && e.name === 'AbortError') return; }
        }
        PZ.copyText(text, 'تم النسخ');
    },
    flash: function (btn, html, ms) {
        if (!btn) return;
        if (btn._pzOld === undefined) btn._pzOld = btn.innerHTML;
        btn.innerHTML = html;
        clearTimeout(btn._pzT);
        btn._pzT = setTimeout(() => { btn.innerHTML = btn._pzOld; btn._pzOld = undefined; }, ms || 1500);
    },

    // تحويل نص القصة إلى فقرات منسقة (الآيات بين ﴿ ﴾ تظهر بتصميم خاص، والسطر الذي يبدأ بـ # عنوان)
    render: function (raw) {
        const fmt = l => PZ.esc(l)
            .replace(/﴿([^﴾]*)﴾/g, '<span class="pz-ayah">﴿$1﴾</span>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        const out = [];
        String(raw).replace(/\r/g, '').split('\n').forEach(line => {
            const l = line.trim();
            if (!l) return;
            if (/^#{1,3}\s+/.test(l)) out.push('<h3>' + fmt(l.replace(/^#{1,3}\s+/, '')) + '</h3>');
            else out.push('<p>' + fmt(l) + '</p>');
        });
        out.push('<div class="pz-end">✦ ✦ ✦</div>');
        return out.join('');
    },

    // جلب نص قصة من ملف txt مع حفظ محلي دائم (localStorage + CacheStorage) للعمل بدون إنترنت
    fetchStory: async function (key, file) {
        if (PZ.cache.has(key)) return PZ.cache.get(key);
        const lsKey = 'alfath.story.' + key;
        try {
            const saved = localStorage.getItem(lsKey);
            if (saved && saved.trim()) {
                PZ.cache.set(key, saved);
                return saved;
            }
        } catch (e) {}
        if ('caches' in window) {
            try {
                const hit = await caches.match(file, { ignoreSearch: true });
                if (hit && hit.ok) {
                    const ct = await hit.text();
                    if (ct.trim() && !/^\s*<(!doctype|html)/i.test(ct)) {
                        PZ.cache.set(key, ct);
                        try { localStorage.setItem(lsKey, ct); } catch (e) {}
                        return ct;
                    }
                }
            } catch (e) {}
        }
        try {
            const r = await fetch(file);
            if (!r.ok) return null;
            const t = await r.text();
            if (!t.trim() || /^\s*<(!doctype|html)/i.test(t)) return null;
            PZ.cache.set(key, t);
            try { localStorage.setItem(lsKey, t); } catch (e) {}
            if ('caches' in window) {
                caches.open('alfath-stories-v1').then(c => c.put(file, new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))).catch(() => {});
            }
            return t;
        } catch (e) { return null; }
    },
    preloadAllStories: function () {
        if (PZ._preloaded || !navigator.onLine) return;
        PZ._preloaded = true;
        const tasks = [];
        if (typeof prophetsList !== 'undefined') prophetsList.forEach(p => tasks.push(['p:' + p.nameEn, p.nameEn + '.txt']));
        if (typeof quranStoriesList !== 'undefined') quranStoriesList.forEach(s => tasks.push(['q:' + s.nameEn, s.nameEn + '.txt']));
        let idx = 0;
        function next() {
            if (idx >= tasks.length) return;
            const [k, f] = tasks[idx++];
            PZ.fetchStory(k, f).finally(() => setTimeout(next, 60));
        }
        next();
    },

    // ---------- بطاقات القصص/الأنبياء مع بحث ----------
    cardsView: function (cfg) {
        const c = document.getElementById('dynamicView');
        c.innerHTML = `
        <div class="pz-wrap" style="--pz-a1:${cfg.accent[0]};--pz-a2:${cfg.accent[1]}">
            <div class="pz-hero">
                <div class="pz-hero-ico"><i class="fas ${cfg.icon}"></i></div>
                <h2>${cfg.title}</h2>
                <div class="pz-orn">✦</div>
                <p class="pz-verse">﴿ ${cfg.verse} ﴾<span class="pz-ref">${cfg.ref}</span></p>
                <div class="pz-stats"><span class="pz-stat"><b>${PZ.num(cfg.items.length)}</b>${cfg.statLabel}</span></div>
            </div>
            <div class="pz-search"><i class="fas fa-search"></i><input type="search" placeholder="${cfg.placeholder}" autocomplete="off"></div>
            <div class="pz-title">${cfg.listTitle}<span data-r="count"></span></div>
            <div class="pz-grid" data-r="grid"></div>
            <div class="pz-foot"><i class="fas fa-hand-pointer"></i> ${cfg.hint}</div>
        </div>`;
        const wrap = c.firstElementChild;
        const grid = wrap.querySelector('[data-r="grid"]');
        const count = wrap.querySelector('[data-r="count"]');
        const input = wrap.querySelector('input');

        function draw(q) {
            const rows = cfg.items.map((it, i) => ({ it, i })).filter(({ it }) =>
                !q || PZ.norm([cfg.nameOf(it), it.desc, it.lesson].join(' ')).includes(q));
            count.textContent = PZ.num(rows.length);
            grid.innerHTML = rows.length ? rows.map(({ it, i }, k) => `
                <div class="pz-card" data-i="${i}" style="--i:${Math.min(k, 14)}" role="button" tabindex="0">
                    <div class="pz-badge">${cfg.badgeOf(it, i)}</div>
                    <h4>${PZ.esc(cfg.nameOf(it))}</h4>
                    <div class="pz-desc">${PZ.esc(it.desc)}</div>
                    <span class="pz-chip"><i class="fas fa-lightbulb"></i> الدرس: ${PZ.esc(it.lesson)}</span>
                </div>`).join('')
                : '<div class="pz-empty"><i class="fas fa-search"></i>لا توجد نتائج مطابقة لبحثك</div>';
        }
        draw('');

        let t = null;
        input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => draw(PZ.norm(input.value)), 120); });
        const openFromEvent = e => {
            const card = e.target.closest('.pz-card');
            if (card) cfg.open(Number(card.dataset.i));
        };
        grid.addEventListener('click', openFromEvent);
        grid.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFromEvent(e); }
        });
    },

    // ---------- نافذة القراءة العامة (قصص + أدعية) مع تنقل سابق/تالي وتكبير الخط ----------
    openSheet: function (cfg) {
        let idx = cfg.index, token = 0, clip = null;
        const sc = cfg.scale;
        let scale = sc.def;
        try { scale = parseFloat(localStorage.getItem(sc.key)) || sc.def; } catch (e) {}
        scale = Math.min(sc.max, Math.max(sc.min, scale));

        const ov = document.createElement('div');
        ov.className = 'modal-overlay pz-overlay' + (cfg.fullPage ? ' pz-fullpage' : '');
        ov.style.setProperty('--pz-a1', cfg.accent[0]);
        ov.style.setProperty('--pz-a2', cfg.accent[1]);
        ov.innerHTML = `
        <div class="pz-sheet${cfg.compact ? ' pz-compact' : ''}${cfg.fullPage ? ' pz-fullpage' : ''}" role="dialog" aria-modal="true">
            <div class="pz-sh">
                <div class="pz-grab"></div>
                <button class="pz-x" data-act="close" aria-label="${cfg.fullPage ? 'رجوع' : 'إغلاق'}"><i class="fas ${cfg.fullPage ? 'fa-arrow-right' : 'fa-times'}"></i></button>
                <h3 data-r="title"></h3>
                <div class="pz-sub" data-r="sub"></div>
                <div data-r="chip"></div>
            </div>
            <div class="pz-tb">
                <div class="pz-tb-g">
                    <button class="pz-tbtn" data-act="smaller" aria-label="تصغير الخط"><i class="fas fa-minus"></i></button>
                    <span class="pz-tbtn pz-static"><i class="fas fa-font"></i></span>
                    <button class="pz-tbtn" data-act="bigger" aria-label="تكبير الخط"><i class="fas fa-plus"></i></button>
                </div>
                <span class="pz-count" data-r="count"></span>
            </div>
            <div class="pz-prog"><i data-r="prog"></i></div>
            <div class="pz-sb" data-r="body"></div>
            <div class="pz-sf">
                <button class="pz-btn" data-act="prev"><i class="fas fa-chevron-right"></i> السابق</button>
                <button class="pz-btn main" data-act="copy"><i class="fas fa-copy"></i> نسخ</button>
                <button class="pz-btn icon" data-act="share" aria-label="مشاركة"><i class="fas fa-share-nodes"></i></button>
                <button class="pz-btn" data-act="next">التالي <i class="fas fa-chevron-left"></i></button>
            </div>
        </div>`;
        const sheet = ov.firstElementChild;
        const $r = k => sheet.querySelector('[data-r="' + k + '"]');
        const $a = k => sheet.querySelector('[data-act="' + k + '"]');
        const body = $r('body'), prog = $r('prog');

        function applyScale() {
            sheet.style.setProperty('--pz-fs', scale.toFixed(2) + 'rem');
            $a('smaller').disabled = scale <= sc.min + 0.001;
            $a('bigger').disabled = scale >= sc.max - 0.001;
        }
        function updateProg() {
            const m = body.scrollHeight - body.clientHeight;
            prog.style.width = m > 0 ? Math.min(100, body.scrollTop / m * 100) + '%' : '0';
        }
        function paintHead(it) {
            const h = cfg.head(it);
            $r('title').textContent = h.title;
            $r('sub').textContent = h.sub || '';
            $r('chip').innerHTML = h.chip || '';
            $r('count').textContent = PZ.num(idx + 1) + ' من ' + PZ.num(cfg.items.length);
            $a('prev').disabled = idx <= 0;
            $a('next').disabled = idx >= cfg.items.length - 1;
        }
        async function load() {
            const it = cfg.items[idx], my = ++token;
            paintHead(it);
            body.scrollTop = 0; prog.style.width = '0';
            clip = null; $a('copy').disabled = true; $a('share').disabled = true;
            if (cfg.async) body.innerHTML = '<div class="pz-load"><div class="pz-spin"></div><div>جاري تحميل القصة...</div></div>';
            let res;
            try { res = await cfg.render(it); } catch (e) { res = { html: cfg.missing ? cfg.missing(it) : '', clip: null }; }
            if (my !== token || !ov.isConnected) return;
            clip = res.clip;
            body.innerHTML = res.html;
            $a('copy').disabled = !clip; $a('share').disabled = !clip;
            if (cfg.onLoaded) cfg.onLoaded(res, it);
            updateProg();
        }

        sheet.addEventListener('click', e => {
            const b = e.target.closest('[data-act]');
            if (!b || b.disabled) return;
            const a = b.dataset.act, it = cfg.items[idx];
            if (a === 'close') ov.remove();
            else if (a === 'prev' && idx > 0) { idx--; load(); }
            else if (a === 'next' && idx < cfg.items.length - 1) { idx++; load(); }
            else if (a === 'bigger' || a === 'smaller') {
                scale = Math.min(sc.max, Math.max(sc.min, scale + (a === 'bigger' ? sc.step : -sc.step)));
                try { localStorage.setItem(sc.key, String(scale)); } catch (_) {}
                applyScale(); updateProg();
            }
            else if (a === 'copy' && clip) { PZ.copyText(clip, cfg.copyMsg); PZ.flash(b, '<i class="fas fa-check"></i> تم النسخ'); }
            else if (a === 'share' && clip) PZ.share(cfg.head(it).title, clip.length > 900 ? clip.slice(0, 900) + '…' : clip);
        });
        ov.addEventListener('click', e => { if (e.target === ov) ov.remove(); });
        body.addEventListener('scroll', updateProg, { passive: true });

        applyScale();
        document.body.appendChild(ov);
        load();
        return ov;
    }
};

// =====================================================================================
// ===================== الأدعية =====================
// =====================================================================================
const DUA_CATS = [
    { id: 'quranic',    name: 'أدعية من القرآن',      icon: 'fa-book-quran' },
    { id: 'sunnah',     name: 'أدعية من السنة',       icon: 'fa-mosque' },
    { id: 'repentance', name: 'التوبة والاستغفار',    icon: 'fa-heart' },
    { id: 'prophets',   name: 'أدعية الأنبياء',       icon: 'fa-star' },
    { id: 'sustenance', name: 'الرزق والغنى',         icon: 'fa-hand-holding-usd' },
    { id: 'travel',     name: 'السفر',                icon: 'fa-plane' },
    { id: 'rain',       name: 'الاستسقاء والمطر',     icon: 'fa-cloud-rain' },
    { id: 'dayNight',   name: 'الصباح والمساء',       icon: 'fa-sun' },
    { id: 'general',    name: 'أدعية عامة',           icon: 'fa-pray' }
];
let pzDuaCtx = [];          // الأدعية المعروضة حاليا (للتنقل بالسابق/التالي)
let pzDuaCat = 'quranic';

function pzDuaCatName(id) {
    const c = DUA_CATS.find(x => x.id === id);
    return c ? c.name : '';
}

function showDuaView() {
    const container = document.getElementById('dynamicView');
    const total = DUA_CATS.reduce((s, c) => s + ((DUAS_DATA[c.id] || []).length), 0);
    const a = PZ.acc.dua;

    container.innerHTML = `
    <div class="pz-wrap" style="--pz-a1:${a[0]};--pz-a2:${a[1]}">
        <div class="pz-hero">
            <div class="pz-hero-ico"><i class="fas fa-hands-praying"></i></div>
            <h2>الأدعية المأثورة</h2>
            <div class="pz-orn">✦</div>
            <p class="pz-verse">﴿ وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ ﴾<span class="pz-ref">غافر: 60</span></p>
            <div class="pz-stats">
                <span class="pz-stat"><b>${PZ.num(total)}</b>دعاء</span>
                <span class="pz-stat"><b>${PZ.num(DUA_CATS.length)}</b>أقسام</span>
            </div>
        </div>

        <div class="pz-search"><i class="fas fa-search"></i><input id="duaSearch" type="search" placeholder="ابحث في كل الأدعية..." autocomplete="off"></div>

        <div class="pz-chips" id="duaCats">
            ${DUA_CATS.map(c => `
                <button type="button" class="pz-cat" data-cat="${c.id}">
                    <i class="fas ${c.icon}"></i><span>${c.name}</span><small>${PZ.num((DUAS_DATA[c.id] || []).length)}</small>
                </button>`).join('')}
        </div>

        <div id="duaList"></div>
    </div>`;

    document.getElementById('duaCats').addEventListener('click', e => {
        const b = e.target.closest('.pz-cat');
        if (b) loadDuas(b.dataset.cat, b);
    });

    const list = document.getElementById('duaList');
    list.addEventListener('click', e => {
        const card = e.target.closest('.pz-dua');
        if (!card) return;
        const i = Number(card.dataset.i), d = pzDuaCtx[i];
        if (!d) return;
        const act = e.target.closest('[data-act]');
        if (act) {
            e.stopPropagation();
            if (act.dataset.act === 'copy') { PZ.copyText(pzDuaClip(d), 'تم نسخ الدعاء'); PZ.flash(act, '<i class="fas fa-check"></i>'); }
            else PZ.share(d.name, pzDuaClip(d));
            return;
        }
        pzOpenDuaSheet(pzDuaCtx, i);
    });

    const input = document.getElementById('duaSearch');
    let t = null;
    input.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => {
            const q = PZ.norm(input.value);
            if (!q) { loadDuas(pzDuaCat); return; }
            const res = [];
            DUA_CATS.forEach(c => (DUAS_DATA[c.id] || []).forEach(d => {
                if (PZ.norm(d.name + ' ' + d.text + ' ' + (d.source || '')).includes(q)) res.push(Object.assign({}, d, { cat: c.id }));
            }));
            document.querySelectorAll('#duaCats .pz-cat').forEach(b => b.classList.remove('active'));
            pzRenderDuaList(res, 'نتائج البحث', true);
        }, 140);
    });

    loadDuas(pzDuaCat);
}

// تحميل الأدعية حسب القسم
function loadDuas(cat, btn) {
    const duas = DUAS_DATA[cat];
    if (!duas || !document.getElementById('duaList')) return;
    pzDuaCat = cat;

    const s = document.getElementById('duaSearch');
    if (s && s.value) s.value = '';

    document.querySelectorAll('#duaCats .pz-cat').forEach(b => {
        const on = b.dataset.cat === cat;
        b.classList.toggle('active', on);
        if (on && btn) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    });

    pzRenderDuaList(duas.map(d => Object.assign({}, d, { cat: cat })), pzDuaCatName(cat), false);
}

function pzRenderDuaList(items, title, withCat) {
    pzDuaCtx = items;
    const box = document.getElementById('duaList');
    if (!box) return;
    if (!items.length) {
        box.innerHTML = '<div class="pz-empty"><i class="fas fa-search"></i>لا توجد أدعية مطابقة لبحثك</div>';
        return;
    }
    box.innerHTML = `
        <div class="pz-title">${PZ.esc(title)}<span>${PZ.num(items.length)}</span></div>
        <div class="pz-list">
            ${items.map((d, i) => `
                <div class="pz-dua" data-i="${i}" style="--i:${Math.min(i, 12)}">
                    <div class="pz-dua-top">
                        <div class="pz-dua-num">${PZ.num(i + 1)}</div>
                        <div class="pz-dua-name">${PZ.esc(d.name)}</div>
                        ${withCat ? `<span class="pz-tag">${PZ.esc(pzDuaCatName(d.cat))}</span>` : ''}
                    </div>
                    <div class="pz-dua-text">${PZ.esc(d.text)}</div>
                    <div class="pz-dua-bot">
                        <div class="pz-src"><i class="fas fa-book-open"></i><span>${PZ.esc(d.source || '')}</span></div>
                        <button type="button" class="pz-mini" data-act="copy" aria-label="نسخ"><i class="fas fa-copy"></i></button>
                        <button type="button" class="pz-mini" data-act="share" aria-label="مشاركة"><i class="fas fa-share-nodes"></i></button>
                    </div>
                </div>`).join('')}
        </div>`;
}

function pzDuaClip(d) {
    return d.name + '\n\n' + d.text + (d.source ? '\n\n(' + d.source + ')' : '');
}

function pzOpenDuaSheet(items, index) {
    PZ.openSheet({
        accent: PZ.acc.dua,
        items: items,
        index: index,
        compact: true,
        scale: { key: 'pzDuaScale', def: 1.5, min: 1.1, max: 2.4, step: 0.1 },
        copyMsg: 'تم نسخ الدعاء',
        head: d => ({ title: d.name, sub: pzDuaCatName(d.cat), chip: '' }),
        render: d => ({
            html: `<div class="pz-frame">
                       <div class="pz-dua-big">${PZ.esc(d.text)}</div>
                       ${d.source ? `<div class="pz-src-big"><i class="fas fa-book-open"></i> ${PZ.esc(d.source)}</div>` : ''}
                   </div>`,
            clip: pzDuaClip(d)
        })
    });
}

// توافق مع الاستدعاء القديم
function showDuaModal(name, text, source) {
    pzOpenDuaSheet([{ name: name, text: text, source: source, cat: '' }], 0);
}

function copyDua(text) {
    PZ.copyText(text, 'تم نسخ الدعاء');
    document.querySelector('.modal-overlay')?.remove();
}

// =====================================================================================
// ===================== قصص الأنبياء =====================
// =====================================================================================
const prophetsList = [
    { id: 1, name: "آدم", nameEn: "Adam", desc: "أبو البشر", lesson: "التوبة والإنابة" },
    { id: 2, name: "إدريس", nameEn: "Idris", desc: "أول من خط بالقلم", lesson: "الصبر والعلم" },
    { id: 3, name: "نوح", nameEn: "Noah", desc: "أول رسول", lesson: "الصبر على الدعوة" },
    { id: 4, name: "هود", nameEn: "Hud", desc: "نبي قوم عاد", lesson: "التوكل على الله" },
    { id: 5, name: "صالح", nameEn: "Saleh", desc: "نبي قوم ثمود", lesson: "آية الناقة" },
    { id: 6, name: "إبراهيم", nameEn: "Ibrahim", desc: "أبو الأنبياء", lesson: "التوحيد والتضحية" },
    { id: 7, name: "لوط", nameEn: "Lut", desc: "نبي قوم سدوم", lesson: "النهي عن الفاحشة" },
    { id: 8, name: "إسماعيل", nameEn: "Ismail", desc: "ذبيح الله", lesson: "الصبر والطاعة" },
    { id: 9, name: "إسحاق", nameEn: "Ishaq", desc: "ابن إبراهيم", lesson: "البشارة بالصالحين" },
    { id: 10, name: "يعقوب", nameEn: "Yaqub", desc: "إسرائيل", lesson: "الصبر على البلاء" },
    { id: 11, name: "يوسف", nameEn: "Yusuf", desc: "أحسن القصص", lesson: "العفة والصبر" },
    { id: 12, name: "أيوب", nameEn: "Ayyub", desc: "الصابر", lesson: "الصبر على المرض" },
    { id: 13, name: "شعيب", nameEn: "Shuayb", desc: "خطيب الأنبياء", lesson: "العدل والوفاء" },
    { id: 14, name: "موسى", nameEn: "Musa", desc: "كليم الله", lesson: "الثقة بالله" },
    { id: 15, name: "هارون", nameEn: "Harun", desc: "أخو موسى", lesson: "التعاون على الخير" },
    { id: 16, name: "داود", nameEn: "Dawud", desc: "صاحب المزمور", lesson: "الشكر لله" },
    { id: 17, name: "سليمان", nameEn: "Sulaiman", desc: "أعظم ملك", lesson: "التواضع مع الملك" },
    { id: 18, name: "إلياس", nameEn: "Ilyas", desc: "نبي بني إسرائيل", lesson: "التوحيد" },
    { id: 19, name: "اليسع", nameEn: "Alyasa", desc: "تابع إلياس", lesson: "الدعوة إلى الله" },
    { id: 20, name: "يونس", nameEn: "Yunus", desc: "صاحب الحوت", lesson: "التوبة النصوح" },
    { id: 21, name: "ذو الكفل", nameEn: "DhulKifl", desc: "الصابر", lesson: "الصبر على الأذى" },
    { id: 22, name: "زكريا", nameEn: "Zakariya", desc: "راعي اليتامى", lesson: "الدعاء بالولد" },
    { id: 23, name: "يحيى", nameEn: "Yahya", desc: "سيداً وحصوراً", lesson: "الزهد" },
    { id: 24, name: "عيسى", nameEn: "Isa", desc: "روح الله", lesson: "التوكل والزهد" },
    { id: 25, name: "محمد", nameEn: "Muhammad", desc: "خاتم الأنبياء", lesson: "الرحمة للعالمين" }
];

// الصلاة والسلام المناسبة لكل نبي
function prophetTitle(p) {
    return p.nameEn === 'Muhammad' ? p.name + ' ﷺ' : p.name + ' عليه السلام';
}

let currentStory = null;

function showProphetsView() {
    PZ.preloadAllStories();
    PZ.cardsView({
        accent: PZ.acc.prophets,
        icon: 'fa-star-and-crescent',
        title: 'قصص الأنبياء',
        verse: 'وَكُلًّا نَّقُصُّ عَلَيْكَ مِنْ أَنبَاءِ الرُّسُلِ مَا نُثَبِّتُ بِهِ فُؤَادَكَ',
        ref: 'هود: 120',
        statLabel: 'نبيًّا ورسولًا',
        placeholder: 'ابحث عن نبي أو عبرة...',
        listTitle: 'الأنبياء والمرسلون',
        hint: 'اضغط على أي نبي لقراءة قصته كاملة',
        items: prophetsList,
        nameOf: p => prophetTitle(p),
        badgeOf: (p, i) => PZ.num(i + 1),
        open: i => openProphetStory(i)
    });
}

function openProphetStory(index) {
    PZ.openSheet({
        accent: PZ.acc.prophets,
        items: prophetsList,
        index: index,
        async: true,
        fullPage: true,
        scale: { key: 'pzReadScale', def: 1.2, min: 0.95, max: 2.0, step: 0.1 },
        copyMsg: 'تم نسخ القصة',
        head: p => ({
            title: 'قصة ' + prophetTitle(p),
            sub: p.desc,
            chip: '<span class="pz-chip"><i class="fas fa-lightbulb"></i> الدرس: ' + PZ.esc(p.lesson) + '</span>'
        }),
        render: async p => {
            const title = 'قصة ' + prophetTitle(p);
            const text = await PZ.fetchStory('p:' + p.nameEn, p.nameEn + '.txt');
            if (text == null) return { html: pzMissingStory(title, p.nameEn), clip: null };
            return { html: '<article class="pz-read">' + PZ.render(text) + '</article>', clip: title + '\n\n' + text.trim(), raw: text };
        },
        onLoaded: (res, p) => { currentStory = res.raw ? { text: res.raw, name: p.name } : null; }
    });
}

function pzMissingStory(title, file) {
    return `<div class="pz-missing">
        <div class="pz-mi"><i class="fas fa-scroll"></i></div>
        <b>لم يتم العثور على ${PZ.esc(title)}</b>
        <div style="font-size:.85rem;margin-top:6px">أضف ملف النص في نفس مجلد الموقع باسم</div>
        <code>${PZ.esc(file)}.txt</code>
    </div>`;
}

// توافق مع الاستدعاء القديم
async function loadProphetStory(nameEn, nameAr) {
    const i = prophetsList.findIndex(p => p.nameEn === nameEn);
    if (i > -1) openProphetStory(i);
}

function copyStory() {
    if (currentStory && currentStory.text) {
        PZ.copyText(currentStory.text, `تم نسخ قصة ${currentStory.name}`);
    } else {
        toast('لا توجد قصة للنسخ');
    }
}

// =====================================================================================
// ===================== قصص من القرآن =====================
// =====================================================================================
const quranStoriesList = [
    { id: 1, name: "أصحاب الكهف", nameEn: "cave", desc: "فتية آمنوا بالله وهربوا بدينهم", lesson: "الثبات على الحق", icon: "fa-mountain" },
    { id: 2, name: "ذو القرنين", nameEn: "dhulqarnain", desc: "الملك الصالح الذي طاف الأرض", lesson: "العدل والقوة", icon: "fa-crown" },
    { id: 3, name: "أصحاب السبت", nameEn: "sabbath", desc: "قصة الذين اعتدوا في السبت", lesson: "عاقبة المعصية", icon: "fa-fish" },
    { id: 4, name: "أصحاب الأخدود", nameEn: "ditch", desc: "قصة الذين حرقوا المؤمنين", lesson: "الصبر على الابتلاء", icon: "fa-fire" },
    { id: 5, name: "أصحاب الفيل", nameEn: "elephant", desc: "قصة أبرهة وجيش الفيل", lesson: "حماية الله لبيته", icon: "fa-paw" },
    { id: 6, name: "قارون", nameEn: "qarun", desc: "الرجل الذي آتاه الله الكنوز فبطر", lesson: "عاقبة الكبر والبخل", icon: "fa-gem" },
    { id: 7, name: "بلقيس ملكة سبأ", nameEn: "balqis", desc: "ملكة سبأ مع سليمان عليه السلام", lesson: "التسليم للحق", icon: "fa-crown" },
    { id: 8, name: "أصحاب الجنة", nameEn: "garden", desc: "قصة الرجل الذي منع الفقراء", lesson: "الزكاة والشكر", icon: "fa-tree" },
    { id: 9, name: "أصحاب الرس", nameEn: "rass", desc: "قوم عذبوا نبيهم", lesson: "عاقبة التكذيب", icon: "fa-scroll" },
    { id: 10, name: "أصحاب الأيكة", nameEn: "aikah", desc: "قوم شعيب الذين كانوا في الغابة", lesson: "العدل في الكيل", icon: "fa-tree" },
    { id: 11, name: "قوم تبع", nameEn: "tubba", desc: "قوم من اليمن كانوا مؤمنين", lesson: "التوبة والرجوع إلى الله", icon: "fa-chess-king" },
    { id: 12, name: "أصحاب القرية", nameEn: "village", desc: "قصة أصحاب القرية مع المرسلين", lesson: "الصبر على الدعوة", icon: "fa-city" },
    { id: 13, name: "لقمان الحكيم", nameEn: "luqman", desc: "الرجل الصالح الذي أوتي الحكمة", lesson: "الحكمة والموعظة", icon: "fa-brain" },
    { id: 14, name: "عزير", nameEn: "uzair", desc: "قصة الذي أماته الله مائة عام", lesson: "قدرة الله على البعث", icon: "fa-clock" },
    { id: 15, name: "طالوت وجالوت", nameEn: "talut", desc: "قصة جيش طالوت مع جالوت", lesson: "الثقة بالله", icon: "fa-shield-alt" }
];

let currentQuranStory = null;

function showQuranStoriesView() {
    PZ.preloadAllStories();
    PZ.cardsView({
        accent: PZ.acc.stories,
        icon: 'fa-book-quran',
        title: 'قصص من القرآن',
        verse: 'نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ',
        ref: 'يوسف: 3',
        statLabel: 'قصة وعبرة',
        placeholder: 'ابحث عن قصة أو عبرة...',
        listTitle: 'القصص القرآنية',
        hint: 'اضغط على أي قصة لقراءتها كاملة',
        items: quranStoriesList,
        nameOf: s => s.name,
        badgeOf: s => '<i class="fas ' + s.icon + '"></i>',
        open: i => openQuranStory(i)
    });
}

function openQuranStory(index) {
    PZ.openSheet({
        accent: PZ.acc.stories,
        items: quranStoriesList,
        index: index,
        async: true,
        fullPage: true,
        scale: { key: 'pzReadScale', def: 1.2, min: 0.95, max: 2.0, step: 0.1 },
        copyMsg: 'تم نسخ القصة',
        head: s => ({
            title: s.name,
            sub: s.desc,
            chip: '<span class="pz-chip"><i class="fas fa-lightbulb"></i> الدرس: ' + PZ.esc(s.lesson) + '</span>'
        }),
        render: async s => {
            const text = await PZ.fetchStory('q:' + s.nameEn, s.nameEn + '.txt');
            if (text == null) return { html: pzMissingStory(s.name, s.nameEn), clip: null };
            return { html: '<article class="pz-read">' + PZ.render(text) + '</article>', clip: s.name + '\n\n' + text.trim(), raw: text };
        },
        onLoaded: (res, s) => { currentQuranStory = res.raw ? { text: res.raw, name: s.name } : null; }
    });
}

// توافق مع الاستدعاء القديم
async function loadQuranStory(nameEn, nameAr) {
    const i = quranStoriesList.findIndex(s => s.nameEn === nameEn);
    if (i > -1) openQuranStory(i);
}

function copyQuranStory() {
    if (currentQuranStory && currentQuranStory.text) {
        PZ.copyText(currentQuranStory.text, `تم نسخ قصة ${currentQuranStory.name}`);
    } else {
        toast('لا توجد قصة للنسخ');
    }
}

// ===================== الأسئلة (عشوائية كل مرة) =====================
function showQuestionsView() {
    const container = document.getElementById('dynamicView');
    container.innerHTML = `
        <div id="quizContainer">
            <div class="text-center p-4">جاري تحميل سؤال عشوائي...</div>
        </div>
    `;
    loadRandomQuestion();
}

function loadRandomQuestion() {
    // اختيار سؤال عشوائي من قائمة الأسئلة
    const randomIndex = Math.floor(Math.random() * ALL_QUESTIONS.length);
    currentQuestion = { ...ALL_QUESTIONS[randomIndex] };
    answered = false;
    
    const container = document.getElementById('quizContainer');
    container.innerHTML = `
        <div class="question-card">
            <div class="question-text">${currentQuestion.question}</div>
            <div class="options-grid" id="optionsGrid">
                ${currentQuestion.options.map((opt, i) => `
                    <div class="option-btn" onclick="checkRandomAnswer(${i})">${opt}</div>
                `).join('')}
            </div>
            <div id="resultMsg"></div>
        </div>
        <div class="text-center">
            <button class="cat-btn" id="nextBtn" style="display:none" onclick="loadRandomQuestion()">
                <i class="fas fa-random"></i> سؤال جديد
            </button>
        </div>
    `;
}

function checkRandomAnswer(selected) {
    if (answered) return;
    answered = true;
    
    const isCorrect = selected === currentQuestion.correct;
    const resultDiv = document.getElementById('resultMsg');
    
    if (isCorrect) {
        resultDiv.innerHTML = `<div style="background:var(--accent); padding:10px; border-radius:12px; margin-top:15px; color:#000">✓ صحيح! ${currentQuestion.explanation}</div>`;
    } else {
        const correctAnswer = currentQuestion.options[currentQuestion.correct];
        resultDiv.innerHTML = `<div style="background:#EF4444; padding:10px; border-radius:12px; margin-top:15px; color:#fff">✗ خطأ! الإجابة الصحيحة: ${correctAnswer}<br>${currentQuestion.explanation}</div>`;
    }
    
    document.querySelectorAll('.option-btn').forEach(btn => btn.style.pointerEvents = 'none');
    document.getElementById('nextBtn').style.display = 'inline-block';
}

// (تم نقل أوقات الصلاة والأذان والموقع إلى features.js)

// ===================== الإذاعات =====================
function showRadiosView() {
    const container = document.getElementById('dynamicView');
    container.innerHTML = RADIOS_DATA.map(radio => `
        <div class="radio-card" onclick="playRadio('${radio.url}', '${radio.name}')">
            <div class="radio-icon"><i class="fas fa-broadcast-tower"></i></div>
            <div class="radio-info">
                <div class="radio-name">${radio.name}</div>
                <div class="radio-desc">${radio.desc} <span class="radio-badge"></span></div>
            </div>
            <div><i class="fas fa-play"></i></div>
        </div>
    `).join('');
}

function playRadio(url, name) {
    currentPlaylist = [{ title: name, artist: "بث مباشر", url: url, img: "https://placehold.co/100/EF4444/FFF?text=راديو" }];
    playTrack(0);
    toast(`جاري تشغيل: ${name}`);
}

// ===================== دوال المشغل =====================
function updatePlayerUI(track) {
    document.getElementById('mpTitle').innerText = track.title;
    document.getElementById('mpSub').innerText = track.artist;
    document.getElementById('mpImg').src = track.img;
    document.getElementById('foTitle').innerText = track.title;
    document.getElementById('foArtist').innerText = track.artist;
    document.getElementById('foArt').src = track.img;
}

function togglePlay() {
    if (audio.paused) {
        audio.play();
        document.getElementById('mpPlayBtn').innerHTML = '<i class="fas fa-pause"></i>';
        document.getElementById('fullPlayBtn').innerHTML = '<i class="fas fa-pause"></i>';
        document.getElementById('foArtBox').classList.add('playing');
    } else {
        audio.pause();
        document.getElementById('mpPlayBtn').innerHTML = '<i class="fas fa-play"></i>';
        document.getElementById('fullPlayBtn').innerHTML = '<i class="fas fa-play"></i>';
        document.getElementById('foArtBox').classList.remove('playing');
    }
}

function nextTrack() { if (currentIndex < currentPlaylist.length - 1) playTrack(currentIndex + 1); }
function prevTrack() { if (currentIndex > 0) playTrack(currentIndex - 1); }
function openFullPlayer() { document.getElementById('fullPlayer').classList.add('active'); }
function closeFullPlayer() { document.getElementById('fullPlayer').classList.remove('active'); }
function seekAudio(e) { const rect = document.getElementById('progressArea').getBoundingClientRect(); const percent = (e.clientX - rect.left) / rect.width; audio.currentTime = percent * audio.duration; }
function formatTime(sec) { const m = Math.floor(sec / 60); const s = Math.floor(sec % 60); return `${m}:${s < 10 ? '0' + s : s}`; }

audio.ontimeupdate = () => {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        document.getElementById('progFill').style.width = percent + '%';
        document.getElementById('currentTime').innerText = formatTime(audio.currentTime);
        document.getElementById('duration').innerText = formatTime(audio.duration);
    }
};

function playRandom() {
    const randomReciter = RECITERS[Math.floor(Math.random() * RECITERS.length)];
    selectReciter(randomReciter.id);
    setTimeout(() => { if (currentPlaylist.length) playTrack(Math.floor(Math.random() * currentPlaylist.length)); }, 500);
}

// ===================== تهيئة الصفحة =====================
updateDates();
setInterval(updateDates, 60000);

// (تم نقل تبديل الوضع الليلي/النهاري إلى لوحة الإعدادات في نهاية الملف)

window.showSection = showSection;
window.goHome = goHome;
window.setMode = setMode;
window.loadPage = loadPage;
window.openSurahReader = openSurahReader;
window.openQuranPage = openQuranPage;
window.closeQuranReader = closeQuranReader;
window.openReciter = openReciter;
window.selectReciter = selectReciter;
window.playTrack = playTrack;
window.countZikr = countZikr;
window.loadAzkar = loadAzkar;
window.randomHadith = randomHadith;
window.copyHadith = copyHadith;
window.loadDuas = loadDuas;
window.showDuaModal = showDuaModal;
window.copyDua = copyDua;
window.checkRandomAnswer = checkRandomAnswer;
window.loadRandomQuestion = loadRandomQuestion;
window.playRadio = playRadio;
window.togglePlay = togglePlay;
window.nextTrack = nextTrack;
window.prevTrack = prevTrack;
window.openFullPlayer = openFullPlayer;
window.closeFullPlayer = closeFullPlayer;
window.seekAudio = seekAudio;
window.playRandom = playRandom;
// ===================== عداد التسبيح الدائري =====================
let tasbeehCount = 0;
let currentTasbeehType = 'سبحان الله';

const tasbeehTypes = [
    { name: 'سبحان الله', defaultCount: 0 },
    { name: 'الحمد لله', defaultCount: 0 },
    { name: 'الله أكبر', defaultCount: 0 },
    { name: 'لا إله إلا الله', defaultCount: 0 },
    { name: 'أستغفر الله', defaultCount: 0 },
    { name: 'اللهم صل على محمد', defaultCount: 0 }
];

// تحميل العدادات المحفوظة
function loadTasbeehCounts() {
    const saved = localStorage.getItem('tasbeehCounts');
    if (saved) {
        const counts = JSON.parse(saved);
        tasbeehTypes.forEach((type, index) => {
            if (counts[index] !== undefined) {
                type.defaultCount = counts[index];
            }
        });
    }
}

// حفظ العدادات
function saveTasbeehCounts() {
    const counts = tasbeehTypes.map(t => t.defaultCount);
    localStorage.setItem('tasbeehCounts', JSON.stringify(counts));
}

function showTasbeehCounter() {
    const container = document.getElementById('dynamicView');
    
    container.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 20px; min-height: 70vh;">
            
            <!-- زر العودة -->
            <div style="width: 100%; max-width: 500px; margin-bottom: 15px;">
                <button class="cat-btn" onclick="showAzkarView()" style="background: var(--surface-2);">
                    <i class="fas fa-arrow-right"></i> العودة للأذكار
                </button>
            </div>
            
            <!-- العداد الدائري -->
            <div style="position: relative; width: 280px; height: 280px; margin: 10px auto;">
                <svg width="280" height="280" viewBox="0 0 280 280">
                    <circle cx="140" cy="140" r="130" fill="none" stroke="var(--surface-2)" stroke-width="12"/>
                    <circle id="progressCircle" cx="140" cy="140" r="130" fill="none" stroke="var(--primary)" stroke-width="12" 
                            stroke-linecap="round" transform="rotate(-90 140 140)" stroke-dasharray="816.8" stroke-dashoffset="816.8"/>
                </svg>
                
                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); text-align: center; width: 100%;">
                    <div id="tasbeehDisplay" style="font-size: 4rem; font-weight: bold; color: var(--primary);">0</div>
                    <div id="tasbeehLabel" style="font-size: 1.2rem; color: var(--text); margin-top: 10px;">${currentTasbeehType}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 5px;">/ 33</div>
                </div>
            </div>
            
            <!-- زر التسبيح الرئيسي -->
            <button id="tasbeehButton" style="
                width: 180px;
                height: 180px;
                border-radius: 50%;
                background: linear-gradient(135deg, var(--primary) 0%, #B49025 100%);
                border: none;
                color: #000;
                font-size: 2.5rem;
                font-weight: bold;
                cursor: pointer;
                margin: 20px auto;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                transition: transform 0.05s linear;
            ">+1</button>
            
            <!-- أزرار التحكم -->
            <div style="display: flex; gap: 15px; flex-wrap: wrap; justify-content: center; margin: 20px 0;">
                <button class="cat-btn" onclick="changeTasbeehType(-1)"><i class="fas fa-chevron-right"></i> السابق</button>
                <button class="cat-btn" onclick="resetCurrentTasbeeh()" style="background: #EF4444; color: #fff;"><i class="fas fa-trash-alt"></i> إعادة ضبط</button>
                <button class="cat-btn" onclick="changeTasbeehType(1)">التالي <i class="fas fa-chevron-left"></i></button>
            </div>
            
            <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin: 10px 0;">
                <button class="cat-btn" onclick="resetAllTasbeeh()" style="background: #EF4444; color: #fff;"><i class="fas fa-redo-alt"></i> إعادة ضبط الكل</button>
            </div>
            
            <!-- عرض جميع العدادات -->
            <div style="margin-top: 30px; width: 100%; max-width: 500px;">
                <div style="background: var(--surface); border-radius: 20px; padding: 15px; border: 1px solid var(--border);">
                    <h4 style="color: var(--primary); text-align: center; margin-bottom: 15px;">📊 جميع العدادات</h4>
                    <div id="allCounters" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;"></div>
                </div>
            </div>
        </div>
    `;
    
    updateTasbeehDisplay();
    updateProgressCircle();
    updateAllCountersDisplay();
    
    const btn = document.getElementById('tasbeehButton');
    if (btn) {
        btn.addEventListener('click', () => {
            tasbeehTypes[currentTasbeehTypeIndex()].defaultCount++;
            updateTasbeehDisplay();
            updateProgressCircle();
            updateAllCountersDisplay();
            saveTasbeehCounts();
            
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => { btn.style.transform = 'scale(1)'; }, 100);
        });
        
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'scale(1.05)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'scale(1)';
        });
    }
}

// الحصول على index النوع الحالي
function currentTasbeehTypeIndex() {
    return tasbeehTypes.findIndex(t => t.name === currentTasbeehType);
}

// تغيير نوع التسبيح
function changeTasbeehType(direction) {
    let index = currentTasbeehTypeIndex();
    index = (index + direction + tasbeehTypes.length) % tasbeehTypes.length;
    currentTasbeehType = tasbeehTypes[index].name;
    
    document.getElementById('tasbeehLabel').innerText = currentTasbeehType;
    updateTasbeehDisplay();
    updateProgressCircle();
}

// تحديث عرض العداد
function updateTasbeehDisplay() {
    const count = tasbeehTypes[currentTasbeehTypeIndex()].defaultCount;
    document.getElementById('tasbeehDisplay').innerText = count;
}

// تحديث الدائرة المتقدمة (كل 33 مرة دائرة كاملة)
function updateProgressCircle() {
    const count = tasbeehTypes[currentTasbeehTypeIndex()].defaultCount;
    const percent = Math.min(count / 33, 1);
    const circumference = 2 * Math.PI * 130;
    const offset = circumference * (1 - percent);
    
    const circle = document.getElementById('progressCircle');
    if (circle) {
        circle.style.strokeDashoffset = offset;
        
        if (count >= 33) {
            circle.style.stroke = '#10B981';
        } else {
            circle.style.stroke = 'var(--primary)';
        }
    }
}

// عرض جميع العدادات
function updateAllCountersDisplay() {
    const container = document.getElementById('allCounters');
    if (!container) return;
    
    container.innerHTML = tasbeehTypes.map((type, index) => `
        <div style="background: var(--surface-2); border-radius: 15px; padding: 10px; text-align: center;">
            <div style="font-size: 0.8rem; color: var(--text-muted);">${type.name}</div>
            <div style="font-size: 1.5rem; font-weight: bold; color: var(--primary);">${type.defaultCount}</div>
            <button class="cat-btn" style="margin-top: 5px; padding: 4px 12px; font-size: 0.7rem;" onclick="resetSingleTasbeeh(${index})">
                <i class="fas fa-undo-alt"></i> ضبط
            </button>
        </div>
    `).join('');
}

function resetCurrentTasbeeh() {
    tasbeehTypes[currentTasbeehTypeIndex()].defaultCount = 0;
    updateTasbeehDisplay();
    updateProgressCircle();
    updateAllCountersDisplay();
    saveTasbeehCounts();
    toast('تم إعادة ضبط ' + currentTasbeehType);
}

// إعادة ضبط تسبيحة واحدة
function resetSingleTasbeeh(index) {
    tasbeehTypes[index].defaultCount = 0;
    if (currentTasbeehTypeIndex() === index) {
        updateTasbeehDisplay();
        updateProgressCircle();
    }
    updateAllCountersDisplay();
    saveTasbeehCounts();
    toast('تم إعادة ضبط ' + tasbeehTypes[index].name);
}


function resetAllTasbeeh() {
    if (confirm('هل أنت متأكد من إعادة ضبط جميع العدادات؟')) {
        tasbeehTypes.forEach(type => type.defaultCount = 0);
        updateTasbeehDisplay();
        updateProgressCircle();
        updateAllCountersDisplay();
        saveTasbeehCounts();
        toast('تم إعادة ضبط جميع العدادات');
    }
}

function goToAzkarMenu() {
    showAzkarView();
}

loadTasbeehCounts();

function getTotalTasbeehCount() {
    let total = 0;
    tasbeehTypes.forEach(t => total += t.defaultCount);
    return total;
}

function updateTotalTasbeehDisplay() {
    const totalSpan = document.querySelector('[onclick="showTasbeehCounter()"] span');
    if (totalSpan) {
        totalSpan.innerText = getTotalTasbeehCount();
    }
}

function getCurrentTypeMax() {
    return 33;
}


function shareWebsite() {
    const url = 'https://alfathplatform.vercel.app/';
    const title = "منصة الفتح - منصة إسلامية شاملة";
    const text = "منصة الفتح | أكبر منصة إسلامية شاملة: قرآن، أذكار، أوقات الصلاة، أحاديث، أدعية، دروس الإسلام، وأكثر...";
    
    if (navigator.share) {
        // للأجهزة التي تدعم Web Share API (الهواتف)
        navigator.share({
            title: title,
            text: text,
            url: url
        }).catch(() => {
            copyToClipboard(url);
        });
    } else {
        // للأجهزة التي لا تدعم المشاركة
        copyToClipboard(url);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        toast('📋 تم نسخ رابط الموقع! يمكنك مشاركته الآن');
    }).catch(() => {
        toast('⚠️ تعذر نسخ الرابط، يمكنك نسخه يدوياً');
    });
}
// ===================== السيرة النبوية =====================
const seerahData = [
    // القسم 1: نسبه ومولده
    { id: "birth", title: "🌟 نسب النبي ﷺ ومولده", icon: "fa-baby", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">🌟 نسب النبي محمد ﷺ</h3>
            <p style="margin: 15px 0;">هو محمد بن عبد الله بن عبد المطلب بن هاشم بن عبد مناف بن قصي بن كلاب بن مرة بن كعب بن لؤي بن غالب بن فهر بن مالك بن النضر بن كنانة بن خزيمة بن مدركة بن إلياس بن مضر بن نزار بن معد بن عدنان.</p>
            
            <div style="background: rgba(212, 175, 55, 0.1); padding: 15px; border-radius: 12px; margin: 15px 0;">
                <h4>📌 نسبه الشريف:</h4>
                <p>ينتهي نسبه إلى إسماعيل بن إبراهيم عليهما السلام، فهو من أشرف العرب نسباً.</p>
            </div>
            
            <h4>🕋 مولده ﷺ:</h4>
            <ul style="margin-right: 20px;">
                <li>ولد في مكة المكرمة في عام الفيل (571 ميلادية).</li>
                <li>ولد في شعب أبي طالب، في بيت جده عبد المطلب.</li>
                <li>ولد يوم الاثنين، في شهر ربيع الأول.</li>
                <li>سماه جده عبد المطلب "محمداً" تيمناً باسم لم يُسم به عربي قبله.</li>
                <li>ولد مختوناً مسروراً، وقد شوهدت أنوار عند مولده.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📖 أحداث عام الفيل:</h4>
            <ul style="margin-right: 20px;">
                <li>جاء أبرهة الحبشي لهدم الكعبة بجيش الفيلة.</li>
                <li>أرسل الله عليهم طيراً أبابيل ترميهم بحجارة من سجيل.</li>
                <li>جعلهم كعصف مأكول، وهذه هي سورة الفيل.</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال الله تعالى:</strong> "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ" (الفيل: 1).</p>
            </div>
        </div>
    `},
    
    { id: "childhood", title: "👦 نشأته ﷺ قبل البعثة", icon: "fa-child", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">👦 نشأة النبي ﷺ قبل البعثة</h3>
            
            <h4>📌 في حجر حليمة السعدية:</h4>
            <ul style="margin-right: 20px;">
                <li>أرضعته ثويبة مولاة أبي لهب أياماً.</li>
                <li>ثم أرضعته حليمة السعدية في بادية بني سعد.</li>
                <li>نزلت عليه البركة، ونمت أرضهم وازداد خيرهم.</li>
                <li>حدثت له حادثة شق الصدر وعمره 4 سنوات.</li>
                <li>أخذه جبريل عليه السلام وشق صدره، وأخرج علقة سوداء، وغسله بماء زمزم.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 وفاة أمه آمنة:</h4>
            <ul style="margin-right: 20px;">
                <li>توفيت أمه آمنة وعمره 6 سنوات في طريق عودتها من المدينة.</li>
                <li>دفنت في الأبواء بين مكة والمدينة.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 كفالة جده وعمه:</h4>
            <ul style="margin-right: 20px;">
                <li>كفله جده عبد المطلب، وكان يحبه حباً شديداً.</li>
                <li>توفي جده وعمره 8 سنوات، فكفله عمه أبو طالب.</li>
                <li>كان أبو طالب يحوطه ويحميه.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">💼 عمله في التجارة:</h4>
            <ul style="margin-right: 20px;">
                <li>عمل راعياً للغنم في مكة، وكان يأخذ الأجر.</li>
                <li>سافر مع عمه أبو طالب إلى الشام للتجارة وعمره 12 سنة.</li>
                <li>راهب بصرى (بحيرى) رأى فيه علامات النبوة.</li>
                <li>عمل في تجارة خديجة بنت خويلد، وكان أميناً صادقاً.</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>💡 صفاته ﷺ:</strong> كان يلقب بالصادق الأمين لصدقه وأمانته، وكان أحسن الناس خلقاً.</p>
            </div>
        </div>
    `},
    
    { id: "marriage", title: "💍 زواجه من خديجة", icon: "fa-heart", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">💍 زواج النبي ﷺ من خديجة بنت خويلد</h3>
            
            <h4>📌 قصة الزواج:</h4>
            <ul style="margin-right: 20px;">
                <li>خديجة بنت خويلد كانت سيدة قريش، تاجرة ذات شرف ومال.</li>
                <li>سمعت عن أمانة النبي ﷺ وصدقه، فأرسلت إليه ليتاجر بمالها.</li>
                <li>سافر إلى الشام مع غلامها ميسرة، وربح ربحاً عظيماً.</li>
                <li>أخبرها ميسرة عن أمانته وخلقه الكريم.</li>
                <li>أرسلت إليه تعرض عليه الزواج، فقبل وتزوجها وعمره 25 سنة.</li>
                <li>كانت خديجة تكبره بـ 15 سنة.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">💝 فضلها ومنزلتها:</h4>
            <ul style="margin-right: 20px;">
                <li>كانت أول من آمن به وصدقه.</li>
                <li>كانت له نعم الزوجة، تسكن إليه وتسليه.</li>
                <li>آزرته وواسيته بمالها ونفسها.</li>
                <li>أنجبت له: القاسم، عبد الله، زينب، رقية، أم كلثوم، فاطمة.</li>
                <li>بشرها النبي ﷺ ببيت في الجنة من قصب.</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال النبي ﷺ:</strong> «خير نساء العالمين: مريم ابنة عمران، وخديجة بنت خويلد، وفاطمة بنت محمد، وآسية امرأة فرعون» (رواه الترمذي).</p>
            </div>
        </div>
    `},
    
    { id: "revelation", title: "📜 بداية الوحي", icon: "fa-book-open", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">📜 بداية الوحي والنبوة</h3>
            
            <h4>📌 تحنث النبي ﷺ في غار حراء:</h4>
            <ul style="margin-right: 20px;">
                <li>كان النبي ﷺ يتحنث (يتعبد) في غار حراء كل سنة.</li>
                <li>كان يتأمل في خلق الله ويتفكر في الكون.</li>
                <li>كان يرى الرؤيا الصادقة، فلا يرى رؤيا إلا جاءت مثل فلق الصبح.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">✨ نزول جبريل عليه السلام:</h4>
            <ul style="margin-right: 20px;">
                <li>جاءه جبريل عليه السلام في غار حراء في رمضان، وعمره 40 سنة.</li>
                <li>قال له: "اقرأ"، فقال: "ما أنا بقارئ".</li>
                <li>غطاه جبريل حتى بلغ منه الجهد، ثم قال: "اقرأ".</li>
                <li>كرر ذلك ثلاث مرات.</li>
                <li>ثم قرأ عليه: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ" (العلق: 1-5).</li>
            </ul>
            
            <h4 style="margin-top: 15px;">💝 عودة النبي ﷺ إلى خديجة:</h4>
            <ul style="margin-right: 20px;">
                <li>عاد النبي ﷺ إلى خديجة خائفاً مرتجفاً.</li>
                <li>قال: "زملوني زملوني" فزملوه.</li>
                <li>أخبرها بما حدث، فقالت: "أبشر، فوالله لا يخزيك الله أبداً".</li>
                <li>انطلقت به إلى ورقة بن نوفل، فبشره بالنبوة.</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال الله تعالى:</strong> "نَزَلَ بِهِ الرُّوحُ الْأَمِينُ عَلَىٰ قَلْبِكَ لِتَكُونَ مِنَ الْمُنذِرِينَ" (الشعراء: 193-194).</p>
            </div>
        </div>
    `},
    
    { id: "early_dawah", title: "📢 الدعوة السرية والجهرية", icon: "fa-bullhorn", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">📢 الدعوة السرية والجهرية</h3>
            
            <h4>🔹 مرحلة الدعوة السرية (3 سنوات):</h4>
            <ul style="margin-right: 20px;">
                <li>أمر الله النبي ﷺ أن يدعو أقرب الناس أولاً.</li>
                <li>آمنت به خديجة بنت خويلد أولاً.</li>
                <li>آمن به علي بن أبي طالب وعمره 10 سنوات.</li>
                <li>آمن به زيد بن حارثة مولاه.</li>
                <li>آمن به أبو بكر الصديق، فدعا من آمن به: عثمان، الزبير، طلحة، سعد...</li>
                <li>اجتمعوا في دار الأرقم بن أبي الأرقم ليتعلموا ويدعوا.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">🔸 مرحلة الدعوة الجهرية:</h4>
            <ul style="margin-right: 20px;">
                <li>نزل قوله تعالى: "وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ".</li>
                <li>صعد النبي ﷺ على الصفا ودعا قبائل قريش.</li>
                <li>قال: "يا بني عبد المطلب، يا بني فهر، أرأيتم لو أخبرتكم أن خيلاً بالوادي تريد أن تغير عليكم، أكنتم مصدقي؟" قالوا: نعم.</li>
                <li>قال: "فإني نذير لكم بين يدي عذاب شديد".</li>
                <li>قال أبو لهب: "تباً لك، ألهذا جمعتنا؟" فأنزل الله: "تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ".</li>
            </ul>
            
            <h4 style="margin-top: 15px;">😢 أذى قريش للمسلمين:</h4>
            <ul style="margin-right: 20px;">
                <li>بدأت قريش تؤذي المسلمين: بلال، عمار، ياسر، سميّة...</li>
                <li>سمية أول شهيدة في الإسلام.</li>
                <li>حمى أبو طالب النبي ﷺ رغم عدم إسلامه.</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال الله تعالى:</strong> "فَاصْدَعْ بِمَا تُؤْمَرُ وَأَعْرِضْ عَنِ الْمُشْرِكِينَ" (الحجر: 94).</p>
            </div>
        </div>
    `},
    
    { id: "migration_abyssinia", title: "🛳️ الهجرة إلى الحبشة", icon: "fa-ship", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">🛳️ الهجرة إلى الحبشة</h3>
            
            <h4>📌 سبب الهجرة:</h4>
            <ul style="margin-right: 20px;">
                <li>اشتد أذى قريش على المسلمين.</li>
                <li>أذن النبي ﷺ لهم بالهجرة إلى الحبشة.</li>
                <li>قال: "إن بها ملكاً لا يظلم عنده أحد".</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 الهجرة الأولى (5 ق.هـ):</h4>
            <ul style="margin-right: 20px;">
                <li>خرج 12 رجلاً و4 نسوة إلى الحبشة.</li>
                <li>كان على رأسهم عثمان بن عفان مع زوجته رقية.</li>
                <li>لحق بهم جعفر بن أبي طالب.</li>
                <li>أكرمهم النجاشي وأحسن وفادتهم.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 الهجرة الثانية:</h4>
            <ul style="margin-right: 20px;">
                <li>خرج 83 رجلاً و18 امرأة.</li>
                <li>أرسلت قريش عمرو بن العاص وعبد الله بن أبي ربيعة إلى النجاشي.</li>
                <li>طلبوا منه إرجاع المسلمين.</li>
                <li>أحضر جعفر بن أبي طالب وتلا عليهم آيات من سورة مريم.</li>
                <li>رفض النجاشي تسليمهم، وقال: "اذهبوا فأنتم آمنون".</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>💡 الدرس:</strong> الهجرة في سبيل الله مشروعة، واللجوء إلى من يعين على الدين جائز.</p>
            </div>
        </div>
    `},
    
    { id: "year_of_sorrow", title: "😢 عام الحزن", icon: "fa-sad-tear", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">😢 عام الحزن (العاشر من البعثة)</h3>
            
            <h4>📌 وفاة خديجة رضي الله عنها:</h4>
            <ul style="margin-right: 20px;">
                <li>توفيت خديجة بنت خويلد في هذا العام.</li>
                <li>كانت له نعم الزوجة، سنداً وعوناً.</li>
                <li>حزن النبي ﷺ عليها حزناً شديداً.</li>
                <li>سمي ذلك العام "عام الحزن".</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 وفاة أبي طالب:</h4>
            <ul style="margin-right: 20px;">
                <li>توفي أبو طالب بعد خديجة بشهرين أو ثلاثة.</li>
                <li>كان يحوط النبي ﷺ ويمنع عنه قريشاً.</li>
                <li>مات على دين قومه، رغم دعوة النبي ﷺ له.</li>
                <li>أنزل الله في شأنه: "إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَٰكِنَّ اللَّهَ يَهْدِي مَنْ يَشَاءُ".</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 اشتداد الأذى:</h4>
            <ul style="margin-right: 20px;">
                <li>بعد وفاة أبي طالب، اشتد أذى قريش على النبي ﷺ.</li>
                <li>ذهب إلى الطائف يدعوهم، فردوه وأغروا به سفهاءهم.</li>
                <li>نزل عليه جبريل ومعه ملك الجبال، فعفا عنهم.</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال الله تعالى:</strong> "إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَٰكِنَّ اللَّهَ يَهْدِي مَنْ يَشَاءُ" (القصص: 56).</p>
            </div>
        </div>
    `},
    
    { id: "isra_miraj", title: "✨ الإسراء والمعراج", icon: "fa-rocket", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">✨ رحلة الإسراء والمعراج</h3>
            
            <h4>📌 الإسراء:</h4>
            <ul style="margin-right: 20px;">
                <li>أسرى الله بنبيه من المسجد الحرام إلى المسجد الأقصى.</li>
                <li>ركب البراق، ووصل إلى بيت المقدس.</li>
                <li>صلى بالأنبياء إماماً في المسجد الأقصى.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">✨ المعراج:</h4>
            <ul style="margin-right: 20px;">
                <li>عرج به إلى السماوات العلى.</li>
                <li>رأى الأنبياء في السماوات: آدم، عيسى، يحيى، يوسف، إدريس، هارون، موسى، إبراهيم.</li>
                <li>وصل إلى سدرة المنتهى.</li>
                <li>فرضت عليه الصلاة 50 صلاة، ثم خففت إلى 5.</li>
                <li>رأى من آيات ربه الكبرى.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">💝 رجوعه إلى مكة:</h4>
            <ul style="margin-right: 20px;">
                <li>عاد إلى مكة في نفس الليلة.</li>
                <li>أخبر قريشاً، فكذبوه.</li>
                <li>أخبرهم عن تفاصيل بيت المقدس وعن عيرهم القادمة.</li>
                <li>ازداد إيمان المؤمنين، وازداد كفر الكافرين.</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال الله تعالى:</strong> "سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى الَّذِي بَارَكْنَا حَوْلَهُ" (الإسراء: 1).</p>
            </div>
        </div>
    `},
    
    { id: "migration_madinah", title: "🏃 الهجرة إلى المدينة", icon: "fa-route", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">🏃 الهجرة إلى المدينة المنورة</h3>
            
            <h4>📌 بيعة العقبة الأولى:</h4>
            <ul style="margin-right: 20px;">
                <li>جاء 12 رجلاً من الأنصار وبايعوا النبي ﷺ في العقبة.</li>
                <li>بايعوه على الإسلام، وعلى ترك الشرك والفواحش.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 بيعة العقبة الثانية:</h4>
            <ul style="margin-right: 20px;">
                <li>جاء 73 رجلاً وامرأتان من الأنصار.</li>
                <li>بايعوا النبي ﷺ على السمع والطاعة والنصرة.</li>
                <li>أرسل النبي ﷺ مصعب بن عمير ليعلمهم القرآن.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">🕋 هجرة النبي ﷺ:</h4>
            <ul style="margin-right: 20px;">
                <li>تآمر كفار قريش لقتل النبي ﷺ.</li>
                <li>خرج مع أبي بكر الصديق ليلاً.</li>
                <li>اختبأ في غار ثور ثلاثة أيام.</li>
                <li>دلهم الله على الطريق، ونسج العنكبوت على الغار.</li>
                <li>وصل إلى قباء، وبنى مسجد قباء.</li>
                <li>دخل المدينة في 12 ربيع الأول.</li>
                <li>بنى المسجد النبوي، وآخى بين المهاجرين والأنصار.</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال الله تعالى:</strong> "إِلَّا تَنْصُرُوهُ فَقَدْ نَصَرَهُ اللَّهُ إِذْ أَخْرَجَهُ الَّذِينَ كَفَرُوا ثَانِيَ اثْنَيْنِ إِذْ هُمَا فِي الْغَارِ" (التوبة: 40).</p>
            </div>
        </div>
    `},
    
    { id: "battles", title: "⚔️ غزوات النبي ﷺ", icon: "fa-fist-raised", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">⚔️ غزوات النبي ﷺ</h3>
            
            <h4>📌 غزوة بدر الكبرى (2 هـ):</h4>
            <ul style="margin-right: 20px;">
                <li>أول غزوة كبرى في الإسلام.</li>
                <li>المسلمون: 313 رجلاً، المشركون: 950 رجلاً.</li>
                <li>نصر الله المسلمين نصراً عظيماً.</li>
                <li>قتل من المشركين 70، وأسر 70.</li>
                <li>نزلت الملائكة لنصرتهم.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 غزوة أحد (3 هـ):</h4>
            <ul style="margin-right: 20px;">
                <li>خرج المسلمون بـ 1000 رجل، تخلف 300 منافق.</li>
                <li>انتصروا في بداية المعركة.</li>
                <li>خالف الرماة أمر النبي ﷺ.</li>
                <li>استشهد 70 صحابياً، منهم حمزة بن عبد المطلب.</li>
                <li>جرح النبي ﷺ وكسرت رباعيته.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 غزوة الخندق (الأحزاب) (5 هـ):</h4>
            <ul style="margin-right: 20px;">
                <li>تحالفت قريش مع غطفان ويهود بني قريظة.</li>
                <li>جيش الأحزاب 10,000 مقاتل.</li>
                <li>حفر المسلمون خندقاً حول المدينة.</li>
                <li>حاصر المشركون المدينة شهراً.</li>
                <li>نصر الله المسلمين بريح وجنود لم يروها.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 غزوة بني قريظة (5 هـ):</h4>
            <ul style="margin-right: 20px;">
                <li>نقضت يهود بني قريظة العهد مع المسلمين.</li>
                <li>حاصرهم المسلمون 25 يوماً حتى نزلوا على حكم سعد بن معاذ.</li>
                <li>حكم بقتل مقاتلتهم وسبي ذراريهم.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 صلح الحديبية (6 هـ):</h4>
            <ul style="margin-right: 20px;">
                <li>خرج النبي ﷺ للعمرة، فمنعه المشركون.</li>
                <li>صالحهم على أن يعود العام القادم.</li>
                <li>كان فتحاً عظيماً، نزل فيه سورة الفتح.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 فتح مكة (8 هـ):</h4>
            <ul style="margin-right: 20px;">
                <li>دخل النبي ﷺ مكة بـ 10,000 مقاتل.</li>
                <li>دخل المسجد الحرام، وكسر الأصنام حول الكعبة.</li>
                <li>قال لأهل مكة: "اذهبوا فأنتم الطلقاء".</li>
                <li>أسلم أهل مكة عن بكرة أبيهم.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 غزوة حنين (8 هـ):</h4>
            <ul style="margin-right: 20px;">
                <li>وقعت بعد فتح مكة، ضد هوازن وثقيف.</li>
                <li>كانت في بادئ الأمر هزيمة للمسلمين.</li>
                <li>ثبت النبي ﷺ ونصر الله المسلمين.</li>
                <li>غنموا غنائم عظيمة.</li>
            </ul>
            
            <h4 style="margin-top: 15px;">📌 غزوة تبوك (9 هـ):</h4>
            <ul style="margin-right: 20px;">
                <li>آخر غزوات النبي ﷺ.</li>
                <li>خرج في شدة الحر والجدب.</li>
                <li>رجع الروم ولم يقع قتال.</li>
                <li>نزل فيها عتاب للمتخلفين.</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال الله تعالى:</strong> "لَقَدْ نَصَرَكُمُ اللَّهُ فِي مَوَاطِنَ كَثِيرَةٍ" (التوبة: 25).</p>
            </div>
        </div>
    `},
    
    { id: "farewell_pilgrimage", title: "🕋 حجة الوداع", icon: "fa-kaaba", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">🕋 حجة الوداع (10 هـ)</h3>
            
            <h4>📌 تفاصيل الحجة:</h4>
            <ul style="margin-right: 20px;">
                <li>أعلن النبي ﷺ أنه سيحج هذا العام.</li>
                <li>خرج معه أكثر من 100,000 صحابي.</li>
                <li>حج حجة الإسلام الوحيدة.</li>
                <li>ألقى خطبة عظيمة في عرفة.</li>
            </ul>
            
            <h4>📌 خطبة الوداع:</h4>
            <ul style="margin-right: 20px;">
                <li>قال: "إن دماءكم وأموالكم وأعراضكم عليكم حرام".</li>
                <li>قال: "ألا لا فضل لعربي على عجمي ولا لعجمي على عربي إلا بالتقوى".</li>
                <li>قال: "استوصوا بالنساء خيراً".</li>
                <li>قال: "تركت فيكم ما إن تمسكتم به لن تضلوا بعدي أبداً: كتاب الله وسنتي".</li>
                <li>نزل قوله تعالى: "الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي".</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال الله تعالى:</strong> "الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا" (المائدة: 3).</p>
            </div>
        </div>
    `},
    
    { id: "death", title: "💔 وفاة النبي ﷺ", icon: "fa-heart-broken", 
      content: `
        <div style="font-family: 'Amiri', serif; line-height: 1.8;">
            <h3 style="color: var(--primary);">💔 وفاة النبي محمد ﷺ</h3>
            
            <h4>📌 مرضه ﷺ:</h4>
            <ul style="margin-right: 20px;">
                <li>مرض النبي ﷺ في أواخر صفر سنة 11 هـ.</li>
                <li>اشتد به المرض في بيت عائشة.</li>
                <li>كان يأذن لأبي بكر أن يصلي بالناس.</li>
            </ul>
            
            <h4>📌 آخر خطبة:</h4>
            <ul style="margin-right: 20px;">
                <li>خرج إلى المسجد وعليه عصابة.</li>
                <li>قال: "أيها الناس، إنه ليس أحد من العباد قال: لا إله إلا الله محمد رسول الله، يموت على ذلك إلا دخل الجنة".</li>
                <li>قال: "من كنت جلدت له ظهراً فهذا ظهري فليستقد منه".</li>
            </ul>
            
            <h4>📌 وفاته ﷺ:</h4>
            <ul style="margin-right: 20px;">
                <li>توفي في يوم الاثنين 12 ربيع الأول سنة 11 هـ.</li>
                <li>كان عمره 63 سنة.</li>
                <li>دفن في حجرة عائشة.</li>
                <li>قال أبو بكر: "من كان يعبد محمداً فإن محمداً قد مات، ومن كان يعبد الله فإن الله حي لا يموت".</li>
                <li>تلا قوله تعالى: "وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ".</li>
            </ul>
            
            <div style="background: var(--surface-2); padding: 15px; border-radius: 12px; margin-top: 20px;">
                <p><strong>📖 قال الله تعالى:</strong> "إِنَّكَ مَيِّتٌ وَإِنَّهُم مَّيِّتُونَ" (الزمر: 30).</p>
                <p style="margin-top: 10px;"><strong>💚 رضي الله عنه وأرضاه، وجمعنا به في الفردوس الأعلى.</strong></p>
            </div>
        </div>
    `}
];

function showSeerahView() {
    const container = document.getElementById('dynamicView');
    container.innerHTML = `
        <div style="padding: 0 24px;">
            <!-- مقدمة القسم -->
            <div style="background: linear-gradient(135deg, #8B5CF620, #8B5CF610); border-radius: 24px; padding: 20px; margin-bottom: 20px; text-align: center; border: 1px solid #8B5CF630;">
                <i class="fas fa-star-of-life" style="font-size: 2.5rem; color: #8B5CF6;"></i>
                <h2 style="color: var(--primary); margin: 10px 0;">⭐ السيرة النبوية</h2>
                <p style="color: var(--text-muted);">تعرف على حياة خير البشر محمد ﷺ: مولده، نشأته، بعثته، هجرته، غزواته، ووفاته</p>
            </div>
            
            <!-- قائمة السيرة -->
            <div id="seerahList" style="display: flex; flex-direction: column; gap: 15px;"></div>
        </div>
    `;
    
    // عرض جميع أقسام السيرة
    const seerahContainer = document.getElementById('seerahList');
    seerahContainer.innerHTML = seerahData.map(seerah => `
        <div class="seerah-card" onclick="showSeerahContent('${seerah.id}')" style="background: var(--surface); border-radius: 20px; padding: 20px; border: 1px solid var(--border); cursor: pointer; transition: all 0.2s;">
            <div style="display: flex; align-items: center; gap: 15px;">
                <div style="width: 50px; height: 50px; background: rgba(139, 92, 246, 0.15); border-radius: 15px; display: flex; align-items: center; justify-content: center;">
                    <i class="fas ${seerah.icon}" style="font-size: 1.5rem; color: #8B5CF6;"></i>
                </div>
                <div style="flex: 1;">
                    <h3 style="color: var(--primary); margin-bottom: 5px;">${seerah.title}</h3>
                </div>
                <i class="fas fa-chevron-left" style="color: var(--text-muted);"></i>
            </div>
        </div>
    `).join('');
}

function showSeerahContent(id) {
    const seerah = seerahData.find(s => s.id === id);
    if (!seerah) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px; max-height: 80vh;">
            <div class="modal-header">
                <h3>${seerah.title}</h3>
                <div class="btn-icon" onclick="this.closest('.modal-overlay').remove()"><i class="fas fa-times"></i></div>
            </div>
            <div class="modal-body" style="line-height: 1.8;">
                ${seerah.content}
            </div>
            <div class="modal-footer">
                <button class="cat-btn" onclick="this.closest('.modal-overlay').remove()"><i class="fas fa-check"></i> فهمت</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// ===================== آخر قراءة في المصحف =====================
// يتم حفظ الموضع تلقائياً عند تقليب الصفحات (داخل loadPage) ويظهر زر "متابعة القراءة" في الفهرس
let lastRead = JSON.parse(localStorage.getItem('lastRead') || 'null') || { surah: 1, ayah: 1, page: 1, date: null };

// ===================== تثبيت التطبيق (PWA) =====================
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // إضافة زر التثبيت في الصفحة
    addInstallButton();
});

function addInstallButton() {
    const homeView = document.getElementById('homeView');
    if (!homeView) return;
    
    // البحث عن زر المشاركة وإضافة زر التثبيت بجانبه
    const shareButton = homeView.querySelector('[onclick="shareWebsite()"]')?.parentElement;
    if (shareButton && !document.getElementById('installButton')) {
        const installDiv = document.createElement('div');
        installDiv.id = 'installButton';
        installDiv.style.margin = '10px 24px';
        installDiv.style.textAlign = 'center';
        installDiv.innerHTML = `
            <button onclick="installApp()" style="
                background: linear-gradient(135deg, #10B981 0%, #059669 100%);
                border: none;
                color: white;
                padding: 12px 24px;
                border-radius: 50px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 10px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            ">
                <i class="fas fa-download"></i> تثبيت التطبيق
            </button>
        `;
        shareButton.insertAdjacentElement('afterend', installDiv);
    }
}

function installApp() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                toast('✅ تم تثبيت التطبيق بنجاح');
            }
            deferredPrompt = null;
        });
    } else {
        toast('📱 المتصفح لا يدعم التثبيت، أو التطبيق مثبت مسبقاً');
    }
}
// ===================== دروس الإسلام (مع الكتب المهمة) =====================
function showLessonsView() {
    const container = document.getElementById('dynamicView');
    container.innerHTML = `
        <div style="padding: 0 24px;">
            <!-- مقدمة القسم -->
            <div style="background: linear-gradient(135deg, #10B98120, #10B98105); border-radius: 24px; padding: 20px; margin-bottom: 20px; text-align: center; border: 1px solid #10B98130;">
                <i class="fas fa-graduation-cap" style="font-size: 2.5rem; color: #10B981;"></i>
                <h2 style="color: var(--primary); margin: 10px 0;">📚 دروس الإسلام</h2>
                <p style="color: var(--text-muted);">تعلم دينك الصحيح: العقيدة، العبادات، الأخلاق، القصص، والكتب المهمة</p>
            </div>
            
            <!-- أزرار الفلاتر -->
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px;">
                <button class="cat-btn active" onclick="filterLessons('all')">📖 جميع الدروس</button>
                <button class="cat-btn" onclick="filterLessons('aqeedah')">☝️ العقيدة</button>
                <button class="cat-btn" onclick="filterLessons('worship')">🕌 العبادات</button>
                <button class="cat-btn" onclick="filterLessons('ethics')">💚 الأخلاق والآداب</button>
                <button class="cat-btn" onclick="filterLessons('stories')">📖 قصص وعبر</button>
                <button class="cat-btn" onclick="filterLessons('books')">📚 كتب مهمة</button>
            </div>
            
            <!-- قائمة الدروس -->
            <div id="lessonsList" style="display: flex; flex-direction: column; gap: 15px;"></div>
        </div>
    `;
    
    // عرض جميع الدروس
    initLessons();
}

let currentFilter = 'all';
let allLessonsData = [];

function getAllLessonsData() {
    // دروس العقيدة (7)
    const aqeedahLessons = [
        { id: "aqeedah_1", title: "☝️ معنى لا إله إلا الله", category: "aqeedah", desc: "شرح كلمة التوحيد وشروطها ومعناها العظيم", icon: "fa-star-and-crescent",
          content: `<div style="font-family: 'Amiri', serif; line-height: 1.8;"><h3>📖 معنى لا إله إلا الله</h3><p>كلمة التوحيد "لا إله إلا الله" هي أعظم كلمة نطق بها البشر، وهي مفتاح الجنة.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ" (محمد: 19).</p></div></div>` },
        { id: "aqeedah_2", title: "🌟 أسماء الله الحسنى", category: "aqeedah", desc: "تعرف على أسماء الله الحسنى ومعانيها", icon: "fa-heart",
          content: `<div><h3>🌟 أسماء الله الحسنى</h3><p>لله تسعة وتسعون اسماً، من أحصاها دخل الجنة.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>💡 قال الله تعالى:</strong> "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا" (الأعراف: 180).</p></div></div>` },
        { id: "aqeedah_3", title: "👼 الإيمان بالملائكة", category: "aqeedah", desc: "تعرف على الملائكة وصفاتهم وأعمالهم", icon: "fa-angel",
          content: `<div><h3>👼 الإيمان بالملائكة</h3><p>الملائكة خلق من نور، خلقهم الله لعبادته.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "لَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ" (التحريم: 6).</p></div></div>` },
        { id: "aqeedah_4", title: "📖 الإيمان بالكتب السماوية", category: "aqeedah", desc: "ما هي الكتب التي أنزلها الله؟", icon: "fa-book",
          content: `<div><h3>📖 الإيمان بالكتب السماوية</h3><p>أنزل الله: القرآن، التوراة، الإنجيل، الزبور، صحف إبراهيم وموسى.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "نَزَّلَ عَلَيْكَ الْكِتَابَ بِالْحَقِّ" (آل عمران: 3).</p></div></div>` },
        { id: "aqeedah_5", title: "📜 الإيمان بالرسل", category: "aqeedah", desc: "من هم الرسل؟ وكم عددهم؟", icon: "fa-user-graduate",
          content: `<div><h3>📜 الإيمان بالرسل</h3><p>الرسل أولهم آدم وخاتمهم محمد ﷺ. أولو العزم: نوح، إبراهيم، موسى، عيسى، محمد.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "وَمَا أَرْسَلْنَا مِن قَبْلِكَ مِن رَّسُولٍ" (الأنبياء: 25).</p></div></div>` },
        { id: "aqeedah_6", title: "⚰️ الإيمان باليوم الآخر", category: "aqeedah", desc: "الموت، القبر، البعث، الجنة والنار", icon: "fa-clock",
          content: `<div><h3>⚰️ الإيمان باليوم الآخر</h3><p>مراحل اليوم الآخر: الموت، البعث، الحساب، الميزان، الصراط، الجنة والنار.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "وَمَا تَدْرِي نَفْسٌ مَاذَا تَكْسِبُ غَدًا" (لقمان: 34).</p></div></div>` },
        { id: "aqeedah_7", title: "🎯 الإيمان بالقدر", category: "aqeedah", desc: "خيره وشره، ومعنى الإيمان به", icon: "fa-chart-line",
          content: `<div><h3>🎯 الإيمان بالقدر</h3><p>مراتب الإيمان بالقدر: العلم، الكتابة، المشيئة، الخلق.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ" (القمر: 49).</p></div></div>` }
    ];
    
    // دروس العبادات (6)
    const worshipLessons = [
        { id: "worship_1", title: "🕌 شروط صحة الصلاة", category: "worship", desc: "ما هي شروط قبول الصلاة؟", icon: "fa-pray",
          content: `<div><h3>🕌 شروط صحة الصلاة</h3><p>الشروط: الإسلام، العقل، التمييز، الطهارة، ستر العورة، استقبال القبلة، دخول الوقت، النية.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا" (النساء: 103).</p></div></div>` },
        { id: "worship_2", title: "💧 أحكام الوضوء", category: "worship", desc: "ما يبطل الوضوء ومستحباته", icon: "fa-hand-holding-water",
          content: `<div><h3>💧 أحكام الوضوء</h3><p>مبطلات الوضوء: خروج البول والغائط والريح، النوم العميق، زوال العقل.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال رسول الله ﷺ:</strong> «لا يقبل الله صلاة أحدكم إذا أحدث حتى يتوضأ» (رواه البخاري).</p></div></div>` },
        { id: "worship_3", title: "💰 أحكام الزكاة", category: "worship", desc: "من تجب عليه الزكاة؟ ومصارفها", icon: "fa-hand-holding-usd",
          content: `<div><h3>💰 أحكام الزكاة</h3><p>مصارف الزكاة: الفقراء، المساكين، العاملون عليها، المؤلفة قلوبهم، الرقاب، الغارمين، في سبيل الله، ابن السبيل.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ" (التوبة: 60).</p></div></div>` },
        { id: "worship_4", title: "🌙 أحكام الصيام", category: "worship", desc: "ما يبطل الصيام ومستحباته", icon: "fa-moon",
          content: `<div><h3>🌙 أحكام الصيام</h3><p>مبطلات الصيام: الأكل والشرب عمداً، الجماع، الحيض والنفاس.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال رسول الله ﷺ:</strong> «من صام رمضان إيماناً واحتساباً غفر له ما تقدم من ذنبه» (رواه البخاري).</p></div></div>` },
        { id: "worship_5", title: "🕋 أحكام الحج والعمرة", category: "worship", desc: "شروط الحج ومناسكه", icon: "fa-kaaba",
          content: `<div><h3>🕋 أحكام الحج والعمرة</h3><p>شروط وجوب الحج: الإسلام، العقل، البلوغ، الاستطاعة.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا" (آل عمران: 97).</p></div></div>` },
        { id: "worship_6", title: "💝 فضل الصدقة", category: "worship", desc: "أجر الصدقة وأنواعها", icon: "fa-hand-holding-heart",
          content: `<div><h3>💝 فضل الصدقة</h3><p>أنواع الصدقة: بالمال، الكلمة الطيبة، التبسم، إماطة الأذى.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال رسول الله ﷺ:</strong> «ما نقصت صدقة من مال» (رواه مسلم).</p></div></div>` }
    ];
    
    // دروس الأخلاق (6)
    const ethicsLessons = [
        { id: "ethics_1", title: "💚 حسن الخلق", category: "ethics", desc: "أهمية الأخلاق في الإسلام", icon: "fa-smile",
          content: `<div><h3>💚 حسن الخلق</h3><p>مظاهر حسن الخلق: طلاقة الوجه، الكلمة الطيبة، التواضع، كظم الغيظ.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال رسول الله ﷺ:</strong> «ما من شيء أثقل في الميزان من حسن الخلق» (رواه أبو داود).</p></div></div>` },
        { id: "ethics_2", title: "👨‍👩‍👧 بر الوالدين", category: "ethics", desc: "فضائل بر الوالدين وعقوقهما", icon: "fa-family",
          content: `<div><h3>👨‍👩‍👧 بر الوالدين</h3><p>صور البر: طاعتهما، خفض الجناح، الإنفاق عليهما، الدعاء لهما.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا" (الإسراء: 23).</p></div></div>` },
        { id: "ethics_3", title: "🤝 صلة الرحم", category: "ethics", desc: "أهمية صلة الأرحام", icon: "fa-handshake",
          content: `<div><h3>🤝 صلة الرحم</h3><p>صور صلة الرحم: زيارة الأقارب، السؤال عنهم، مساعدتهم.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال رسول الله ﷺ:</strong> «من سره أن يبسط له في رزقه فليصل رحمه» (رواه البخاري).</p></div></div>` },
        { id: "ethics_4", title: "📖 الصدق والأمانة", category: "ethics", desc: "فضائل الصدق والأمانة", icon: "fa-balance-scale",
          content: `<div><h3>📖 الصدق والأمانة</h3><p>فضائل الصدق: يهدي إلى البر والبر يهدي إلى الجنة.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال رسول الله ﷺ:</strong> «عليكم بالصدق فإن الصدق يهدي إلى البر» (رواه البخاري).</p></div></div>` },
        { id: "ethics_5", title: "🙏 الصبر", category: "ethics", desc: "فضل الصبر وأنواعه", icon: "fa-clock",
          content: `<div><h3>🙏 الصبر</h3><p>أنواع الصبر: على طاعة الله، عن معصية الله، على أقدار الله المؤلمة.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُمْ بِغَيْرِ حِسَابٍ" (الزمر: 10).</p></div></div>` },
        { id: "ethics_6", title: "💕 التواضع", category: "ethics", desc: "فضل التواضع وخطورة الكبر", icon: "fa-leaf",
          content: `<div><h3>💕 التواضع</h3><p>صور التواضع: الإنصات للناس، عدم التكبر على الفقراء.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال رسول الله ﷺ:</strong> «من تواضع لله رفعه الله» (رواه مسلم).</p></div></div>` }
    ];
    
    // قصص وعبر (5)
    const storiesLessons = [
        { id: "stories_1", title: "🐋 قصة يونس عليه السلام", category: "stories", desc: "قصة صاحب الحوت", icon: "fa-fish",
          content: `<div><h3>🐋 قصة يونس عليه السلام</h3><p>بعث الله يونس إلى قومه فكذبوه، فخرج مغاضباً، فالتقمه الحوت، فدعا: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ".</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "وَذَا النُّونِ إِذْ ذَهَبَ مُغَاضِبًا" (الأنبياء: 87).</p></div></div>` },
        { id: "stories_2", title: "🐫 قصة صالح والناقة", category: "stories", desc: "قصة ناقة الله", icon: "fa-camel",
          content: `<div><h3>🐫 قصة صالح والناقة</h3><p>بعث الله صالحاً إلى قوم ثمود، فأخرج لهم ناقة آية، فعقروها فأهلكهم الله.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "فَعَقَرُوا النَّاقَةَ وَعَتَوْا عَنْ أَمْرِ رَبِّهِمْ" (الأعراف: 77).</p></div></div>` },
        { id: "stories_3", title: "👘 قصة يوسف عليه السلام", category: "stories", desc: "أحسن القصص", icon: "fa-shirt",
          content: `<div><h3>👘 قصة يوسف عليه السلام</h3><p>رأى يوسف رؤيا، حسده إخوته فألقوه في الجب، ثم صار عزيز مصر، ثم عفا عن إخوته.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "لَقَدْ كَانَ فِي يُوسُفَ وَإِخْوَتِهِ آيَاتٌ لِلسَّائِلِينَ" (يوسف: 7).</p></div></div>` },
        { id: "stories_4", title: "🔥 قصة إبراهيم في النار", category: "stories", desc: "معجزة إبراهيم عليه السلام", icon: "fa-fire",
          content: `<div><h3>🔥 قصة إبراهيم في النار</h3><p>ألقى قوم إبراهيم في النار، فقال الله: "يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ".</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ" (الأنبياء: 69).</p></div></div>` },
        { id: "stories_5", title: "🤱 قصة موسى والفرعون", category: "stories", desc: "قصة موسى وفرعون", icon: "fa-crown",
          content: `<div><h3>🤱 قصة موسى والفرعون</h3><p>أرسل الله موسى إلى فرعون، فأظهر المعجزات، فغرق فرعون وجنوده.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "فَأَوْحَيْنَا إِلَىٰ مُوسَىٰ أَنِ اضْرِب بِّعَصَاكَ الْبَحْرَ" (الشعراء: 63).</p></div></div>` }
    ];
    
    // الكتب المهمة (5)
    const booksLessons = [
        { id: "book_1", title: "📖 كتاب التوحيد", category: "books", desc: "للإمام محمد بن عبد الوهاب - شرح معنى لا إله إلا الله", icon: "fa-book",
          content: `<div><h3>📖 كتاب التوحيد</h3><p><strong>المؤلف:</strong> الإمام محمد بن عبد الوهاب</p><p>التوحيد هو إفراد الله بالعبادة. أنواع التوحيد: الربوبية، الألوهية، الأسماء والصفات.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>💡 قال الإمام ابن باز:</strong> "التوحيد هو أساس الدين".</p></div></div>` },
        { id: "book_2", title: "📖 العقيدة الواسطية", category: "books", desc: "لشيخ الإسلام ابن تيمية - في أصول الإيمان", icon: "fa-book",
          content: `<div><h3>📖 العقيدة الواسطية</h3><p><strong>المؤلف:</strong> شيخ الإسلام ابن تيمية</p><p>يشرح عقيدة السلف الصالح في أسماء الله وصفاته، والإيمان بالقدر.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>💡 قال ابن تيمية:</strong> "طريقة السلف هي أسلم وأعلم وأحكم".</p></div></div>` },
        { id: "book_3", title: "📖 الأصول الثلاثة", category: "books", desc: "للإمام محمد بن عبد الوهاب - ثلاثة أسئلة في القبر", icon: "fa-book",
          content: `<div><h3>📖 الأصول الثلاثة</h3><p><strong>المؤلف:</strong> الإمام محمد بن عبد الوهاب</p><p>الأسئلة الثلاثة في القبر: من ربك؟ ما دينك؟ من نبيك؟</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>💡 قال النبي ﷺ:</strong> «من مات يعلم أن لا إله إلا الله دخل الجنة» (رواه مسلم).</p></div></div>` },
        { id: "book_4", title: "📖 القواعد الأربع", category: "books", desc: "للإمام محمد بن عبد الوهاب - قواعد في التوحيد", icon: "fa-book",
          content: `<div><h3>📖 القواعد الأربع</h3><p><strong>المؤلف:</strong> الإمام محمد بن عبد الوهاب</p><p>أربع قواعد في التوحيد والشرك، تبين معنى العبادة والتوحيد.</p></div>` },
        { id: "book_5", title: "📖 كشف الشبهات", category: "books", desc: "للإمام محمد بن عبد الوهاب - رد على شبهات المشركين", icon: "fa-book",
          content: `<div><h3>📖 كشف الشبهات</h3><p><strong>المؤلف:</strong> الإمام محمد بن عبد الوهاب</p><p>يرد على شبهات المشركين الذين يزعمون أنهم على دين إبراهيم.</p><div style="background: var(--surface-2); padding: 15px;"><p><strong>📖 قال الله تعالى:</strong> "إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ" (النساء: 48).</p></div></div>` }
    ];
    
    return [...aqeedahLessons, ...worshipLessons, ...ethicsLessons, ...storiesLessons, ...booksLessons];
}

function displayLessons() {
    const container = document.getElementById('lessonsList');
    if (!container) return;
    
    let filtered = allLessonsData;
    if (currentFilter !== 'all') {
        filtered = allLessonsData.filter(lesson => lesson.category === currentFilter);
    }
    
    container.innerHTML = filtered.map(lesson => `
        <div class="lesson-card" onclick="showLessonContentById('${lesson.id}')" style="background: var(--surface); border-radius: 20px; padding: 20px; border: 1px solid var(--border); cursor: pointer;">
            <div style="display: flex; align-items: center; gap: 15px;">
                <div style="width: 50px; height: 50px; background: rgba(16, 185, 129, 0.15); border-radius: 15px; display: flex; align-items: center; justify-content: center;">
                    <i class="fas ${lesson.icon || 'fa-graduation-cap'}" style="font-size: 1.5rem; color: #10B981;"></i>
                </div>
                <div style="flex: 1;">
                    <h3 style="color: var(--primary); margin-bottom: 5px;">${lesson.title}</h3>
                    <p style="color: var(--text-muted); font-size: 0.8rem;">${lesson.desc}</p>
                </div>
                <i class="fas fa-chevron-left" style="color: var(--text-muted);"></i>
            </div>
        </div>
    `).join('');
    
    if (filtered.length === 0) {
        container.innerHTML = `<div style="text-align: center; padding: 40px;"><i class="fas fa-search fa-2x"></i><p>لا توجد دروس في هذا التصنيف</p></div>`;
    }
}

function filterLessons(category) {
    currentFilter = category;
    const btns = document.querySelectorAll('#dynamicView .cat-btn');
    btns.forEach(btn => btn.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');
    displayLessons();
}

function showLessonContentById(lessonId) {
    const lesson = allLessonsData.find(l => l.id === lessonId);
    if (!lesson) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px; max-height: 80vh;">
            <div class="modal-header">
                <h3>${lesson.title}</h3>
                <div class="btn-icon" onclick="this.closest('.modal-overlay').remove()"><i class="fas fa-times"></i></div>
            </div>
            <div class="modal-body" style="line-height: 1.8;">
                ${lesson.content}
            </div>
            <div class="modal-footer">
                <button class="cat-btn" onclick="this.closest('.modal-overlay').remove()"><i class="fas fa-check"></i> فهمت</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function initLessons() {
    allLessonsData = getAllLessonsData();
    displayLessons();
    console.log('✅ تم تحميل ' + allLessonsData.length + ' درس');
}

// استدعاء التهيئة إذا كان القسم مفتوحاً
if (document.getElementById('lessonsList')) {
    initLessons();
}

// ===================== المساعد الذكي (أيقونة عائمة مع معالجة ذكية) =====================
let aiChatOpen = false;

// قاعدة المعرفة الموسعة
const aiKnowledgeBase = {
    // معلومات عن القرآن
    quran: {
        keywords: ["عدد السور", "كم سورة", "كم عدد السور", "سور القرآن", "كم جزء", "أجزاء القرآن", "أطول سورة", "أقصر سورة", "أول سورة", "آخر سورة", "آية الكرسي", "أعظم آية"],
        answer: "📖 **القرآن الكريم**:\n• عدد السور: 114 سورة\n• عدد الأجزاء: 30 جزءاً\n• أطول سورة: البقرة (286 آية)\n• أقصر سورة: الكوثر (3 آيات)\n• أول سورة نزلت: العلق\n• آخر سورة نزلت: النصر\n• أعظم آية: آية الكرسي (البقرة 255)"
    },
    // معلومات عن الأحاديث
    hadith: {
        keywords: ["حديث", "أحاديث", "الحديث", "حديث عن", "قال رسول"],
        answer: "📜 **الأحاديث النبوية**:\n• موقعنا يحتوي على أكثر من 130 حديثاً مع الشرح\n• يمكنك البحث عن أي موضوع: الصبر، الرحمة، الصلاة، الصدق...\n• اضغط على قسم 'الأحاديث' واستخدم خاصية البحث"
    },
    // معلومات عن الأذكار
    azkar: {
        keywords: ["أذكار", "أذكار الصباح", "أذكار المساء", "أذكار النوم", "تسبيح", "عداد التسبيح"],
        answer: "🌅 **الأذكار اليومية**:\n• أذكار الصباح: 20 ذكراً\n• أذكار المساء: 20 ذكراً\n• أذكار النوم: 10 أذكار\n• أذكار بعد الصلاة: 10 أذكار\n• يوجد عداد تسبيح دائري في القسم"
    },
    // معلومات عن الأدعية
    dua: {
        keywords: ["دعاء", "أدعية", "دعاء السفر", "دعاء الرزق", "دعاء الكرب", "دعاء الهم", "دعاء الحزن"],
        answer: "🤲 **الأدعية المأثورة**:\n• موقعنا يحتوي على 71 دعاءً\n• مقسمة إلى: التوبة، الرزق، السفر، الاستسقاء، الصباح والمساء، أدعية الأنبياء\n• يمكنك تصفحها في قسم 'الأدعية'"
    },
    // معلومات عن الصلاة
    prayer: {
        keywords: ["صلاة", "أوقات الصلاة", "مواقيت الصلاة", "قبلة", "بوصلة", "عدد الركعات", "ركعات"],
        answer: "🕌 **أوقات الصلاة**:\n• الصلوات الخمس: الفجر، الظهر، العصر، المغرب، العشاء\n• الفجر: ركعتان، الظهر: 4، العصر: 4، المغرب: 3، العشاء: 4\n• يمكنك معرفة أوقات الصلاة والقبلة في قسم 'أوقات الصلاة'"
    },
    // معلومات عن قصص الأنبياء
    prophets: {
        keywords: ["قصص الأنبياء", "قصة نبي", "الأنبياء", "عدد الأنبياء", "أولو العزم", "آدم", "نوح", "إبراهيم", "موسى", "عيسى", "محمد"],
        answer: "⭐ **قصص الأنبياء**:\n• موقعنا يحتوي على قصص 25 نبياً ورسولاً\n• أولو العزم من الرسل: نوح، إبراهيم، موسى، عيسى، محمد\n• اضغط على قسم 'قصص الأنبياء' واختر النبي لقراءة قصته كاملة"
    },
    // معلومات عن قصص القرآن
    quranStories: {
        keywords: ["قصص من القرآن", "أصحاب الكهف", "ذو القرنين", "أصحاب السبت", "أصحاب الفيل", "قارون", "لقمان"],
        answer: "📖 **قصص من القرآن**:\n• موقعنا يحتوي على 15 قصة من القرآن الكريم\n• منها: أصحاب الكهف، ذو القرنين، أصحاب الفيل، قارون، لقمان الحكيم\n• اضغط على قسم 'قصص من القرآن' لقراءتها"
    },
    // معلومات عن دروس الإسلام
    lessons: {
        keywords: ["دروس الإسلام", "أركان الإسلام", "أركان الإيمان", "التوحيد", "معنى لا إله إلا الله", "تعليم الصلاة", "الوضوء"],
        answer: "📚 **دروس الإسلام**:\n• أركان الإسلام: الشهادة، الصلاة، الزكاة، الصوم، الحج\n• أركان الإيمان: الإيمان بالله، ملائكته، كتبه، رسله، اليوم الآخر، والقدر\n• تعليم الصلاة والوضوء موجود في القسم\n• كتب مهمة: كتاب التوحيد، العقيدة الواسطية، الأصول الثلاثة"
    },
    // معلومات عن السيرة النبوية
    seerah: {
        keywords: ["السيرة النبوية", "حياة النبي", "قصة النبي", "مولد النبي", "هجرة النبي", "غزوات النبي"],
        answer: "⭐ **السيرة النبوية**:\n• مولده: عام الفيل في مكة\n• بعثته: عمر 40 سنة\n• هجرته: من مكة إلى المدينة\n• وفاته: 12 ربيع الأول سنة 11 هـ\n• اضغط على قسم 'السيرة النبوية' لقراءة التفاصيل الكاملة"
    },
    // معلومات عن الموقع
    website: {
        keywords: ["عن الموقع", "ما هو الموقع", "الفتح", "ماذا يحتوي", "محتويات الموقع"],
        answer: "🌐 **موقع الفتح** هو منصة إسلامية شاملة تحتوي على:\n📖 المصحف الشريف (55 قارئاً)\n🌅 الأذكار (98 ذكراً)\n📜 الأحاديث (130 حديثاً)\n🤲 الأدعية (71 دعاءً)\n🕌 أوقات الصلاة (مواقيت + بوصلة + منبه)\n❓ أسئلة دينية (70 سؤالاً)\n📖 قصص الأنبياء (25 قصة)\n📚 قصص من القرآن (15 قصة)\n🎓 دروس الإسلام\n⭐ السيرة النبوية\n🎙️ إذاعات مباشرة (60 إذاعة)"
    },
    // معلومات عن المطور
    dev: {
        keywords: ["من مطورك", "من صنعك", "المطور", "صانعك", "من برمجك"],
        answer: "👨‍💻 تم تطوير موقع **الفتح** بواسطة **منصة روكس**، بهدف تقديم محتوى إسلامي شامل ومتكامل للمسلمين في كل مكان. نسأل الله أن يتقبل هذا العمل ويجعله في ميزان حسنات الجميع."
    }
};

// تصنيف السؤال
function classifyQuestion(message) {
    const msg = message.toLowerCase();
    
    // الترحيب
    if (msg.includes("السلام") || msg.includes("اهلا") || msg.includes("مرحبا") || msg.includes("هلا") || msg.includes("سلام")) {
        return "greeting";
    }
    
    // التعارف
    if (msg.includes("من انت") || msg.includes("من أنت") || msg.includes("مين انت") || msg.includes("وش اسمك") || msg.includes("ما اسمك")) {
        return "about_ai";
    }
    
    // المطور
    if (msg.includes("مطور") || msg.includes("صانع") || msg.includes("من صنع") || msg.includes("من برمج")) {
        return "dev";
    }
    
    // الموقع
    if (msg.includes("موقع") || msg.includes("الفتح") || msg.includes("محتويات")) {
        return "website";
    }
    
    // البحث في قاعدة المعرفة
    for (let [category, data] of Object.entries(aiKnowledgeBase)) {
        for (let keyword of data.keywords) {
            if (msg.includes(keyword)) {
                return category;
            }
        }
    }
    
    return "unknown";
}

// ردود الترحيب
function getGreetingResponse() {
    const responses = [
        "وعليكم السلام ورحمة الله وبركاته 👋 أنا مساعد الفتح الذكي، كيف يمكنني مساعدتك اليوم؟",
        "أهلاً بك في موقع الفتح! 🌟 اسألني عن أي شيء في الإسلام أو عن محتوى الموقع.",
        "مرحباً بك! 🤖 أنا هنا للإجابة عن أسئلتك. ماذا تريد أن تعرف؟"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

// ردود التعارف
function getAboutAIResponse() {
    return "🤖 أنا **مساعد الفتح الذكي**، تم تصميمي لمساعدتك في الاستفادة من محتوى موقع الفتح الإسلامي الشامل.\n\nيمكنني الإجابة عن:\n📖 القرآن الكريم\n🌅 الأذكار اليومية\n📜 الأحاديث النبوية\n🤲 الأدعية المأثورة\n🕌 أوقات الصلاة\n⭐ قصص الأنبياء\n📚 دروس الإسلام\n🎙️ الإذاعات القرآنية\n\nاسألني عن أي موضوع وسأجيبك!";
}

// ردود المطور
function getDevResponse() {
    return "👨‍💻 **منصة الفتح** تم تطويرها بواسطة **منصة روكس**، جزاهم الله خيراً على هذا العمل المبارك.\n\nنسأل الله أن يتقبل هذا العمل، وينفع به المسلمين، ويجعله في ميزان حسنات الجميع. 🤍";
}

// ردود الموقع
function getWebsiteResponse() {
    return aiKnowledgeBase.website.answer;
}

// ردود المعرفة
function getKnowledgeResponse(category) {
    if (aiKnowledgeBase[category]) {
        return aiKnowledgeBase[category].answer;
    }
    return null;
}

// البحث في الأحاديث
function searchInHadith(userMessage) {
    const message = userMessage.toLowerCase();
    const foundHadiths = HADITHS_DATA.filter(hadith => 
        hadith.text.toLowerCase().includes(message) ||
        hadith.explanation.toLowerCase().includes(message)
    );
    
    if (foundHadiths.length > 0) {
        const randomHadith = foundHadiths[Math.floor(Math.random() * Math.min(foundHadiths.length, 3))];
        return `📖 **حديث نبوي** عن موضوعك:\n\n"${randomHadith.text}"\n\n📚 المصدر: ${randomHadith.source}\n💡 الشرح: ${randomHadith.explanation}`;
    }
    return null;
}

// البحث في الأسئلة الدينية
function searchInQuestions(userMessage) {
    const message = userMessage.toLowerCase();
    const foundQuestion = ALL_QUESTIONS.find(q => 
        q.question.toLowerCase().includes(message) ||
        q.explanation.toLowerCase().includes(message)
    );
    
    if (foundQuestion) {
        return `❓ **سؤال ديني**:\n\n${foundQuestion.question}\n\n✅ الإجابة: ${foundQuestion.options[foundQuestion.correct]}\n\n📝 الشرح: ${foundQuestion.explanation}`;
    }
    return null;
}

// رد عندما لا يفهم السؤال (ذكي)
function getUnknownResponse() {
    const suggestions = [
        "🤔 عذراً، لم أفهم سؤالك تماماً. هل يمكنك توضيحه؟\n\n💡 **اقتراحات للأسئلة التي يمكنك طرحها:**\n• كم عدد السور في القرآن؟\n• أذكار الصباح\n• دعاء السفر\n• حديث عن الصبر\n• قصة أصحاب الكهف\n• أركان الإسلام\n• ما هو موقع الفتح؟\n• من مطور الموقع؟",
        
        "📚 لم أتعرف على سؤالك. إليك بعض الأسئلة التي يمكنني الإجابة عنها:\n\n🔹 **القرآن**: كم عدد السور؟ ما هي آية الكرسي؟\n🔹 **الأذكار**: أذكار الصباح، أذكار النوم\n🔹 **الأدعية**: دعاء السفر، دعاء الرزق\n🔹 **الأحاديث**: حديث عن الصبر، حديث عن الرحمة\n🔹 **القصص**: قصة أصحاب الكهف، قصة موسى\n🔹 **الدروس**: أركان الإسلام، أركان الإيمان\n\nجرب سؤالاً من هذه المواضيع!",
        
        "🙏 أنا هنا لمساعدتك. يمكنك أن تسألني عن:\n\n📖 القرآن الكريم (عدد السور، أطول سورة...)\n🌅 الأذكار (أذكار الصباح والمساء)\n🤲 الأدعية (دعاء السفر، دعاء الرزق)\n📜 الأحاديث (حديث عن الصبر، حديث عن الرحمة)\n⭐ قصص الأنبياء (قصة نوح، قصة يوسف)\n📚 دروس الإسلام (أركان الإسلام، التوحيد)\n🕌 أوقات الصلاة (مواقيت الصلاة، القبلة)\n\nما الذي تريد معرفته؟"
    ];
    return suggestions[Math.floor(Math.random() * suggestions.length)];
}

// بحث موسّع داخل المحتوى المحلي للمنصة
function aiNormalize(value) {
    return String(value || '').toLowerCase()
        .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
        .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
        .replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function searchAlFathLibrary(message) {
    const q = aiNormalize(message);
    if (q.length < 3) return null;
    const matches = [];
    const add = (kind, title, body, source) => {
        const hay = aiNormalize(title + ' ' + body);
        const terms = q.split(' ').filter(w => w.length > 2);
        if (terms.length && terms.some(w => hay.includes(w))) {
            matches.push({ kind, title, body, source: source || '' });
        }
    };

    if (typeof HADITHS_DATA !== 'undefined' && (q.includes('حديث') || q.includes('صبر') || q.includes('رحم') || q.includes('صدق'))) {
        HADITHS_DATA.forEach(h => add('📜 حديث نبوي', h.text, h.explanation, h.source));
    }
    if (typeof DUAS_DATA !== 'undefined' && (q.includes('دعاء') || q.includes('دعا') || q.includes('رزق') || q.includes('هم') || q.includes('سفر'))) {
        Object.values(DUAS_DATA).forEach(group => (Array.isArray(group) ? group : []).forEach(d => add('🤲 دعاء', d.name, d.text, d.source)));
    }
    if (typeof AZKAR_COMPLETE !== 'undefined' && (q.includes('ذكر') || q.includes('اذكار') || q.includes('صباح') || q.includes('مساء') || q.includes('نوم'))) {
        Object.entries(AZKAR_COMPLETE).forEach(([group, rows]) => (Array.isArray(rows) ? rows : []).forEach(d => add('🌅 ذكر', group, d.text, d.count ? 'التكرار: ' + d.count : '')));
    }
    if (typeof ASMAUL_HUSNA !== 'undefined' && (q.includes('اسماء') || q.includes('اسم الله') || q.includes('اسماء الله'))) {
        ASMAUL_HUSNA.forEach(n => add('✨ من أسماء الله الحسنى', n.name, n.meaning));
    }
    if (typeof ALL_QUESTIONS !== 'undefined' && (q.includes('سؤال') || q.includes('كم') || q.includes('ما هي') || q.includes('من هو'))) {
        ALL_QUESTIONS.forEach(item => {
            const answer = item.options && item.options[item.correct] ? item.options[item.correct] : '';
            add('❓ سؤال ديني', item.question, answer + ' ' + (item.explanation || ''));
        });
    }
    if (!matches.length) return null;
    const unique = [];
    const seen = new Set();
    matches.forEach(m => {
        const key = m.kind + m.title;
        if (!seen.has(key) && unique.length < 3) { seen.add(key); unique.push(m); }
    });
    return unique.map(m => `${m.kind}\n${m.title}\n${m.body}${m.source ? '\n📚 ' + m.source : ''}`).join('\n\n──────────\n\n');
}

async function aiRespondEnhanced(userMessage) {
    const local = searchAlFathLibrary(userMessage);
    if (local) return 'وجدت لك محتوى مرتبطاً بسؤالك من مكتبة منصة الفتح:\n\n' + local;
    const raw = String(userMessage || '').trim();
    if (raw.length >= 4 && /(آية|ايه|القران|القرآن|سورة)/.test(raw)) {
        try {
            const surahs = await getLocalQuran();
            const norm = aiNormalize(raw.replace(/القرآن|القران|آية|ايه|سورة/g, ' '));
            const stopWords = new Set(['عن','في','من','الى','إلى','ما','هو','هي','هذا','هذه','التي','الذي','مع','كيف','اريد','ابحث']);
            const words = norm.split(' ').filter(w => w.length > 2 && !stopWords.has(w));
            const found = [];
            surahs.forEach((surah, si) => (surah.ayahs || []).forEach(ayah => {
                const txt = aiNormalize(ayah.text);
                if (words.length && words.some(w => txt.includes(w)) && found.length < 3) {
                    const name = (SURAHS_FULL[si] && SURAHS_FULL[si].name) || surah.name || ('رقم ' + (si + 1));
                    found.push(`﴿ ${ayah.text} ﴾\nسورة ${name} · الآية ${ayah.numberInSurah}`);
                }
            }));
            if (found.length) return 'هذه آيات وجدتها في نص المصحف:\n\n' + found.join('\n\n');
        } catch (e) {}
    }
    return aiRespond(userMessage);
}

function escapeChatHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }[ch]));
}

// دالة الرد الرئيسية
function aiRespond(userMessage) {
    if (!userMessage || userMessage.trim() === "") {
        return "الرجاء كتابة سؤالك أولاً 😊";
    }
    
    // 1. تصنيف السؤال
    const category = classifyQuestion(userMessage);
    
    // 2. ردود خاصة
    if (category === "greeting") {
        return getGreetingResponse();
    }
    
    if (category === "about_ai") {
        return getAboutAIResponse();
    }
    
    if (category === "dev") {
        return getDevResponse();
    }
    
    if (category === "website") {
        return getWebsiteResponse();
    }
    
    // 3. ردود المعرفة
    if (category !== "unknown") {
        const knowledgeResponse = getKnowledgeResponse(category);
        if (knowledgeResponse) return knowledgeResponse;
    }
    
    // 4. البحث في الأحاديث (إذا كان السؤال عن حديث)
    if (userMessage.toLowerCase().includes("حديث")) {
        const hadithResponse = searchInHadith(userMessage);
        if (hadithResponse) return hadithResponse;
    }
    
    // 5. البحث في الأسئلة الدينية
    const questionResponse = searchInQuestions(userMessage);
    if (questionResponse) return questionResponse;
    
    // 6. إذا لم يفهم السؤال، يعطي اقتراحات
    return getUnknownResponse();
}

// ===================== واجهة المحادثة (أيقونة عائمة) =====================
function openAIChat() {
    if (aiChatOpen) {
        closeAIChat();
        return;
    }
    
    aiChatOpen = true;
    
    const chatModal = document.createElement('div');
    chatModal.id = 'aiChatModal';
    chatModal.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 20px;
    width: 350px;
    height: 500px;
    background: var(--surface);
    border-radius: 24px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.4);
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    z-index: 1000;
    overflow: hidden;
    animation: fadeInUp 0.3s ease;
`;
    chatModal.innerHTML = `
        <div style="background: linear-gradient(135deg, var(--primary) 0%, #B49025 100%); padding: 16px; display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 40px; height: 40px; background: rgba(0,0,0,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                    <i class="fas fa-robot" style="color: #000; font-size: 1.3rem;"></i>
                </div>
                <div>
                    <span style="color: #000; font-weight: bold; font-size: 1rem;">مساعد الفتح الذكي</span>
                    <div style="font-size: 0.7rem; color: #000; opacity: 0.8;">🤖 دائماً هنا لمساعدتك</div>
                </div>
            </div>
            <div class="btn-icon" onclick="closeAIChat()" style="background: rgba(0,0,0,0.2); width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer;">
                <i class="fas fa-times" style="color: #000;"></i>
            </div>
        </div>
        <div id="chatMessages" style="flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; background: var(--bg);">
            <div style="display: flex; gap: 12px; align-items: flex-start;">
                <div style="width: 32px; height: 32px; background: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    <i class="fas fa-robot" style="color: #000; font-size: 0.9rem;"></i>
                </div>
                <div style="background: var(--surface); border-radius: 18px; padding: 12px 16px; max-width: 85%; border: 1px solid var(--border);">
                    السلام عليكم 👋 أنا مساعد الفتح الذكي!<br>
                    اسألني عن أي شيء في الإسلام، أو عن محتوى الموقع.<br><br>
                    💡 **أمثلة**:<br>
                    • كم عدد السور في القرآن؟<br>
                    • أذكار الصباح<br>
                    • دعاء السفر<br>
                    • حديث عن الصبر<br>
                    • قصة أصحاب الكهف<br>
                    • أركان الإسلام
                </div>
            </div>
        </div>
        <div class="af-ai-suggestions" style="display:flex;gap:7px;overflow-x:auto;padding:8px 12px;background:var(--bg);border-top:1px solid var(--border)">
            <button type="button" data-ai-prompt="ابحث عن آية عن الصبر">آية عن الصبر</button>
            <button type="button" data-ai-prompt="أذكار الصباح">أذكار الصباح</button>
            <button type="button" data-ai-prompt="دعاء الهم والحزن">دعاء الهم</button>
            <button type="button" data-ai-prompt="حديث عن الرحمة">حديث عن الرحمة</button>
            <button type="button" data-ai-prompt="ما أسماء الله الحسنى؟">أسماء الله</button>
        </div>
        <div style="padding: 12px 16px; border-top: 1px solid var(--border); background: var(--surface); display: flex; gap: 10px;">
            <input type="text" id="chatInput" placeholder="اكتب سؤالك هنا..." style="
                flex: 1;
                padding: 12px 16px;
                background: var(--surface-2);
                border: 1px solid var(--border);
                border-radius: 30px;
                color: var(--text);
                font-size: 0.9rem;
                outline: none;
            ">
            <button id="sendBtn" style="
                background: var(--primary);
                border: none;
                color: #000;
                width: 45px;
                height: 45px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.1rem;
                transition: transform 0.2s;
            ">
                <i class="fas fa-paper-plane"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(chatModal);
    
    // إضافة الأحداث
    const sendBtn = document.getElementById('sendBtn');
    const chatInput = document.getElementById('chatInput');
    
    function sendMessage() {
        const userMessage = chatInput.value.trim();
        if (!userMessage) return;
        
        addMessage(userMessage, 'user');
        chatInput.value = '';
        
        addTypingIndicator();
        
        setTimeout(async () => {
            try {
                const response = await aiRespondEnhanced(userMessage);
                removeTypingIndicator();
                addMessage(response, 'ai');
            } catch (error) {
                removeTypingIndicator();
                addMessage('تعذر إكمال البحث الآن. حاول مرة أخرى بعد قليل.', 'ai');
            }
        }, 350);
    }
    
    sendBtn.onclick = sendMessage;
    chatInput.onkeypress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };
    chatModal.querySelectorAll('[data-ai-prompt]').forEach(button => {
        button.addEventListener('click', () => {
            chatInput.value = button.getAttribute('data-ai-prompt') || '';
            sendMessage();
        });
    });
    
    function addMessage(text, sender) {
        const messagesDiv = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.style.display = 'flex';
        messageDiv.style.gap = '12px';
        messageDiv.style.alignItems = 'flex-start';
        messageDiv.style.justifyContent = sender === 'user' ? 'flex-end' : 'flex-start';
        
        if (sender === 'user') {
            messageDiv.innerHTML = `
                <div style="background: var(--primary); border-radius: 18px; padding: 10px 16px; max-width: 85%; color: #000;">
                    ${escapeChatHTML(text)}
                </div>
                <div style="width: 32px; height: 32px; background: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    <i class="fas fa-user" style="color: #000; font-size: 0.9rem;"></i>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div style="width: 32px; height: 32px; background: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                    <i class="fas fa-robot" style="color: #000; font-size: 0.9rem;"></i>
                </div>
                <div style="background: var(--surface); border-radius: 18px; padding: 10px 16px; max-width: 85%; border: 1px solid var(--border); white-space: pre-wrap;">
                    ${escapeChatHTML(text)}
                </div>
            `;
        }
        
        messagesDiv.appendChild(messageDiv);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
    
    function addTypingIndicator() {
        const messagesDiv = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typingIndicator';
        typingDiv.style.display = 'flex';
        typingDiv.style.gap = '12px';
        typingDiv.style.alignItems = 'flex-start';
        typingDiv.innerHTML = `
            <div style="width: 32px; height: 32px; background: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i class="fas fa-robot" style="color: #000; font-size: 0.9rem;"></i>
            </div>
            <div style="background: var(--surface); border-radius: 18px; padding: 10px 16px; border: 1px solid var(--border);">
                <i class="fas fa-spinner fa-spin"></i> جاري التفكير...
            </div>
        `;
        messagesDiv.appendChild(typingDiv);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
    
    function removeTypingIndicator() {
        const typing = document.getElementById('typingIndicator');
        if (typing) typing.remove();
    }
}

function closeAIChat() {
    const chatModal = document.getElementById('aiChatModal');
    if (chatModal) chatModal.remove();
    aiChatOpen = false;
}

// ===================== أيقونة المساعد في الهيدر =====================
// إضافة زر المساعد بجانب زر تغيير الوضع في الهيدر

function addAIChatButtonToHeader() {
    return; // زر المساعد صار داخل القائمة الجانبية
    // التحقق من عدم وجود الزر مسبقاً
    if (document.getElementById('aiHeaderBtn')) return;
    
    // البحث عن زر تغيير الوضع (themeBtn)
    const themeBtn = document.getElementById('themeBtn');
    if (!themeBtn) {
        setTimeout(addAIChatButtonToHeader, 500);
        return;
    }
    
    // البحث عن الهيدر الرئيسي
    const mainHeader = document.getElementById('mainHeader');
    if (!mainHeader) return;
    
    // إنشاء زر المساعد
    const aiButton = document.createElement('button');
    aiButton.id = 'aiHeaderBtn';
    aiButton.className = 'btn-icon';  // نفس كلاس زر الثيم
    aiButton.innerHTML = '<i class="fas fa-robot"></i>';
    aiButton.onclick = (e) => {
        e.stopPropagation();
        openAIChat();
    };
    
    // إضافة الزر بعد زر الثيم مباشرة
    mainHeader.appendChild(aiButton);
    
    console.log('✅ تم إضافة أيقونة المساعد في الهيدر');
}

// محاولة إضافة الزر عدة مرات للتأكد من ظهوره
setTimeout(addAIChatButtonToHeader, 100);
setTimeout(addAIChatButtonToHeader, 500);
setTimeout(addAIChatButtonToHeader, 1000);

// (تم حذف الرسائل اليومية وبطاقة التذكير القديمة، والبديل: إشعار الآية العشوائية في features.js)

// ===================== إصلاح الدوال الناقصة =====================
// تعريف دالة formatTimeTo12 إذا كانت مفقودة
if (typeof formatTimeTo12 !== 'function') {
    window.formatTimeTo12 = function(time24) {
        if (!time24) return "--:--";
        const [hours, minutes] = time24.split(':');
        let hour = parseInt(hours);
        const ampm = hour >= 12 ? 'م' : 'ص';
        hour = hour % 12;
        hour = hour ? hour : 12;
        return `${hour}:${minutes} ${ampm}`;
    };
}

// تعريف دالة bearing إذا كانت مفقودة
if (typeof bearing !== 'function') {
    window.bearing = function(from, to) {
        const φ1 = from.lat * Math.PI/180, φ2 = to.lat * Math.PI/180;
        const Δλ = (to.lon - from.lon) * Math.PI/180;
        const y = Math.sin(Δλ) * Math.cos(φ2);
        const x = Math.cos(φ1)*Math.sin(φ2) - Math.sin(φ1)*Math.cos(φ2)*Math.cos(Δλ);
        return (Math.atan2(y, x) * 180/Math.PI + 360) % 360;
    };
}


// ===================== تعديل حجم نافذة المساعد إلى الحجم الأصلي =====================
// تعديل دالة openAIChat الموجودة أصلاً لتثبيت الحجم

if (typeof openAIChat === 'function') {
    const originalChat = openAIChat;
    window.openAIChat = function() {
        originalChat();
        
        // تعديل حجم النافذة بعد فتحها إلى الحجم الأصلي
        setTimeout(() => {
            const chatModal = document.getElementById('aiChatModal');
            if (chatModal) {
                chatModal.style.width = '350px';
                chatModal.style.height = '500px';
                chatModal.style.maxWidth = '350px';
                chatModal.style.maxHeight = '500px';
            }
        }, 50);
    };
}

// ===================== تثبيت حجم نافذة المساعد =====================
// إصلاح حجم نافذة الدردشة إلى 350x500

const originalOpenChat = window.openAIChat;
window.openAIChat = function() {
    // استدعاء الدالة الأصلية
    originalOpenChat();
    
    // بعد فتح النافذة، نضبط حجمها
    setTimeout(function() {
        var modal = document.getElementById('aiChatModal');
        if (modal) {
            modal.style.width = '350px';
            modal.style.height = '500px';
        }
    }, 100);
};


// ===================== دوال التفسير =====================

// جلب التفسير الميسر
async function fetchTafseerMuyassar(ayahId) {
    try {
        const response = await fetch(`https://api.alquran.cloud/v1/ayah/${ayahId}/ar.muyassar`);
        if (!response.ok) throw new Error();
        const data = await response.json();
        return data.data.text;
    } catch(e) {
        return "⚠️ تعذر جلب التفسير الميسر";
    }
}

// جلب تفسير الجلالين
async function fetchTafseerJalalayn(ayahId) {
    try {
        const response = await fetch(`https://api.alquran.cloud/v1/ayah/${ayahId}/ar.jalalayn`);
        if (!response.ok) throw new Error();
        const data = await response.json();
        return data.data.text;
    } catch(e) {
        return "⚠️ تعذر جلب تفسير الجلالين";
    }
}

// عرض نافذة التفسير
async function showTafseerForAyah(ayahId, ayahText, surahName, ayahNum) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 550px; max-height: 70vh;">
            <div class="modal-header">
                <h3>📖 تفسير الآية ${ayahNum} من سورة ${surahName}</h3>
                <div class="btn-icon" onclick="this.closest('.modal-overlay').remove()"><i class="fas fa-times"></i></div>
            </div>
            <div class="modal-body" style="line-height: 1.8;">
                <div style="background: var(--surface-2); padding: 12px; border-radius: 16px; margin-bottom: 15px; text-align: center; font-size: 1rem;">
                    ﴿ ${ayahText} ﴾
                </div>
                <div style="margin-bottom: 20px;">
                    <button id="btnMuyassar" class="cat-btn" style="margin-left: 10px;">📘 التفسير الميسر</button>
                    <button id="btnJalalayn" class="cat-btn">📙 تفسير الجلالين</button>
                </div>
                <div id="tafseerResult" style="background: var(--surface); padding: 15px; border-radius: 16px; min-height: 100px;">
                    <i class="fas fa-info-circle"></i> اضغط على أحد التفاسير لعرضه
                </div>
            </div>
            <div class="modal-footer">
                <button class="cat-btn" onclick="this.closest('.modal-overlay').remove()">إغلاق</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    document.getElementById('btnMuyassar').onclick = async () => {
        const resultDiv = document.getElementById('tafseerResult');
        resultDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري تحميل التفسير الميسر...';
        const text = await fetchTafseerMuyassar(ayahId);
        resultDiv.innerHTML = `<strong>📘 التفسير الميسر:</strong><br>${escapeChatHTML(text)}`;
    };
    
    document.getElementById('btnJalalayn').onclick = async () => {
        const resultDiv = document.getElementById('tafseerResult');
        resultDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري تحميل تفسير الجلالين...';
        const text = await fetchTafseerJalalayn(ayahId);
        resultDiv.innerHTML = `<strong>📙 تفسير الجلالين:</strong><br>${escapeChatHTML(text)}`;
    };
}

// ===================== منصة الفتح: واجهة التطبيق (القائمة + الإعدادات + التنقل) =====================

// ---------- سجل الرجوع: زر الرجوع في الهاتف يرجع خطوة للخلف بدل الخروج من الموقع ----------
// كل "مستوى" (قسم / صفحات المصحف / قائمة / نافذة / مشغل) هو خطوة في سجل المتصفح.
window.AppNav = (function () {
    const stack = [];          // المستويات المفتوحة فوق الصفحة الرئيسية
    let pending = 0;           // عدد عمليات الرجوع البرمجية بانتظار popstate
    let queue = [], timer = null;

    try { history.replaceState({ d: 0 }, ''); } catch (e) {}

    function flush() {
        pending = 0; clearTimeout(timer); timer = null;
        const q = queue.splice(0);
        q.forEach(function (f) { f(); });
    }
    function quietGo(n) {
        if (n <= 0) return;
        pending++;
        clearTimeout(timer);
        timer = setTimeout(flush, 500);   // احتياط إذا لم يصل popstate
        history.go(-n);
    }
    // تنفيذ العملية الآن، أو بعد انتهاء الرجوع البرمجي الجاري
    function run(fn) { if (pending > 0) queue.push(fn); else fn(); }

    function push(key, close, ref) {
        stack.push({ key: key, close: close || function () {}, ref: ref });
        history.pushState({ d: stack.length }, '');
    }
    // العودة لمستوى معين بدون استدعاء إجراءات الإغلاق "المرئية" (يُمرَّر quiet=true)
    function collapseTo(n) {
        const k = stack.length - n;
        if (k <= 0) return;
        for (let i = 0; i < k; i++) { const e = stack.pop(); try { e.close(true); } catch (x) {} }
        quietGo(k);
    }
    function dismiss(key, ref) {
        const top = stack[stack.length - 1];
        if (top && top.key === key && (ref === undefined || top.ref === ref)) {
            stack.pop(); quietGo(1);
            return;
        }
        for (let i = stack.length - 1; i >= 0; i--) {
            if (stack[i].key === key && (ref === undefined || stack[i].ref === ref)) {
                stack[i].dead = true; stack[i].close = function () {}; break;
            }
        }
    }

    window.addEventListener('popstate', function (e) {
        const d = (e.state && typeof e.state.d === 'number') ? e.state.d : 0;
        if (pending > 0) {                       // رجوع برمجي
            if (stack.length > d) stack.length = d;
            pending--;
            if (pending === 0) flush();
            return;
        }
        if (d > stack.length) {                  // تقدّم للأمام: لا نملك محتواه، نرجع
            pending++; clearTimeout(timer); timer = setTimeout(flush, 500);
            history.go(stack.length - d);
            return;
        }
        while (stack.length > d) {                // زر الرجوع من المستخدم
            const ent = stack.pop();
            try { ent.close(false); } catch (x) {}
        }
        let dead = 0;
        while (stack.length && stack[stack.length - 1].dead) { stack.pop(); dead++; }
        if (dead) quietGo(dead);
    });

    return {
        run: run, push: push, dismiss: dismiss, collapseTo: collapseTo,
        depth: function () { return stack.length; },
        has: function (key) { return !!stack.length && stack[0].key === key; },
        isTop: function (key) { const t = stack[stack.length - 1]; return !!t && t.key === key; },
        busy: function () { return pending > 0; }
    };
})();

(function AppShell() {
    'use strict';
    const $ = (id) => document.getElementById(id);
    const root = document.documentElement;

    // ---------- الأقسام (مصدر واحد للقائمة الجانبية والشريط السفلي) ----------
    const GROUPS = [
        { label: 'القرآن والعبادة', items: [
            { id: 'quran',  label: 'المصحف الشريف', title: 'المصحف الشريف',    desc: 'قراءة واستماع',                icon: 'fa-book-quran' },
            { id: 'prayer', label: 'أوقات الصلاة',   title: 'أوقات الصلاة',     desc: 'مواقيت وبوصلة القبلة',          icon: 'fa-clock' },
            { id: 'azkar',  label: 'الأذكار',        title: 'الأذكار',          desc: 'أذكار الصباح والمساء',          icon: 'fa-hands-praying' },
            { id: 'dua',    label: 'الأدعية',        title: 'الأدعية المأثورة', desc: 'أدعية من القرآن والسنة',        icon: 'fa-hands-praying' },
            { id: 'radios', label: 'إذاعات مباشرة',  title: 'إذاعات مباشرة',    desc: '12 إذاعة قرآنية بث حي',         icon: 'fa-broadcast-tower' }
        ]},
        { label: 'العلم والمعرفة', items: [
            { id: 'hadith',       label: 'الأحاديث النبوية',   title: 'الأحاديث النبوية',   desc: 'حديث عشوائي مع الشرح',                  icon: 'fa-book-open' },
            { id: 'lessons',      label: 'دروس الإسلام',       title: 'دروس الإسلام',       desc: 'تعلم أركان الإسلام والإيمان والصلاة',    icon: 'fa-graduation-cap' },
            { id: 'seerah',       label: 'السيرة النبوية',     title: 'السيرة النبوية',     desc: 'تعرف على حياة خير البشر ﷺ',             icon: 'fa-star-of-life' },
            { id: 'prophets',     label: 'قصص الأنبياء',       title: 'قصص الأنبياء',       desc: 'عبر وعظات',                              icon: 'fa-user-check' },
            { id: 'quranStories', label: 'قصص من القرآن',      title: 'قصص من القرآن',      desc: 'قصص وعبر من القرآن الكريم',              icon: 'fa-book-quran' },
            { id: 'asmaa',        label: 'أسماء الله الحسنى',  title: 'أسماء الله الحسنى',  desc: 'تعرف على أسماء الله وصفاته',             icon: 'fa-heart' },
            { id: 'tajweed',      label: 'التجويد',            title: 'أحكام التجويد',      desc: 'تعلّم أحكام التلاوة مع الأمثلة',         icon: 'fa-microphone-lines' },
            { id: 'tafseer',      label: 'التفسير',            title: 'تفسير الآيات',       desc: 'اكتب آية أو رقمها واقرأ تفسيرها',        icon: 'fa-book-open-reader' },
            { id: 'ruqyah',       label: 'الرقية الشرعية',     title: 'الرقية الشرعية',     desc: 'قراءة واستماع للتحصين والاستشفاء',       icon: 'fa-shield-heart' },
            { id: 'questions',    label: 'أسئلة دينية',        title: 'أسئلة دينية',        desc: 'أسئلة عشوائية كل مرة',                   icon: 'fa-question-circle' },
            { id: 'dawah',        label: 'أدوات وطلب العلم',    title: 'أدوات وطلب العلم',    desc: 'مطوية وقنوات وبوتات ونصائح',             icon: 'fa-compass-drafting' }
        ]}
    ];
    const BY_ID = {};
    GROUPS.forEach(g => g.items.forEach(i => { BY_ID[i.id] = i; }));

    function makeItem(id, label, icon) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'drawer-item';
        b.dataset.go = id;
        const ico = document.createElement('span');
        ico.className = 'd-ico';
        ico.innerHTML = '<i class="fas ' + icon + '"></i>';
        const t = document.createElement('span');
        t.textContent = label;
        b.append(ico, t);
        return b;
    }

    // ---------- بناء القائمة الجانبية ----------
    const drawerNav = $('drawerNav');
    drawerNav.appendChild(makeItem('home', 'الرئيسية', 'fa-house'));
    GROUPS.forEach(g => {
        const h = document.createElement('div');
        h.className = 'drawer-group';
        h.textContent = g.label;
        drawerNav.appendChild(h);
        g.items.forEach(i => drawerNav.appendChild(makeItem(i.id, i.label, i.icon)));
    });

    // ---------- الانتقال بين الأقسام ----------
    function go(id) {
        if (id === 'home') { window.goHome(); return; }
        const s = BY_ID[id];
        if (s) window.showSection(s.id, s.title, s.desc, s.icon);
    }

    function setActive(id) {
        document.querySelectorAll('[data-go]').forEach(el => {
            const on = el.dataset.go === id;
            el.classList.toggle('active', on);
            if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
        });
    }

    const _showSection = window.showSection;
    const _goHome = window.goHome;
    const _openPlayer = window.openFullPlayer;
    const _closePlayer = window.closeFullPlayer;

    function renderHome() {
        document.body.classList.remove('in-section');   // الهيدر العلوي يظهر في الرئيسية فقط
        _goHome();
        setActive('home');
        const mv = $('mainView'); if (mv) mv.scrollTop = 0;
    }

    window.showSection = function (section) {
        const args = arguments, self = this;
        function render() {
            document.body.classList.add('in-section');  // إخفاء الهيدر العلوي داخل الأقسام
            _showSection.apply(self, args);
            setActive(section);
            const mv = $('mainView'); if (mv) mv.scrollTop = 0;
        }
        AppNav.run(function () {
            if (AppNav.has('section')) {
                // نحن داخل قسم أصلاً 
                if (AppNav.depth() > 1) AppNav.collapseTo(1);
                AppNav.run(render);
            } else {
                if (AppNav.depth() > 0) AppNav.collapseTo(0);
                AppNav.run(function () {
                    AppNav.push('section', function (quiet) { if (!quiet) renderHome(); });
                    render();
                });
            }
        });
    };

    window.goHome = function () {
        AppNav.run(function () {
            if (AppNav.depth() > 0) AppNav.collapseTo(0);
            AppNav.run(renderHome);
        });
    };

   
    window.appBack = function () {
        if (AppNav.busy()) return;
        if (AppNav.depth() > 0) history.back(); else window.goHome();
    };

    // مشغل التلاوة الكامل
    window.openFullPlayer = function () {
        _openPlayer.apply(this, arguments);
        AppNav.run(function () {
            if (!AppNav.isTop('player')) AppNav.push('player', function () { _closePlayer(); });
        });
    };
    window.closeFullPlayer = function () {
        _closePlayer.apply(this, arguments);
        AppNav.dismiss('player');
    };

   
    new MutationObserver(function (muts) {
        muts.forEach(function (m) {
            m.addedNodes.forEach(function (n) {
                if (n.nodeType === 1 && n.classList.contains('modal-overlay')) {
                    AppNav.run(function () {
                        if (n.isConnected) AppNav.push('modal', function () { n.remove(); }, n);
                    });
                }
            });
            m.removedNodes.forEach(function (n) {
                if (n.nodeType === 1 && n.classList.contains('modal-overlay')) AppNav.dismiss('modal', n);
            });
        });
    }).observe(document.body, { childList: true });

    // ---------- الطبقات (القائمة / الإعدادات) ----------
    const scrim = $('scrim');
    const drawer = $('appDrawer');
    const sheet = $('settingsSheet');
    const menuBtn = $('menuBtn');
    let layer = null, lastFocus = null;

    function openLayer(el, focusId) {
        if (layer) closeLayer(true);
        layer = el;
        lastFocus = document.activeElement;
        el.classList.add('open');
        el.setAttribute('aria-hidden', 'false');
        scrim.classList.add('open');
        if (el === drawer) menuBtn.setAttribute('aria-expanded', 'true');
        const f = $(focusId); if (f) f.focus({ preventScroll: true });
        AppNav.run(function () {
            if (layer === el) AppNav.push('layer', function () { hideLayer(true); });
        });
    }
    function hideLayer(skipFocus) {
        if (!layer) return;
        layer.classList.remove('open');
        layer.setAttribute('aria-hidden', 'true');
        scrim.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        const back = lastFocus;
        layer = null;
        if (!skipFocus && back && back.focus) back.focus({ preventScroll: true });
    }
    function closeLayer(skipFocus) {
        if (!layer) return;
        hideLayer(skipFocus);
        AppNav.dismiss('layer');
    }

    menuBtn.addEventListener('click', () => openLayer(drawer, 'drawerClose'));
    $('settingsBtn').addEventListener('click', () => openLayer(sheet, 'settingsClose'));
    $('drawerClose').addEventListener('click', () => closeLayer());
    $('settingsClose').addEventListener('click', () => closeLayer());
    scrim.addEventListener('click', () => closeLayer());

    document.addEventListener('keydown', (e) => {
        if (!layer) return;
        if (e.key === 'Escape') { closeLayer(); return; }
        if (e.key === 'Tab') {
            const f = layer.querySelectorAll('button:not([disabled]), a[href], input');
            if (!f.length) return;
            const first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    // نقرات القائمة الجانبية والشريط السفلي
    document.addEventListener('click', (e) => {
        const goEl = e.target.closest('[data-go]');
        if (goEl) {
            const inDrawer = drawer.contains(goEl);
            if (inDrawer) closeLayer(true);
            go(goEl.dataset.go);
            return;
        }
        const act = e.target.closest('[data-action]');
        if (act) {
            closeLayer(true);
            if (act.dataset.action === 'ai' && window.openAIChat) window.openAIChat();
            if (act.dataset.action === 'share' && window.shareWebsite) window.shareWebsite();
        }
    });

    // ---------- التفضيلات: الوضع، حجم الخط، نوع الخط ----------
    const KEY = 'alfath.prefs';
    const FONTS = ['default', 'cairo', 'tajawal', 'naskh', 'amiri', 'almarai'];
    const MIN = 85, MAX = 150, STEP = 5, DEFAULTS = { theme: 'dark', scale: 100, font: 'default' };
    const clamp = (n) => Math.min(MAX, Math.max(MIN, n));

    function load() {
        try {
            const p = JSON.parse(localStorage.getItem(KEY) || '{}');
            return {
                theme: p.theme === 'light' ? 'light' : 'dark',
                scale: clamp(Math.round(Number(p.scale) / STEP) * STEP || 100),
                font: FONTS.indexOf(p.font) > -1 ? p.font : 'default'
            };
        } catch (e) { return Object.assign({}, DEFAULTS); }
    }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {} }

    let prefs = load();
    const range = $('sizeRange'), sizeVal = $('sizeVal'), down = $('sizeDown'), up = $('sizeUp');

    function apply() {
        root.setAttribute('data-theme', prefs.theme);
        root.setAttribute('data-font', prefs.font);
        root.style.setProperty('--fs', prefs.scale / 100);
        const m = document.querySelector('meta[name="theme-color"]');
        if (m) m.setAttribute('content', prefs.theme === 'light' ? '#F1F5F9' : '#0F172A');

        document.querySelectorAll('[data-theme-set]').forEach(b =>
            b.setAttribute('aria-pressed', String(b.dataset.themeSet === prefs.theme)));
        document.querySelectorAll('[data-font-set]').forEach(b =>
            b.setAttribute('aria-pressed', String(b.dataset.fontSet === prefs.font)));
        range.value = prefs.scale;
        sizeVal.textContent = prefs.scale + '%';
        down.disabled = prefs.scale <= MIN;
        up.disabled = prefs.scale >= MAX;
    }

    document.querySelectorAll('[data-theme-set]').forEach(b => b.addEventListener('click', () => {
        prefs.theme = b.dataset.themeSet; apply(); save();
    }));
    document.querySelectorAll('[data-font-set]').forEach(b => b.addEventListener('click', () => {
        prefs.font = b.dataset.fontSet; apply(); save();
    }));
    range.addEventListener('input', () => { prefs.scale = clamp(Number(range.value)); apply(); save(); });
    down.addEventListener('click', () => { prefs.scale = clamp(prefs.scale - STEP); apply(); save(); });
    up.addEventListener('click', () => { prefs.scale = clamp(prefs.scale + STEP); apply(); save(); });
    $('resetPrefs').addEventListener('click', () => { prefs = Object.assign({}, DEFAULTS); apply(); save(); });

    apply();
    setActive('home');
})();




setTimeout(() => { if (typeof PZ !== 'undefined' && PZ.preloadAllStories) PZ.preloadAllStories(); }, 3000);
