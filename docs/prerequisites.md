# Prerequisites

Everything needed before running the tests or the AI workflow, with a quick check for each.

| # | Requirement | Why | Check |
|---|---|---|---|
| 1 | **Node.js 20.12 or newer** | Runs Playwright; `.env` loading uses `process.loadEnvFile` (Node 20.12+) | `node --version` |
| 2 | **npm dependencies** | Playwright Test and TypeScript | `npm ci` |
| 3 | **Chromium for Playwright** | The browser the suite runs in | `npx playwright install chromium` |
| 4 | **Git** | Run records store the commit each run tested | `git --version` |
| 5 | **Network access to the target** | Default target is the public demo `https://opensource-demo.orangehrmlive.com` | open it in a browser |
| 6 | **`.env` (optional)** | Only to change the target or credentials - copy `.env.example` to `.env` | `npm run test:list` lists 26 tests |

## For the AI workflow (Claude Code)

| # | Requirement | Why | Check |
|---|---|---|---|
| 7 | **Claude Code** | Runs the milestone skills in `.claude/skills/` | `claude --version` |
| 8 | **Approve the project MCP servers** | `.mcp.json` registers `playwright` (visible browser), `playwright-headless` and `context7` (version-matched docs). Project servers need approval once per machine | run `/mcp` in Claude Code |
| 9 | **Saved login session (when the AI browser must be logged in)** | Keeps passwords out of AI tool calls | `npm run auth:session` creates `.auth/session.json` |
| 10 | **Context7 API key (optional)** | Higher rate limits for documentation lookups - set `CONTEXT7_API_KEY` in your shell, never in a committed file | - |

## Not needed

No database, no API keys and no Docker: the suite tests the UI of a public demo.
