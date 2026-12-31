import { Composition } from "remotion";
import { ShortVideo } from "./ShortVideo";
import type { ShortProps } from "./types";

const defaults: ShortProps = {
  source: "input/sample.mp4",
  duration: 30,
  fps: 30,
  words: [],
  cuts: [],
  broll: [],
  captionStyle: {
    font: "Arial Black",
    color: "#ffffff",
    highlight: "#ffe600",
    wordsPerLine: 3,
    position: "center",
  },
};

export const Root = () => (
  <Composition
    id="Short"
    component={ShortVideo}
    width={1080}
    height={1920}
    fps={defaults.fps}
    durationInFrames={defaults.duration * defaults.fps}
    defaultProps={defaults}
    calculateMetadata={({ props }) => ({
      durationInFrames: Math.max(1, Math.round(props.duration * props.fps)),
      fps: props.fps,
    })}
  />
);
