// Декорації дороги, дерева, будинки, тротуари й автобусні смуги.

function drawNaturalTree(x, y, scale, seed) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.ellipse(8, 10, 23, 15, 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (currentBiome === "DESERT") {
        ctx.fillStyle = "#5d4037";
        ctx.fillRect(-3, -6, 6, 14);
        ctx.fillStyle = seed % 2 === 0 ? "#689f38" : "#8d6e63";
        for (let a = 0; a < 5; a++) {
            const ang = (a * 1.25) + (seed * 0.4);
            ctx.beginPath();
            ctx.ellipse(Math.cos(ang) * 8, Math.sin(ang) * 7, 9, 5, ang, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
        return;
    }

    let cBase = "#196f3d";
    let cMid = "#229954";
    let cLight = "#52be80";
    if (currentBiome === "CITY") {
        cBase = "#2e5a44";
        cMid = "#3d7a5c";
        cLight = "#68a686";
    } else if (currentBiome === "WINTER") {
        cBase = "#37474f";
        cMid = "#607d8b";
        cLight = "#eceff1";
    } else if (currentBiome === "AUTUMN") {
        const palettes = [
            ["#9c3500", "#d35400", "#f39c12"],
            ["#7e5109", "#b9770e", "#f7dc6f"],
            ["#922b21", "#c0392b", "#eb984e"]
        ];
        [cBase, cMid, cLight] = palettes[seed % palettes.length];
    } else if (currentBiome === "NEON") {
        cBase = "#0b3d3c";
        cMid = "#00897b";
        cLight = "#18ffff";
    }

    ctx.strokeStyle = "#4e342e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(-9, -6);
    ctx.moveTo(0, 2);
    ctx.lineTo(10, -5);
    ctx.moveTo(0, 0);
    ctx.lineTo(2, -12);
    ctx.stroke();

    const lobes = [
        { dx: -9, dy: 2, rx: 13, ry: 10, rot: -0.3 },
        { dx: 9, dy: 3, rx: 12, ry: 11, rot: 0.4 },
        { dx: -4, dy: -8, rx: 14, ry: 11, rot: 0.15 },
        { dx: 6, dy: -6, rx: 11, ry: 9, rot: -0.2 }
    ];
    ctx.fillStyle = cBase;
    lobes.forEach(l => {
        ctx.beginPath();
        ctx.ellipse(l.dx, l.dy, l.rx, l.ry, l.rot, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.fillStyle = cMid;
    ctx.beginPath();
    ctx.ellipse(-3, -3, 12, 9, -0.1, 0, Math.PI * 2);
    ctx.ellipse(5, -2, 10, 8, 0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = cLight;
    ctx.beginPath();
    ctx.ellipse(-4, -6, 7, 5, -0.2, 0, Math.PI * 2);
    ctx.ellipse(3, -5, 6, 4, 0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function drawHouse(x, y, w, h, side, seed) {
    ctx.save();
    ctx.translate(x, y);

    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.4)";
    ctx.shadowBlur = 14;
    ctx.fillRect(-w / 2 + 10, -h / 2 + 12, w, h);
    ctx.restore();

    if (currentBiome === "NEON") {
        ctx.fillStyle = "#161b33";
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeStyle = seed % 2 === 0 ? "#00f5d4" : "#ff2a85";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        const winCols = Math.max(2, Math.floor((w - 14) / 14));
        const winRows = Math.max(2, Math.floor((h - 14) / 14));
        for (let r = 0; r < winRows; r++) {
            for (let c = 0; c < winCols; c++) {
                if ((r + c + seed) % 3 !== 0) {
                    ctx.fillStyle = (r + seed) % 2 === 0 ? "#4cc9f0" : "#ffd166";
                    const wx = -w / 2 + 8 + c * ((w - 16) / Math.max(1, winCols - 1));
                    const wy = -h / 2 + 8 + r * ((h - 16) / Math.max(1, winRows - 1));
                    ctx.fillRect(wx - 3, wy - 3, 6, 6);
                }
            }
        }
        ctx.restore();
        return;
    }

    const wallColors = ["#d5dbdb", "#f5cba7", "#d7bde2", "#aed6f1", "#fad7a0", "#c8e6c9"];
    const roofColors = ["#922b21", "#2e4053", "#7d6608", "#1f618d", "#6e2c00", "#1b5e20"];
    const colorIdx = (seed * 3 + (side === "right" ? 1 : 0)) % wallColors.length;
    const roofIdx = (seed * 7 + (side === "right" ? 2 : 0)) % roofColors.length;
    const wallCol = wallColors[colorIdx];
    const roofCol = roofColors[roofIdx];

    ctx.fillStyle = wallCol;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(-w / 2, -h / 2, w, h);

    const padX = Math.min(11, w * 0.12);
    const padY = Math.min(10, h * 0.14);
    ctx.fillStyle = roofCol;
    ctx.fillRect(-w / 2 + padX, -h / 2 + padY, w - padX * 2, h - padY * 2);

    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (w >= h) {
        ctx.moveTo(-w / 2 + padX, 0);
        ctx.lineTo(w / 2 - padX, 0);
    } else {
        ctx.moveTo(0, -h / 2 + padY);
        ctx.lineTo(0, h / 2 - padY);
    }
    ctx.stroke();

    const roadFacingEdgeX = side === "left" ? (w / 2 - 7) : (-w / 2 + 2);
    const winCount = Math.max(2, Math.floor(h / 24));
    const litWindows = visualAmbient > 0.35 || weatherSystem.type === "RAIN";
    for (let i = 0; i < winCount; i++) {
        const wy = -h / 2 + 12 + i * ((h - 24) / Math.max(1, winCount - 1));
        ctx.fillStyle = litWindows ? "#ffe082" : "#5d6d7e";
        ctx.fillRect(roadFacingEdgeX, wy - 3, 5, 6);
    }

    if (currentBiome === "WINTER") {
        ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
        ctx.fillRect(-w / 2 + padX + 2, -h / 2 + padY + 2, w - (padX + 2) * 2, h - (padY + 2) * 2);
    }

    ctx.restore();
}

function rectsOverlap(a, b, margin = 6) {
    return (
        a.x - margin < b.x + b.w + margin &&
        a.x + a.w + margin > b.x - margin &&
        a.y - margin < b.y + b.h + margin &&
        a.y + a.h + margin > b.y - margin
    );
}

function pointInsideRect(px, py, rect, pad = 16) {
    return (
        px >= rect.x - pad &&
        px <= rect.x + rect.w + pad &&
        py >= rect.y - pad &&
        py <= rect.y + rect.h + pad
    );
}

function drawCitySidewalksAndPeople(b, borderW) {
    if (currentBiome !== "CITY") return;
    const isMobile = window.innerWidth < 768;
    const swWidth = isMobile ? 16 : 34;
    const leftSwX = b.start - borderW - swWidth;
    const rightSwX = b.start + b.width + borderW;

    ctx.save();
    ctx.fillStyle = "#b0bec5";
    ctx.fillRect(leftSwX, -500, swWidth, canvas.height + 600);
    ctx.fillRect(rightSwX, -500, swWidth, canvas.height + 600);

    ctx.fillStyle = "#78909c";
    ctx.fillRect(leftSwX + swWidth - 3, -500, 3, canvas.height + 600);
    ctx.fillRect(rightSwX, -500, 3, canvas.height + 600);

    const tileStep = isMobile ? 28 : 44;
    const startY = ((roadOffset % tileStep) + tileStep) % tileStep - tileStep;
    ctx.strokeStyle = "rgba(55, 71, 79, 0.32)";
    ctx.lineWidth = 1.5;
    for (let y = startY; y < canvas.height + tileStep; y += tileStep) {
        ctx.beginPath();
        ctx.moveTo(leftSwX, y);
        ctx.lineTo(leftSwX + swWidth, y);
        ctx.moveTo(rightSwX, y);
        ctx.lineTo(rightSwX + swWidth, y);
        ctx.stroke();
    }

    const personSpacing = isMobile ? 170 : 210;
    const personStartY = ((roadOffset * 1.12 % personSpacing) + personSpacing) % personSpacing - personSpacing;
    const jacketColors = ["#e74c3c", "#3498db", "#f1c40f", "#9b59b6", "#1abc9c", "#e67e22"];
    const pScale = isMobile ? 0.72 : 1.0;

    for (let y = personStartY; y < canvas.height + personSpacing; y += personSpacing) {
        const slot = Math.abs(Math.round((y - roadOffset * 1.12) / personSpacing));

        const lx = leftSwX + swWidth * 0.5 + Math.sin(slot * 1.9 + roadOffset * 0.02) * (swWidth * 0.16);
        const lCol = jacketColors[slot % jacketColors.length];
        const lSwing = Math.sin(roadOffset * 0.08 + slot) * 2.5 * pScale;

        ctx.fillStyle = "rgba(0,0,0,0.25)";
        ctx.beginPath(); ctx.ellipse(lx + 2, y + 3, 5 * pScale, 7 * pScale, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = lCol;
        ctx.beginPath(); ctx.ellipse(lx, y + lSwing, 5.5 * pScale, 4.2 * pScale, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffe0b2";
        ctx.beginPath(); ctx.arc(lx, y - lSwing, 3.2 * pScale, 0, Math.PI * 2); ctx.fill();

        const rx = rightSwX + swWidth * 0.5 + Math.cos(slot * 2.3 + roadOffset * 0.02) * (swWidth * 0.16);
        const rCol = jacketColors[(slot + 2) % jacketColors.length];
        const rSwing = Math.cos(roadOffset * 0.08 + slot) * 2.5 * pScale;

        ctx.fillStyle = "rgba(0,0,0,0.25)";
        ctx.beginPath(); ctx.ellipse(rx + 2, y + 3, 5 * pScale, 7 * pScale, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = rCol;
        ctx.beginPath(); ctx.ellipse(rx, y + rSwing, 5.5 * pScale, 4.2 * pScale, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffe0b2";
        ctx.beginPath(); ctx.arc(rx, y - rSwing, 3.2 * pScale, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();
}

function drawRoadsideProps(b, borderW) {
    const isMobile = window.innerWidth < 768;
    const sidewalkPad = currentBiome === "CITY" ? (isMobile ? 16 : 34) : 0;

    drawCitySidewalksAndPeople(b, borderW);

    const postW = isMobile ? 6 : 10;
    const postH = isMobile ? 14 : 22;
    const postSpacing = isMobile ? 140 : 175;
    const postStartY = ((roadOffset % postSpacing) + postSpacing) % postSpacing - postSpacing;
    const postOffset = borderW + sidewalkPad + (isMobile ? 7 : 12);

    ctx.save();
    for (let y = postStartY; y < canvas.height + postSpacing; y += postSpacing) {
        const leftX = b.start - postOffset - postW / 2;
        const rightX = b.start + b.width + postOffset - postW / 2;

        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.fillRect(leftX + 3, y + 3, postW, postH);
        ctx.fillRect(rightX + 3, y + 3, postW, postH);

        ctx.fillStyle = "#ecf0f1";
        ctx.fillRect(leftX, y, postW, postH);
        ctx.fillRect(rightX, y, postW, postH);

        ctx.fillStyle = "#f1c40f";
        ctx.fillRect(leftX + 1.5, y + 2, postW - 3, postH * 0.24);
        ctx.fillStyle = "#e74c3c";
        ctx.fillRect(rightX + 1.5, y + 2, postW - 3, postH * 0.24);
    }

    const lampSpacing = isMobile ? 380 : 460;
    const lampStartY = ((roadOffset % lampSpacing) + lampSpacing) % lampSpacing - lampSpacing;
    const lampOffset = borderW + sidewalkPad + (isMobile ? 16 : 30);
    const poleW = isMobile ? 4 : 7;
    const poleH = isMobile ? 18 : 30;
    const hasLightGlow = visualAmbient > 0.2 || weatherSystem.type === "RAIN" || weatherSystem.type === "FOG";

    for (let y = lampStartY; y < canvas.height + lampSpacing; y += lampSpacing) {
        const leftLampX = b.start - lampOffset;
        const rightLampX = b.start + b.width + lampOffset;

        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.fillRect(leftLampX - poleW / 2 + 4, y - poleH / 2 + 4, poleW, poleH);
        ctx.fillRect(rightLampX - poleW / 2 + 4, y - poleH / 2 + 4, poleW, poleH);

        ctx.fillStyle = "#34495e";
        ctx.fillRect(leftLampX - poleW / 2, y - poleH / 2, poleW, poleH);
        ctx.fillRect(rightLampX - poleW / 2, y - poleH / 2, poleW, poleH);

        ctx.fillStyle = hasLightGlow ? "#fff59d" : "#bdc3c7";
        ctx.beginPath();
        ctx.arc(leftLampX + (isMobile ? 8 : 14), y, isMobile ? 3.5 : 5.5, 0, Math.PI * 2);
        ctx.arc(rightLampX - (isMobile ? 8 : 14), y, isMobile ? 3.5 : 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (hasLightGlow) {
            const glowR = isMobile ? 45 : 80;
            const glowAlpha = Math.min(0.42, 0.14 + visualAmbient * 0.32);
            [
                { gx: leftLampX + (isMobile ? 12 : 20), gy: y + 8 },
                { gx: rightLampX - (isMobile ? 12 : 20), gy: y + 8 }
            ].forEach(pt => {
                const grad = ctx.createRadialGradient(pt.gx, pt.gy, 2, pt.gx, pt.gy, glowR);
                grad.addColorStop(0, `rgba(255, 236, 153, ${glowAlpha})`);
                grad.addColorStop(1, "rgba(255, 236, 153, 0)");
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(pt.gx, pt.gy, glowR, 0, Math.PI * 2);
                ctx.fill();
            });
        }
    }

    const leftEdge = b.start - borderW - sidewalkPad;
    const rightEdge = b.start + b.width + borderW + sidewalkPad;
    const leftSpace = leftEdge;
    const rightSpace = canvas.width - rightEdge;

    let houseSpacing;
    if (currentBiome === "CITY") {
        houseSpacing = isMobile ? 136 : 162;
    } else if (currentBiome === "NEON") {
        houseSpacing = isMobile ? 320 : 380;
    } else {
        houseSpacing = isMobile ? 480 : 580;
    }

    const houseStartY = ((roadOffset % houseSpacing) + houseSpacing) % houseSpacing - houseSpacing;
    const minSpaceForHouse = isMobile ? 48 : 105;
    const placedHouses = [];

    const tryPlaceHouse = (hx, hy, hw, hh, side, seed) => {
        const rect = { x: hx - hw / 2, y: hy - hh / 2, w: hw, h: hh };
        if (placedHouses.some(existing => rectsOverlap(rect, existing, 8))) {
            return;
        }
        placedHouses.push(rect);
        drawHouse(hx, hy, hw, hh, side, seed);
    };

    if (leftSpace >= minSpaceForHouse || rightSpace >= minSpaceForHouse) {
        for (let y = houseStartY; y < canvas.height + houseSpacing; y += houseSpacing) {
            const worldSlot = Math.round((y - roadOffset) / houseSpacing);
            const seed = Math.abs(worldSlot);
            const cityWidthBoost = currentBiome === "CITY" ? 1.32 : 1.0;
            const rawHw = (isMobile ? 48 : Math.min(148, Math.max(84, Math.min(leftSpace, rightSpace) * 0.54))) * cityWidthBoost;
            const hh = Math.min(isMobile ? 54 : 104, houseSpacing * 0.80);
            const scale = isMobile ? 0.85 : 1.0;

            if (leftSpace >= minSpaceForHouse) {
                const hw = Math.min(rawHw, Math.max(44, leftSpace * 0.86)) * scale;
                const hx = Math.max(hw * 0.52, leftEdge - hw * 0.52 - 6);
                tryPlaceHouse(hx, y, hw, hh * scale, "left", seed + 1);
            }
            if (rightSpace >= minSpaceForHouse) {
                const hw = Math.min(rawHw, Math.max(44, rightSpace * 0.86)) * scale;
                const hx = Math.min(canvas.width - hw * 0.52, rightEdge + hw * 0.52 + 6);
                tryPlaceHouse(hx, y, hw, hh * scale, "right", seed + 4);
            }

            if (currentBiome === "CITY" || currentBiome === "NEON") {
                const row2Hw = (isMobile ? 42 : 112) * scale;
                const row2Hh = hh * 0.84 * scale;
                const row2Y = y + houseSpacing * 0.5;
                if (leftSpace > row2Hw * 1.9 + 24) {
                    const deepLeftX = Math.max(row2Hw * 0.5 + 4, leftEdge - row2Hw * 1.65 - 18);
                    tryPlaceHouse(deepLeftX, row2Y, row2Hw, row2Hh, "left", seed + 9);
                }
                if (rightSpace > row2Hw * 1.9 + 24) {
                    const deepRightX = Math.min(canvas.width - row2Hw * 0.5 - 4, rightEdge + row2Hw * 1.65 + 18);
                    tryPlaceHouse(deepRightX, row2Y, row2Hw, row2Hh, "right", seed + 13);
                }
            }
        }
    }

    const treeSpacing = isMobile ? 190 : 220;
    const treeStartY = ((roadOffset % treeSpacing) + treeSpacing) % treeSpacing - treeSpacing;
    const minSpaceForTree = isMobile ? 22 : 48;

    const tryPlaceTree = (tx, ty, tScale, tSeed) => {
        const hitPad = 24 * tScale;
        if (placedHouses.some(hRect => pointInsideRect(tx, ty, hRect, hitPad))) {
            return;
        }
        drawNaturalTree(tx, ty, tScale, tSeed);
    };

    if (leftSpace >= minSpaceForTree || rightSpace >= minSpaceForTree) {
        const treeScale = isMobile ? 0.65 : 0.95;
        const treeDistFromRoad = isMobile ? 14 : 26;

        for (let y = treeStartY; y < canvas.height + treeSpacing; y += treeSpacing) {
            const worldSlot = Math.round((y - roadOffset) / treeSpacing);
            const seed = Math.abs(worldSlot);

            if (leftSpace >= minSpaceForTree) {
                const tx = Math.max(16, leftEdge - treeDistFromRoad);
                tryPlaceTree(tx, y, treeScale, seed + 3);
            }
            if (rightSpace >= minSpaceForTree) {
                const tx = Math.min(canvas.width - 16, rightEdge + treeDistFromRoad);
                tryPlaceTree(tx, y, treeScale, seed + 7);
            }

            if (currentBiome !== "CITY" && currentBiome !== "NEON") {
                const depthStep = isMobile ? 48 : 85;
                for (let d = 1; d <= 3; d++) {
                    const offsetD = treeDistFromRoad + d * depthStep;
                    const dScale = treeScale * Math.max(0.68, 1 - d * 0.08);
                    if (leftSpace > offsetD + 16) {
                        tryPlaceTree(
                            leftEdge - offsetD,
                            y + (d % 2 === 0 ? 45 : -35),
                            dScale,
                            seed + d * 11 + 2
                        );
                    }
                    if (rightSpace > offsetD + 16) {
                        tryPlaceTree(
                            rightEdge + offsetD,
                            y + (d % 2 === 1 ? 50 : -30),
                            dScale,
                            seed + d * 17 + 5
                        );
                    }
                }
            }
        }
    }

    ctx.restore();
}

function drawBusLanesOverlay(b) {
    const laneW = b.width / LANES;
    const leftBusX = b.start;
    const rightBusX = b.start + laneW * 5;
    const lineW = window.innerWidth < 768 ? 3 : 5;
    const spacing = 420;
    const startY = ((roadOffset % spacing) + spacing) % spacing - spacing;
    const fontSize = Math.max(12, Math.min(24, Math.floor(laneW * 0.22)));

    ctx.save();
    ctx.fillStyle = "rgba(243, 156, 18, 0.14)";
    ctx.fillRect(leftBusX, -500, laneW, canvas.height + 600);
    ctx.fillRect(rightBusX, -500, laneW, canvas.height + 600);

    ctx.strokeStyle = "#f39c12";
    ctx.lineWidth = lineW;
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(leftBusX + laneW, -500);
    ctx.lineTo(leftBusX + laneW, canvas.height + 600);
    ctx.moveTo(rightBusX, -500);
    ctx.lineTo(rightBusX, canvas.height + 600);
    ctx.stroke();

    ctx.font = `900 ${fontSize}px 'Arial Black', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(241, 196, 15, 0.36)";

    for (let y = startY; y < canvas.height + spacing; y += spacing) {
        ctx.fillText("BUS", leftBusX + laneW / 2, y);
        ctx.fillText("BUS", rightBusX + laneW / 2, y);
    }
    ctx.restore();
}
