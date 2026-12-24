import { expect, type Page } from "@playwright/test";
import { createBdd } from "playwright-bdd";

const { Then } = createBdd();

const contactSection = (page: Page) => page.locator("#contacto");

Then(
  "el enlace de correo apunta a mailto:francolp.dev@gmail.com",
  async ({ page }) => {
    const link = contactSection(page).getByRole("link", {
      name: /francolp\.dev@gmail\.com/,
    });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "mailto:francolp.dev@gmail.com");
  },
);

Then("el enlace de WhatsApp de contacto apunta a wa.me", async ({ page }) => {
  const link = contactSection(page).getByRole("link", { name: /WhatsApp/ });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", /wa\.me\/5493765402968/);
});

Then("la sección de contacto no tiene formulario", async ({ page }) => {
  await expect(contactSection(page).locator("form")).toHaveCount(0);
});

Then("el enlace de WhatsApp apunta a wa.me", async ({ page }) => {
  const link = page.getByRole("link", { name: "Contactar por WhatsApp" });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", /wa\.me\/5493765402968/);
});
