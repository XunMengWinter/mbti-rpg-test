import { memo } from 'react';
import { PIXEL_SPRITES } from '../data/sprites';
import type { MbtiType } from '../types/mbti';

interface PixelSpriteProps {
  type: MbtiType;
  size?: number;
  animate?: boolean;
  className?: string;
}

export const PixelSprite = memo(function PixelSprite({
  type,
  size = 96,
  animate = false,
  className = '',
}: PixelSpriteProps) {
  const sprite = PIXEL_SPRITES[type];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      role="img"
      aria-label={`${type} 像素冒险者立绘`}
      className={`pixel-svg block select-none ${animate ? 'animate-sprite-bob' : ''} ${className}`}
    >
      {sprite.grid.map((row, y) =>
        Array.from(row).map((ch, x) => {
          if (ch === '.') return null;
          const fill = sprite.palette[ch];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
});
