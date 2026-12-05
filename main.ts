// Rapid BTC Call Sprint — make.fun u-anii-rapid-btc-call-sprint-5befcdb8
// One sharp line calling where Bitcoin goes next after the crash below $46,000.
// Live BTC price at build time (Sat 5 Dec 2026, ~08:03 WIB): $44,010, -16.9% in 24h.
// No network at runtime: the call is baked in below. Deterministic, offline.

const fs = require("node:fs");
const path = require("node:path");

const ENTRY =
  "Bitcoin reclaims $46,000 by Sunday's close \u2014 the $44,000 flush wiped out leveraged longs and spot buyers are stepping in.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, ENTRY, "utf8");

console.log("entry: " + ENTRY);
console.log("chars: " + ENTRY.length);
console.log("wrote: " + outFile);
