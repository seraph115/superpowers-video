import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {SceneData} from '../types';
import {COLORS, SAFE} from '../theme';
import {lineAt} from '../components/anim';
import {Headline, Terminal} from '../components/Terminal';

export const CompareScene: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const c = scene.captions;

  // git diff 式对比：- 装之前 / + 装之后
  const lines: Array<{at: number; text: string; color: string; bold?: boolean}> = [
    {at: c[0].start + 0.2, text: '--- a/装之前', color: COLORS.dim},
    {at: c[1].start, text: '- 收到需求，闷头就写', color: COLORS.red},
    {at: c[2].start, text: '- 写崩了，推倒重来', color: COLORS.red},
    {at: c[3].start, text: '+++ b/装之后', color: COLORS.dim},
    {at: c[4].start, text: '+ 先跟你对齐方案', color: COLORS.green},
    {at: c[5].start, text: '+ 产出一份 PLAN.md', color: COLORS.green},
    {at: c[6].start, text: '+ 你点头，才动第一行代码', color: COLORS.green, bold: true},
  ];

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
        padding: `${SAFE.top + 50}px ${SAFE.x}px ${SAFE.bottom + 160}px`,
      }}
    >
      <Headline at={c[0].start} size={64}>
        差别在动手之前
      </Headline>

      <Terminal title="git diff — 工作方式">
        {lines.map((l) => (
          <div
            key={l.text}
            style={{
              opacity: lineAt(frame, l.at),
              color: l.color,
              fontWeight: l.bold ? 700 : 400,
            }}
          >
            {l.text}
          </div>
        ))}
      </Terminal>
    </AbsoluteFill>
  );
};
