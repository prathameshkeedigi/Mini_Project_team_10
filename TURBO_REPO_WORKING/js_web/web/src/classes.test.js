// Guard for the UI restyle: every class the page uses must have a rule in style.css,
// so a CSS change can never silently drop a state colour or a layout block.
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { STATES } from "./state.js";

const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const css = read("./style.css");
const hasRule = (c) => new RegExp(`\\.${c}(?![\\w-])`).test(css);

describe("classes", () => {
  it("every literal className in App.jsx has a CSS rule", () => {
    const used = [...read("./App.jsx").matchAll(/className="([^"]+)"/g)].flatMap((m) => m[1].split(" "));
    expect(used.filter((c) => !hasRule(c))).toEqual([]);
  });

  it("every task state, chip, task box and message class has a CSS rule", () => {
    expect([...STATES, "chip", "task", "msg", "bad", "hl", "dim"].filter((c) => !hasRule(c))).toEqual([]);
  });
});
