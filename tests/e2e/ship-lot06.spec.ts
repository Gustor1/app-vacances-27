import { test, expect, type Page } from '@playwright/test';
import { cardMenu } from './menus';
import { archive, blankTrip } from '../../src/journeys';

// Lot ship 06: messages only when something really changed, a named deletion that can be undone,
// a sign-in that never leaves the app, a draft protected on reload, a proposed time zone,
// countries kept from an import, and an offline text that matches the absence of an account.
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); });
test.afterEach(() => expect(errors).toEqual([]));

const trip = blankTrip({ title: 'Carnet du lot six', currency: 'EUR', timezone: 'Europe/Paris' });
trip.cities = [{ id: 'lyon', name: 'Lyon', chineseName: '', subtitle: '', color: '#547764', image: '', mapProvider: 'google', notes: [], days: [] }];
const id = trip.journey!.id, key = 'a-l-est-trip-v2:' + id;
async function seed(page: Page) {
  await page.addInitScript(({ key, raw }) => { if (!localStorage.getItem(key)) localStorage.setItem(key, raw); }, { key, raw: JSON.stringify(archive(trip)) });
}
const view = (name: string) => `/#/carnet/${encodeURIComponent(id)}/${name}`;

test('une réécriture identique ne montre aucun message ; un vrai changement d’un autre onglet, si', async ({ page, context }) => {
  await seed(page); await page.goto(view('planning'));
  await expect(page.getByRole('heading', { name: 'Lyon' }).first()).toBeVisible();
  // Same content written back (the account sync does this): nothing to announce.
  await page.evaluate(key => { localStorage.setItem(key, localStorage.getItem(key)!); window.dispatchEvent(new Event('detours-storage')); }, key);
  await page.waitForTimeout(400);
  await expect(page.getByText('Carnet actualisé depuis un autre onglet.')).toHaveCount(0);
  await expect(page.getByText('Carnet mis à jour depuis ton compte.')).toHaveCount(0);
  // A real change from a second tab is still announced.
  const other = await context.newPage();
  await other.goto(view('planning'));
  await other.evaluate(key => { const saved = JSON.parse(localStorage.getItem(key)!); saved.state.cities[0].name = 'Lyon modifiée'; localStorage.setItem(key, JSON.stringify(saved)); }, key);
  await expect(page.getByText('Carnet actualisé depuis un autre onglet.')).toBeVisible();
  await other.close();
});

test('la suppression nomme le carnet et peut être annulée sans compte', async ({ page }) => {
  await seed(page); await page.goto('/#/');
  const card = page.locator('.journey-card').filter({ hasText: 'Carnet du lot six' });
  await (await cardMenu(card)).getByRole('button',{name:'Supprimer',exact:true}).click();
  const dialog = page.getByRole('dialog', { name: 'Supprimer « Carnet du lot six » ?' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Supprimer le carnet', exact: true }).click();
  await expect(page.locator('.journey-card')).toHaveCount(0);
  const notice = page.locator('.deleted-notice');
  await expect(notice).toContainText('Carnet « Carnet du lot six » supprimé.');
  await notice.getByRole('button', { name: 'Annuler', exact: true }).click();
  await expect(page.getByText('« Carnet du lot six » est de retour.', { exact: true })).toBeVisible();
  await expect(notice).toHaveCount(0);
  await expect(page.locator('.journey-card')).toHaveCount(1);
  // The trip is really back, and its recovery copy is gone, so nothing stale remains after a reload.
  await page.reload();
  await expect(page.locator('.journey-card').filter({ hasText: 'Carnet du lot six' })).toHaveCount(1);
  await expect(page.getByText('Carnets supprimés : copies de récupération')).toHaveCount(0);
  await expect(page.getByText('« Carnet du lot six » est de retour.')).toHaveCount(0);
});

test('un service de connexion injoignable laisse dans l’appli avec un message', async ({ page, context }) => {
  // Nothing reaches the real service: every request to it fails like an unreachable server.
  await context.route(/supabase\.co/, route => route.abort('connectionrefused'));
  await page.goto('/#/');
  await page.getByRole('button', { name: 'Connexion', exact: true }).click();
  await page.getByRole('button', { name: 'Mon compte et mes sauvegardes', exact: true }).click();
  const login = page.getByRole('button', { name: 'Se connecter avec Google', exact: true });
  test.skip(!await login.count(), 'Comptes non configurés dans cet environnement');
  await login.click();
  await expect(page.getByText('Le service de connexion ne répond pas. Réessaie plus tard ; tes carnets restent sur cet appareil.').first()).toBeVisible({ timeout: 10000 });
  expect(page.url()).toContain('127.0.0.1');
});

test('un formulaire modifié prévient avant de quitter la page ; un formulaire intact non', async ({ page }) => {
  await seed(page); await page.goto(view('planning'));
  await page.getByRole('button', { name: 'Ajouter une ville' }).first().click();
  await page.getByRole('dialog').locator('input[name="name"]').fill('Kyoto');
  const prompts: string[] = [];
  page.on('dialog', dialog => { prompts.push(dialog.type()); void dialog.accept(); });
  await page.close({ runBeforeUnload: true });
  await expect.poll(() => prompts).toEqual(['beforeunload']);
});

test('aucune alerte de départ sans modification', async ({ page }) => {
  await seed(page); await page.goto(view('planning'));
  await page.getByRole('button', { name: 'Ajouter une ville' }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const prompts: string[] = [];
  page.on('dialog', dialog => { prompts.push(dialog.type()); void dialog.accept(); });
  await page.close({ runBeforeUnload: true });
  expect(prompts).toEqual([]);
});

test('un pays à fuseau unique propose son fuseau ; un fuseau choisi reste choisi', async ({ page }) => {
  await page.goto('/#/');
  await page.getByRole('button', { name: 'Créer un voyage', exact: true }).click();
  const dialog = page.getByRole('dialog');
  const zone = dialog.locator('input[name="timezone"]');
  await expect(zone).toHaveValue('UTC');
  await dialog.getByRole('textbox', { name: 'Rechercher un pays' }).fill('Japon');
  await dialog.getByRole('checkbox', { name: 'Japon', exact: true }).check();
  await expect(zone).toHaveValue('Asia/Tokyo');
  // A country with several zones proposes nothing: the traveller chooses.
  await dialog.getByRole('textbox', { name: 'Rechercher un pays' }).fill('Chine');
  await dialog.getByRole('checkbox', { name: 'Chine', exact: true }).check();
  await expect(zone).toHaveValue('UTC');
  await zone.fill('Asia/Shanghai');
  await dialog.getByRole('checkbox', { name: 'Chine', exact: true }).uncheck();
  await expect(zone).toHaveValue('Asia/Shanghai');
});

test('les pays choisis à l’import sont gardés dans le carnet créé', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Créer depuis un planning', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Ton programme', { exact: true }).fill('Kyoto\nJour 1\nMatin : Temple');
  await dialog.getByRole('button', { name: 'Saisir mon aperçu manuellement', exact: true }).click();
  await dialog.getByLabel('Titre du voyage', { exact: true }).fill('Import avec pays');
  await dialog.getByLabel('Devise de référence', { exact: true }).fill('JPY');
  await dialog.getByLabel('Fuseau du voyage', { exact: true }).fill('Asia/Tokyo');
  await dialog.getByLabel('Ville, région ou lieu de séjour', { exact: true }).fill('Kyoto');
  await dialog.getByLabel('Titre de la journée', { exact: true }).fill('Jour 1');
  await dialog.getByText('Pays du voyage (facultatif)', { exact: true }).click();
  await dialog.getByRole('textbox', { name: 'Rechercher un pays' }).fill('Japon');
  await dialog.getByRole('checkbox', { name: 'Japon', exact: true }).check();
  await dialog.getByRole('button', { name: 'Créer et ouvrir le carnet', exact: true }).click();
  await expect(dialog).not.toBeVisible();
  const countries = await page.evaluate(() => JSON.parse(localStorage.getItem('a-l-est-trip-v2:' + sessionStorage.getItem('a-l-est-open-trip-v2'))!).state.journey.countries);
  expect(countries).toEqual(['JP']);
});

test('hors ligne et sans compte, le texte ne parle pas d’envoi', async ({ page, context }) => {
  await seed(page); await page.goto(view('notebook')); await page.reload();
  const offline = page.locator('.offline-status');
  await expect(offline).toContainText('Internet disponible. Sans compte, tes carnets restent sur cet appareil.');
  await context.setOffline(true);
  await expect(offline).toContainText('Internet indisponible. Sans compte, rien n’est envoyé : tes changements restent sur cet appareil.');
  await expect(offline).not.toContainText('l’envoi');
  await context.setOffline(false);
});
