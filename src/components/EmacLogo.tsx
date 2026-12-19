interface EmacLogoProps {
  variant?: 'horizontal-dark' | 'horizontal-light' | 'stacked-dark' | 'badge';
  className?: string;
  showSubline?: boolean;
}

const LOGO_ASSETS = {
  horizontalDark:
    '/assets/aistudio/emac-logo-horizontal-dark-bg-transparent_bad791b2.png',
  horizontalLight:
    '/assets/aistudio/emac-logo-horizontal-light-bg-transparent_f6a3f7de.png',
  badge: '/assets/aistudio/favicon-512x512_7d5ed80d.png',
} as const;

export function EmacLogo({
  variant = 'horizontal-dark',
  className = '',
}: EmacLogoProps) {
  if (variant === 'badge') {
    return (
      <img
        src={LOGO_ASSETS.badge}
        alt="Emac Tools (Pvt) Ltd"
        className={`block shrink-0 rounded-lg object-contain ${className || 'h-10 w-10'}`}
      />
    );
  }

  if (variant === 'stacked-dark') {
    return (
      <div className={`inline-flex flex-col items-start gap-3 ${className}`}>
        <img
          src={LOGO_ASSETS.badge}
          alt="Emac Tools (Pvt) Ltd emblem"
          className="h-16 w-16 shrink-0 rounded-xl object-contain"
        />
        <div className="leading-none">
          <div className="font-display text-3xl font-extrabold uppercase tracking-[0.04em] text-white">
            Emac Tools
          </div>
          <div className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#F38121]">
            (Pvt) Ltd · Mutare
          </div>
        </div>
      </div>
    );
  }

  const isLight = variant === 'horizontal-light';

  return (
    <img
      src={isLight ? LOGO_ASSETS.horizontalLight : LOGO_ASSETS.horizontalDark}
      alt="Emac Tools (Pvt) Ltd"
      className={`block w-auto shrink-0 object-contain select-none ${
        isLight ? 'h-12 sm:h-14' : 'h-10 sm:h-11'
      } ${className}`}
    />
  );
}
