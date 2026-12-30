import { appendFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

interface AllureResult {
  status?: string
  name?: string
  start?: number
  stop?: number
  labels?: Array<{ name: string, value: string }>
}

interface ShardStats {
  total: number
  passed: number
  failed: number
  broken: number
  skipped: number
  durationMs: number
}

function emptyStats(): ShardStats {
  return { total: 0, passed: 0, failed: 0, broken: 0, skipped: 0, durationMs: 0 };
}

function recordResult(target: ShardStats, result: AllureResult): void {
  target.total += 1;
  const status = result.status ?? 'unknown';
  if (status === 'passed') {
    target.passed += 1;
  }
  else if (status === 'failed') {
    target.failed += 1;
  }
  else if (status === 'broken') {
    target.broken += 1;
  }
  else if (status === 'skipped') {
    target.skipped += 1;
  }

  if (typeof result.start === 'number' && typeof result.stop === 'number' && result.stop >= result.start) {
    target.durationMs += result.stop - result.start;
  }
}

function formatDuration(ms: number): string {
  return `${(ms / 1000).toFixed(2)}s`;
}

function findLabel(result: AllureResult, name: string): string {
  return result.labels?.find(label => label.name === name)?.value ?? 'default';
}

function collectAllureResults(dir: string): AllureResult[] {
  if (!existsSync(dir)) {
    return [];
  }

  const results: AllureResult[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectAllureResults(fullPath));
      continue;
    }
    if (!entry.name.endsWith('-result.json')) {
      continue;
    }
    try {
      results.push(JSON.parse(readFileSync(fullPath, 'utf-8')) as AllureResult);
    }
    catch {
      // Skip malformed result files without aborting summary generation.
    }
  }
  return results;
}

const resultsDir = process.argv[2] ?? 'allure-results';
const totalShards = process.env.TOTAL_SHARDS ?? '2';
const results = collectAllureResults(resultsDir);

const overall = emptyStats();
const byBrowser = new Map<string, ShardStats>();

for (const result of results) {
  recordResult(overall, result);
  const browser = findLabel(result, 'parentSuite');
  const current = byBrowser.get(browser) ?? emptyStats();
  recordResult(current, result);
  byBrowser.set(browser, current);
}

const passRate = overall.total > 0 ? `${((overall.passed / overall.total) * 100).toFixed(1)}%` : '0.0%';

const lines: string[] = [
  '## Playwright Sharded Execution Dashboard',
  '',
  '| Metric | Value |',
  '| --- | --- |',
  `| **Shards Configured** | \`${totalShards}\` per browser engine |`,
  `| **Total Executions** | \`${overall.total}\` |`,
  `| **Passed** | \`${overall.passed}\` (${passRate}) |`,
  `| **Failed / Broken** | \`${overall.failed + overall.broken}\` |`,
  `| **Skipped** | \`${overall.skipped}\` |`,
  `| **Cumulative Test Time** | \`${formatDuration(overall.durationMs)}\` |`,
  '',
  '### Breakdown by Project',
  '',
  '| Project | Total | Passed | Failed/Broken | Skipped | Duration |',
  '| --- | ---: | ---: | ---: | ---: | ---: |',
];

for (const [project, stats] of [...byBrowser.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  lines.push(
    `| \`${project}\` | ${stats.total} | ${stats.passed} | ${stats.failed + stats.broken} | ${stats.skipped} | ${formatDuration(stats.durationMs)} |`,
  );
}

lines.push(
  '',
  '> Unified artifacts (`unified-playwright-report` & `unified-allure-report`) are attached to this workflow run for 14 days.',
);

const markdown = `${lines.join('\n')}\n`;
console.log(markdown);

const summaryPath = process.env.GITHUB_STEP_SUMMARY;
if (summaryPath) {
  appendFileSync(summaryPath, markdown, 'utf-8');
}
