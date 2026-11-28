import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, Then, When } = createBdd();

When('hago clic en el enlace {string} de la navegación principal', async ({ page }, label: string) => {
  await page
    .getByRole('navigation', { name: 'Navegación principal' })
    .getByRole('link', { name: label, exact: true })
    .click();
});

When('hago clic en el botón {string} del navbar', async ({ page }, label: string) => {
  await page.locator('header').getByRole('button', { name: label, exact: true }).first().click();
});

When('hago clic en el botón {string} del hero', async ({ page }, label: string) => {
  await page.locator('#inicio').getByRole('button', { name: label }).click();
});

When('hago clic en el indicador {string}', async ({ page }, label: string) => {
  await page.getByRole('button', { name: label }).click();
});

Then('el canvas de frames está presente', async ({ page }) => {
  await expect(page.locator('canvas[aria-hidden="true"]').first()).toBeVisible();
});

Given('un viewport móvil', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
});

Given('un viewport desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
});

Then('la página no tiene scroll horizontal', async ({ page }) => {
  const scrollX = await page.evaluate(() => {
    window.scrollTo(240, window.scrollY);
    return window.scrollX;
  });
  expect(scrollX).toBe(0);
});

When('abro el menú móvil', async ({ page }) => {
  await page.getByRole('button', { name: 'Abrir menú' }).click();
});

When('hago clic en el enlace {string} de la navegación móvil', async ({ page }, label: string) => {
  await page
    .getByRole('navigation', { name: 'Navegación móvil' })
    .getByRole('link', { name: label, exact: true })
    .click();
});
