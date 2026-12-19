import fs from "node:fs";
import path from "node:path";

// Browser-renderable image formats. HEIC/HEIF and TIFF are intentionally
// excluded because browser support is inconsistent.
const IMAGE_EXTENSIONS = new Set([
  ".avif",
  ".bmp",
  ".gif",
  ".ico",
  ".jfif",
  ".jpeg",
  ".jpg",
  ".png",
  ".svg",
  ".webp",
]);

/**
 * Finds public/images/<folder>/<imageName> using the filename, not its
 * extension. The first alphabetical match is selected if duplicates exist.
 */
export function getPublicImage(folder: string, imageName: string): string | null {
  const directory = path.join(process.cwd(), "public", "images", folder);

  try {
    const matches = fs
      .readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((filename) => {
        const extension = path.extname(filename).toLowerCase();
        const baseName = path.basename(filename, path.extname(filename));
        return (
          baseName.toLowerCase() === imageName.toLowerCase() &&
          IMAGE_EXTENSIONS.has(extension)
        );
      })
      .sort((a, b) => a.localeCompare(b));

    return matches.length > 0 ? `/images/${folder}/${matches[0]}` : null;
  } catch {
    return null;
  }
}
