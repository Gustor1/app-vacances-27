import { test, expect, type Page } from '@playwright/test';
import { archive, blankTrip } from '../../src/journeys';

// Lot ship 01: forms never announce a success that did not happen, never block on an
// invisible requirement, and explain every refusal next to the actions.
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); });
test.afterEach(() => expect(errors).toEqual([]));

async function openSeededTrip(page: Page) {
  const trip = blankTrip({ title: 'Carnet de test', currency: 'EUR', timezone: 'Europe/Paris' });
  const key = 'a-l-est-trip-v2:' + trip.journey!.id, raw = JSON.stringify(archive(trip));
  await page.addInitScript(({ key, raw }) => { if (!localStorage.getItem(key)) localStorage.setItem(key, raw); }, { key, raw });
  await page.goto('/');
  await page.getByRole('button', { name: 'Ouvrir Carnet de test', exact: true }).click();
  return key;
}

test('ville : un fuseau inconnu est refusé sur place, sans faux succès', async ({ page }) => {
  const key = await openSeededTrip(page);
  await page.getByRole('button', { name: 'Ajouter une étape au voyage', exact: true }).click();
  const dialog = page.getByRole('dialog');
  const name = dialog.getByLabel('Ville, région ou lieu de séjour', { exact: true });
  const timezone = dialog.getByRole('combobox', { name: 'Fuseau de cette étape (facultatif)', exact: true });

  await dialog.getByRole('button', { name: 'Enregistrer la ville', exact: true }).click();
  await expect(dialog.getByRole('alert')).toContainText('Ce champ est obligatoire.');
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toBeFocused();

  await name.fill('Kyoto');
  await expect(name).not.toHaveAttribute('aria-invalid', 'true');
  await timezone.fill('Mars/Olympus');
  await dialog.getByRole('button', { name: 'Enregistrer la ville', exact: true }).click();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('alert')).toContainText('Fuseau inconnu. Exemple : Europe/Paris ou Asia/Tokyo.');
  await expect(timezone).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByText('Nouvelle étape ajoutée.')).toHaveCount(0);
  expect(await page.evaluate(k => JSON.parse(localStorage.getItem(k)!).state.cities.length, key)).toBe(0);

  await timezone.fill('Asia/Tokyo');
  await dialog.getByRole('button', { name: 'Enregistrer la ville', exact: true }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByText('Nouvelle étape ajoutée.')).toBeVisible();
  await expect.poll(() => page.evaluate(k => JSON.parse(localStorage.getItem(k)!).state.cities[0]?.timezone, key)).toBe('Asia/Tokyo');
});

test('ville : une seule coordonnée est signalée sous le bon champ', async ({ page }) => {
  await openSeededTrip(page);
  await page.getByRole('button', { name: 'Ajouter une étape au voyage', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Ville, région ou lieu de séjour', { exact: true }).fill('Kyoto');
  await dialog.getByLabel('Latitude', { exact: true }).fill('35');
  await dialog.getByRole('button', { name: 'Enregistrer la ville', exact: true }).click();
  await expect(dialog.getByRole('alert')).toContainText('Renseigne les deux coordonnées ou laisse-les vides.');
  await expect(dialog.getByLabel('Longitude', { exact: true })).toHaveAttribute('aria-invalid', 'true');
});

test('ville : espaces seuls, nuits négatives et latitude hors bornes expliqués en français', async ({ page }) => {
  await openSeededTrip(page);
  await page.getByRole('button', { name: 'Ajouter une étape au voyage', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Ville, région ou lieu de séjour', { exact: true }).fill('   ');
  await dialog.getByLabel('Nombre de nuits (facultatif)', { exact: true }).fill('-3');
  await dialog.getByLabel('Latitude', { exact: true }).fill('200');
  await dialog.getByLabel('Longitude', { exact: true }).fill('10');
  await dialog.getByRole('button', { name: 'Enregistrer la ville', exact: true }).click();
  const alert = dialog.getByRole('alert');
  await expect(alert).toContainText('3 champs sont à corriger.');
  await expect(alert).toContainText('Ce champ est obligatoire.');
  await expect(alert).toContainText('Saisis une valeur d’au moins 0.');
  await expect(alert).toContainText('Saisis une valeur d’au plus 90.');
  await expect(dialog.getByLabel('Ville, région ou lieu de séjour', { exact: true })).toBeFocused();
});

test('voyage : création possible sans choisir de pays', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Créer un voyage', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('combobox', { name: 'Devise de référence', exact: true })).toHaveValue(/^[A-Z]{3}$/);
  await dialog.getByLabel('Titre du voyage', { exact: true }).fill('Sans pays');
  await dialog.getByRole('button', { name: 'Créer le carnet', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Ton premier détour', exact: true })).toBeVisible();
});

test('voyage : devise inconnue expliquée sur place', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Créer un voyage', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Titre du voyage', { exact: true }).fill('Devise fausse');
  await dialog.getByRole('combobox', { name: 'Devise de référence', exact: true }).fill('ZZZ');
  await dialog.getByRole('button', { name: 'Créer le carnet', exact: true }).click();
  await expect(dialog.getByRole('alert')).toContainText('Code de devise inconnu. Exemple : EUR, JPY ou USD.');
  await expect(dialog.getByRole('combobox', { name: 'Devise de référence', exact: true })).toHaveAttribute('aria-invalid', 'true');
});

test('import de planning : devise et fuseau déjà remplis, création en un clic', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Créer depuis un planning', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Ton programme', { exact: true }).fill('Lyon\nJour 1\nMatin : Musée imaginaire');
  await dialog.getByRole('button', { name: 'Saisir mon aperçu manuellement', exact: true }).click();
  await expect(dialog.getByLabel('Devise de référence', { exact: true })).toHaveValue(/^[A-Z]{3}$/);
  await expect(dialog.getByLabel('Fuseau du voyage', { exact: true })).not.toHaveValue('');
  await dialog.getByLabel('Titre du voyage', { exact: true }).fill('Programme en un clic');
  await dialog.getByLabel('Ville, région ou lieu de séjour', { exact: true }).fill('Lyon');
  await dialog.getByLabel('Titre de la journée', { exact: true }).fill('Jour 1');
  await dialog.getByRole('button', { name: 'Créer et ouvrir le carnet', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.locator('.app-shell')).toBeVisible();
});
