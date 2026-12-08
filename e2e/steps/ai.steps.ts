import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, Then } = createBdd();

Given('estoy en la página de integraciones AI', async ({ page }) => {
  await page.goto('/ai-integrations');
});

Then('el caso {string} está visible', async ({ page }, title: string) => {
  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
});
