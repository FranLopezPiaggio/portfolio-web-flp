import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Then, When } = createBdd();

When('elijo la rama {string}', async ({ page }, label: string) => {
  await page
    .locator('#diagnostico')
    .getByRole('button', { name: new RegExp(label) })
    .first()
    .click();
});

When('elijo la sub-opción {string}', async ({ page }, label: string) => {
  await page
    .locator('#diagnostico')
    .getByRole('button', { name: new RegExp(label) })
    .first()
    .click();
});

Then('el diagnóstico muestra {string}', async ({ page }, text: string) => {
  await expect(page.locator('#diagnostico')).toContainText(text);
});

Then('el diagnóstico no muestra {string}', async ({ page }, text: string) => {
  await expect(page.locator('#diagnostico')).not.toContainText(text);
});

Then('el proyecto del diagnóstico {string} está visible', async ({ page }, title: string) => {
  await expect(page.locator('#diagnostico').getByRole('button').filter({ hasText: title })).toBeVisible();
});

Then('el caso {string} tiene la etiqueta {string}', async ({ page }, title: string, badge: string) => {
  await expect(
    page.locator('#diagnostico').getByRole('button').filter({ hasText: title }).filter({ hasText: badge })
  ).toBeVisible();
});

Then('el enlace de WhatsApp incluye {string}', async ({ page }, fragment: string) => {
  const href = await page.locator('#diagnostico').getByRole('link', { name: /WhatsApp|WhatsApp/i }).first().getAttribute('href');
  expect(href).not.toBeNull();
  expect(decodeURIComponent(href!)).toContain(fragment);
});

When('abro el caso {string}', async ({ page }, title: string) => {
  await page.locator('#diagnostico').getByRole('button').filter({ hasText: title }).first().click();
});

Then('el diálogo del caso muestra {string}', async ({ page }, text: string) => {
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog')).toContainText(text);
});

Then('el diálogo del caso no está visible', async ({ page }) => {
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

When('hago clic en el botón {string} de la sección {string}', async ({ page }, label: string, id: string) => {
  await page.locator(`#${id}`).getByRole('button', { name: label, exact: true }).click();
});

When('envío la muestra con {string} y {string}', async ({ page }, handle: string, contact: string) => {
  await page.locator('#sample-handle').fill(handle);
  await page.locator('#sample-contact').fill(contact);
  await page.getByRole('button', { name: 'Quiero mi muestra' }).click();
});

Then('veo la confirmación de muestra', async ({ page }) => {
  await expect(page.locator('#muestra-ig').getByRole('status')).toBeVisible();
});
