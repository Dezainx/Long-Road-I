// Переклади інтерфейсу та перемикання мови.

const i18n = {
    uk: {
        htmlLang: "uk",
        hudScore: "🏆 РАХУНОК:", hudDiff: "🎯 РІВЕНЬ:", hudLives: "❤️ СПРОБИ:", hudTimer: "⏳ ЧАС:",
        hudBiome: "🌲 БІОМ:", hudTime: "⏰ ЧАС ДОБИ:", hudWeather: "🌧️ ПОГОДА:",
        hornHud: "📢 СИГНАЛ", rpmTitle: "ТАХОМЕТР", speedoUnit: "КМ/ГОД", gearTitle: "ПЕРЕДАЧІ",
        diffTitle: "🎯 ВИБІР ТА НАЛАШТУВАННЯ СКЛАДНОСТІ",
        btnEasy: "🟢 ЛЕГКИЙ", btnMedium: "🟡 СЕРЕДНІЙ", btnHard: "🔴 ХАРДКОР", btnAll: "🔥 ОБРАТИ ВСІ",
        livesLbl: "Спроби:", durationLbl: "Тривалість:",
        min3: "3 хв", min5: "5 хв", min10: "10 хв", min20: "20 хв", min30: "30 хв", unlimited: "Безліміт", lives0: "0 (Без спроб)",
        biomeTitle: "🌲 ВИБІР БІОМУ (ОБЕРІТЬ ВІД 1 ДО 5)",
        biomeAuto: "🔄 АВТОЗМІНА (ВСІ)", biomeDay: "🛣️ МАГІСТРАЛЬ", biomeCity: "🏙️ МІСТО",
        biomeWinter: "❄️ ЗИМА", biomeDesert: "🌵 ПУСТЕЛЯ", biomeAutumn: "🍂 ОСІННІЙ ЛІС", biomeNeon: "🌆 НЕОН-СІТІ",
        timeTitle: "⏰ ВИБІР ЧАСУ ДОБИ (ОБЕРІТЬ ВІД 1 ДО 3)",
        timeLight: "☀️ ДЕНЬ", timeMorning: "🌅 РАНОК", timeEvening: "🌇 ВЕЧІР", timeDark: "🌙 НІЧ",
        weatherTitle: "🌧️ ВИБІР ПОГОДИ (ОБЕРІТЬ ВІД 1 ДО 3)",
        weatherClear: "☀️ ЯСНО", weatherRain: "🌧️ ЗЛИВА", weatherSnow: "❄️ СНІГОПАД", weatherFog: "🌫️ ТУМАН",
        tuningTitle: "🔧 ТЮНІНГ ТА МОДЕРНІЗАЦІЯ",
        engineHeading: "🚀 ДВИГУН (Швидкість)", handlingHeading: "🏁 ПІДВІСКА (Керованість)",
        levelTxt: "Рівень", maxBtn: "МАКСИМУМ", buyBtn: "Купити за",
        caseBtn: "КУПИТИ КЕЙС (100)", settingsBtn: "⚙️ НАЛАШТУВАННЯ", playBtn: "ПОЇХАЛИ!",
        settingsHeading: "⚙️ НАЛАШТУВАННЯ",
        gearboxLabel: "⚙️ Коробка передач:", gearboxAuto: "🤖 АВТОМАТ", gearboxMan: "🕹️ МЕХАНІКА",
        langLabel: "🌐 Мова інтерфейсу:", themeLabel: "🎨 Колірна тема гри:", themeBtn: "Змінити тему",
        tipLabel: "💡 Корисна підказка:", tipBtn: "Відкрити", promoLabel: "🎁 Промокод:", promoPlaceholder: "Введіть код...",
        closeBtn: "ЗАКРИТИ", backBtn: "НАЗАД",
        tutorialHeading: "💡 ПІДКАЗКА / КЕРУВАННЯ",
        tutWs: "<strong>Швидкість:</strong> Газ та гальма на ПК або кнопки екранного блоку на мобільних пристроях.",
        tutAd: "<strong>Кермування:</strong> Зміна смуги. Крайні смуги — виділені автобусні смуги (BUS).",
        tutZc: "<strong>Поворотники:</strong> Лівий (Z) та правий (C) індикатори.",
        tutX: "<strong>Аварійка:</strong> Увімкнення/вимкнення аварійних вогнів.",
        tutQe: "<strong>Передачі:</strong> Автомат підвищує при розгоні; вручну можна перемикати Q / E (для автобуса — повний автомат).",
        tutH: "<strong>Клаксон:</strong> Змушує попутний трафік попереду звільнити смугу руху!",
        goCrash: "💥 АВАРІЯ! ГРА ЗАКІНЧИЛАСЬ!", goTime: "ЧАС ЗАКІНЧИВСЯ!",
        goScore: "РАХУНОК:", goCoins: "ЗІБРАНО МОНЕТ:", goBest: "РЕКОРД:", retryBtn: "ЩЕ РАЗ!", menuBtn: "У МЕНЮ",
        unlimitedTimer: "НЕОБМЕЖЕНО", maxBiomesAlert: "Можна обрати максимум 5 біомів!",
        maxTimesAlert: "Можна обрати максимум 3 варіанти часу доби!", maxWeathersAlert: "Можна обрати максимум 3 типи погоди!",
        promoAll: "🔥 Активовано ВСЕ: усі авто, макс. тюнінг та +10 000 $!",
        promo500: "🎉 Успішно! +500 $ отримано!", promo200: "🚀 Бонус! +200 $ отримано!", promoErr: "❌ Невірний або неактивний промокод!",
        diffNames: { EASY: "ЛЕГКИЙ", MEDIUM: "СЕРЕДНІЙ", HARD: "ХАРДКОР" },
        biomeNames: { DAY: "МАГІСТРАЛЬ", CITY: "МІСТО", WINTER: "ЗИМА", DESERT: "ПУСТЕЛЯ", AUTUMN: "ОСІННІЙ ЛІС", NEON: "НЕОН-СІТІ" },
        timeNames: { LIGHT: "ДЕНЬ", MORNING: "РАНОК", EVENING: "ВЕЧІР", DARK: "НІЧ" },
        weatherLabels: { CLEAR: "ЯСНО ☀️", RAIN: "ЗЛИВА 🌧️", SNOW: "СНІГОПАД ❄️", FOG: "ТУМАН 🌫️" },
        tuneEngine: ["Сток Двигун", "Stage 1 (+15 км/г)", "Stage 2 (+30 км/г)", "Stage 3 (+50 км/г)"],
        tuneHandling: ["Сток Підвіска", "Спорт Койловери", "Поліуретан Setup", "Трекова Setup"]
    },
    en: {
        htmlLang: "en",
        hudScore: "🏆 SCORE:", hudDiff: "🎯 LEVEL:", hudLives: "❤️ LIVES:", hudTimer: "⏳ TIME:",
        hudBiome: "🌲 BIOME:", hudTime: "⏰ TIME OF DAY:", hudWeather: "🌧️ WEATHER:",
        hornHud: "📢 HORN", rpmTitle: "RPM", speedoUnit: "KM/H", gearTitle: "GEARS",
        diffTitle: "🎯 DIFFICULTY SELECTION & SETUP",
        btnEasy: "🟢 EASY", btnMedium: "🟡 MEDIUM", btnHard: "🔴 HARDCORE", btnAll: "🔥 SELECT ALL",
        livesLbl: "Lives:", durationLbl: "Duration:",
        min3: "3 min", min5: "5 min", min10: "10 min", min20: "20 min", min30: "30 min", unlimited: "Unlimited", lives0: "0 (No lives)",
        biomeTitle: "🌲 BIOME SELECTION (PICK 1 TO 5)",
        biomeAuto: "🔄 AUTO (ALL)", biomeDay: "🛣️ HIGHWAY", biomeCity: "🏙️ CITY",
        biomeWinter: "❄️ WINTER", biomeDesert: "🌵 DESERT", biomeAutumn: "🍂 AUTUMN FOREST", biomeNeon: "🌆 NEON CITY",
        timeTitle: "⏰ TIME OF DAY (PICK 1 TO 3)",
        timeLight: "☀️ DAY", timeMorning: "🌅 MORNING", timeEvening: "🌇 EVENING", timeDark: "🌙 NIGHT",
        weatherTitle: "🌧️ WEATHER (PICK 1 TO 3)",
        weatherClear: "☀️ CLEAR", weatherRain: "🌧️ RAIN", weatherSnow: "❄️ SNOW", weatherFog: "🌫️ FOG",
        tuningTitle: "🔧 TUNING & UPGRADES",
        engineHeading: "🚀 ENGINE (Top Speed)", handlingHeading: "🏁 SUSPENSION (Handling)",
        levelTxt: "Level", maxBtn: "MAX", buyBtn: "Buy for",
        caseBtn: "BUY CASE (100)", settingsBtn: "⚙️ SETTINGS", playBtn: "DRIVE!",
        settingsHeading: "⚙️ SETTINGS",
        gearboxLabel: "⚙️ Gearbox:", gearboxAuto: "🤖 AUTOMATIC", gearboxMan: "🕹️ MANUAL",
        langLabel: "🌐 Interface language:", themeLabel: "🎨 Color theme:", themeBtn: "Toggle theme",
        tipLabel: "💡 Controls guide:", tipBtn: "Open", promoLabel: "🎁 Promo code:", promoPlaceholder: "Enter code...",
        closeBtn: "CLOSE", backBtn: "BACK",
        tutorialHeading: "💡 CONTROLS & GUIDE",
        tutWs: "<strong>Speed:</strong> Gas and brake on PC or on-screen buttons on mobile.",
        tutAd: "<strong>Steering:</strong> Change lanes. Outer lanes are bus lanes (BUS).",
        tutZc: "<strong>Turn signals:</strong> Left (Z) and right (C) indicators.",
        tutX: "<strong>Hazards:</strong> Toggle hazard lights.",
        tutQe: "<strong>Gears:</strong> Automatic shifts up while accelerating; manual uses Q / E (buses are always automatic).",
        tutH: "<strong>Horn:</strong> Makes traffic ahead clear your lane!",
        goCrash: "💥 CRASH! GAME OVER!", goTime: "TIME IS UP!",
        goScore: "SCORE:", goCoins: "COINS COLLECTED:", goBest: "BEST:", retryBtn: "RETRY!", menuBtn: "MAIN MENU",
        unlimitedTimer: "UNLIMITED", maxBiomesAlert: "You can select up to 5 biomes!",
        maxTimesAlert: "You can select up to 3 times of day!", maxWeathersAlert: "You can select up to 3 weather types!",
        promoAll: "🔥 ALL unlocked: every car, max tuning & +10,000 $!",
        promo500: "🎉 Success! +500 $ added!", promo200: "🚀 Bonus! +200 $ added!", promoErr: "❌ Invalid or inactive promo code!",
        diffNames: { EASY: "EASY", MEDIUM: "MEDIUM", HARD: "HARDCORE" },
        biomeNames: { DAY: "HIGHWAY", CITY: "CITY", WINTER: "WINTER", DESERT: "DESERT", AUTUMN: "AUTUMN FOREST", NEON: "NEON CITY" },
        timeNames: { LIGHT: "DAY", MORNING: "MORNING", EVENING: "EVENING", DARK: "NIGHT" },
        weatherLabels: { CLEAR: "CLEAR ☀️", RAIN: "RAIN 🌧️", SNOW: "SNOW ❄️", FOG: "FOG 🌫️" },
        tuneEngine: ["Stock Engine", "Stage 1 (+15 km/h)", "Stage 2 (+30 km/h)", "Stage 3 (+50 km/h)"],
        tuneHandling: ["Stock Suspension", "Sport Coilovers", "Polyurethane Setup", "Track Setup"]
    }
};

function t() { return i18n[currentLang] || i18n.uk; }

function applyLanguageUI() {
    const tr = t();
    document.documentElement.lang = tr.htmlLang;

    document.getElementById("hud-score-label").innerText = tr.hudScore;
    document.getElementById("hud-diff-label").innerText = tr.hudDiff;
    document.getElementById("hud-lives-label").innerText = tr.hudLives;
    document.getElementById("hud-timer-label").innerText = tr.hudTimer;
    document.getElementById("hud-biome-label").innerText = tr.hudBiome;
    document.getElementById("hud-time-label").innerText = tr.hudTime;
    document.getElementById("hud-weather-label").innerText = tr.hudWeather;
    document.getElementById("horn-hud").innerText = tr.hornHud;

    document.getElementById("pod-rpm-title").innerText = tr.rpmTitle;
    document.getElementById("speedo-unit-label").innerText = tr.speedoUnit;
    document.getElementById("pod-gear-title").innerText = tr.gearTitle;

    document.getElementById("diff-title").innerText = tr.diffTitle;
    document.getElementById("btn-diff-EASY").innerText = tr.btnEasy;
    document.getElementById("btn-diff-MEDIUM").innerText = tr.btnMedium;
    document.getElementById("btn-diff-HARD").innerText = tr.btnHard;
    document.getElementById("btn-diff-ALL").innerText = tr.btnAll;
    document.getElementById("card-title-EASY").innerText = tr.btnEasy;
    document.getElementById("card-title-MEDIUM").innerText = tr.btnMedium;
    document.getElementById("card-title-HARD").innerText = tr.btnHard;

    document.querySelectorAll(".lbl-lives").forEach(el => el.innerText = tr.livesLbl);
    document.querySelectorAll(".lbl-duration").forEach(el => el.innerText = tr.durationLbl);
    document.querySelectorAll("option[data-i18n]").forEach(opt => {
        const key = opt.getAttribute("data-i18n");
        if (tr[key]) opt.innerText = tr[key];
    });

    document.getElementById("biome-title").innerText = tr.biomeTitle;
    document.getElementById("btn-biome-AUTO").innerText = tr.biomeAuto;
    document.getElementById("btn-biome-DAY").innerText = tr.biomeDay;
    document.getElementById("btn-biome-CITY").innerText = tr.biomeCity;
    document.getElementById("btn-biome-WINTER").innerText = tr.biomeWinter;
    document.getElementById("btn-biome-DESERT").innerText = tr.biomeDesert;
    document.getElementById("btn-biome-AUTUMN").innerText = tr.biomeAutumn;
    document.getElementById("btn-biome-NEON").innerText = tr.biomeNeon;

    document.getElementById("time-title").innerText = tr.timeTitle;
    document.getElementById("btn-time-AUTO").innerText = tr.biomeAuto;
    document.getElementById("btn-time-LIGHT").innerText = tr.timeLight;
    document.getElementById("btn-time-MORNING").innerText = tr.timeMorning;
    document.getElementById("btn-time-EVENING").innerText = tr.timeEvening;
    document.getElementById("btn-time-DARK").innerText = tr.timeDark;

    document.getElementById("weather-title").innerText = tr.weatherTitle;
    document.getElementById("btn-weather-AUTO").innerText = tr.biomeAuto;
    document.getElementById("btn-weather-CLEAR").innerText = tr.weatherClear;
    document.getElementById("btn-weather-RAIN").innerText = tr.weatherRain;
    document.getElementById("btn-weather-SNOW").innerText = tr.weatherSnow;
    document.getElementById("btn-weather-FOG").innerText = tr.weatherFog;

    document.getElementById("tuning-title").innerText = tr.tuningTitle;
    document.getElementById("engine-heading").innerText = tr.engineHeading;
    document.getElementById("handling-heading").innerText = tr.handlingHeading;

    document.getElementById("btn-case").innerHTML = `<span class="coin-icon"></span> ${tr.caseBtn}`;
    document.getElementById("btn-settings").innerText = tr.settingsBtn;
    document.getElementById("btn-play").innerText = tr.playBtn;

    document.getElementById("settings-heading").innerText = tr.settingsHeading;
    document.getElementById("settings-gearbox-label").innerText = tr.gearboxLabel;
    document.getElementById("btn-gearbox-AUTO").innerText = tr.gearboxAuto;
    document.getElementById("btn-gearbox-MAN").innerText = tr.gearboxMan;
    document.getElementById("settings-lang-label").innerText = tr.langLabel;
    document.getElementById("settings-theme-label").innerText = tr.themeLabel;
    document.getElementById("btn-theme-toggle").innerText = tr.themeBtn;
    document.getElementById("settings-tip-label").innerText = tr.tipLabel;
    document.getElementById("btn-open-tip").innerText = tr.tipBtn;
    document.getElementById("settings-promo-label").innerText = tr.promoLabel;
    document.getElementById("promo-input").placeholder = tr.promoPlaceholder;
    document.getElementById("btn-settings-close").innerText = tr.closeBtn;

    document.getElementById("tutorial-heading").innerText = tr.tutorialHeading;
    document.getElementById("tut-ws").innerHTML = tr.tutWs;
    document.getElementById("tut-ad").innerHTML = tr.tutAd;
    document.getElementById("tut-zc").innerHTML = tr.tutZc;
    document.getElementById("tut-x").innerHTML = tr.tutX;
    document.getElementById("tut-qe").innerHTML = tr.tutQe;
    document.getElementById("tut-h").innerHTML = tr.tutH;
    document.getElementById("btn-tutorial-back").innerText = tr.backBtn;

    document.getElementById("go-score-label").innerText = tr.goScore;
    document.getElementById("go-coins-label").innerText = tr.goCoins;
    document.getElementById("go-best-label").innerText = tr.goBest;
    document.getElementById("btn-retry").innerText = tr.retryBtn;
    document.getElementById("btn-menu").innerText = tr.menuBtn;

    document.getElementById("lang-select").value = currentLang;
    document.getElementById("diff-name-val").innerText = tr.diffNames[currentDiffKey] || currentDiffKey;
    document.getElementById("biome-val").innerText = tr.biomeNames[currentBiome] || currentBiome;
    document.getElementById("time-val").innerText = tr.timeNames[currentAmbientMode] || currentAmbientMode;
    document.getElementById("weather-val").innerText = tr.weatherLabels[weatherSystem.type] || weatherSystem.type;
}

function setLanguage(lang) {
    currentLang = (lang === "en") ? "en" : "uk";
    localStorage.setItem("game_lang", currentLang);
    updateUI();
}
