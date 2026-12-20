import {useEffect, useState} from 'react';
import {ImageOff} from 'lucide-react';

interface MemoryImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function MemoryImage({
  src,
  alt,
  fallbackLabel,
  className = 'h-full w-full object-cover',
}: MemoryImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center"
        style={{
          background:
            'radial-gradient(circle at 25% 25%, #e6ecdf 0%, #f6e7e3 58%, #faf7ef 100%)',
        }}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-6 w-6 text-sage" aria-hidden="true" />
        <span className="max-w-[180px] text-xs leading-relaxed text-ink-muted">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
