import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {SceneData} from '../types';
import {COLORS, FONT, FPS, SAFE} from '../theme';
import {fadeAt, lineAt, typeAt} from '../components/anim';
import {Headline, Terminal} from '../components/Terminal';

export const HookScene: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const c = scene.captions;
  const t = frame / FPS;

  const typed = typeAt(frame, 0.15, '帮我加个登录功能', 14);
  const writes = [
    ['auth.ts', '+812 行'],
    ['db.ts', '+2103 行'],
    ['api.ts', '+466 行'],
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
      <div
        style={{
          fontFamily: FONT.sans,
          fontSize: 44,
          fontWeight: 600,
          color: COLORS.dim,
          opacity: fadeAt(frame, c[0].start),
        }}
      >
        你的 Claude Code
      </div>
      <Headline at={c[1].start} size={80}>
        想到哪，写到哪？
      </Headline>

      <Terminal>
        <div>
          <span style={{color: COLORS.blue}}>{'> '}</span>
          {typed}
        </div>
        {writes.map(([file, count], i) => {
          const at = c[1].start + 0.3 + i * 0.35;
          return (
            <div key={file} style={{opacity: lineAt(frame, at), color: COLORS.dim}}>
              {'● Write '}
              <span style={{color: COLORS.text}}>{file}</span>
              {'  '}
              <span style={{color: COLORS.amber}}>{count}</span>
            </div>
          );
        })}
        <div style={{opacity: lineAt(frame, c[2].start), color: COLORS.red}}>
          ✗ 计划：没有
        </div>
        <div style={{opacity: lineAt(frame, c[3].start), color: COLORS.red}}>
          ✗ 测试：0 个
        </div>
        <div
          style={{
            opacity: lineAt(frame, c[4].start),
            color: COLORS.red,
            fontWeight: 700,
          }}
        >
          ✗ 3381 行，一把梭{t >= c[4].start ? ' _' : ''}
        </div>
      </Terminal>
    </AbsoluteFill>
  );
};
