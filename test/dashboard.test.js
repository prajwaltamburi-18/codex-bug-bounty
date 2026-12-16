'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'data/investigation.json'), 'utf8'));

test('release contains only the one verified finding', () => {
  assert.equal(data.findings.length, 1);
  assert.equal(data.findings[0].status, 'Verified');
  assert.equal(data.findings[0].id, 'HMSM-001');
});

test('finding preserves the observed conflicting totals and control', () => {
  const evidence = data.findings[0].evidence;
  assert.match(evidence.tableLabel, /887/);
  assert.match(evidence.footer, /886/);
  assert.match(evidence.filteredControl, /1 row; 1 record/);
});

test('dashboard visibly states the verified finding and retained evidence limits', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /Pharmacy inventory count mismatch/);
  assert.match(html, /showing 0–500 of 887 items/);
  assert.match(html, /886 records/);
  assert.match(html, /does not fix or replace the HMS Medico application/i);
  assert.match(html, /browser capture of the page itself was not retained as an image file/i);
  assert.match(html, /screenshot%20of%20report%20md\.jpeg/);
});

test('dashboard finding presentation matches the canonical investigation record', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const htmlText = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
  const finding = data.findings[0];
  const tableCount = Number(finding.evidence.tableLabel.match(/(\d+) items/)[1]);
  const footerCount = Number(finding.evidence.footer.match(/(\d+) records/)[1]);

  assert.equal(finding.severity, 'Low');
  assert.equal(tableCount, 887);
  assert.equal(footerCount, 886);
  assert.ok(htmlText.includes(finding.title), 'finding title differs from the recorded finding');
  assert.ok(htmlText.includes(finding.summary), 'finding summary differs from the recorded finding');
  assert.ok(htmlText.includes(finding.expected), 'expected behaviour differs from the recorded finding');
  assert.match(htmlText, new RegExp(`LOW\\s+SEVERITY`));
  assert.match(htmlText, new RegExp(`of\\s+${tableCount}\\s+items`));
  assert.match(htmlText, new RegExp(`${footerCount}\\s+records`));
});

test('all navigation links target an existing dashboard section', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const section of ['overview', 'findings', 'method', 'documents']) {
    assert.match(html, new RegExp(`href="#${section}"`));
    assert.match(html, new RegExp(`id="${section}"`));
  }
});

test('navigation exposes the current section and follows browser hash history', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const script = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  assert.match(html, /href="#overview" aria-current="location"/);
  assert.match(script, /window\.location\.hash/);
  assert.match(script, /addEventListener\('hashchange', updateNavigationState\)/);
  assert.match(script, /setAttribute\('aria-current', 'location'\)/);
});

test('navigation state follows hash changes and falls back to overview', () => {
  const script = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  const links = ['#overview', '#findings', '#method', '#documents'].map((hash) => {
    const classes = new Set();
    const attributes = new Map();
    return {
      hash,
      classes,
      attributes,
      classList: {
        toggle(name, enabled) {
          if (enabled) classes.add(name);
          else classes.delete(name);
        }
      },
      setAttribute(name, value) { attributes.set(name, value); },
      removeAttribute(name) { attributes.delete(name); }
    };
  });
  const listeners = new Map();
  const window = {
    location: { hash: '' },
    addEventListener(name, listener) { listeners.set(name, listener); }
  };
  const document = { querySelectorAll: () => links };

  vm.runInNewContext(script, { document, window });
  const activeLinks = () => links.filter(link => link.classes.has('active'));

  assert.deepEqual(activeLinks().map(link => link.hash), ['#overview']);
  assert.equal(links[0].attributes.get('aria-current'), 'location');

  window.location.hash = '#method';
  listeners.get('hashchange')();
  assert.deepEqual(activeLinks().map(link => link.hash), ['#method']);
  assert.equal(links[2].attributes.get('aria-current'), 'location');
  assert.equal(links[0].attributes.has('aria-current'), false);

  window.location.hash = '#findings';
  listeners.get('popstate')();
  assert.deepEqual(activeLinks().map(link => link.hash), ['#findings']);

  window.location.hash = '#unknown';
  listeners.get('hashchange')();
  assert.deepEqual(activeLinks().map(link => link.hash), ['#overview']);
});

test('finding evidence uses labeled definition data and states screenshot limits', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /<dl class="evidence-data">/);
  assert.match(html, /<dt>Table accessibility label<\/dt><dd>887 items<\/dd>/);
  assert.match(html, /<dt>Visible footer<\/dt><dd>886 records<\/dd>/);
  assert.match(html, /browser capture of the page itself was not retained as an image file/i);
  assert.match(html, /Open screenshot of the written report/);
});

test('compact navigation keeps labels visible and scrollable', () => {
  const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
  assert.match(css, /@media\(max-width:800px\)[\s\S]*?\.navigation\{[^}]*overflow-x:auto/);
  assert.match(css, /\.navigation \.nav-link[^}]*font-size:12px/);
  assert.match(css, /\.navigation \.nav-link\[aria-current="location"\]/);
  assert.match(css, /scroll-padding-top:124px/);
});

test('every local HTML link points to an existing file or section', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), match => match[1]));
  const hrefs = Array.from(html.matchAll(/\bhref="([^"]+)"/g), match => match[1]);

  for (const href of hrefs) {
    if (/^[a-z][a-z\d+.-]*:/i.test(href)) continue;
    const [pathname, hash] = href.split(/[?#]/, 2);
    if (href.startsWith('#')) {
      assert.ok(ids.has(href.slice(1)), `Missing section for ${href}`);
      continue;
    }
    assert.ok(fs.existsSync(path.join(root, decodeURIComponent(pathname))), `Missing local file for ${href}`);
    if (hash) assert.ok(ids.has(hash), `Missing section for ${href}`);
  }
});

test('report and evidence pack are included in the release', () => {
  assert.ok(fs.existsSync(path.join(root, 'docs/report.md')));
  assert.ok(fs.existsSync(path.join(root, 'docs/codex_evidence_pack.md')));
  assert.ok(fs.existsSync(path.join(root, 'docs/architecture.md')));
});

test('architecture documentation distinguishes published UI, local server, and checked data', () => {
  const architecture = fs.readFileSync(path.join(root, 'docs/architecture.md'), 'utf8');
  assert.match(architecture, /GitHub Pages serves the static project files/i);
  assert.match(architecture, /does not fetch the investigation JSON/i);
  assert.match(architecture, /not required by GitHub Pages/i);
  assert.match(architecture, /do not establish the backend cause/i);
});

test('investigation boundaries remain read-only and documented', () => {
  assert.equal(data.project.externalChanges, false);
  assert.ok(data.methodology.boundaries.some(item => item.includes('No medication')));
  assert.ok(data.methodology.limitations.some(item => item.includes('not established')));
});
