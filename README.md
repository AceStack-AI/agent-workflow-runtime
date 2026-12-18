# Agent Workflow Runtime

An offline publication assistant for an internal announcements desk. A runner reads a typed tool catalog, asks for approval before recording a publish effect, and uses a local checkpoint to display progress. The "publish" tool only writes to the synthetic in-memory desk. No external service, shell, network or credential is involved.

```sh
npm ci
npm start
npm test
```

Requires Node.js 22+ and Git. The CLI runs a fixed sample with `fixtures/desk.json` and prints the session, recorded effects and trace. The project separates `src/app/` state transitions from `src/protocol/` tool contracts, `src/adapter/` local fixture data and `src/storage/` checkpoints/effects. Run `node --test test/smoke.test.mjs` for unaffected behavior.

Open a pinned challenge through [AceStack AI](https://acestack.ai/repository-interview). Preserve explicit approval and public tool response shape. Submit a trace and a test that proves the outcome after a replay.

## Challenge · Validate the exact tool result

A transient tool failure or an unexpected payload should never be accepted as a successful step. Use the selected tool's result contract, check the response belongs to the same session and tool, and distinguish temporary provider failures from malformed results. Keep valid generic tool replies and explicit approval for side effects. Add tests that identify which result belongs to a retry and which should stop the workflow.
