import Image, { getImageProps } from "next/image";
import type { Media } from "@/config/site";
type Props = {
  item: Media;
  sizes: string;
  hero?: boolean;
  priority?: boolean;
  fit?: "contain" | "cover";
};
export default function MediaFrame({
  item,
  sizes,
  hero,
  priority = false,
  fit = "cover",
}: Props) {
  const mobile =
    item.mobileSrc &&
    getImageProps({
      src: item.mobileSrc,
      alt: item.alt,
      fill: true,
      sizes: "100vw",
      quality: 75,
    }).props.srcSet;
  const position =
    item.position?.replace(/%/g, "").replace(/ /g, "-") ?? "50-50";
  const image = (
    <Image
      fill
      alt={item.alt}
      sizes={sizes}
      quality={priority ? 82 : 75}
      className={`media-frame media-${fit}`}
      data-position={position}
      src={item.src}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : hero ? "low" : "auto"}
    />
  );
  return (
    <>
      {mobile ? (
        <picture>
          <source media="(max-width: 640px)" srcSet={mobile} sizes="100vw" />
          {image}
        </picture>
      ) : (
        image
      )}
      {process.env.NODE_ENV === "development" && item.kind === "poster" && (
        <span className={`dev-label ${hero ? "hero-label" : ""}`}>
          Ilustração · substituir por foto autorizada
        </span>
      )}
    </>
  );
}
