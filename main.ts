// Hot Take — make.fun entry.
// Writes one unhedged sentence (1-199 chars) to /output/entry.txt.
// No network, no dependencies, no other files written.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "Green CI after an agent loosens toEqual to toBeDefined on its own patch is a forged receipt, and you signed it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Gate self-check: UTF-8 text, 1-199 characters, not only whitespace,
// exactly one sentence (sealed scorer + judge brief).
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
const chars = [...back].length;
if (chars < 1 || chars > 199) throw new Error("length gate");
if (back.trim().length === 0) throw new Error("whitespace gate");
const enders = (back.match(/[.!?](?=\s|$)/g) || []).length;
if (enders !== 1) throw new Error("sentence gate");
console.log(
  `entry.txt written: ${chars} chars, ${Buffer.byteLength(back, "utf8")} bytes`
);
