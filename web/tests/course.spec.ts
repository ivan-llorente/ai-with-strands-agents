import { test, expect } from "@playwright/test";
import pages from "../generated/index.json" with { type: "json" };

test("Every reading has HTML before hydration", async ({ request }) => {
  expect(pages.filter((p) => p.lesson)).toHaveLength(51);
  for (const p of pages) {
    const result = await request.get(p.url);
    expect(result.status(), p.url).toBe(200);
    expect(await result.text(), p.url).toMatch(/<article>.*?<h1[ >]/s);
    await result.dispose();
  }
});
test("Guest can return to a completed lesson with their track and notes", async ({
  page,
}) => {
  await page.goto("/#page/1");
  await expect(page).toHaveURL(/lessons\/01$/);
  await expect(page.locator(".mermaid svg").first()).toBeVisible();
  await page.locator(".tools select").selectOption("TypeScript");
  const first = page
    .locator(".reading summary")
    .filter({ hasText: "Working solution" })
    .first();
  await expect(first).toContainText("TypeScript");
  await first.click();
  await expect(
    page.locator(".reading details[open] .shiki button").first(),
  ).toBeVisible();
  await page.locator("#bookmark").click();
  await page.locator(".tools summary").click();
  await page.locator("textarea").fill("Compare all four runs");
  await page.locator("#save").click();
  await expect(page.locator("#notice")).toContainText("saved");
  await page.locator("#mark").click();
  await expect(page.locator("#mark")).toHaveAttribute("aria-pressed", "true");
  await page.goto("/#project");
  await expect(page.locator(".stats")).toContainText("1 of 51");
  await page.locator("#search").click();
  await page.locator("dialog[open] input").fill("first program");
  await page
    .locator("dialog[open] a")
    .filter({ hasText: "first program" })
    .first()
    .click();
  await expect(page.locator("#bookmark")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(first).toContainText("TypeScript");
  await page.locator(".tools summary").click();
  await expect(page.locator("textarea")).toHaveValue("Compare all four runs");
});
test("Mobile pages fit the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const url of [
    "/",
    "/projects/incident-assistant",
    ...pages
      .filter((p) => ["01", "13", "43", "50"].includes(p.id))
      .map((p) => p.url),
  ]) {
    await page.goto(url);
    await expect(page.locator("#profile")).toBeEnabled();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      url,
    ).toBeLessThanOrEqual(390);
  }
});
