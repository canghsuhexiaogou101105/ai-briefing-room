import { expect, test } from "@playwright/test";

test("renders verified stories without layout overflow", async ({ page }) => {
  const errors = [];
  const failedResponses = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      failedResponses.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.goto("./");
  await expect(page.locator(".story-card")).toHaveCount(8);
  await expect(page.locator(".hero__visual img")).toHaveJSProperty("complete", true);

  const layout = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    pageWidth: document.documentElement.scrollWidth,
    heroHeight: document.querySelector(".hero").getBoundingClientRect().height,
    heroImageWidth: document.querySelector(".hero__visual img").getBoundingClientRect().width,
    images: [...document.images].map((image) => ({
      complete: image.complete,
      naturalWidth: image.naturalWidth,
      src: image.currentSrc,
    })),
    cardWidths: [...document.querySelectorAll(".story-card")].map(
      (card) => card.getBoundingClientRect().width,
    ),
  }));

  expect(layout.pageWidth).toBeLessThanOrEqual(layout.viewportWidth);
  expect(layout.heroHeight).toBeGreaterThan(400);
  expect(layout.heroImageWidth).toBeGreaterThan(260);
  expect(layout.images.every((image) => image.complete && image.naturalWidth > 0)).toBe(true);
  expect(layout.cardWidths.every((width) => width > 250)).toBe(true);
  expect(errors).toEqual([]);
  expect(failedResponses).toEqual([]);
});

test("filters, opens details and saves stories", async ({ page }) => {
  await page.goto("./");

  await page.getByRole("button", { name: "科研", exact: true }).click();
  await expect(page.locator(".story-card")).toHaveCount(3);
  await expect(page.locator("#result-copy")).toHaveText("显示 3 条情报");

  await page.getByRole("button", { name: "政策", exact: true }).click();
  await expect(page.locator(".story-card")).toHaveCount(2);

  await page.getByRole("button", { name: "重置筛选" }).first().click();
  await expect(page.locator(".story-card")).toHaveCount(8);

  await page.locator("[data-open-story]").first().click();
  await expect(page.locator("#story-dialog")).toBeVisible();
  await expect(page.locator("#story-dialog h2")).toContainText("Nemotron 3 Ultra");
  await page.keyboard.press("Escape");
  await expect(page.locator("#story-dialog")).not.toBeVisible();

  await page.locator("[data-save-story]").first().click();
  await expect(page.locator("#saved-count")).toHaveText("1");
  await page.getByRole("button", { name: /收藏夹/ }).click();
  await expect(page.locator(".story-card")).toHaveCount(1);
});

test("mobile viewport keeps controls and dialog usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(pageWidth).toBeLessThanOrEqual(390);

  await page.locator("[data-open-story]").first().click();
  const dialogBox = await page.locator("#story-dialog").boundingBox();
  expect(dialogBox.width).toBeLessThanOrEqual(390);
  expect(dialogBox.height).toBeLessThanOrEqual(844);
  await expect(page.locator("#story-dialog h2")).toBeVisible();
});

test("intermediate breakpoints do not create horizontal overflow", async ({ page }) => {
  for (const viewport of [
    { width: 1180, height: 900 },
    { width: 1024, height: 900 },
    { width: 768, height: 900 },
    { width: 430, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("./");
    const widths = await page.evaluate(() => ({
      viewport: window.innerWidth,
      page: document.documentElement.scrollWidth,
    }));
    expect(widths.page, `${viewport.width}px viewport`).toBeLessThanOrEqual(widths.viewport);
  }
});
