# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apple-design.spec.ts >> closing a sheet preserves keyboard navigation and an unsaved trip stays unsaved
- Location: tests\e2e\apple-design.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://127.0.0.1:52981/", waiting until "load"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('closing a sheet preserves keyboard navigation and an unsaved trip stays unsaved', async ({ page }) => {
> 4  |   await page.goto('/');
     |              ^ Error: page.goto: Test timeout of 30000ms exceeded.
  5  |   const trigger = page.getByRole('button', { name: 'Créer un voyage', exact: true });
  6  |   await trigger.click();
  7  |   const dialog = page.getByRole('dialog');
  8  |   await dialog.getByLabel('Titre du voyage', { exact: true }).fill('Brouillon de test');
  9  |   await page.keyboard.press('Escape');
  10 |   await expect(dialog).toHaveCount(0);
  11 |   await expect(trigger).toBeFocused();
  12 |   expect(await page.evaluate(() => Object.keys(localStorage).filter(key => key.startsWith('a-l-est-trip-v2:')))).toEqual([]);
  13 | });
  14 | 
  15 | test('a mobile sheet follows a drag, reverses without losing the draft, then dismisses on a flick', async ({ page }) => {
  16 |   await page.setViewportSize({ width: 390, height: 844 });
  17 |   await page.goto('/');
  18 |   await page.getByRole('button', { name: 'Créer un voyage', exact: true }).click();
  19 |   const dialog = page.getByRole('dialog');
  20 |   await dialog.getByLabel('Titre du voyage', { exact: true }).fill('Brouillon conservé');
  21 |   await expect.poll(() => dialog.evaluate(el => Math.abs(el.getBoundingClientRect().bottom - innerHeight))).toBeLessThan(1);
  22 |   const handle = await page.locator('.sheet-grabber').boundingBox();
  23 |   if (!handle) throw new Error('Mobile sheet grabber is missing');
  24 |   const x = handle.x + handle.width / 2, y = handle.y + handle.height / 2;
  25 |   await page.mouse.move(x, y);
  26 |   await page.mouse.down();
  27 |   await page.mouse.move(x, y + 90, { steps: 8 });
  28 |   expect(await dialog.evaluate(el => el.getBoundingClientRect().bottom - innerHeight)).toBeGreaterThan(70);
  29 |   await page.mouse.move(x, y, { steps: 8 });
  30 |   await page.mouse.up();
  31 |   await expect(dialog).toBeVisible();
  32 |   await expect(dialog.getByLabel('Titre du voyage', { exact: true })).toHaveValue('Brouillon conservé');
  33 |   await expect.poll(() => dialog.evaluate(el => Math.abs(el.getBoundingClientRect().bottom - innerHeight))).toBeLessThan(1);
  34 |   await page.mouse.move(x, y);
  35 |   await page.mouse.down();
  36 |   await page.mouse.move(x, y + 230, { steps: 12 });
  37 |   await page.mouse.up();
  38 |   await expect(dialog).toHaveCount(0);
  39 |   await expect(page.getByRole('button', { name: 'Créer un voyage', exact: true })).toBeFocused();
  40 |   await page.reload();
  41 |   await expect(page.getByRole('heading', { name: 'Ton prochain voyage commence ici.', exact: true })).toBeVisible();
  42 | });
  43 | 
  44 | test('reduced motion uses a static sheet and retains all keyboard controls', async ({ page }) => {
  45 |   await page.setViewportSize({ width: 320, height: 844 });
  46 |   await page.emulateMedia({ reducedMotion: 'reduce' });
  47 |   await page.goto('/');
  48 |   await page.getByRole('button', { name: 'Créer un voyage', exact: true }).click();
  49 |   const dialog = page.getByRole('dialog');
  50 |   expect(await dialog.evaluate(el => getComputedStyle(el).transform)).toBe('none');
  51 |   expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  52 |   await page.keyboard.press('Tab');
  53 |   expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
  54 |   await page.keyboard.press('Escape');
  55 |   await expect(dialog).toHaveCount(0);
  56 | });
  57 | 
```