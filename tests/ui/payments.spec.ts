import { expect, test } from "@playwright/test";

test.skip(process.env.NEXT_PUBLIC_WAFFO_TEST_PAYMENTS !== "true", "test checkout is build-time gated");

const session = { token: "mock-payment-token", expires_at: "2099-01-01T00:00:00Z", password_set: true, user: { id: "buyer", email: "buyer@example.com" } };

test("signed-in buyer starts the selected test checkout", async ({ page }) => {
  await page.addInitScript(value => localStorage.setItem("freeppt-auth", JSON.stringify(value)), session);
  await page.route("**/api/v1/auth/me", route => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ user: session.user, password_set: true, is_admin: false }) }));
  let requested = false;
  await page.route("**/api/v1/payments/checkout", async route => {
    requested = route.request().headers().authorization === "Bearer mock-payment-token";
    expect(await route.request().postDataJSON()).toEqual({ package: "pages_100" });
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ checkout_url: "https://pancake.waffo.ai/store/test#session=mock" }) });
  });
  await page.route("https://pancake.waffo.ai/**", route => route.fulfill({ status: 200, contentType: "text/html", body: "<h1>Test checkout</h1>" }));
  await page.goto("/pricing");
  await page.getByTestId("pricing-plan-2-select").click();
  await expect(page).toHaveURL(/pancake\.waffo\.ai/);
  expect(requested).toBe(true);
});

test("signed-out buyer is asked to sign in before checkout", async ({ page }) => {
  let checkoutRequested = false;
  await page.route("**/api/v1/payments/checkout", route => { checkoutRequested = true; return route.abort(); });
  await page.goto("/pricing");
  await page.getByTestId("pricing-plan-1-select").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(checkoutRequested).toBe(false);
});
