import type { Media } from '../../../cms/src/payload-types';

// Turns Payload's Lexical rich text (the case study `body`) into HTML. It covers what the
// default editor can produce: paragraphs, headings, bold/italic/underline/strike/code,
// links, lists, quotes, line breaks, dividers and inline images.

type Node = {
	type: string;
	children?: Node[];
	[key: string]: any;
};

const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Lexical stores text styles as bit flags on each text node.
const FORMATS: [number, string][] = [
	[16, 'code'],
	[8, 'u'],
	[4, 's'],
	[2, 'em'],
	[1, 'strong'],
];

function text(node: Node): string {
	let html = escape(node.text ?? '');
	for (const [bit, tag] of FORMATS) if ((node.format ?? 0) & bit) html = `<${tag}>${html}</${tag}>`;
	return html;
}

// Only web and mail links, so a pasted `javascript:` URL can't end up on the page.
const safeUrl = (url = '') => (/^(https?:|mailto:|\/|#)/i.test(url) ? url : '#');

function node(n: Node, mediaBase: string): string {
	const inner = () => (n.children ?? []).map((c) => node(c, mediaBase)).join('');
	switch (n.type) {
		case 'root':
			return inner();
		case 'text':
			return text(n);
		case 'linebreak':
			return '<br />';
		case 'paragraph':
			// Empty paragraphs are the editor's blank lines; spacing comes from CSS instead.
			return n.children?.length ? `<p>${inner()}</p>` : '';
		case 'heading': {
			// The page title is the only h1, so case study headings start at h2.
			const level = Math.min(Math.max(Number(String(n.tag).slice(1)) || 2, 2), 4);
			return `<h${level}>${inner()}</h${level}>`;
		}
		case 'quote':
			return `<blockquote>${inner()}</blockquote>`;
		case 'list': {
			const tag = n.listType === 'number' ? 'ol' : 'ul';
			return `<${tag}>${inner()}</${tag}>`;
		}
		case 'listitem':
			return `<li>${inner()}</li>`;
		case 'horizontalrule':
			return '<hr />';
		case 'link':
		case 'autolink': {
			const url = safeUrl(n.fields?.url);
			const external = n.fields?.newTab || /^https?:/i.test(url);
			const attrs = external ? ' target="_blank" rel="noopener"' : '';
			const note = external ? '<span class="visually-hidden"> (opens in a new tab)</span>' : '';
			return `<a href="${escape(url)}"${attrs}>${inner()}${note}</a>`;
		}
		case 'upload': {
			const media = n.value as Media | number;
			if (typeof media !== 'object' || !media?.url) return '';
			const src = new URL(media.url, mediaBase).href;
			const size = media.width && media.height ? ` width="${media.width}" height="${media.height}"` : '';
			return `<figure><img src="${escape(src)}" alt="${escape(media.alt ?? '')}"${size} loading="lazy" decoding="async" /></figure>`;
		}
		default:
			// Unknown blocks still show their text rather than disappearing.
			return inner();
	}
}

export function richTextToHtml(value: { root: Node } | null | undefined, mediaBase: string): string {
	return value?.root ? node(value.root, mediaBase) : '';
}

// True when the editor holds nothing but blank paragraphs.
export function hasRichText(value: { root: Node } | null | undefined): boolean {
	const visit = (n: Node): boolean =>
		(n.type === 'text' && Boolean(n.text?.trim())) ||
		n.type === 'upload' ||
		(n.children ?? []).some(visit);
	return Boolean(value?.root && visit(value.root));
}
