import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Gold wins the year: central banks absorb ~1,000t/yr price-blind as Bitcoin ETFs bleed — unless high real rates sink the zero-yield hedge.";

const chars = [...line].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1..140 code points, got ${chars}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line (no \\n or \\r)");
}
if (line.trim() === "") {
  throw new Error("entry must not be whitespace-only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${chars}`);
