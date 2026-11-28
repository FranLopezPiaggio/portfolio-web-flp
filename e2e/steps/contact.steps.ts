import { expect, type Page } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Then, When } = createBdd();

const formSection = (page: Page) => page.locator('#contacto');

Then('el enlace de WhatsApp apunta a wa.me', async ({ page }) => {
  const link = page.getByRole('link', { name: 'Contactar por WhatsApp' });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href', /wa\.me\/5493765402968/);
});

When('envío el formulario de contacto', async ({ page }) => {
  await formSection(page).getByRole('button', { name: 'Agendar reunión' }).click();
});

Then('veo el error {string}', async ({ page }, message: string) => {
  await expect(formSection(page).getByText(message)).toBeVisible();
});

When(
  'completo el formulario con {string}, {string} y un desafío válido',
  async ({ page }, name: string, email: string) => {
    await formSection(page).getByLabel('Nombre').fill(name);
    await formSection(page).getByLabel('Correo corporativo').fill(email);
    await formSection(page)
      .getByLabel('Desafío técnico')
      .fill('Necesitamos una plataforma SaaS multi-tenant con alta concurrencia.');
  }
);

Then('veo {string}', async ({ page }, text: string) => {
  await expect(formSection(page).getByText(text)).toBeVisible();
});

When('hago clic en {string}', async ({ page }, label: string) => {
  await formSection(page).getByRole('button', { name: label }).click();
});

Then('el campo {string} está vacío', async ({ page }, label: string) => {
  await expect(formSection(page).getByLabel(label)).toHaveValue('');
});
