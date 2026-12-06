import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveTheme, themeInitScript } from './theme.ts';

test('resolveTheme default terang', () => {
  assert.equal(resolveTheme(null), 'light');
  assert.equal(resolveTheme('dark'), 'dark');
  assert.equal(resolveTheme('purple'), 'light');
});

test('themeInitScript menandai html dan aman saat storage diblokir', () => {
  const root = { dataset: {} as Record<string, string> };
  new Function('document', 'localStorage', 'matchMedia', 'addEventListener', themeInitScript)(
    { documentElement: root },
    {
      getItem() {
        throw new Error('blocked');
      },
    },
    () => ({ matches: false }),
    () => {},
  );
  assert.equal(root.dataset.theme, 'light');
  assert.equal(root.dataset.js, '');
  assert.equal(root.dataset.motion, '');
});

function runInit(hydrated: boolean) {
  const root = { dataset: {} as Record<string, string> };
  let onLoad: () => void = () => {};
  new Function('document', 'localStorage', 'matchMedia', 'addEventListener', 'setTimeout', themeInitScript)(
    { documentElement: root },
    { getItem: () => null },
    () => ({ matches: false }),
    (_type: string, callback: () => void) => {
      onLoad = callback;
    },
    (callback: () => void) => callback(),
  );
  if (hydrated) root.dataset.hydrated = '';
  onLoad();
  return root;
}

test('fallback mencabut js dan motion bila tidak ada penanda hydrated', () => {
  const root = runInit(false);
  assert.equal('js' in root.dataset, false);
  assert.equal('motion' in root.dataset, false);
});

test('fallback mempertahankan js dan motion bila hydrated berisi string kosong', () => {
  const root = runInit(true);
  assert.equal('js' in root.dataset, true);
  assert.equal('motion' in root.dataset, true);
});

function runIntro(session: { getItem: () => string | null }) {
  const root = { dataset: {} as Record<string, string> };
  new Function('document', 'localStorage', 'sessionStorage', 'matchMedia', 'addEventListener', themeInitScript)(
    { documentElement: root },
    { getItem: () => null },
    session,
    () => ({ matches: false }),
    () => {},
  );
  return root;
}

test('intro sudah diputar di sesi: introDone diset sebelum paint', () => {
  assert.equal('introDone' in runIntro({ getItem: () => '1' }).dataset, true);
  assert.equal('introDone' in runIntro({ getItem: () => null }).dataset, false);
});

test('sessionStorage diblokir tidak melempar', () => {
  const root = runIntro({
    getItem() {
      throw new Error('blocked');
    },
  });
  assert.equal('introDone' in root.dataset, false);
  assert.equal(root.dataset.theme, 'light');
});
