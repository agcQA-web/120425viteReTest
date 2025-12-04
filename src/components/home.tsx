import { PropertyCard } from "./PropertyCard";
import { mockProperties } from "@/data/mockProperties";

function Home() {
  const handleFavoriteToggle = (propertyId: string, isFavorited: boolean) => {
    console.log(`Property ${propertyId} favorited: ${isFavorited}`);
    // In a real app, this would update the backend/state management
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-20 xl:px-20">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <svg
                className="w-8 h-8 text-red-500"
                viewBox="0 0 32 32"
                fill="currentColor"
              >
                <path d="M16 1c2 0 3.46.96 4.75 3.27l.53 1.02a424.58 424.58 0 0 1 7.1 14.84l.15.35c.67 1.6.9 2.48.96 3.4v.41l-.07.6c-.25 1.44-1.14 2.62-2.45 3.33l-.34.18c-1.46.75-3.1.6-4.47-.4-1.37-1-2.17-2.6-2.17-4.3 0-1.7-.8-3.3-2.17-4.3-1.37-1-3.1-1.15-4.56-.4l-.34.18c-1.3.7-2.2 1.89-2.45 3.33l-.07.6v.4c.06.93.3 1.8.96 3.41l.15.35a424.58 424.58 0 0 1 7.1 14.84l.53 1.02C19.54 30.04 18 31 16 31c-2 0-3.46-.96-4.75-3.27l-.53-1.02a424.58 424.58 0 0 1-7.1-14.84l-.15-.35c-.67-1.6-.9-2.48-.96-3.4v-.41l.07-.6c.25-1.44 1.14-2.62 2.45-3.33l.34-.18c1.46-.75 3.1-.6 4.47.4 1.37 1 2.17 2.6 2.17 4.3 0 1.7.8 3.3 2.17 4.3 1.37 1 3.1 1.15 4.56.4l.34-.18c1.3-.7 2.2-1.89 2.45-3.33l.07-.6v-.4c-.06-.93-.3-1.8-.96-3.41l-.15-.35a424.58 424.58 0 0 1-7.1-14.84l-.53-1.02C12.46 1.96 14 1 16 1z" />
              </svg>
              <span className="text-xl font-bold text-red-500 hidden sm:block">
                airbnb
              </span>
            </div>
            <nav className="text-sm font-medium text-gray-700">
              Stays • Experiences • Online Experiences
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-20 xl:px-20 py-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">
          Explore nearby stays
        </h1>

        {/* Property Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {mockProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onFavoriteToggle={handleFavoriteToggle}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-16 bg-gray-50">
        <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-20 xl:px-20 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Support</h3>
              <ul className="space-y-2 text-gray-600">
                <li>Help Center</li>
                <li>Safety information</li>
                <li>Cancellation options</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Community</h3>
              <ul className="space-y-2 text-gray-600">
                <li>Airbnb.org: disaster relief housing</li>
                <li>Support Afghan refugees</li>
                <li>Combating discrimination</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Hosting</h3>
              <ul className="space-y-2 text-gray-600">
                <li>Try hosting</li>
                <li>AirCover for Hosts</li>
                <li>Explore hosting resources</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-sm text-gray-600">
            <p>© 2024 Airbnb Clone • Privacy • Terms • Sitemap</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
