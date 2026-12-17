import Image from "next/image";
import { type ImageName, imageProps } from "@/data/images";

interface PhotoProps {
  name: ImageName;
  alt: string;
  sizes: string;
  className?: string;
}

/** Lazy, intrinsically sized photo from the original image set. */
export function Photo({ name, alt, sizes, className }: PhotoProps) {
  return (
    <Image
      {...imageProps(name)}
      alt={alt}
      sizes={sizes}
      className={className}
    />
  );
}
