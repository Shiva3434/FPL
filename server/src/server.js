const crypto = require("node:crypto");
const express = require("express");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { Server } = require("socket.io");

const PORT = Number(process.env.PORT) || 3001;
const STARTING_PURSE = 125;
const MAX_TEAMS = 10;
const MIN_HUMAN_PLAYERS = 1;
const MAX_SQUAD_SIZE = 25;
const MIN_SQUAD_SIZE = 18;
const MAX_OVERSEAS_PLAYERS = 8;
const AUCTION_SECONDS = 18;
const AI_ROLE_TARGETS = { BATTER: 6, BOWLER: 6, "ALL-ROUNDER": 4, WICKETKEEPER: 2 };
const rooms = new Map();
const dataDirectory = path.join(__dirname, "..", "data");
const roomsFile = path.join(dataDirectory, "rooms.json");

fs.mkdirSync(dataDirectory, { recursive: true });

function restorePersistedRooms() {
  if (!fs.existsSync(roomsFile)) return;
  try {
    const savedRooms = JSON.parse(fs.readFileSync(roomsFile, "utf8"));
    for (const [code, savedRoom] of Object.entries(savedRooms)) {
      if (!savedRoom?.teams || !savedRoom?.auction) continue;
      for (const team of Object.values(savedRoom.teams)) {
        team.ownerId = null;
        team.ownerName = null;
      }
      const index = Math.max(0, Math.min(Number(savedRoom.auction.index) || 0, players.length));
      rooms.set(code, {
        code,
        status: "lobby",
        hostId: null,
        players: new Map(),
        startingPurse: Number(savedRoom.startingPurse ?? 120),
        teams: savedRoom.teams,
        auction: {
          ...savedRoom.auction,
          index,
          currentBid: players[index]?.basePrice || 0,
          highestTeamId: null,
          bids: [],
          passedTeamIds: []
        },
        aiTimer: null,
        auctionTimer: null,
        auctionEndsAt: null
      });
    }
  } catch (error) {
    console.error("Could not restore persisted FPL rooms:", error.message);
  }
}

function parseCsvRow(line) {
  const values = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"' && line[index + 1] === '"' && quoted) {
      value += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      values.push(value.trim());
      value = "";
    } else {
      value += character;
    }
  }
  values.push(value.trim());
  return values;
}

function parseBasePrice(priceText) {
  const match = String(priceText || "").replace(/,/g, "").match(/([\d.]+)\s*(crores?|cr|lakhs?|lacs?|lac|l)?\b/i);
  if (!match) return 0.2;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount)) return 0.2;
  const unit = String(match[2] || "").toLowerCase();
  const priceInCrores = /^(l|lac|lakh)/.test(unit) ? amount / 100 : amount;
  return Math.max(0.2, Number(priceInCrores.toFixed(2)));
}

const players = [
  { id: "player_001", name: "Virat Kohli", role: "BATTER", nationality: "INDIA", basePrice: 2 },
  { id: "player_002", name: "Rohit Sharma", role: "BATTER", nationality: "INDIA", basePrice: 2 },
  { id: "player_003", name: "Jasprit Bumrah", role: "BOWLER", nationality: "INDIA", basePrice: 2 },
  { id: "player_004", name: "Hardik Pandya", role: "ALL-ROUNDER", nationality: "INDIA", basePrice: 2 },
  { id: "player_005", name: "Suryakumar Yadav", role: "BATTER", nationality: "INDIA", basePrice: 2 },
  { id: "player_006", name: "KL Rahul", role: "WICKETKEEPER", nationality: "INDIA", basePrice: 2 },
  { id: "player_007", name: "Rishabh Pant", role: "WICKETKEEPER", nationality: "INDIA", basePrice: 2 },
  { id: "player_008", name: "Shreyas Iyer", role: "BATTER", nationality: "INDIA", basePrice: 2 },
  { id: "player_009", name: "Ruturaj Gaikwad", role: "BATTER", nationality: "INDIA", basePrice: 1.5 },
  { id: "player_010", name: "Sanju Samson", role: "WICKETKEEPER", nationality: "INDIA", basePrice: 1.5 },
  { id: "player_011", name: "Shubman Gill", role: "BATTER", nationality: "INDIA", basePrice: 1.5 },
  { id: "player_012", name: "Abhishek Sharma", role: "ALL-ROUNDER", nationality: "INDIA", basePrice: 1.5 },
  { id: "player_013", name: "Travis Head", role: "BATTER", nationality: "OVERSEAS", basePrice: 2 },
  { id: "player_014", name: "Phil Salt", role: "WICKETKEEPER", nationality: "OVERSEAS", basePrice: 1.5 },
  { id: "player_015", name: "Heinrich Klaasen", role: "WICKETKEEPER", nationality: "OVERSEAS", basePrice: 2 },
  { id: "player_016", name: "Pat Cummins", role: "BOWLER", nationality: "OVERSEAS", basePrice: 2 },
  { id: "player_017", name: "Rashid Khan", role: "BOWLER", nationality: "OVERSEAS", basePrice: 2 },
  { id: "player_018", name: "Mitchell Starc", role: "BOWLER", nationality: "OVERSEAS", basePrice: 2 },
  { id: "player_019", name: "Josh Hazlewood", role: "BOWLER", nationality: "OVERSEAS", basePrice: 2 },
  { id: "player_020", name: "Marco Jansen", role: "ALL-ROUNDER", nationality: "OVERSEAS", basePrice: 1.5 },
  { id: "player_021", name: "Cameron Green", role: "ALL-ROUNDER", nationality: "OVERSEAS", basePrice: 2 },
  { id: "player_022", name: "Mitchell Marsh", role: "ALL-ROUNDER", nationality: "OVERSEAS", basePrice: 1.5 },
  { id: "player_023", name: "Aiden Markram", role: "BATTER", nationality: "OVERSEAS", basePrice: 1.5 },
  { id: "player_024", name: "Liam Livingstone", role: "ALL-ROUNDER", nationality: "OVERSEAS", basePrice: 1.5 },
  { id: "player_025", name: "Jos Buttler", role: "WICKETKEEPER", nationality: "OVERSEAS", basePrice: 2 },
  { id: "player_026", name: "Nicholas Pooran", role: "WICKETKEEPER", nationality: "OVERSEAS", basePrice: 2 },
  { id: "player_027", name: "Shimron Hetmyer", role: "BATTER", nationality: "OVERSEAS", basePrice: 1.5 },
  { id: "player_028", name: "Romario Shepherd", role: "ALL-ROUNDER", nationality: "OVERSEAS", basePrice: 1 },
  { id: "player_029", name: "Noor Ahmad", role: "BOWLER", nationality: "OVERSEAS", basePrice: 1.5 },
  { id: "player_030", name: "Wanindu Hasaranga", role: "ALL-ROUNDER", nationality: "OVERSEAS", basePrice: 1.5 },
  { id: "player_031", name: "Jacob Bethell", role: "ALL-ROUNDER", nationality: "OVERSEAS", basePrice: 1 },
  { id: "player_032", name: "Lhuan-dre Pretorius", role: "WICKETKEEPER", nationality: "OVERSEAS", basePrice: 0.3 },
  { id: "player_033", name: "Tilak Varma", role: "BATTER", nationality: "INDIA", basePrice: 1.5 },
  { id: "player_034", name: "Yashasvi Jaiswal", role: "BATTER", nationality: "INDIA", basePrice: 2 },
  { id: "player_035", name: "Dhruv Jurel", role: "WICKETKEEPER", nationality: "INDIA", basePrice: 1 },
  { id: "player_036", name: "Riyan Parag", role: "ALL-ROUNDER", nationality: "INDIA", basePrice: 1.5 },
  { id: "player_037", name: "Nitish Kumar Reddy", role: "ALL-ROUNDER", nationality: "INDIA", basePrice: 1.5 },
  { id: "player_038", name: "Harshit Rana", role: "BOWLER", nationality: "INDIA", basePrice: 1 },
  { id: "player_039", name: "Mayank Yadav", role: "BOWLER", nationality: "INDIA", basePrice: 1.5 },
  { id: "player_040", name: "Naman Dhir", role: "ALL-ROUNDER", nationality: "INDIA", basePrice: 1 },
  { id: "player_041", name: "Ashutosh Sharma", role: "BATTER", nationality: "INDIA", basePrice: 1 },
  { id: "player_042", name: "Shashank Singh", role: "ALL-ROUNDER", nationality: "INDIA", basePrice: 1 },
  { id: "player_043", name: "Angkrish Raghuvanshi", role: "BATTER", nationality: "INDIA", basePrice: 0.5 },
  { id: "player_044", name: "Sai Sudharsan", role: "BATTER", nationality: "INDIA", basePrice: 1.5 },
  { id: "player_045", name: "Priyansh Arya", role: "BATTER", nationality: "INDIA", basePrice: 1 },
  { id: "player_046", name: "Vaibhav Sooryavanshi", role: "BATTER", nationality: "INDIA", basePrice: 1 },
  { id: "player_047", name: "Ayush Mhatre", role: "BATTER", nationality: "INDIA", basePrice: 1 },
  { id: "player_048", name: "Vipraj Nigam", role: "ALL-ROUNDER", nationality: "INDIA", basePrice: 0.5 },
  { id: "player_049", name: "Digvesh Rathi", role: "BOWLER", nationality: "INDIA", basePrice: 0.5 },
  { id: "player_050", name: "Suryansh Shedge", role: "ALL-ROUNDER", nationality: "INDIA", basePrice: 0.5 },
  { id: "player_051", name: "Karun Nair", role: "BATTER", nationality: "INDIA", basePrice: 0.5 }
];

function mergeSuppliedPlayerList() {
  const csvPath = path.join(dataDirectory, "2023-playerlist.csv");
  if (!fs.existsSync(csvPath)) return;
  const lines = fs.readFileSync(csvPath, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  const existingNames = new Set(players.map((player) => player.name.toLowerCase().replace(/[^a-z]/g, "")));
  let nextId = players.length + 1;
  for (const line of lines.slice(1)) {
    const values = parseCsvRow(line);
    const [nameRaw, roleRaw, priceRaw, nationRaw] = values;
    const name = String(nameRaw || "").replace(/\(.*?\)/g, "").replace(/^(WT-|C&|C)/, "").replace(/\s+/g, " ").trim();
    if (!name) continue;
    const key = name.toLowerCase().replace(/[^a-z]/g, "");
    if (existingNames.has(key)) continue;
    const roleText = String(roleRaw || "").toLowerCase();
    const role = roleText.includes("wicket") || roleText.includes("wk") ? "WICKETKEEPER" : roleText.includes("all") ? "ALL-ROUNDER" : roleText.includes("bow") ? "BOWLER" : "BATTER";
    const basePrice = parseBasePrice(priceRaw);
    const nationality = String(nationRaw || "").toLowerCase().includes("india") ? "INDIA" : "OVERSEAS";
    existingNames.add(key);
    players.push({ id: `player_${String(nextId++).padStart(3, "0")}`, name, role, nationality, basePrice });
  }
}

mergeSuppliedPlayerList();

function addMissingInternationalPlayers() {
  const additionalPlayers = [
    ["Abdul Samad", "ALL-ROUNDER", "INDIA", 0.5],
    ["Akash Deep", "BOWLER", "INDIA", 0.5],
    ["Anshul Kamboj", "ALL-ROUNDER", "INDIA", 0.5],
    ["Arshdeep Singh", "BOWLER", "INDIA", 1],
    ["Axar Patel", "ALL-ROUNDER", "INDIA", 1.5],
    ["Bhuvneshwar Kumar", "BOWLER", "INDIA", 1.5],
    ["Deepak Chahar", "BOWLER", "INDIA", 1],
    ["Deepak Hooda", "ALL-ROUNDER", "INDIA", 0.5],
    ["Devdutt Padikkal", "BATTER", "INDIA", 1],
    ["Ishan Kishan", "WICKETKEEPER", "INDIA", 1.5],
    ["Kuldeep Yadav", "BOWLER", "INDIA", 1.5],
    ["Mohammed Shami", "BOWLER", "INDIA", 1.5],
    ["Mohammed Siraj", "BOWLER", "INDIA", 1.5],
    ["Mukesh Kumar", "BOWLER", "INDIA", 0.5],
    ["Prasidh Krishna", "BOWLER", "INDIA", 1],
    ["Rahul Tripathi", "BATTER", "INDIA", 1],
    ["Ravi Bishnoi", "BOWLER", "INDIA", 1],
    ["Shivam Dube", "ALL-ROUNDER", "INDIA", 1.5],
    ["T Natarajan", "BOWLER", "INDIA", 1],
    ["Umran Malik", "BOWLER", "INDIA", 1],
    ["Washington Sundar", "ALL-ROUNDER", "INDIA", 1],
    ["Yash Thakur", "BOWLER", "INDIA", 0.5],
    ["Yuzvendra Chahal", "BOWLER", "INDIA", 1.5],
    ["Andre Russell", "ALL-ROUNDER", "OVERSEAS", 2],
    ["David Miller", "BATTER", "OVERSEAS", 1.5],
    ["David Warner", "BATTER", "OVERSEAS", 1.5],
    ["Devon Conway", "BATTER", "OVERSEAS", 1.5],
    ["Dewald Brevis", "BATTER", "OVERSEAS", 1],
    ["Faf du Plessis", "BATTER", "OVERSEAS", 1.5],
    ["Finn Allen", "WICKETKEEPER", "OVERSEAS", 1],
    ["Glenn Maxwell", "ALL-ROUNDER", "OVERSEAS", 1.5],
    ["Glenn Phillips", "WICKETKEEPER", "OVERSEAS", 1],
    ["Jofra Archer", "BOWLER", "OVERSEAS", 2],
    ["Jonny Bairstow", "WICKETKEEPER", "OVERSEAS", 1.5],
    ["Kane Williamson", "BATTER", "OVERSEAS", 1.5],
    ["Kagiso Rabada", "BOWLER", "OVERSEAS", 1.5],
    ["Kyle Mayers", "ALL-ROUNDER", "OVERSEAS", 1],
    ["Lockie Ferguson", "BOWLER", "OVERSEAS", 1.5],
    ["Marcus Stoinis", "ALL-ROUNDER", "OVERSEAS", 1.5],
    ["Maheesh Theekshana", "BOWLER", "OVERSEAS", 1],
    ["Matheesha Pathirana", "BOWLER", "OVERSEAS", 1.5],
    ["Quinton de Kock", "WICKETKEEPER", "OVERSEAS", 1.5],
    ["Reece Topley", "BOWLER", "OVERSEAS", 1],
    ["Rovman Powell", "BATTER", "OVERSEAS", 1],
    ["Sunil Narine", "ALL-ROUNDER", "OVERSEAS", 1.5],
    ["Tim David", "BATTER", "OVERSEAS", 1],
    ["Trent Boult", "BOWLER", "OVERSEAS", 1.5],
    ["Tristan Stubbs", "WICKETKEEPER", "OVERSEAS", 1],
    ["Venkatesh Iyer", "ALL-ROUNDER", "INDIA", 1.5],
    ["Will Jacks", "ALL-ROUNDER", "OVERSEAS", 1],
    ["Xavier Bartlett", "BOWLER", "OVERSEAS", 0.5],
    ["Adam Zampa", "BOWLER", "OVERSEAS", 1],
    ["Mitchell Owen", "ALL-ROUNDER", "OVERSEAS", 1],
    ["Cooper Connolly", "ALL-ROUNDER", "OVERSEAS", 0.5],
    ["Jamie Overton", "ALL-ROUNDER", "OVERSEAS", 1],
    ["Nathan Ellis", "BOWLER", "OVERSEAS", 1],
    ["Ben Dwarshuis", "ALL-ROUNDER", "OVERSEAS", 0.5],
    ["Bevon Jacobs", "BATTER", "OVERSEAS", 0.5],
    ["Kwena Maphaka", "BOWLER", "OVERSEAS", 0.5],
    ["Madhav Tiwari", "BOWLER", "INDIA", 0.3],
    ["Musheer Khan", "ALL-ROUNDER", "INDIA", 0.3],
    ["Pyla Avinash", "WICKETKEEPER", "INDIA", 0.3],
    ["Suryansh Shedge", "ALL-ROUNDER", "INDIA", 0.5],
    ["Tripurana Vijay", "ALL-ROUNDER", "INDIA", 0.3],
    ["Vishnu Vinod", "WICKETKEEPER", "INDIA", 0.3]
  ];

  const existingNames = new Set(players.map((player) => player.name.toLowerCase().replace(/[^a-z]/g, "")));
  let nextId = players.length + 1;
  for (const [name, role, nationality, basePrice] of additionalPlayers) {
    const key = name.toLowerCase().replace(/[^a-z]/g, "");
    if (existingNames.has(key)) continue;
    existingNames.add(key);
    players.push({ id: `player_${String(nextId++).padStart(3, "0")}`, name, role, nationality, basePrice });
  }
}

addMissingInternationalPlayers();
restorePersistedRooms();

const teamNames = ["MI", "CSK", "RCB", "KKR", "SRH", "DC", "RR", "PBKS", "GT", "LSG"];

function createRoom() {
  let code;
  do {
    code = crypto.randomBytes(3).toString("hex").toUpperCase();
  } while (rooms.has(code));

  const teams = Object.fromEntries(teamNames.map((teamId) => [
    teamId,
    { teamId, ownerId: null, ownerName: null, purse: STARTING_PURSE, squad: [] }
  ]));

  const room = {
    code,
    status: "lobby",
    hostId: null,
    players: new Map(),
    startingPurse: STARTING_PURSE,
    teams,
    auction: { index: 0, currentBid: players[0].basePrice, highestTeamId: null, bids: [], passedTeamIds: [] },
    aiTimer: null,
    auctionTimer: null,
    auctionEndsAt: null
  };
  rooms.set(code, room);
  return room;
}

function serializeRoom(room, viewerId = null) {
  return {
    code: room.code,
    status: room.status,
    hostId: room.hostId,
    startingPurse: room.startingPurse,
    users: [...room.players.values()].map(({ socketId, ...user }) => ({ ...user, isYou: socketId === viewerId })),
    teams: Object.values(room.teams).map(({ ownerId, ...team }) => ({
      ...team,
      occupied: Boolean(ownerId),
      isMine: ownerId === viewerId,
      validation: validateSquad(team)
    })),
    auction: {
      ...room.auction,
      passedTeamIds: room.auction.passedTeamIds,
      player: players[room.auction.index] || null,
      queueLength: Math.max(players.length - room.auction.index - 1, 0),
      secondsRemaining: room.auctionEndsAt ? Math.max(0, Math.ceil((room.auctionEndsAt - Date.now()) / 1000)) : 0
    },
    standings: room.status === "complete" ? rankTeams(room) : []
  };
}

function validateSquad(team) {
  const overseas = team.squad.filter((player) => player.nationality === "OVERSEAS").length;
  const indian = team.squad.length - overseas;
  const errors = [];
  if (team.squad.length < MIN_SQUAD_SIZE) errors.push(`Minimum squad size is ${MIN_SQUAD_SIZE}.`);
  if (team.squad.length > MAX_SQUAD_SIZE) errors.push(`Maximum squad size is ${MAX_SQUAD_SIZE}.`);
  if (overseas > MAX_OVERSEAS_PLAYERS) errors.push(`Maximum overseas players is ${MAX_OVERSEAS_PLAYERS}.`);
  return { valid: errors.length === 0, errors, overseas, indian, size: team.squad.length };
}

function scoreTeam(team) {
  const validation = validateSquad(team);
  const roleCounts = team.squad.reduce((counts, player) => {
    counts[player.role] = (counts[player.role] || 0) + 1;
    return counts;
  }, {});
  const roleScore =
    Math.min(roleCounts.BATTER || 0, 6) * 5 +
    Math.min(roleCounts.BOWLER || 0, 6) * 5 +
    Math.min(roleCounts["ALL-ROUNDER"] || 0, 4) * 7 +
    Math.min(roleCounts.WICKETKEEPER || 0, 2) * 6;
  const balanceScore = Math.max(0, 30 - Math.abs(18 - team.squad.length) * 2);
  const budgetScore = Math.min(team.purse, 40);
  const diversityScore = validation.overseas <= MAX_OVERSEAS_PLAYERS ? 15 : -20;
  return Math.round(roleScore + balanceScore + budgetScore + diversityScore + team.squad.length);
}

function rankTeams(room) {
  return Object.values(room.teams)
    .map((team) => ({ teamId: team.teamId, ownerName: team.ownerName || "AI Manager", purse: team.purse, squadSize: team.squad.length, validation: validateSquad(team), score: scoreTeam(team) }))
    .sort((left, right) => right.score - left.score);
}

function getRoom(socket, code) {
  const room = rooms.get(String(code || "").toUpperCase());
  if (!room || room.players.get(socket.id) === undefined) {
    throw new Error("You must join a valid room first.");
  }
  return room;
}

function nextBidAmount(currentBid, increment) {
  const step = currentBid < 2 ? 0.1 : currentBid < 10 ? 0.25 : 0.5;
  return Number((currentBid + Math.max(step, Number(increment) || 0)).toFixed(2));
}

function getBidError(team, player, amount) {
  if (team.squad.length >= MAX_SQUAD_SIZE) return "Your squad is full.";
  if (player.nationality === "OVERSEAS" && validateSquad(team).overseas >= MAX_OVERSEAS_PLAYERS) {
    return "Your team has reached the overseas-player limit.";
  }
  const remainingSlots = Math.max(0, MIN_SQUAD_SIZE - team.squad.length - 1);
  const minimumPrice = Math.min(...players.map((poolPlayer) => poolPlayer.basePrice));
  if (amount + remainingSlots * minimumPrice > team.purse) {
    return "Keep enough purse to complete your minimum squad.";
  }
  if (amount > team.purse) return "Your team cannot afford this bid.";
  return null;
}

function getAiBidLimit(team, player) {
  const roleCount = team.squad.filter((item) => item.role === player.role).length;
  const multiplier = roleCount < (AI_ROLE_TARGETS[player.role] || 2) ? 6 : 3;
  return Math.max(Number(player.basePrice) || 0.1, 0.1) * multiplier;
}

function shouldAiBid(team, player, amount, roll = Math.random()) {
  const basePrice = Math.max(Number(player.basePrice) || 0.1, 0.1);
  const bidLimit = getAiBidLimit(team, player);
  if (amount > bidLimit) return false;
  const roleCount = team.squad.filter((item) => item.role === player.role).length;
  const roleNeeded = roleCount < (AI_ROLE_TARGETS[player.role] || 2);
  const progress = Math.max(0, Math.min(1, (amount - basePrice) / Math.max(bidLimit - basePrice, 0.01)));
  const willingness = (roleNeeded ? 0.94 : 0.72) * (1 - progress * 0.72);
  return roll < willingness;
}

function broadcast(io, room) {
  for (const socketId of room.players.keys()) {
    io.to(socketId).emit("room:updated", serializeRoom(room, socketId));
  }
  persistRooms();
}

function persistRooms() {
  const roomsToSave = {};
  for (const [code, savedRoom] of rooms) {
    roomsToSave[code] = {
      code: savedRoom.code,
      status: savedRoom.status,
      hostId: savedRoom.hostId,
      startingPurse: savedRoom.startingPurse,
      teams: savedRoom.teams,
      auction: savedRoom.auction,
      users: [...savedRoom.players.values()].map(({ socketId, ...user }) => user)
    };
  }
  fs.writeFileSync(roomsFile, JSON.stringify(roomsToSave, null, 2), "utf8");
}

function removeRoom(room) {
  clearTimeout(room.aiTimer);
  clearTimeout(room.auctionTimer);
  room.auctionEndsAt = null;
  rooms.delete(room.code);
  persistRooms();
}

function scheduleAiBid(io, room) {
  clearTimeout(room.aiTimer);
  if (room.status !== "live") return;
  const lotIndex = room.auction.index;

  room.aiTimer = setTimeout(() => {
    if (room.status !== "live" || room.auction.index !== lotIndex) return;
    const player = players[room.auction.index];
    if (!player) return;
    const amount = nextBidAmount(room.auction.currentBid, 0);
    const availableAiTeams = Object.values(room.teams).filter((team) => {
      if (team.ownerId || team.teamId === room.auction.highestTeamId || room.auction.passedTeamIds.includes(team.teamId)) return false;
      return !getBidError(team, player, amount) && shouldAiBid(team, player, amount);
    }).sort((left, right) => {
      const leftNeed = left.squad.filter((item) => item.role === player.role).length;
      const rightNeed = right.squad.filter((item) => item.role === player.role).length;
      return leftNeed - rightNeed || right.purse - left.purse;
    });
    const topCandidates = availableAiTeams.slice(0, 3);
    const team = topCandidates[Math.floor(Math.random() * topCandidates.length)];
    if (!team) return;

    room.auction.currentBid = amount;
    room.auction.highestTeamId = team.teamId;
    room.auction.bids.push({ teamId: team.teamId, playerId: player.id, amount, at: Date.now(), ai: true });
    scheduleAuctionClose(io, room);
    broadcast(io, room);
    scheduleAiBid(io, room);
  }, 850);
}

function scheduleAuctionClose(io, room) {
  clearTimeout(room.auctionTimer);
  const lotIndex = room.auction.index;
  const endsAt = Date.now() + AUCTION_SECONDS * 1000;
  room.auctionEndsAt = endsAt;
  room.auctionTimer = setTimeout(() => {
    if (room.status === "live" && room.auction.index === lotIndex && room.auctionEndsAt === endsAt) {
      closeAuction(io, room);
    }
  }, AUCTION_SECONDS * 1000);
}

function closeAuction(io, room) {
  if (room.status !== "live" || !players[room.auction.index]) return false;
  clearTimeout(room.aiTimer);
  clearTimeout(room.auctionTimer);
  room.auctionEndsAt = null;
  const winningTeam = room.teams[room.auction.highestTeamId];
  const player = players[room.auction.index];
  if (winningTeam && player) {
    winningTeam.purse = Number((winningTeam.purse - room.auction.currentBid).toFixed(2));
    winningTeam.squad.push({ ...player, soldPrice: room.auction.currentBid });
  }
  room.auction.index += 1;
  room.auction.currentBid = players[room.auction.index]?.basePrice || 0;
  room.auction.highestTeamId = null;
  room.auction.bids = [];
  room.auction.passedTeamIds = [];
  if (!players[room.auction.index]) {
    room.status = "complete";
  } else {
    scheduleAuctionClose(io, room);
    scheduleAiBid(io, room);
  }
  broadcast(io, room);
  return true;
}

const app = express();
app.use((_request, response, next) => {
  response.header("Access-Control-Allow-Origin", "*");
  response.header("Access-Control-Allow-Headers", "Content-Type");
  response.header("Access-Control-Allow-Methods", "GET,OPTIONS");
  next();
});
app.get("/health", (_request, response) => response.json({ ok: true, rooms: rooms.size }));
app.get("/api/players", (_request, response) => {
  const nationCounts = players.reduce((counts, player) => {
    counts[player.nationality] = (counts[player.nationality] || 0) + 1;
    return counts;
  }, {});
  response.json({
    season: "custom",
    format: "mega-auction",
    startingPurse: STARTING_PURSE,
    poolLabel: "Mixed player pool · mega auction format",
    count: players.length,
    nationality: nationCounts,
    sets: [
      { id: "A", label: "Marquee", players: players.filter((player) => player.basePrice >= 2) },
      { id: "B", label: "Established", players: players.filter((player) => player.basePrice >= 1 && player.basePrice < 2) },
      { id: "C", label: "Emerging", players: players.filter((player) => player.basePrice < 1) }
    ],
    players
  });
});
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  socket.on("room:create", ({ name }, callback) => {
    const room = createRoom();
    room.hostId = socket.id;
    socket.join(room.code);
    room.players.set(socket.id, { socketId: socket.id, name: String(name || "Host").trim().slice(0, 30), teamId: null, human: true });
    persistRooms();
    callback({ ok: true, room: serializeRoom(room, socket.id) });
  });

  socket.on("room:join", ({ code, name }, callback) => {
    const room = rooms.get(String(code || "").toUpperCase());
    if (!room) return callback({ ok: false, error: "Room not found." });
    if (room.status !== "lobby") return callback({ ok: false, error: "This auction has already started." });
    if (room.players.size >= MAX_TEAMS) return callback({ ok: false, error: "This room is full." });
    socket.join(room.code);
    room.players.set(socket.id, { socketId: socket.id, name: String(name || "Player").trim().slice(0, 30), teamId: null, human: true });
    broadcast(io, room);
    callback({ ok: true, room: serializeRoom(room, socket.id) });
  });

  socket.on("team:select", ({ code, teamId }, callback) => {
    try {
      const room = getRoom(socket, code);
      const user = room.players.get(socket.id);
      if (room.status !== "lobby") throw new Error("Teams can only be selected in the lobby.");
      if (!room.teams[teamId]) throw new Error("That team does not exist.");
      if (room.teams[teamId].ownerId && room.teams[teamId].ownerId !== socket.id) throw new Error("That team is already taken.");
      if (user.teamId) {
        room.teams[user.teamId].ownerId = null;
        room.teams[user.teamId].ownerName = null;
      }
      user.teamId = teamId;
      room.teams[teamId].ownerId = socket.id;
      room.teams[teamId].ownerName = user.name;
      broadcast(io, room);
      callback({ ok: true });
    } catch (error) {
      callback({ ok: false, error: error.message });
    }
  });

  socket.on("auction:start", ({ code }, callback) => {
    try {
      const room = getRoom(socket, code);
      if (room.hostId !== socket.id) throw new Error("Only the host can start the auction.");
      if (room.players.size < MIN_HUMAN_PLAYERS) throw new Error("At least one player must join.");
      if (![...room.players.values()].every((user) => user.teamId)) throw new Error("Every player must select a team.");
      room.status = "live";
      scheduleAuctionClose(io, room);
      scheduleAiBid(io, room);
      broadcast(io, room);
      callback({ ok: true });
    } catch (error) {
      callback({ ok: false, error: error.message });
    }
  });

  socket.on("room:leave", ({ code }) => {
    const room = rooms.get(String(code || "").toUpperCase());
    if (!room || !room.players.has(socket.id)) return;
    const user = room.players.get(socket.id);
    if (user.teamId) {
      room.teams[user.teamId].ownerId = null;
      room.teams[user.teamId].ownerName = null;
    }
    room.players.delete(socket.id);
    socket.leave(room.code);
    if (room.hostId === socket.id) room.hostId = room.players.keys().next().value || null;
    if (room.players.size === 0) removeRoom(room);
    else broadcast(io, room);
  });

  socket.on("auction:bid", ({ code, increment }, callback) => {
    try {
      const room = getRoom(socket, code);
      const user = room.players.get(socket.id);
      const team = room.teams[user.teamId];
      const player = players[room.auction.index];
      if (room.status !== "live") throw new Error("The auction is not live.");
      if (!team) throw new Error("Select a team before bidding.");
      if (!player) throw new Error("There are no players left to bid on.");
      if (room.auction.highestTeamId === team.teamId) throw new Error("Your team already has the highest bid.");
      const amount = nextBidAmount(room.auction.currentBid, increment);
      const bidError = getBidError(team, player, amount);
      if (bidError) throw new Error(bidError);
      if (room.auction.passedTeamIds.includes(team.teamId)) throw new Error("You passed for this player.");
      room.auction.currentBid = amount;
      room.auction.highestTeamId = team.teamId;
      room.auction.bids.push({ teamId: team.teamId, playerId: player.id, amount, at: Date.now() });
      broadcast(io, room);
      scheduleAiBid(io, room);
      scheduleAuctionClose(io, room);
      callback({ ok: true });
    } catch (error) {
      callback({ ok: false, error: error.message });
    }
  });

  socket.on("auction:pass", ({ code }, callback) => {
    try {
      const room = getRoom(socket, code);
      const user = room.players.get(socket.id);
      const team = room.teams[user.teamId];
      if (room.status !== "live") throw new Error("The auction is not live.");
      if (!team) throw new Error("Select a team before passing.");
      if (!room.auction.passedTeamIds.includes(team.teamId)) room.auction.passedTeamIds.push(team.teamId);
      scheduleAiBid(io, room);
      broadcast(io, room);
      callback({ ok: true });
    } catch (error) {
      callback({ ok: false, error: error.message });
    }
  });

  socket.on("auction:close", ({ code, index }, callback) => {
    try {
      const room = getRoom(socket, code);
      if (room.hostId !== socket.id) throw new Error("Only the host can close bidding.");
      if (index !== room.auction.index) throw new Error("This lot has already closed.");
      if (!closeAuction(io, room)) throw new Error("There is no active lot to close.");
      callback({ ok: true });
    } catch (error) {
      callback({ ok: false, error: error.message });
    }
  });

  socket.on("disconnect", () => {
    for (const room of rooms.values()) {
      if (!room.players.has(socket.id)) continue;
      const user = room.players.get(socket.id);
      if (user.teamId) {
        room.teams[user.teamId].ownerId = null;
        room.teams[user.teamId].ownerName = null;
      }
      room.players.delete(socket.id);
      if (room.hostId === socket.id) room.hostId = room.players.keys().next().value || null;
      if (room.players.size === 0) removeRoom(room);
      else broadcast(io, room);
      break;
    }
  });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`FPL server listening on http://localhost:${PORT}`);
  });
}

module.exports = {
  app,
  closeAuction,
  createRoom,
  getAiBidLimit,
  getBidError,
  nextBidAmount,
  parseBasePrice,
  parseCsvRow,
  players,
  rooms,
  server,
  shouldAiBid,
  validateSquad,
  STARTING_PURSE
};
