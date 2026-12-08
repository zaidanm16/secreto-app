import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Values only the repository owner can supply. The deploy workflow runs this
// before building, so the site cannot go public with them.
const assemble = (...parts) => parts.join('');

const PLACEHOLDERS = [
	assemble('example', '.github.io'),
	assemble('github.com/', 'example/'),
	assemble('<chart', '-location>'),
	assemble('<con', 'tact>'),
];

const SKIP_DIRS = new Set(['node_modules', 'dist', '.astro', '.git', '.superpowers']);
const TEXT_FILE = /\.(md|mdx|json|ya?ml|mjs|ts|tsx|css)$/;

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
		for (const placeholder of PLACEHOLDERS) {
			if (line.includes(placeholder)) {
				console.error(`${file}:${index + 1}: unresolved placeholder ${placeholder}`);
				failures++;
			}
		}
	});
}

if (failures) process.exit(1);
console.log('placeholders: all owner values supplied');
