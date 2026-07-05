import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {SceneData} from '../types';
import {COLORS, FONT, FPS, SAFE} from '../theme';
import {fadeAt, lineAt} from '../components/anim';
import {Headline, Terminal} from '../components/Terminal';
import {interpolate} from 'remotion';

// 已从 obra/superpowers README 核实（官方 Claude 插件市场，2026-07）
const COMMAND = '/plugin install superpowers@claude-plugins-official';

export const CtaScene: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const c = scene.captions;

  const typeStart = c[1].start;
  const typeEnd = c[2].start + 0.6;
  const chars = Math.floor(
    interpolate(frame, [typeStart * FPS, typeEnd * FPS], [0, COMMAND.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const typed = COMMAND.slice(0, chars);
  const done = chars >= COMMAND.length;
  const cursorOn = Math.floor(frame / 14) % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
        padding: `${SAFE.top + 50}px ${SAFE.x}px ${SAFE.bottom + 160}px`,
      }}
    >
      <Headline at={c[0].start} size={68}>
        一行命令，立好规矩
      </Headline>

      <Terminal>
        <div style={{wordBreak: 'break-all'}}>
          <span style={{color: COLORS.blue}}>{'> '}</span>
          <span style={{color: COLORS.green}}>{typed}</span>
          {!done && cursorOn && (
            <span style={{color: COLORS.green}}>▌</span>
          )}
        </div>
        <div
          style={{opacity: lineAt(frame, typeEnd + 0.4), color: COLORS.green}}
        >
          ✓ superpowers installed
        </div>
        <div style={{opacity: lineAt(frame, c[3].start), color: COLORS.dim}}>
          {'# '}
          <span style={{color: COLORS.blue}}>github.com/obra/superpowers</span>
        </div>
      </Terminal>

      <div
        style={{
          fontFamily: FONT.sans,
          fontSize: 46,
          fontWeight: 700,
          color: COLORS.text,
          opacity: fadeAt(frame, c[4].start),
        }}
      >
        链接在评论区 <span style={{color: COLORS.green}}>↓</span> 快去试试
      </div>
    </AbsoluteFill>
  );
};
