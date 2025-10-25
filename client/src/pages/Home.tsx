import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';
import { useTheme } from '@/contexts/ThemeContext';
import { Search as SearchIcon, ChefHat, Star, MapPin, ArrowRight, Moon, Sun, Globe } from 'lucide-react';

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [language, setLanguage] = useState('ar');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
    const dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = newLang;
  };

  const featuredRestaurants = [
    {
      id: 1,
      name: language === 'ar' ? 'مطعم الذوق الشامي' : 'Al-Thawq Al-Shami',
      slug: 'al-thawq-al-shami',
      image: 'https://images.unsplash.com/photo-1504674900967-a8bd7f9d1b0e?w=400&h=300&fit=crop',
      rating: 4.8,
      reviews: 245,
      city: language === 'ar' ? 'دمشق' : 'Damascus',
      cuisine: language === 'ar' ? 'شامي' : 'Syrian',
    },
    {
      id: 2,
      name: 'Burger Palace',
      slug: 'burger-palace',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
      rating: 4.5,
      reviews: 189,
      city: language === 'ar' ? 'دمشق' : 'Damascus',
      cuisine: language === 'ar' ? 'أمريكي' : 'American',
    },
    {
      id: 3,
      name: language === 'ar' ? 'مطعم البحر الأحمر' : 'Red Sea Restaurant',
      slug: 'al-bahr-al-ahmar',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
      rating: 4.7,
      reviews: 312,
      city: language === 'ar' ? 'اللاذقية' : 'Latakia',
      cuisine: language === 'ar' ? 'بحري' : 'Seafood',
    },
  ];

  const features = [
    {
      icon: <SearchIcon className="w-8 h-8" />,
      title: language === 'ar' ? 'بحث سهل' : 'Easy Search',
      description: language === 'ar' ? 'ابحث عن مطاعمك المفضلة بسهولة' : 'Find your favorite restaurants easily',
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: language === 'ar' ? 'مواقع قريبة' : 'Nearby Locations',
      description: language === 'ar' ? 'اكتشف المطاعم بالقرب منك' : 'Discover restaurants near you',
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: language === 'ar' ? 'تقييمات موثوقة' : 'Trusted Ratings',
      description: language === 'ar' ? 'اقرأ تقييمات العملاء الحقيقية' : 'Read genuine customer reviews',
    },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-slate-950 text-white' 
        : 'bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900'
    }`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${
        isScrolled
          ? theme === 'dark'
            ? 'bg-slate-900/95 border-b border-slate-800 shadow-lg'
            : 'bg-white/95 border-b border-slate-200 shadow-lg'
          : theme === 'dark'
          ? 'bg-slate-900/80 border-b border-slate-800'
          : 'bg-white/80 border-b border-slate-200'
      }`}>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              <ChefHat className="w-8 h-8 text-orange-500" />
              E-Menu
            </a>
          </Link>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`p-2 rounded-lg transition-all ${
                theme === 'dark'
                  ? 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900'
              }`}
              title={language === 'ar' ? 'English' : 'العربية'}
            >
              <Globe className="w-5 h-5" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all ${
                theme === 'dark'
                  ? 'hover:bg-slate-800 text-slate-300 hover:text-white'
                  : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`py-16 md:py-24 transition-colors duration-300 ${
        theme === 'dark' ? 'bg-gradient-to-b from-slate-900 to-slate-950' : 'bg-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                {language === 'ar' ? (
                  <>
                    اكتشف <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">أفضل</span> المطاعم
                  </>
                ) : (
                  <>
                    Discover <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Amazing</span> Restaurants
                  </>
                )}
              </h1>
              <p className={`text-xl ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                {language === 'ar'
                  ? 'استعرض قوائم المطاعم بسهولة واطلب طعامك المفضل من أي مكان'
                  : 'Browse restaurant menus easily and order your favorite food from anywhere'}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/search">
                  <a>
                    <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90 text-white px-8 py-6 text-lg">
                      {language === 'ar' ? 'ابدأ البحث' : 'Start Searching'}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </a>
                </Link>
                <Button
                  variant="outline"
                  className={`px-8 py-6 text-lg transition-all ${
                    theme === 'dark'
                      ? 'border-slate-700 hover:bg-slate-800'
                      : 'border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {language === 'ar' ? 'تسجيل مطعم' : 'Register Restaurant'}
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-96 md:h-full min-h-96 animate-fade-in-delayed">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-3xl blur-3xl" />
              <img
                src="https://images.unsplash.com/photo-1504674900967-a8bd7f9d1b0e?w=600&h=600&fit=crop"
                alt="Featured Restaurant"
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-16 transition-colors duration-300 ${
        theme === 'dark' ? 'bg-slate-900' : 'bg-slate-100'
      }`}>
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            {language === 'ar' ? 'لماذا E-Menu؟' : 'Why E-Menu?'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`p-8 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-slate-800 border-slate-700 hover:border-orange-500'
                    : 'bg-white hover:border-orange-500'
                }`}
              >
                <div className="text-orange-500 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className={`py-16 transition-colors duration-300 ${
        theme === 'dark' ? 'bg-slate-950' : 'bg-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold">
              {language === 'ar' ? 'المطاعم المميزة' : 'Featured Restaurants'}
            </h2>
            <Link href="/search">
              <a className="text-orange-500 hover:text-orange-600 font-semibold flex items-center gap-2 transition-colors">
                {language === 'ar' ? 'عرض الكل' : 'View All'}
                <ArrowRight className="w-5 h-5" />
              </a>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRestaurants.map((restaurant) => (
              <Link key={restaurant.id} href={`/restaurant/${restaurant.slug}`}>
                <a className="group">
                  <Card className={`overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-slate-800 border-slate-700 hover:border-orange-500'
                      : 'bg-white hover:border-orange-500'
                  }`}>
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                          ({restaurant.reviews} {language === 'ar' ? 'تقييم' : 'reviews'})
                        </span>
                      </div>

                      {/* Location & Cuisine */}
                      <div className="space-y-2 mb-4">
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
                      <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90">
                        {language === 'ar' ? 'عرض القائمة' : 'View Menu'}
                      </Button>
                    </div>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-16 transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-gradient-to-r from-orange-900/20 to-red-900/20 border-t border-slate-800'
          : 'bg-gradient-to-r from-orange-50 to-red-50 border-t border-slate-200'
      }`}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            {language === 'ar' ? 'هل أنت صاحب مطعم؟' : 'Are you a restaurant owner?'}
          </h2>
          <p className={`text-xl mb-8 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
            {language === 'ar'
              ? 'انضم إلى آلاف المطاعم التي تستخدم E-Menu'
              : 'Join thousands of restaurants using E-Menu'}
          </p>
          <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90 text-white px-8 py-6 text-lg">
            {language === 'ar' ? 'ابدأ الآن' : 'Get Started Now'}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 transition-colors duration-300 ${
        theme === 'dark'
          ? 'bg-slate-900 border-t border-slate-800'
          : 'bg-slate-100 border-t border-slate-200'
      }`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 text-2xl font-bold mb-4">
                <ChefHat className="w-6 h-6 text-orange-500" />
                <span>E-Menu</span>
              </div>
              <p className={`${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                {language === 'ar' ? 'منصة قوائم المطاعم الرقمية' : 'Digital restaurant menu platform'}
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold mb-4">{language === 'ar' ? 'الروابط' : 'Links'}</h4>
              <ul className={`space-y-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                <li><a href="#" className="hover:text-orange-500 transition-colors">{language === 'ar' ? 'الرئيسية' : 'Home'}</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">{language === 'ar' ? 'البحث' : 'Search'}</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">{language === 'ar' ? 'عن الموقع' : 'About'}</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-bold mb-4">{language === 'ar' ? 'الدعم' : 'Support'}</h4>
              <ul className={`space-y-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                <li><a href="#" className="hover:text-orange-500 transition-colors">{language === 'ar' ? 'تواصل معنا' : 'Contact Us'}</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">{language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">{language === 'ar' ? 'الشروط' : 'Terms'}</a></li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold mb-4">{language === 'ar' ? 'تابعنا' : 'Follow Us'}</h4>
              <div className="flex gap-4">
                <a href="#" className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-800 hover:bg-orange-500'
                    : 'bg-slate-200 hover:bg-orange-500'
                } hover:text-white`}>
                  f
                </a>
                <a href="#" className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-800 hover:bg-orange-500'
                    : 'bg-slate-200 hover:bg-orange-500'
                } hover:text-white`}>
                  𝕏
                </a>
                <a href="#" className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-800 hover:bg-orange-500'
                    : 'bg-slate-200 hover:bg-orange-500'
                } hover:text-white`}>
                  📷
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className={`border-t pt-8 text-center ${theme === 'dark' ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-600'}`}>
            <p>© 2025 E-Menu. {language === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.</p>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-delayed {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fade-in-delayed 0.8s ease-out 0.2s both;
        }
      `}</style>
    </div>
  );
}

