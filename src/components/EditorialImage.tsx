import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
  objectPosition?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackLabel = 'PWIOI Archive',
  objectPosition = 'center center',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[var(--campus-secondary)] text-[var(--campus-dark)] overflow-hidden ${className}`}
      >
        <ImageOff className="w-6 h-6 opacity-45 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide opacity-70 px-4 text-center">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[var(--campus-secondary)] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
      />
    </div>
  );
}
