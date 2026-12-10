import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  avif?: string;
  fallback?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  decoding?: 'async' | 'sync' | 'auto';
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  avif,
  fallback,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  sizes,
  decoding = 'async',
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [useAvif, setUseAvif] = useState(Boolean(avif));

  const handleError = () => {
    if (useAvif) {
      setUseAvif(false);
    }
    if (fallback && currentSrc !== fallback) {
      setCurrentSrc(fallback);
    }
  };

  return (
    <picture className={className}>
      {useAvif && avif && <source srcSet={avif} type="image/avif" sizes={sizes} />}
      <img
        src={currentSrc}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        sizes={sizes}
        onError={handleError}
        className={imgClassName}
      />
    </picture>
  );
};
