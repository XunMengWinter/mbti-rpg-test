import { useEffect, useState } from 'react';
import { PROFILES } from '../data/profiles';
import { renderPosterDataUrl } from '../engine/posterRenderer';
import { soundEngine } from '../engine/sound';
import type { TestResult } from '../types/mbti';
import { PixelPosterIcon } from './PixelIcons';

interface PosterModalProps {
  result: TestResult;
  onClose: () => void;
}

export function PosterModal({ result, onClose }: PosterModalProps) {
  const [posterUrl, setPosterUrl] = useState<string>('');
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const siteLabel =
      typeof window !== 'undefined' && window.location.host
        ? `${window.location.host}${window.location.pathname}`.replace(/\/$/, '')
        : '像素酒馆 · MBTI 转职公会';

    const dataUrl = renderPosterDataUrl(result, siteLabel);
    setPosterUrl(dataUrl);
    soundEngine.playShutter();
  }, [result]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleDownload = () => {
    if (!posterUrl) return;
    soundEngine.playClick();
    const profile = PROFILES[result.type];
    const link = document.createElement('a');
    const safeName = result.nickname ? `-${result.nickname}` : '';
    link.download = `MBTI-${result.type}-${profile.rpgTitle}${safeName}.png`;
    link.href = posterUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="像素职业卡分享海报"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0D0A14]/85 flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="pixel-card p-4 sm:p-5 w-full max-w-md my-auto animate-card-pop"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-black text-[#2D243B]">你的 3:4 专属像素职业卡</h3>
            <p className="text-[11px] text-[#625673]">
              手机 / 微信内可直接<strong>长按图片</strong>保存到相册
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭海报弹窗"
            className="pixel-btn pixel-btn-parchment px-2.5 py-1 text-xs"
          >
            ✕ 关闭
          </button>
        </div>

        {/* Rendered crisp PNG image (supports mobile long-press save!) */}
        <div className="border-2 border-[#2D243B] bg-[#1A1726] overflow-hidden flex items-center justify-center">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`${result.type} ${PROFILES[result.type].rpgTitle} 像素职业卡海报`}
              className="w-full max-h-[68vh] object-contain block select-auto"
            />
          ) : (
            <div className="aspect-[3/4] flex items-center justify-center text-sm text-[#FAF3E0]">
              正在绘制高清像素海报…
            </div>
          )}
        </div>

        <div className="mt-3.5 flex gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            disabled={!posterUrl}
            className="pixel-btn pixel-btn-gold flex-1 py-2.5 text-sm"
          >
            <PixelPosterIcon size={16} />
            <span>{downloaded ? '已保存到本地！' : '保存高清海报 (PNG)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
