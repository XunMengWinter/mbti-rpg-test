import { useState } from 'react';
import { soundEngine } from '../engine/sound';
import { PixelSoundOffIcon, PixelSoundOnIcon } from './PixelIcons';

export function SoundToggle() {
  const [muted, setMuted] = useState(() => soundEngine.isMuted());

  const handleToggle = () => {
    const nextMuted = soundEngine.toggleMute();
    setMuted(nextMuted);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={muted ? '开启 8-bit 音效' : '关闭 8-bit 音效'}
      title={muted ? '开启 8-bit 音效' : '关闭 8-bit 音效'}
      className="pixel-btn pixel-btn-dark px-2.5 py-1.5 text-xs"
    >
      {muted ? <PixelSoundOffIcon size={15} /> : <PixelSoundOnIcon size={15} />}
      <span className="hidden sm:inline">{muted ? '静音' : '音效'}</span>
    </button>
  );
}
