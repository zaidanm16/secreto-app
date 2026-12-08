import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = 'src/content/docs';
const ID = join(ROOT, 'id');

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

const toSlug = (path, base) =>
	relative(base, path).replace(/\.mdx?$/, '').split(sep).join('/');

const english = new Set(
	walk(ROOT)
		.filter((path) => !path.startsWith(ID + sep))
		.map((path) => toSlug(path, ROOT)),
);
const indonesian = new Set(walk(ID).map((path) => toSlug(path, ID)));

const missingId = [...english].filter((slug) => !indonesian.has(slug)).sort();
const extraId = [...indonesian].filter((slug) => !english.has(slug)).sort();

for (const slug of missingId) console.error(`missing id translation: ${slug}`);
for (const slug of extraId) console.error(`id page without English original: ${slug}`);

if (missingId.length || extraId.length) process.exit(1);
console.log(`locales in sync: ${english.size} pages`);
