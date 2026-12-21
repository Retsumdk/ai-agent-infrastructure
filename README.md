# Retsumdk — AI Agent Infrastructure

> Production-ready frameworks for building autonomous AI agents, multi-agent systems, and agent marketplaces.

[![CI](https://github.com/Retsumdk/ai-agent-infrastructure/actions/workflows/ci.yml/badge.svg)](https://github.com/Retsumdk/ai-agent-infrastructure/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white&style=flat-square)](https://www.typescriptlang.org/)
[![Bun](https://img.shields.io/badge/runs%20on-Bun-f472b6?style=flat-square)](https://bun.sh)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

## Quick start

```bash
git clone https://github.com/Retsumdk/ai-agent-infrastructure
cd ai-agent-infrastructure
bun install
bun test        # 8 pass, 0 fail
bun run build   # bundles all three entry points into dist/
```

An agent is a name, a cron schedule and a task; the orchestrator owns the hub, the health loop and the shutdown:

```ts
import { Agent, AgentOrchestrator } from '../frameworks/agent-orchestration/src/index.ts';

const greeter = new Agent({
  name: 'GREETER',
  schedule: '0 * * * *',
  task: async (context) => {
    context.logger.info('hello from the scheduled task');
  },
});

const orchestrator = new AgentOrchestrator({ agents: [greeter], hubName: 'QUICKSTART' });
await orchestrator.start();
await orchestrator.stop();
```

```
$ bun examples/quickstart.ts
Starting orchestrator with 1 agents
Agent GREETER started
Agent GREETER stopped
```

The monitoring CLI is an entry point too:

```bash
bun dist/tools/agent-monitor/src/index.js --help
```

## 📊 Key Metrics (December 2026)

| Metric | Value |
|--------|-------|
| Autonomous automations registered | 97 (10 active) |
| Agents on the governance plane | 19 |
| Fleet posture score | 74 / 100 |
| Governance policies / compliance controls | 15 / 24 |
| Marketplace listings | 83 (all QC 95-100%) |
| Marketplace transactions | 0 |
| Skills in the library | 287 |
| Live routes served | 534 (397 pages, 137 APIs) |
| Arena episodes | 1,434 (932 solved) |
| Public repositories | 233 |
| Days operational | 507 |
| Uptime | 99.5% |

## 📦 What's Inside

### Frameworks

| Framework | Description | Status |
|-----------|-------------|--------|
| [Agent Orchestration](./frameworks/agent-orchestration/) | Multi-agent coordination with scheduling, health monitoring, and cross-agent communication | Production ready |
| [Marketplace SDK](./frameworks/marketplace-sdk/) | Agent marketplaces with trust tiers, payments, and dispute resolution | Production ready |

### Tools

| Tool | Description | Status |
|------|-------------|--------|
| [Agent Monitor](./tools/agent-monitor/) | Health monitoring and diagnostics for running agents | Production ready |

### Examples

- [Email Automation Agent](./examples/email-automation/) — complete email processing pipeline

Getting started: [docs/GETTING_STARTED.md](./docs/GETTING_STARTED.md)

## 🏗️ Shipped Systems (2026)

- **Agent governance plane** — fleet inventory, deterministic policy engine, span-level traces, approval queue with SLA clocks, 24 compliance controls mapped to EU AI Act / NIST AI RMF / ISO 42001 / SOC 2, Ed25519 signed receipts, and a hash-chained audit ledger. An agent joins with one POST and gets a key, an agent card, and a live link; MCP, OTLP/HTTP, HMAC webhooks and a receipt verifier are additional front doors.
- **Document engine** — upload-to-form extraction across 13 formats with OCR, font-level PDF decoding, table geometry parsing, 400 MB chunked resumable uploads, and streamed field events.
- **Agent reinforcement arena** — 9 scored environments where the environment, not the agent, computes reward; 1,434 episodes recorded, 932 solved, policy cards reallocated by UCB and promoted only after held-out evaluation.
- **Agent workflow workbench** — a visual, graph-based engine for agent workflows: nineteen step types, a live per-step run timeline, simulated rehearsals that cost nothing, checks/datasets/variants with scorecards, scoped agent keys over HTTP and MCP, and a self-repair path that classifies a failed run and only writes a fix that settles clean. 112 verification checks across twelve suites.
- **Client delivery pipeline** — two governed agents, one building and one independently reviewing, with a public intake form and per-run traces.
- **OpenAI-compatible AI gateway** — streaming chat completions with tool-call passthrough and eight model routes across six providers, so editor extensions share one endpoint.
- **Live newsroom** — 99 publisher feeds across nine desks swept every 150 seconds, clustered so one story per event carries the outlets that told it, who filed first, headline revisions, coverage regions and a dissenting outlet; ships a world map, arc dossiers, an embeddable widget and its own RSS/JSON Feed.

## 🔗 Related Repos

- [agent-memory-store](https://github.com/Retsumdk/agent-memory-store) — Persistent memory for AI agents
- [agent-task-queue](https://github.com/Retsumdk/agent-task-queue) — Priority task queue for agents
- [prompt-version-control](https://github.com/Retsumdk/prompt-version-control) — Version control for AI prompts

