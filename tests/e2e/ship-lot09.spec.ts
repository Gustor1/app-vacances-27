import { test, expect, type Page } from '@playwright/test';
import { archive, blankTrip } from '../../src/journeys';

// Lot ship 09: one translation file per language, the cloud library only when an account is used,
// the 3.9 MB world outlines fetched once per page, and the map colours named apart from app palettes.
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); });
test.afterEach(() => expect(errors).toEqual([]));

function makeTrip(title: string) {
  const trip = blankTrip({ title, currency: 'EUR', timezone: 'Asia/Tokyo' });
  trip.cities = [{ id: 'kyoto', name: 'Kyoto', chineseName: '', subtitle: '', color: '#547764', image: '', mapProvider: 'google', notes: [], coordinates: [35.01, 135.77],
    days: [{ id: 'd1', title: 'Temples', date: '', steps: [{ id: 's1', title: 'Fushimi Inari', description: '', address: '', category: 'walk', period: 'Matin' }] }] }];
  return trip;
}
async function seed(page: Page, trip: ReturnType<typeof makeTrip>, extra: Record<string, string> = {}) {
  const rows = [['a-l-est-trip-v2:' + trip.journey!.id, JSON.stringify(archive(trip))], ...Object.entries(extra)];
  await page.addInitScript(rows => { for (const [key, raw] of rows) if (!localStorage.getItem(key)) localStorage.setItem(key, raw); }, rows);
}
function record(page: Page) {
  const urls: string[] = [];
  page.on('request', request => urls.push(new URL(request.url()).pathname));
  return urls;
}
const cloudLibrary = (urls: string[]) => urls.filter(url => /supabase-js|@supabase|\/cloud-[\w-]+\.js$/.test(url));
const languageFiles = (urls: string[]) => urls.filter(url => /\/locales\/|\/lang-(en|zh|es|shared)/.test(url));

test('sans compte et en français : ni bibliothèque cloud, ni fichier de traduction', async ({ page }) => {
  const urls = record(page);
  const trip = makeTrip('Kyoto léger'); await seed(page, trip);
  await page.goto('/#/');
  await expect(page.getByRole('heading', { name: 'Mes voyages', level: 1 })).toBeVisible();
  await page.goto(`/#/carnet/${encodeURIComponent(trip.journey!.id)}/planning`); await page.reload();
  await expect(page.locator('main h1')).toBeVisible();
  expect(cloudLibrary(urls)).toEqual([]);
  expect(languageFiles(urls)).toEqual([]);
  // The account button stays available; using it is what loads the library.
  await expect(page.getByRole('button', { name: /Connexion/ }).first()).toBeVisible();
});

test('en anglais : seule la traduction anglaise est chargée, et le texte arrive sans passage par le français', async ({ page }) => {
  const urls = record(page);
  const trip = makeTrip('Kyoto in English'); await seed(page, trip, { 'a-l-est-preferences-v1': JSON.stringify({ language: 'en' }) });
  const firstHeadings: string[] = [];
  await page.exposeFunction('reportHeading', (text: string) => { firstHeadings.push(text); });
  await page.addInitScript(() => { new MutationObserver(() => { const h = document.querySelector('h1'); if (h && !(window as unknown as { seen?: boolean }).seen) { (window as unknown as { seen?: boolean }).seen = true; (window as unknown as { reportHeading: (t: string) => void }).reportHeading(h.textContent || ''); } }).observe(document, { subtree: true, childList: true }); });
  await page.goto('/#/');
  await expect(page.getByRole('heading', { name: 'My trips', level: 1 })).toBeVisible();
  expect(firstHeadings[0]).toBe('My trips');
  const files = languageFiles(urls).join(' ');
  expect(files).toMatch(/lang-en/);
  expect(files).not.toMatch(/lang-zh|lang-es|\/zh\.ts|\/es\.ts/);
  // Switching language loads that one file and translates the page.
  await page.getByRole('button', { name: 'Preferences', exact: true }).click();
  await page.getByRole('radio', { name: 'Español', exact: true }).check();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: 'Mis viajes', level: 1 })).toBeVisible();
  expect(languageFiles(urls).join(' ')).toMatch(/lang-es/);
  expect(cloudLibrary(urls)).toEqual([]);
});

test('avec un compte déjà utilisé sur l’appareil, la bibliothèque cloud est chargée au démarrage', async ({ page }) => {
  const urls = record(page);
  const trip = makeTrip('Kyoto compte'); await seed(page, trip, { 'detours-last-account-v1': JSON.stringify({ version: 1, id: '00000000-0000-4000-8000-000000000001' }) });
  await page.goto('/#/');
  await expect.poll(() => cloudLibrary(urls).length).toBeGreaterThan(0);
});

test('les contours du monde ne sont téléchargés qu’une fois, d’une vue à l’autre', async ({ page }) => {
  const urls = record(page);
  const trip = makeTrip('Kyoto carte'); await seed(page, trip);
  const view = (name: string) => `/#/carnet/${encodeURIComponent(trip.journey!.id)}/${name}`;
  await page.goto(view('map')); await expect(page.locator('.leaflet-container').first()).toBeVisible();
  await expect.poll(() => urls.filter(url => url.endsWith('/world-geography.json')).length).toBe(1);
  await page.waitForTimeout(500);
  for (const next of ['planning', 'map', 'overview', 'map']) {
    await page.evaluate(hash => { location.hash = hash; }, view(next).slice(1));
    await expect(page.locator('main h1')).toBeVisible();
    await page.waitForTimeout(300);
  }
  await page.goto('/#/'); await page.getByRole('tab', { name: 'Mon monde', exact: true }).click();
  await expect(page.locator('.leaflet-container').first()).toBeVisible();
  await page.waitForTimeout(500);
  // The hash changes keep the page: one request for the trip map, the other views and Mon monde.
  expect(urls.filter(url => url.endsWith('/world-geography.json')).length).toBe(1);
});

test('Mon monde : le choix des couleurs de la carte porte son propre nom', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('tab', { name: 'Mon monde', exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Couleurs de la carte', exact: true })).toBeVisible();
  await expect(page.getByRole('combobox', { name: 'Palette', exact: true })).toHaveCount(0);
});
