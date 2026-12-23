import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, Then, When } = createBdd();

When('hago clic en el enlace {string} de la navegación principal', async ({ page }, label: string) => {
  await page
    .getByRole('navigation', { name: 'Navegación principal' })
    .getByRole('link', { name: label, exact: true })
    .click();
});

When('hago clic en el enlace {string} del pie de página', async ({ page }, label: string) => {
  await page
    .getByRole('navigation', { name: 'Navegación de pie de página' })
    .getByRole('link', { name: label, exact: true })
    .click();
});

When(
  'hago clic en el enlace {string} de la sección {string}',
  async ({ page }, label: string, id: string) => {
    await page.locator(`#${id}`).getByRole('link', { name: label, exact: true }).click();
  }
);

When('selecciono el idioma {string}', async ({ page }, code: string) => {
  await page
    .getByRole('group', { name: /Idioma|Language/i })
    .getByRole('button', { name: code.toUpperCase(), exact: true })
    .click();
});

Then('el selector de idioma está visible', async ({ page }) => {
  const group = page.getByRole('group', { name: /Idioma|Language/i });
  for (const code of ['ES', 'EN', 'PT']) {
    await expect(group.getByRole('button', { name: code, exact: true })).toBeVisible();
  }
});

Then('el Hero muestra {string}', async ({ page }, text: string) => {
  await expect(page.locator('#inicio h1')).toContainText(text);
});

Then('la navegación principal muestra el enlace {string}', async ({ page }, label: string) => {
  await expect(
    page
      .getByRole('navigation', { name: /Navegación principal|Main navigation|Navegação principal/i })
      .getByRole('link', { name: label, exact: true })
  ).toBeVisible();
});

Then(
  'la sección {string} presenta los temas {string} y {string}',
  async ({ page }, id: string, firstTopic: string, secondTopic: string) => {
    const section = page.locator(`#${id}`);
    await expect(section.getByRole('heading', { name: firstTopic, exact: true })).toBeVisible();
    await expect(section.getByRole('heading', { name: secondTopic, exact: true })).toBeVisible();
  }
);

When('hago clic en el botón {string} del hero', async ({ page }, label: string) => {
  await page.locator('#inicio').getByRole('button', { name: label }).click();
});

Then('el botón {string} del hero está visible', async ({ page }, label: string) => {
  await expect(page.locator('#inicio').getByRole('button', { name: label })).toBeVisible();
});

Given('un viewport móvil', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
});

Given('un viewport desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
});

Given('un viewport de {int} por {int}', async ({ page }, width: number, height: number) => {
  await page.setViewportSize({ width, height });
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
