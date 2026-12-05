import { portfolio, type Project } from '../data/portfolio.ts';

/** Proyek yang mendapat halaman /projects/<slug>/: visible dan detailPage. */
export function getDetailProjects(projects: Project[]): Project[] {
  return projects.filter(project => project.visible && project.detailPage);
}

/** Proyek berikutnya di antara halaman detail, berputar ke awal setelah yang terakhir. */
export function nextProject(slug: string): Project {
  const pages = getDetailProjects(portfolio.projects);
  return pages[(pages.findIndex(project => project.slug === slug) + 1) % pages.length];
}
