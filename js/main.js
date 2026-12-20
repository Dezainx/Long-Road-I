// Єдина точка запуску після завантаження всіх класичних скриптів.

if (lightTheme) document.getElementById("menu").classList.add("light-theme");

initSpeedometerTicks();

window.onresize = resize; resize();

setupMobileControls();

updateUI();
loop();
