import {AbsoluteFill, useCurrentFrame} from 'remotion';
import type {SceneData} from '../types';
import {COLORS, FONT, FPS, SAFE} from '../theme';
import {lineAt, typeAt} from '../components/anim';
import {Headline, Terminal} from '../components/Terminal';

const STAGES = [
  {en: 'brainstorming', zh: '头脑风暴'},
  {en: 'writing-plans', zh: '写计划'},
  {en: 'implementing', zh: '实现'},
  {en: 'code-review', zh: '审查'},
];

export const WorkflowScene: React.FC<{scene: SceneData}> = ({scene}) => {
  const frame = useCurrentFrame();
  const c = scene.captions;
  const t = frame / FPS;

  const typed = typeAt(frame, 0.15, '做一个新功能', 14);
  // 四个节点分别在“先头脑风暴/再写计划/然后实现/最后审查”时出现
  const times = [c[3].start, c[4].start, c[5].start, c[6].start];
  let current = -1;
  for (let i = 0; i < times.length; i++) if (t >= times[i]) current = i;
  const allDone = t >= c[7].start;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 40,
        padding: `${SAFE.top + 50}px ${SAFE.x}px ${SAFE.bottom + 160}px`,
      }}
    >
      <Headline at={c[2].start} size={64}>
        强制四步，一步不能跳
      </Headline>

      <Terminal title="superpowers — workflow">
        <div>
          <span style={{color: COLORS.blue}}>{'> '}</span>
          {typed}
        </div>
        {STAGES.map((stage, i) => {
          const isCurrent = i === current && !allDone;
          const isDone = i < current || allDone;
          return (
            <div
              key={stage.en}
              style={{
                opacity: lineAt(frame, times[i]),
                color: isCurrent ? COLORS.text : COLORS.dim,
              }}
            >
              <span style={{color: COLORS.green}}>
                {isDone ? '✓' : isCurrent ? '▌' : ' '}
              </span>
              {` ${i + 1}/4  `}
              <span
                style={{color: isCurrent || isDone ? COLORS.green : COLORS.dim}}
              >
                {stage.en.padEnd(16, ' ')}
              </span>
              <span style={{fontFamily: FONT.sans}}>{stage.zh}</span>
            </div>
          );
        })}
        <div style={{opacity: lineAt(frame, c[7].start), color: COLORS.dim}}>
          # 每一步都有文档产出，有据可查
        </div>
      </Terminal>
    </AbsoluteFill>
  );
};
