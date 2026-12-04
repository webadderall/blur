import type { CSSProperties } from "react";

export interface BlurProps {
  src: string;
  alt: string;
  /** Standard deviation in CSS pixels. Defaults to 12. */
  radius?: number;
  /** Intrinsic image width, used with height to reserve space. */
  width?: number;
  /** Intrinsic image height, used with width to reserve space. */
  height?: number;
  objectFit?: CSSProperties["objectFit"];
  objectPosition?: CSSProperties["objectPosition"];
  className?: string;
  /** Styles for the outer frame, including sizing and border radius. */
  style?: CSSProperties;
}

const MIRROR_OFFSETS = [
  [-1, -1], [0, -1], [1, -1],
  [-1, 0],           [1, 0],
  [-1, 1],  [0, 1],  [1, 1],
] as const;

/** Blur an image in place using mirrored pixels beyond its frame. */
export function Blur({
  src,
  alt,
  radius = 12,
  width,
  height,
  objectFit = "cover",
  objectPosition = "center",
  className,
  style,
}: BlurProps) {
  const isBlurred = Boolean(src) && Number.isFinite(radius) && radius > 0;
  const imageStyle: CSSProperties = {
    display: "block",
    width: "100%",
    height: "100%",
    objectFit,
    objectPosition,
  };

  return (
    <span className={className} style={{ display: "block", ...style, overflow: "hidden" }}>
      <span
        style={{
          display: "block",
          position: "relative",
          height: "100%",
          filter: isBlurred ? `blur(${radius}px)` : undefined,
        }}
      >
        <img src={src || undefined} alt={alt} width={width} height={height} style={imageStyle} />
        {/* Keep the source at full size and give the filter pixels on every side. */}
        {isBlurred &&
          MIRROR_OFFSETS.map(([x, y]) => (
            <img
              key={`${x},${y}`}
              src={src}
              alt=""
              aria-hidden="true"
              draggable={false}
              style={{
                ...imageStyle,
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                transform: `translate(${x * 100}%, ${y * 100}%) scale(${x ? -1 : 1}, ${y ? -1 : 1})`,
              }}
            />
          ))}
      </span>
    </span>
  );
}
