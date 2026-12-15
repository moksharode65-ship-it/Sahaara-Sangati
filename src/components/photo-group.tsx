import Image from "next/image";

export type PhotoGroupItem = {
  src: string;
  alt: string;
  aspect?: string;
  className?: string;
  sizes?: string;
};

type PhotoGroupProps = {
  photos: PhotoGroupItem[];
  caption: string;
  index?: string;
  className?: string;
};

export function PhotoGroup({
  photos,
  caption,
  index,
  className = "",
}: PhotoGroupProps) {
  return (
    <figure className={className}>
      <div className="plate">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-6">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className={`relative overflow-hidden bg-paper-deep ${
                photo.aspect ?? "aspect-[4/3]"
              } ${photo.className ?? "col-span-2"}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={photo.sizes ?? "(min-width: 640px) 33vw, 50vw"}
                className="object-cover"
              />
            </div>
          ))}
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
