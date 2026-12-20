// Генерація дорожніх об’єктів: транспорт, монети, центральні ліхтарі.

function getCenterLampDimensions(roadWidth) {
    const isMobile = window.innerWidth < 768;
    const laneW = roadWidth / LANES;
    const w = Math.round(laneW * 2.35);
    const h = isMobile ? 20 : 34;
    return { w, h };
}

function spawnCenterLamp() {
    if (!running || (currentBiome !== "CITY" && currentBiome !== "NEON")) return;
    const b = getRoadBounds();
    const { w, h } = getCenterLampDimensions(b.width);
    const centerX = b.start + b.width / 2;

    if (centerLamps.some(l => Math.abs(l.y - (-h * 3)) < 360)) return;

    centerLamps.push({
        x: centerX - w / 2,
        y: -h * 3,
        w: w,
        h: h,
        biome: currentBiome
    });
}

function spawnObject() {
    if (!running) return;
    const b = getRoadBounds();
    let lane = Math.floor(Math.random() * LANES);
    
    let enemyFile = enemyCarFiles[Math.floor(Math.random() * enemyCarFiles.length)];
    if ((lane === 0 || lane === 5) && Math.random() < 0.82) {
        enemyFile = "7.png";
    } else if (lane !== 0 && lane !== 5 && enemyFile === "7.png" && Math.random() < 0.55) {
        enemyFile = "1.png";
    }

    const eDims = getCarDimensions(enemyFile);
    
    if (enemies.some(e => e.lane === lane && e.y < eDims.h * 2.0)) return;

    if (Math.random() < 0.82) {
        let isOpposite = lane < LANES / 2;
        let randomKmh = Math.random() * 55 + 55; 
        let botRealSpeed = randomKmh * KMH_TO_SPEED;
        
        enemies.push({ 
            lane, x: b.start + (b.width / LANES) * lane + (b.width / (LANES * 2) - eDims.w / 2),
            y: -eDims.h * 2.2, baseSpeed: botRealSpeed, speed: botRealSpeed, 
            img: enemyFile, 
            isOpposite: isOpposite, targetX: null, lastDecision: Date.now(),
            indL: false, indR: false, hornReacting: false, hornNeedsEscape: false, isBraking: false
        });
    } else {
        coins.push({ lane, y: -200, x: b.start + (b.width / LANES) * lane + b.width / (LANES * 2) });
    }
}
