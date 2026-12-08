import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, Then } = createBdd();

Given('estoy en el portfolio', async ({ page }) => {
  await page.goto('/portfolio');
});

Then('veo el título {string}', async ({ page }, title: string) => {
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

Then('hay un enlace {string} a {string}', async ({ page }, label: string, href: string) => {
  await expect(page.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', href);
});
