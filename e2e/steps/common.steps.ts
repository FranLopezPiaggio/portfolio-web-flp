import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, Then, When } = createBdd();

Given('estoy en la página principal', async ({ page }) => {
  await page.goto('/');
});

Then('la sección {string} está en el viewport', async ({ page }, id: string) => {
  await expect(page.locator(`#${id}`)).toBeInViewport();
});

Given('el usuario prefiere movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

Given('el usuario permite movimiento', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
});

When('el usuario reduce el movimiento sin recargar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

When('el usuario permite movimiento sin recargar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
});

Given('los scripts de la página están bloqueados', async ({ page }) => {
  await page.route('**/*.js', (route) => route.abort());
});

When('recargo la página principal', async ({ page }) => {
  await page.reload();
});

Then('el video de fondo está pausado y no se precarga', async ({ page }) => {
  await expect
    .poll(() => page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches))
    .toBe(true);
  const video = page.locator('video');
  await expect(video).toHaveAttribute('preload', 'none');
  await expect
    .poll(() => page.evaluate(() => document.querySelector('video')?.paused ?? true))
    .toBe(true);
});

Then('el video de fondo se reproduce', async ({ page }) => {
  const video = page.locator('video');
  await expect(video).toHaveAttribute('preload', 'auto');
  await expect
    .poll(() => page.evaluate(() => document.querySelector('video')?.paused ?? false))
    .toBe(false);
});

Then('el contenido del Hero es visible y no tiene desplazamiento', async ({ page }) => {
  const reveal = page.locator('#inicio > div > div').first();
  await expect(reveal).toHaveCSS('opacity', '1');
  await expect(reveal).toHaveCSS('transform', 'none');
});
