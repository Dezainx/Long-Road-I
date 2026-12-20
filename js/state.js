// Спільний стан гри, Canvas і збережені дані localStorage.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let money = parseInt(localStorage.getItem("racing_money")) || 0;
let bestScore = parseInt(localStorage.getItem("racing_best")) || 0;
let ownedCars = JSON.parse(localStorage.getItem("racing_owned")) || ["1.png"];
let currentCar = localStorage.getItem("racing_selected") || "1.png";

let tuningEngine = parseInt(localStorage.getItem("tune_engine")) || 0;
let tuningHandling = parseInt(localStorage.getItem("tune_handling")) || 0;
let lightTheme = localStorage.getItem("light_theme") === "true";
let gearboxMode = localStorage.getItem("gearbox_mode") || "AUTO";
let currentLang = localStorage.getItem("game_lang") || "uk";

let selectedDifficulties = ["EASY"];
let activeDiffSequence = [];
let currentSeqIndex = 0;
let currentDiffKey = "EASY";

let currentLives = 3;
let timerSeconds = 300;
let lastTimeUpdate = 0;
let invulnerableTimer = 0;
let currentGear = 1;

let running = false, score = 0, coinsCollected = 0, speed = 4.0, roadOffset = 0;
let carSize = { w: 150, h: 300 };
let playerX = 0, playerVX = 0;
const keys = {};

let indicatorLeft = false, indicatorRight = false, hazardLights = false, indicatorTimer = 0;
let isHorning = false;
let isBraking = false;

let selectedBiomes = []; 

let selectedTimes = [];

let selectedWeathers = [];

let currentParticles = []; 
const weatherSystem = {
    type: "CLEAR", 
    intensity: 0,
    targetIntensity: 0,
    timerToChange: 1200
};

let currentBiome = "DAY";
let currentAmbientMode = "LIGHT"; 
let lastBiomeType = "", lastTimeType = "", lastWeatherType = "";

let visualGrass = [...biomeData.DAY.grass];
let visualRoad = [...biomeData.DAY.road];
let visualLines = [...biomeData.DAY.lines];
let visualAmbient = ambientData.LIGHT.value;

let enemies = [], coins = [], centerLamps = [];
let lampSpawnCooldown = 0;
