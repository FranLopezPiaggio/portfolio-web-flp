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

Then('el proyecto {string} está visible', async ({ page }, title: string) => {
  await expect(projectCard(page, title)).toBeVisible();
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

Then('el scroll de fondo está bloqueado', async ({ page }) => {
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe('hidden');
});

Then('el scroll de fondo está restaurado', async ({ page }) => {
  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe('');
});

Then(
  'el foco vuelve a {string} del proyecto {string}',
  async ({ page }, action: string, title: string) => {
    await expect(projectCard(page, title).getByRole('button', { name: action })).toBeFocused();
  }
);

When('hago clic fuera del diálogo', async ({ page }) => {
  await page.mouse.click(4, 4);
});

Then('el diálogo terminó su entrada', async ({ page }) => {
  await expect(page.getByRole('dialog')).toHaveCSS('opacity', '1');
});

Then('el botón para cerrar el detalle tiene el foco', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Cerrar detalle del proyecto' })).toBeFocused();
});

When('el foco queda fuera del diálogo', async ({ page }) => {
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  });
});

Then('el diálogo ocupa el 80% del viewport', async ({ page }) => {
  const dialog = page.getByRole('dialog');
  const viewport = await page.evaluate(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  await expect
    .poll(async () => {
      const box = await dialog.boundingBox();
      return box ? [Math.round(box.width), Math.round(box.height)] : null;
    })
    .toEqual([Math.round(viewport.width * 0.8), Math.round(viewport.height * 0.8)]);
});

Then('el diálogo no desborda el viewport', async ({ page }) => {
  const box = await page.getByRole('dialog').boundingBox();
  const viewport = await page.evaluate(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width);
  expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height);
});
