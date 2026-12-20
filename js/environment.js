// Частинки погоди, зміна біому, освітлення і переходи.

function createParticle(type) {
    if (type === "RAIN") {
        return {
            type: "RAIN",
            x: Math.random() * canvas.width, y: Math.random() * -canvas.height,
            len: Math.random() * 25 + 15, fallSpeed: Math.random() * 12 + 22, opacity: Math.random() * 0.25 + 0.15
        };
    } else if (type === "SNOW") {
        return {
            type: "SNOW",
            x: Math.random() * canvas.width, y: Math.random() * -canvas.height,
            size: Math.random() * 4 + 2, fallSpeed: Math.random() * 2 + 3, drift: Math.random() * 2 - 1, opacity: Math.random() * 0.6 + 0.3
        };
    }
    return null;
}

function processWeatherLogic() {
    let activeList = (selectedWeathers.length > 0) ? selectedWeathers : allAvailableWeathers;

    if (activeList.length === 1) {
        weatherSystem.type = activeList[0];
    } else {
        weatherSystem.timerToChange--;
        if (weatherSystem.timerToChange <= 0) {
            let nextIndex = (activeList.indexOf(weatherSystem.type) + 1) % activeList.length;
            weatherSystem.type = activeList[nextIndex];
            weatherSystem.timerToChange = Math.random() * 800 + 1000;
        }
    }

    document.getElementById("weather-val").innerText = t().weatherLabels[weatherSystem.type];

    let targetCount = 0;
    if (weatherSystem.type === "RAIN") targetCount = 180;
    else if (weatherSystem.type === "SNOW") targetCount = 120;

    if (currentParticles.length < targetCount) {
        for (let i = currentParticles.length; i < targetCount; i++) {
            let p = createParticle(weatherSystem.type);
            if (p) currentParticles.push(p);
        }
    } else if (currentParticles.length > targetCount) {
        currentParticles.splice(targetCount);
    }

    currentParticles.forEach(p => {
        p.y += p.fallSpeed * (1 + speed * 0.04);
        p.x -= (speed * 0.14);
        if (p.type === "SNOW") p.x += p.drift;
        if (p.y > canvas.height) {
            p.y = Math.random() * -30;
            p.x = Math.random() * canvas.width;
        }
    });
}

function checkEnvironment() {
    let activeBiomes = (selectedBiomes.length > 0) ? selectedBiomes : allAvailableBiomes;
    if (activeBiomes.length === 1) {
        currentBiome = activeBiomes[0];
    } else {
        let cycle = Math.floor(score / 1200) % activeBiomes.length;
        currentBiome = activeBiomes[cycle];
    }

    let activeTimes = (selectedTimes.length > 0) ? selectedTimes : allAvailableTimes;
    if (activeTimes.length === 1) {
        currentAmbientMode = activeTimes[0];
    } else {
        let cycleTime = Math.floor(score / 1800) % activeTimes.length;
        currentAmbientMode = activeTimes[cycleTime];
    }

    if (currentBiome !== lastBiomeType || currentAmbientMode !== lastTimeType || weatherSystem.type !== lastWeatherType) {
        lastBiomeType = currentBiome; lastTimeType = currentAmbientMode; lastWeatherType = weatherSystem.type;
        const tr = t();
        document.getElementById("biome-val").innerText = tr.biomeNames[currentBiome] || biomeData[currentBiome].name;
        document.getElementById("time-val").innerText = tr.timeNames[currentAmbientMode] || ambientData[currentAmbientMode].name;
    }
}

function lerp(start, end, amt) { return start + (end - start) * amt; }

function updateTransitions() {
    let targetB = JSON.parse(JSON.stringify(biomeData[currentBiome]));
    const targetA = ambientData[currentAmbientMode];
    
    if(weatherSystem.type === "RAIN") {
        let wetFactor = 0.65;
        targetB.road = targetB.road.map(c => c * wetFactor);
        targetB.grass = targetB.grass.map(c => c * (wetFactor + 0.1));
    }

    const rate = 0.012; 
    for (let i = 0; i < 3; i++) {
        visualGrass[i] = lerp(visualGrass[i], targetB.grass[i], rate);
        visualRoad[i] = lerp(visualRoad[i], targetB.road[i], rate);
        visualLines[i] = lerp(visualLines[i], targetB.lines[i], rate);
    }
    
    let extraDarkness = (weatherSystem.type === "RAIN") ? 0.2 : (weatherSystem.type === "FOG" ? 0.35 : 0);
    let finalAmbientTarget = Math.min(targetA.value + extraDarkness, 0.92);
    visualAmbient = lerp(visualAmbient, finalAmbientTarget, rate);
}
