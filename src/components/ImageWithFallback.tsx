import React, { useEffect, useState } from 'react';
import { Compass } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`${aspectClass} bg-gradient-to-br from-[#101D35] via-[#172943] to-[#25466B] text-[#F5F5F2] flex flex-col items-center justify-center p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-7 h-7 text-[#B8C2D0] mb-2" strokeWidth={1.25} />
        <span className="font-serif text-lg tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
