// Меню, налаштування, вибір рівня, біому, часу та погоди.

function setGearboxMode(mode) {
    gearboxMode = (mode === "MAN") ? "MAN" : "AUTO";
    localStorage.setItem("gearbox_mode", gearboxMode);
    updateGearboxUI();
}

function updateGearboxUI() {
    const autoBtn = document.getElementById("btn-gearbox-AUTO");
    const manBtn = document.getElementById("btn-gearbox-MAN");
    if (autoBtn) autoBtn.classList.toggle("active", gearboxMode === "AUTO");
    if (manBtn) manBtn.classList.toggle("active", gearboxMode === "MAN");
}

function toggleTheme() {
    lightTheme = !lightTheme;
    localStorage.setItem("light_theme", lightTheme);
    document.getElementById("menu").classList.toggle("light-theme", lightTheme);
}

function toggleSettingsModal(show) {
    document.getElementById("settings-modal").style.display = show ? "flex" : "none";
}

function toggleTutorial(show) { 
    document.getElementById("tutorial-modal").style.display = show ? "flex" : "none"; 
}

function openTutorialFromSettings() {
    toggleSettingsModal(false);
    toggleTutorial(true);
}

function toggleDifficulty(mode) {
    const idx = selectedDifficulties.indexOf(mode);
    if (idx > -1) {
        if (selectedDifficulties.length > 1) {
            selectedDifficulties.splice(idx, 1);
        }
    } else {
        selectedDifficulties.push(mode);
    }
    updateDiffUI();
}

function selectAllDifficulties() {
    selectedDifficulties = ["EASY", "MEDIUM", "HARD"];
    updateDiffUI();
}

function updateCustomDiff(key) {
    let livesVal = parseInt(document.getElementById(`lives-${key}`).value);
    let timeVal = document.getElementById(`time-${key}`).value;
    
    diffConfigs[key].lives = livesVal;
    diffConfigs[key].timeSeconds = (timeVal === "null") ? null : parseInt(timeVal);
}

function updateDiffUI() {
    document.querySelectorAll('.diff-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.diff-card').forEach(card => card.classList.remove('active-card'));
    
    if (selectedDifficulties.length === 3) {
        document.getElementById('btn-diff-ALL').classList.add('active');
    }
    selectedDifficulties.forEach(m => {
        document.getElementById(`btn-diff-${m}`).classList.add('active');
        document.getElementById(`card-${m}`).classList.add('active-card');
    });
}

function updateUI() {
    const tr = t();
    applyLanguageUI();
    updateGearboxUI();

    document.getElementById("money-val").innerText = money;
    localStorage.setItem("racing_money", money);
    localStorage.setItem("racing_owned", JSON.stringify(ownedCars));
    localStorage.setItem("tune_engine", tuningEngine);
    localStorage.setItem("tune_handling", tuningHandling);

    const eCfg = tuningConfigs.engine[tuningEngine];
    document.getElementById("engine-level-txt").innerText = `${tr.levelTxt}: ${tuningEngine}/3`;
    document.getElementById("engine-desc").innerText = tr.tuneEngine[tuningEngine];
    const btnEng = document.getElementById("btn-upgrade-engine");
    if(tuningEngine >= 3) {
        btnEng.innerText = tr.maxBtn; btnEng.disabled = true;
    } else {
        const nextCost = tuningConfigs.engine[tuningEngine+1].cost;
        btnEng.innerText = `${tr.buyBtn} ${nextCost} $`; btnEng.disabled = (money < nextCost);
    }

    const hCfg = tuningConfigs.handling[tuningHandling];
    document.getElementById("handling-level-txt").innerText = `${tr.levelTxt}: ${tuningHandling}/3`;
    document.getElementById("handling-desc").innerText = tr.tuneHandling[tuningHandling];
    const btnHnd = document.getElementById("btn-upgrade-handling");
    if(tuningHandling >= 3) {
        btnHnd.innerText = tr.maxBtn; btnHnd.disabled = true;
    } else {
        const nextCost = tuningConfigs.handling[tuningHandling+1].cost;
        btnHnd.innerText = `${tr.buyBtn} ${nextCost} $`; btnHnd.disabled = (money < nextCost);
    }

    const inv = document.getElementById("inventory"); inv.innerHTML = "";
    allCars.forEach(c => {
        const spec = carSpecs[c.src] || { maxSpKmh: 100, desc: "Car" };
        let isBus = (c.src === "7.png");

        if (isBus) {
            const busCard = document.createElement("div");
            busCard.className = "inventory-item bus-card" + (ownedCars.includes(c.src) ? " owned" : "") + (currentCar === c.src ? " selected" : "");
            busCard.title = `${spec.desc} \nMax: ${spec.maxSpKmh} ${tr.speedoUnit}`;
            
            const img = document.createElement("img");
            img.src = c.src;
            busCard.appendChild(img);

            if(ownedCars.includes(c.src)) {
                busCard.onclick = function() { currentCar = c.src; localStorage.setItem("racing_selected", c.src); updateUI(); };
            }
            inv.appendChild(busCard);
        } else {
            const img = document.createElement("img");
            img.src = c.src;
            img.title = `${spec.desc} \nMax: ${spec.maxSpKmh} ${tr.speedoUnit}`;
            img.className = "inventory-item" + (ownedCars.includes(c.src) ? " owned" : "") + (currentCar === c.src ? " selected" : "");
            
            if(ownedCars.includes(c.src)) {
                img.onclick = function() { currentCar = c.src; localStorage.setItem("racing_selected", c.src); updateUI(); };
            }
            inv.appendChild(img);
        }
    });
    updateDiffUI();
    updateBiomeUI();
    updateTimeUI();
    updateWeatherUI();
}

function toggleBiome(mode) {
    if (mode === 'AUTO') {
        selectedBiomes = [];
    } else {
        const idx = selectedBiomes.indexOf(mode);
        if (idx > -1) {
            selectedBiomes.splice(idx, 1);
        } else {
            if (selectedBiomes.length >= 5) {
                alert(t().maxBiomesAlert);
                return;
            }
            selectedBiomes.push(mode);
        }
    }
    updateBiomeUI();
}

function updateBiomeUI() {
    document.querySelectorAll('.biome-btn').forEach(btn => btn.classList.remove('active'));
    if (selectedBiomes.length === 0) {
        document.getElementById("btn-biome-AUTO").classList.add("active");
    } else {
        selectedBiomes.forEach(b => {
            const btn = document.getElementById(`btn-biome-${b}`);
            if (btn) btn.classList.add("active");
        });
    }
}

function toggleTimeMode(mode) {
    if (mode === 'AUTO') {
        selectedTimes = [];
    } else {
        const idx = selectedTimes.indexOf(mode);
        if (idx > -1) {
            selectedTimes.splice(idx, 1);
        } else {
            if (selectedTimes.length >= 3) {
                alert(t().maxTimesAlert);
                return;
            }
            selectedTimes.push(mode);
        }
    }
    updateTimeUI();
}

function updateTimeUI() {
    document.querySelectorAll('.time-btn').forEach(btn => btn.classList.remove('active'));
    if (selectedTimes.length === 0) {
        document.getElementById("btn-time-AUTO").classList.add("active");
    } else {
        selectedTimes.forEach(t => {
            const btn = document.getElementById(`btn-time-${t}`);
            if (btn) btn.classList.add("active");
        });
    }
}

function toggleWeatherMode(mode) {
    if (mode === 'AUTO') {
        selectedWeathers = [];
    } else {
        const idx = selectedWeathers.indexOf(mode);
        if (idx > -1) {
            selectedWeathers.splice(idx, 1);
        } else {
            if (selectedWeathers.length >= 3) {
                alert(t().maxWeathersAlert);
                return;
            }
            selectedWeathers.push(mode);
        }
    }
    updateWeatherUI();
}

function updateWeatherUI() {
    document.querySelectorAll('.weather-btn').forEach(btn => btn.classList.remove('active'));
    if (selectedWeathers.length === 0) {
        document.getElementById("btn-weather-AUTO").classList.add("active");
    } else {
        selectedWeathers.forEach(w => {
            const btn = document.getElementById(`btn-weather-${w}`);
            if (btn) btn.classList.add("active");
        });
    }
}
