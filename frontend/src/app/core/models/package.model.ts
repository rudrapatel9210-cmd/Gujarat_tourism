export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string;
  stay?: string;
}

export interface AccommodationTier {
  price: number;
  hotelType: string;
}

export interface TourPackage {
  _id: string;
  name: string;
  slug: string;
  category: string;
  durationDays: number;
  durationNights: number;
  durationText: string;
  price: number;
  accommodationTiers: {
    budget: AccommodationTier;
    threeStar: AccommodationTier;
    fourStar: AccommodationTier;
  };
  description: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  images: string[];
  featured: boolean;
  availability: boolean;
  maxGroupSize: number;
  rating: number;
  cancellationPolicy?: string;
  createdAt?: string;
}
