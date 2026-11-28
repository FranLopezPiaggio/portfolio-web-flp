import { createBdd } from 'playwright-bdd';

const { Given, When } = createBdd();

When('hago clic en el enlace {string} de la navegación principal', async ({ page }, label: string) => {
  await page
    .getByRole('navigation', { name: 'Navegación principal' })
    .getByRole('link', { name: label, exact: true })
    .click();
});

When('hago clic en el botón {string} del hero', async ({ page }, label: string) => {
  await page.locator('#inicio').getByRole('button', { name: label }).click();
});

When('hago clic en el indicador {string}', async ({ page }, label: string) => {
  await page.getByRole('button', { name: label }).click();
});

Given('un viewport móvil', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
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
