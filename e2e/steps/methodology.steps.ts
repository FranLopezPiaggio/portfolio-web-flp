import { expect, type Page } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Then, When } = createBdd();

const faqButton = (page: Page, question: string) =>
  page.locator('#metodologia').getByRole('button', { name: question, exact: true });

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

When('abro la pregunta {string}', async ({ page }, question: string) => {
  await faqButton(page, question).click();
});

When('activo con {string} la pregunta {string}', async ({ page }, key: string, question: string) => {
  await faqButton(page, question).press(key);
});

Then('la pregunta {string} está {string}', async ({ page }, question: string, state: string) => {
  await expect(faqButton(page, question)).toHaveAttribute(
    'aria-expanded',
    state === 'expandida' ? 'true' : 'false'
  );
});

Then('la respuesta de {string} está visible', async ({ page }, question: string) => {
  await expect(page.getByRole('region', { name: question, exact: true })).toBeVisible();
});

Then('la respuesta de {string} no está visible', async ({ page }, question: string) => {
  await expect(page.getByRole('region', { name: question, exact: true })).toHaveCount(0);
});
