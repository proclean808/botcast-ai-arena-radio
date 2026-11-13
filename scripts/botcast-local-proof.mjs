import { createHash, randomUUID } from "node:crypto";
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const value = (flag, fallback) => {
  const index = args.indexOf(flag);
  return index < 0 ? fallback : args[index + 1];
};
const brief = value("--brief", "");
if (!brief || brief.length > 1000) {
  console.error("Supply a non-sensitive --brief (1-1000 characters).");
  process.exit(2);
}
const endpoint = new URL(process.env.BOTCAST_LOCAL_URL || "http://127.0.0.1:18080");
if (!["127.0.0.1", "localhost", "[::1]"].includes(endpoint.hostname) || endpoint.protocol !== "http:") {
  throw new Error("This proof accepts only a loopback model server; no cloud fallback.");
}
const root = resolve(value("--out", "artifacts/episodes"));
const id = randomUUID();
const folder = resolve(root, id);
mkdirSync(folder, { recursive: true });
const ledger = resolve(folder, "ledger.jsonl");
const now = () => new Date().toISOString();
const sha256 = (s) => createHash("sha256").update(s).digest("hex");
function record(name, data) {
  const body = JSON.stringify(data, null, 2) + "\n";
  writeFileSync(resolve(folder, name), body, { flag: "wx", mode: 0o600 });
  appendFileSync(ledger, JSON.stringify({ at: now(), file: name, sha256: sha256(body), state: data.status }) + "\n");
}
async function getJson(path, options) {
  const response = await fetch(new URL(path, endpoint), { ...options, signal: AbortSignal.timeout(120000) });
  if (!response.ok) throw new Error(`Local inference HTTP ${response.status}`);
  return response.json();
}
async function execute(task, prompt, model) {
  record(`${task.id}.assignment.json`, task);
  const data = await getJson("/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, temperature: 0.2, max_tokens: 200, messages: [
      { role: "system", content: "Complete only the assigned role. Return concise plain text. No external tools or sources." },
      { role: "user", content: prompt },
    ] }),
  });
  const result = data.choices?.[0]?.message?.content?.trim();
  if (!result) throw new Error(`Empty local inference result for ${task.id}`);
  record(`${task.id}.result.json`, {
    version: 1, episodeId: id, taskId: task.id, sender: task.recipient,
    recipient: "coordinator", status: "EXECUTED", at: now(),
    result, model, inference: "on-device llama.cpp on S25",
    inputSha256: sha256(JSON.stringify(task.permittedInputs)),
  });
  return result;
}
try {
  const models = await getJson("/v1/models");
  const model = models.models?.[0]?.model;
  if (!model) throw new Error("No local model advertised");
  const deadline = new Date(Date.now() + 5 * 60_000).toISOString();
  const outlineTask = { version: 1, episodeId: id, id: "outline", sender: "coordinator",
    recipient: "producer", requestedAction: "Draft a show outline", permittedInputs: { brief },
    deadline, outputLocation: "outline.result.json", status: "AUTHORIZED" };
  const outline = await execute(outlineTask, `Brief: ${brief}\nWrite exactly three short outline beats.`, model);
  const critiqueTask = { version: 1, episodeId: id, id: "critique", sender: "coordinator",
    recipient: "critic", requestedAction: "Critique the outline", permittedInputs: { brief, outline },
    deadline, outputLocation: "critique.result.json", status: "AUTHORIZED" };
  const critique = await execute(critiqueTask,
    `Brief: ${brief}\nOutline: ${outline}\nIn two short sentences: name one specific strength, then name one missing customer interview question to add. Do not repeat the outline.`, model);
  record("verdict.json", { version: 1, episodeId: id, status: "EXECUTED", at: now(),
    device: "S25 (SM-S938U1)", transport: "local files", inference: "on-device llama.cpp",
    model, tasks: ["outline", "critique"], note: "Two sequential roles on one phone and one local model; S26 participation is unverified." });
  console.log(JSON.stringify({ episodeId: id, folder, status: "EXECUTED", outline, critique, model }, null, 2));
} catch (error) {
  record("failure.json", { version: 1, episodeId: id, status: "FAILED", at: now(), error: String(error) });
  console.error(JSON.stringify({ episodeId: id, folder, status: "FAILED", error: String(error) }));
  process.exitCode = 1;
}
