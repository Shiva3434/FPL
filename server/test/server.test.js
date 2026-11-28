const test = require("node:test");
const assert = require("node:assert/strict");
const { closeAuction, createRoom, getAiBidLimit, getBidError, nextBidAmount, parseBasePrice, parseCsvRow, players, rooms, shouldAiBid, STARTING_PURSE } = require("../src/server");

test("CSV rows preserve commas inside quoted player names", () => {
  assert.deepEqual(parseCsvRow('"Player, Jr.",Batsman,"INR 50 Lakhs(R)",India'), [
    "Player, Jr.",
    "Batsman",
    "INR 50 Lakhs(R)",
    "India"
  ]);
});

test("auction prices are normalized to crore units", () => {
  assert.equal(parseBasePrice("INR 50 Lakhs(R)"), 0.5);
  assert.equal(parseBasePrice("INR 2.60 Crores(R)"), 2.6);
  assert.equal(parseBasePrice("INR 4Cr(R)"), 4);
});

test("new rooms start as mega auctions with empty squads and equal purses", () => {
  const room = createRoom();
  try {
    assert.equal(room.startingPurse, 125);
    assert.equal(Object.keys(room.teams).length, 10);
    assert.ok(Object.values(room.teams).every((team) => team.purse === STARTING_PURSE && team.squad.length === 0));
  } finally {
    rooms.delete(room.code);
  }
});

test("bids use the auction increment and preserve minimum squad funds", () => {
  const team = { purse: 10, squad: [] };
  assert.equal(nextBidAmount(1.5, 0.25), 1.75);
  assert.equal(nextBidAmount(2, 0.1), 2.25);
  assert.match(getBidError(team, players[0], 7), /minimum squad/i);
  assert.equal(getBidError(team, players[0], 2.25), null);
});

test("a team cannot exceed the overseas player limit", () => {
  const team = {
    purse: 120,
    squad: Array.from({ length: 8 }, () => ({ nationality: "OVERSEAS" }))
  };
  const overseasPlayer = { nationality: "OVERSEAS" };
  assert.match(getBidError(team, overseasPlayer, 1), /overseas-player limit/i);
});

test("AI bids more for needed roles and stops above its player value limit", () => {
  const batter = players.find((player) => player.role === "BATTER");
  const roleNeededTeam = { purse: 120, squad: [] };
  const roleFilledTeam = {
    purse: 120,
    squad: Array.from({ length: 6 }, () => ({ role: "BATTER" }))
  };

  assert.equal(getAiBidLimit(roleNeededTeam, batter), batter.basePrice * 6);
  assert.equal(getAiBidLimit(roleFilledTeam, batter), batter.basePrice * 3);
  assert.equal(shouldAiBid(roleNeededTeam, batter, batter.basePrice + 0.25, 0.9), true);
  assert.equal(shouldAiBid(roleNeededTeam, batter, batter.basePrice * 6 + 0.25, 0), false);
});

test("closing the final lot settles it once and completes the auction", () => {
  const room = createRoom();
  room.status = "live";
  room.auction.index = players.length - 1;
  room.auction.currentBid = players[room.auction.index].basePrice;
  room.auction.highestTeamId = "MI";
  const startingPurse = room.teams.MI.purse;
  const soldPrice = room.auction.currentBid;
  rooms.delete(room.code);
  const io = { to: () => ({ emit: () => {} }) };

  assert.equal(closeAuction(io, room), true);
  assert.equal(room.status, "complete");
  assert.equal(room.auction.index, players.length);
  assert.equal(room.teams.MI.squad.length, 1);
  assert.equal(room.teams.MI.purse, Number((startingPurse - soldPrice).toFixed(2)));
  assert.equal(closeAuction(io, room), false);
});
