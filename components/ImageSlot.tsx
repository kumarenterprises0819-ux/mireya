import Image from "next/image";

/**
 * A photo slot. Shows the image if one is set, otherwise a soft placeholder
 * so the layout can be reviewed before photos are ready.
 */
export default function ImageSlot({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "100vw",
  children,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="art-placeholder absolute inset-0 opacity-60" />
      )}
      {children}
    </div>
  );
}
