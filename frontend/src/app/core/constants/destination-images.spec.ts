import {
  CATEGORY_HERO_IMAGES,
  DESTINATION_GALLERY_IMAGES_BY_SLUG,
  DESTINATION_IMAGES_BY_SLUG,
  MISSING_DESTINATION_IMAGE_PLACEHOLDER,
  getCategoryHeroImage,
  getDestinationGallery,
  getDestinationImage,
} from './destination-images';

describe('Destination Images Registry', () => {
  it('defines unique local image URLs for all 72 destinations', () => {
    const slugs = Object.keys(DESTINATION_IMAGES_BY_SLUG);
    const urls = Object.values(DESTINATION_IMAGES_BY_SLUG);
    expect(slugs.length).toBe(72);
    expect(new Set(urls).size).toBe(72);
    for (const url of urls) {
      expect(url.startsWith('/assets/destinations/')).toBe(true);
      expect(url.endsWith('.jpg')).toBe(true);
    }
  });

  it('defines hero images for all 9 categories', () => {
    expect(Object.keys(CATEGORY_HERO_IMAGES).length).toBe(9);
    expect(getCategoryHeroImage('Heritage Sites')).toBe('/assets/destinations/rani-ki-vav.jpg');
    expect(getCategoryHeroImage('flora-fauna')).toBe('/assets/destinations/gir-national-park.jpg');
  });

  it('resolves exact names, aliases, slugs, and Prag Mahal & Aina Mahal gallery', () => {
    expect(getDestinationImage('rani-ki-vav')).toBe('/assets/destinations/rani-ki-vav.jpg');
    expect(getDestinationImage('Rani ki Vav')).toBe('/assets/destinations/rani-ki-vav.jpg');
    expect(getDestinationImage('Dholavira')).toBe('/assets/destinations/dholavira-harappan-city.jpg');
    expect(DESTINATION_GALLERY_IMAGES_BY_SLUG['prag-mahal-aina-mahal']).toEqual([
      '/assets/destinations/prag-mahal.jpg',
      '/assets/destinations/aina-mahal.jpg',
    ]);
    expect(getDestinationGallery('prag-mahal-aina-mahal').length).toBe(2);
  });

  it('falls back to placeholder.svg for missing or unknown destinations and categories', () => {
    expect(getDestinationImage('Non Existent Place')).toBe(MISSING_DESTINATION_IMAGE_PLACEHOLDER);
    expect(getDestinationImage(null)).toBe(MISSING_DESTINATION_IMAGE_PLACEHOLDER);
    expect(getCategoryHeroImage('Unknown Category')).toBe(MISSING_DESTINATION_IMAGE_PLACEHOLDER);
    expect(getCategoryHeroImage(undefined)).toBe(MISSING_DESTINATION_IMAGE_PLACEHOLDER);
  });
});
