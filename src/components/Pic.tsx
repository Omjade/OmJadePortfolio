import Image from "next/image";
import type { CSSProperties } from "react";
import imageSizes from "@/lib/image-sizes.json";

const known = imageSizes as Record<string, { w: number; h: number }>;

type Props = {
  src: string;
  alt: string;
  style?: CSSProperties;
  className?: string;
  loading?: "lazy" | "eager";
  preload?: boolean;
  sizes?: string;
};

// Optimised local image (AVIF/WebP, right size per screen) with its space reserved.
export default function Pic({ src, alt, style, className, loading, preload, sizes }: Props) {
  const d = known[src];
  if (!d) throw new Error(`Pic: unknown image ${src}. Run npm run images.`);
  return (
    <Image
      src={src}
      alt={alt}
      width={d.w}
      height={d.h}
      style={style}
      className={className}
      preload={preload}
      loading={preload ? undefined : loading}
      quality={80}
      sizes={sizes ?? "(max-width: 700px) 100vw, 50vw"}
    />
  );
}
