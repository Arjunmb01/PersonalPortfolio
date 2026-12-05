import test from "node:test";
import assert from "node:assert/strict";
import RedoxChessEngine from "../utils/redoxchessEngine.ts";

class FakeWorker {
  static latest;
  messages = [];
  terminated = false;
  constructor() {
    FakeWorker.latest = this;
  }
  postMessage(message) {
    this.messages.push(message);
  }
  terminate() {
    this.terminated = true;
  }
  emit(message) {
    this.onmessage?.({ data: message });
  }
}
test("engine waits for readiness and drops cancelled search results before starting a new search", async () => {
  const original = globalThis.Worker;
  globalThis.Worker = FakeWorker;
  const engine = new RedoxChessEngine();
  try {
    const initialized = engine.init();
    const worker = FakeWorker.latest;
    assert.equal(engine.isReady, false);
    worker.emit("readyok");
    await initialized;
    const results = [];
    engine.setPosition("first");
    engine.getBestMove((move) => results.push(["first", move]));
    engine.stop();
    engine.setPosition("second");
    engine.getBestMove((move) => results.push(["second", move]));
    worker.emit("bestmove e2e4");
    assert.deepEqual(results, []);
    assert.ok(worker.messages.includes("position fen second"));
    worker.emit("bestmove a7a8n");
    assert.deepEqual(results, [["second", "a7a8n"]]);
    engine.quit();
    assert.equal(worker.terminated, true);
    assert.equal(engine.isReady, false);
  } finally {
    engine.quit();
    globalThis.Worker = original;
  }
});
test("worker failures reject initialization and release the worker", async () => {
  const original = globalThis.Worker;
  globalThis.Worker = FakeWorker;
  const engine = new RedoxChessEngine();
  try {
    const initialized = engine.init();
    const worker = FakeWorker.latest;
    worker.onerror();
    await assert.rejects(initialized, /failed to load/);
    assert.equal(worker.terminated, true);
  } finally {
    engine.quit();
    globalThis.Worker = original;
  }
});
