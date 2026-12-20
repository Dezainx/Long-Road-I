// Завантаження зображень. Шляхи відповідають початковій грі.

let images = {};

allCars.forEach(c => { images[c.src] = new Image(); images[c.src].src = c.src; });
enemyCarFiles.forEach(src => { if(!images[src]) { images[src] = new Image(); images[src].src = src; } });

const lampImage = new Image();
lampImage.src = "Lamp.png";
