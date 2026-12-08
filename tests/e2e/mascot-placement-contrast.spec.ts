import { test, expect, type Page } from '@playwright/test';
import { archive, blankTrip } from '../../src/journeys';

// Lot ship 03: the docked companion never covers a control or visible text, its focus is
// visible, and quiet day details keep 4.5:1 in both themes.
const errors: string[] = [];
test.beforeEach(({ page }) => { errors.length = 0; page.on('pageerror', error => errors.push(error.message)); });
test.afterEach(() => expect(errors).toEqual([]));

const trip = blankTrip({ title: 'Carnet mascotte', currency: 'EUR', timezone: 'Europe/Paris' });
trip.departureDate = '2027-05-01';
trip.cities = [{ id: 'lyon', name: 'Lyon', chineseName: '里昂', subtitle: 'Traboules', color: '#547764', image: '', mapProvider: 'google', notes: [],
  days: Array.from({ length: 3 }, (_, i) => ({ id: `d${i}`, title: `Jour à Lyon ${i + 1}`, date: `2027-05-0${i + 1}`, steps: [
    { id: `s${i}a`, title: 'Traboules du Vieux-Lyon', description: 'Entrer discrètement.', address: 'Rue Saint-Jean, Lyon', category: 'walk' as const, period: 'Matin' },
    { id: `s${i}b`, title: 'Bouchon lyonnais', description: 'Réserver la veille.', address: 'Rue Mercière, Lyon', category: 'food' as const, period: 'Soir' } ] })) }];
const id = trip.journey!.id;
async function seed(page: Page, theme: 'light' | 'dark') {
  const key = 'a-l-est-trip-v2:' + id, raw = JSON.stringify(archive(trip));
  await page.addInitScript(({ key, raw, theme }) => { if (!localStorage.getItem(key)) localStorage.setItem(key, raw); localStorage.setItem('a-l-est-preferences-v1', JSON.stringify({ language: 'fr', theme })); }, { key, raw, theme });
}

/** Controls and text that are visible (topmost) under the companion. */
const covered = (page: Page) => page.evaluate(() => {
  const pet = document.querySelector<HTMLElement>('.floating-mascot')!, r = pet.getBoundingClientRect(), hits: string[] = [];
  pet.style.visibility = 'hidden';
  const under = (b: DOMRect, el: Element) => {
    if (!(b.width && b.height && b.left < r.right && b.right > r.left && b.top < r.bottom && b.bottom > r.top)) return false;
    const top = document.elementFromPoint((Math.max(b.left, r.left) + Math.min(b.right, r.right)) / 2, (Math.max(b.top, r.top) + Math.min(b.bottom, r.bottom)) / 2);
    return !!top && (top === el || el.contains(top) || top.contains(el));
  };
  for (const el of document.querySelectorAll('a[href],button,input,select,textarea,summary,[role=button]')) if (!pet.contains(el) && under(el.getBoundingClientRect(), el)) hits.push('control: ' + (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 30));
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n: Node | null; (n = walker.nextNode());) {
    const parent = n.parentElement; if (!n.textContent?.trim() || !parent || pet.contains(n) || parent.closest('[aria-hidden=true],.sr-only')) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    if ([...range.getClientRects()].some(b => under(b, parent))) hits.push('text: ' + n.textContent.trim().slice(0, 30));
  }
  pet.style.visibility = '';
  return hits;
});

for (const viewport of [{ width: 1440, height: 900 }, { width: 1280, height: 720 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
  test(`la mascotte ancrée ne couvre ni contrôle ni texte (${viewport.width} px)`, async ({ page }) => {
    await page.setViewportSize(viewport); await page.emulateMedia({ reducedMotion: 'reduce' });
    await seed(page, 'light');
    for (const target of ['/#/', `/#/carnet/${encodeURIComponent(id)}/planning`, `/#/carnet/${encodeURIComponent(id)}/overview`]) {
      await page.goto(target); await page.reload();
      await expect(page.locator('.mascot-sprite')).toHaveAttribute('data-ready', 'true');
      await expect(page.locator('.floating-mascot')).toHaveAttribute('data-docked', 'true');
      for (const ratio of [0, .5, 1]) {
        await page.evaluate(r => scrollTo(0, document.documentElement.scrollHeight * r), ratio);
        await expect.poll(() => covered(page), { message: `${target} @ ${ratio}` }).toEqual([]);
      }
    }
  });
}

test('le focus clavier de la mascotte est visible', async ({ page }) => {
  await seed(page, 'dark');
  await page.goto('/#/');
  const button = page.locator('.floating-mascot .pet-button');
  await expect(page.locator('.mascot-sprite')).toHaveAttribute('data-ready', 'true');
  await button.focus(); await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  // The button is clipped to the drawn character (clip-path), which hides any outline on
  // it: the ring must be on the unclipped wrapper.
  const ring = await button.evaluate(el => { const wrap = getComputedStyle(el.parentElement!); return { visible: el.matches(':focus-visible'), style: wrap.outlineStyle, width: parseFloat(wrap.outlineWidth), wrapClip: wrap.clipPath }; });
  expect(ring).toEqual({ visible: true, style: 'solid', width: 3, wrapClip: 'none' });
  // Paint check: pixels just outside the companion change when the ring appears.
  const box = (await page.locator('.floating-mascot').boundingBox())!;
  const clip = { x: box.x - 8, y: box.y - 8, width: box.width + 16, height: box.height + 16 };
  const focused = await page.screenshot({ clip });
  await button.evaluate(el => el.blur());
  expect(Buffer.compare(focused, await page.screenshot({ clip }))).not.toBe(0);
});

for (const theme of ['light', 'dark'] as const) test(`date et compteurs de la journée à 4,5:1 au moins (${theme})`, async ({ page }) => {
  await seed(page, theme);
  await page.goto(`/#/carnet/${encodeURIComponent(id)}/planning`);
  await expect(page.locator('.day-date')).toBeVisible();
  const ratio = (selector: string) => page.locator(selector).first().evaluate(el => {
    const rgb = (c: string) => c.match(/[\d.]+/g)!.map(Number);
    const lum = (c: number[]) => { const f = (v: number) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
    let bg = [255, 255, 255];
    const layers: number[][] = [];
    for (let e: Element | null = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if ((c[3] ?? 1) > 0) { layers.push(c); if ((c[3] ?? 1) >= 1) break; } }
    for (const l of layers.reverse()) { const a = l[3] ?? 1; bg = [0, 1, 2].map(i => l[i] * a + bg[i] * (1 - a)); }
    const fg = rgb(getComputedStyle(el).color), x = lum(fg), y = lum(bg);
    return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
  });
  expect(await ratio('.day-date')).toBeGreaterThanOrEqual(4.5);
  expect(await ratio('.day-heading .eyebrow span')).toBeGreaterThanOrEqual(4.5);
  await page.goto(`/#/carnet/${encodeURIComponent(id)}/overview`); await page.reload();
  await expect(page.locator('.overview-city h2 small').first()).toBeVisible();
  expect(await ratio('.overview-city h2 small')).toBeGreaterThanOrEqual(4.5);
});
