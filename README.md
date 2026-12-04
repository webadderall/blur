# Blur

CSS image blur without edge bleed or zoom.

I hated the edge bleed from CSS blur and the zoom used to hide it. Blur is a React component that keeps the image’s original framing and its edges crisp.

![Three versions of the same mountain photo as the blur increases. CSS blur develops a dark rim, the zoom workaround crops into the photo, and my blur keeps the original framing.](demo/comparison.gif)

Photo by Bonney, National Park Service. [Schwabachers Landing](https://commons.wikimedia.org/wiki/File:Schwabachers_Landing_(48975430172).jpg)

All three use the same `blur()` radius. Plain CSS blur keeps the original framing and softens the edge. The zoom workaround enlarges the image so the faded edge falls outside the frame. Blur mirrors pixels beyond the frame and clips the result, keeping the original scale and crop.

## Usage

```tsx
import { Blur } from "better-blur";

<Blur
  src="/photos/coast.jpg"
  alt="Waves breaking along a rocky coast"
  width={1200}
  height={800}
  radius={16}
  style={{ width: "100%", borderRadius: 12 }}
/>;
```

`src` and `alt` are required. `width` and `height` are the image’s intrinsic dimensions and help reserve space before it loads. Use `style` or `className` to size and round the frame. `objectFit` defaults to `cover` and `objectPosition` defaults to `center`.

`radius` is in CSS pixels and defaults to 12. Set it to 0 for a sharp image. For the strongest edge protection, keep the radius within one-third of the rendered frame’s shorter side. The component mirrors one full frame on each side.

## Development

```sh
npm ci
npm run build
npx playwright install chromium firefox webkit
npm test
npm run dev
```

On macOS, run `CFFIXED_USER_HOME="$(mktemp -d)" npm test` if Playwright’s Firefox reports a missing profile folder. This gives the test browser fresh app data. [Playwright issue](https://github.com/microsoft/playwright/issues/42768)

Open `/demo/` on the local Vite server to compare the three methods with the radius slider. Run `npm run demo:gif` to regenerate the GIF with Chromium and FFmpeg.

## License

[MIT](LICENSE)
