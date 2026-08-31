# autodroid (Path A)

Local-first SHUT AI spine for Termux + Ollama.

## Layout

```
~/autodroid/
  bin/worker.py
  inbox/          # *.goal.json
  outbox/         # *.receipt.json
  workspace/
  logs/
  policy.json
```

## Quick start (Termux)

```bash
mkdir -p "$HOME/autodroid"/{inbox,outbox,workspace,logs,bin}
curl -fsSL -o "$HOME/autodroid/bin/worker.py" \
  https://raw.githubusercontent.com/proclean808/autodroid/main/bin/worker.py
# private repo: use gh auth or clone instead of raw curl
chmod +x "$HOME/autodroid/bin/worker.py"

# ensure Ollama is up with qwen3.5:4b
curl -sf http://127.0.0.1:11434/api/tags

python3 "$HOME/autodroid/bin/worker.py" --once
```

## Policy

`allow_shell: false` until a grant-wrapped executor exists.
No Accessibility / KiraService until separately reviewed.

## Status

Path A only: inbox → Ollama plan → receipt. No device side effects.
