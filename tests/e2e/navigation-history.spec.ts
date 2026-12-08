import { test, expect, type Page } from '@playwright/test';
import { archive, blankTrip } from '../../src/journeys';

// Lot ship 02: every screen has an address, the back button stays inside Détours,
// and the new screen's title takes focus so a screen reader announces it.
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); });
test.afterEach(() => expect(errors).toEqual([]));

const trip = blankTrip({ title: 'Carnet de navigation', currency: 'EUR', timezone: 'Europe/Paris' });
const id = trip.journey!.id;
async function seed(page: Page) {
  const key = 'a-l-est-trip-v2:' + id, raw = JSON.stringify(archive(trip));
  await page.addInitScript(({ key, raw }) => { if (!localStorage.getItem(key)) localStorage.setItem(key, raw); }, { key, raw });
}
const home = (page: Page) => page.getByRole('heading', { level: 1, name: 'Mes voyages', exact: true });
const title = (page: Page, name: string) => page.locator('#main').getByRole('heading', { level: 1, name, exact: true });
const nav = (page: Page) => page.getByRole('navigation', { name: 'Navigation principale' });
const hash = (page: Page) => page.evaluate(() => location.hash);

test('accueil → carnet → vue : le retour remonte écran par écran sans quitter Détours', async ({ page }) => {
  await seed(page);
  await page.goto('/');
  await expect(home(page)).toBeVisible();
  await page.getByRole('button', { name: 'Ouvrir Carnet de navigation', exact: true }).click();
  await expect(title(page, 'Mon planning')).toBeFocused();
  expect(await hash(page)).toBe(`#/carnet/${encodeURIComponent(id)}/planning`);

  await nav(page).getByRole('button', { name: 'Vue d’ensemble', exact: true }).click();
  await expect(title(page, 'Vue d’ensemble')).toBeFocused();
  expect(await hash(page)).toBe(`#/carnet/${encodeURIComponent(id)}/overview`);

  await page.goBack();
  await expect(title(page, 'Mon planning')).toBeFocused();
  await expect(nav(page).getByRole('button', { name: 'Mon planning', exact: true })).toHaveAttribute('aria-current', 'page');

  await page.goBack();
  await expect(home(page)).toBeFocused();
  expect(await hash(page)).toBe('');
  expect(page.url()).toMatch(/^http:\/\/127\.0\.0\.1:\d+\/$/);
  await expect(page).toHaveTitle('Détours — Mes voyages');

  await page.goForward();
  await expect(title(page, 'Mon planning')).toBeFocused();
});

test('le bouton « Mes voyages » ajoute une étape que le retour défait', async ({ page }) => {
  await seed(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Ouvrir Carnet de navigation', exact: true }).click();
  await nav(page).getByRole('button', { name: 'Mes transports', exact: true }).click();
  await expect(title(page, 'Mes transports')).toBeVisible();
  await page.getByRole('button', { name: 'Mes voyages', exact: true }).first().click();
  await expect(home(page)).toBeFocused();
  await page.goBack();
  await expect(title(page, 'Mes transports')).toBeVisible();
});

test('une adresse de vue ouvre cette vue, survit au rechargement, et le retour mène à l’accueil', async ({ page }) => {
  await seed(page);
  await page.goto(`/#/carnet/${encodeURIComponent(id)}/overview`);
  await expect(title(page, 'Vue d’ensemble')).toBeVisible();
  await page.reload();
  await expect(title(page, 'Vue d’ensemble')).toBeVisible();
  await page.goBack();
  await expect(home(page)).toBeVisible();
  expect(page.url()).toMatch(/^http:\/\/127\.0\.0\.1:\d+\/$/);
});

test('une adresse vers un carnet absent revient à l’accueil sans erreur', async ({ page }) => {
  await page.goto('/#/carnet/inconnu/planning');
  await expect(home(page)).toBeVisible();
  expect(await hash(page)).toBe('');
});

test('les liens d’invitation #invite= fonctionnent toujours', async ({ page }) => {
  await seed(page);
  await page.goto('/#invite=' + 'b'.repeat(64));
  await expect(page.locator('.invitation-banner')).toBeVisible();
  expect(await hash(page)).toBe('');
  await page.getByRole('button', { name: 'Ouvrir Carnet de navigation', exact: true }).click();
  await expect(title(page, 'Mon planning')).toBeVisible();
  await page.goBack();
  await expect(home(page)).toBeVisible();
});
