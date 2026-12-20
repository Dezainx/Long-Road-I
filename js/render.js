// Canvas-відображення: освітлення, транспорт, дорога та ефекти.

function drawCenterLamps() {
    if (centerLamps.length === 0) return;

    centerLamps.forEach(l => {
        const cx = l.x + l.w / 2;
        const cy = l.y + l.h / 2;

        ctx.save();
        ctx.fillStyle = "rgba(0, 0, 0, 0.36)";
        ctx.beginPath();
        ctx.ellipse(cx + 6, cy + 8, l.w * 0.48, l.h * 0.46, 0, 0, Math.PI * 2);
        ctx.fill();

        if (lampImage.complete && lampImage.naturalWidth !== 0) {
            ctx.drawImage(lampImage, l.x, l.y, l.w, l.h);
        } else {
            ctx.fillStyle = "#555555";
            ctx.fillRect(l.x, l.y, l.w, l.h);
            const capW = Math.max(18, l.w * 0.16);
            ctx.fillStyle = "#fff59d";
            ctx.fillRect(l.x, l.y, capW, l.h);
            ctx.fillRect(l.x + l.w - capW, l.y, capW, l.h);
            ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
            ctx.lineWidth = 2;
            ctx.strokeRect(l.x, l.y, l.w, l.h);
        }

        const glowAlpha = l.biome === "NEON"
            ? Math.min(0.48, 0.26 + visualAmbient * 0.25)
            : Math.min(0.42, visualAmbient * 0.45);
        if (glowAlpha > 0.04) {
            const glowR = Math.max(l.w, l.h) * 0.45;
            const leftLightX = l.x + l.w * 0.12;
            const rightLightX = l.x + l.w * 0.88;
            [leftLightX, rightLightX].forEach(lx => {
                const grad = ctx.createRadialGradient(lx, cy, 4, lx, cy, glowR);
                if (l.biome === "NEON") {
                    grad.addColorStop(0, `rgba(0, 245, 212, ${glowAlpha})`);
                    grad.addColorStop(0.55, `rgba(255, 245, 157, ${glowAlpha * 0.45})`);
                    grad.addColorStop(1, "rgba(0, 245, 212, 0)");
                } else {
                    grad.addColorStop(0, `rgba(255, 241, 150, ${glowAlpha})`);
                    grad.addColorStop(1, "rgba(255, 241, 150, 0)");
                }
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(lx, cy, glowR, 0, Math.PI * 2);
                ctx.fill();
            });
        }
        ctx.restore();
    });
}

function drawVehicleShadow(cx, cy, w, h, angle = 0) {
    const shadowAlpha = Math.max(0.24, 0.48 - visualAmbient * 0.25);
    const padX = w * 0.14;
    const padY = h * 0.06;
    const offsetX = window.innerWidth < 768 ? 5 : 10;
    const offsetY = window.innerWidth < 768 ? 7 : 14;

    ctx.save();
    ctx.translate(cx + offsetX, cy + offsetY);
    ctx.rotate(angle);
    ctx.fillStyle = `rgba(0, 0, 0, ${shadowAlpha})`;
    ctx.shadowColor = `rgba(0, 0, 0, ${shadowAlpha + 0.12})`;
    ctx.shadowBlur = window.innerWidth < 768 ? 10 : 18;

    const sw = w - padX;
    const sh = h - padY;
    const r = Math.min(sw, sh) * 0.28;
    ctx.beginPath();
    if (ctx.roundRect) {
        ctx.roundRect(-sw / 2, -sh / 2, sw, sh, r);
    } else {
        ctx.ellipse(0, 0, sw * 0.48, sh * 0.49, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.restore();
}

function drawSingleHeadlight(startX, startY, offsetX, offsetY, angle, ambientIntensity) {
    if (ambientIntensity < 0.15) return;
    ctx.save(); ctx.translate(startX + offsetX, startY + offsetY); ctx.rotate(angle);

    let alphaStart = (ambientIntensity * 0.6); 
    let lightLength = (window.innerWidth < 768 ? 130 : 250) + (ambientIntensity * 250);
    let lightWidth = (window.innerWidth < 768 ? 40 : 80) + (ambientIntensity * 100);

    let gradient = ctx.createLinearGradient(0, 0, 0, -lightLength);
    gradient.addColorStop(0, `rgba(255, 255, 235, ${alphaStart})`);
    gradient.addColorStop(0.2, `rgba(255, 255, 200, ${alphaStart * 0.45})`);
    gradient.addColorStop(0.6, `rgba(255, 255, 180, ${alphaStart * 0.15})`);
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = gradient; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-lightWidth, -lightLength);
    ctx.lineTo(lightWidth, -lightLength); ctx.lineTo(4, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
}

function drawIndicatorLight(x, y, isLeft, active, isOpposite, fileName = currentCar) {
    if (!active || indicatorTimer < 15) return;
    const dims = getCarDimensions(fileName);
    ctx.save(); ctx.fillStyle = "#ff9f00"; ctx.shadowColor = "#ff6f00"; ctx.shadowBlur = 12;
    const indW = window.innerWidth < 768 ? 6 : 12; const indH = window.innerWidth < 768 ? 11 : 22;  
    let xPos = isLeft ? x : (x + dims.w - indW);
    let yFront = isOpposite ? (y + dims.h - indH) : y; let yRear = isOpposite ? y : (y + dims.h - indH);
    ctx.fillRect(xPos, yFront, indW, indH); ctx.fillRect(xPos, yRear, indW, indH);
    ctx.restore();
}

function drawBrakeLights(x, y, braking, isOpposite, fileName = currentCar) {
    if (!braking) return;
    const dims = getCarDimensions(fileName);
    ctx.save(); ctx.fillStyle = "#ff0000"; ctx.shadowColor = "#ff0000"; ctx.shadowBlur = 20;
    const brakeW = window.innerWidth < 768 ? 10 : 20; const brakeH = window.innerWidth < 768 ? 7 : 14; const indW = window.innerWidth < 768 ? 6 : 12;   
    let yPos = isOpposite ? y : (y + dims.h - brakeH);
    ctx.fillRect(x + indW, yPos, brakeW, brakeH); ctx.fillRect(x + dims.w - indW - brakeW, yPos, brakeW, brakeH);
    ctx.restore();
}

function drawSpeedLines(currentKmh) {
    if (!running || currentKmh < 120) return;
    const intensity = Math.min((currentKmh - 120) / 180, 1);
    const lineCount = Math.floor(14 + intensity * 32);

    ctx.save();
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.10 + intensity * 0.28})`;
    ctx.lineWidth = 2.2;

    for (let i = 0; i < lineCount; i++) {
        const side = i % 2 === 0 ? 0 : 1;
        const margin = Math.min(canvas.width * 0.15, 160);
        const x = side === 0
            ? ((i * 37 + Math.floor(roadOffset * 0.35)) % margin)
            : (canvas.width - ((i * 53 + Math.floor(roadOffset * 0.35)) % margin));
        const len = 65 + intensity * 140 + (i % 5) * 24;
        const y = ((i * 97 + roadOffset * 2.6) % (canvas.height + len)) - len;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + len);
        ctx.stroke();
    }
    ctx.restore();
}

function draw() {
    ctx.save();
    const currentKmh = speed / KMH_TO_SPEED;

    const colGrass = `rgb(${Math.floor(visualGrass[0])},${Math.floor(visualGrass[1])},${Math.floor(visualGrass[2])})`;
    const colRoad = `rgb(${Math.floor(visualRoad[0])},${Math.floor(visualRoad[1])},${Math.floor(visualRoad[2])})`;
    const colLines = `rgb(${Math.floor(visualLines[0])},${Math.floor(visualLines[1])},${Math.floor(visualLines[2])})`;

    ctx.fillStyle = colGrass; ctx.fillRect(-100, -500, canvas.width + 200, canvas.height + 600);
    const b = getRoadBounds();
    
    let borderW = window.innerWidth < 768 ? 15 : 35;
    ctx.fillStyle = "#f1c40f"; ctx.fillRect(b.start - borderW, -500, borderW, canvas.height + 600);
    ctx.fillRect(b.start + b.width, -500, borderW, canvas.height + 600);
    ctx.fillStyle = colRoad; ctx.fillRect(b.start, -500, b.width, canvas.height + 600);

    drawRoadsideProps(b, borderW);
    drawBusLanesOverlay(b);

    ctx.strokeStyle = colLines; ctx.lineWidth = window.innerWidth < 768 ? 3 : 6;
    for (let i = 1; i < LANES; i++) {
        if (i === 3) {
            ctx.setLineDash([]); ctx.strokeRect(b.start + (b.width/LANES)*i - (window.innerWidth < 768 ? 2 : 5), -500, window.innerWidth < 768 ? 4 : 10, canvas.height + 600);
        } else if (i !== 1 && i !== 5) {
            ctx.setLineDash([50, 40]); ctx.lineDashOffset = -roadOffset;
            ctx.beginPath(); ctx.moveTo(b.start + (b.width/LANES)*i, -500); ctx.lineTo(b.start + (b.width/LANES)*i, canvas.height + 600); ctx.stroke();
        }
    }

    coins.forEach(c => { 
        let coinR = window.innerWidth < 768 ? 12 : 23;
        ctx.save();
        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.beginPath(); ctx.arc(c.x + 3, c.y + 5, coinR, 0, Math.PI*2); ctx.fill();
        ctx.restore();

        ctx.fillStyle = "#f1c40f"; ctx.beginPath(); ctx.arc(c.x, c.y, coinR, 0, Math.PI*2); ctx.fill(); 
        ctx.strokeStyle = "#d35400"; ctx.lineWidth = 2; ctx.stroke(); 
        ctx.fillStyle = "#fff"; ctx.font = `bold ${window.innerWidth < 768 ? '10px' : '16px'} Arial`; 
        ctx.fillText("$", c.x - (window.innerWidth < 768 ? 3 : 5), c.y + (window.innerWidth < 768 ? 4 : 6));
    });

    const pDims = getCarDimensions(currentCar);
    const playerY = canvas.height - pDims.h - (window.innerWidth < 768 ? 40 : 50);

    enemies.forEach(e => {
        const eDims = getCarDimensions(e.img);
        drawVehicleShadow(e.x + eDims.w / 2, e.y + eDims.h / 2, eDims.w, eDims.h, 0);
    });

    enemies.forEach(e => {
        const eDims = getCarDimensions(e.img);
        ctx.save();
        if (images[e.img] && images[e.img].complete && images[e.img].naturalWidth !== 0) {
            ctx.translate(e.x + eDims.w/2, e.y + eDims.h/2);
            
            if (e.img === "7.png") {
                ctx.rotate(e.isOpposite ? -Math.PI / 2 : Math.PI / 2);
                ctx.drawImage(images[e.img], -eDims.h/2, -eDims.w/2, eDims.h, eDims.w);
            } else {
                if (e.isOpposite) ctx.rotate(Math.PI);
                ctx.drawImage(images[e.img], -eDims.w/2, -eDims.h/2, eDims.w, eDims.h);
            }
        } else {
            ctx.fillStyle = e.isOpposite ? "#e74c3c" : "#95a5a6"; ctx.fillRect(e.x, e.y, eDims.w, eDims.h);
        }
        ctx.restore();

        if (DEBUG_HITBOXES) {
            const eBox = getCarHitbox(e.x, e.y, e.img);
            ctx.strokeStyle = "rgba(255, 0, 0, 0.7)"; ctx.lineWidth = 2;
            ctx.strokeRect(eBox.x, eBox.y, eBox.w, eBox.h);
        }
    });

    let rollAngle = playerVX * 0.0045;
    if (invulnerableTimer % 10 < 5) {
        drawVehicleShadow(playerX + pDims.w / 2, playerY + pDims.h / 2, pDims.w, pDims.h, rollAngle);
    }

    ctx.save();
    ctx.translate(playerX + pDims.w/2, playerY + pDims.h/2);
    ctx.rotate(rollAngle);
    
    if (invulnerableTimer % 10 < 5) {
        if (images[currentCar] && images[currentCar].complete && images[currentCar].naturalWidth !== 0) {
            if (currentCar === "7.png") {
                ctx.rotate(Math.PI / 2);
                ctx.drawImage(images[currentCar], -pDims.h/2, -pDims.w/2, pDims.h, pDims.w);
            } else {
                ctx.drawImage(images[currentCar], -pDims.w/2, -pDims.h/2, pDims.w, pDims.h);
            }
        } else {
            ctx.fillStyle = "#3498db"; ctx.fillRect(-pDims.w/2, -pDims.h/2, pDims.w, pDims.h);
        }
    }
    ctx.restore();

    if (DEBUG_HITBOXES) {
        const pBox = getCarHitbox(playerX, playerY, currentCar);
        ctx.strokeStyle = "lime"; ctx.lineWidth = 3;
        ctx.strokeRect(pBox.x, pBox.y, pBox.w, pBox.h);
    }

    drawCenterLamps();

    drawSpeedLines(currentKmh);

    if (visualAmbient > 0) {
        ctx.fillStyle = `rgba(5, 10, 20, ${visualAmbient})`; ctx.globalCompositeOperation = 'multiply'; 
        ctx.fillRect(-100, -500, canvas.width + 200, canvas.height + 600); ctx.globalCompositeOperation = 'source-over'; 
    }

    if (weatherSystem.type === "FOG") {
        ctx.fillStyle = "rgba(200, 215, 225, 0.4)";
        ctx.fillRect(-100, -500, canvas.width + 200, canvas.height + 600);
    }

    ctx.globalCompositeOperation = 'screen'; 
    let fOffset = window.innerWidth < 768 ? 15 : 30;
    drawSingleHeadlight(playerX + pDims.w/2, playerY, -fOffset, 8, 0, visualAmbient);
    drawSingleHeadlight(playerX + pDims.w/2, playerY, fOffset, 8, 0, visualAmbient);

    enemies.forEach(e => {
        const eDims = getCarDimensions(e.img);
        if (e.y > -eDims.h && e.y < canvas.height + eDims.h) {
            if (e.isOpposite) {
                drawSingleHeadlight(e.x + eDims.w/2, e.y + eDims.h, -fOffset, -8, Math.PI, visualAmbient);
                drawSingleHeadlight(e.x + eDims.w/2, e.y + eDims.h, fOffset, -8, Math.PI, visualAmbient);
            } else {
                drawSingleHeadlight(e.x + eDims.w/2, e.y, -fOffset, 8, 0, visualAmbient);
                drawSingleHeadlight(e.x + eDims.w/2, e.y, fOffset, 8, 0, visualAmbient);
            }
        }
    });
    ctx.globalCompositeOperation = 'source-over'; 

    drawBrakeLights(playerX, playerY, isBraking, false, currentCar);
    enemies.forEach(e => { if (e.y > -getCarDimensions(e.img).h && e.y < canvas.height + getCarDimensions(e.img).h) drawBrakeLights(e.x, e.y, e.isBraking, e.isOpposite, e.img); });

    drawIndicatorLight(playerX, playerY, true, indicatorLeft || hazardLights, false, currentCar);
    drawIndicatorLight(playerX, playerY, false, indicatorRight || hazardLights, false, currentCar);
    enemies.forEach(e => { if (e.y > -getCarDimensions(e.img).h && e.y < canvas.height + getCarDimensions(e.img).h) { drawIndicatorLight(e.x, e.y, true, e.indL, e.isOpposite, e.img); drawIndicatorLight(e.x, e.y, false, e.indR, e.isOpposite, e.img); } });

    if(currentParticles.length > 0) {
        ctx.save();
        currentParticles.forEach(p => {
            if (p.type === "RAIN") {
                ctx.lineWidth = 1.8;
                ctx.strokeStyle = `rgba(165, 215, 255, ${p.opacity})`; 
                ctx.beginPath(); ctx.moveTo(p.x, p.y);
                ctx.lineTo(p.x - 2, p.y + p.len); ctx.stroke();
            } else if (p.type === "SNOW") {
                ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
            }
        });
        ctx.restore();
    }

    ctx.restore();
}
