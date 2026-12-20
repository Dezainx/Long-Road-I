// Постійні параметри: автомобілі, тюнінг, рівні складності та оточення.

const DEBUG_HITBOXES = false;
const KMH_TO_SPEED = 0.31;
const LANES = 6;

const carSpecs = {
    "1.png": { maxSpKmh: 140, baseAccel: 0.48, decel: 0.16, brake: 0.90, steer: 2.7, desc: "Легкова (Збалансована)" },
    "2.png": { maxSpKmh: 300, baseAccel: 1.15, decel: 0.24, brake: 1.55, steer: 3.8, desc: "Тюнінгована (Рейсинг-спорт)" },
    "3.png": { maxSpKmh: 100, baseAccel: 0.36, decel: 0.12, brake: 0.70, steer: 2.1, desc: "Важкий Пікап (Інерційний)" },
    "4.png": { maxSpKmh: 90,  baseAccel: 0.28, decel: 0.10, brake: 0.58, steer: 1.6, desc: "Вантажівка (Тяжка маса)" },
    "5.png": { maxSpKmh: 120, baseAccel: 0.65, decel: 0.18, brake: 1.10, steer: 3.0, desc: "Кабріолет (Плавний хід)" },
    "6.png": { maxSpKmh: 220, baseAccel: 0.78, decel: 0.20, brake: 1.10, steer: 2.5, desc: "Спорт Пікап (Потужний)" },
    "7.png": { maxSpKmh: 90,  baseAccel: 0.34, decel: 0.12, brake: 0.65, steer: 1.8, desc: "Автобус (Автоматична коробка)" }
};

const tuningConfigs = {
    engine: [
        { cost: 0,   bonusSpeed: 0,   bonusAccel: 0 },
        { cost: 120, bonusSpeed: 15,  bonusAccel: 0.18 },
        { cost: 250, bonusSpeed: 30,  bonusAccel: 0.35 },
        { cost: 450, bonusSpeed: 50,  bonusAccel: 0.58 }
    ],
    handling: [
        { cost: 0,   bonusTurn: 0,   gripFact: 1.0 },
        { cost: 100, bonusTurn: 0.5, gripFact: 0.85 },
        { cost: 200, bonusTurn: 1.0, gripFact: 0.70 },
        { cost: 400, bonusTurn: 1.6, gripFact: 0.50 }
    ]
};

const diffConfigs = {
    EASY: { lives: 3, timeSeconds: 300, name: "ЛЕГКИЙ" },
    MEDIUM: { lives: 2, timeSeconds: 1200, name: "СЕРЕДНІЙ" },
    HARD: { lives: 0, timeSeconds: null, name: "ХАРДКОР" }
};

const allCars = [{src: "2.png", mul: 1.0}, {src: "1.png", mul: 1.0}, {src: "3.png", mul: 1.0}, {src: "4.png", mul: 1.0}, {src: "5.png", mul: 1.0}, {src: "6.png", mul: 1.0}, {src: "7.png", mul: 1.0}];
const enemyCarFiles = ["1.png", "2.png", "3.png", "4.png", "5.png", "6.png", "7.png"];

const allAvailableBiomes = ["DAY", "CITY", "WINTER", "DESERT", "AUTUMN", "NEON"];

const allAvailableTimes = ["LIGHT", "MORNING", "EVENING", "DARK"];

const allAvailableWeathers = ["CLEAR", "RAIN", "SNOW", "FOG"];

const biomeData = {
    DAY: { name: "МАГІСТРАЛЬ", grass: [39, 174, 96], road: [44, 62, 80], lines: [236, 240, 241] },
    CITY: { name: "МІСТО", grass: [95, 106, 115], road: [42, 46, 52], lines: [241, 244, 248] },
    WINTER: { name: "ЗИМА", grass: [236, 239, 241], road: [69, 90, 100], lines: [255, 255, 255] },
    DESERT: { name: "ПУСТЕЛЯ", grass: [230, 186, 115], road: [87, 84, 76], lines: [241, 196, 15] },
    AUTUMN: { name: "ОСІННІЙ ЛІС", grass: [192, 96, 32], road: [55, 50, 45], lines: [230, 200, 150] },
    NEON: { name: "НЕОН-СІТІ", grass: [20, 10, 35], road: [25, 25, 35], lines: [0, 255, 200] }
};

const ambientData = { 
    LIGHT: { name: "ДЕНЬ", value: 0 }, 
    MORNING: { name: "РАНОК", value: 0.35 },
    EVENING: { name: "ВЕЧІР", value: 0.55 },
    DARK: { name: "НІЧ", value: 0.85 } 
};
