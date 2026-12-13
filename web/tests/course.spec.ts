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
  const illustration = page.locator('img[src="/checkout-rate.webp"]');
  await expect(illustration).toBeVisible();
  await illustration.evaluate((image: HTMLImageElement) => image.decode());
  await page.getByText("Compare both outcomes of the 2% rule").click();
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
    "/extras",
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

test("Self-checks align with the first line and stay separate from progress", async ({
  page,
}) => {
  await page.goto("/projects/incident-assistant/lessons/01");
  const check = page.getByRole("checkbox", { name: /reopen the terminal/ });
  await expect(check).toBeEnabled();
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 850 });
    await expect(page.locator(".contains-task-list")).toHaveCSS(
      "list-style-type",
      "none",
    );
    const aligned = await page
      .locator(".task-list-item label")
      .evaluateAll((labels) =>
        labels.every((label) => {
          const input = label.querySelector("input")!.getBoundingClientRect();
          const text = label.querySelector("span")!.getBoundingClientRect();
          return input.right < text.left && Math.abs(input.top - text.top) < 10;
        }),
      );
    expect(aligned).toBe(true);
  }
  await page.getByText(/I can reopen the terminal/).click();
  await expect(check).toBeChecked();
  await page.reload();
  await expect(check).toBeChecked();
  await expect(page.locator("#mark")).toHaveAttribute("aria-pressed", "false");
  await check.uncheck();
});

test("Find an extra by language, package or lesson", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Extras", exact: true }).click();
  await expect(page).toHaveURL(/\/extras$/);
  await page.getByRole("button", { name: "Python", exact: true }).click();
  await expect(page.locator("#extra-zod")).toHaveCount(0);
  await page.getByLabel("Search extras").fill("pydantic");
  await expect(page.locator(".catalog section")).toHaveCount(1);
  await page.getByRole("link", { name: "Read guide" }).click();
  await expect(page).toHaveURL(/runtime-validation#python--pydantic$/);
  await expect(page.locator("#python--pydantic")).toBeInViewport();
  await page.goto("/projects/incident-assistant/lessons/06");
  await page.locator(".related-extras").getByText("Zod").click();
  await expect(page.locator("#typescript--zod")).toBeInViewport();
  await page.locator("#search").click();
  await page.locator("dialog[open] input").fill("boto3");
  await page.getByText("Extras · Bedrock Runtime").click();
  await expect(page.locator("#extra-bedrock-runtime")).toBeInViewport();
});
