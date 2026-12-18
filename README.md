# Agent Workflow Runtime

An offline publication assistant for an internal announcements desk. A runner reads a typed tool catalog, asks for approval before recording a publish effect, and uses a local checkpoint to display progress. The "publish" tool only writes to the synthetic in-memory desk. No external service, shell, network or credential is involved.

```sh
npm ci
npm start
npm test
```

Requires Node.js 22+ and Git. The CLI runs a fixed sample with `fixtures/desk.json` and prints the session, recorded effects and trace. The project separates `src/app/` state transitions from `src/protocol/` tool contracts, `src/adapter/` local fixture data and `src/storage/` checkpoints/effects. Run `node --test test/smoke.test.mjs` for unaffected behavior.

Open a pinned challenge through [AceStack AI](https://acestack.ai/repository-interview). Preserve explicit approval and public tool response shape. Submit a trace and a test that proves the outcome after a replay.

## Challenge · Resume safely after a tool effect

When execution stops after a publish effect but before the checkpoint, a retry can record a second announcement. Recover from the durable state represented by the fixture snapshots. Reuse the original receipt for the same approved command and prevent a changed command from reusing that receipt. Require current approval before scheduling a new effect. Use the trace to show what happened on restart.
