#!/usr/bin/env node
// Pull generated content from the toolkit repo (mapmyenterprise/mapmyenterprise) into the site.
// Runs before `astro build`. Never fails the build because the toolkit is missing or incomplete:
// it writes fallback pages and warns instead.
//
//   MME_TOOLKIT_DIR   path to a checkout of the toolkit repo (default: ../mapmyenterprise)
//
// Generated (git-ignored) output:
//   src/content/docs/catalogs/capabilities/*.md   one page per capability catalog
//   src/content/docs/catalogs/questions/*.md      one page per phase question catalog + occasions
//   src/content/docs/playbooks/library/*.md       playbooks
//   src/content/docs/reference/toolkit/*.md       spec + docs/reference/*.md from the toolkit
//   public/examples/southgate/                    Map Viewer + AI context pack of the SouthGate example
//   src/content/docs/examples/southgate/five-days.md   the example's README (day-by-day walkthrough)

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { join, resolve, basename, extname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { parse as parseYaml } from 'yaml';

const SITE = resolve(import.meta.dirname, '..');
const TOOLKIT = resolve(SITE, process.env.MME_TOOLKIT_DIR ?? '../mapmyenterprise');
const REPO = 'https://github.com/mapmyenterprise/mapmyenterprise';
const DOCS = join(SITE, 'src/content/docs');

const OUT = {
  capabilities: join(DOCS, 'catalogs/capabilities'),
  questions: join(DOCS, 'catalogs/questions'),
  playbooks: join(DOCS, 'playbooks/library'),
  reference: join(DOCS, 'reference/toolkit'),
  southgate: join(SITE, 'public/examples/southgate'),
  walkthrough: join(DOCS, 'examples/southgate'),
};

const warnings = [];
const report = {};
const warn = (msg) => { warnings.push(msg); console.warn(`[sync] warning: ${msg}`); };

for (const dir of Object.values(OUT)) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}

const toolkitOk = existsSync(TOOLKIT) && statSync(TOOLKIT).isDirectory();
if (!toolkitOk) warn(`toolkit not found at ${TOOLKIT}; writing fallback pages only`);
else console.log(`[sync] toolkit: ${TOOLKIT}`);

// ---------- helpers ----------
const esc = (s) => String(s ?? '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const cell = (s) => esc(s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const yamlStr = (s) => JSON.stringify(String(s ?? ''));
const fm = (obj) => `---\n${Object.entries(obj).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}: ${typeof v === 'object' ? JSON.stringify(v) : yamlStr(v)}`).join('\n')}\n---\n\n`;
const listFiles = (dir, exts) => (existsSync(dir) ? readdirSync(dir).filter((f) => exts.includes(extname(f).toLowerCase())).sort() : []);
const readYaml = (file) => {
  try { return parseYaml(readFileSync(file, 'utf8')); }
  catch (e) { warn(`cannot parse ${file}: ${e.message}`); return null; }
};
const fallback = (dir, title, body) => writeFileSync(join(dir, 'index.md'), fm({ title, description: body.split('\n')[0] }) + body + '\n');

// ---------- capability catalogs ----------
function renderTree(nodes, depth, lines, counts) {
  for (const n of nodes ?? []) {
    if (!n || typeof n !== 'object') continue;
    counts[depth] = (counts[depth] ?? 0) + 1;
    const indent = '  '.repeat(depth - 1);
    const desc = n.description ? ` ${esc(String(n.description).trim())}` : '';
    lines.push(`${indent}- **${esc(n.name ?? n.id)}** \`${esc(n.id)}\`${desc ? ' —' + desc : ''}`);
    if (Array.isArray(n.children) && n.children.length) renderTree(n.children, depth + 1, lines, counts);
  }
}

let capCount = 0;
if (toolkitOk) {
  const dir = join(TOOLKIT, 'catalogs/capabilities');
  const files = listFiles(dir, ['.yaml', '.yml']);
  for (const [idx, f] of files.entries()) {
    const cat = readYaml(join(dir, f));
    if (!cat || !Array.isArray(cat.capabilities)) { warn(`${f}: no capabilities list`); continue; }
    const id = cat.id ?? basename(f, extname(f));
    const lines = [];
    const counts = {};
    // Top-level entries with `parent` attach to another catalog; group them under that parent id.
    const attached = cat.capabilities.filter((c) => c && c.parent);
    const roots = cat.capabilities.filter((c) => c && !c.parent);
    renderTree(roots, 1, lines, counts);
    if (attached.length) {
      const byParent = new Map();
      for (const c of attached) byParent.set(c.parent, [...(byParent.get(c.parent) ?? []), c]);
      for (const [parent, items] of byParent) {
        lines.push(`- Added under \`${esc(parent)}\` from \`${esc(cat.extends ?? 'the base catalog')}\``);
        renderTree(items, 2, lines, counts);
      }
    }
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    const levels = Object.entries(counts).map(([lvl, n]) => `${n} at depth ${lvl}`).join(', ');
    const body = [
      cat.description ? esc(String(cat.description).trim()) : '',
      '',
      '| | |',
      '| --- | --- |',
      `| Catalog id | \`${esc(id)}\` |`,
      `| Version | ${cell(cat.version ?? 'unversioned')} |`,
      `| Licence | ${cell(cat.license ?? 'CC-BY-SA-4.0')} |`,
      `| Extends | ${cat.extends ? `\`${esc(cat.extends)}\`` : 'none (base catalog)'} |`,
      `| Capabilities | ${total} (${levels}) |`,
      `| Source | [catalogs/capabilities/${f}](${REPO}/blob/main/catalogs/capabilities/${f}) |`,
      '',
      '## Use it',
      '',
      'Ask the agent during the capability phase (`/mme-capabilities`), or apply it from the command line. Applied capabilities arrive as `proposed`, with the catalog as their source, and are tailored in the interview.',
      '',
      '```sh',
      `npx -y mapmyenterprise catalog apply ${id} --max-level 2`,
      '```',
      '',
      'Before the first npm release, run `node dist/mapmyenterprise.mjs` from a clone of the toolkit repository instead of `npx -y mapmyenterprise`.',
      '',
      '## Capabilities',
      '',
      ...lines,
      '',
      '## Improve this catalog',
      '',
      `Catalogs are community work under CC BY-SA 4.0. Propose changes as a pull request on [${f}](${REPO}/blob/main/catalogs/capabilities/${f}) or start a thread in [Discussions](${REPO}/discussions). See [Contribute](/community/contribute/).`,
    ].join('\n');
    writeFileSync(join(OUT.capabilities, `${id}.md`), fm({ title: cat.name ?? id, description: cat.description ? String(cat.description).trim().split('\n')[0] : `Capability catalog ${id}`, sidebar: { order: id === 'cross-industry' ? 0 : idx + 1 }, editUrl: `${REPO}/edit/main/catalogs/capabilities/${f}` }) + body + '\n');
    capCount++;
  }
}
if (!capCount) fallback(OUT.capabilities, 'Capability catalogs', `The capability catalogs are published in the [toolkit repository](${REPO}/tree/main/catalogs/capabilities). This page is generated at build time; this build had no catalog files.`);
report.capabilityCatalogs = capCount;

// ---------- question catalogs + occasions ----------
const PHASES = ['init', 'research', 'identity', 'capabilities', 'organisation', 'applications', 'information', 'value-streams', 'review'];
let qCount = 0;
let qPages = 0;
if (toolkitOk) {
  const dir = join(TOOLKIT, 'catalogs/questions');
  const files = listFiles(dir, ['.yaml', '.yml']);
  for (const f of files) {
    const doc = readYaml(join(dir, f));
    if (!doc || !Array.isArray(doc.questions)) { warn(`${f}: no questions list`); continue; }
    const phase = doc.phase ?? basename(f, extname(f));
    const order = PHASES.indexOf(phase);
    const rows = doc.questions.filter(Boolean).map((q) => `| \`${cell(q.id)}\` | ${cell(q.text)} | ${cell(q.why)} | ${cell((q.creates ?? []).join(', '))} | ${cell(q.depth ?? '')} |`);
    qCount += rows.length;
    const body = [
      `Questions the agent may ask in the **${esc(phase)}** phase. It filters them by the occasion's depth, skips what the model already knows and never asks what a document already answered.`,
      '',
      '| Id | Question | Why it is asked | Feeds | Depth |',
      '| --- | --- | --- | --- | --- |',
      ...rows,
      '',
      `Source: [catalogs/questions/${f}](${REPO}/blob/main/catalogs/questions/${f}). Licence CC BY-SA 4.0.`,
    ].join('\n');
    writeFileSync(join(OUT.questions, `${phase}.md`), fm({ title: `Questions: ${phase}`, description: `Question catalog for the ${phase} phase.`, sidebar: { order: order < 0 ? 50 : order + 1 }, editUrl: `${REPO}/edit/main/catalogs/questions/${f}` }) + body + '\n');
    qPages++;
  }
  const occFile = join(TOOLKIT, 'catalogs/occasions.yaml');
  if (existsSync(occFile)) {
    const occ = readYaml(occFile);
    const list = occ?.occasions ?? [];
    const facets = ['identity', 'experience', 'capabilities', 'organisation', 'applications', 'information', 'value-streams', 'change'];
    const rows = list.map((o) => `| \`${cell(o.id)}\` ${cell(o.name)} | ${facets.map((fa) => cell(o.depth?.[fa] ?? '')).join(' | ')} |`);
    const desc = list.map((o) => `- **${esc(o.name ?? o.id)}** (\`${esc(o.id)}\`): ${esc(String(o.description ?? '').trim())}`);
    const body = [
      'The occasion set in `mme.yaml` decides how deep each facet is surveyed. `none` facets are skipped and excluded from coverage.',
      '',
      `| Occasion | ${facets.join(' | ')} |`,
      `| --- | ${facets.map(() => '---').join(' | ')} |`,
      ...rows,
      '',
      ...desc,
      '',
      `Source: [catalogs/occasions.yaml](${REPO}/blob/main/catalogs/occasions.yaml).`,
    ].join('\n');
    writeFileSync(join(OUT.questions, 'occasions.md'), fm({ title: 'Occasions and depth', description: 'How deep each facet is surveyed per occasion.', sidebar: { order: 0 }, editUrl: `${REPO}/edit/main/catalogs/occasions.yaml` }) + body + '\n');
    qPages++;
  }
}
if (!qPages) {
  // Keep every link target that hand-written pages use.
  for (const [i, phase] of PHASES.entries()) {
    writeFileSync(join(OUT.questions, `${phase}.md`), fm({ title: `Questions: ${phase}`, description: `Question catalog for the ${phase} phase.`, sidebar: { order: i + 1 } }) + `The questions for this phase are published in the [toolkit repository](${REPO}/blob/main/catalogs/questions/${phase}.yaml).\n`);
  }
  writeFileSync(join(OUT.questions, 'occasions.md'), fm({ title: 'Occasions and depth', description: 'How deep each facet is surveyed per occasion.', sidebar: { order: 0 } }) + `The occasions are published in the [toolkit repository](${REPO}/blob/main/catalogs/occasions.yaml).\n`);
}
report.questionPages = qPages;
report.questions = qCount;

// ---------- playbooks ----------
function splitFrontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: text };
  let data = {};
  try { data = parseYaml(m[1]) ?? {}; } catch (e) { warn(`bad front matter: ${e.message}`); }
  return { data, body: m[2] };
}
function stripH1(body) {
  const m = body.match(/^\s*#\s+(.+)\r?\n/);
  return m ? { h1: m[1].trim(), body: body.slice(m[0].length) } : { h1: null, body };
}
let pbCount = 0;
if (toolkitOk) {
  const dir = join(TOOLKIT, 'catalogs/playbooks');
  for (const f of listFiles(dir, ['.md'])) {
    if (f.toLowerCase() === 'readme.md') continue;
    const { data, body: raw } = splitFrontMatter(readFileSync(join(dir, f), 'utf8'));
    const { h1, body } = stripH1(raw);
    const title = data.title ?? h1 ?? basename(f, '.md');
    const meta = [
      '| | |',
      '| --- | --- |',
      data.occasion ? `| Occasion | \`${cell(data.occasion)}\` |` : null,
      data.phases ? `| Phases | ${cell([].concat(data.phases).join(', '))} |` : null,
      data.outputs ? `| Outputs | ${cell([].concat(data.outputs).join(', '))} |` : null,
      `| Source | [catalogs/playbooks/${f}](${REPO}/blob/main/catalogs/playbooks/${f}) |`,
    ].filter(Boolean).join('\n');
    writeFileSync(join(OUT.playbooks, f), fm({ title, description: data.description ?? `Playbook: ${title}`, editUrl: `${REPO}/edit/main/catalogs/playbooks/${f}` }) + meta + '\n\n' + body.trim() + '\n');
    pbCount++;
  }
}
if (!pbCount) fallback(OUT.playbooks, 'Playbook library', `Playbooks are published in the [toolkit repository](${REPO}/tree/main/catalogs/playbooks). This page is generated at build time; this build had no playbook files.`);
report.playbooks = pbCount;

// ---------- reference docs from the toolkit ----------
let refCount = 0;
if (toolkitOk) {
  const sources = [];
  if (existsSync(join(TOOLKIT, 'docs/spec.md'))) sources.push(['spec.md', join(TOOLKIT, 'docs/spec.md'), 'docs/spec.md']);
  for (const f of listFiles(join(TOOLKIT, 'docs/reference'), ['.md'])) sources.push([f, join(TOOLKIT, 'docs/reference', f), `docs/reference/${f}`]);
  for (const [name, file, rel] of sources) {
    const { data, body: raw } = splitFrontMatter(readFileSync(file, 'utf8'));
    const { h1, body } = stripH1(raw);
    const title = data.title ?? h1 ?? basename(name, '.md');
    // Rewrite relative links to point at GitHub, since the toolkit tree is not part of this site.
    const fixed = body.replace(/\]\((?!https?:|#|\/|mailto:)([^)]+)\)/g, (_, p) => `](${REPO}/blob/main/${rel.split('/').slice(0, -1).join('/')}/${p})`);
    writeFileSync(join(OUT.reference, name === 'spec.md' ? 'specification.md' : name), fm({ title, description: `From the toolkit repository: ${rel}`, sidebar: { order: name === 'spec.md' ? 0 : 10 }, editUrl: `${REPO}/edit/main/${rel}` }) + `:::note\nSynced from [${rel}](${REPO}/blob/main/${rel}) at build time.\n:::\n\n` + body.trim() + '\n');
    refCount++;
  }
}
if (!refCount) writeFileSync(join(OUT.reference, 'specification.md'), fm({ title: 'Specification', description: 'The /mapmyenterprise technical specification.' }) + `The full specification lives in the [toolkit repository](${REPO}/blob/main/docs/spec.md).\n`);
report.referencePages = refCount;

// ---------- SouthGate walkthrough (example README) ----------
{
  const readme = join(TOOLKIT, 'examples/southgate/README.md');
  let wrote = false;
  if (toolkitOk && existsSync(readme)) {
    const { body: raw } = splitFrontMatter(readFileSync(readme, 'utf8'));
    const { h1, body } = stripH1(raw);
    const base = `${REPO}/blob/main/examples/southgate/`;
    const fixed = body.replace(/\]\((?!https?:|#|\/|mailto:)([^)]+)\)/g, (_, p) => `](${base}${p.replace(/^\.\//, '')})`);
    writeFileSync(join(OUT.walkthrough, 'five-days.md'), fm({ title: h1 ?? 'SouthGate in five days', description: 'How the SouthGate example map was built with /mapmyenterprise, day by day, with the agent dialogues.', editUrl: `${REPO}/edit/main/examples/southgate/README.md` }) + `:::note\nSynced from [examples/southgate/README.md](${base}README.md). The live map: [Map Viewer](/examples/southgate/viewer/).\n:::\n\n` + fixed.trim() + '\n');
    wrote = true;
  }
  if (!wrote) {
    writeFileSync(join(OUT.walkthrough, 'five-days.md'), fm({ title: 'SouthGate in five days', description: 'How the SouthGate example map was built.' }) + `The day-by-day walkthrough is in the [toolkit repository](${REPO}/tree/main/examples/southgate).\n`);
    warn('examples/southgate/README.md not found; wrote a fallback walkthrough page');
  }
  report.walkthrough = wrote;
}

// ---------- SouthGate viewer + context pack ----------
report.viewer = false;
const cli = join(TOOLKIT, 'dist/mapmyenterprise.mjs');
const model = join(TOOLKIT, 'examples/southgate');
if (toolkitOk && existsSync(cli) && existsSync(join(model, 'mme.yaml'))) {
  for (const format of ['html', 'context', 'markdown']) {
    try {
      execFileSync(process.execPath, [cli, 'export', '--model', model, '--format', format, '--out', OUT.southgate], { stdio: 'pipe', timeout: 120000 });
    } catch (e) {
      warn(`export ${format} failed: ${(e.stderr?.toString() || e.message).split('\n').slice(0, 3).join(' ')}`);
    }
  }
  report.viewer = existsSync(join(OUT.southgate, 'viewer/index.html'));
  if (!report.viewer) warn('viewer/index.html was not produced');
} else if (toolkitOk) {
  warn(`no bundled CLI (${existsSync(cli) ? 'ok' : 'missing dist/mapmyenterprise.mjs'}) or no example model (${existsSync(join(model, 'mme.yaml')) ? 'ok' : 'missing examples/southgate/mme.yaml'}); skipping the live viewer`);
}
if (!report.viewer) {
  mkdirSync(join(OUT.southgate, 'viewer'), { recursive: true });
  writeFileSync(join(OUT.southgate, 'viewer/index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SouthGate Map Viewer</title><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>The SouthGate Map Viewer is being generated</h1><p>This build did not include the generated viewer. You can produce it yourself from the example model:</p><pre>git clone ${REPO}\ncd mapmyenterprise\nnode dist/mapmyenterprise.mjs export --model examples/southgate --format html</pre><p><a href="/examples/southgate/">Back to the SouthGate walkthrough</a></p></body></html>\n`);
}

// Toolkit version for display
try {
  const pkg = JSON.parse(readFileSync(join(TOOLKIT, 'package.json'), 'utf8'));
  report.toolkitVersion = pkg.version;
} catch { report.toolkitVersion = null; }

mkdirSync(join(SITE, 'src/generated'), { recursive: true });
writeFileSync(join(SITE, 'src/generated/sync-report.json'), JSON.stringify({ ...report, warnings, at: new Date().toISOString() }, null, 2) + '\n');
console.log('[sync] done', JSON.stringify(report));
