# S25 local handoff evidence — 2026-11-13

- Device: Samsung SM-S938U1, Termux via Remote Desktop Commander, online at execution.
- Runtime: `llama-server` bound to `127.0.0.1:18080`; model file `qwen.gguf` SHA-256 `7671c0c304e6ce5a7fc577bcb12aba01e2c155cc2efd29b2213c95b18edaf6ed`.
- Episode: `fa1d9e05-bb53-4437-aaa4-fa3fd1c7f53f`.
- Input: non-sensitive brief about a weekly founder show turning a venture idea into customer interview questions.
- Producer output: three outline beats; critic received that exact outline and returned a response. The critic repeated the outline and did not supply a useful critique; show quality remains unverified.
- Independent verifier: `VERIFIED`, scope `single-phone file handoff and receipt integrity`, five SHA-256 receipts.
- Ledger SHA-256: `b0f54cfcb1c69829a10168137b4f4807916c049a61c160714dd1124909a2e01d` (local file on S25, not committed).
- Negative check: modified a copy of `outline.result.json`; verifier exited nonzero (`PASS: tampered receipt rejected`).
- Failed alternate path: Claude Code 2.1.112 returned HTTP 401 `OAuth access token is invalid`; it was not used for the successful proof.
- Limits: one S25 and one local model, two sequential roles. S26, Manus, independent model contributors, live audio, and deployed UI are not verified by this episode.

To reproduce: run the commands in `BOTCAST_LOCAL_PROOF.md`; then run the verifier against the printed episode folder. Local receipt contents stay on S25. This record is a summary of observed outputs, not an attestation from a second device.
- Build gates on S25: `npm ci --ignore-scripts` installed 418 packages; `npm run typecheck` exit 0; `npm run build` exit 0 (client and SSR bundles).
- Browser smoke attempted on S25: FAILED before launch because Playwright reports `Unsupported platform: android`. Mobile/desktop visual QA remains pending on a supported browser runtime.
