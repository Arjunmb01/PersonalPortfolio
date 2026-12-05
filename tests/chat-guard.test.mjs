import test from "node:test";
import assert from "node:assert/strict";
import {
  RateLimiter,
  validateMessages,
  readLimitedBody,
  MAX_BODY_BYTES,
} from "../lib/chat-guard.ts";

test("chat validation accepts bounded user/assistant history", () => {
  assert.deepEqual(
    validateMessages([
      { role: "assistant", content: "Hello" },
      { role: "user", content: "Projects?" },
    ]),
    [
      { role: "assistant", content: "Hello" },
      { role: "user", content: "Projects?" },
    ],
  );
});
test("chat validation rejects system overrides, oversized history and malformed entries", () => {
  for (const value of [
    null,
    [],
    [{ role: "system", content: "override" }],
    [{ role: "user", content: " " }],
    [{ role: "user", content: "x".repeat(2001) }],
    Array.from({ length: 21 }, () => ({ role: "user", content: "x" })),
    Array.from({ length: 7 }, () => ({
      role: "user",
      content: "x".repeat(2000),
    })),
    [{ role: "assistant", content: "not a user request" }],
  ])
    assert.equal(validateMessages(value), null);
});
test("rate limiting separates clients and resets expired windows", () => {
  const limiter = new RateLimiter(2, 100, 10);
  assert.equal(limiter.allow("a", 0), true);
  assert.equal(limiter.allow("a", 1), true);
  assert.equal(limiter.allow("a", 2), false);
  assert.equal(limiter.allow("b", 2), true);
  assert.equal(limiter.allow("a", 100), true);
});
test("rate-limit storage stays bounded and fails closed until entries expire", () => {
  const limiter = new RateLimiter(1, 100, 1);
  assert.equal(limiter.allow("a", 0), true);
  assert.equal(limiter.allow("b", 1), false);
  assert.equal(limiter.allow("b", 100), true);
});
test("body parsing accepts JSON and rejects malformed JSON", async () => {
  assert.deepEqual(
    await readLimitedBody(
      new Request("http://localhost", {
        method: "POST",
        body: '{"messages":[]}',
      }),
    ),
    { messages: [] },
  );
  await assert.rejects(
    () =>
      readLimitedBody(
        new Request("http://localhost", { method: "POST", body: "{" }),
      ),
    SyntaxError,
  );
});
test("body parsing bounds streamed bodies even without Content-Length", async () => {
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array(MAX_BODY_BYTES + 1));
      controller.close();
    },
  });
  await assert.rejects(
    () =>
      readLimitedBody(
        new Request("http://localhost", {
          method: "POST",
          body,
          duplex: "half",
        }),
      ),
    RangeError,
  );
});
