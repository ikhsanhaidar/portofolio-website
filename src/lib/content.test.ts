import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolio, ABOUT_ANCHORS, certificateFiles, organizationLogos } from '../data/portfolio.ts';
import { getDetailProjects, getWorkItems } from './projects.ts';

test('getWorkItems: nomor dua digit urut di antara proyek visible, href hanya bila ada detail', () => {
  const items = getWorkItems(portfolio.projects);
  assert.deepEqual(
    items.map(i => i.number),
    ['01', '02', '03', '04', '05'],
  );
  assert.equal(items[0].href, '/projects/supportops-ai/');
  // MLOps disembunyikan pemilik karena belum ada tautan; datanya tetap ada.
  assert.equal(
    items.find(i => i.slug === 'machine-learning-workflow'),
    undefined,
  );
});

test('setiap proyek yang tampil punya status, stack, dan tautan', () => {
  for (const item of getWorkItems(portfolio.projects)) {
    const project = portfolio.projects.find(x => x.slug === item.slug)!;
    assert.ok(project.status, item.slug);
    assert.ok(project.stack.length > 0, item.slug);
    assert.ok(item.href, item.slug);
  }
});

test('pembaruan konten Des 2026: skripsi tanpa judul, NawaTara terbaru, ketersediaan', () => {
  // HR Policy RAG bukan lagi skripsi: tidak ada teks publik yang menyebutnya begitu.
  const publicText = JSON.stringify({ projects: portfolio.projects, story: portfolio.story, meta: portfolio.meta });
  assert.doesNotMatch(publicText, /thesis|skripsi/i);
  assert.equal('title' in portfolio.thesis, false);
  assert.equal(portfolio.experiences[0].logo, 'nawatara');
  assert.equal(portfolio.experiences[0].certificate, null);
  assert.equal(
    `${portfolio.availability.label} · ${portfolio.availability.schedule}`,
    'Currently interning at NawaTara · Open to opportunities from February 2027',
  );
});

test('setiap tautan internal data menunjuk rute atau anchor yang ada', () => {
  const routes = new Set([
    '/',
    '/about/',
    '/story/',
    ...getDetailProjects(portfolio.projects).map(p => `/projects/${p.slug}/`),
  ]);
  const anchors = new Set([...ABOUT_ANCHORS.map(a => `/about/#${a}`), '/#work']);
  for (const href of portfolio.nav.map(n => n.href)) assert.ok(routes.has(href) || anchors.has(href), href);
});

test('inventaris aset dan konten yang sudah diputuskan pemilik tetap utuh', () => {
  assert.equal(Object.keys(certificateFiles).length, 28);
  assert.equal(Object.keys(organizationLogos).length, 10);
  assert.equal(
    portfolio.credentials.some(x => x.issuer?.includes('PIJAK')),
    false,
  );
  assert.equal(portfolio.projects.filter(x => x.cover).length, 5);
  // Proyek yang tampil: mockup laptop 4:3 dan minimal satu screenshot galeri.
  for (const project of portfolio.projects.filter(x => x.visible)) {
    assert.deepEqual([project.cover?.width, project.cover?.height], [1600, 1200], project.slug);
    assert.ok(project.screenSource, project.slug);
    assert.ok(project.gallery.length > 0, project.slug);
    for (const image of project.gallery)
      assert.match(image.src, new RegExp(`^/images/projects/${project.slug}/[0-9]{2}[.]webp$`));
  }
  assert.equal(portfolio.projects.find(x => x.slug === 'museum-catur')!.repositoryUrl, null);
});

test('Playground: delapan bab berurutan, foto lokal berkredit, hanya bab terakhir tanpa paragraf', () => {
  const chapters = portfolio.story.chapters;
  assert.equal(chapters.length, 8);
  chapters.forEach((c, i) => {
    assert.equal(c.image.src, `/images/story/${String(i + 1).padStart(2, '0')}.webp`);
    assert.ok(c.image.alt.trim() && c.image.credit.name.trim());
    assert.match(c.image.credit.url, /^https:\/\/unsplash\.com\/@/);
    assert.equal(c.body === null, i === chapters.length - 1, c.title);
  });
});
