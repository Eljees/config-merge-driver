import { readFileSync, writeFileSync } from 'node:fs';
import { mergeConfig } from './index.js';

const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h')) {
  console.log('config-merge-driver v1.0.0\nUsage: config-merge-driver <base> <ours> <theirs> <filename>');
  process.exit(0);
}
if (argv.includes('--version') || argv.includes('-v')) { console.log('1.0.0'); process.exit(0); }
const [baseFile, oursFile, theirsFile, filename = oursFile ?? 'config.json'] = argv;
if (!baseFile || !oursFile || !theirsFile) {
  console.error('Expected <base> <ours> <theirs> [filename].');
  process.exit(1);
}
const res = mergeConfig(filename, readFileSync(baseFile, 'utf8'), readFileSync(oursFile, 'utf8'), readFileSync(theirsFile, 'utf8'));
writeFileSync(oursFile, res.content, 'utf8');
if (!res.resolved) {
  console.error(`Unresolved conflicts: ${res.conflicts.join(', ')}`);
  process.exit(1);
}
