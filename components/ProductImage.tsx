import Image from "next/image";

/**
 * Shows the product photo, or a soft placeholder until you upload one.
 * Aspect ratio is 4:5 (portrait), the standard for fashion product grids.
 */
export default function ProductImage({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  className = "",
}: {
  src?: string | null;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-petal sm:rounded-2xl ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="art-placeholder absolute inset-0 grid place-items-center">
          <span className="font-display italic text-2xl text-wine/50">Photo coming</span>
        </div>
      )}
    </div>
  );
}
