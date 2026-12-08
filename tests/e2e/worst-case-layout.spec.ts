import { test, expect, type Page } from '@playwright/test';
import { manyTrips, seedScript, worstTrip } from './worst-case-data';

// Lot ship 04: the audit's worst-case data (unbroken URL-like titles, emojis, Arabic,
// Chinese, markup, 300 activities, 31 cities, 150 notebooks) never makes the page scroll
// sideways, never pushes a control off screen, and is never interpreted as markup.
test.describe.configure({ timeout: 120_000 });
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); page.on('dialog', dialog => { errors.push('dialog: ' + dialog.message()); void dialog.dismiss(); }); });
test.afterEach(() => expect(errors).toEqual([]));

const trip = worstTrip();
async function seed(page: Page, withMany = false) {
  const rows = seedScript(withMany ? [trip, ...manyTrips()] : [trip]);
  await page.addInitScript(rows => { if (!localStorage.getItem('worst-seeded')) { for (const { key, raw } of rows) localStorage.setItem(key, raw); localStorage.setItem('worst-seeded', '1'); } }, rows);
}
/** Sideways overflow of the page, and the elements reaching past the viewport outside any
 * container that scrolls or clips horizontally on purpose. */
const overflow = (page: Page) => page.evaluate(() => {
  const width = document.documentElement.clientWidth, offenders: string[] = [];
  const clipped = (el: Element) => { for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) { const x = getComputedStyle(e).overflowX; if (x !== 'visible') return true; } return false; };
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect(); if (!r.width || r.right <= width + 1 || clipped(el)) continue;
    if (getComputedStyle(el).position === 'fixed') continue;
    offenders.push(`${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 2).join('.')} → ${Math.round(r.right)}px`);
  }
  return { scrollWidth: document.documentElement.scrollWidth, width, offenders: [...new Set(offenders)].slice(0, 8) };
});

const views = ['planning', 'overview', 'transport', 'bonus', 'notebook', 'practical', 'now', 'map'];
for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
  test(`aucun défilement horizontal avec les données extrêmes (${viewport.width} px)`, async ({ page }) => {
    await page.setViewportSize(viewport); await page.emulateMedia({ reducedMotion: 'reduce' });
    await seed(page);
    for (const view of views) {
      await page.goto(`/#/carnet/${encodeURIComponent(trip.journey!.id)}/${view}`); await page.reload();
      await expect(page.locator('#main h1')).toBeVisible();
      await page.waitForTimeout(300);
      const result = await overflow(page);
      expect.soft(result, view).toEqual({ scrollWidth: result.width, width: result.width, offenders: [] });
    }
    expect(await page.evaluate(() => (window as unknown as { __xss?: number }).__xss)).toBeUndefined();
  });
}

test('les actions d’une journée au titre sans espace restent visibles et cliquables', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seed(page);
  await page.goto(`/#/carnet/${encodeURIComponent(trip.journey!.id)}/planning`);
  const heading = page.locator('.day-heading');
  await expect(heading).toBeVisible();
  for (const button of await heading.getByRole('button').all()) {
    const box = (await button.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0); expect(box.x + box.width).toBeLessThanOrEqual(390);
  }
  // Next to a city name without spaces, the progress chip keeps a readable width.
  const chip = (await page.locator('.city-heading .progress-chip').first().boundingBox())!;
  expect(chip.width).toBeGreaterThanOrEqual(90);
});

test('les champs libres d’une étape ont une longueur maximale', async ({ page }) => {
  await seed(page);
  await page.goto(`/#/carnet/${encodeURIComponent(trip.journey!.id)}/planning`);
  await page.getByRole('button', { name: 'Ajouter une activité à cette journée' }).first().click();
  const form = page.locator('form:has(input[name="address"])');
  for (const [name, max] of [['chineseName', 200], ['address', 300], ['period', 80], ['description', 4000]] as const) {
    const field = form.locator(`[name="${name}"]`);
    await expect(field).toHaveAttribute('maxlength', String(max));
    await field.fill('x'.repeat(max + 50));
    expect((await field.inputValue()).length).toBe(max);
  }
});

test('au-delà de 12 carnets, une recherche retrouve un carnet par son titre', async ({ page }) => {
  await seed(page, true);
  await page.goto('/#/');
  const search = page.getByRole('searchbox', { name: 'Rechercher un carnet' });
  const cards = page.locator('.journeys-grid .journey-card');
  await expect(search).toBeVisible();
  await expect(cards).toHaveCount(151);
  await search.fill('MUSEE 4');            // accents and case ignored: "Musée 4", "Musée 40"…
  await expect(cards.first()).toContainText('Musée 4');
  expect(await cards.count()).toBeGreaterThan(0);
  for (const title of await cards.locator('h2').allTextContents()) expect(title).toMatch(/Musée 4/);
  await search.fill('zzzz introuvable');
  await expect(page.getByRole('heading', { name: 'Aucun carnet ne correspond à « zzzz introuvable ».' })).toBeVisible();
  await page.getByRole('button', { name: 'Effacer la recherche' }).click();
  await expect(search).toHaveValue('');
  await expect(cards).toHaveCount(151);
});

test('avec peu de carnets, pas de champ de recherche', async ({ page }) => {
  await seed(page);
  await page.goto('/#/');
  await expect(page.locator('#journeys-main h1')).toBeVisible();
  await expect(page.getByRole('searchbox', { name: 'Rechercher un carnet' })).toHaveCount(0);
});

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
  test(`accueil avec 150 carnets sans défilement horizontal (${viewport.width} px)`, async ({ page }) => {
    await page.setViewportSize(viewport); await page.emulateMedia({ reducedMotion: 'reduce' });
    await seed(page, true);
    await page.goto('/#/');
    await expect(page.locator('#journeys-main h1')).toBeVisible();
    await page.waitForTimeout(300);
    const result = await overflow(page);
    expect(result).toEqual({ scrollWidth: result.width, width: result.width, offenders: [] });
  });
}
