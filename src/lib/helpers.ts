import i18n from "@/data/i18n.json";
import { Metadata } from "next";
import { IMetadata, IOrgin, ISitemapEntry } from "@/schema/types";
import { Product, WithContext, PropertyValue } from "schema-dts";

export const imageWidth = (
  sliderHeight: number,
  imageWidth: number,
  imageHeight: number
): number => {
  return Math.round((imageWidth * sliderHeight) / imageHeight);
};

/**
 * How much wider than its box an `object-cover` image is rendered. Needed for
 * `sizes`, which describes the rendered image and not the visible box.
 */
export const coverScale = (
  image: { width: number; height: number },
  boxRatio: number
): number => Math.max(1, image.width / image.height / boxRatio);

export function t(key: string): string {
  const translation = (i18n as Record<string, string>)[key];
  return translation ?? "";
}

export function truncate(str: string, length = 110) {
  const truncated = str.substring(0, length);
  return `${truncated}...`;
}

export function createMetadata({
  title,
  description,
  slug,
  metadataBase,
  ogImage,
}: IMetadata): Metadata {
  return {
    title: `${title} | ${process.env.SITE_NAME}`,
    description: description,
    openGraph: {
      title: title ?? undefined,
      description: description ?? undefined,
      url: slug,
      images: [
        {
          url: ogImage?.url ?? `/images/og-image.png`,
          width: 1200,
          height: 630,
        },
      ],
    },
    metadataBase: metadataBase,
  };
}

export function createSitemapEntry(
  url: string,
  lastModified: string | Date,
  priority = 0.5,
  changefreq: "daily" | "weekly" | "monthly" = "daily"
): ISitemapEntry {
  return {
    url,
    lastModified,
    changefreq,
    priority,
  };
}

export function exhibitLocation(
  location: string,
  room: string,
  placing: string | null
): string {
  return [location, room, placing].filter((item) => !!item).join(", ");
}

export function generateProductStructuredData(
  title: string,
  image: string,
  name: string,
  origin: IOrgin,
  size: string,
  dating: string
): WithContext<Product> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    image: image,
    description: name,
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Origin",
        value: origin.name,
      } as PropertyValue,
      {
        "@type": "PropertyValue",
        name: "Size",
        value: size,
      } as PropertyValue,
      {
        "@type": "PropertyValue",
        name: "Dating",
        value: dating,
      } as PropertyValue,
    ],
  };
}

// export function getGridColClasses(layout: string): string[] {
//   const cols = layout.split("-").map(Number);

//   let currentStart = 1;
//   const result = cols.map((colWidth) => {
//     const start = currentStart;
//     const end = currentStart + colWidth;
//     currentStart = end; // Next column starts where this one ends
//     return { start, end };
//   });

//   // Generate the CSS class strings
//   const colClasses = result.map(
//     ({ start, end }) => `col-start-${start} col-end-${end}`
//   );

//   return colClasses;
// }
