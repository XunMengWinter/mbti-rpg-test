import { useEffect, useState } from 'react';
import { ALL_MBTI_TYPES, CAMPS, PROFILES } from '../data/profiles';
import type { SavedProgress } from '../engine/shareCodec';
import type { TestResult } from '../types/mbti';
import { PixelSparkleIcon, PixelSwordIcon } from './PixelIcons';
import { PixelSprite } from './PixelSprite';
import { SoundToggle } from './SoundToggle';

interface LandingViewProps {
  nickname: string;
  onNicknameChange: (value: string) => void;
  onStartNew: () => void;
  savedProgress: SavedProgress | null;
  onResumeProgress: () => void;
  lastResult: TestResult | null;
  onViewLastResult: () => void;
}

export function LandingView({
  nickname,
  onNicknameChange,
  onStartNew,
  savedProgress,
  onResumeProgress,
  lastResult,
  onViewLastResult,
}: LandingViewProps) {
  const [showcaseIdx, setShowcaseIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setShowcaseIdx((prev) => (prev + 1) % ALL_MBTI_TYPES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const currentType = ALL_MBTI_TYPES[showcaseIdx];
  const currentProfile = PROFILES[currentType];
  const currentCamp = CAMPS[currentProfile.camp];
  const answeredCount = savedProgress ? Object.keys(savedProgress.answers).length : 0;

  return (
    <div className="min-h-screen tavern-backdrop flex flex-col items-center justify-between px-4 py-5 sm:py-8">
      {/* Top Bar */}
      <header className="w-full max-w-xl flex items-center justify-between">
        <div className="inline-flex items-center gap-2 text-[#FAF3E0]">
          <span className="inline-block w-2.5 h-2.5 bg-[#F4B41B]" />
          <span className="font-pixel text-[11px] sm:text-xs tracking-wider text-[#FFD86B]">
            PIXEL GUILD
          </span>
        </div>
        <SoundToggle />
      </header>

      {/* Main Guild Card */}
      <main className="w-full max-w-xl my-5 animate-card-pop">
        <div className="pixel-card p-5 sm:p-8">
          {/* Corner Rivets */}
          <span className="absolute top-2.5 left-2.5 w-2 h-2 bg-[#F4B41B] border border-[#2D243B]" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#F4B41B] border border-[#2D243B]" />
          <span className="absolute bottom-2.5 left-2.5 w-2 h-2 bg-[#F4B41B] border border-[#2D243B]" />
          <span className="absolute bottom-2.5 right-2.5 w-2 h-2 bg-[#F4B41B] border border-[#2D243B]" />

          {/* Guild Banner */}
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 bg-[#2D243B] text-[#FFD86B] px-3 py-1 text-xs font-bold mb-3">
              <PixelSparkleIcon size={13} className="animate-sparkle" />
              <span>16-BIT 冒险者转职认证</span>
              <PixelSparkleIcon size={13} className="animate-sparkle" />
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#2D243B] leading-snug">
              像素酒馆 · MBTI 转职测试
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-[#625673] leading-relaxed">
              28 道生活化 RPG 情景抉择，约 2 分钟测出你的隐藏职业，一键生成专属像素职业卡海报
            </p>
          </div>

          {/* Interactive Pixel Showcase Stage */}
          <div
            className="mt-5 pixel-inset p-4 flex flex-col sm:flex-row items-center gap-4 transition-colors duration-300"
            style={{ backgroundColor: currentCamp.softBg }}
          >
            <div className="relative flex items-center justify-center w-28 h-28 bg-[#FAF3E0] border-2 border-[#2D243B] shrink-0">
              <PixelSprite type={currentType} size={92} animate />
              <span
                className="absolute -bottom-2 px-1.5 py-0.5 text-[10px] font-pixel text-white border border-[#2D243B]"
                style={{ backgroundColor: currentCamp.color }}
              >
                {currentType}
              </span>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="text-lg font-black text-[#2D243B]">
                  {currentProfile.rpgTitle}
                </span>
                <span
                  className="text-[11px] font-bold px-2 py-0.5 text-white border border-[#2D243B]"
                  style={{ backgroundColor: currentCamp.color }}
                >
                  {currentCamp.name}
                </span>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-[#4F4461] leading-relaxed">
                {currentProfile.quote}
              </p>
              <div className="mt-2.5 flex flex-wrap justify-center sm:justify-start gap-1.5">
                {currentProfile.hashtags.map((tag) => (
                  <span key={tag} className="pixel-tag text-[11px]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Nickname Registration */}
          <div className="mt-5">
            <label
              htmlFor="adventurer-nickname"
              className="block text-xs font-bold text-[#625673] mb-1.5"
            >
              冒险者代号（选填，将印在你的分享职业卡海报上）
            </label>
            <input
              id="adventurer-nickname"
              type="text"
              maxLength={12}
              value={nickname}
              onChange={(e) => onNicknameChange(e.target.value)}
              placeholder="例如：摸鱼大法师、小冰（留空也可直接开测）"
              className="pixel-input"
            />
          </div>

          {/* Primary CTA */}
          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={onStartNew}
              className="pixel-btn pixel-btn-gold w-full py-3.5 text-base sm:text-lg"
            >
              <PixelSwordIcon size={20} />
              <span>开始转职测试（28 题）</span>
            </button>

            {/* Quick shortcuts if local save exists */}
            {(answeredCount > 0 && answeredCount < 28) || lastResult ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {answeredCount > 0 && answeredCount < 28 && (
                  <button
                    type="button"
                    onClick={onResumeProgress}
                    className="pixel-btn pixel-btn-parchment py-2.5 px-3 text-sm"
                  >
                    <span>继续上次进度 ({answeredCount}/28)</span>
                  </button>
                )}
                {lastResult && (
                  <button
                    type="button"
                    onClick={onViewLastResult}
                    className="pixel-btn pixel-btn-parchment py-2.5 px-3 text-sm"
                  >
                    <span>
                      查看上次职业卡 ({lastResult.type} · {PROFILES[lastResult.type].rpgTitle})
                    </span>
                  </button>
                )}
              </div>
            ) : null}
          </div>

          {/* Mini 16-class roster preview bar */}
          <div className="mt-6 pt-4 border-t-2 border-dashed border-[#D3C4A1]">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#625673] mb-2">
              <span>已收录 4 大阵营 · 16 种像素职业</span>
              <span className="font-pixel text-[10px]">16 CLASSES</span>
            </div>
            <div className="grid grid-cols-8 gap-1.5">
              {ALL_MBTI_TYPES.map((t, idx) => {
                const isActive = t === currentType;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setShowcaseIdx(idx)}
                    title={`${t} ${PROFILES[t].rpgTitle}`}
                    className={`flex items-center justify-center p-1 border cursor-pointer transition-transform ${
                      isActive
                        ? 'border-[#2D243B] bg-[#FFD86B] -translate-y-0.5'
                        : 'border-[#D3C4A1] bg-[#EFE4C8]/80 hover:bg-[#FAF3E0]'
                    }`}
                  >
                    <PixelSprite type={t} size={28} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-[11px] text-[#ABA1BD]">
        纯本地运算 · 保护隐私 · 结果仅保存在你的设备中
      </footer>
    </div>
  );
}
