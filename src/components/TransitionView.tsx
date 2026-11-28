import { useEffect, useState } from 'react';
import { ALL_MBTI_TYPES } from '../data/profiles';
import { PixelSparkleIcon } from './PixelIcons';
import { PixelSprite } from './PixelSprite';

interface TransitionViewProps {
  onComplete: () => void;
}

const MESSAGES = [
  '正在读取你的 28 次冒险抉择…',
  '鉴定四维魔力与天赋树…',
  '职业水晶共鸣完成，准备转职！',
];

export function TransitionView({ onComplete }: TransitionViewProps) {
  const [step, setStep] = useState(0);
  const [spriteIdx, setSpriteIdx] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const fast = window.setTimeout(onComplete, 250);
      return () => window.clearTimeout(fast);
    }

    const spinTimer = window.setInterval(() => {
      setSpriteIdx((i) => (i + 1) % ALL_MBTI_TYPES.length);
    }, 110);

    const t1 = window.setTimeout(() => setStep(1), 450);
    const t2 = window.setTimeout(() => setStep(2), 950);
    const done = window.setTimeout(onComplete, 1450);

    return () => {
      window.clearInterval(spinTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(done);
    };
  }, [onComplete]);

  return (
    <div
      onClick={onComplete}
      className="min-h-screen tavern-backdrop flex flex-col items-center justify-center px-4 cursor-pointer"
    >
      <div className="pixel-card-dark p-7 sm:p-9 max-w-sm w-full text-center animate-card-pop">
        <div className="inline-flex items-center gap-2 text-[#FFD86B] font-pixel text-xs mb-5">
          <PixelSparkleIcon size={15} className="animate-sparkle" />
          <span>CLASS CHANGE</span>
          <PixelSparkleIcon size={15} className="animate-sparkle" />
        </div>

        <div className="mx-auto w-28 h-28 bg-[#FAF3E0] border-3 border-[#F4B41B] flex items-center justify-center animate-crystal">
          <PixelSprite type={ALL_MBTI_TYPES[spriteIdx]} size={88} />
        </div>

        <p className="mt-5 text-base font-bold text-[#FAF3E0]">{MESSAGES[step]}</p>

        <div className="mt-4 h-3 bg-[#120E1B] border-2 border-[#F4B41B] p-0.5">
          <div
            className="h-full bg-[#F4B41B] transition-all duration-500"
            style={{ width: `${(step + 1) * 33 + 1}%` }}
          />
        </div>

        <p className="mt-3 text-[11px] text-[#9E93B3]">点击任意处跳过动画</p>
      </div>
    </div>
  );
}
