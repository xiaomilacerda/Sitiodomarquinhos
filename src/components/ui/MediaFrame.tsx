import type { Media } from "@/config/site";

type Props = {
  item: Media;
  sizes: string;
  hero?: boolean;
  priority?: boolean;
  fit?: "contain" | "cover";
};

const widths = [480, 768, 1200, 1920];

function optimized(src: string, width: number) {
  return src.startsWith("/") && /\.webp$/i.test(src)
    ? "/optimized" + src.replace(/\.webp$/i, "-w" + width + ".webp")
    : src;
}

function responsiveSet(src: string) {
  return /\.webp$/i.test(src)
    ? widths.map((width) => optimized(src, width) + " " + width + "w").join(", ")
    : undefined;
}

export default function MediaFrame({
  item,
  sizes,
  hero,
  priority = false,
  fit = "cover",
}: Props) {
  const position =
    item.position?.replace(/%/g, "").replace(/ /g, "-") ?? "50-50";
  return (
    <>
      <picture>
        {item.mobileSrc && (
          <source
            media="(max-width: 640px)"
            srcSet={responsiveSet(item.mobileSrc)}
            sizes="100vw"
          />
        )}
        {/* Native responsive WebP files avoid runtime image transformations. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={optimized(item.src, 1200)}
          srcSet={responsiveSet(item.src)}
          sizes={sizes}
          alt={item.alt}
          className={"media-frame media-" + fit}
          data-position={position}
          decoding="async"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : hero ? "low" : "auto"}
          style={{ position: "absolute", inset: 0, height: "100%", width: "100%" }}
        />
      </picture>
      {process.env.NODE_ENV === "development" && item.kind === "poster" && (
        <span className={"dev-label " + (hero ? "hero-label" : "")}>
          Ilustração · substituir por foto autorizada
        </span>
      )}
    </>
  );
}
