import { spawn } from 'node:child_process';
import { chromium } from 'file:///C:/Users/eliot/Documents/app-vacances-27/node_modules/playwright/index.mjs';
import { chromiumTestOptions } from 'file:///C:/Users/eliot/Documents/app-vacances-27/scripts/browser-test-options.ts';
const [dir, port] = process.argv.slice(2);
const server = spawn('python', ['-m', 'http.server', port, '--bind', '127.0.0.1', '--directory', dir], { stdio: 'ignore' });
const result = {};
try {
  await new Promise(r => setTimeout(r, 1500));
  const browser = await chromium.launch(chromiumTestOptions());
  const context = await browser.newContext();
  const external = [];
  context.on('request', r => { const u = new URL(r.url()); if (!['127.0.0.1','localhost'].includes(u.hostname) && u.protocol.startsWith('http')) external.push(u.hostname); });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${port}/`);
  await page.getByRole('button', { name: 'Ajouter l’exemple Chine', exact: true }).first().click();
  await page.getByRole('heading', { name: 'Mon planning' }).waitFor();
  result.firstCity = await page.locator('.city-heading h2').first().innerText();
  result.sw = await page.evaluate(async () => { const r = await navigator.serviceWorker.ready; return !!r.active; });
  await page.reload(); await page.getByRole('heading', { name: 'Mon planning' }).waitFor();
  await context.setOffline(true); await page.reload(); await page.getByRole('heading', { name: 'Mon planning' }).waitFor();
  result.offlineReload = true;
  result.supabaseRequests = external.filter(h => h.includes('supabase')).length;
  result.externalHosts = [...new Set(external)];
  await page.screenshot({ path: process.argv[4] });
  await browser.close();
} finally { server.kill(); }
console.log(JSON.stringify(result));
