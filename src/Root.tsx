import {Composition} from 'remotion';
import {SuperpowersVideo, totalDurationInFrames} from './Video';
import {FPS} from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="superpowers"
      component={SuperpowersVideo}
      durationInFrames={totalDurationInFrames}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
