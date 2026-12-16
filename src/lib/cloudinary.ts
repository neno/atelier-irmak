// Rewritten to res.cloudinary.com in next.config.js. Serving the images from our
// own domain saves the browser a second connection before it can load the hero.
const CLOUDINARY_BASE_URL = "/cloudinary";

// Contentful editors pick CSS-like positions, Cloudinary expects compass directions.
const GRAVITY_BY_FOCUS: Record<string, string> = {
  top: "north",
  bottom: "south",
  left: "west",
  right: "east",
  "top left": "north_west",
  "top right": "north_east",
  "bottom left": "south_west",
  "bottom right": "south_east",
};

/**
 * Translates the focus set in Contentful into a Cloudinary gravity. Values that
 * already are Cloudinary gravities (e.g. `auto`, `face`, `north_east`) pass through.
 */
export function toCloudinaryGravity(focus?: string[] | string | null): string {
  const value = (Array.isArray(focus) ? focus[0] : focus)
    ?.trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, " ");

  if (!value) return "center";

  return GRAVITY_BY_FOCUS[value] ?? value.replace(/ /g, "_");
}

export type CloudinarySource = {
  publicId: string;
  version?: number;
  gravity: string;
};

type CloudinaryFormat = "avif" | "webp";

const FORMAT_TRANSFORMATION: Record<CloudinaryFormat, string> = {
  avif: "f_avif/q_auto:low",
  webp: "f_webp/q_80",
};

function buildUrl(
  { publicId, version = 1 }: CloudinarySource,
  crop: string,
  format: CloudinaryFormat
) {
  const path = publicId.split("/").map(encodeURIComponent).join("/");
  return `${CLOUDINARY_BASE_URL}/${crop}/${FORMAT_TRANSFORMATION[format]}/v${version}/${path}`;
}

/** 2:1 crop around the focus. */
export function wideUrl(
  source: CloudinarySource,
  width: number,
  format: CloudinaryFormat
) {
  const crop = `c_fill,g_${source.gravity},w_${width},h_${width / 2}`;
  return buildUrl(source, crop, format);
}

// These only define the vertical focus, or none at all.
const WITHOUT_HORIZONTAL_FOCUS = ["north", "south", "center"];

/**
 * Square crop around the focus. It is cut out of the 2:1 crop, not out of the
 * original, so that mobile shows the same section as desktop, only narrower.
 * Horizontally it follows a face, unless the focus already names a side.
 * Cloudinary falls back to the center when it finds no face.
 */
export function squareUrl(
  source: CloudinarySource,
  size: number,
  format: CloudinaryFormat
) {
  const wide = `c_fill,g_${source.gravity},w_${size * 2},h_${size}`;
  const horizontal = WITHOUT_HORIZONTAL_FOCUS.includes(source.gravity)
    ? "face"
    : source.gravity;
  const square = `c_fill,g_${horizontal},w_${size},h_${size}`;
  return buildUrl(source, `${wide}/${square}`, format);
}

export function toSrcSet(widths: number[], url: (width: number) => string) {
  return widths.map((width) => `${url(width)} ${width}w`).join(", ");
}
