I dislike the edge bleed from CSS blur and the zoom used to hide it.
Blur's a React component that avoids both of those things.

![comparison](demo/comparison.gif)

```sh
npm install github:webadderall/blur
```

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
