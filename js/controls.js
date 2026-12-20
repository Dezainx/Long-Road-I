// Клавіатура та сенсорне керування.

function setupMobileControls() {
    const attachTouch = (id, key) => {
        const el = document.getElementById(id);
        el.addEventListener("touchstart", (e) => { e.preventDefault(); keys[key] = true; if(key==='KeyH'){isHorning=true; document.getElementById("horn-hud").style.display="inline-block";} });
        el.addEventListener("touchend", (e) => { e.preventDefault(); keys[key] = false; if(key==='KeyH'){isHorning=false; document.getElementById("horn-hud").style.display="none";} });
    };
    attachTouch("m-left", "KeyA"); attachTouch("m-right", "KeyD");
    attachTouch("m-gas", "KeyW"); attachTouch("m-brake", "KeyS"); attachTouch("m-horn", "KeyH");
}

window.addEventListener("keydown", e => {
    if (!keys[e.code]) {
        if (running) {
            if (e.code === "KeyZ") { indicatorLeft = !indicatorLeft; if(indicatorLeft) { indicatorRight = false; hazardLights = false; } }
            if (e.code === "KeyC") { indicatorRight = !indicatorRight; if(indicatorRight) { indicatorLeft = false; hazardLights = false; } }
            if (e.code === "KeyX") { hazardLights = !hazardLights; if(hazardLights) { indicatorLeft = false; indicatorRight = false; } }
            
            if (currentCar !== "7.png" && gearboxMode === "MAN") {
                if (e.code === "KeyE") { currentGear = Math.min(currentGear + 1, 5); }
                if (e.code === "KeyQ") { currentGear = Math.max(currentGear - 1, 1); }
            }
            if (e.code === "KeyH") { isHorning = true; document.getElementById("horn-hud").style.display = "block"; }
        }
    }
    keys[e.code] = true;
});

window.addEventListener("keyup", e => {
    keys[e.code] = false;
    if (e.code === "KeyH") { isHorning = false; document.getElementById("horn-hud").style.display = "none"; }
});
