import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolio, type Project } from '../data/portfolio.ts';
import { getDetailProjects, nextProject } from './projects.ts';

const slugs = (list: Project[]) => list.map(project => project.slug);

test('getDetailProjects hanya memuat proyek visible dengan detailPage', () => {
  assert.deepEqual(slugs(getDetailProjects(portfolio.projects)), [
    'supportops-ai',
    'hr-policy-rag-assistant',
    'agriscan-ai',
    'pestguard',
    'museum-catur',
  ]);
  const hidden = { ...portfolio.projects[0], slug: 'hidden', visible: false };
  assert.ok(!slugs(getDetailProjects([...portfolio.projects, hidden])).includes('hidden'));
  assert.ok(!slugs(getDetailProjects(portfolio.projects)).includes('machine-learning-workflow'));
});

test('nextProject berputar dari halaman terakhir ke pertama', () => {
  assert.equal(nextProject('supportops-ai').slug, 'hr-policy-rag-assistant');
  assert.equal(nextProject('museum-catur').slug, 'supportops-ai');
});

test('nextProject tidak pernah mengembalikan entri tanpa halaman detail', () => {
  for (const project of getDetailProjects(portfolio.projects)) assert.ok(nextProject(project.slug).detailPage);
});
