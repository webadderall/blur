# Blur

I hate the edge bleed from CSS blur and the zoom used to hide it. 
Blur's a React component that avoids both of those things.

![Demo of the same mountain photo on both sides as the radius increases. Standard CSS blur develops a dark rim. Blur keeps the colors visible to the edge.](demo/comparison.gif)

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

Photo by Bonney, National Park Service. [Schwabachers Landing](https://commons.wikimedia.org/wiki/File:Schwabachers_Landing_(48975430172).jpg)

## License

[MIT](LICENSE)
