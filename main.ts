import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Di laptopku jalan karena TZ=Asia/Jakarta; di server UTC, cron tengah malam mundur 7 jam—laporan lahir kemarin.";

function gate(t: string): boolean {
  const n = [...t].length;
  if (n < 1 || n > 200) return false;
  if (t.trim().length === 0) return false;
  if (!t.includes("Asia/Jakarta")) return false;
  if (!t.includes("UTC")) return false;
  if (!t.toLowerCase().includes("cron")) return false;
  return true;
}

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assert(gate(entry), "entry must pass gate");
assert(!gate(""), "empty must fail");
assert(!gate("Asia/Jakarta UTC cron " + "x".repeat(200)), "overlong must fail");
assert(!gate("Di laptopku jalan, entah kenapa di server tidak."), "incomplete must fail");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
const back = readFileSync(outPath, "utf8");
assert(back === entry, "read-back must be identical");

console.log(entry);
console.log([...entry].length);
