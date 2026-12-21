import { useState } from 'react';
import { Wallet } from 'lucide-react';

interface WalletImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  styleFilter?: string;
  loading?: 'lazy' | 'eager';
}

export function WalletImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  styleFilter,
  loading = 'lazy',
}: WalletImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFECE6] text-[#8B5A2B]/60 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wallet className="w-8 h-8 stroke-[1.25] mb-2" />
        <span className="text-xs text-[#57534E] text-center line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={styleFilter && styleFilter !== 'none' ? { filter: styleFilter } : undefined}
      className={`${className} ${imgClassName}`}
    />
  );
}
