export type Word = {
  text: string;
  start: number;
  end: number;
};

export type Cut = {
  from: number;
  to: number;
  zoom?: number;
};

export type Broll = {
  src: string;
  at: number;
  duration: number;
};

export type CaptionStyle = {
  font: string;
  color: string;
  highlight: string;
  wordsPerLine: number;
  position: "center" | "bottom";
};

export type ShortProps = {
  source: string;
  duration: number;
  fps: number;
  words: Word[];
  cuts: Cut[];
  broll: Broll[];
  captionStyle: CaptionStyle;
};
