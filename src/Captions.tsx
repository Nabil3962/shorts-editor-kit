import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { CaptionStyle, Word } from "./types";

export const Captions = ({ words, style }: { words: Word[]; style: CaptionStyle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const now = frame / fps;

  const index = words.findIndex((w) => now >= w.start && now < w.end + 0.15);
  if (index === -1) return null;

  const groupStart = index - (index % style.wordsPerLine);
  const group = words.slice(groupStart, groupStart + style.wordsPerLine);
  const active = words[index];

  const pop = spring({
    frame: frame - Math.round(active.start * fps),
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const scale = interpolate(pop, [0, 1], [0.85, 1]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: style.position === "center" ? "center" : "flex-end",
        alignItems: "center",
        paddingBottom: style.position === "bottom" ? 260 : 0,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          fontFamily: style.font,
          fontSize: 96,
          fontWeight: 900,
          textTransform: "uppercase",
          textAlign: "center",
          lineHeight: 1.1,
          maxWidth: 940,
          WebkitTextStroke: "6px #000",
          paintOrder: "stroke fill",
        }}
      >
        {group.map((w, i) => (
          <span
            key={groupStart + i}
            style={{ color: groupStart + i === index ? style.highlight : style.color, marginRight: 16 }}
          >
            {w.text}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
