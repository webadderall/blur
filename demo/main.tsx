import "@fontsource/inter/latin-300.css";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Blur } from "../src";
import tetons from "./tetons.jpg";
import "./demo.css";

const image = {
  src: tetons,
  alt: "Sunrise on the Grand Teton peaks reflected in water",
  width: 1280,
  height: 853,
};

function Demo() {
  const [radius, setRadius] = useState(0);
  const filter = `blur(${radius}px)`;
  const overdraw = radius * 3;
  const enlargedSize = `calc(100% + ${2 * overdraw}px)`;

  return (
    <main>
      <section className="comparison" aria-labelledby="title">
        <header>
          <h1 id="title">Blur comparison</h1>
          <output htmlFor="radius">{radius} px</output>
        </header>
        <div className="frames">
          <figure>
            <div className="frame css-blur">
              <img {...image} style={{ filter }} />
            </div>
            <figcaption>CSS blur</figcaption>
          </figure>
          <figure>
            <div className="frame css-blur zoomed">
              <img
                {...image}
                style={{ filter, inset: -overdraw, width: enlargedSize, height: enlargedSize }}
              />
            </div>
            <figcaption>Zoom workaround</figcaption>
          </figure>
          <figure>
            <Blur {...image} className="frame" radius={radius} />
            <figcaption>my blur</figcaption>
          </figure>
        </div>
      </section>
      <div className="controls">
        <label htmlFor="radius">Blur radius</label>
        <input
          id="radius"
          type="range"
          min="0"
          max="28"
          defaultValue={0}
          onInput={(event) => setRadius(event.currentTarget.valueAsNumber)}
        />
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<Demo />);
