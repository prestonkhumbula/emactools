import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
  eager = false,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#111926] ${className}`}>
      {!loaded && !failed && (
        <div
          className="emac-shimmer absolute inset-0 bg-[#1B2638]"
          aria-hidden="true"
        />
      )}

      {failed ? (
        <div className="blueprint-grid flex h-full w-full flex-col items-center justify-center gap-2 bg-[#111926] p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center border border-[#28364D] bg-[#1B2638] text-[#F38121]">
            <Wrench className="h-5 w-5" />
          </div>
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-300">
            {fallbackLabel || alt}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-all duration-500 ease-out ${
            loaded ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
