import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

const compiled = ts.transpileModule(
  fs.readFileSync(new URL("../components/aurora/NetworkCanvas.tsx", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } },
).outputText;

function mount(reduced = false) {
  const effects = [], frames = new Map(), documentEvents = new Map(), heroEvents = new Map();
  let frameId = 0, paints = 0, resize, intersect;
  const media = (matches) => ({
    matches, listeners: new Set(),
    addEventListener(_, listener) { this.listeners.add(listener); },
    removeEventListener(_, listener) { this.listeners.delete(listener); },
    set(value) { this.matches = value; this.listeners.forEach((listener) => listener()); },
  });
  const motion = media(reduced), theme = media(false);
  const context = {
    clearRect() { paints++; }, setTransform() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {}, fill() {},
    arc(x, y) { assert.ok(Number.isFinite(x) && Number.isFinite(y)); },
  };
  const hero = {
    getBoundingClientRect: () => ({ width: 900, height: 600, left: 0, top: 0 }),
    addEventListener: (name, callback) => heroEvents.set(name, callback),
    removeEventListener: (name) => heroEvents.delete(name),
  };
  const canvas = { parentElement: hero, getContext: () => context, getBoundingClientRect: hero.getBoundingClientRect };
  const document = {
    hidden: false,
    addEventListener: (name, callback) => documentEvents.set(name, callback),
    removeEventListener: (name) => documentEvents.delete(name),
  };
  const exports = {};
  vm.runInNewContext(compiled, {
    exports, performance: { now: () => 100 }, document,
    window: { devicePixelRatio: 3, matchMedia: (query) => query.includes("reduced-motion") ? motion : theme },
    requestAnimationFrame(callback) { frames.set(++frameId, callback); return frameId; },
    cancelAnimationFrame: (id) => frames.delete(id),
    ResizeObserver: class { constructor(callback) { resize = callback; } observe() {} disconnect() {} },
    IntersectionObserver: class { constructor(callback) { intersect = callback; } observe() {} disconnect() {} },
    require(name) {
      if (name === "react") return { useRef: () => ({ current: canvas }), useEffect: (effect) => effects.push(effect) };
      if (name === "react/jsx-runtime") return { jsx: () => null };
      throw new Error(`Unexpected dependency: ${name}`);
    },
  });
  exports.default({});
  const cleanup = effects[0]();
  return { canvas, context, motion, theme, frames, document, documentEvents, heroEvents, cleanup,
    get paints() { return paints; }, resize: () => resize(), visible: (value) => intersect([{ isIntersecting: value }]) };
}

test("reduced motion draws a static network, also after resizing or a theme change", () => {
  const state = mount(true);
  assert.equal(state.frames.size, 0);
  assert.equal(state.canvas.width, 1575, "pixel ratio is capped at 1.75");
  const initialPaints = state.paints;
  state.resize();
  assert.equal(state.paints, initialPaints + 1);
  state.theme.set(true);
  assert.equal(state.paints, initialPaints + 2);
  assert.equal(state.frames.size, 0);
  state.cleanup();
});

test("animation responds to live motion preferences, visibility, and component cleanup", () => {
  const state = mount();
  assert.equal(state.frames.size, 1);
  state.motion.set(true);
  assert.equal(state.frames.size, 0);
  state.motion.set(false);
  assert.equal(state.frames.size, 1);
  state.document.hidden = true;
  state.documentEvents.get("visibilitychange")();
  assert.equal(state.frames.size, 0);
  state.document.hidden = false;
  state.visible(false);
  assert.equal(state.frames.size, 0);
  state.visible(true);
  assert.equal(state.frames.size, 1);
  state.cleanup();
  assert.equal(state.frames.size, 0);
  assert.equal(state.documentEvents.size, 0);
  assert.equal(state.heroEvents.size, 0);
  assert.equal(state.motion.listeners.size, 0);
  assert.equal(state.theme.listeners.size, 0);
});
