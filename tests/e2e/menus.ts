import type { Locator, Page } from '@playwright/test';

/** Lot ship 07: the notebook's secondary actions (Voir Maintenant, Assistant, Exporter) are behind « ⋯ ». */
export async function notebookMenu(page: Page) {
  const trigger = page.locator('.page-intro .action-menu-trigger');
  if (await trigger.getAttribute('aria-expanded') !== 'true') await trigger.click();
  return page.locator('.page-intro .action-menu-panel');
}

/** Lot ship 07: a home card's actions are behind its own « ⋯ ». */
export async function cardMenu(scope: Page | Locator) {
  const trigger = scope.locator('.journey-card-menu .action-menu-trigger').first();
  if (await trigger.getAttribute('aria-expanded') !== 'true') await trigger.click();
  return scope.locator('.journey-card-menu .action-menu-panel').first();
}
