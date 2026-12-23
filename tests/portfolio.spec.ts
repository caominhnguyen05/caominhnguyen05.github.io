import { expect, test } from "@playwright/test";

test("loads without errors or missing files", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") problems.push(m.text()); });
  page.on("pageerror", (e) => problems.push(e.message));
  page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForLoadState("networkidle");
  expect(problems).toEqual([]);
});

test("every internal link and local file exists", async ({ page, request }) => {
  await page.goto("/");
  const missing = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute("href")!)
      .filter((href) => !document.getElementById(href.slice(1))),
  );
  expect(missing).toEqual([]);
  const files = await page.evaluate(() => [
    ...new Set([...document.querySelectorAll('a[href^="/"], link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]')]
      .map((el) => el.getAttribute("href")!)),
    new URL(document.querySelector<HTMLMetaElement>('meta[property="og:image"]')!.content).pathname,
  ]);
  for (const file of files) expect((await request.get(file)).status(), file).toBe(200);
});

test("nothing overflows sideways", async ({ page }) => {
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("name, role and CV are visible without scrolling", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 1 });
  await expect(page.getByText("Backend software engineer and TU Delft")).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("link", { name: "View my CV" }).first()).toBeInViewport({ ratio: 1 });
});

test("choosing a line highlights its stops and can be undone", async ({ page }) => {
  await page.goto("/");
  const ai = page.getByRole("button", { name: "AI", exact: true });
  await ai.click();
  await expect(ai).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#ret")).toHaveCSS("opacity", "0.22");
  await expect(page.locator("#thesis")).toHaveCSS("opacity", "1");
  await page.locator("#thesis").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: /Show all/ }).click();
  await expect(page.locator("#ret")).toHaveCSS("opacity", "1");
});

test("a station jumps to its entry", async ({ page }) => {
  await page.goto("/");
  await page.locator('.route-map a[href="#ultrasound-assistant"]:visible').click();
  await expect(page.locator("#ultrasound-assistant h3")).toBeInViewport();
});

test("the small-screen menu opens, closes and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "desktop shows the full navigation");
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-navigation")).toBeHidden();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.locator("#mobile-navigation").getByRole("link", { name: "Education" }).click();
  await expect(page.locator("#education-heading")).toBeInViewport();
  await expect(page.locator("#mobile-navigation")).toBeHidden();
});
