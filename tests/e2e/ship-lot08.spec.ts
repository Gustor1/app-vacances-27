import { test, expect, type Page } from '@playwright/test';
import { archive, blankTrip } from '../../src/journeys';

// Lot ship 08: less of the « AI look ». Solid chrome instead of frosted glass, few pills, sentence-case
// labels, one or two signed ambiance lines, a cover per notebook, a 6-size type scale and 4 radii.
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); });
test.afterEach(() => expect(errors).toEqual([]));

function makeTrip(title: string, options: { cover?: string; steps?: number } = {}) {
  const trip = blankTrip({ title, currency: 'EUR', timezone: 'Europe/Paris', ...(options.cover ? { cover: options.cover } : {}) });
  const steps = Array.from({ length: options.steps ?? 1 }, (_, i) => ({ id: `s${i}`, title: `Visite ${i + 1}`, description: '', address: '', category: 'walk' as const, period: 'Matin' }));
  trip.cities = [{ id: 'lyon', name: 'Lyon', chineseName: '', subtitle: '', color: '#547764', image: '', mapProvider: 'google', notes: [], days: [{ id: 'd1', title: 'Traboules', date: '', steps }] }];
  return trip;
}
async function seed(page: Page, trips: ReturnType<typeof makeTrip>[], language = 'fr') {
  const rows = trips.map(trip => ['a-l-est-trip-v2:' + trip.journey!.id, JSON.stringify(archive(trip))]);
  await page.addInitScript(([rows, language]) => {
    for (const [key, raw] of rows as string[][]) if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
    if (language !== 'fr') localStorage.setItem('a-l-est-preferences-v1', JSON.stringify({ language }));
  }, [rows, language] as const);
}
const view = (trip: ReturnType<typeof makeTrip>, name: string) => `/#/carnet/${encodeURIComponent(trip.journey!.id)}/${name}`;

for (const width of [390, 1440]) test(`la barre, le menu et les étiquettes sont pleins, sans verre dépoli (${width} px)`, async ({ page }) => {
  const trip = makeTrip('Lyon solide'); await seed(page, [trip]);
  await page.setViewportSize({ width, height: 900 });
  for (const url of ['/#/', view(trip, 'planning')]) {
    await page.goto(url); await page.reload(); await expect(page.locator('h1').first()).toBeVisible();
    const glass = await page.evaluate(() => [...document.querySelectorAll('.topbar, .journeys-topbar, .sidebar, .mobile-bottom-nav, .journey-cover-tag, .account-menu')]
      .filter(el => el.getBoundingClientRect().width && getComputedStyle(el).backdropFilter !== 'none').map(el => el.className));
    expect(glass, url).toEqual([]);
  }
});

test('chaque carnet sans image a sa propre couverture ; une image choisie est gardée', async ({ page }) => {
  const a = makeTrip('Carnet A'), b = makeTrip('Carnet B'), own = makeTrip('Carnet illustré', { cover: '/china-landscape.svg' });
  await seed(page, [a, b, own]);
  await page.goto('/#/');
  const cover = (title: string) => page.locator('.journey-card').filter({ hasText: title }).locator('.journey-cover img');
  const [srcA, srcB, srcOwn] = [await cover('Carnet A').getAttribute('src'), await cover('Carnet B').getAttribute('src'), await cover('Carnet illustré').getAttribute('src')];
  expect(srcA).toMatch(/^data:image\/svg\+xml,/); expect(srcB).toMatch(/^data:image\/svg\+xml,/);
  expect(srcA).not.toBe(srcB);
  expect(srcOwn).toBe('/china-landscape.svg');
  // Derived from the notebook, not stored: the same cover after a reload, and the saved notebook is unchanged.
  await page.reload();
  await expect(cover('Carnet A')).toHaveAttribute('src', srcA!);
  const saved = await page.evaluate(id => localStorage.getItem('a-l-est-trip-v2:' + id)!, a.journey!.id);
  expect(saved).toContain('/travel-landscape.svg'); expect(saved).not.toContain('data:image');
  // The open notebook's cover uses the same image.
  await page.goto(view(a, 'planning')); await page.reload();
  await expect(page.locator('.custom-hero .hero-art')).toHaveAttribute('style', /data:image\/svg\+xml/);
});

test('plus de sur-titres en capitales ni de phrases d’ambiance ; une seule signature', async ({ page }) => {
  const trip = makeTrip('Lyon calme', { steps: 0 }); await seed(page, [trip]);
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const url of ['/#/', view(trip, 'planning'), view(trip, 'bonus'), view(trip, 'notebook'), view(trip, 'transport')]) {
    await page.goto(url); await page.reload(); await expect(page.locator('h1').first()).toBeVisible(); await page.waitForTimeout(300);
    const caps = await page.evaluate(() => [...document.querySelectorAll('.eyebrow, .nav-caption, .sidebar-route-title span')]
      .filter(el => getComputedStyle(el).textTransform === 'uppercase' || /[A-ZÀ-Ý]{4}/.test(el.textContent!)).map(el => el.textContent!.trim()));
    expect(caps, url).toEqual([]);
    for (const phrase of ['Prendre le temps.', 'Ton voyage évolue', 'Un itinéraire qui grandit', 'Pas d’horaires imposés', 'Les détails de cette étape restent', 'Une nouvelle étape à imaginer', 'À GARDER', 'L’esprit tranquille', 'D’une escale à l’autre', 'LA LISTE DES'])
      await expect(page.locator('body'), `${url} ${phrase}`).not.toContainText(phrase);
    await expect(page.getByText('Le monde, au gré des envies.', { exact: true })).toHaveCount(1);
  }
  // Nothing to count yet: no « 0 / 0 » chip, no bonus teaser, no ♡ placeholder in the navigation.
  await page.goto(view(trip, 'planning')); await page.reload();
  await expect(page.locator('.progress-chip')).toHaveCount(0);
  await expect(page.locator('.bonus-teaser')).toHaveCount(0);
  await expect(page.locator('.sidebar .nav-item small')).toHaveCount(0);
  await expect(page.locator('.city-heading .eyebrow')).toHaveText('Étape 1');
});

test('libellés traduits sans capitales en anglais', async ({ page }) => {
  const trip = makeTrip('Lyon in English'); await seed(page, [trip], 'en');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(view(trip, 'planning')); await page.reload();
  await expect(page.locator('.nav-caption')).toHaveText('My trip');
  await expect(page.locator('.sidebar-route-title span').first()).toHaveText('The journey');
  await expect(page.locator('.day-heading .eyebrow')).toContainText('Day 1');
  await expect(page.locator('.progress-chip')).toBeVisible();
});

for (const width of [390, 1440]) test(`six tailles de texte, quatre rayons, graisses de 400 à 600 (${width} px)`, async ({ page }) => {
  const trip = makeTrip('Lyon mesuré'); await seed(page, [trip, makeTrip('Lyon bis')]);
  await page.setViewportSize({ width, height: 900 });
  for (const url of ['/#/', view(trip, 'planning'), view(trip, 'overview'), view(trip, 'bonus'), view(trip, 'now')]) {
    await page.goto(url); await page.reload(); await expect(page.locator('h1').first()).toBeVisible(); await page.waitForTimeout(400);
    const found = await page.evaluate(() => {
      // The wordmark, the display titles (home title, notebook cover), map controls and drawings keep their own style.
      const skip = (el: Element) => el.closest('.brand, .brand-mark, .leaflet-container, [aria-hidden="true"], svg, .hero-stamp, .travel-folder-empty-art, .palette-swatches') || el.matches('h1, .hero-copy h2');
      const sizes = new Set<string>(), radii = new Set<string>(), weights = new Set<string>();
      for (const el of document.querySelectorAll('body *')) {
        const box = el.getBoundingClientRect(); if (!box.width || !box.height || skip(el)) continue;
        const cs = getComputedStyle(el);
        if ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent!.trim())) {
          const px = Math.round(parseFloat(cs.fontSize) * 100) / 100;
          if (![12, 13, 15, 16, 18, 24, 30].includes(px)) sizes.add(`${px}px ${el.className} « ${el.textContent!.trim().slice(0, 24)} »`);
          if (+cs.fontWeight > 600) weights.add(`${cs.fontWeight} ${el.className} « ${el.textContent!.trim().slice(0, 24)} »`);
        }
        const r = parseFloat(cs.borderTopLeftRadius), round = r >= box.height / 2 - 1 && Math.abs(box.width - box.height) < 3;
        if (r && !round && (cs.borderTopWidth !== '0px' || cs.backgroundColor !== 'rgba(0, 0, 0, 0)') && ![6, 10, 16, 22].includes(Math.round(r))) radii.add(`${Math.round(r)}px ${el.tagName} ${el.className}`);
      }
      return { sizes: [...sizes], radii: [...radii], weights: [...weights] };
    });
    // 16px: fields on phones (iOS zoom, lot 7).
    expect(found, url).toEqual({ sizes: [], radii: [], weights: [] });
  }
});
