import Image from 'next/image';

interface BrandLogoProps {
  variant?: 'white' | 'black';
  className?: string;
}

export function BrandLogo({ variant = 'white', className = 'h-8 w-auto' }: BrandLogoProps) {
  return (
    <Image
      src={`/svgs/flp-logo-${variant}.svg`}
      alt="flp-dev"
      width={352}
      height={76}
      unoptimized
      className={className}
    />
  );
}
