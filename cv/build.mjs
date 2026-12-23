// Prints cv/cv.html to the PDF the site links to: npm run cv
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const browser = await chromium.launch({ channel: process.platform === "win32" ? "msedge" : undefined });
const page = await browser.newPage();
await page.goto(pathToFileURL(join(import.meta.dirname, "cv.html")).href);
await page.pdf({ path: join(import.meta.dirname, "..", "public", "CM_Nguyen_CV.pdf"), preferCSSPageSize: true });
await browser.close();
