# Blur

I hate the edge bleed from CSS blur and the zoom used to hide it.
Blur's a React component that avoids both of those things.

![Three versions of the same mountain photo. CSS blur develops a dark rim, the zoom workaround crops into the photo, and my blur keeps the original framing.](demo/comparison.gif)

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

[MIT](LICENSE)
