import { test, expect, type Page, type BrowserContext } from '@playwright/test';
import { fixture } from '../../scripts/assistant-fixture.mjs';
import { archive, tripKey } from '../../src/journeys';

// Lot ship 11: a write made by another tab just before it releases the notebook lock must never
// be overwritten. localStorage reaches other tabs asynchronously, so the lock alone is not enough.
const trip = fixture(), key = tripKey(trip.journey!.id);
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); });
test.afterEach(() => expect(errors).toEqual([]));

async function open(page: Page) {
  await page.goto('/');
  await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), { key, raw: JSON.stringify(archive(trip)) });
  await page.reload();
  await page.getByRole('button', { name: 'Ouvrir ' + trip.journey!.title, exact: true }).click();
}
/** Another tab takes the notebook lock and keeps it until `release` runs there. */
async function holdLock(context: BrowserContext) {
  const other = await context.newPage(); await other.goto('/');
  await other.evaluate(key => new Promise<void>(acquired => { void navigator.locks.request(key, () => { acquired(); return new Promise<void>(resolve => { (window as unknown as { release: () => void }).release = resolve; }); }); }), key);
  return other;
}
/** The other tab writes a step note, then gives the lock back in the same task. */
async function writeThenRelease(other: Page, note: string) {
  await other.evaluate(({ key, note }) => {
    const saved = JSON.parse(localStorage.getItem(key)!); saved.state.notes.a = note;
    localStorage.setItem(key, JSON.stringify(saved));
    (window as unknown as { release: () => void }).release();
  }, { key, note });
}
const stored = (page: Page) => page.evaluate(key => JSON.parse(localStorage.getItem(key)!).state.notes as Record<string, string>, key);

test('an ordinary edit waiting for the lock keeps the note the other tab wrote just before', async ({ page, context }) => {
  await open(page);
  await page.getByRole('navigation', { name: 'Navigation principale' }).getByRole('button', { name: 'Mon carnet pratique', exact: true }).click();
  const other = await holdLock(context);
  await page.locator('#general-notes').fill('Écrit dans cet onglet');
  await writeThenRelease(other, 'Écrit dans l’autre onglet');
  await expect.poll(async () => { const notes = await stored(page); return [notes.general, notes.a]; }, { timeout: 8000 }).toEqual(['Écrit dans cet onglet', 'Écrit dans l’autre onglet']);
  // The page settles on the merged notebook, not on its own stale copy.
  await expect(page.locator('#general-notes')).toHaveValue('Écrit dans cet onglet');
  await page.waitForTimeout(500);
  expect((await stored(page)).a).toBe('Écrit dans l’autre onglet');
  await other.close();
});

test('the assistant refuses an action when the other tab wrote while it waited, and loses nothing', async ({ page, context }) => {
  await open(page);
  await page.locator('.page-intro .action-menu-trigger').click();
  await page.locator('.page-intro .action-menu-panel').getByRole('button', { name: 'Assistant du carnet', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Activité concernée', { exact: true }).selectOption('b');
  await dialog.getByLabel('Texte à ajouter', { exact: true }).fill('Note de l’assistant');
  await dialog.getByRole('button', { name: 'Prévisualiser cette action', exact: true }).click();
  const other = await holdLock(context);
  await dialog.getByRole('button', { name: 'Confirmer cette action', exact: true }).click();
  await writeThenRelease(other, 'Écrit pendant l’attente');
  await expect(dialog.getByRole('alert')).toContainText('droits ont changé');
  const notes = await stored(page);
  expect(notes.a).toBe('Écrit pendant l’attente');
  expect(notes.b).not.toBe('Note de l’assistant');
  await other.close();
});
