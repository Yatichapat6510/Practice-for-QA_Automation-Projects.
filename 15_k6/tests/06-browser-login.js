import { browser } from 'k6/browser';
import { check } from 'k6';
import { SITE_URL } from '../lib/config.js';

export const options = {
  scenarios: { ui: { executor: 'shared-iterations', vus: 1, iterations: 1, options: { browser: { type: 'chromium' } } } },
  thresholds: { checks: ['rate==1.0'], browser_web_vital_lcp: ['p(75)<2500'] },
};

export default async function () {
  const page = await browser.newPage();
  try {
    await page.goto(SITE_URL);
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await Promise.all([page.waitForNavigation(), page.locator('#login-button').click()]);
    check(await page.locator('.title').textContent(), { 'on products page': (text) => text === 'Products' });
    check(await page.locator('.inventory_item').count(), { 'has products': (count) => count > 0 });
  } finally { await page.close(); }
}
