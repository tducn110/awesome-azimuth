// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://tducn110.github.io',
	base: '/awesome-azimuth',
	integrations: [
		starlight({
			title: 'Finance Tracker Docs',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/tducn110/Tracker_yourMoney' }],
			sidebar: [
				{
					label: 'Project Documentation',
					items: [{ autogenerate: { directory: 'doc' } }],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Example Guide', slug: 'guides/example' },
					],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
