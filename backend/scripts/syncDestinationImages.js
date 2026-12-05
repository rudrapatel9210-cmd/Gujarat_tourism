const fs = require('fs');
const path = require('path');
const {
  PLACEHOLDER_IMAGE,
  DESTINATION_IMAGE_ENTRIES,
  CATEGORY_HERO_MAP
} = require('./data/destinationImagesMap');

function main() {
  const rootDir = path.resolve(__dirname, '..', '..');
  const pictureDir = path.join(rootDir, 'Picture');
  const destAssetsDir = path.join(rootDir, 'frontend', 'public', 'assets', 'destinations');
  fs.mkdirSync(destAssetsDir, { recursive: true });

  const copiedFiles = new Set();
  const usedSources = new Set();

  for (const entry of DESTINATION_IMAGE_ENTRIES) {
    for (const img of entry.images) {
      const srcName = img.sourceFile || entry.sourceFile;
      const srcPath = path.join(pictureDir, srcName);
      if (!fs.existsSync(srcPath)) {
        throw new Error(`Missing source image in Picture folder: ${srcName}`);
      }
      const dstPath = path.join(destAssetsDir, img.targetFile);
      fs.copyFileSync(srcPath, dstPath);
      usedSources.add(srcName);
      copiedFiles.add(img.targetFile);
    }
  }

  const allPictureFiles = fs.readdirSync(pictureDir);
  const unmapped = allPictureFiles.filter((f) => !usedSources.has(f));

  // Remove old scratch folder frontend/public/images to avoid duplicate copies
  const oldImagesDir = path.join(rootDir, 'frontend', 'public', 'images');
  if (fs.existsSync(oldImagesDir)) {
    fs.rmSync(oldImagesDir, { recursive: true, force: true });
    console.log('[Sync] Removed legacy directory frontend/public/images to avoid duplicates.');
  }

  // Build centralized TS registry for Angular frontend
  const byName = {};
  const bySlug = {};
  const galleryBySlug = {};

  for (const entry of DESTINATION_IMAGE_ENTRIES) {
    const primaryUrl = entry.images[0].url;
    bySlug[entry.slug] = primaryUrl;
    galleryBySlug[entry.slug] = entry.images.map((i) => i.url);
    byName[entry.name] = primaryUrl;
    for (const alias of entry.aliases || []) {
      byName[alias] = primaryUrl;
    }
  }

  const tsOutDir = path.join(rootDir, 'frontend', 'src', 'app', 'core', 'constants');
  fs.mkdirSync(tsOutDir, { recursive: true });

  const tsLines = [
    '// CENTRALIZED GUJARAT TOURISM IMAGE REGISTRY (Single Source of Truth)',
    '// Auto-synced from F:\\Tour\\Picture\\ via backend/scripts/syncDestinationImages.js',
    '',
    `export const MISSING_DESTINATION_IMAGE_PLACEHOLDER = ${JSON.stringify(PLACEHOLDER_IMAGE)};`,
    '',
    `export const destinationImages: Record<string, string> = ${JSON.stringify(byName, null, 2)};`,
    '',
    `export const DESTINATION_IMAGES_BY_SLUG: Record<string, string> = ${JSON.stringify(bySlug, null, 2)};`,
    '',
    `export const DESTINATION_GALLERY_IMAGES_BY_SLUG: Record<string, string[]> = ${JSON.stringify(galleryBySlug, null, 2)};`,
    '',
    `export const CATEGORY_HERO_IMAGES: Record<string, string> = ${JSON.stringify(CATEGORY_HERO_MAP, null, 2)};`,
    '',
    'const NORMALIZED_LOOKUP: Record<string, string> = Object.entries({',
    '  ...DESTINATION_IMAGES_BY_SLUG,',
    '  ...destinationImages',
    '}).reduce((acc, [key, value]) => {',
    "  const norm = key.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();",
    '  acc[norm] = value;',
    '  return acc;',
    '}, {} as Record<string, string>);',
    '',
    'export function getDestinationImage(nameOrSlug?: string | null): string {',
    '  if (!nameOrSlug) return MISSING_DESTINATION_IMAGE_PLACEHOLDER;',
    '  if (DESTINATION_IMAGES_BY_SLUG[nameOrSlug]) return DESTINATION_IMAGES_BY_SLUG[nameOrSlug];',
    '  if (destinationImages[nameOrSlug]) return destinationImages[nameOrSlug];',
    "  const norm = nameOrSlug.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();",
    '  return NORMALIZED_LOOKUP[norm] || MISSING_DESTINATION_IMAGE_PLACEHOLDER;',
    '}',
    '',
    'export function getDestinationGallery(slug?: string | null): string[] {',
    '  if (!slug) return [MISSING_DESTINATION_IMAGE_PLACEHOLDER];',
    '  return DESTINATION_GALLERY_IMAGES_BY_SLUG[slug] || [getDestinationImage(slug)];',
    '}',
    '',
    'export function getCategoryHeroImage(categoryOrSlug?: string | null): string {',
    '  if (!categoryOrSlug) return MISSING_DESTINATION_IMAGE_PLACEHOLDER;',
    '  const slug = categoryOrSlug',
    '    .toLowerCase()',
    "    .replace(/&/g, 'and')",
    "    .replace(/[^a-z0-9]+/g, '-')",
    "    .replace(/(^-|-$)/g, '');",
    '  if (CATEGORY_HERO_IMAGES[slug]) return CATEGORY_HERO_IMAGES[slug];',
    '  if (CATEGORY_HERO_IMAGES[categoryOrSlug]) return CATEGORY_HERO_IMAGES[categoryOrSlug];',
    "  if (slug === 'flora-and-fauna' || slug === 'flora-fauna') return CATEGORY_HERO_IMAGES['flora-fauna'];",
    "  if (slug === 'unesco-world-heritage') return CATEGORY_HERO_IMAGES['heritage-sites'];",
    "  if (slug === 'golden-triangle-of-gujarat') return DESTINATION_IMAGES_BY_SLUG['dwarkadhish-temple'];",
    '  return MISSING_DESTINATION_IMAGE_PLACEHOLDER;',
    '}',
    ''
  ];

  fs.writeFileSync(path.join(tsOutDir, 'destination-images.ts'), tsLines.join('\n'), 'utf8');

  console.log('[Sync] Picture files total:', allPictureFiles.length);
  console.log('[Sync] Mapped source files used:', usedSources.size);
  console.log('[Sync] Unmapped Picture files:', unmapped.length === 0 ? 'None (0)' : unmapped.join(', '));
  console.log('[Sync] Copied normalized assets to frontend/public/assets/destinations/:', copiedFiles.size);
  console.log('[Sync] Wrote centralized Angular registry: frontend/src/app/core/constants/destination-images.ts');
}

main();
