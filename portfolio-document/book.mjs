// Ekspor buku (book/index.html = Inggris, book/id.html = Indonesia) menjadi PDF A5 dan periksa overflow.
// Jalankan: npm run book  (opsional: SHOTS=1 untuk screenshot tiap halaman di verification/book-<lang>-*.png)
import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = dirname(fileURLToPath(import.meta.url));
const books = [
  { lang: 'en', src: 'book/index.html', out: 'Mohamad_Ikhsan_Haidar_Portfolio_Book.pdf' },
  { lang: 'id', src: 'book/id.html', out: 'Mohamad_Ikhsan_Haidar_Buku_Portofolio.pdf' },
];
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome', headless: true });
try {
  for (const book of books) {
    const page = await browser.newPage({ viewport: { width: 560, height: 794 } });
    await page.route(/^https?:/, route => route.abort());
    await page.goto(pathToFileURL(resolve(root, book.src)).href, { waitUntil: 'load' });
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.fonts.ready);

    const report = await page.evaluate(() =>
      [...document.querySelectorAll('#pages > .sheet')].map((sheet, i) => {
        const pageEl = sheet.firstElementChild;
        const limit = pageEl.getBoundingClientRect().bottom - sheet.clientWidth * 0.1; // ruang folio
        const flow = [...pageEl.children].filter(el => !el.matches('.rh,.fo,img,.cv-top,.cv-name,.cv-foot'));
        const lowest = Math.max(...flow.map(el => el.getBoundingClientRect().bottom));
        const broken = [...sheet.querySelectorAll('img')].filter(img => !img.complete || !img.naturalWidth).length;
        return { page: i + 1, overflow: Math.round(lowest - limit), broken };
      }),
    );
    const bad = report.filter(r => r.overflow > 0 || r.broken);
    if (process.env.SHOTS) {
      await mkdir(resolve(root, 'verification'), { recursive: true });
      const sheets = await page.$$('#pages > .sheet');
      for (const [i, s] of sheets.entries())
        await s.screenshot({ path: resolve(root, `verification/book-${book.lang}-${i + 1}.png`) });
    }
    if (bad.length) {
      console.error(`${book.src}: halaman bermasalah (overflow px / gambar rusak):`, bad);
      process.exitCode = 1;
    } else {
      await page.pdf({ path: resolve(root, book.out), preferCSSPageSize: true, printBackground: true });
      console.log(`OK: ${book.src} → ${report.length} halaman → ${book.out}`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
