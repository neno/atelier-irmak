import { FC } from "react";
import { CloudinaryImage } from "@/schema/types";
import {
  squareUrl,
  toCloudinaryGravity,
  toSrcSet,
  wideUrl,
} from "@/lib/cloudinary";

const SQUARE_WIDTHS = [480, 640, 750, 828, 1080, 1280];
const WIDE_WIDTHS = [768, 1024, 1280, 1536, 2048, 2560, 3072];

// The hero spans the whole `Container`, whose width follows the breakpoints.
const SQUARE_SIZES = "(min-width: 640px) 640px, 100vw";
const WIDE_SIZES =
  "(min-width: 1536px) 1536px, (min-width: 1280px) 1280px, (min-width: 1024px) 1024px, 768px";

const WIDE_MEDIA = "(min-width: 768px)";

interface CloudinaryHeroImageProps {
  image: CloudinaryImage;
  focus?: string[] | null;
}

export const CloudinaryHeroImage: FC<CloudinaryHeroImageProps> = ({
  image,
  focus,
}) => {
  const source = {
    publicId: image.public_id,
    version: image.version,
    gravity: toCloudinaryGravity(focus),
  };

  return (
    <picture>
      <source
        media={WIDE_MEDIA}
        type="image/avif"
        sizes={WIDE_SIZES}
        srcSet={toSrcSet(WIDE_WIDTHS, (w) => wideUrl(source, w, "avif"))}
      />
      <source
        media={WIDE_MEDIA}
        type="image/webp"
        sizes={WIDE_SIZES}
        srcSet={toSrcSet(WIDE_WIDTHS, (w) => wideUrl(source, w, "webp"))}
      />
      <source
        type="image/avif"
        sizes={SQUARE_SIZES}
        srcSet={toSrcSet(SQUARE_WIDTHS, (w) => squareUrl(source, w, "avif"))}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image cannot switch crops per breakpoint */}
      <img
        alt=""
        fetchPriority="high"
        decoding="async"
        width={2000}
        height={1000}
        className="aspect-square md:aspect-[2/1] object-cover object-center"
        sizes={SQUARE_SIZES}
        srcSet={toSrcSet(SQUARE_WIDTHS, (w) => squareUrl(source, w, "webp"))}
        src={squareUrl(source, 1080, "webp")}
      />
    </picture>
  );
};
