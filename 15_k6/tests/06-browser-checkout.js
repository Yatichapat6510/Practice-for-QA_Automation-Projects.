import { browser } from 'k6/browser';
import { check } from 'k6';
import { SITE_URL } from '../lib/config.js';

export const options = {
  scenarios: { ui: { executor: 'shared-iterations', vus: 1, iterations: 1, options: { browser: { type: 'chromium' } } } },
  thresholds: { checks: ['rate==1.0'], browser_web_vital_lcp: ['p(75)<2500'], browser_web_vital_inp: ['p(75)<200'] },
};

export default async function () {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();
  try {
    await page.goto(SITE_URL, { waitUntil: 'networkidle' });
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await Promise.all([page.waitForNavigation(), page.locator('#login-button').click()]);
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    check(await page.locator('.shopping_cart_badge').textContent(), { 'cart has two items': (text) => text === '2' });
    await Promise.all([page.waitForNavigation(), page.locator('.shopping_cart_link').click()]);
    await Promise.all([page.waitForNavigation(), page.locator('[data-test="checkout"]').click()]);
    await page.locator('[data-test="firstName"]').fill('Somchai');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await page.locator('[data-test="postalCode"]').fill('10110');
    await Promise.all([page.waitForNavigation(), page.locator('[data-test="continue"]').click()]);
    check(await page.locator('.complete-header').textContent(), { 'order completes': (text) => text === 'Thank you for your order!' });
  } finally { await page.close(); await context.close(); }
}
