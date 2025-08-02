const fakeNames = [
  "NoMercyX47", "AliSniperYT", "XxKillerBoyxX", "Shaami_Pro", "JaguarBhai",
  "PakLegend77", "GhostWasi", "PahariPlayer", "SniperQueen", "HellBoy321",
  "ThunderFist", "BabaOP", "SilentHunter", "DangerZone", "RdxPro",
  "Kakarot_UC", "BoomHeadYT", "PubgDaku", "ToxicRider", "Sharpshooter93",
  "XenoBhai", "Hunter_Mind", "Desi_Bullet", "WolfKing98", "FireFreak",
  "DraculaZone", "PsychoShot", "BulletRain", "PindiBoss", "Tandoor_Master",
  "UC_Jugaar", "HackerDudeX", "KarachiHunter", "PunjabiSniper", "ZoneBreaker",
  "ShadowGhost", "SkyShotKill", "RedLineViper", "MehfilPro", "LagDestroyer",
  "BoomGrenade", "ReloadX", "MiramarTiger", "PakistanKiShaan", "UC_Fighter",
  "PUBG_Joker", "PlayerUnknowned", "SquadCrusher", "CrateWala", "HelmetHunter",
  "GrozaOP", "HBD_Boy", "SecretBullet", "CrateSnatcher", "LastCircleLord",
  "CampingGod", "BuggyBlast", "FakeBotYT", "HajiPlayer", "EmoteSpammer"
];

let selectedUC = 0;
let retryCount = 0;
const maxRetries = 3;

function selectUC(amount) {
  selectedUC = amount;
  logToConsole(`Selected UC Package: ${amount} UC`);
}

function getRandomName() {
  return fakeNames[Math.floor(Math.random() * fakeNames.length)];
}

document.getElementById("pubgId").addEventListener("input", () => {
  document.getElementById("playerNameDisplay").textContent = "Player: " + getRandomName();
});

function startCarding() {
  const id = document.getElementById("pubgId").value;
  if (!id || selectedUC === 0) {
    alert("Enter valid PUBG ID and select UC package");
    return;
  }

  disableAll();
  document.title = "Injecting UC...";
  logToConsole(`Connecting to PUBG server for ID ${id}...`);
  fakeCardingLogs(id);
}

function fakeCardingLogs(id) {
  const logs = [
    `Server Region: ${document.getElementById("serverSelect").value}`,
    "Establishing secure tunnel...",
    "Injecting exploit_v2 engine...",
    `Target UC Package: ${selectedUC}`,
    "Bypassing firewall...",
    "Attempting UC injection...",
    "Verifying checksum...",
    "Contacting dark web vendor...",
    "Injecting payload...",
    "Writing UC to account...",
    "✅ UC Sent Successfully",
    `Final Balance: ${selectedUC} UC`,
    `Fake Email Linked: uc_hacked@protonmail.com`,
    "Region: Asia",
    "Followers: 231",
    "Following: 109",
    "Likes: 87",
    "Process Complete ✅"
  ];

  let i = 0;
  const logInterval = setInterval(() => {
    if (i < logs.length) {
      logToConsole(logs[i]);
      i++;
    } else {
      clearInterval(logInterval);
      cooldownStart();
    }
  }, 800);
}

function cooldownStart() {
  retryCount++;
  if (retryCount >= maxRetries) {
    showRetry("Max attempts reached. Please try again later.");
    return;
  }

  let seconds = 30;
  document.getElementById("cooldownTimer").style.display = "block";
  const timerDisplay = document.getElementById("timer");

  const cooldown = setInterval(() => {
    timerDisplay.textContent = seconds;
    seconds--;
    if (seconds < 0) {
      clearInterval(cooldown);
      document.getElementById("cooldownTimer").style.display = "none";
      enableAll();
    }
  }, 1000);
}

function showRetry(message) {
  logToConsole(`❌ ${message}`);
  document.getElementById("retryBtn").style.display = "block";
}

function retryCarding() {
  document.getElementById("retryBtn").style.display = "none";
  document.getElementById("consoleLogs").textContent = "";
  startCarding();
}

function logToConsole(text) {
  const logBox = document.getElementById("consoleLogs");
  logBox.textContent += `> ${text}\n`;
  logBox.scrollTop = logBox.scrollHeight;
}

function disableAll() {
  document.getElementById("startBtn").disabled = true;
  document.querySelectorAll("input, select, .uc-btn").forEach(el => el.disabled = true);
}

function enableAll() {
  document.getElementById("startBtn").disabled = false;
  document.querySelectorAll("input, select, .uc-btn").forEach(el => el.disabled = false);
}
