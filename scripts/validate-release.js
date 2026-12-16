'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const required = [
  'index.html', 'styles.css', 'app.js', 'server.js', 'package.json',
  'AGENTS.md', '.github/workflows/verify.yml', 'data/investigation.json', 'docs/report.md',
  'docs/codex_evidence_pack.md', 'docs/problem-statement.md',
  'docs/architecture.md', 'docs/roadmap.md', 'docs/project-status.md',
  'docs/CHANGELOG.md'
];

for (const relative of required) {
  const fullPath = path.join(root, relative);
  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
    throw new Error('Missing required release file: ' + relative);
  }
}

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const data = JSON.parse(fs.readFileSync(path.join(root, 'data/investigation.json'), 'utf8'));
if (Object.keys(pkg.dependencies || {}).length !== 0) throw new Error('Expected a dependency-free release');
if (data.findings.length !== 1 || data.findings[0].status !== 'Verified') throw new Error('Finding data does not match the verified record');
if (!data.findings[0].evidence.tableLabel.includes('887') || !data.findings[0].evidence.footer.includes('886')) throw new Error('Verified count evidence is missing');

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const renderedText = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
const finding = data.findings[0];
const tableCount = Number(finding.evidence.tableLabel.match(/(\d+) items/)[1]);
const footerCount = Number(finding.evidence.footer.match(/(\d+) records/)[1]);
if (finding.severity !== 'Low' || tableCount !== 887 || footerCount !== 886) {
  throw new Error('Verified finding severity or recorded inventory totals changed');
}
for (const field of ['title', 'summary', 'expected']) {
  if (!renderedText.includes(finding[field])) {
    throw new Error('Dashboard ' + field + ' differs from the investigation record');
  }
}
if (!/LOW\s+SEVERITY/.test(renderedText) ||
    !new RegExp('of\\s+' + tableCount + '\\s+items').test(renderedText) ||
    !new RegExp(footerCount + '\\s+records').test(renderedText)) {
  throw new Error('Dashboard severity or inventory totals differ from the investigation record');
}
const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), match => match[1]));
for (const [, href] of html.matchAll(/\bhref="([^"]+)"/g)) {
  if (/^[a-z][a-z\d+.-]*:/i.test(href)) continue;
  if (href.startsWith('#')) {
    if (!ids.has(href.slice(1))) throw new Error('Missing HTML section for link: ' + href);
    continue;
  }
  const pathname = decodeURIComponent(href.split(/[?#]/, 1)[0]);
  const target = path.resolve(root, pathname);
  if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) {
    throw new Error('Broken or out-of-release local link: ' + href);
  }
}

console.log('Release validation passed: required files, local links, package metadata, and verified finding data are present.');
