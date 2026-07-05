import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import scenesData from './data/scenes.json';
import type {SceneData} from './types';
import {COLORS, FPS} from './theme';
import {Background} from './components/Background';
import {Caption} from './components/Caption';
import {HookScene} from './scenes/Hook';
import {WhatScene} from './scenes/What';
import {WorkflowScene} from './scenes/Workflow';
import {MechanismsScene} from './scenes/Mechanisms';
import {CompareScene} from './scenes/Compare';
import {CtaScene} from './scenes/Cta';

const scenes = scenesData as SceneData[];

// 每幕配音结束后留 0.4s 呼吸感
export const GAP_FRAMES = 12;

export const sceneFrames = (s: SceneData) =>
  Math.ceil(s.durationSec * FPS) + GAP_FRAMES;

export const totalDurationInFrames = scenes.reduce(
  (acc, s) => acc + sceneFrames(s),
  0
);

const SCENE_COMPONENTS: Record<
  string,
  React.FC<{scene: SceneData}>
> = {
  hook: HookScene,
  what: WhatScene,
  workflow: WorkflowScene,
  mechanisms: MechanismsScene,
  compare: CompareScene,
  cta: CtaScene,
};

export const SuperpowersVideo: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <Background />
      {scenes.map((scene) => {
        const dur = sceneFrames(scene);
        const start = from;
        from += dur;
        const SceneComp = SCENE_COMPONENTS[scene.id];
        return (
          <Sequence key={scene.id} from={start} durationInFrames={dur} name={scene.title}>
            <Audio src={staticFile(scene.audio)} />
            <SceneComp scene={scene} />
            <Caption captions={scene.captions} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
