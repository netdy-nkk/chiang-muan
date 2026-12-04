import Image from "next/image";

interface SauropodIllustrationProps {
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

export function SauropodIllustration({
  priority = false,
  className = "",
  imageClassName = "",
}: SauropodIllustrationProps) {
  return (
    <div className={`relative select-none ${className}`}>
      <Image
        src="/dino/chiangmuan.png"
        alt="Chiang Muan Sauropod Dinosaur"
        width={2048}
        height={842}
        priority={priority}
        className={`h-auto w-full object-contain ${imageClassName}`}
      />
    </div>
  );
}
