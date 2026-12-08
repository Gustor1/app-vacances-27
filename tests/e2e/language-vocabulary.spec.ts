import { test, expect, type Page } from '@playwright/test';
import { archive, blankTrip } from '../../src/journeys';
import { LEGACY_CITY_SUBTITLE } from '../../src/lib';

// Lot ship 05: counts agree with their number in all four languages, « activité » names what
// fills a day, nothing French is stored for a left-empty field, and each view has one title.
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); });
test.afterEach(() => expect(errors).toEqual([]));

const trip = blankTrip({ title: 'Carnet singulier', currency: 'EUR', timezone: 'Europe/Paris' });
trip.departureDate = '2027-04-02';
trip.cities = [{ id: 'lyon', name: 'Lyon', chineseName: '', subtitle: LEGACY_CITY_SUBTITLE, color: '#547764', image: '', mapProvider: 'google', notes: [],
  days: [{ id: 'd1', title: 'Traboules', date: '2027-04-02', steps: [{ id: 's1', title: 'Traboule de la Tour Rose', description: '', address: '', category: 'walk', period: 'Matin' }] }] }];
const id = trip.journey!.id;
async function seed(page: Page, language: 'fr' | 'en' | 'zh-CN' | 'es') {
  const key = 'a-l-est-trip-v2:' + id, raw = JSON.stringify(archive(trip));
  await page.addInitScript(({ key, raw, language }) => { if (!localStorage.getItem(key)) localStorage.setItem(key, raw); localStorage.setItem('a-l-est-preferences-v1', JSON.stringify({ language, theme: 'light' })); }, { key, raw, language });
}
const planning = `/#/carnet/${encodeURIComponent(id)}/planning`;

const singular = {
  fr: { activity: '· 1 activité', done: '0 / 1 activité vécue', stops: '1 étape', home: ['1 carnet', '1 étape', '1 journée'] },
  en: { activity: '· 1 activity', done: '0 / 1 activity completed', stops: '1 stop', home: ['1 notebook', '1 stop', '1 day'] },
  es: { activity: '· 1 actividad', done: '0 / 1 actividad realizada', stops: '1 etapa', home: ['1 cuaderno', '1 etapa', '1 día'] },
  'zh-CN': { activity: '· 1 项活动', done: '已完成 0 / 1 项活动', stops: '1 站', home: ['1 本手册', '1 站', '1 天'] },
} as const;

for (const [language, text] of Object.entries(singular)) test(`un seul élément s’écrit au singulier (${language})`, async ({ page }) => {
  await seed(page, language as keyof typeof singular);
  await page.goto(planning);
  await expect(page.locator('.day-heading .eyebrow span')).toHaveText(text.activity);
  await expect(page.locator('.city-heading .progress-chip')).toHaveText(text.done);
  await expect(page.locator('.sidebar-route-title span').nth(1)).toHaveText(text.stops);
  // The old French default saved in the city is read as empty, and an empty subtitle shows no filler (lot ship 08).
  await expect(page.locator('.city-heading p')).toHaveCount(0);
  await page.goto('/#/'); await page.reload();
  const summary = page.locator('.collection-summary');
  for (const part of text.home) await expect(summary).toContainText(part);
  for (const part of text.home.slice(1)) await expect(page.locator('.journey-details').first()).toContainText(part);
});

test('une ville ajoutée sans description n’enregistre aucun texte français', async ({ page }) => {
  await seed(page, 'en');
  await page.goto(planning);
  await page.getByRole('button', { name: 'Add a city' }).first().click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('input[name="name"]').fill('Kyoto');
  await dialog.locator('button[type="submit"]').click();
  await expect(dialog).toHaveCount(0);
  const cities = await page.evaluate(key => JSON.parse(localStorage.getItem(key)!).state.cities, 'a-l-est-trip-v2:' + id);
  expect(cities.at(-1)).toMatchObject({ name: 'Kyoto', subtitle: '' });
  // Editing the city with the old default shows an empty field, and saving stores it empty.
  await page.locator('.city-tab', { hasText: 'Lyon' }).click();
  await page.getByRole('button', { name: 'Edit Lyon' }).first().click();
  const edit = page.getByRole('dialog');
  await expect(edit.locator('input[name="subtitle"]')).toHaveValue('');
  await edit.locator('button[type="submit"]').click();
  await expect(edit).toHaveCount(0);
  await expect.poll(() => page.evaluate(key => JSON.parse(localStorage.getItem(key)!).state.cities[0].subtitle, 'a-l-est-trip-v2:' + id)).toBe('');
});

test('date de journée : majuscule au premier mot seulement', async ({ page }) => {
  await seed(page, 'fr');
  await page.goto(planning);
  const date = page.locator('.day-date');
  await expect(date).toHaveText('Vendredi 2 avril 2027');
  expect(await date.evaluate(el => getComputedStyle(el).textTransform)).toBe('none');
});

test('chaque vue a un seul titre, celui de son entrée de menu', async ({ page }) => {
  await seed(page, 'fr');
  const views = { planning: 'Mon planning', overview: 'Vue d’ensemble', map: 'La carte du voyage', bonus: 'Mes envies & bonus', transport: 'Mes transports', notebook: 'Mon carnet pratique', practical: 'Mes outils sur place', now: 'Maintenant' };
  for (const [view, title] of Object.entries(views)) {
    await page.goto(`/#/carnet/${encodeURIComponent(id)}/${view}`); await page.reload();
    await expect(page.locator('#main h1')).toHaveText(title);
    await expect(page.locator('#main h2').filter({ hasText: new RegExp(`^${title}$`) })).toHaveCount(0);
  }
  // The former « ? » promised help and only opened the practical notebook: it now says so.
  await expect(page.locator('.help-btn')).toHaveAccessibleName('Ouvrir mon carnet pratique');
});

test('recherche, import et textes d’aide : nombres et mots de tous les jours', async ({ page }) => {
  await seed(page, 'fr');
  await page.goto(planning);
  await page.getByRole('textbox', { name: 'Rechercher dans le carnet' }).fill('Tour Rose');
  await expect(page.getByText('1 résultat affiché', { exact: true })).toBeVisible();
  await page.goto(`/#/carnet/${encodeURIComponent(id)}/notebook`); await page.reload();
  const offline = page.locator('.offline-status');
  await expect(offline).toBeVisible();
  for (const jargon of ['polices', 'vues différées', 'Contours locaux', 'version de production', 'ressources de la version']) await expect(offline).not.toContainText(jargon);
  await page.goto('/#/'); await page.reload();
  const backup = page.locator('.backup-panel');
  await expect(backup).not.toContainText('caches réseau');
  await backup.getByText('En savoir plus', { exact: true }).click();
  await expect(backup).toContainText('Le fichier ne contient ni ton compte');
  await page.getByRole('button', { name: 'Créer depuis un planning' }).first().click();
  await expect(page.locator('#planning-source-limit')).toHaveText(/^0 \/ 50[\u202f\u00a0]000 caractères$/);
});
