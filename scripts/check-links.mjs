import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize, sep } from 'node:path';

const ROOT = 'src/content/docs';

function walk(dir) {
	if (!existsSync(dir)) return [];
	const out = [];
	for (const entry of readdirSync(dir)) {
		const path = join(dir, entry);
		if (statSync(path).isDirectory()) out.push(...walk(path));
		else if (/\.mdx?$/.test(entry)) out.push(path);
	}
	return out;
}

const stripCode = (text) =>
	text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');

const targetFor = (file, target) => {
	const path = target.split('#')[0].split('?')[0].replace(/\/+$/, '');
	const base = file.slice(ROOT.length + 1);
	const dir = dirname(base);
	const name = base.slice(dir.length + 1).replace(/\.mdx?$/, '');
	const urlDir = name === 'index' ? dir : join(dir, name);

	if (path.startsWith('/')) {
		// `/id/...` is the Indonesian tree; anything else is English.
		return normalize(path.slice(1));
	}
	return normalize(join(urlDir, path));
};

const resolves = (target) => {
	if (target === '' || target === '.') {
		return (
			existsSync(join(ROOT, 'index.md')) || existsSync(join(ROOT, 'index.mdx'))
		);
	}
	const candidates = [
		`${target}.md`,
		`${target}.mdx`,
		join(target, 'index.md'),
		join(target, 'index.mdx'),
	];
	return candidates.some((candidate) => existsSync(join(ROOT, candidate)));
};

let failures = 0;
for (const file of walk(ROOT)) {
	const text = stripCode(readFileSync(file, 'utf8'));
	for (const match of text.matchAll(/(?<!!)\]\(([^)\s]+)/g)) {
		const raw = match[1];
		if (/^(https?:|mailto:|#)/.test(raw)) continue;
		const target = targetFor(file, raw);
		if (!resolves(target)) {
			console.error(`${file} -> ${raw}`);
			failures++;
		}
	}
}

if (failures) process.exit(1);
console.log('links: all internal links resolve');
