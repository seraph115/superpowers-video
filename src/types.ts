export type CaptionLine = {
  text: string;
  start: number; // 秒，相对本幕音频开头
  end: number;
};

export type SceneData = {
  id: string;
  title: string;
  audio: string;
  durationSec: number;
  captions: CaptionLine[];
};
