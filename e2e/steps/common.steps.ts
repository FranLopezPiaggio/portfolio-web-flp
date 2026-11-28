import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, Then } = createBdd();

Given('estoy en la página principal', async ({ page }) => {
  await page.goto('/');
});

Then('la sección {string} está en el viewport', async ({ page }, id: string) => {
  await expect(page.locator(`#${id}`)).toBeInViewport();
});
