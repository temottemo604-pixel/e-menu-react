import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';
import { useTheme } from '@/contexts/ThemeContext';
import { Search as SearchIcon, MapPin, ChefHat, Star, Menu } from 'lucide-react';

// Mock data for restaurants
const mockRestaurants = [
  {
    id: 1,
    name: 'مطعم الذوق الشامي',
    slug: 'al-thawq-al-shami',
    image: 'https://images.unsplash.com/photo-1504674900967-a8bd7f9d1b0e?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 245,
    city: 'دمشق',
    category: 'طعام شامي',
    cuisine: 'شامي',
  },
  {
    id: 2,
    name: 'Burger Palace',
    slug: 'burger-palace',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    rating: 4.5,
    reviews: 189,
    city: 'دمشق',
    category: 'برجر',
    cuisine: 'أمريكي',
  },
  {
    id: 3,
    name: 'مطعم البحر الأحمر',
    slug: 'al-bahr-al-ahmar',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 312,
    city: 'اللاذقية',
    category: 'مأكولات بحرية',
    cuisine: 'بحري',
  },
  {
    id: 4,
    name: 'Pizza Napoli',
    slug: 'pizza-napoli',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 156,
    city: 'حمص',
    category: 'بيتزا',
    cuisine: 'إيطالي',
  },
];

export default function Search() {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredRestaurants = mockRestaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = !selectedCity || restaurant.city === selectedCity;
    const matchesCategory = !selectedCategory || restaurant.category === selectedCategory;
    return matchesSearch && matchesCity && matchesCategory;
  });

  const cities = Array.from(new Set(mockRestaurants.map(r => r.city)));
  const categories = Array.from(new Set(mockRestaurants.map(r => r.category)));

  return (
    <div className={`min-h-screen transition-colors duration-300 scroll-smooth ${
      theme === 'dark' 
        ? 'bg-slate-950 text-white' 
        : 'bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900'
    }`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 backdrop-blur-md transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-slate-900/80 border-b border-slate-800'
          : 'bg-white/80 border-b border-slate-200'
      }`}>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              <ChefHat className="w-8 h-8 text-orange-500" />
              E-Menu
            </a>
          </Link>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              theme === 'dark' ? 'hover:bg-slate-800' : 'hover:bg-slate-200'
            }`}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Search Bar */}
      <div className={`py-8 transition-colors duration-300 ${
        theme === 'dark' ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex gap-2 mb-4">
            <div className="flex-1 relative">
              <SearchIcon className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
              <Input
                type="text"
                placeholder="ابحث عن مطعم أو نوع طعام..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`pr-10 h-12 transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-400'
                    : 'bg-slate-100 border-slate-300'
                }`}
              />
            </div>
            <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90 h-12">
              بحث
            </Button>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className={`px-4 py-2 rounded-lg border transition-all ${
                theme === 'dark'
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-white border-slate-300'
              }`}
            >
              <option value="">جميع المدن</option>
              {cities.map((city: string) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`px-4 py-2 rounded-lg border transition-all ${
                theme === 'dark'
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-white border-slate-300'
              }`}
            >
              <option value="">جميع الفئات</option>
              {categories.map((category: string) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            النتائج ({filteredRestaurants.length})
          </h2>
          {searchQuery && (
            <p className="text-slate-500 mt-2">
              البحث عن: <span className="font-semibold text-slate-700 dark:text-slate-300">{searchQuery}</span>
            </p>
          )}
        </div>

        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant, index) => (
              <Link key={restaurant.id} href={`/restaurant/${restaurant.slug}`}>
                <a className="group">
                  <Card className={`overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer animate-fade-in-up hover-lift ${
                    theme === 'dark'
                      ? 'bg-slate-800 border-slate-700 hover:border-orange-500'
                      : 'bg-white hover:border-orange-500'
                  }`}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}>
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <h3 className="text-lg font-bold mb-2 group-hover:text-orange-500 transition-colors">
                        {restaurant.name}
                      </h3>

                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold">{restaurant.rating}</span>
                        </div>
                        <span className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                          ({restaurant.reviews} تقييم)
                        </span>
                      </div>

                      {/* Location & Category */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-orange-500" />
                          <span>{restaurant.city}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <ChefHat className="w-4 h-4 text-orange-500" />
                          <span>{restaurant.cuisine}</span>
                        </div>
                      </div>

                      {/* View Menu Button */}
                      <Button className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90">
                        عرض القائمة
                      </Button>
                    </div>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        ) : (
          <div className={`text-center py-12 rounded-lg ${
            theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'
          }`}>
            <SearchIcon className="w-12 h-12 mx-auto mb-4 text-slate-400" />
            <p className="text-lg font-semibold mb-2">لم نجد نتائج</p>
            <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
              حاول البحث بكلمات مختلفة أو غير المرشحات
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

