const $ = (selector) => document.querySelector(selector);
const STARTING_PURSE = 125;

let players = [
  { name: "Virat Kohli", initials: "VK", role: "BATTER · INDIA", meta: "Right-hand bat · Top order", base: 2 },
  { name: "Rohit Sharma", initials: "RS", role: "BATTER · INDIA", meta: "Right-hand bat · Opener", base: 2 },
  { name: "Jasprit Bumrah", initials: "JB", role: "BOWLER · INDIA", meta: "Right-arm fast · Death specialist", base: 2 },
  { name: "Hardik Pandya", initials: "HP", role: "ALL-ROUNDER · INDIA", meta: "Right-hand bat · Right-arm fast", base: 2 },
  { name: "Suryakumar Yadav", initials: "SY", role: "BATTER · INDIA", meta: "Right-hand bat · 360-degree batter", base: 2 },
  { name: "KL Rahul", initials: "KR", role: "WICKETKEEPER · INDIA", meta: "Right-hand bat · Opener", base: 2 },
  { name: "Rishabh Pant", initials: "RP", role: "WICKETKEEPER · INDIA", meta: "Left-hand bat · Middle order", base: 2 },
  { name: "Shreyas Iyer", initials: "SI", role: "BATTER · INDIA", meta: "Right-hand bat · Middle order", base: 2 },
  { name: "Ruturaj Gaikwad", initials: "RG", role: "BATTER · INDIA", meta: "Right-hand bat · Opener", base: 1.5 },
  { name: "Sanju Samson", initials: "SS", role: "WICKETKEEPER · INDIA", meta: "Right-hand bat · Top order", base: 1.5 },
  { name: "Shubman Gill", initials: "SG", role: "BATTER · INDIA", meta: "Right-hand bat · Opener", base: 1.5 },
  { name: "Abhishek Sharma", initials: "AS", role: "ALL-ROUNDER · INDIA", meta: "Left-hand bat · Left-arm spin", base: 1.5 },
  { name: "Travis Head", initials: "TH", role: "BATTER · OVERSEAS", meta: "Left-hand bat · Aggressive opener", base: 2 },
  { name: "Phil Salt", initials: "PS", role: "WICKETKEEPER · OVERSEAS", meta: "Right-hand bat · Opener", base: 1.5 },
  { name: "Heinrich Klaasen", initials: "HK", role: "WICKETKEEPER · OVERSEAS", meta: "Right-hand bat · Middle order", base: 2 },
  { name: "Pat Cummins", initials: "PC", role: "BOWLER · OVERSEAS", meta: "Right-arm fast · Pace captain", base: 2 },
  { name: "Rashid Khan", initials: "RK", role: "BOWLER · OVERSEAS", meta: "Right-arm leg spin · All-round value", base: 2 },
  { name: "Mitchell Starc", initials: "MS", role: "BOWLER · OVERSEAS", meta: "Left-arm fast · New-ball specialist", base: 2 },
  { name: "Josh Hazlewood", initials: "JH", role: "BOWLER · OVERSEAS", meta: "Right-arm fast · Accuracy", base: 2 },
  { name: "Marco Jansen", initials: "MJ", role: "ALL-ROUNDER · OVERSEAS", meta: "Left-hand bat · Left-arm fast", base: 1.5 },
  { name: "Cameron Green", initials: "CG", role: "ALL-ROUNDER · OVERSEAS", meta: "Right-hand bat · Right-arm fast", base: 2 },
  { name: "Mitchell Marsh", initials: "MM", role: "ALL-ROUNDER · OVERSEAS", meta: "Right-hand bat · Right-arm medium", base: 1.5 },
  { name: "Aiden Markram", initials: "AM", role: "BATTER · OVERSEAS", meta: "Right-hand bat · Top order", base: 1.5 },
  { name: "Liam Livingstone", initials: "LL", role: "ALL-ROUNDER · OVERSEAS", meta: "Right-hand bat · Spin and power", base: 1.5 },
  { name: "Jos Buttler", initials: "JB", role: "WICKETKEEPER · OVERSEAS", meta: "Right-hand bat · Opener", base: 2 },
  { name: "Nicholas Pooran", initials: "NP", role: "WICKETKEEPER · OVERSEAS", meta: "Left-hand bat · Finisher", base: 2 },
  { name: "Shimron Hetmyer", initials: "SH", role: "BATTER · OVERSEAS", meta: "Left-hand bat · Middle order", base: 1.5 },
  { name: "Romario Shepherd", initials: "RS", role: "ALL-ROUNDER · OVERSEAS", meta: "Right-hand bat · Right-arm fast", base: 1 },
  { name: "Noor Ahmad", initials: "NA", role: "BOWLER · OVERSEAS", meta: "Left-arm wrist spin", base: 1.5 },
  { name: "Wanindu Hasaranga", initials: "WH", role: "ALL-ROUNDER · OVERSEAS", meta: "Right-hand bat · Leg spin", base: 1.5 },
  { name: "Jacob Bethell", initials: "JB", role: "ALL-ROUNDER · OVERSEAS", meta: "Left-hand bat · Slow left-arm", base: 1 },
  { name: "Lhuan-dre Pretorius", initials: "LP", role: "WICKETKEEPER · OVERSEAS", meta: "Left-hand bat · Opener", base: 0.3 },
  { name: "Tilak Varma", initials: "TV", role: "BATTER · INDIA", meta: "Left-hand bat · Middle order", base: 1.5 },
  { name: "Yashasvi Jaiswal", initials: "YJ", role: "BATTER · INDIA", meta: "Left-hand bat · Opener", base: 2 },
  { name: "Dhruv Jurel", initials: "DJ", role: "WICKETKEEPER · INDIA", meta: "Right-hand bat · Middle order", base: 1 },
  { name: "Riyan Parag", initials: "RP", role: "ALL-ROUNDER · INDIA", meta: "Right-hand bat · Leg spin", base: 1.5 },
  { name: "Nitish Kumar Reddy", initials: "NR", role: "ALL-ROUNDER · INDIA", meta: "Right-hand bat · Right-arm medium", base: 1.5 },
  { name: "Harshit Rana", initials: "HR", role: "BOWLER · INDIA", meta: "Right-arm fast · New ball", base: 1 },
  { name: "Mayank Yadav", initials: "MY", role: "BOWLER · INDIA", meta: "Right-arm fast · Express pace", base: 1.5 },
  { name: "Naman Dhir", initials: "ND", role: "ALL-ROUNDER · INDIA", meta: "Right-hand bat · Off spin", base: 1 },
  { name: "Ashutosh Sharma", initials: "AS", role: "BATTER · INDIA", meta: "Right-hand bat · Finisher", base: 1 },
  { name: "Shashank Singh", initials: "SS", role: "ALL-ROUNDER · INDIA", meta: "Right-hand bat · Pace option", base: 1 },
  { name: "Angkrish Raghuvanshi", initials: "AR", role: "BATTER · INDIA", meta: "Right-hand bat · Top order", base: 0.5 },
  { name: "Sai Sudharsan", initials: "SS", role: "BATTER · INDIA", meta: "Left-hand bat · Top order", base: 1.5 },
  { name: "Priyansh Arya", initials: "PA", role: "BATTER · INDIA", meta: "Left-hand bat · Opener", base: 1 },
  { name: "Vaibhav Sooryavanshi", initials: "VS", role: "BATTER · INDIA", meta: "Left-hand bat · Opener", base: 1 },
  { name: "Ayush Mhatre", initials: "AM", role: "BATTER · INDIA", meta: "Right-hand bat · Opener", base: 1 },
  { name: "Vipraj Nigam", initials: "VN", role: "ALL-ROUNDER · INDIA", meta: "Right-hand bat · Leg spin", base: 0.5 },
  { name: "Digvesh Rathi", initials: "DR", role: "BOWLER · INDIA", meta: "Left-arm wrist spin", base: 0.5 },
  { name: "Suryansh Shedge", initials: "SS", role: "ALL-ROUNDER · INDIA", meta: "Right-hand bat · Pace option", base: 0.5 },
  { name: "Karun Nair", initials: "KN", role: "BATTER · INDIA", meta: "Right-hand bat · Top order", base: 0.5 }
];

async function loadServerPlayers() {
  try {
    const response = await fetch(`${serverUrl}/api/players`);
    if (!response.ok) return;
    const data = await response.json();
    players = data.players.map((player) => ({
      name: player.name,
      initials: player.name.split(" ").map((part) => part[0]).join("").slice(0, 2),
      role: `${player.role} · ${player.nationality}`,
      playerRole: player.role,
      nationality: player.nationality,
      meta: data.poolLabel || "Mixed player pool",
      base: Number(player.basePrice)
    }));
    if (!onlineRoom) {
      currentIndex = 0;
      renderPlayer();
    }
    renderDirectory();
  } catch {
    setRoomStatus("The server player pool is unavailable. Using the local player pool.");
  }
}

function renderDirectory() {
  const list = $("#directoryList");
  if (!list) return;
  const query = ($("#playerSearch")?.value || "").trim().toLowerCase();
  const nation = $("#nationFilter")?.value || "ALL";
  const filtered = players.filter((player) => {
    const nationMatches = nation === "ALL" || player.role.includes(nation);
    return nationMatches && player.name.toLowerCase().includes(query);
  }).slice(0, 80);
  $("#directoryCount").textContent = `${filtered.length}${filtered.length < players.length ? " filtered" : ""} · ${players.length} players`;
  list.innerHTML = filtered.length
    ? filtered.map((player) => `<div class="queue-item"><strong>${player.name}</strong><small>${player.role}</small></div>`).join("")
    : `<div class="queue-item"><strong>No players found</strong><small>Change the search or nation</small></div>`;
}

$("#playerSearch")?.addEventListener("input", renderDirectory);
$("#nationFilter")?.addEventListener("change", renderDirectory);

let currentIndex = 0;
let currentBid = players[0].base;
let purse = STARTING_PURSE;
let squadCount = 0;
let timer = 18;
let timerId;
let hasBid = false;
let isUserHighest = false;
let aiBidTimer;
let lotClosed = false;
let onlineRoom = null;
let wonPlayers = [];
let gameMode = "solo";
let lobbyStage = "mode";
let localAuction = null;
const MIN_SQUAD_SIZE = 18;
const MAX_SQUAD_SIZE = 25;
const MAX_OVERSEAS_PLAYERS = 8;
const AI_ROLE_TARGETS = { BATTER: 6, BOWLER: 6, "ALL-ROUNDER": 4, WICKETKEEPER: 2 };
const teams = {
  MI: { name: "Mumbai Indians", shortName: "Mumbai", badge: "MI" },
  CSK: { name: "Chennai Super Kings", shortName: "Chennai", badge: "CSK" },
  RCB: { name: "Royal Challengers Bengaluru", shortName: "Bengaluru", badge: "RCB" },
  KKR: { name: "Kolkata Knight Riders", shortName: "Kolkata", badge: "KKR" },
  SRH: { name: "Sunrisers Hyderabad", shortName: "Hyderabad", badge: "SRH" },
  DC: { name: "Delhi Capitals", shortName: "Delhi", badge: "DC" },
  RR: { name: "Rajasthan Royals", shortName: "Rajasthan", badge: "RR" },
  PBKS: { name: "Punjab Kings", shortName: "Punjab", badge: "PBKS" },
  GT: { name: "Gujarat Titans", shortName: "Gujarat", badge: "GT" },
  LSG: { name: "Lucknow Super Giants", shortName: "Lucknow", badge: "LSG" }
};

function renderAuctionLanes() {
  const lanes = $("#auctionLanes");
  if (!lanes) return;
  lanes.innerHTML = Object.entries(teams).map(([id, team]) => `
    <div class="auction-lane" data-team="${id}">
      <span class="team-badge blue">${team.badge}</span>
      <span><b>${team.shortName}</b><small id="lane-${id}">₹${STARTING_PURSE.toFixed(2)} Cr</small></span>
      <i class="ai-tag">TABLE</i>
    </div>
  `).join("");
}

const formatCrore = (value) => `₹${value.toFixed(2)} Cr`;
let audioEnabled = localStorage.getItem("fpl-auction-audio") !== "off";
let audioContext = null;
let speechQueue = [];
let speechInProgress = false;
let speechGeneration = 0;
let lastAnnouncedRoomCode = null;
let lastAnnouncedLotIndex = null;
let lastAnnouncedBidCount = 0;
let lastOnlineAuctionSnapshot = null;

function updateAudioButton() {
  const button = $("#audioToggle");
  if (!button) return;
  button.textContent = audioEnabled ? "🔊 Audio on" : "🔇 Audio off";
  button.setAttribute("aria-pressed", String(audioEnabled));
}

function unlockAuctionAudio() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!audioContext && AudioContextConstructor) audioContext = new AudioContextConstructor();
  if (audioContext?.state === "suspended") {
    audioContext.resume().catch(() => setRoomStatus("Sound playback is unavailable in this browser."));
  }
  if (window.speechSynthesis?.paused) window.speechSynthesis.resume();
}

function playTone(frequency, startAt, duration, volume = 0.1) {
  if (!audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startAt);
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.03);
}

function playAuctionCue(kind) {
  if (!audioEnabled) return;
  unlockAuctionAudio();
  if (!audioContext) return;
  const start = audioContext.currentTime + 0.01;
  const cues = {
    lot: [[660, 0, 0.18], [880, 0.15, 0.24]],
    bid: [[740, 0, 0.12], [990, 0.1, 0.16]],
    sold: [[523, 0, 0.35], [659, 0.08, 0.4], [784, 0.16, 0.48], [1046, 0.28, 0.62]],
    unsold: [[494, 0, 0.24], [392, 0.16, 0.28], [294, 0.33, 0.42]]
  };
  (cues[kind] || []).forEach(([frequency, offset, duration]) => {
    playTone(frequency, start + offset, duration, kind === "sold" ? 0.075 : 0.09);
  });
}

function numberToWords(value) {
  const ones = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  if (value < 20) return ones[value];
  if (value < 100) return `${tens[Math.floor(value / 10)]}${value % 10 ? `-${ones[value % 10]}` : ""}`;
  if (value < 1000) return `${ones[Math.floor(value / 100)]} hundred${value % 100 ? ` ${numberToWords(value % 100)}` : ""}`;
  return String(value);
}

function formatSpokenPrice(amount) {
  const hundredths = Math.round(amount * 100);
  const crore = Math.floor(hundredths / 100);
  const lakh = hundredths % 100;
  const parts = [];
  if (crore) parts.push(`${numberToWords(crore)} crore`);
  if (lakh) parts.push(`${numberToWords(lakh)} lakh`);
  return `${parts.join(" ") || "zero"} rupees`;
}

function speakNextAnnouncement() {
  if (!audioEnabled || speechInProgress || !speechQueue.length) return;
  const synth = window.speechSynthesis;
  if (!synth || typeof window.SpeechSynthesisUtterance !== "function") return;
  const generation = speechGeneration;
  const announcement = speechQueue.shift();
  const utterance = new SpeechSynthesisUtterance(announcement.text);
  const voices = synth.getVoices();
  utterance.voice = voices.find((voice) => voice.lang.toLowerCase() === "en-in")
    || voices.find((voice) => voice.lang.toLowerCase().startsWith("en-"))
    || null;
  utterance.lang = utterance.voice?.lang || "en-IN";
  utterance.rate = 1.02;
  utterance.pitch = 1.02;
  utterance.volume = 1;
  speechInProgress = true;
  const finish = () => {
    if (generation !== speechGeneration) return;
    speechInProgress = false;
    speakNextAnnouncement();
  };
  utterance.onend = finish;
  utterance.onerror = finish;
  synth.speak(utterance);
}

function queueAnnouncement(text, kind = "event") {
  if (!audioEnabled || !window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== "function") return;
  if (kind === "bid") speechQueue = speechQueue.filter((announcement) => announcement.kind !== "bid");
  speechQueue.push({ text, kind });
  speakNextAnnouncement();
}

function replaceAnnouncementSequence(texts) {
  speechGeneration += 1;
  speechQueue = [];
  speechInProgress = false;
  window.speechSynthesis?.cancel();
  texts.forEach((text) => queueAnnouncement(text, "outcome"));
}

function announcePlayerOpen(player, basePrice) {
  if (!player) return;
  playAuctionCue("lot");
  queueAnnouncement(`Now up for bidding: ${player.name}. Opening bid, ${formatSpokenPrice(basePrice)}.`);
}

function announceBid(playerName, teamId, amount) {
  playAuctionCue("bid");
  const teamName = teams[teamId]?.name || teamId;
  queueAnnouncement(`${teamName} raises the bid to ${formatSpokenPrice(amount)} for ${playerName}.`, "bid");
}

function announceSold(player, teamId, amount) {
  const teamName = teams[teamId]?.name || teamId;
  replaceAnnouncementSequence([
    "Going once.",
    "Going twice.",
    `${player.name} sold to ${teamName} for ${formatSpokenPrice(amount)}.`
  ]);
  window.setTimeout(() => playAuctionCue("sold"), 1100);
}

function announceUnsold(player) {
  replaceAnnouncementSequence([
    "Going once.",
    "Going twice.",
    `${player.name} goes unsold. No bids were placed.`
  ]);
  window.setTimeout(() => playAuctionCue("unsold"), 1100);
}

function observeOnlineAuction(room) {
  if (room.code !== lastAnnouncedRoomCode) {
    lastAnnouncedRoomCode = room.code;
    lastAnnouncedLotIndex = null;
    lastAnnouncedBidCount = 0;
    lastOnlineAuctionSnapshot = null;
  }
  if (room.status === "complete") {
    if (lastOnlineAuctionSnapshot) {
      const previous = lastOnlineAuctionSnapshot;
      if (previous.highestTeamId) announceSold(previous.player, previous.highestTeamId, previous.currentBid);
      else announceUnsold(previous.player);
      lastOnlineAuctionSnapshot = null;
    }
    return;
  }
  if (room.status !== "live" || !room.auction.player) return;
  const auction = room.auction;
  if (lastAnnouncedLotIndex !== null && auction.index !== lastAnnouncedLotIndex && lastOnlineAuctionSnapshot) {
    const previous = lastOnlineAuctionSnapshot;
    if (previous.highestTeamId) announceSold(previous.player, previous.highestTeamId, previous.currentBid);
    else announceUnsold(previous.player);
  }
  if (auction.index !== lastAnnouncedLotIndex) {
    lastAnnouncedLotIndex = auction.index;
    lastAnnouncedBidCount = 0;
    announcePlayerOpen(auction.player, auction.player.basePrice);
  }
  if (auction.bids.length > lastAnnouncedBidCount) {
    const bid = auction.bids[auction.bids.length - 1];
    announceBid(auction.player.name, bid.teamId, bid.amount);
    lastAnnouncedBidCount = auction.bids.length;
  }
  lastOnlineAuctionSnapshot = {
    player: auction.player,
    currentBid: auction.currentBid,
    highestTeamId: auction.highestTeamId
  };
}

const serverUrl = window.FPL_SERVER_URL || (window.location.hostname === "localhost" ? "http://localhost:3001" : window.location.origin);
const socketScript = document.createElement("script");
socketScript.src = `${serverUrl}/socket.io/socket.io.js`;
socketScript.onload = () => {
  if (typeof window.io === "function") initializeSocket(window.io(serverUrl));
};
socketScript.onerror = () => setRoomStatus("Server unavailable. Local demo mode is active.");
document.head.appendChild(socketScript);
let socket = null;

const savedName = localStorage.getItem("fpl-player-name");
if (savedName) $("#playerNameInput").value = savedName;

$("#playerNameInput").addEventListener("change", () => {
  localStorage.setItem("fpl-player-name", $("#playerNameInput").value.trim().slice(0, 30));
});

const urlRoomCode = new URLSearchParams(window.location.search).get("room");
if (urlRoomCode) $("#roomCodeInput").value = urlRoomCode.toUpperCase();

function renderPlayer() {
  const player = players[currentIndex];
  if (!player) return;
  const lotNumber = $("#lotNumber");
  if (lotNumber) lotNumber.textContent = `${currentIndex + 1} / ${players.length}`;
  currentBid = player.base;
  $("#playerAvatar").textContent = player.initials;
  $("#playerName").textContent = player.name;
  $("#playerRole").textContent = player.role;
  $("#playerMeta").textContent = player.meta;
  $("#basePrice").textContent = formatCrore(player.base);
  $("#currentBid").textContent = formatCrore(currentBid);
  $("#highestBidder").textContent = "No bids yet";
  $("#auctionMessage").textContent = "Choose a bid to make an offer for this player.";
  $("#closeBidding").disabled = false;
  hasBid = false;
  isUserHighest = false;
  lotClosed = false;
  if (localAuction) {
    localAuction.highestTeamId = null;
    localAuction.passedTeamIds = [];
    localAuction.bids = [];
  }
  window.clearTimeout(aiBidTimer);
  timer = 18;
  $("#timer").textContent = "00:18";
  renderQueue();
}

function renderResults(squad) {
  const team = teams[$("#teamSelect").value];
  const overseas = squad.filter((player) => player.nationality === "OVERSEAS").length;
  const indian = squad.length - overseas;
  const rating = Math.min(99, 65 + squad.length * 2 + Math.round(squad.reduce((total, player) => total + (player.soldPrice || 0), 0) / 10));
  $("#resultsPanel").hidden = false;
  $("#resultsTeamName").textContent = `${team.name} · Final squad`;
  $("#teamRating").textContent = `${rating} OVR`;
  $("#resultsPurse").textContent = `₹${purse.toFixed(2)} Cr`;
  $("#resultsSquadSize").textContent = `${squad.length} players`;
  $("#resultsOverseas").textContent = `${overseas} / 8`;
  $("#resultsIndian").textContent = `${indian} Indian`;
  $("#resultsValidation").textContent = squad.length >= MIN_SQUAD_SIZE && squad.length <= MAX_SQUAD_SIZE && overseas <= MAX_OVERSEAS_PLAYERS
    ? "Squad rules passed · Ready to build a playing XI."
    : `Squad needs ${MIN_SQUAD_SIZE}–${MAX_SQUAD_SIZE} players and no more than ${MAX_OVERSEAS_PLAYERS} overseas players.`;
  $("#bestXI").innerHTML = renderSquadPlayers(buildBestXI(squad));
  $("#finalSquad").innerHTML = squad.length
    ? renderSquadPlayers(squad)
    : "<p class=\"auction-message\">No players were purchased.</p>";
  $("#resultsPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildBestXI(squad) {
  const limits = { BATTER: 4, BOWLER: 4, "ALL-ROUNDER": 2, WICKETKEEPER: 1 };
  const chosen = [];
  Object.entries(limits).forEach(([role, limit]) => {
    squad.filter((player) => player.role.startsWith(role)).slice(0, limit).forEach((player) => chosen.push(player));
  });
  return [...chosen, ...squad.filter((player) => !chosen.includes(player))].slice(0, 11);
}

function renderSquadPlayers(squad) {
  return squad.map((player) => `<div class="squad-player"><strong>${player.name}</strong><small>${player.role} · ${formatCrore(player.soldPrice || 0)}</small></div>`).join("");
}

function renderQueue() {
  const queue = players.slice(currentIndex + 1);
  $("#queueCount").textContent = `${String(queue.length).padStart(2, "0")} players`;
  $("#queue").innerHTML = queue.length
    ? queue.map((player, index) => `<div class="queue-item"><strong>${player.name}</strong><small>${player.role.split(" · ")[0]} · Set ${index + 2}</small></div>`).join("")
    : `<div class="queue-item"><strong>Final player</strong><small>Auction complete</small></div>`;
}

function updatePurse() {
  $("#purse").textContent = `₹${purse.toFixed(2)}`;
  const startingPurse = onlineRoom ? onlineRoom.startingPurse || 120 : STARTING_PURSE;
  $("#purseProgress").style.width = `${(purse / startingPurse) * 100}%`;
  $("#squadCount").textContent = squadCount;
  if ($("#teamSelect")) updateSelectedTeam(false);
}

function updateSelectedTeam(emit = true) {
  const team = teams[$("#teamSelect").value];
  $("#yourTeamName").textContent = team.name;
  $("#yourTeamBadge").textContent = team.badge;
  if (emit && socket && onlineRoom) {
    socket.emit("team:select", { code: onlineRoom.code, teamId: $("#teamSelect").value }, (response) => {
      if (!response?.ok) showToast(response?.error || "That team is unavailable.");
    });
  }
}

function getLocalAiBidLimit(team, player, role) {
  const roleCount = team.squad.filter((item) =>
    item.playerRole === role || item.role === role || item.role?.startsWith(`${role} ·`)
  ).length;
  const basePrice = Math.max(Number(player.base) || 0.1, 0.1);
  return basePrice * (roleCount < (AI_ROLE_TARGETS[role] || 2) ? 6 : 3);
}

function shouldLocalAiBid(team, player, role, amount) {
  const basePrice = Math.max(Number(player.base) || 0.1, 0.1);
  const bidLimit = getLocalAiBidLimit(team, player, role);
  if (amount > bidLimit) return false;
  const roleCount = team.squad.filter((item) =>
    item.playerRole === role || item.role === role || item.role?.startsWith(`${role} ·`)
  ).length;
  const roleNeeded = roleCount < (AI_ROLE_TARGETS[role] || 2);
  const progress = Math.max(0, Math.min(1, (amount - basePrice) / Math.max(bidLimit - basePrice, 0.01)));
  const willingness = (roleNeeded ? 0.94 : 0.72) * (1 - progress * 0.72);
  return Math.random() < willingness;
}

function scheduleAiBid() {
  window.clearTimeout(aiBidTimer);
  if (!localAuction || lotClosed) return;
  const lotIndex = currentIndex;
  aiBidTimer = window.setTimeout(() => {
    if (!localAuction || lotClosed || currentIndex !== lotIndex) return;
    const player = players[currentIndex];
    if (!player) return;
    const increment = currentBid < 2 ? 0.1 : currentBid < 10 ? 0.25 : 0.5;
    const amount = Number((currentBid + increment).toFixed(2));
    const role = player.playerRole || player.role.split(" · ")[0];
    const nationality = player.nationality || (player.role.includes("OVERSEAS") ? "OVERSEAS" : "INDIA");
    const remainingSlots = (team) => Math.max(0, MIN_SQUAD_SIZE - team.squad.length - 1);
    const minimumPrice = Math.min(...players.map((item) => item.base));
    const availableTeams = Object.values(localAuction.teams).filter((team) => {
      if (team.human || team.teamId === localAuction.highestTeamId || localAuction.passedTeamIds.includes(team.teamId)) return false;
      if (team.squad.length >= MAX_SQUAD_SIZE) return false;
      if (nationality === "OVERSEAS" && team.squad.filter((item) => item.nationality === "OVERSEAS").length >= MAX_OVERSEAS_PLAYERS) return false;
      return amount + remainingSlots(team) * minimumPrice <= team.purse
        && shouldLocalAiBid(team, player, role, amount);
    }).sort((left, right) => {
      const leftNeed = left.squad.filter((item) => item.playerRole === role).length;
      const rightNeed = right.squad.filter((item) => item.playerRole === role).length;
      return leftNeed - rightNeed || right.purse - left.purse;
    });
    const topCandidates = availableTeams.slice(0, 3);
    const winningTeam = topCandidates[Math.floor(Math.random() * topCandidates.length)];
    if (!winningTeam) return;
    currentBid = amount;
    localAuction.highestTeamId = winningTeam.teamId;
    localAuction.bids.push({ teamId: winningTeam.teamId, amount });
    isUserHighest = false;
    hasBid = true;
    $("#currentBid").textContent = formatCrore(currentBid);
    $("#highestBidder").textContent = `${winningTeam.ownerName} is highest`;
    $("#auctionMessage").textContent = "An AI manager has raised the bid. Your move.";
    setCommentary(`${winningTeam.ownerName} bids ${formatCrore(currentBid)}.`);
    announceBid(player.name, winningTeam.teamId, currentBid);
    $("#bidHistory").innerHTML = localAuction.bids.slice(-8).map((bid) => `<span>${teams[bid.teamId].badge} · ${formatCrore(bid.amount)}</span>`).join("");
    timer = 18;
    startTimer();
    renderLocalAuctionState();
    scheduleAiBid();
  }, 850);
}

function initializeLocalAuction() {
  const selectedTeamId = $("#teamSelect").value;
  lotClosed = false;
  localAuction = {
    teams: Object.fromEntries(Object.entries(teams).map(([teamId, team]) => [teamId, {
      teamId,
      ownerName: teamId === selectedTeamId ? "You" : `${team.shortName} AI`,
      human: teamId === selectedTeamId,
      purse: STARTING_PURSE,
      squad: []
    }])),
    highestTeamId: null,
    passedTeamIds: [],
    bids: []
  };
  wonPlayers = [];
  purse = STARTING_PURSE;
  squadCount = 0;
  renderLocalAuctionState();
}

function renderLocalAuctionState() {
  if (!localAuction) return;
  renderAuctionLanes();
  renderManagers({ teams: Object.values(localAuction.teams) });
  Object.values(localAuction.teams).forEach((team) => {
    const lanePurse = $(`#lane-${team.teamId}`);
    if (lanePurse) lanePurse.textContent = `₹${team.purse.toFixed(2)} Cr`;
  });
  document.querySelectorAll(".auction-lane").forEach((lane) => lane.classList.toggle("active", lane.dataset.team === localAuction.highestTeamId));
  const team = localAuction.teams[$("#teamSelect").value];
  if (!team) return;
  purse = team.purse;
  squadCount = team.squad.length;
  wonPlayers = team.squad;
  $("#purchasedSquad").innerHTML = team.squad.length
    ? team.squad.map((player) => `<div class="squad-player"><strong>${player.name}</strong><small>${player.role} · ${formatCrore(player.soldPrice || 0)}</small></div>`).join("")
    : `<p class="auction-message">No players purchased yet.</p>`;
  $("#onlineCount").textContent = "1/10";
  updatePurse();
  const userIsHighest = localAuction.highestTeamId === team.teamId;
  const hasPassed = localAuction.passedTeamIds.includes(team.teamId);
  document.querySelectorAll(".bid-button").forEach((button) => button.disabled = userIsHighest || hasPassed || lotClosed);
  $("#passBidding").disabled = hasPassed || lotClosed;
  $("#closeBidding").disabled = lotClosed;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function setCommentary(message) {
  const strip = $("#commentaryText");
  if (strip) strip.textContent = `Auctioneer: ${message}`;
}

function renderOnlineRoom(room) {
  const auction = room.auction;
  if (!auction.player) {
    if (room.status === "complete") {
      const selectedTeam = room.teams.find((team) => team.isMine);
      if (selectedTeam) {
        purse = selectedTeam.purse;
        squadCount = selectedTeam.squad.length;
        updatePurse();
        renderResults(selectedTeam.squad);
      }
      if (room.standings) renderStandings(room.standings);
    }
    return;
  }
  const lotNumber = $("#lotNumber");
  if (lotNumber) lotNumber.textContent = `${auction.index + 1} / ${auction.index + auction.queueLength + 1}`;
  currentIndex = auction.index;
  currentBid = auction.currentBid;
  hasBid = Boolean(auction.highestTeamId);
  isUserHighest = auction.highestTeamId === $("#teamSelect").value;
  const player = auction.player;
  $("#playerAvatar").textContent = player.name.split(" ").map((part) => part[0]).join("").slice(0, 2);
  $("#playerName").textContent = player.name;
  $("#playerRole").textContent = `${player.role} · ${player.nationality}`;
  $("#playerMeta").textContent = "Live auction player";
  $("#basePrice").textContent = formatCrore(player.basePrice);
  $("#currentBid").textContent = formatCrore(currentBid);
  const highestTeam = teams[auction.highestTeamId];
  $("#highestBidder").textContent = highestTeam ? `${highestTeam.name} is highest` : "No bids yet";
  if (auction.highestTeamId) setCommentary(`${teams[auction.highestTeamId].name} lead at ${formatCrore(currentBid)}. Going once...`);
  else setCommentary(`${player.name} is on the block for ${formatCrore(player.basePrice)}.`);
  const bidHistory = $("#bidHistory");
  if (bidHistory) {
    bidHistory.innerHTML = auction.bids?.length
      ? auction.bids.slice(-8).map((bid) => `<span>${bid.ai ? "AI" : teams[bid.teamId]?.badge || bid.teamId} · ${formatCrore(bid.amount)}</span>`).join("")
      : "<span>No bids yet</span>";
  }
  $("#auctionMessage").textContent = room.status === "live" ? "Live room: place your bid." : "Waiting for the host to start.";
  $("#queueCount").textContent = `${String(auction.queueLength).padStart(2, "0")} players`;
  timer = auction.secondsRemaining;
  $("#timer").textContent = `00:${String(timer).padStart(2, "0")}`;
  if (room.status === "live") startTimer();
  const selectedTeam = room.teams.find((team) => team.teamId === $("#teamSelect").value);
  const hasPassed = room.auction.passedTeamIds?.includes($("#teamSelect").value);
  const canAct = room.status === "live" && Boolean(selectedTeam?.isMine);
  document.querySelectorAll(".bid-button").forEach((button) => button.disabled = !canAct || Boolean(hasPassed) || isUserHighest);
  $("#passBidding").disabled = !canAct || Boolean(hasPassed);
  if (hasPassed) {
    $("#auctionMessage").textContent = isUserHighest
      ? "You passed on further bids. Your current high bid remains active."
      : "You passed for this player. You can bid again on the next player.";
  }
  renderAuctionLanes();
  room.teams.forEach((team) => {
    const lanePurse = $(`#lane-${team.teamId}`);
    if (lanePurse) lanePurse.textContent = `₹${team.purse.toFixed(2)} Cr`;
  });
  document.querySelectorAll(".auction-lane").forEach((lane) => lane.classList.remove("active"));
  if (auction.highestTeamId) document.querySelector(`[data-team="${auction.highestTeamId}"]`)?.classList.add("active");
  renderManagers(room);
  if (selectedTeam) {
    purse = selectedTeam.purse;
    squadCount = selectedTeam.squad.length;
    $("#purchasedSquad").innerHTML = selectedTeam.squad.length
      ? selectedTeam.squad.map((player) => `<div class="squad-player"><strong>${player.name}</strong><small>${player.role} · ${formatCrore(player.soldPrice || 0)}</small></div>`).join("")
      : `<p class="auction-message">No players purchased yet.</p>`;
    updatePurse();
  }
  if (room.status === "complete" && selectedTeam) renderResults(selectedTeam.squad);
  if (room.status === "complete" && room.standings) renderStandings(room.standings);
  if (room.status === "lobby") updateLobbyValidation(room);
  $("#onlineCount").textContent = `${room.users.length}/10`;
  $("#closeBidding").disabled = room.status !== "live" || room.hostId !== socket?.id;
}

function renderStandings(standings) {
  const standingsElement = $("#standings");
  if (!standingsElement) return;
  $("#resultsPanel").hidden = false;
  standingsElement.innerHTML = standings.map((standing, index) => {
    const team = teams[standing.teamId];
    const status = standing.validation.valid ? "VALID" : "CHECK";
    return `<div class="standing-row ${index === 0 ? "winner" : ""}">
      <span class="team-badge blue">${team.badge}</span>
      <span><strong>${index === 0 ? "🏆 " : ""}${team.name}</strong><small>${standing.ownerName} · ${standing.squadSize} players</small></span>
      <small>${standing.score} PTS</small>
      <small>${status}</small>
    </div>`;
  }).join("");
}

function renderManagers(room) {
  const badgeClasses = ["blue", "purple", "red", "orange", "green"];
  $("#managerList").innerHTML = room.teams.map((team, index) => {
    const teamInfo = teams[team.teamId];
    const owner = team.ownerName || "AI Manager";
    const isHuman = Object.prototype.hasOwnProperty.call(team, "human") ? team.human : Boolean(team.ownerName);
    return `<div class="manager">
      <span class="team-badge ${badgeClasses[index % badgeClasses.length]}">${teamInfo.badge}</span>
      <span><b>${owner}</b><small>${teamInfo.shortName} · ₹${team.purse.toFixed(0)} Cr</small></span>
      <i class="${isHuman ? "you-tag" : "ai-tag"}">${isHuman ? "HUMAN" : "AI"}</i>
    </div>`;
  }).join("");
}

function startTimer() {
  window.clearInterval(timerId);
  timerId = window.setInterval(() => {
    timer -= 1;
    $("#timer").textContent = `00:${String(Math.max(timer, 0)).padStart(2, "0")}`;
    if (timer <= 0) {
      window.clearInterval(timerId);
      if (!onlineRoom && gameMode === "solo" && !lotClosed) closeBidding();
    }
  }, 1000);
}

function setRoomStatus(message) {
  $("#roomStatus").textContent = message;
}

function renderLobbyTeamBoard() {
  const board = $("#teamChoiceGrid");
  if (!board) return;
  const selectedTeamId = $("#teamSelect").value;
  const takenTeams = new Set((onlineRoom?.teams || []).filter((team) => team.occupied && !team.isMine).map((team) => team.teamId));
  board.innerHTML = Object.entries(teams).map(([teamId, team]) => {
    const roomTeam = onlineRoom?.teams.find((item) => item.teamId === teamId);
    const purseLabel = roomTeam ? `₹${roomTeam.purse.toFixed(2)} Cr` : `₹${STARTING_PURSE} Cr`;
    const squadSize = roomTeam?.squad.length || 0;
    return `
      <button class="team-choice-card ${teamId === selectedTeamId ? "active" : ""}" data-team="${teamId}" ${takenTeams.has(teamId) ? "disabled" : ""}>
        <span class="team-badge blue">${team.badge}</span>
        <b>${team.shortName}</b><small>${takenTeams.has(teamId) ? "TAKEN" : `${purseLabel} · ${squadSize}/25`}</small>
      </button>
    `;
  }).join("");
  $("#selectedTeamTitle").textContent = teams[selectedTeamId].name;
  board.querySelectorAll(".team-choice-card").forEach((card) => {
    card.addEventListener("click", () => {
      $("#teamSelect").value = card.dataset.team;
      updateSelectedTeam();
      renderLobbyTeamBoard();
    });
  });
}

function setLobbyStage(stage) {
  lobbyStage = stage;
  const modeScreen = stage === "mode";
  $(".game-lobby-left").hidden = !modeScreen;
  $(".game-lobby-modes").hidden = !modeScreen;
  $(".game-lobby-right").hidden = stage === "team";
  $("#lobbyHero").classList.toggle("single-step", stage !== "mode");
  $("#teamChoicePanel").hidden = stage !== "team";
  $("#copyInviteLink").hidden = stage !== "team" || !onlineRoom;
  $("#playerNameField").hidden = stage !== "configure";
  $("#roomCodeField").hidden = stage !== "configure" || gameMode !== "join";
  $("#createRoom").hidden = stage !== "configure" || gameMode !== "create";
  $("#joinRoom").hidden = stage !== "configure" || gameMode !== "join";
  $("#backFromRoomConfig").hidden = stage !== "configure";
  $("#continueMode").hidden = stage !== "mode";
  $("#lobbyStepTitle").textContent = stage === "configure"
    ? gameMode === "create" ? "STEP 2 — CREATE A ROOM" : "STEP 2 — JOIN A ROOM"
    : "STEP 1 — CHOOSE A MODE";
  $("#startAuction").hidden = stage !== "team" || Boolean(onlineRoom && onlineRoom.hostId !== socket?.id);
  const backButton = $("#backToModes");
  if (backButton) backButton.hidden = stage !== "team";
  if (stage === "team") renderLobbyTeamBoard();
}

function enterAuctionView(showCountdown = gameMode === "solo") {
  const alreadyVisible = !$("#auctionArena").hidden;
  if ($("#lobbyHero")) $("#lobbyHero").hidden = true;
  if ($("#lobbyPanel")) $("#lobbyPanel").hidden = true;
  if ($("#lobbyDirectory")) $("#lobbyDirectory").hidden = true;
  $("#auctionArena").hidden = false;
  $("#auctionLayout").hidden = false;
  if (showCountdown && !alreadyVisible) {
    document.querySelectorAll(".bid-button, #passBidding, #closeBidding").forEach((button) => button.disabled = true);
    $("#auctionCountdown").hidden = false;
    setCommentary("Auction starts now. Seats are set and bidding is open.");
    let count = 3;
    $("#auctionCount").textContent = count;
    const countdown = window.setInterval(() => {
      count -= 1;
      if (count > 0) {
        $("#auctionCount").textContent = count;
        return;
      }
      window.clearInterval(countdown);
      $("#auctionCountdown").hidden = true;
      document.querySelectorAll(".bid-button, #passBidding, #closeBidding").forEach((button) => button.disabled = false);
      setCommentary(`${players[currentIndex].name} is on the block. Teams may bid.`);
      startTimer();
      if (gameMode === "solo") {
        announcePlayerOpen(players[currentIndex], players[currentIndex].base);
        scheduleAiBid();
      }
    }, 1000);
    return;
  }
  $("#auctionCountdown").hidden = true;
  document.querySelectorAll(".bid-button, #passBidding").forEach((button) => button.disabled = false);
  if (gameMode === "solo") {
    $("#closeBidding").disabled = false;
    setCommentary(`${players[currentIndex].name} is on the block. Teams may bid.`);
    startTimer();
    scheduleAiBid();
  }
}

function updateLobbyValidation(room) {
  const validation = $("#lobbyValidation");
  if (!validation) {
    const status = $("#roomStatus");
    const selectedCount = room.users.filter((user) => user.teamId).length;
    if (status) status.textContent = `${selectedCount}/${room.users.length} managers selected teams · ${10 - room.users.length} AI teams will join.`;
  } else {
    const humanCount = room.users.length;
    const selectedCount = room.users.filter((user) => user.teamId).length;
    const aiCount = 10 - humanCount;
    validation.textContent = `${selectedCount}/${humanCount} teams selected · ${aiCount} AI teams will join.`;
  }
  $("#startAuction").disabled = room.hostId === socket?.id && room.users.some((user) => !user.teamId);
  $("#startAuction").hidden = lobbyStage !== "team" || room.hostId !== socket?.id;
  renderLobbyTeamBoard();
}

function handleRoomResponse(response) {
  if (!response?.ok) {
    setRoomStatus(response?.error || "Unable to connect to that room.");
    showToast(response?.error || "Room action failed.");
    return;
  }
  onlineRoom = response.room;
  $("#roomCodeInput").value = onlineRoom.code;
  const shareUrl = `${window.location.origin}${window.location.pathname}?room=${onlineRoom.code}`;
  window.history.replaceState({}, "", shareUrl);
  $(".room-meta span:nth-child(2)").textContent = `ROOM ${onlineRoom.code}`;
  setRoomStatus(`Online room ${onlineRoom.code} is ready. Share the code with friends.`);
  setLobbyStage("team");
  updateLobbyValidation(onlineRoom);
  socket.emit("team:select", { code: onlineRoom.code, teamId: $("#teamSelect").value }, (teamResponse) => {
    if (!teamResponse?.ok) {
      showToast(teamResponse?.error || "Select an available team.");
      return;
    }
    setRoomStatus("Team selected. Share the code, then start when everyone is ready.");
  });
  showToast(`Room ${onlineRoom.code} is ready.`);
}

function initializeSocket(connection) {
  socket = connection;
  socket.on("connect", () => setRoomStatus("Online server connected. Create a room or join with a code."));
  socket.on("connect_error", () => setRoomStatus("Server unavailable. Local demo mode is active."));
  socket.on("room:updated", (room) => {
    onlineRoom = room;
    observeOnlineAuction(room);
    $("#roomCodeInput").value = room.code;
    $(".room-meta span:nth-child(2)").textContent = `ROOM ${room.code}`;
    setRoomStatus(`${room.users.length} player(s) connected. Share code ${room.code}.`);
    updateLobbyValidation(room);
    renderOnlineRoom(room);
    if (room.status === "live" && $("#auctionArena").hidden) enterAuctionView(false);
  });
}

$("#createRoom").addEventListener("click", () => {
  unlockAuctionAudio();
  gameMode = "create";
  if (!socket) return setRoomStatus("Start the server with npm start to create online rooms.");
  const name = $("#playerNameInput").value.trim() || "Player";
  localStorage.setItem("fpl-player-name", name);
  socket.emit("room:create", { name }, handleRoomResponse);
});

$("#joinRoom").addEventListener("click", () => {
  unlockAuctionAudio();
  gameMode = "join";
  if (!socket) return setRoomStatus("Start the server with npm start to join online rooms.");
  const name = $("#playerNameInput").value.trim() || "Player";
  localStorage.setItem("fpl-player-name", name);
  socket.emit("room:join", {
    code: $("#roomCodeInput").value.trim(),
    name
  }, handleRoomResponse);
});

document.querySelectorAll(".game-mode-card").forEach((option) => {
  option.addEventListener("click", () => {
    unlockAuctionAudio();
    if (onlineRoom && socket) {
      socket.emit("room:leave", { code: onlineRoom.code });
      onlineRoom = null;
      $(".room-meta span:nth-child(2)").textContent = "ROOM —";
      window.history.replaceState({}, "", window.location.pathname);
    }
    document.querySelectorAll(".game-mode-card").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-checked", "false");
    });
    option.classList.add("active");
    option.setAttribute("aria-checked", "true");
    gameMode = option.dataset.mode;
    setLobbyStage("mode");
    if (gameMode === "solo") {
      setRoomStatus("Mega auction selected. All teams start empty with ₹125 Cr.");
      setCommentary("Mega auction ready. Nine AI managers will fill the remaining seats.");
    } else if (gameMode === "create") {
      setRoomStatus("Create a room, choose a team, then invite friends.");
    } else {
      setRoomStatus("Join a friend's room, then choose an available team.");
    }
  });
});

$("#continueMode").addEventListener("click", () => {
  unlockAuctionAudio();
  if (gameMode === "solo") {
    setRoomStatus("Select your team. Nine AI managers will fill the other seats.");
    setLobbyStage("team");
    return;
  }
  setLobbyStage("configure");
  if (gameMode === "join") $("#roomCodeInput").focus();
});

$("#backFromRoomConfig")?.addEventListener("click", () => {
  setLobbyStage("mode");
  setRoomStatus("Choose a game mode to continue.");
});

const leaveRoomDialog = $("#leaveRoomDialog");
const leaveRoomMessage = $("#leaveRoomMessage");

$("#backToModes")?.addEventListener("click", () => {
  if (!onlineRoom) {
    setLobbyStage("mode");
    return;
  }
  if (!socket?.connected) {
    setRoomStatus("Wait for the room server to reconnect before leaving.");
    return;
  }
  leaveRoomMessage.textContent = onlineRoom.users.length > 1
    ? `Leave room ${onlineRoom.code}? Your team will be released${onlineRoom.hostId === socket.id ? " and the host role will transfer" : ""}.`
    : `Leave room ${onlineRoom.code}? As the only player, leaving will close the room.`;
  leaveRoomDialog.showModal();
});

leaveRoomDialog?.addEventListener("close", () => {
  if (leaveRoomDialog.returnValue !== "yes") return;
  if (!onlineRoom || !socket?.connected) {
    setRoomStatus("Wait for the room server to reconnect before leaving.");
    return;
  }
  socket.emit("room:leave", { code: onlineRoom.code });
  onlineRoom = null;
  $(".room-meta span:nth-child(2)").textContent = "ROOM —";
  window.history.replaceState({}, "", window.location.pathname);
  setRoomStatus("You left the room. Choose a mode to continue.");
  setLobbyStage("mode");
});

document.querySelectorAll(".bid-button").forEach((button) => {
  button.addEventListener("click", () => {
    const increment = Number(button.dataset.increment);
    if (socket && onlineRoom) {
      socket.emit("auction:bid", { code: onlineRoom.code, increment }, (response) => {
        if (!response?.ok) showToast(response?.error || "Bid rejected.");
      });
      return;
    }
    const player = players[currentIndex];
    const team = localAuction?.teams[$("#teamSelect").value];
    if (!localAuction || !team || lotClosed) return;
    if (team.squad.length >= MAX_SQUAD_SIZE) {
      showToast("Your squad is full.");
      return;
    }
    const nationality = player.nationality || (player.role.includes("OVERSEAS") ? "OVERSEAS" : "INDIA");
    const overseasCount = team.squad.filter((item) => item.nationality === "OVERSEAS").length;
    if (nationality === "OVERSEAS" && overseasCount >= MAX_OVERSEAS_PLAYERS) {
      showToast("You have reached the overseas-player limit.");
      return;
    }
    const nextBid = currentBid + increment;
    const slotsAfterPurchase = Math.max(0, MIN_SQUAD_SIZE - team.squad.length - 1);
    const minimumPrice = Math.min(...players.map((item) => item.base));
    if (nextBid + slotsAfterPurchase * minimumPrice > team.purse) {
      showToast("Keep enough purse to complete your minimum squad.");
      return;
    }
    currentBid = nextBid;
    hasBid = true;
    isUserHighest = true;
    localAuction.highestTeamId = team.teamId;
    localAuction.bids.push({ teamId: team.teamId, amount: currentBid });
    timer = 18;
    $("#currentBid").textContent = formatCrore(currentBid);
    $("#highestBidder").textContent = `You · ${teams[team.teamId].name}`;
    $("#auctionMessage").textContent = "You are currently the highest bidder.";
    setCommentary(`You bid ${formatCrore(currentBid)} for ${player.name}.`);
    announceBid(player.name, team.teamId, currentBid);
    $("#bidHistory").innerHTML = localAuction.bids.slice(-8).map((bid) => `<span>${teams[bid.teamId].badge} · ${formatCrore(bid.amount)}</span>`).join("");
    scheduleAiBid();
    startTimer();
    renderLocalAuctionState();
  });
});

function closeBidding() {
  if (socket && onlineRoom) {
    socket.emit("auction:close", { code: onlineRoom.code, index: onlineRoom.auction.index }, (response) => {
      if (!response?.ok) showToast(response?.error || "Unable to close bidding.");
    });
    return;
  }
  if (!localAuction || lotClosed) return;
  lotClosed = true;
  window.clearInterval(timerId);
  window.clearTimeout(aiBidTimer);
  document.querySelectorAll(".bid-button, #passBidding, #closeBidding").forEach((button) => button.disabled = true);
  const winningTeam = localAuction.teams[localAuction.highestTeamId];
  if (!winningTeam || !hasBid) {
    $("#auctionMessage").textContent = `${players[currentIndex].name} went unsold.`;
    setCommentary("No more bids. Going once, going twice... UNSOLD.");
    announceUnsold(players[currentIndex]);
    showToast("No valid bid. Player went unsold.");
  } else {
    const player = players[currentIndex];
    const playerRole = player.playerRole || player.role.split(" · ")[0];
    const nationality = player.nationality || (player.role.includes("OVERSEAS") ? "OVERSEAS" : "INDIA");
    winningTeam.purse = Number((winningTeam.purse - currentBid).toFixed(2));
    winningTeam.squad.push({ ...player, playerRole, nationality, soldPrice: currentBid });
    const isUserWinner = winningTeam.teamId === $("#teamSelect").value;
    $("#auctionMessage").textContent = `${player.name} sold to ${winningTeam.ownerName} for ${formatCrore(currentBid)}.`;
    setCommentary(`Going once, going twice... SOLD to ${winningTeam.ownerName} for ${formatCrore(currentBid)}.`);
    announceSold(player, winningTeam.teamId, currentBid);
    showToast(isUserWinner ? `${player.name} added to ${teams[winningTeam.teamId].name}.` : `${player.name} sold to ${winningTeam.ownerName}.`);
  }
  renderLocalAuctionState();
  window.setTimeout(() => {
    if (currentIndex < players.length - 1) {
      currentIndex += 1;
      renderPlayer();
      renderLocalAuctionState();
      startTimer();
      announcePlayerOpen(players[currentIndex], players[currentIndex].base);
      scheduleAiBid();
    } else {
      $("#auctionMessage").textContent = "Auction complete. Your squad is ready.";
      $("#queueCount").textContent = "complete";
      renderResults(wonPlayers);
      renderStandings(Object.values(localAuction.teams).map((team) => ({
        teamId: team.teamId,
        ownerName: team.ownerName,
        squadSize: team.squad.length,
        validation: {
          valid: team.squad.length >= MIN_SQUAD_SIZE
            && team.squad.length <= MAX_SQUAD_SIZE
            && team.squad.filter((player) => player.nationality === "OVERSEAS").length <= MAX_OVERSEAS_PLAYERS
        },
        score: team.squad.length * 5 + Math.round((STARTING_PURSE - team.purse) / 2)
      })).sort((left, right) => right.score - left.score));
      showToast("Auction complete!");
    }
  }, 1200);
}

$("#closeBidding").addEventListener("click", closeBidding);
$("#passBidding").addEventListener("click", () => {
  if (socket && onlineRoom) {
    socket.emit("auction:pass", { code: onlineRoom.code }, (response) => {
      if (!response?.ok) showToast(response?.error || "Unable to pass.");
    });
    return;
  }
  if (!localAuction || lotClosed) return;
  localAuction.passedTeamIds.push($("#teamSelect").value);
  document.querySelectorAll(".bid-button").forEach((button) => button.disabled = true);
  $("#passBidding").disabled = true;
  $("#auctionMessage").textContent = isUserHighest
    ? "You passed on further bids. Your current high bid remains active."
    : "You passed for this player. AI teams may still bid.";
  setCommentary(`${teams[$("#teamSelect").value].name} passes.`);
  scheduleAiBid();
});
$("#teamSelect").addEventListener("change", () => {
  updateSelectedTeam();
  renderLobbyTeamBoard();
});

$("#startAuction").addEventListener("click", () => {
  unlockAuctionAudio();
  const team = $("#teamSelect").value;
  if (!team) return showToast("Select your team before starting.");
  if (gameMode !== "solo" && socket && onlineRoom) {
    if (onlineRoom.hostId !== socket.id) return showToast("The room host will start the auction.");
    socket.emit("auction:start", { code: onlineRoom.code }, (response) => {
      if (!response?.ok) showToast(response?.error || "Unable to start auction.");
    });
    return;
  }
  if (gameMode !== "solo") {
    return showToast(gameMode === "join" ? "Join a room before starting." : "Create a room before starting.");
  }
  currentIndex = 0;
  initializeLocalAuction();
  renderPlayer();
  enterAuctionView();
  $("#startAuction").textContent = "Auction live";
  showToast("Auction is live. Place your bid!");
});

$("#resetAuction").addEventListener("click", () => {
  if (onlineRoom && socket) socket.emit("room:leave", { code: onlineRoom.code });
  currentIndex = 0;
  purse = STARTING_PURSE;
  squadCount = 0;
  wonPlayers = [];
  localAuction = null;
  onlineRoom = null;
  lotClosed = false;
  $("#resultsPanel").hidden = true;
  window.clearInterval(timerId);
  window.clearTimeout(aiBidTimer);
  updatePurse();
  renderPlayer();
  updateSelectedTeam();
  $("#lobbyHero").hidden = false;
  if ($("#lobbyPanel")) $("#lobbyPanel").hidden = false;
  if ($("#lobbyDirectory")) $("#lobbyDirectory").hidden = true;
  $("#auctionArena").hidden = true;
  $("#auctionLayout").hidden = true;
  $("#auctionCountdown").hidden = true;
  $("#startAuction").textContent = "Start auction";
  $(".room-meta span:nth-child(2)").textContent = "ROOM —";
  window.history.replaceState({}, "", window.location.pathname);
  setLobbyStage("mode");
  showToast("Auction reset.");
});

function copyInviteLink() {
  if (!onlineRoom) return showToast("Create an online room to invite friends.");
  const code = onlineRoom.code;
  const link = `${window.location.origin}${window.location.pathname}?room=${code}`;
  if (!navigator.clipboard?.writeText) return showToast(`Invite link: ${link}`);
  navigator.clipboard.writeText(link).then(() => showToast("Invite link copied.")).catch(() => showToast(`Invite link: ${link}`));
}

$("#inviteButton").addEventListener("click", copyInviteLink);
$("#copyInviteLink").addEventListener("click", copyInviteLink);

$("#copyRoom").addEventListener("click", () => {
  if (!onlineRoom) return showToast("Create or join an online room first.");
  const code = onlineRoom.code;
  if (!navigator.clipboard) return showToast(`Room code: ${code}`);
  navigator.clipboard.writeText(code).then(() => showToast("Room code copied.")).catch(() => showToast(`Room code: ${code}`));
});

$("#exportResults").addEventListener("click", () => {
  const exportData = {
    roomCode: onlineRoom?.code || null,
    pool: "Mixed player pool · mega auction format",
    status: onlineRoom?.status || "complete",
    mode: gameMode,
    selectedTeam: teams[$("#teamSelect").value],
    squads: onlineRoom?.teams || (localAuction ? Object.values(localAuction.teams) : [])
  };
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `fpl-auction-${onlineRoom?.code || "solo"}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Auction summary downloaded.");
});

$("#audioToggle").addEventListener("click", () => {
  audioEnabled = !audioEnabled;
  localStorage.setItem("fpl-auction-audio", audioEnabled ? "on" : "off");
  updateAudioButton();
  if (audioEnabled) {
    unlockAuctionAudio();
    showToast("Auction sound and voice enabled.");
  } else {
    speechGeneration += 1;
    speechQueue = [];
    speechInProgress = false;
    window.speechSynthesis?.cancel();
    showToast("Auction sound and voice muted.");
  }
});

renderPlayer();
updatePurse();
loadServerPlayers();
renderLobbyTeamBoard();
updateAudioButton();
if (urlRoomCode) {
  gameMode = "join";
  document.querySelectorAll(".game-mode-card").forEach((option) => {
    const active = option.dataset.mode === "join";
    option.classList.toggle("active", active);
    option.setAttribute("aria-checked", String(active));
  });
  setLobbyStage("configure");
  setRoomStatus("Room code loaded. Enter your name, then join.");
}
