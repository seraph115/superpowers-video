import {useCurrentFrame} from 'remotion';
import type {CaptionLine} from '../types';
import {COLORS, FONT, FPS, SAFE} from '../theme';

// 底部字幕：逐句跟配音，位于底部安全区（170px）之上；中性样式，不抢戏
export const Caption: React.FC<{captions: CaptionLine[]}> = ({captions}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  let idx = -1;
  for (let i = 0; i < captions.length; i++) {
    if (t >= captions[i].start - 0.05) idx = i;
  }
  if (idx < 0) return null;

  const line = captions[idx];
  const appear = Math.min(1, Math.max(0, (t - line.start + 0.05) / 0.12));

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE.x,
        right: SAFE.x,
        bottom: SAFE.bottom + 30,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          fontFamily: FONT.sans,
          fontSize: 40,
          fontWeight: 600,
          color: COLORS.text,
          background: 'rgba(13, 17, 23, 0.88)',
          border: '1px solid rgba(240, 246, 252, 0.12)',
          borderRadius: 10,
          padding: '12px 30px',
          textAlign: 'center',
          opacity: appear,
          maxWidth: '100%',
        }}
      >
        {line.text}
      </div>
    </div>
  );
};
