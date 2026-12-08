import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, Then, When } = createBdd();

Given('estoy en el blog', async ({ page }) => {
  await page.goto('/blog');
});

Then('se muestra {int} artículo', async ({ page }, count: number) => {
  await expect(page.locator('main article')).toHaveCount(count);
});

Then('el enlace {string} está visible', async ({ page }, label: string) => {
  await expect(page.getByRole('link', { name: label, exact: true })).toBeVisible();
});

When('hago clic en el enlace del artículo {string}', async ({ page }, title: string) => {
  await page.getByRole('main').getByRole('link', { name: title, exact: true }).click();
});

When('hago clic en el enlace {string}', async ({ page }, label: string) => {
  await page.getByRole('main').getByRole('link', { name: label, exact: true }).click();
});

Then('el artículo muestra el autor {string}', async ({ page }, author: string) => {
  await expect(page.locator('main article').getByText(author, { exact: true })).toBeVisible();
});

Then('el artículo muestra el tiempo de lectura', async ({ page }) => {
  await expect(page.locator('main article').getByText(/\d+ min de lectura/)).toBeVisible();
});
