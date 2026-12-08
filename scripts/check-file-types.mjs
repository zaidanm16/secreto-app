import { execFileSync } from 'node:child_process';

const ALLOWED_EXT = /\.(md|mdx|yml|yaml|json|css|mjs|ts|tsx|svg|png|jpe?g|webp|ico)$/;
const ALLOWED_NAMES = new Set(['.gitignore', '.nvmrc', 'LICENSE', 'CNAME']);

const files = execFileSync(
	'git',
	['ls-files', '--cached', '--others', '--exclude-standard'],
	{ encoding: 'utf8' },
)
	.split('\n')
	.filter(Boolean);

const rejected = files.filter(
	(file) => !ALLOWED_EXT.test(file) && !ALLOWED_NAMES.has(file),
);

for (const file of rejected) console.error(`disallowed file type: ${file}`);

if (rejected.length) process.exit(1);
console.log(`file types: ${files.length} files allowed`);
