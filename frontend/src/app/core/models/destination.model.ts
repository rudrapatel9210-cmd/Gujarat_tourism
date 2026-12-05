export interface DestinationImage {
  url: string;
  caption?: string;
  isPrimary?: boolean;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  heroImage: string;
  icon: string;
  displayOrder: number;
  destinationCount?: number;
  previewImage?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Destination {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  category: string;
  categorySlug?: string;
  region?: 'North Gujarat' | 'Saurashtra' | 'Kutch' | 'Central Gujarat' | 'South Gujarat' | string;
  shortDescription?: string;
  description: string;
  detailedDescription?: string;
  historyOrGeography?: string;
  history?: string;
  highlights?: string[];
  mainAttractions?: string[];
  suggestedActivities?: string[];
  nearbyDestinations?: string[];
  bestTimeToVisit: string;
  howToReach?: {
    air?: string;
    rail?: string;
    road?: string;
  };
  images: DestinationImage[];
  featured: boolean;
  rating: number;
  location?: {
    district?: string;
    state?: string;
    latitude?: number;
    longitude?: number;
  };
  entryFee?: string;
  timings?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DestinationCategory {
  name: string;
  count: number;
  sampleImage?: string;
  slug?: string;
}
