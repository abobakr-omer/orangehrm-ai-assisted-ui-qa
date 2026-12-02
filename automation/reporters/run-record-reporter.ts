import type { FullConfig, FullResult, Reporter, Suite, TestCase, TestResult } from '@playwright/test/reporter';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

type Options = { runDir: string; baseURL: string };

type Row = { id: string; title: string; file: string; outcome: string; status: string; durationMs: number; knownDefect?: string };

/**
 * Writes a small, human-readable record of every run into runs/<RUN_ID>/:
 *   run-info.json - what was tested (date, commit, browser, environment) and the counts
 *   summary.md    - the same in a table, plus the list of failures and expected failures
 * A run folder is a record of one execution and is not edited afterwards.
 */
export default class RunRecordReporter implements Reporter {
  private readonly opts: Options;
  private startedAt = new Date();
  private config!: FullConfig;
  private rows: Row[] = [];

  constructor(opts: Options) {
    this.opts = opts;
  }

  onBegin(config: FullConfig, _suite: Suite) {
    this.config = config;
    this.startedAt = new Date();
  }

  onTestEnd(test: TestCase, result: TestResult) {
    // Keep only the final attempt of each test (retries overwrite earlier attempts).
    const id = test.title.split(' - ')[0];
    this.rows = this.rows.filter(r => !(r.title === test.title && r.file === path.basename(test.location.file)));
    const knownDefect = test.annotations.find(a => a.type === 'fail')?.description;
    this.rows.push({
      id,
      title: test.title,
      file: path.basename(test.location.file),
      outcome: test.outcome(), // expected | unexpected | flaky | skipped
      status: result.status,
      durationMs: result.duration,
      knownDefect,
    });
  }

  onEnd(result: FullResult) {
    const git = (cmd: string) => {
      try { return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return 'unknown'; }
    };
    const count = (fn: (r: Row) => boolean) => this.rows.filter(fn).length;
    const counts = {
      total: this.rows.length,
      passed: count(r => r.outcome === 'expected' && !r.knownDefect),
      expectedFailures: count(r => r.outcome === 'expected' && !!r.knownDefect),
      failed: count(r => r.outcome === 'unexpected'),
      flaky: count(r => r.outcome === 'flaky'),
      skipped: count(r => r.outcome === 'skipped'),
    };
    const info = {
      runId: process.env.RUN_ID,
      startedAt: this.startedAt.toISOString(),
      durationSeconds: Math.round((Date.now() - this.startedAt.getTime()) / 1000),
      overallStatus: result.status,
      environment: this.opts.baseURL,
      browsers: this.config.projects.map(p => p.name),
      gitCommit: git('git rev-parse --short HEAD'),
      gitBranch: git('git rev-parse --abbrev-ref HEAD'),
      ci: !!process.env.CI,
      node: process.version,
      counts,
      tests: this.rows,
    };
    fs.mkdirSync(this.opts.runDir, { recursive: true });
    fs.writeFileSync(path.join(this.opts.runDir, 'run-info.json'), JSON.stringify(info, null, 2) + '\n');

    const lines = [
      `# Run ${info.runId}`,
      '',
      '| Field | Value |',
      '|---|---|',
      `| Started | ${info.startedAt} |`,
      `| Duration | ${info.durationSeconds}s |`,
      `| Overall status | ${info.overallStatus} |`,
      `| Environment | ${info.environment} |`,
      `| Browser | ${info.browsers.join(', ')} |`,
      `| Git | ${info.gitBranch} @ ${info.gitCommit} |`,
      `| CI | ${info.ci ? 'yes' : 'no'} |`,
      '',
      `**${counts.passed} passed · ${counts.expectedFailures} expected failure(s) · ${counts.failed} failed · ${counts.flaky} flaky · ${counts.skipped} skipped** (of ${counts.total})`,
      '',
    ];
    const notable = this.rows.filter(r => r.outcome !== 'expected' || r.knownDefect);
    if (notable.length) {
      lines.push('| Test | Result | Note |', '|---|---|---|');
      for (const r of notable) {
        const resultText = r.knownDefect ? 'expected failure' : r.outcome;
        lines.push(`| ${r.title} | ${resultText} | ${r.knownDefect ?? ''} |`);
      }
      lines.push('');
    }
    lines.push('Full HTML report: `report/index.html` in this folder (kept locally and attached to CI runs, not committed).', '');
    fs.writeFileSync(path.join(this.opts.runDir, 'summary.md'), lines.join('\n'));
  }
}
