// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Replace `example` with the GitHub owner/org before publishing.
const SITE = 'https://example.github.io';
const BASE = '/secreto-docs';

// https://astro.build/config
export default defineConfig({
	site: SITE,
	base: BASE,
	integrations: [
		starlight({
			title: 'Secreto',
			description:
				'Documentation for Secreto, the environment variable manager for HashiCorp Vault and GitLab CI/CD.',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				id: { label: 'Bahasa Indonesia', lang: 'id' },
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/example/secreto-docs',
				},
			],
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: 'Tutorials',
					translations: { id: 'Tutorial' },
					items: [{ autogenerate: { directory: 'tutorials' } }],
				},
				{
					label: 'User guides',
					translations: { id: 'Panduan pengguna' },
					items: [{ autogenerate: { directory: 'how-to/users' } }],
				},
				{
					label: 'Deployment',
					translations: { id: 'Deployment' },
					items: [{ autogenerate: { directory: 'how-to/deployment' } }],
				},
				{
					label: 'Reference',
					translations: { id: 'Referensi' },
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Explanation',
					translations: { id: 'Penjelasan' },
					items: [{ autogenerate: { directory: 'explanation' } }],
				},
			],
		}),
	],
});
