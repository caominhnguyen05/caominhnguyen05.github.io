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
  await expect(page.getByText("AI Engineer Intern @ Vinsmart Future", { exact: true })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("link", { name: "View my CV" }).first()).toBeInViewport({ ratio: 1 });
});

test("the arrow at the bottom returns to the top", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#contact-heading")).toHaveText("Let's connect");
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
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

test("About comes first and the navigation follows the page order", async ({ page }) => {
  await page.goto("/");
  const order = ["about", "experience", "projects", "skills", "education", "contact"];
  expect(await page.evaluate(() => [...document.querySelectorAll("main section[id]:not(#intro)")].map((s) => s.id))).toEqual(order);
  expect(await page.evaluate(() => [...document.querySelectorAll(".nav-route a")].map((a) => a.getAttribute("href")!.slice(1)))).toEqual(order);
});

test("the intro button goes to the projects", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "My projects" }).click();
  await expect(page.locator("#projects-heading")).toBeInViewport();
});

test("a closed project still shows its picture, summary and languages", async ({ page }) => {
  await page.goto("/");
  const projects = page.locator("#projects article");
  await expect(projects).toHaveCount(6);
  for (const project of await projects.all()) {
    await expect(project.getByRole("button")).toHaveAttribute("aria-expanded", "false");
    await expect(project.locator(".project-panel")).toBeHidden();
    await expect(project.locator(".project-summary")).toBeVisible();
    await expect(project.locator(".languages span").first()).toBeVisible();
    const picture = project.locator(".project-thumb img");
    await picture.scrollIntoViewIfNeeded();
    await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
  }
});

test("full pictures download only when a project is opened", async ({ page }) => {
  const full: string[] = [];
  page.on("request", (r) => { if (/\/projects\/[^/]+\.webp$/.test(r.url())) full.push(new URL(r.url()).pathname); });
  await page.goto("/");
  for (const thumb of await page.locator(".project-thumb img").all()) {
    await thumb.scrollIntoViewIfNeeded();
    await expect.poll(() => thumb.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
  }
  expect(full).toEqual([]);
  await page.locator("#thesis").getByRole("button").click();
  await expect.poll(() => full).toEqual(["/projects/thesis-poster.webp"]);
});

test("projects open and close on their own, by click and by keyboard", async ({ page }) => {
  await page.goto("/");
  const thesis = page.locator("#thesis");
  const nutrition = page.locator("#nutrition-assistant");
  const paper = thesis.getByRole("link", { name: /^Paper/ });

  // Anywhere on the row works, not only the title
  await thesis.locator(".project-summary").click({ force: true });
  await expect(paper).toBeVisible();
  await expect(thesis.locator(".shot img")).toBeVisible();
  await expect(thesis.locator(".project-thumb")).toBeHidden();

  await nutrition.getByRole("button").focus();
  await page.keyboard.press("Enter");
  await expect(nutrition.locator(".chart")).toBeVisible();
  await expect(paper).toBeVisible();

  await thesis.getByRole("button").click();
  await expect(paper).toBeHidden();
  await expect(nutrition.locator(".chart")).toBeVisible();
});

test("nothing overflows with every project open", async ({ page }) => {
  await page.goto("/");
  for (const button of await page.locator("#projects article button").all()) await button.click();
  await expect(page.locator("#bill-splitter .project-links")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
