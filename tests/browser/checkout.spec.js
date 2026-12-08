import { test, expect } from "@playwright/test";

test("demo checkout saves an order and clears the bag across reloads", async ({
  page,
}) => {
  await page.goto("/");
  const checkout = page.getByRole("button", { name: "Proceed to Checkout" });
  await expect(checkout).toBeDisabled();
  await page.locator('input[name="size"][value="M"]').check();
  const add = page.getByRole("button", { name: "Add to demo bag", exact: true });
  await add.click();
  await add.click();
  await checkout.click();
  await expect(page.locator("#checkout-summary")).toContainText("$56");
  await page.reload();
  await expect(page.locator("#checkout-summary")).toBeVisible();
  await page.getByRole("button", { name: "Place Demo Order" }).click();
  await expect(page.locator("#order-confirmation")).toContainText(
    "Order confirmed",
  );
  await expect(page.locator("#bag-count")).toHaveText("0");
  await page.reload();
  await expect(page.locator("#order-history")).toContainText("$56");
  await expect(page.locator("#order-history")).toContainText("size M × 2");
  await expect(page.locator("#bag-count")).toHaveText("0");
  await expect(checkout).toBeDisabled();
});
