import {AbsoluteFill} from 'remotion';
import {COLORS} from '../theme';

// 纯近黑底 + 极轻晕影，不加网格、不加光晕
export const Background: React.FC = () => {
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{backgroundColor: COLORS.bg}} />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 120% 90% at 50% 40%, transparent 60%, rgba(0,0,0,0.5))',
        }}
      />
    </AbsoluteFill>
  );
};
