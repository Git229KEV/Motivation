import {useState} from 'react';
import {Heart} from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FCEEF5] via-[#F7EFFA] to-[#EFE3F7] text-[#6E517A] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Heart className="h-6 w-6 text-[#C0267A]/70 fill-[#F472B6]/30" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-serif text-lg italic text-[#2B1933]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F5EBF6] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${imgClassName}`}
      />
    </div>
  );
}
