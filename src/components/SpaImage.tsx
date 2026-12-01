'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaSpa } from 'react-icons/fa';

interface SpaImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  fallbackTitle?: string;
}

export function SpaImage({
  src,
  alt,
  className = 'object-cover',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
  fill = true,
  width,
  height,
  fallbackTitle,
}: SpaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3ECE2] via-[#FAF7F2] to-[#ECE1D3] p-6 text-center text-[#211713]/70"
      >
        <FaSpa
          className="mb-3 h-9 w-9 text-[#8E285D]/60"
          aria-hidden="true"
        />
        <span className="font-serif text-base font-medium text-[#211713]">
          {fallbackTitle || 'Royal Park Spa'}
        </span>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 800}
      height={height || 600}
      sizes={sizes}
      priority={priority}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
