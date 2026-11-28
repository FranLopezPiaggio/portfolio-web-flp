import { expect, type Page } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Then, When } = createBdd();

const projectCard = (page: Page, title: string) =>
  page.locator('#proyectos article').filter({ hasText: title });

When('selecciono la categoría {string}', async ({ page }, category: string) => {
  await page
    .locator('#proyectos')
    .getByRole('button', { name: category, exact: true })
    .click();
});

Then('se muestra {int} proyecto', async ({ page }, count: number) => {
  await expect(page.locator('#proyectos article')).toHaveCount(count);
});

Then('no se muestra el proyecto {string}', async ({ page }, title: string) => {
  await expect(page.locator('#proyectos').getByText(title)).toHaveCount(0);
});

When('hago clic en "Ver detalle" del proyecto {string}', async ({ page }, title: string) => {
  await projectCard(page, title).getByRole('button', { name: 'Ver detalle' }).click();
});

Then('el diálogo de {string} está visible', async ({ page }, title: string) => {
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible({ timeout: 10_000 });
  await expect(dialog.getByRole('heading', { name: title })).toBeVisible();
});

When('presiono {string}', async ({ page }, key: string) => {
  await page.keyboard.press(key);
});

Then('el diálogo del proyecto no está visible', async ({ page }) => {
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

When('selecciono {string} en el proyecto {string}', async ({ page }, tab: string, title: string) => {
  await projectCard(page, title).getByRole('tab', { name: tab }).click();
});

Then('la pestaña {string} está seleccionada en {string}', async ({ page }, tab: string, title: string) => {
  await expect(projectCard(page, title).getByRole('tab', { name: tab })).toHaveAttribute(
    'aria-selected',
    'true'
  );
});
