import test from "node:test";
import assert from "node:assert/strict";
import { Chess } from "chess.js";
import { applyChessMove, describeGame } from "../lib/chess-state.ts";

test("moves retain threefold repetition history without mutating the previous game", () => {
  let game = new Chess();
  for (const [from, to] of [
    ["g1", "f3"],
    ["g8", "f6"],
    ["f3", "g1"],
    ["f6", "g8"],
    ["g1", "f3"],
    ["g8", "f6"],
    ["f3", "g1"],
    ["f6", "g8"],
  ]) {
    const previous = game;
    const fen = game.fen();
    game = applyChessMove(game, from, to).game;
    assert.equal(previous.fen(), fen);
  }
  assert.equal(game.history().length, 8);
  assert.equal(game.isThreefoldRepetition(), true);
  assert.equal(describeGame(game), "Draw by repetition");
});
test("moves retain a custom starting position and support engine underpromotion", () => {
  const game = new Chess("7k/P7/8/8/8/8/8/7K w - - 0 1");
  const next = applyChessMove(game, "a7", "a8", "n").game;
  assert.equal(next.get("a8").type, "n");
  assert.equal(game.get("a7").type, "p");
});
test("illegal moves do not alter the game", () => {
  const game = new Chess();
  const fen = game.fen();
  assert.throws(() => applyChessMove(game, "e2", "e5"));
  assert.equal(game.fen(), fen);
});
