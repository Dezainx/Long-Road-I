// Спідометр, тахометр та передача.

function initSpeedometerTicks() {
    const ticksGroup = document.getElementById("speedo-ticks");
    if (!ticksGroup) return;
    ticksGroup.innerHTML = "";
    const totalTicks = 24;
    for (let i = 0; i <= totalTicks; i++) {
        const ratio = i / totalTicks;
        const angle = -125 + ratio * 250;
        const isMajor = i % 4 === 0;
        const y1 = isMajor ? 12 : 15;
        const y2 = 20;
        const strokeCol = ratio > 0.78 ? "#e74c3c" : (ratio > 0.55 ? "#f1c40f" : "rgba(255,255,255,0.65)");
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", "60");
        line.setAttribute("y1", String(y1));
        line.setAttribute("x2", "60");
        line.setAttribute("y2", String(y2));
        line.setAttribute("stroke", strokeCol);
        line.setAttribute("stroke-width", isMajor ? "2.4" : "1.2");
        line.setAttribute("transform", `rotate(${angle} 60 54)`);
        ticksGroup.appendChild(line);
    }
}

function refreshInstruments(currentKmh, maxAllowedKmh, gearNum, isGasPressed) {
    const valSpan = document.getElementById("speedo-val");
    const arcEl = document.getElementById("speedo-arc");
    const needleEl = document.getElementById("speedo-needle");
    const rpmFill = document.getElementById("rpm-bar-fill");
    const rpmVal = document.getElementById("rpm-val");
    const gearModeEl = document.getElementById("gear-mode-label");
    
    let rounded = Math.round(currentKmh);
    valSpan.innerText = rounded;
    
    let ratio = Math.min(Math.max(currentKmh / Math.max(maxAllowedKmh, 1), 0), 1.0);
    
    const totalArc = 235;
    arcEl.style.strokeDashoffset = totalArc - ratio * totalArc;

    const needleAngle = -125 + ratio * 250;
    needleEl.setAttribute("transform", `rotate(${needleAngle} 60 54)`);
    
    if (ratio < 0.55) {
        valSpan.style.color = "#2ecc71";
        valSpan.style.textShadow = "0 0 12px rgba(46,204,113,0.45)";
    } else if (ratio < 0.82) {
        valSpan.style.color = "#f1c40f";
        valSpan.style.textShadow = "0 0 12px rgba(241,196,15,0.45)";
    } else {
        valSpan.style.color = "#ff4757";
        valSpan.style.textShadow = "0 0 14px rgba(255,71,87,0.6)";
    }

    const gearSliceMax = Math.max(maxAllowedKmh / 5, 1);
    const inGearRatio = (currentCar === "7.png" || gearboxMode === "AUTO")
        ? ratio
        : Math.min(Math.max(((currentKmh % gearSliceMax) / gearSliceMax) * 0.72 + (isGasPressed ? 0.24 : 0.08), 0.14), 1.0);
    const rpmThousands = (1.0 + inGearRatio * 6.5).toFixed(1);
    rpmVal.innerText = `${rpmThousands}k`;
    rpmFill.style.height = `${Math.round(inGearRatio * 100)}%`;

    ["1", "2", "3", "4", "5", "N"].forEach(g => {
        const cell = document.getElementById(`gear-cell-${g}`);
        if (cell) cell.classList.remove("active");
    });

    if (currentCar === "7.png") {
        gearModeEl.innerText = "AUTO 🚌";
        const activeBusGear = Math.min(5, Math.max(1, gearNum));
        document.getElementById(`gear-cell-${activeBusGear}`).classList.add("active");
    } else {
        gearModeEl.innerText = gearboxMode;
        if (rounded === 0) {
            document.getElementById("gear-cell-N").classList.add("active");
        } else {
            document.getElementById(`gear-cell-${gearNum}`).classList.add("active");
        }
    }
}
