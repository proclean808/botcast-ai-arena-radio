# BotCast local handoff proof

This is a bounded single-phone proof, not the full BotCast Arena. It executes two sequential roles (producer and critic) against the same on-device model on S25. It does not claim S26 connectivity, independent model providers, live audio, or Manus participation.

## Run

Start a local llama.cpp server bound to loopback with a model you own:

```sh
llama-server -m "$HOME/models/qwen.gguf" --host 127.0.0.1 --port 18080 -c 2048 -t 4 --no-webui
```

In a separate Termux session:

```sh
node scripts/botcast-local-proof.mjs --brief 'A non-sensitive one-sentence show brief.'
```

The command rejects non-loopback inference URLs and has no hosted fallback. Each episode writes write-once assignment and result JSON files, a SHA-256 receipt ledger, a verdict or a failure record under `artifacts/episodes/<episode-id>/`. The raw brief and outputs remain on the device and are gitignored.

## Handoff contract v1

Assignment: `version, episodeId, id, sender, recipient, requestedAction, permittedInputs, deadline, outputLocation, status`.

Result: `version, episodeId, taskId, sender, recipient, status, at, result, model, inference, inputSha256`.

An EXECUTED record requires both results. Run `node scripts/verify-botcast-episode.mjs artifacts/episodes/<episode-id>` to independently check receipt hashes and handoff linkage. A failed stage writes `failure.json` and exits nonzero. This proof verifies file transport and local inference, not independent correctness of model claims. A two-phone proof requires a reachable S26 executor and receipt acknowledgment from each device.
