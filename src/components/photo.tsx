import Image from "next/image";

type PhotoProps = {
  src: string;
  alt: string;
  caption: string;
  index?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  aspect?: string;
  sizes?: string;
};

export function Photo({
  src,
  alt,
  caption,
  index,
  priority = false,
  className = "",
  imageClassName = "",
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 45vw, 100vw",
}: PhotoProps) {
  return (
    <figure className={className}>
      <div className="plate">
        <div className={`relative overflow-hidden bg-paper-deep ${aspect}`}>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={`object-cover ${imageClassName}`}
          />
        </div>
      </div>
      <figcaption className="mt-3 flex gap-3 text-[11px] leading-relaxed text-ink-soft">
        {index && (
          <span className="shrink-0 font-semibold tabular-nums text-saffron">
            {index}
          </span>
        )}
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
