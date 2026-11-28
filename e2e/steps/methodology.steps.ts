import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Then, When } = createBdd();

When('selecciono el paso {string}', async ({ page }, title: string) => {
  await page
    .locator('#metodologia')
    .getByRole('button', { name: new RegExp(title) })
    .click();
});

Then('la tarjeta muestra el paso {string}', async ({ page }, number: string) => {
  await expect(page.getByText(`Paso ${number}`, { exact: true })).toBeVisible();
});

When('hago clic en "Siguiente" de la metodología', async ({ page }) => {
  await page.locator('#metodologia').getByRole('button', { name: 'Siguiente' }).click();
});
