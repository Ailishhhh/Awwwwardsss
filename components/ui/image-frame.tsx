import Image from "next/image";

type ImageFrameProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
};

export function ImageFrame({ src, alt, priority = false, className = "", imageClassName = "", sizes = "100vw" }: ImageFrameProps) {
  return (
    <div className={`image-frame relative overflow-hidden bg-concrete-900 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        quality={86}
        className={`object-cover grayscale-[35%] transition-transform duration-[1400ms] ease-settle ${imageClassName}`}
      />
      <div className="image-vignette" aria-hidden="true" />
    </div>
  );
}
