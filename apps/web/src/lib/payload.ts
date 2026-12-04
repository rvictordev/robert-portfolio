import type { Project, Media, Site, Header, Footer } from '../../../cms/src/payload-types';

export const API = import.meta.env.PAYLOAD_URL ?? 'http://localhost:3001';

// During a production build several components ask for the same data (the Site global,
// the projects list), so each request is made once and shared. In dev nothing is cached,
// so an edit in Payload shows up on the next refresh.
const cache = new Map<string, Promise<unknown>>();

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${API}/api${path}`);
  if (!res.ok) throw new Error(`Payload ${path} failed: ${res.status}`);
  return res.json();
}

function get<T>(path: string): Promise<T> {
  if (!import.meta.env.PROD) return request<T>(path);
  if (!cache.has(path)) cache.set(path, request<T>(path));
  return cache.get(path) as Promise<T>;
}

export const getProjects = async () =>
  (await get<{ docs: Project[] }>('/projects?depth=1&sort=order&limit=200')).docs;

// Selected work: only the projects ticked as Featured, in their Order.
export const getFeaturedProjects = async () => (await getProjects()).filter((p) => p.featured);

// "Digital · E-commerce", from the disciplines select values.
export const projectType = (p: Project) =>
  p.disciplines.map((d) => disciplineLabels[d] ?? d).join(' · ');
// Every project has its own page at /work/<slug>.
export const projectHref = (p: Project) => `/work/${p.slug}`;

// "maltavision.mt", for showing a website address without the https:// and slash.
export const displayDomain = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export const companyLabels: Record<Project['company'], string> = {
  'born-digital': 'Born Digital',
  personal: 'Personal project',
};

export const getSite = () => get<Site>('/globals/site?depth=1');
export const getHeader = () => get<Header>('/globals/header');
export const getFooter = () => get<Footer>('/globals/footer');

// Payload returns relative URLs like /api/media/file/mli.jpg
export const mediaUrl = (m: Media) => new URL(m.url ?? '', API).href;

export const disciplineLabels: Record<string, string> = {
  identity: 'Identity', digital: 'Digital', packaging: 'Packaging', strategy: 'Strategy',
  editorial: 'Editorial', 'art-direction': 'Art Direction', 'e-commerce': 'E-commerce',
};