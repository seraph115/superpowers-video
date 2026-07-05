import {useCurrentFrame} from 'remotion';
import {COLORS, FONT} from '../theme';
import {fadeAt} from './anim';

// 全片统一的终端窗口：细边框 + 顶部标题栏，tmux 质感，无红绿灯圆点
export const Terminal: React.FC<{
  title?: string;
  children: React.ReactNode;
}> = ({title = '~/project — claude', children}) => {
  return (
    <div
      style={{
        width: '100%',
        background: COLORS.panel,
        border: `1px solid ${COLORS.panelBorder}`,
        borderRadius: 12,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '14px 26px',
          borderBottom: `1px solid ${COLORS.panelBorder}`,
          fontFamily: FONT.mono,
          fontSize: 28,
          color: COLORS.dim,
        }}
      >
        <span>{title}</span>
        <span>zsh</span>
      </div>
      <div
        style={{
          padding: '30px 34px 36px',
          fontFamily: FONT.mono,
          fontSize: 36,
          lineHeight: 1.75,
          color: COLORS.text,
        }}
      >
        {children}
      </div>
    </div>
  );
};

// 场景标题：绿色块状光标 ▌ + 左对齐粗体——全片的签名元素
export const Headline: React.FC<{
  at: number;
  size?: number;
  children: React.ReactNode;
}> = ({at, size = 64, children}) => {
  const frame = useCurrentFrame();
  const o = fadeAt(frame, at);
  const blink = Math.floor(frame / 16) % 2 === 0;
  return (
    <div
      style={{
        fontFamily: FONT.sans,
        fontSize: size,
        fontWeight: 800,
        color: COLORS.text,
        opacity: o,
        transform: `translateY(${(1 - o) * 10}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 22,
      }}
    >
      <span
        style={{
          color: COLORS.green,
          opacity: blink ? 1 : 0.25,
          fontFamily: FONT.mono,
        }}
      >
        ▌
      </span>
      <span>{children}</span>
    </div>
  );
};
