import { test, expect, type Page } from '@playwright/test';
import { archive, blankTrip } from '../../src/journeys';

// Lot ship 07: one compact toolbar per view, a « ⋯ » menu on each home card, readable sizes,
// 16px fields on phones, the day-less souvenir block only in the planning, and an empty home with one main action.
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); });
test.afterEach(() => expect(errors).toEqual([]));

function makeTrip(title: string, withDay = true) {
  const trip = blankTrip({ title, currency: 'EUR', timezone: 'Europe/Paris' });
  trip.cities = [{ id: 'lyon', name: 'Lyon', chineseName: '', subtitle: '', color: '#547764', image: '', mapProvider: 'google', notes: [],
    days: withDay ? [{ id: 'd1', title: 'Traboules', date: '', steps: [{ id: 's1', title: 'Traboule de la Tour Rose', description: '', address: '', category: 'walk', period: 'Matin' }] }] : [] }];
  return trip;
}
async function seed(page: Page, trips: ReturnType<typeof makeTrip>[]) {
  const rows = trips.map(trip => ['a-l-est-trip-v2:' + trip.journey!.id, JSON.stringify(archive(trip))]);
  await page.addInitScript(rows => { for (const [key, raw] of rows) if (!localStorage.getItem(key)) localStorage.setItem(key, raw); }, rows);
}
const view = (trip: ReturnType<typeof makeTrip>, name: string) => `/#/carnet/${encodeURIComponent(trip.journey!.id)}/${name}`;

test('l’en-tête du carnet tient sur une ligne ; les actions secondaires sont dans « ⋯ »', async ({ page }) => {
  const trip = makeTrip('Lyon en un jour'); await seed(page, [trip]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(view(trip, 'planning'));
  const intro = page.locator('.page-intro');
  const more = intro.getByRole('button', { name: 'Plus d’actions sur le carnet', exact: true });
  const [title, trigger] = [await intro.locator('h1').boundingBox(), await more.boundingBox()];
  expect(Math.abs(title!.y + title!.height / 2 - (trigger!.y + trigger!.height / 2))).toBeLessThan(12);
  await expect(page.getByRole('button', { name: 'Assistant du carnet', exact: true })).toHaveCount(0);
  await more.click();
  await expect(more).toHaveAttribute('aria-expanded', 'true');
  for (const name of ['Voir Maintenant', 'Assistant du carnet', 'Exporter le carnet']) await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Voir Maintenant', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await expect(more).toBeFocused();
  // An item that opens a dialog gives the focus back to « ⋯ » when the dialog closes.
  await more.click(); await page.getByRole('button', { name: 'Assistant du carnet', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Assistant du carnet' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(more).toBeFocused();
  // The sync state sits on the sharing line; its details appear only when there is something to say.
  await expect(page.locator('.trip-collaboration-line [role="status"]')).toBeVisible();
  await expect(page.locator('.trip-sync-details')).toHaveCount(0);
});

test('chaque carte de l’accueil a un menu nommé, avec la suppression à part', async ({ page }) => {
  const a = makeTrip('Carnet A'), b = makeTrip('Carnet B'); await seed(page, [a, b]);
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/#/');
  const card = page.locator('.journey-card').filter({ hasText: 'Carnet A' });
  await expect(card.locator('.text-btn')).toHaveCount(0);
  await card.getByRole('button', { name: 'Actions pour « Carnet A »', exact: true }).click();
  const panel = card.locator('.action-menu-panel');
  await expect(panel.getByRole('button')).toHaveText(['Mes souvenirs', 'Modifier le voyage', 'Dupliquer', 'Repartir ici', 'Partager et historique', 'Supprimer']);
  await expect(panel.locator('hr + button.danger')).toHaveText('Supprimer');
  const box = await panel.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0); expect(box!.x + box!.width).toBeLessThanOrEqual(320);
  // No filler text for a trip without description.
  await expect(card).not.toContainText('Les beaux détours commencent ici.');
  // Two notebooks: the filters are useful and shown.
  await page.keyboard.press('Escape');
  await expect(page.locator('.journeys-filters select')).toHaveCount(2);
});

test('accueil vide : une seule action principale, aucun filtre', async ({ page }) => {
  await page.goto('/#/');
  await expect(page.getByRole('heading', { name: 'Ton prochain voyage commence ici.' })).toBeVisible();
  await expect(page.locator('.journeys-filters')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Créer mon premier carnet' })).toHaveCount(0);
  await expect(page.locator('#journeys-main .btn-primary:visible')).toHaveCount(1);
  // Below 2 notebooks the filters stay hidden.
  await page.getByRole('button', { name: 'Ajouter l’exemple Chine' }).click();
  await page.goto('/#/'); await page.reload();
  await expect(page.locator('.journey-card')).toHaveCount(1);
  await expect(page.locator('.journeys-filters')).toHaveCount(0);
});

for (const width of [390, 1440]) test(`aucun texte de lecture sous 12 px (${width} px)`, async ({ page }) => {
  const trip = makeTrip('Lyon lisible'); await seed(page, [trip]);
  await page.setViewportSize({ width, height: 900 });
  for (const url of ['/#/', view(trip, 'planning'), view(trip, 'overview'), view(trip, 'map')]) {
    await page.goto(url); await page.reload(); await page.waitForTimeout(500);
    const small = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(el => {
      if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent!.trim())) return false;
      const box = el.getBoundingClientRect(); if (!box.width || !box.height) return false;
      // Map attribution and the cover's decorative stamp are not reading text; ♡ is an icon glyph.
      if (el.closest('.leaflet-control-attribution,[aria-hidden="true"],.hero-stamp') || el.textContent!.trim() === '♡') return false;
      return parseFloat(getComputedStyle(el).fontSize) < 12;
    }).map(el => `${parseFloat(getComputedStyle(el).fontSize)}px ${el.className} « ${el.textContent!.trim().slice(0, 30)} »`));
    expect(small, url).toEqual([]);
  }
});

test('sur téléphone, les champs font 16 px pour éviter le zoom d’iOS', async ({ page }) => {
  const trip = makeTrip('Lyon mobile'); await seed(page, [trip]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(view(trip, 'planning'));
  await expect(page.locator('.search-box input')).toHaveCSS('font-size', '16px');
  await page.locator('.page-intro .action-menu-trigger').click();
  await expect(page.locator('.page-intro .action-menu-panel button').first()).toHaveCSS('user-select', 'none');
});

test('bloc souvenir sans journée seulement dans le planning ; message vide de Maintenant avec marge', async ({ page }) => {
  const trip = makeTrip('Sans journée', false); await seed(page, [trip]);
  // Without a day, the block stays reachable in the planning only (souvenirs of deleted days), below the view title.
  await page.goto(view(trip, 'map')); await page.reload(); await expect(page.locator('main h1')).toBeVisible(); await expect(page.locator('.souvenirs')).toHaveCount(0);
  await page.goto(view(trip, 'planning')); await page.reload();
  const [title, block] = [await page.locator('main h1').boundingBox(), await page.locator('.souvenirs').boundingBox()];
  expect(block!.y).toBeGreaterThan(title!.y);
  await page.goto(view(trip, 'now')); await page.reload();
  const empty = page.locator('.now-empty');
  await expect(empty).toBeVisible();
  expect(parseFloat(await empty.evaluate(el => getComputedStyle(el).paddingLeft))).toBeGreaterThanOrEqual(12);
});

test('320 px : la sauvegarde et les filtres restent dans leur cadre', async ({ page }) => {
  await seed(page, [makeTrip('Carnet un'), makeTrip('Carnet deux')]);
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/#/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const outside = await page.evaluate(() => [...document.querySelectorAll('.panel button, .journeys-filters select')].filter(el => {
    const box = el.getBoundingClientRect(), frame = (el.closest('.panel') || el.parentElement)!.getBoundingClientRect();
    return box.width && (box.right > frame.right + 1 || (el as HTMLElement).scrollWidth > (el as HTMLElement).clientWidth + 1);
  }).map(el => el.textContent!.trim().slice(0, 40)));
  expect(outside).toEqual([]);
});
