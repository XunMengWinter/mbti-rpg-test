interface IconProps {
  size?: number;
  className?: string;
}

export function PixelSoundOnIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={`pixel-svg ${className}`}>
      <path
        fill="currentColor"
        d="M2 6h3l4-3v10l-4-3H2V6zm9-1h1v6h-1V5zm2-2h1v10h-1V3z"
      />
    </svg>
  );
}

export function PixelSoundOffIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={`pixel-svg ${className}`}>
      <path
        fill="currentColor"
        d="M2 6h3l4-3v10l-4-3H2V6zm9 0h1v1h1V6h1v1h-1v2h1v1h-1V9h-1v1h-1V9h1V7h-1V6z"
      />
    </svg>
  );
}

export function PixelBackIcon({ size = 16, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={`pixel-svg ${className}`}>
      <path fill="currentColor" d="M8 3H6v2H4v2H2v2h2v2h2v2h2v-3h6V6H8V3z" />
    </svg>
  );
}

export function PixelPosterIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={`pixel-svg ${className}`}>
      <path
        fill="currentColor"
        d="M2 2h12v12H2V2zm2 2v8h8V4H4zm2 2h2v2H6V6zm-1 4h6v1H5v-1zm3-2h2v2H8V8z"
      />
    </svg>
  );
}

export function PixelLinkIcon({ size = 16, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={`pixel-svg ${className}`}>
      <path
        fill="currentColor"
        d="M6 3h4v2H6V3zm-2 2h2v2H4V5zm6 0h2v2h-2V5zM3 7h2v2H3V7zm8 0h2v2h-2V7zM4 9h2v2H4V9zm6 0h2v2h-2V9zm-4 2h4v2H6v-2zm0-4h4v2H6V7z"
      />
    </svg>
  );
}

export function PixelRefreshIcon({ size = 16, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={`pixel-svg ${className}`}>
      <path
        fill="currentColor"
        d="M5 2h6v2H5V2zM3 4h2v3H3V4zm8 0h2v2h-2V4zm0-2h2v2h-2V2zM2 7h2v4H2V7zm10 2h2v3h-2V9zM4 11h2v2H4v-2zm6 1h2v2h-2v-2zm-5 1h6v1H5v-1z"
      />
    </svg>
  );
}

export function PixelSparkleIcon({ size = 16, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={`pixel-svg ${className}`}>
      <path
        fill="currentColor"
        d="M7 1h2v4H7V1zm0 10h2v4H7v-4zM1 7h4v2H1V7zm10 0h4v2h-4V7zM5 5h6v6H5V5z"
      />
    </svg>
  );
}

export function PixelSwordIcon({ size = 18, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={`pixel-svg ${className}`}>
      <path
        fill="currentColor"
        d="M11 2h3v3h-2v2h-2v2H8v2H6v-1H5v-1H4v2H2v-2h2V9h2V7h2V5h2V3h1V2zM4 11h2v2H4v-2z"
      />
    </svg>
  );
}
