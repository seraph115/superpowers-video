import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {SceneData} from '../types';
import {COLORS, FONT, SAFE} from '../theme';
import {fadeAt, lineAt, typeAt} from '../components/anim';
import {Headline, Terminal} from '../components/Terminal';

export const WhatScene: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const c = scene.captions;

  const cmd = typeAt(frame, c[3].start, '/plugin install superpowers', 26);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
        padding: `${SAFE.top + 50}px ${SAFE.x}px ${SAFE.bottom + 160}px`,
      }}
    >
      <Headline at={c[0].start} size={84}>
        <span style={{fontFamily: FONT.mono}}>Superpowers</span>
      </Headline>
      <div
        style={{
          fontFamily: FONT.sans,
          fontSize: 46,
          fontWeight: 600,
          color: COLORS.text,
          opacity: fadeAt(frame, c[1].start),
        }}
      >
        给 Claude Code <span style={{color: COLORS.green}}>立规矩</span>的技能库
      </div>

      <Terminal>
        <div style={{opacity: lineAt(frame, c[2].start), color: COLORS.dim}}>
          {'# 开源项目 · '}
          <span style={{color: COLORS.blue}}>github.com/obra/superpowers</span>
        </div>
        <div style={{opacity: lineAt(frame, c[3].start)}}>
          <span style={{color: COLORS.dim}}>$ </span>
          {cmd}
        </div>
        <div
          style={{
            opacity: lineAt(frame, c[3].start + 1.3),
            color: COLORS.green,
          }}
        >
          ✓ 20+ 技能已加载，自动触发
        </div>
      </Terminal>
    </AbsoluteFill>
  );
};
