import { execFileSync } from "node:child_process";
import { copyFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = join(root, "demo", "comparison.gif");
const steps = Array.from({ length: 28 }, (_, i) => i + 1);
const radii = [0, 0, 0, 0, ...steps, ...Array(10).fill(28), ...steps.slice(0, -1).reverse()];
const fps = 12;
const gifFilter = [
  "[0:v]split[frames][stats]",
  "[stats]palettegen=stats_mode=full[palette]",
  "[frames][palette]paletteuse=dither=bayer:bayer_scale=2:diff_mode=rectangle",
].join(";");

const server = await createServer({
  root,
  server: { host: "127.0.0.1", port: 0 },
});

try {
  await server.listen();
  const address = server.httpServer?.address();
  if (!address || typeof address === "string") {
    throw new Error("The demo server did not start on a TCP port.");
  }

  const frames = await mkdtemp(join(tmpdir(), "blur-demo-"));
  try {
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ viewport: { width: 1120, height: 470 } });
      await page.goto(`http://127.0.0.1:${address.port}/demo/`);
      await page.evaluate(() => document.fonts.load('300 36px Inter'));
      const panel = page.getByRole("region", { name: "Blur comparison" });
      const slider = page.getByRole("slider", { name: "Blur radius" });

      for (const [index, radius] of radii.entries()) {
        await slider.evaluate((input, value) => {
          input.valueAsNumber = value;
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }, radius);
        await page.waitForFunction(
          (value) => document.querySelector("output")?.textContent === `${value} px`,
          radius,
        );
        await panel.locator("img").evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
        await panel.screenshot({ path: join(frames, `frame-${String(index).padStart(3, "0")}.png`) });
      }
    } finally {
      await browser.close();
    }

    const gif = join(frames, "comparison.gif");
    execFileSync("ffmpeg", [
      "-hide_banner", "-loglevel", "error", "-framerate", String(fps),
      "-i", join(frames, "frame-%03d.png"),
      "-filter_complex", gifFilter,
      "-loop", "0", gif,
    ], { stdio: "inherit" });
    await copyFile(gif, output);
    console.log(`Rendered ${radii.length} frames to demo/comparison.gif`);
  } finally {
    await rm(frames, { recursive: true, force: true });
  }
} finally {
  await server.close();
}
