import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {SceneData} from '../types';
import {COLORS, FONT, SAFE} from '../theme';
import {lineAt} from '../components/anim';
import {Headline, Terminal} from '../components/Terminal';

export const MechanismsScene: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const c = scene.captions;

  // Superpowers 真实技能名 + 口播对应的解释行
  const blocks = [
    {
      nameAt: c[1].start,
      descAt: c[2].start,
      name: 'test-driven-development',
      desc: '测试先红后绿，代码才算数',
    },
    {
      nameAt: c[3].start,
      descAt: c[4].start,
      name: 'dispatching-parallel-agents',
      desc: '子代理并行干活，互不打架',
    },
    {
      nameAt: c[5].start,
      descAt: c[6].start,
      name: 'using-git-worktrees',
      desc: 'worktree 隔离，main 永远干净',
    },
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
        三条铁律，都是真技能
      </Headline>

      <Terminal title="superpowers — skills">
        {blocks.map((b) => (
          <div key={b.name} style={{marginBottom: 18}}>
            <div
              style={{opacity: lineAt(frame, b.nameAt), color: COLORS.green}}
            >
              {'» '}
              {b.name}
            </div>
            <div
              style={{
                opacity: lineAt(frame, b.descAt),
                color: COLORS.text,
                fontFamily: FONT.sans,
                paddingLeft: 44,
              }}
            >
              {b.desc}
            </div>
          </div>
        ))}
      </Terminal>
    </AbsoluteFill>
  );
};
