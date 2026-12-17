import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, extname, resolve, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const providers = ['hubspot', 'attio', 'pipedrive', 'streak', 'salesforce'];
async function exists(path) {
  try { return (await stat(path)).isFile(); } catch { return false; }
}
async function walk(dir) {
  const files = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    if (item.name.startsWith('.') || item.name === 'node_modules') continue;
    const path = resolve(dir, item.name);
    if (item.isDirectory()) files.push(...await walk(path));
    else if (item.isFile()) files.push(path);
  }
  return files;
}
const files = await walk(root);
for (const path of files.filter(p => extname(p) === '.md')) {
  const content = await readFile(path, 'utf8');
  for (const match of content.matchAll(/\]\(([^)\s]+)\)/g)) {
    const link = match[1];
    if (/^(https?:|mailto:|#)/.test(link)) continue;
    const target = resolve(dirname(path), decodeURIComponent(link.split('#')[0]));
    const local = relative(root, target);
    if (local === '..' || local.startsWith(`..${sep}`) || !(await exists(target))) {
      failures.push(`${relative(root, path)}: invalid local file link ${link}`);
    }
  }
}
let contact;
for (const path of files.filter(p => extname(p) === '.json')) {
  try {
    const value = JSON.parse(await readFile(path, 'utf8'));
    if (value.example_only !== true) failures.push(`${relative(root, path)}: missing example_only marker`);
    if (relative(root, path) === 'examples/contact.json') contact = value;
  } catch (error) { failures.push(`${relative(root, path)}: ${error.message}`); }
}
if (!contact?.person?.email?.endsWith('.example') || !contact?.company?.website?.endsWith('.example')) {
  failures.push('Contact example must use reserved .example domains.');
}
for (const provider of providers) {
  if (!(await exists(resolve(root, `integrations/${provider}/README.md`)))) {
    failures.push(`${provider}: missing integration guide`);
  }
  try {
    const fixture = JSON.parse(await readFile(resolve(root, `examples/${provider}.json`), 'utf8'));
    if (fixture.integration !== provider || fixture.format !== 'descriptive-mapping-not-api-payload' || fixture.input !== 'contact.json') {
      failures.push(`${provider}: invalid example identity or format`);
    }
    if (!Array.isArray(fixture.mappings) || !fixture.mappings.length) throw new Error('missing mappings');
    for (const mapping of fixture.mappings) {
      const source = mapping.source.split('.').reduce((value, key) => value?.[key], contact);
      if (source === undefined || typeof mapping.destination !== 'string' || !mapping.destination.trim()) {
        failures.push(`${provider}: invalid mapping ${JSON.stringify(mapping)}`);
      }
    }
  } catch (error) { failures.push(`${provider}: ${error.message}`); }
}
if (failures.length) {
  for (const failure of failures) console.error(failure);
  process.exitCode = 1;
} else {
  console.log(`Validated ${providers.length} guides, ${providers.length + 1} synthetic JSON fixtures, mapping sources, and local Markdown file links.`);
}
