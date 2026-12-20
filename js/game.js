// Таймер, основний цикл, початок і завершення гри.

function updateTimer() {
    if (timerSeconds === null) {
        document.getElementById("timer-val").innerText = t().unlimitedTimer;
        return;
    }
    const now = Date.now();
    if (now - lastTimeUpdate >= 1000) {
        lastTimeUpdate = now;
        timerSeconds--;
        if (timerSeconds <= 0) {
            timerSeconds = 0;
            if (currentSeqIndex < activeDiffSequence.length - 1) {
                currentSeqIndex++;
                setupDifficulty(activeDiffSequence[currentSeqIndex]);
            } else {
                gameOver(t().goTime);
                return;
            }
        }
    }
    let m = Math.floor(timerSeconds / 60);
    let s = timerSeconds % 60;
    document.getElementById("timer-val").innerText = `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

function loop() { update(); draw(); requestAnimationFrame(loop); }

function setupDifficulty(diffKey) {
    currentDiffKey = diffKey;
    const cfg = diffConfigs[diffKey];
    currentLives = cfg.lives;
    timerSeconds = cfg.timeSeconds;
    document.getElementById("diff-name-val").innerText = t().diffNames[diffKey] || cfg.name;
    document.getElementById("lives-val").innerText = currentLives;
    lastTimeUpdate = Date.now();
}

function startGame() { 
    running = true; score = 0; coinsCollected = 0; enemies = []; coins = []; centerLamps = []; lampSpawnCooldown = 0;
    speed = 40 * KMH_TO_SPEED; playerVX = 0; indicatorLeft = false; indicatorRight = false; hazardLights = false; isHorning = false; isBraking = false;
    invulnerableTimer = 0; currentParticles = []; currentGear = 1;
    
    activeDiffSequence = ["EASY", "MEDIUM", "HARD"].filter(d => selectedDifficulties.includes(d));
    currentSeqIndex = 0;
    setupDifficulty(activeDiffSequence[0]);

    weatherSystem.timerToChange = 900;

    let activeBiomes = (selectedBiomes.length > 0) ? selectedBiomes : allAvailableBiomes;
    currentBiome = activeBiomes[0];

    let activeTimes = (selectedTimes.length > 0) ? selectedTimes : allAvailableTimes;
    currentAmbientMode = activeTimes[0];

    let activeWeathers = (selectedWeathers.length > 0) ? selectedWeathers : allAvailableWeathers;
    weatherSystem.type = activeWeathers[0];
    
    lastBiomeType = currentBiome; lastTimeType = currentAmbientMode; lastWeatherType = weatherSystem.type;
    visualGrass = [...biomeData[currentBiome].grass]; visualRoad = [...biomeData[currentBiome].road]; visualLines = [...biomeData[currentBiome].lines]; visualAmbient = ambientData[currentAmbientMode].value;

    const tr = t();
    document.getElementById("biome-val").innerText = tr.biomeNames[currentBiome] || biomeData[currentBiome].name;
    document.getElementById("time-val").innerText = tr.timeNames[currentAmbientMode] || ambientData[currentAmbientMode].name;
    document.getElementById("menu").style.display = "none"; document.getElementById("game-over").style.display = "none"; document.getElementById("horn-hud").style.display = "none";
    
    resize();
}

function gameOver(titleText = t().goCrash) { 
    running = false; isHorning = false; isBraking = false;
    for(let k in keys) keys[k] = false; 
    if (score > bestScore) { bestScore = score; localStorage.setItem("racing_best", bestScore); }
    document.getElementById("game-over-title").innerText = titleText;
    document.getElementById("final-score").innerText = Math.floor(score);
    document.getElementById("final-coins").innerText = coinsCollected;
    document.getElementById("best-score").innerText = Math.floor(bestScore);
    document.getElementById("game-over").style.display = "flex";
}

function backToMenu() { document.getElementById("game-over").style.display = "none"; document.getElementById("menu").style.display = "flex"; updateUI(); }
