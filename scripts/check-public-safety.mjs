import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SKIP_DIRS = new Set(['node_modules', 'dist', '.astro', '.git', '.superpowers']);
const TEXT_FILE = /\.(md|mdx|json|ya?ml|mjs|ts|tsx|css)$/;

// Assembled from fragments so this checker never contains the identifiers it
// hunts. A self-exempting checker hid a real leak once; do not reintroduce one.
const assemble = (...parts) => parts.join('');

const FORBIDDEN = [
	{
		re: new RegExp(assemble('insw', '\\.', 'go', '\\.', 'id'), 'i'),
		why: 'internal domain',
	},
	{
		re: new RegExp(assemble('\\b10', '\\.229', '\\.', '\\d+', '\\.', '\\d+\\b')),
		why: 'internal IP',
	},
	{
		re: new RegExp(assemble('vault', '-env-', 'management', '-app')),
		why: 'private repo name',
	},
	{
		re: new RegExp(assemble('license', '-(pub', '|private)', '\\.pem')),
		why: 'license key material',
	},
	{
		re: new RegExp(assemble('app', '/\\(', 'dashboard', '\\)')),
		why: 'private source path',
	},
	{
		re: new RegExp(assemble('lib', '/i18n', '\\b')),
		why: 'private source path',
	},
];

function walk(dir) {
	const out = [];
	for (const entry of readdirSync(dir)) {
		if (SKIP_DIRS.has(entry)) continue;
		const path = join(dir, entry);
		if (statSync(path).isDirectory()) out.push(...walk(path));
		else if (TEXT_FILE.test(entry)) out.push(path);
	}
	return out;
}

let failures = 0;
for (const file of walk('.')) {
	const lines = readFileSync(file, 'utf8').split('\n');
	lines.forEach((line, index) => {
		for (const { re, why } of FORBIDDEN) {
			if (re.test(line)) {
				console.error(`${file}:${index + 1}: ${why}: ${line.trim()}`);
				failures++;
			}
		}
	});
}

if (failures) process.exit(1);
console.log('public safety: no forbidden identifiers');
