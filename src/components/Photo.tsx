/* eslint-disable @next/next/no-img-element */
import { photos, photoUrl, type PhotoKey } from "@/lib/photos";

export function Photo({
  name,
  className = "",
  sizes = "100vw",
  priority = false,
}: {
  name: PhotoKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const widths = [480, 800, 1200, 1600, 2200];
  return (
    <img
      src={photoUrl(name, 1600)}
      srcSet={widths.map((w) => `${photoUrl(name, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={photos[name].alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}
