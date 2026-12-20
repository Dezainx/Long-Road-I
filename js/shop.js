// Промокоди, купівля тюнінгу й відкриття кейсів.

function applyPromoCode() {
    const input = document.getElementById("promo-input");
    const msg = document.getElementById("promo-msg");
    const code = input.value.trim().toUpperCase();
    const tr = t();
    
    if (code === "ВСЕ") {
        allCars.forEach(c => {
            if (!ownedCars.includes(c.src)) ownedCars.push(c.src);
        });
        tuningEngine = 3;
        tuningHandling = 3;
        money += 10000;
        msg.style.color = "#2ecc71";
        msg.innerText = tr.promoAll;
        updateUI();
    } else if (code === "GIANT2026") {
        money += 500;
        msg.style.color = "#2ecc71";
        msg.innerText = tr.promo500;
        updateUI();
    } else if (code === "SPEED") {
        money += 200;
        msg.style.color = "#2ecc71";
        msg.innerText = tr.promo200;
        updateUI();
    } else {
        msg.style.color = "#e74c3c";
        msg.innerText = tr.promoErr;
    }
    input.value = "";
}

function buyTuning(type) {
    if(type === 'engine' && tuningEngine < 3) {
        const cost = tuningConfigs.engine[tuningEngine+1].cost;
        if(money >= cost) { money -= cost; tuningEngine++; updateUI(); }
    } else if(type === 'handling' && tuningHandling < 3) {
        const cost = tuningConfigs.handling[tuningHandling+1].cost;
        if(money >= cost) { money -= cost; tuningHandling++; updateUI(); }
    }
}

function openCase() {
    if (money < 100) return;
    money -= 100;
    const randomCar = allCars[Math.floor(Math.random() * allCars.length)];
    if (!ownedCars.includes(randomCar.src)) ownedCars.push(randomCar.src);
    updateUI();
}
