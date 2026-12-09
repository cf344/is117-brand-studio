import { test, expect } from "@playwright/test";

test("Version A checkout persists orders and clears the bag", async ({
  page,
}) => {
  await page.goto("/version-a.html");
  const checkout = page.getByRole("button", { name: "Proceed to Checkout" });
  await expect(checkout).toBeDisabled();
  const add = page.getByRole("button", { name: "Add to demo bag" });
  await add.click();
  await expect(page.locator("#size-error")).toBeVisible();
  await expect(page.locator("#bag-count")).toHaveText("0");
  await page.locator('input[name="size"][value="M"]').check();
  await add.click();
  await add.click();
  await checkout.click();
  await expect(page.locator("#checkout-summary")).toContainText("$56");
  await page.reload();
  await expect(page.locator("#checkout-details")).toBeVisible();
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.locator("#checkout-review")).toBeHidden();
  await page.getByLabel("Email address").fill("demo@example.com");
  await page.getByLabel("Full name").fill("Demo Customer");
  await page.getByLabel("Shipping address").fill("123 Example Street");
  await page.getByRole("button", { name: "Continue to review" }).click();
  await expect(page.locator("#checkout-summary")).toBeVisible();
  await expect(page.locator("#customer-summary")).toContainText(
    "Demo Customer",
  );
  await page.getByRole("button", { name: "Place Demo Order" }).click();
  const confirmation = page.locator("#order-confirmation");
  await expect(confirmation).toContainText("Order confirmed");
  const reference = (await confirmation.innerText()).match(/OH-[\w-]+/)?.[0];
  expect(reference).toBeTruthy();
  console.log("Demo order:", reference, "USD 56");
  await expect(page.locator("#bag-count")).toHaveText("0");
  await page.reload();
  await expect(page.locator("#order-history")).toContainText(reference);
  await expect(page.locator("#order-history")).toContainText("$56");
  await expect(page.locator("#order-history")).toContainText("size M × 2");
  await expect(page.locator("#bag-count")).toHaveText("0");
  await expect(checkout).toBeDisabled();
});
