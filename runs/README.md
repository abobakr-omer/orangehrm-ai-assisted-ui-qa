# Run history

Each test run writes one folder here, named by its run id (a local timestamp such as `2026-12-02_143000`, or `ci-<number>-<attempt>` on GitHub Actions).

| File | Committed? | What it is |
|---|---|---|
| `summary.md` | yes | Readable result table: counts, failures, expected failures |
| `run-info.json` | yes | What was tested: date, git commit, browser, environment, per-test outcome |
| `results.json` | no (local / CI artifact) | Raw Playwright JSON results (contains local file paths) |
| `report/` | no (local / CI artifact) | Full HTML report - open with `npm run report` |
| `test-results/` | no (local / CI artifact) | Traces, screenshots and videos of failures |

A run folder is the record of one execution: do not edit it afterwards. To compare runs, compare their `summary.md` or `run-info.json`.
