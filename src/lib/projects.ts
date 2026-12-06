import { portfolio, type Asset, type Project } from '../data/portfolio.ts';

/** Proyek yang mendapat halaman /projects/<slug>/: visible dan detailPage. */
export function getDetailProjects(projects: Project[]): Project[] {
  return projects.filter(project => project.visible && project.detailPage);
}

/** Proyek berikutnya di antara halaman detail, berputar ke awal setelah yang terakhir. */
export function nextProject(slug: string): Project {
  const pages = getDetailProjects(portfolio.projects);
  return pages[(pages.findIndex(project => project.slug === slug) + 1) % pages.length];
}

export type WorkItem = {
  number: string;
  slug: string;
  title: string;
  category: string;
  href: string | null;
  cover: Asset | null;
};

/** Daftar karya beranda: proyek visible bernomor dua digit; href hanya bila punya halaman detail. */
export function getWorkItems(projects: Project[]): WorkItem[] {
  return projects
    .filter(project => project.visible)
    .map((project, index) => ({
      number: String(index + 1).padStart(2, '0'),
      slug: project.slug,
      title: project.title,
      category: project.category,
      href: project.detailPage ? `/projects/${project.slug}/` : null,
      cover: project.cover,
    }));
}
