import { useEffect } from 'react';
import { QUESTIONS } from '../data/questions';
import type { AnswerValue } from '../types/mbti';
import { PixelBackIcon } from './PixelIcons';
import { SoundToggle } from './SoundToggle';

interface QuizViewProps {
  currentIndex: number;
  answers: Record<number, AnswerValue>;
  onSelectAnswer: (questionId: number, value: AnswerValue) => void;
  onPrev: () => void;
  onExitToHome: () => void;
}

const CHOICE_OPTIONS: Array<{
  value: AnswerValue;
  shortLabel: string;
  keyHint: string;
  sizeClass: string;
  toneClass: string;
}> = [
  {
    value: -2,
    shortLabel: '非常像左',
    keyHint: '1',
    sizeClass: 'h-12 sm:h-14',
    toneClass: 'bg-[#7B5EA7] text-white border-[#2D243B]',
  },
  {
    value: -1,
    shortLabel: '偏像左',
    keyHint: '2',
    sizeClass: 'h-11 sm:h-12',
    toneClass: 'bg-[#B7A4D4] text-[#2D243B] border-[#2D243B]',
  },
  {
    value: 0,
    shortLabel: '看心情',
    keyHint: '3',
    sizeClass: 'h-10 sm:h-11',
    toneClass: 'bg-[#EFE4C8] text-[#625673] border-[#2D243B]',
  },
  {
    value: 1,
    shortLabel: '偏像右',
    keyHint: '4',
    sizeClass: 'h-11 sm:h-12',
    toneClass: 'bg-[#9ED9C4] text-[#2D243B] border-[#2D243B]',
  },
  {
    value: 2,
    shortLabel: '非常像右',
    keyHint: '5',
    sizeClass: 'h-12 sm:h-14',
    toneClass: 'bg-[#2E9B78] text-white border-[#2D243B]',
  },
];

export function QuizView({
  currentIndex,
  answers,
  onSelectAnswer,
  onPrev,
  onExitToHome,
}: QuizViewProps) {
  const question = QUESTIONS[currentIndex];
  const selected = answers[question.id];
  const progressPercent = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);

  // Desktop keyboard shortcuts: 1-5 select option, Backspace/ArrowLeft go back
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        const opt = CHOICE_OPTIONS[idx];
        if (opt) {
          onSelectAnswer(question.id, opt.value);
        }
      } else if (e.key === 'Backspace' || e.key === 'ArrowLeft') {
        if (currentIndex > 0) {
          e.preventDefault();
          onPrev();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, onPrev, onSelectAnswer, question.id]);

  return (
    <div className="min-h-screen tavern-backdrop flex flex-col items-center px-4 py-5 sm:py-8">
      {/* Top Quest HUD */}
      <header className="w-full max-w-xl flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={currentIndex === 0 ? onExitToHome : onPrev}
          className="pixel-btn pixel-btn-dark px-3 py-1.5 text-xs"
        >
          <PixelBackIcon size={14} />
          <span>{currentIndex === 0 ? '返回酒馆' : '上一题'}</span>
        </button>

        <div className="flex-1 max-w-[260px]">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#FAF3E0] mb-1">
            <span className="font-pixel text-[10px] text-[#FFD86B]">
              QUEST {String(currentIndex + 1).padStart(2, '0')}/{QUESTIONS.length}
            </span>
            <span className="text-[#CBC2DC]">{progressPercent}%</span>
          </div>
          <div className="h-3 bg-[#120E1B] border-2 border-[#FAF3E0]/70 p-0.5">
            <div
              className="h-full bg-[#F4B41B] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <SoundToggle />
      </header>

      {/* Main Scenario Card */}
      <main key={question.id} className="w-full max-w-xl my-auto py-5 animate-card-pop">
        <div className="pixel-card p-5 sm:p-7">
          {/* Scene Badge */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-[#2D243B] text-[#FFD86B] px-2.5 py-1 text-xs font-bold">
              <span>◆</span>
              <span>场景：{question.sceneTag}</span>
            </span>
            <span className="font-pixel text-[10px] text-[#7D7094]">
              NO.{String(question.id).padStart(2, '0')}
            </span>
          </div>

          {/* Prompt */}
          <h2 className="text-lg sm:text-xl font-black text-[#2D243B] leading-relaxed">
            {question.prompt}
          </h2>

          {/* Left vs Right Pole Scenario Cards */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onSelectAnswer(question.id, -2)}
              className={`text-left p-3.5 border-2 border-[#2D243B] transition-all cursor-pointer ${
                selected !== undefined && selected < 0
                  ? 'bg-[#EFE7FA] shadow-[3px_3px_0_0_#7B5EA7]'
                  : 'bg-[#FFFDF6] hover:bg-[#F5EFFB]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="inline-block px-1.5 py-0.5 text-[11px] font-black bg-[#7B5EA7] text-white">
                  选项 A · 左
                </span>
                {selected !== undefined && selected < 0 && (
                  <span className="text-[11px] font-bold text-[#7B5EA7]">✓ 已倾向</span>
                )}
              </div>
              <p className="text-sm font-bold text-[#2D243B] leading-relaxed">
                {question.leftLabel}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onSelectAnswer(question.id, 2)}
              className={`text-left p-3.5 border-2 border-[#2D243B] transition-all cursor-pointer ${
                selected !== undefined && selected > 0
                  ? 'bg-[#E4F6EF] shadow-[3px_3px_0_0_#2E9B78]'
                  : 'bg-[#FFFDF6] hover:bg-[#ECF9F4]'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="inline-block px-1.5 py-0.5 text-[11px] font-black bg-[#2E9B78] text-white">
                  选项 B · 右
                </span>
                {selected !== undefined && selected > 0 && (
                  <span className="text-[11px] font-bold text-[#2E9B78]">✓ 已倾向</span>
                )}
              </div>
              <p className="text-sm font-bold text-[#2D243B] leading-relaxed">
                {question.rightLabel}
              </p>
            </button>
          </div>

          {/* 5-point Tactile Spectrum Buttons */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#625673] mb-2">
              <span>← 更像选项 A</span>
              <span>点选你的倾向程度</span>
              <span>更像选项 B →</span>
            </div>

            <div className="grid grid-cols-5 gap-1.5 sm:gap-2 items-end">
              {CHOICE_OPTIONS.map((opt) => {
                const isSelected = selected === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onSelectAnswer(question.id, opt.value)}
                    aria-pressed={isSelected}
                    className={`pixel-btn flex-col gap-0.5 px-1 py-1.5 text-[11px] sm:text-xs ${opt.sizeClass} ${opt.toneClass} ${
                      isSelected
                        ? 'ring-3 ring-[#F4B41B] ring-offset-2 ring-offset-[#FAF3E0] -translate-y-0.5'
                        : ''
                    }`}
                  >
                    <span className="leading-tight font-extrabold">{opt.shortLabel}</span>
                    <span className="hidden sm:inline font-pixel text-[9px] opacity-75">
                      [{opt.keyHint}]
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tip Footer */}
          <p className="mt-5 text-center text-[11px] text-[#7D7094]">
            遵循第一直觉即可，无对错之分 · 桌面端可按数字键 1-5 极速答题
          </p>
        </div>
      </main>
    </div>
  );
}
