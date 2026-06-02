import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  size?: number;
  className?: string;
  priority?: boolean;
};

/** Square photo — uses explicit width/height (avoids `fill` layout blowouts) */
export function SquareImage({
  src,
  alt,
  size = 400,
  className = "",
  priority,
}: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      priority={priority}
      className={`aspect-square w-full object-cover ${className}`}
      sizes={`(max-width: 430px) 100vw, ${size}px`}
    />
  );
}
