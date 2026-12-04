import type { APIRoute } from 'astro';
import { getProjects, projectHref } from '../lib/payload';

// Every public page: the home page and one page per project. The 404 page is left out.
export const GET: APIRoute = async ({ site }) => {
	const projects = await getProjects();
	const pages = [
		{ path: '/', lastmod: null as string | null },
		...projects.map((p) => ({ path: projectHref(p), lastmod: p.updatedAt })),
	];
	const urls = pages
		.map(({ path, lastmod }) => {
			const loc = new URL(path, site).href;
			const date = lastmod ? `<lastmod>${lastmod.slice(0, 10)}</lastmod>` : '';
			return `  <url><loc>${loc}</loc>${date}</url>`;
		})
		.join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
