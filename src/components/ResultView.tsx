import { useState } from 'react';
import { CAMPS, PROFILES } from '../data/profiles';
import { DIMENSION_META } from '../engine/scoring';
import { buildShareUrl } from '../engine/shareCodec';
import { soundEngine } from '../engine/sound';
import type { Dimension, MbtiType, TestResult } from '../types/mbti';
import {
  PixelLinkIcon,
  PixelPosterIcon,
  PixelRefreshIcon,
  PixelSparkleIcon,
  PixelSwordIcon,
} from './PixelIcons';
import { PixelSprite } from './PixelSprite';
import { SoundToggle } from './SoundToggle';

interface ResultViewProps {
  result: TestResult;
  isSharedView: boolean;
  onOpenPoster: () => void;
  onRetake: () => void;
  onGoHome: () => void;
  onPreviewType?: (type: MbtiType) => void;
}

const DIMENSIONS_ORDER: Dimension[] = ['EI', 'SN', 'TF', 'JP'];

export function ResultView({
  result,
  isSharedView,
  onOpenPoster,
  onRetake,
  onGoHome,
}: ResultViewProps) {
  const [copied, setCopied] = useState(false);
  const profile = PROFILES[result.type];
  const camp = CAMPS[profile.camp];

  const handleCopyShareLink = async () => {
    soundEngine.playClick();
    const url = buildShareUrl(result);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy for older mobile webviews
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="min-h-screen tavern-backdrop px-4 py-5 sm:py-8">
      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={onGoHome}
            className="pixel-btn pixel-btn-dark px-3 py-1.5 text-xs"
          >
            <span className="font-pixel text-[10px] text-[#FFD86B]">PIXEL GUILD</span>
          </button>
          <SoundToggle />
        </header>

        {/* Visitor banner when opening someone else's shared link */}
        {isSharedView && (
          <div className="pixel-card-dark p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 animate-card-pop">
            <div className="text-sm text-center sm:text-left">
              <span className="text-[#FFD86B] font-bold">
                {result.nickname ? `「${result.nickname}」` : '好友'}
              </span>
              分享了 TA 的像素冒险者职业卡，快来测测你是什么职业！
            </div>
            <button
              type="button"
              onClick={onRetake}
              className="pixel-btn pixel-btn-gold px-4 py-2 text-xs sm:text-sm shrink-0"
            >
              <PixelSwordIcon size={15} />
              <span>我也要测一次</span>
            </button>
          </div>
        )}

        {/* 1. HERO RPG CHARACTER CARD */}
        <section className="pixel-card p-5 sm:p-7 animate-card-pop">
          {/* Corner Rivets */}
          <span className="absolute top-2.5 left-2.5 w-2 h-2 bg-[#F4B41B] border border-[#2D243B]" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#F4B41B] border border-[#2D243B]" />
          <span className="absolute bottom-2.5 left-2.5 w-2 h-2 bg-[#F4B41B] border border-[#2D243B]" />
          <span className="absolute bottom-2.5 right-2.5 w-2 h-2 bg-[#F4B41B] border border-[#2D243B]" />

          {/* Camp Ribbon */}
          <div
            className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-2 border-[#2D243B] text-white"
            style={{ backgroundColor: camp.color }}
          >
            <span className="font-bold text-xs sm:text-sm">
              {camp.name} · {profile.rarity}
            </span>
            <span className="font-pixel text-[10px] opacity-90">{profile.englishClass}</span>
          </div>

          {/* Nickname Subheading */}
          <div className="mt-3 text-center sm:text-left text-xs font-bold text-[#625673]">
            {result.nickname
              ? `✦ 冒险者「${result.nickname}」转职成功 ✦`
              : '✦ 像素酒馆 · 转职认证完成 ✦'}
          </div>

          {/* Sprite + Class Identity */}
          <div className="mt-3 flex flex-col sm:flex-row items-center gap-5">
            <div
              className="relative w-36 h-36 border-3 border-[#2D243B] flex items-center justify-center shrink-0 shadow-[4px_4px_0_0_rgba(45,36,59,0.22)]"
              style={{ backgroundColor: camp.softBg }}
            >
              <PixelSprite type={result.type} size={112} animate />
              <PixelSparkleIcon
                size={14}
                className="absolute top-2 left-2 text-[#F4B41B] animate-sparkle"
              />
              <PixelSparkleIcon
                size={12}
                className="absolute bottom-2 right-2 animate-sparkle"
              />
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-baseline justify-center sm:justify-start gap-2.5">
                <span
                  className="font-pixel text-3xl sm:text-4xl font-bold"
                  style={{ color: camp.color }}
                >
                  {result.type}
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-[#2D243B]">
                  {profile.rpgTitle}
                </h1>
              </div>

              <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2">
                {profile.hashtags.map((tag) => (
                  <span key={tag} className="pixel-tag text-xs">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-3.5 text-sm text-[#433854] leading-relaxed">
                {profile.summary}
              </p>
            </div>
          </div>

          {/* Signature Quote Box */}
          <div
            className="mt-5 pixel-inset p-3.5 sm:p-4 border-l-8"
            style={{ borderLeftColor: camp.color }}
          >
            <div className="text-[11px] font-bold text-[#7D7094] mb-1">「 嘴替金句 」</div>
            <p className="text-sm sm:text-base font-extrabold text-[#2D243B] leading-relaxed">
              {profile.quote}
            </p>
          </div>

          {/* Primary Action Bar */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={onOpenPoster}
              className="pixel-btn pixel-btn-gold py-3 px-4 text-sm sm:col-span-1"
            >
              <PixelPosterIcon size={17} />
              <span>生成分享海报</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="pixel-btn pixel-btn-parchment py-3 px-4 text-sm"
            >
              <PixelLinkIcon size={16} />
              <span>{copied ? '已复制结果链接！' : '复制结果链接'}</span>
            </button>

            <button
              type="button"
              onClick={onRetake}
              className="pixel-btn pixel-btn-parchment py-3 px-4 text-sm"
            >
              <PixelRefreshIcon size={16} />
              <span>{isSharedView ? '我也要测一次' : '重新转职'}</span>
            </button>
          </div>
        </section>

        {/* 2. FOUR-DIMENSION RPG STAT BARS */}
        <section className="pixel-card p-5 sm:p-6 animate-card-pop">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base sm:text-lg font-black text-[#2D243B]">
              ◆ 四维冒险属性面板
            </h2>
            <span className="font-pixel text-[10px] text-[#7D7094]">RPG STATS</span>
          </div>

          <div className="flex flex-col gap-4">
            {DIMENSIONS_ORDER.map((dim) => {
              const score = result.dimensions[dim];
              const meta = DIMENSION_META[dim];
              const isFirstDom = score.dominant === score.firstPole;
              const domPct = isFirstDom ? score.firstPercent : score.secondPercent;

              return (
                <div key={dim} className="pixel-inset p-3">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold mb-1.5">
                    <span
                      style={{ color: isFirstDom ? camp.darkColor : '#756A87' }}
                      className={isFirstDom ? 'font-black' : ''}
                    >
                      {meta.firstLabel} {score.firstPercent}%
                    </span>
                    <span className="text-[11px] px-1.5 py-0.5 bg-[#FAF3E0] border border-[#2D243B]/40 text-[#625673]">
                      {score.strengthLabel}
                    </span>
                    <span
                      style={{ color: !isFirstDom ? camp.darkColor : '#756A87' }}
                      className={!isFirstDom ? 'font-black' : ''}
                    >
                      {score.secondPercent}% {meta.secondLabel}
                    </span>
                  </div>

                  <div className="pixel-bar-track">
                    <div
                      className="pixel-bar-fill"
                      style={{
                        width: `${domPct}%`,
                        marginLeft: isFirstDom ? '0' : 'auto',
                        backgroundColor: camp.color,
                      }}
                    />
                  </div>

                  <p className="mt-1.5 text-xs text-[#625673]">
                    {meta.rpgStatName}：{score.traitNote}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. BUFFS & DEBUFFS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-card-pop">
          <div className="pixel-card p-5">
            <h2 className="text-base font-black text-[#2D243B] flex items-center gap-2 mb-3">
              <span
                className="inline-block px-2 py-0.5 text-xs text-white border border-[#2D243B]"
                style={{ backgroundColor: camp.color }}
              >
                BUFF
              </span>
              <span>职业天赋优势</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#3F3452] leading-relaxed">
              {profile.buffs.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-bold text-[#2E9B78] shrink-0">▲</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pixel-card p-5">
            <h2 className="text-base font-black text-[#2D243B] flex items-center gap-2 mb-3">
              <span className="inline-block px-2 py-0.5 text-xs bg-[#E85D75] text-white border border-[#2D243B]">
                DEBUFF
              </span>
              <span>隐藏雷区与弱点</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#3F3452] leading-relaxed">
              {profile.debuffs.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-bold text-[#E85D75] shrink-0">▼</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. LOVE & WORK DUNGEON GUIDES */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-card-pop">
          <div className="pixel-card p-5">
            <h2 className="text-base font-black text-[#2D243B] mb-2.5">
              ♥ 恋爱副本表现
            </h2>
            <p className="text-sm text-[#433854] leading-relaxed">{profile.loveGuide}</p>
          </div>

          <div className="pixel-card p-5">
            <h2 className="text-base font-black text-[#2D243B] mb-2.5">
              ⚔ 职场打怪指南
            </h2>
            <p className="text-sm text-[#433854] leading-relaxed">{profile.workGuide}</p>
          </div>
        </section>

        {/* 5. PARTY SYNERGY (CP & RIVALS) */}
        <section className="pixel-card p-5 sm:p-6 animate-card-pop">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base sm:text-lg font-black text-[#2D243B]">
              ◆ 冒险小队 CP 配对
            </h2>
            <span className="font-pixel text-[10px] text-[#7D7094]">PARTY SYNERGY</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Best Allies */}
            <div>
              <div className="text-xs font-extrabold text-[#2E9B78] mb-2">
                ★ 最佳队友 CP（天作之合）
              </div>
              <div className="flex flex-col gap-2.5">
                {profile.bestAllies.map((ally) => {
                  const allyProfile = PROFILES[ally.type];
                  const allyCamp = CAMPS[allyProfile.camp];
                  return (
                    <div
                      key={ally.type}
                      className="pixel-inset p-3 flex items-center gap-3 bg-[#FFFDF6]"
                    >
                      <div
                        className="w-14 h-14 border-2 border-[#2D243B] flex items-center justify-center shrink-0"
                        style={{ backgroundColor: allyCamp.softBg }}
                      >
                        <PixelSprite type={ally.type} size={46} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-black text-sm text-[#2D243B]">
                          <span style={{ color: allyCamp.darkColor }}>{ally.type}</span> ·{' '}
                          {allyProfile.rpgTitle}
                        </div>
                        <p className="mt-0.5 text-xs text-[#625673] leading-snug">
                          {ally.reason}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chaotic Rivals */}
            <div>
              <div className="text-xs font-extrabold text-[#D97724] mb-2">
                ⚡ 相爱相杀宿敌（画风碰撞）
              </div>
              <div className="flex flex-col gap-2.5">
                {profile.chaoticRivals.map((rival) => {
                  const rivalProfile = PROFILES[rival.type];
                  const rivalCamp = CAMPS[rivalProfile.camp];
                  return (
                    <div
                      key={rival.type}
                      className="pixel-inset p-3 flex items-center gap-3 bg-[#FFFDF6]"
                    >
                      <div
                        className="w-14 h-14 border-2 border-[#2D243B] flex items-center justify-center shrink-0"
                        style={{ backgroundColor: rivalCamp.softBg }}
                      >
                        <PixelSprite type={rival.type} size={46} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-black text-sm text-[#2D243B]">
                          <span style={{ color: rivalCamp.darkColor }}>{rival.type}</span> ·{' '}
                          {rivalProfile.rpgTitle}
                        </div>
                        <p className="mt-0.5 text-xs text-[#625673] leading-snug">
                          {rival.reason}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Share Reminder */}
        <footer className="text-center py-3">
          <button
            type="button"
            onClick={onOpenPoster}
            className="pixel-btn pixel-btn-gold px-6 py-3 text-sm"
          >
            <PixelPosterIcon size={17} />
            <span>导出 3:4 像素职业卡海报，发小红书 / 朋友圈</span>
          </button>
          <p className="mt-3 text-[11px] text-[#ABA1BD]">
            像素酒馆 · MBTI 冒险者转职公会 · 仅供娱乐与自我探索参考
          </p>
        </footer>
      </div>
    </div>
  );
}
