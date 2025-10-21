import { expect, test } from "@playwright/test";

test("homepage renders critical sections", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /Anirach Mingkhwan/i })).toBeVisible();

  const sectionIds = ["intro", "impact", "projects", "about", "contact"];
  for (const id of sectionIds) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }

  await expect(
    page.getByText("Direct messaging is currently routed through social channels", {
      exact: false,
    }),
  ).toBeVisible();
});
