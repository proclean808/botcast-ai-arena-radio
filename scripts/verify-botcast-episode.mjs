import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const folder = resolve(process.argv[2] || "");
if (!process.argv[2]) throw new Error("Usage: node scripts/verify-botcast-episode.mjs <episode-folder>");
const read = (name) => readFileSync(resolve(folder, name), "utf8");
const hash = (body) => createHash("sha256").update(body).digest("hex");
const rows = read("ledger.jsonl").trim().split("\n").map(JSON.parse);
const expected = ["outline.assignment.json", "outline.result.json",
  "critique.assignment.json", "critique.result.json", "verdict.json"];
if (rows.length !== expected.length) throw new Error("Incomplete ledger");
for (let i = 0; i < expected.length; i++) {
  if (rows[i].file !== expected[i] || rows[i].sha256 !== hash(read(expected[i])))
    throw new Error(`Receipt mismatch: ${expected[i]}`);
}
const data = (name) => JSON.parse(read(name));
const outline = data(expected[0]);
const outlineResult = data(expected[1]);
const critique = data(expected[2]);
const critiqueResult = data(expected[3]);
const verdict = data(expected[4]);
if (outline.episodeId !== verdict.episodeId || critique.episodeId !== verdict.episodeId ||
    outlineResult.episodeId !== verdict.episodeId || critiqueResult.episodeId !== verdict.episodeId ||
    outlineResult.taskId !== outline.id || critiqueResult.taskId !== critique.id ||
    outlineResult.inputSha256 !== hash(JSON.stringify(outline.permittedInputs)) ||
    critiqueResult.inputSha256 !== hash(JSON.stringify(critique.permittedInputs)) ||
    critique.permittedInputs.outline !== outlineResult.result ||
    verdict.status !== "EXECUTED")
  throw new Error("Handoff linkage mismatch");
console.log(JSON.stringify({ episodeId: verdict.episodeId, status: "VERIFIED",
  scope: "single-phone file handoff and receipt integrity", receipts: rows.length }));
