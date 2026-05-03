import Image from "next/image";

/**
 * Avatar — sirve mostrar la foto de perfil.
 */
type AvatarSize = "sm" | "md" | "lg" | "xl";

const sizeMap: Record<AvatarSize, { box: string; px: number }> = {
  sm: { box: "w-12 h-12", px: 48 },
  md: { box: "w-20 h-20", px: 80 },
  lg: { box: "w-28 h-28", px: 112 },
  xl: { box: "w-40 h-40", px: 160 },
};

type AvatarProps = {
  src: string;
  alt: string;
  size?: AvatarSize;
  online?: boolean;
  ringed?: boolean;
};

export function Avatar({
  src,
  alt,
  size = "md",
  online = false,
  ringed = true,
}: AvatarProps) {
  const { box, px } = sizeMap[size];

  return (
    <div className={`relative ${box} shrink-0`}>
      <div
        className={`${box} relative overflow-hidden rounded-full bg-surface-muted ${
          ringed ? "ring-4 ring-white shadow-md" : ""
        }`}
      >
        <Image
          src={src}
          alt={alt}
          width={px}
          height={px}
          className="h-full w-full object-none object-top"
          priority
        />
      </div>
      {online && (
        <span
          className="absolute bottom-1 right-1 block h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white"
          aria-label="Disponible"
        />
      )}
    </div>
  );
}
