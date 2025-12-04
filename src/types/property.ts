export interface Property {
  id: string;
  images: string[];
  location: string;
  distance?: string;
  dates: string;
  price: number;
  rating: number;
  reviewCount: number;
  isSuperhost?: boolean;
  isGuestFavorite?: boolean;
  title?: string;
}
