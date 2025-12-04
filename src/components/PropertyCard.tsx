import { useState } from "react";
import { Heart, Star } from "lucide-react";
import { Property } from "@/types/property";
import { ImageCarousel } from "./ImageCarousel";
import { Badge } from "./ui/badge";

interface PropertyCardProps {
  property: Property;
  onFavoriteToggle?: (propertyId: string, isFavorited: boolean) => void;
}

export function PropertyCard({ property, onFavoriteToggle }: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const newFavoriteState = !isFavorited;
    setIsFavorited(newFavoriteState);
    onFavoriteToggle?.(property.id, newFavoriteState);
  };

  return (
    <div className="group cursor-pointer">
      <div className="relative mb-3">
        <ImageCarousel images={property.images} />
        
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 z-10 p-2 hover:scale-110 transition-transform"
          aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={`w-6 h-6 stroke-2 ${
              isFavorited
                ? "fill-red-500 stroke-red-500"
                : "fill-black/50 stroke-white"
            }`}
          />
        </button>

        {(property.isSuperhost || property.isGuestFavorite) && (
          <div className="absolute top-3 left-3 z-10 flex gap-2">
            {property.isSuperhost && (
              <Badge className="bg-white text-gray-900 hover:bg-white font-semibold text-xs px-2 py-1">
                Superhost
              </Badge>
            )}
            {property.isGuestFavorite && (
              <Badge className="bg-white text-gray-900 hover:bg-white font-semibold text-xs px-2 py-1">
                Guest favorite
              </Badge>
            )}
          </div>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 truncate flex-1">
            {property.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-gray-900" />
            <span className="text-sm font-medium text-gray-900">
              {property.rating.toFixed(2)}
            </span>
            <span className="text-sm text-gray-600">
              ({property.reviewCount})
            </span>
          </div>
        </div>

        {property.distance && (
          <p className="text-sm text-gray-600">{property.distance}</p>
        )}

        <p className="text-sm text-gray-600">{property.dates}</p>

        <div className="pt-1">
          <span className="font-semibold text-gray-900">${property.price}</span>
          <span className="text-gray-600"> night</span>
        </div>
      </div>
    </div>
  );
}
