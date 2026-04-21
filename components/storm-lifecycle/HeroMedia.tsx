import Image from "next/image";
import { ReactNode } from "react";

type HeroMediaProps = {
  src: string;
  alt: string;
  caption?: ReactNode;
  height?: number;
  priority?: boolean;
};

export function HeroMedia({ src, alt, caption, height = 720, priority = false }: HeroMediaProps) {
  return (
    <figure className="relative my-12 -mx-6 md:-mx-12 overflow-hidden">
      <div className="relative w-full" style={{ aspectRatio: `16 / 9`, maxHeight: height }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs font-kicker text-current/70 px-6 md:px-12 max-w-3xl mx-auto">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
