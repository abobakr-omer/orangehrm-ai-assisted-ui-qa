// Opens the HTML report of the most recent run in runs/ (or of a run you name: npm run report -- 2026-12-02_143000).
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const runsDir = path.join(__dirname, '..', 'runs');
const wanted = process.argv[2];
const runs = fs.existsSync(runsDir)
  ? fs.readdirSync(runsDir).filter(d => fs.existsSync(path.join(runsDir, d, 'report', 'index.html'))).sort()
  : [];

const run = wanted || runs[runs.length - 1];
if (!run || !fs.existsSync(path.join(runsDir, run, 'report', 'index.html'))) {
  console.error(wanted ? `No report found for run "${wanted}".` : 'No runs with an HTML report yet. Run "npm test" first.');
  process.exit(1);
}
console.log(`Opening report for run ${run}`);
const res = spawnSync('npx', ['playwright', 'show-report', path.join(runsDir, run, 'report')], { stdio: 'inherit', shell: true });
process.exit(res.status ?? 0);
