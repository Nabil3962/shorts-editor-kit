import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Captions } from "./Captions";
import type { ShortProps } from "./types";

export const ShortVideo = ({ source, fps, words, cuts, broll, captionStyle }: ShortProps) => {
  const frame = useCurrentFrame();
  const segments = cuts.length ? cuts : [{ from: 0, to: 9999, zoom: 1 }];

  let offset = 0;
  const timeline = segments.map((cut) => {
    const length = Math.round((cut.to - cut.from) * fps);
    const item = { cut, start: offset, length };
    offset += length;
    return item;
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {timeline.map(({ cut, start, length }, i) => {
        const local = Math.max(0, frame - start);
        const zoom = interpolate(local, [0, length], [cut.zoom ?? 1, (cut.zoom ?? 1) + 0.06], {
          extrapolateRight: "clamp",
        });
        return (
          <Sequence key={i} from={start} durationInFrames={length}>
            <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
              <OffthreadVideo
                src={staticFile(source)}
                startFrom={Math.round(cut.from * fps)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {broll.map((b, i) => (
        <Sequence key={i} from={Math.round(b.at * fps)} durationInFrames={Math.round(b.duration * fps)}>
          <OffthreadVideo
            src={staticFile(b.src)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Sequence>
      ))}

      <Captions words={words} style={captionStyle} />
    </AbsoluteFill>
  );
};
