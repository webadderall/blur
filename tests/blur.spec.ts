import { expect, test, type Locator } from "@playwright/test";

async function sampleFrame(frame: Locator) {
  const screenshot = await frame.screenshot();

  return frame.page().evaluate(async (base64) => {
    const image = new Image();
    image.src = `data:image/png;base64,${base64}`;
    await image.decode();

    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d")!;
    context.drawImage(image, 0, 0);
    const blueAt = (x: number, y: number) => context.getImageData(x, y, 1, 1).data[2];

    return {
      edge: blueAt(Math.floor(canvas.width / 2), 2),
      corner: blueAt(0, 0),
    };
  }, screenshot.toString("base64"));
}

test("mirrors the boundary while preserving framing and rounded clipping", async ({ page }) => {
  await page.goto("/demo/");
  const standard = page.getByRole("figure").filter({ hasText: "CSS blur" });
  const preserved = page.getByRole("figure").nth(1);
  const source = preserved.getByRole("img");
  await source.evaluate((image: HTMLImageElement) => image.decode());
  const initial = await source.boundingBox();
  const atRest = await sampleFrame(preserved.locator(".frame"));

  const slider = page.getByRole("slider", { name: "Blur radius" });
  await slider.press("End");
  await expect(page.locator("output")).toHaveText("28 px");

  expect(await source.boundingBox()).toEqual(initial);
  const control = await standard.getByRole("img").boundingBox();
  expect(control?.width).toBe(initial?.width);
  expect(control?.height).toBe(initial?.height);

  const blurred = await sampleFrame(preserved.locator(".frame"));
  const ordinary = await sampleFrame(standard.locator(".frame"));
  expect(atRest.edge).toBeGreaterThan(110);
  expect(atRest.edge - ordinary.edge).toBeGreaterThan(35);
  expect(Math.abs(blurred.edge - atRest.edge)).toBeLessThan(20);
  expect(blurred.corner).toBe(atRest.corner);

  await slider.press("Home");
  await expect(page.locator("output")).toHaveText("0 px");
  expect(await sampleFrame(preserved.locator(".frame"))).toEqual(atRest);
});

test("keeps only the source image accessible at narrow widths", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 440 });
  await page.goto("/demo/");
  const images = page.getByRole("img", { name: /Grand Teton/ });
  await expect(images).toHaveCount(2);
  await page.getByRole("slider", { name: "Blur radius" }).press("End");
  await expect(page.locator("output")).toHaveText("28 px");
  await expect(images).toHaveCount(2);
  await expect(page.getByRole("img")).toHaveCount(2);

  const first = await images.first().boundingBox();
  const last = await images.last().boundingBox();
  expect(first).toBeTruthy();
  expect(last).toBeTruthy();
  expect(last!.x).toBeGreaterThan(first!.x);
  expect(last!.x + last!.width).toBeLessThan(360);
  expect(last!.y).toBe(first!.y);
  expect(last!.width).toBeCloseTo(first!.width, 1);
  expect(last!.height).toBeCloseTo(first!.height, 1);
});
