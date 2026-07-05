import {interpolate} from 'remotion';
import {FPS} from '../theme';

// 终端行：到点即出现（2 帧内），像真实输出，不做弹跳
export const lineAt = (frame: number, startSec: number) =>
  interpolate(frame, [startSec * FPS, startSec * FPS + 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

// 打字机：从 startSec 起按 cps 字/秒吐出子串
export const typeAt = (
  frame: number,
  startSec: number,
  text: string,
  cps = 24
) => {
  const n = Math.max(0, Math.floor(((frame - startSec * FPS) / FPS) * cps));
  return text.slice(0, n);
};

// 标题：0.2s 淡入 + 轻微上移，无缩放
export const fadeAt = (frame: number, startSec: number, dur = 0.2) =>
  interpolate(frame, [startSec * FPS, (startSec + dur) * FPS], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
