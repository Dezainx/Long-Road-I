// Розміри, межі дороги, зіткнення та основна логіка руху.

function getCarDimensions(fileName) {
    let baseW = carSize.w;
    let baseH = carSize.h;
    
    if (fileName === "7.png") {
        baseW = carSize.w * 1.15; 
        baseH = carSize.h * 1.55; 
    }
    return { w: baseW, h: baseH };
}

function getCarHitbox(x, y, fileName) {
    const dims = getCarDimensions(fileName);
    return { x: x, y: y, w: dims.w, h: dims.h };
}

const getRoadBounds = (fileName = currentCar) => {
    const roadW = Math.min(canvas.width * 0.86, window.innerWidth < 768 ? 480 : 1120);
    const start = (canvas.width - roadW) / 2;
    const dims = getCarDimensions(fileName);
    return { start, end: start + roadW - dims.w, width: roadW };
};

function resize() { 
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    if (window.innerWidth < 768) carSize = { w: 66, h: 132 };
    else carSize = { w: 136, h: 272 };
    const b = getRoadBounds(); playerX = b.start + b.width * 0.65;
}

function handleCrash() {
    if (invulnerableTimer > 0) return;
    
    if (currentLives > 0) {
        currentLives--;
        document.getElementById("lives-val").innerText = currentLives;
        invulnerableTimer = 120;
        speed = 40 * KMH_TO_SPEED;
        currentGear = 1;
        enemies = enemies.filter(e => Math.abs(e.y - (canvas.height - carSize.h - 50)) > 300);
    } else {
        gameOver(t().goCrash);
    }
}

function update() {
    if (!running) return;
    
    if (invulnerableTimer > 0) invulnerableTimer--;
    updateTimer();

    const b = getRoadBounds();
    const pDims = getCarDimensions(currentCar);
    
    const spec = carSpecs[currentCar] || carSpecs["1.png"];
    const engineCfg = tuningConfigs.engine[tuningEngine];
    
    let minKmh = 35;
    let minS = minKmh * KMH_TO_SPEED; 
    let carTopKmh = spec.maxSpKmh + engineCfg.bonusSpeed;
    let currentKmh = speed / KMH_TO_SPEED;
    
    if (currentCar === "7.png" || gearboxMode === "AUTO") {
        let speedProgress = currentKmh / carTopKmh;
        currentGear = speedProgress < 0.2 ? 1 : (speedProgress < 0.4 ? 2 : (speedProgress < 0.6 ? 3 : (speedProgress < 0.8 ? 4 : 5)));
    } else {
        let idealGear = Math.min(5, Math.max(1, Math.ceil((currentKmh / carTopKmh) * 5)));
        if (keys["KeyW"] && idealGear > currentGear) {
            currentGear = Math.min(currentGear, idealGear);
        }
    }

    let allowedMaxKmh = (currentCar === "7.png" || gearboxMode === "AUTO") ? carTopKmh : (carTopKmh / 5) * currentGear;
    let maxGameSpeed = allowedMaxKmh * KMH_TO_SPEED;
    let accelValue = spec.baseAccel + engineCfg.bonusAccel;

    if (keys["KeyW"]) {
        speed = Math.min(speed + accelValue, maxGameSpeed);
        isBraking = false;
    } else if (keys["KeyS"]) {
        speed = Math.max(speed - spec.brake, minS);
        isBraking = true; 
    } else {
        if (speed > minS) speed -= spec.decel;
        if (speed < minS) speed = minS;
        isBraking = false;
    }

    let displaySpeedKmh = Math.min(speed / KMH_TO_SPEED, carTopKmh);
    refreshInstruments(displaySpeedKmh, carTopKmh, currentGear, Boolean(keys["KeyW"]));

    const handlingCfg = tuningConfigs.handling[tuningHandling];
    let baseAccelX = (window.innerWidth < 768 ? 1.6 : 2.9) * (spec.steer / 2.5) + handlingCfg.bonusTurn;
    let baseFrictionX = 0.80; 

    if(weatherSystem.type === "RAIN") {
        baseFrictionX = lerp(0.80, 0.92, 0.5);
        baseAccelX = baseAccelX * 0.85;
    }

    if (keys["KeyA"] || keys["ArrowLeft"]) playerVX -= baseAccelX;
    else if (keys["KeyD"] || keys["ArrowRight"]) playerVX += baseAccelX;
    
    playerVX *= baseFrictionX; playerX += playerVX;

    const dynamicBounds = getRoadBounds(currentCar);
    if (playerX < dynamicBounds.start) { playerX = dynamicBounds.start; playerVX *= -0.2; }
    if (playerX > dynamicBounds.end) { playerX = dynamicBounds.end; playerVX *= -0.2; }

    roadOffset += speed;
    score += (speed * 0.05); 
    indicatorTimer = (indicatorTimer + 1) % 30;
    
    document.getElementById("score-val").innerText = Math.floor(score);
    document.getElementById("ind-L").className = "ind" + ((indicatorLeft || hazardLights) ? " active" : "");
    document.getElementById("ind-R").className = "ind" + ((indicatorRight || hazardLights) ? " active" : "");

    processWeatherLogic(); checkEnvironment(); updateTransitions(); 
    
    const playerY = canvas.height - pDims.h - (window.innerWidth < 768 ? 40 : 50);
    const playerLane = Math.min(LANES - 1, Math.max(0, Math.floor((playerX + pDims.w / 2 - b.start) / (b.width / LANES))));

    const pBox = getCarHitbox(playerX, playerY, currentCar);

    const isBusAllowedLane = (botFile, targetL) => {
        if (targetL === 0 || targetL === 5) {
            return botFile === "7.png";
        }
        return true;
    };

    enemies.forEach(e => {
        const eDims = getCarDimensions(e.img);
        e.speed = e.baseSpeed; e.isBraking = false;
        
        if (e.targetX !== null && Math.abs(e.x - e.targetX) < 6) {
            e.x = e.targetX; e.targetX = null; e.indL = false; e.indR = false; e.hornReacting = false; e.hornNeedsEscape = false;
        }

        if (isHorning && !e.isOpposite && e.lane === playerLane && e.y < playerY && (playerY - e.y) < 600) {
            if (!e.hornReacting && e.targetX === null) {
                e.hornReacting = true;
                let leftLane = e.lane - 1, rightLane = e.lane + 1;
                let escapeLane = null;
                
                if (leftLane >= 3 && isBusAllowedLane(e.img, leftLane) && !enemies.some(o => o !== e && o.lane === leftLane && Math.abs(o.y - e.y) < Math.max(getCarDimensions(o.img).h, eDims.h) * 1.5)) {
                    if (!(playerLane === leftLane && Math.abs(playerY - e.y) < pDims.h * 1.5)) escapeLane = leftLane;
                }
                if (escapeLane === null && rightLane <= 5 && isBusAllowedLane(e.img, rightLane) && !enemies.some(o => o !== e && o.lane === rightLane && Math.abs(o.y - e.y) < Math.max(getCarDimensions(o.img).h, eDims.h) * 1.5)) {
                    if (!(playerLane === rightLane && Math.abs(playerY - e.y) < pDims.h * 1.5)) escapeLane = rightLane;
                }
                
                if (escapeLane !== null) {
                    if (escapeLane < e.lane) { e.indL = true; e.indR = false; } else { e.indR = true; e.indL = false; }
                    e.lane = escapeLane; e.targetX = b.start + (b.width / LANES) * e.lane + (b.width / (LANES * 2) - eDims.w / 2);
                    e.lastDecision = Date.now();
                } else e.hornNeedsEscape = true;
            }
        }

        if (e.hornReacting && e.hornNeedsEscape && e.targetX === null) {
            e.speed = speed + 4; 
            let leftLane = e.lane - 1, rightLane = e.lane + 1;
            let escapeLane = null;
            if (leftLane >= 3 && isBusAllowedLane(e.img, leftLane) && !enemies.some(o => o !== e && o.lane === leftLane && Math.abs(o.y - e.y) < Math.max(getCarDimensions(o.img).h, eDims.h) * 1.4)) {
                if (!(playerLane === leftLane && Math.abs(playerY - e.y) < pDims.h * 1.5)) escapeLane = leftLane;
            }
            if (escapeLane === null && rightLane <= 5 && isBusAllowedLane(e.img, rightLane) && !enemies.some(o => o !== e && o.lane === rightLane && Math.abs(o.y - e.y) < Math.max(getCarDimensions(o.img).h, eDims.h) * 1.4)) {
                if (!(playerLane === rightLane && Math.abs(playerY - e.y) < pDims.h * 1.5)) escapeLane = rightLane;
            }
            
            if (escapeLane !== null) {
                if (escapeLane < e.lane) { e.indL = true; e.indR = false; } else { e.indR = true; e.indL = false; }
                e.lane = escapeLane; e.targetX = b.start + (b.width / LANES) * e.lane + (b.width / (LANES * 2) - eDims.w / 2);
                e.hornNeedsEscape = false; e.lastDecision = Date.now();
            }
        }

        if (!e.isOpposite && !e.hornReacting) {
            let leaderY = null, leaderSpeed = null;
            if (e.lane === playerLane && playerY < e.y && (e.y - playerY) < 350) { leaderY = playerY; leaderSpeed = speed; }
            enemies.forEach(other => {
                if (other !== e && other.lane === e.lane && other.y < e.y && (e.y - other.y) < 350) {
                    if (leaderY === null || other.y > leaderY) { leaderY = other.y; leaderSpeed = other.speed; }
                }
            });

            if (leaderY !== null && e.baseSpeed > leaderSpeed) {
                let leftLane = e.lane - 1, rightLane = e.lane + 1;
                let lanesToTry = [];
                if (leftLane >= 3 && isBusAllowedLane(e.img, leftLane)) lanesToTry.push(leftLane);
                if (rightLane <= 5 && isBusAllowedLane(e.img, rightLane)) lanesToTry.push(rightLane);

                for (let nL of lanesToTry) {
                    let laneFree = true;
                    if (nL === playerLane && Math.abs(playerY - e.y) < Math.max(pDims.h, eDims.h) * 1.6) laneFree = false;
                    if (enemies.some(o => o !== e && o.lane === nL && Math.abs(o.y - e.y) < Math.max(getCarDimensions(o.img).h, eDims.h) * 1.8)) laneFree = false;

                    if (laneFree) {
                        if (nL < e.lane) { e.indL = true; e.indR = false; } else { e.indR = true; e.indL = false; }
                        e.lane = nL; e.targetX = b.start + (b.width / LANES) * e.lane + (b.width / (LANES * 2) - eDims.w / 2);
                        e.lastDecision = Date.now(); break;
                    }
                }
                if (e.targetX === null) { e.speed = leaderSpeed; e.isBraking = true; }
            }
        }

        if (e.isOpposite) e.y += (speed + e.speed); else e.y += (speed - e.speed);
        if (e.targetX !== null) e.x += (e.targetX - e.x) * 0.08;

        const eBox = getCarHitbox(e.x, e.y, e.img);

        if (pBox.x < eBox.x + eBox.w && pBox.x + pBox.w > eBox.x && pBox.y < eBox.y + eBox.h && pBox.y + pBox.h > eBox.y) {
            handleCrash();
        }
    });

    const roadCenterX = b.start + b.width / 2;
    const playerCenterX = playerX + pDims.w / 2;
    const centerTolerance = Math.max(14, (b.width / LANES) * 0.16);
    const drivingDeadCenter = Math.abs(playerCenterX - roadCenterX) <= centerTolerance;
    const lampDims = getCenterLampDimensions(b.width);

    for (let i = centerLamps.length - 1; i >= 0; i--) {
        const l = centerLamps[i];
        l.y += speed;
        l.w = lampDims.w;
        l.h = lampDims.h;
        l.x = roadCenterX - l.w / 2;

        const playerInCenterVertical = (pBox.y < l.y + l.h && pBox.y + pBox.h > l.y);
        if (drivingDeadCenter && playerInCenterVertical) {
            centerLamps.splice(i, 1);
            continue;
        }

        if (l.y > canvas.height + 240) {
            centerLamps.splice(i, 1);
        }
    }

    coins.forEach((c, i) => {
        c.y += speed;
        if (Math.abs(playerX + pDims.w/2 - c.x) < pDims.w * 0.6 && Math.abs(playerY + pDims.h/2 - c.y) < pDims.h * 0.5) {
            money += 1; coinsCollected += 1; updateUI(); coins.splice(i, 1);
        }
    });

    enemies = enemies.filter(e => e.y < canvas.height + 800 && e.y > -1500);
    coins = coins.filter(c => c.y < canvas.height + 200);

    if (lampSpawnCooldown > 0) lampSpawnCooldown--;
    if ((currentBiome === "CITY" || currentBiome === "NEON") && lampSpawnCooldown === 0 && Math.random() < 0.04) {
        spawnCenterLamp();
        lampSpawnCooldown = 48;
    }

    if (Math.random() < 0.05) spawnObject();
}
