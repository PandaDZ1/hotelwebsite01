import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Calendar, Clock, Star, Heart, Phone, Mail, Languages, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import ChaletDetails from './ChaletDetails';
import CheckoutPage from './CheckoutPage';
import '../../styles/CustomerWebsiteHero.css';

// Slideshow images for hero background
const heroImages = [
  'https://images.unsplash.com/photo-1544592732-4ef6a2617ab5?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1528913775512-624d24b27b96?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1601221998768-c0cdf463a393?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1632930051187-e73977ae0898?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1722409195473-d322e99621e3?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1766302524641-0961724b1781?auto=format&fit=crop&w=1200&q=80',
];

type Page = 'home' | 'details' | 'checkout';

const mockChalets = [
  {
    id: 1,
    name: 'شاليه الريف الفاخر',
    nameEn: 'Luxury Countryside Chalet',
    city: 'الرياض',
    cityEn: 'Riyadh',
    image: 'https://images.unsplash.com/photo-1544592732-4ef6a2617ab5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjaGFsZXQlMjB2aWxsYXxlbnwxfHx8fDE3NzA2NjI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 250,
    pricePerDay: 2500,
    rating: 4.8,
    reviews: 127,
    bedrooms: 4,
    capacity: 10
  },
  {
    id: 2,
    name: 'منتجع المسبح الحديث',
    nameEn: 'Modern Pool Resort',
    city: 'جدة',
    cityEn: 'Jeddah',
    image: 'https://images.unsplash.com/photo-1766302524641-0961724b1781?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZXNvcnQlMjBwb29sfGVufDF8fHx8MTc3MDY2Mjk3OXww&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 300,
    pricePerDay: 3000,
    rating: 4.9,
    reviews: 89,
    bedrooms: 5,
    capacity: 12
  },
  {
    id: 3,
    name: 'بيت الشاطئ المميز',
    nameEn: 'Premium Beach House',
    city: 'الدمام',
    cityEn: 'Dammam',
    image: 'https://images.unsplash.com/photo-1528913775512-624d24b27b96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGhvdXNlJTIwcmVudGFsfGVufDF8fHx8MTc3MDY2Mjk4MHww&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 280,
    pricePerDay: 2800,
    rating: 4.7,
    reviews: 156,
    bedrooms: 3,
    capacity: 8
  },
  {
    id: 4,
    name: 'شاليه الجبل الهادئ',
    nameEn: 'Peaceful Mountain Chalet',
    city: 'أبها',
    cityEn: 'Abha',
    image: 'https://images.unsplash.com/photo-1632930051187-e73977ae0898?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGNoYWxldCUyMGludGVyaW9yfGVufDF8fHx8MTc3MDY2Mjk4MHww&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 200,
    pricePerDay: 2000,
    rating: 4.9,
    reviews: 93,
    bedrooms: 3,
    capacity: 7
  },
  {
    id: 5,
    name: 'فيلا النخبة الفاخرة',
    nameEn: 'Elite Luxury Villa',
    city: 'الرياض',
    cityEn: 'Riyadh',
    image: 'https://images.unsplash.com/photo-1601221998768-c0cdf463a393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGJlZHJvb218ZW58MXx8fHwxNzcwNjUwOTUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 350,
    pricePerDay: 3500,
    rating: 5.0,
    reviews: 64,
    bedrooms: 6,
    capacity: 15
  },
  {
    id: 6,
    name: 'منتجع المسبح الملكي',
    nameEn: 'Royal Pool Resort',
    city: 'جدة',
    cityEn: 'Jeddah',
    image: 'https://images.unsplash.com/photo-1722409195473-d322e99621e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNvcnQlMjBzd2ltbWluZyUyMHBvb2x8ZW58MXx8fHwxNzcwNjQ3OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 320,
    pricePerDay: 3200,
    rating: 4.8,
    reviews: 112,
    bedrooms: 5,
    capacity: 12
  }
];

export default function CustomerWebsite() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedChalet, setSelectedChalet] = useState(mockChalets[0]);
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Slideshow state for hero background
  const [heroIndex, setHeroIndex] = useState(0);
  const heroTimeout = useRef<NodeJS.Timeout | null>(null);
  const citiesScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    heroTimeout.current = setTimeout(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => {
      if (heroTimeout.current) clearTimeout(heroTimeout.current);
    };
  }, [heroIndex]);

  const handleChaletClick = (chalet: typeof mockChalets[0]) => {
    setSelectedChalet(chalet);
    setCurrentPage('details');
    window.scrollTo(0, 0);
  };

  const handleBookNow = () => {
    setCurrentPage('checkout');
    window.scrollTo(0, 0);
  };

  const isRTL = language === 'ar';

  const scrollCities = (direction: 'left' | 'right') => {
    if (citiesScrollRef.current) {
      const scrollAmount = 260;
      citiesScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (currentPage === 'details') {
    return <ChaletDetails chalet={selectedChalet} onBack={() => setCurrentPage('home')} onBookNow={handleBookNow} language={language} />;
  }

  if (currentPage === 'checkout') {
    return <CheckoutPage chalet={selectedChalet} onBack={() => setCurrentPage('details')} language={language} />;
  }

  return (
    <div className={`min-h-screen bg-white ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-11 h-11 bg-gradient-to-br from-teal-700 to-teal-500 rounded-xl flex items-center justify-center shadow-md shadow-teal-200">
                <span className="text-white font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>ش</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  {isRTL ? 'منصة الشاليهات' : 'Chalet Platform'}
                </h1>
                <p className="text-[11px] text-gray-400 font-medium -mt-0.5">
                  {isRTL ? 'احجز تجربتك المثالية' : 'Book Your Perfect Experience'}
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {[
                { label: isRTL ? 'الرئيسية' : 'Home', active: true },
                { label: isRTL ? 'الشاليهات' : 'Chalets' },
                { label: isRTL ? 'العروض' : 'Offers' },
                { label: isRTL ? 'المدونة' : 'Blog' },
                { label: isRTL ? 'اتصل بنا' : 'Contact' },
              ].map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    item.active
                      ? 'text-teal-700 bg-teal-50'
                      : 'text-gray-600 hover:text-teal-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                className="hidden md:flex items-center gap-1.5 text-gray-500 hover:text-teal-700"
              >
                <Languages className="w-4 h-4" />
                {language === 'ar' ? 'EN' : 'عربي'}
              </Button>
              <Button variant="outline" size="sm" className="hidden md:inline-flex border-gray-200 text-gray-700 hover:border-teal-200 hover:text-teal-700 hover:bg-teal-50">
                {isRTL ? 'تسجيل الدخول' : 'Login'}
              </Button>
              <Button size="sm" className="hidden md:inline-flex bg-teal-600 hover:bg-teal-700 shadow-md shadow-teal-200">
                {isRTL ? 'إنشاء حساب' : 'Sign Up'}
              </Button>
              
              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-100 py-3 space-y-1">
              {[
                { label: isRTL ? 'الرئيسية' : 'Home', active: true },
                { label: isRTL ? 'الشاليهات' : 'Chalets' },
                { label: isRTL ? 'العروض' : 'Offers' },
                { label: isRTL ? 'المدونة' : 'Blog' },
                { label: isRTL ? 'اتصل بنا' : 'Contact' },
              ].map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className={`block py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    item.active
                      ? 'text-teal-700 bg-teal-50'
                      : 'text-gray-600 hover:text-teal-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex gap-2 pt-3 border-t border-gray-100 mt-2">
                <Button variant="outline" size="sm" className="flex-1 border-gray-200">
                  {isRTL ? 'تسجيل الدخول' : 'Login'}
                </Button>
                <Button size="sm" className="flex-1 bg-teal-600 hover:bg-teal-700">
                  {isRTL ? 'إنشاء حساب' : 'Sign Up'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section with Search */}
      <section className="relative text-white pb-0 pt-20 md:pt-28 overflow-visible">
        {/* Slideshow background */}
        <div className="hero-slideshow-bg">
          {heroImages.map((img, i) => (
            <img
              key={img}
              src={img}
              alt="Chalet travel background"
              className={i === heroIndex ? 'active' : ''}
              draggable="false"
              aria-hidden={i !== heroIndex}
            />
          ))}
        </div>
        {/* Overlay for readability */}
        <div className="hero-slideshow-overlay" />
        <div className="hero-content">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-5 drop-shadow-lg" style={{ fontFamily: 'var(--font-heading)' }}>
              {isRTL ? 'اكتشف أفضل الشاليهات' : 'Discover the Best Chalets'}
            </h2>
            <p className="text-lg md:text-xl text-white/85 font-light">
              {isRTL ? 'احجز شاليهك المثالي بالساعة أو باليوم' : 'Book your perfect chalet by hour or by day'}
            </p>
          </div>
        </div>
        </div>
        {/* Search Box — half in hero, half outside */}
        <div className="relative z-10 container mx-auto px-4 translate-y-1/2">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 p-4 md:p-5">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
              {/* City */}
              <div className="flex-1 flex items-center gap-2.5 bg-gray-50 rounded-xl px-4 py-3">
                <MapPin className="w-4 h-4 text-teal-500 shrink-0" />
                <Input 
                  placeholder={isRTL ? 'اختر المدينة' : 'Select City'} 
                  className="border-0 bg-transparent p-0 h-auto text-sm focus-visible:ring-0 focus-visible:border-0 shadow-none"
                />
              </div>
              {/* Divider */}
              <div className="hidden md:block w-px h-8 bg-gray-200" />
              {/* Date */}
              <div className="flex-1 flex items-center gap-2.5 bg-gray-50 rounded-xl px-4 py-3">
                <Calendar className="w-4 h-4 text-teal-500 shrink-0" />
                <Input 
                  type="date" 
                  className="border-0 bg-transparent p-0 h-auto text-sm focus-visible:ring-0 focus-visible:border-0 shadow-none"
                />
              </div>
              {/* Divider */}
              <div className="hidden md:block w-px h-8 bg-gray-200" />
              {/* Time */}
              <div className="flex-1 flex items-center gap-2.5 bg-gray-50 rounded-xl px-4 py-3">
                <Clock className="w-4 h-4 text-teal-500 shrink-0" />
                <Input 
                  type="time" 
                  className="border-0 bg-transparent p-0 h-auto text-sm focus-visible:ring-0 focus-visible:border-0 shadow-none"
                />
              </div>
              {/* Search Button */}
              <Button className="h-12 px-8 bg-teal-600 hover:bg-teal-700 rounded-xl shadow-md shadow-teal-200/50 text-sm font-semibold shrink-0">
                <Search className="w-4 h-4 mr-2" />
                {isRTL ? 'بحث' : 'Search'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer to account for protruding search bar */}
      <div className="h-12 md:h-14 bg-gray-50" />

      {/* Monthly Rentals */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>
                {isRTL ? 'إيجارات شهرية' : 'Monthly Rentals'}
              </h3>
              <p className="text-sm text-gray-500 mt-1" style={{ fontFamily: 'var(--font-heading)' }}>
                {isRTL ? 'في كل مكان لك بيت' : 'A home for you everywhere'}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scrollCities('right')}
                className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-teal-50 hover:border-teal-200 hover:text-teal-700 transition-colors shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollCities('left')}
                className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-teal-50 hover:border-teal-200 hover:text-teal-700 transition-colors shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div
            ref={citiesScrollRef}
            className="flex gap-4 overflow-x-auto scroll-smooth pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {[
              { name: 'الرياض', nameEn: 'Riyadh', img: 'https://images.unsplash.com/photo-1590076215667-875d4ef2d7de?auto=format&fit=crop&w=400&q=80' },
              { name: 'جدة', nameEn: 'Jeddah', img: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=400&q=80' },
              { name: 'حائل', nameEn: 'Hail', img: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?auto=format&fit=crop&w=400&q=80' },
              { name: 'الخبر', nameEn: 'Khobar', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80' },
              { name: 'أبها', nameEn: 'Abha', img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=400&q=80' },
              { name: 'العلا', nameEn: 'AlUla', img: 'https://images.unsplash.com/photo-1609788063095-d71bf3c1f01f?auto=format&fit=crop&w=400&q=80' },
              { name: 'الطائف', nameEn: 'Taif', img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80' },
              { name: 'مكة', nameEn: 'Makkah', img: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=400&q=80' },
              { name: 'المدينة', nameEn: 'Madinah', img: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=400&q=80' },
            ].map((city) => (
              <div key={city.name} className="group cursor-pointer shrink-0 w-[180px]">
                <div className="relative h-40 rounded-xl overflow-hidden shadow-md">
                  <img
                    src={city.img}
                    alt={isRTL ? city.name : city.nameEn}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 inset-x-0 text-center">
                    <span className="text-white font-bold text-lg drop-shadow-lg">
                      {isRTL ? city.name : city.nameEn}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Offers */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>
              {isRTL ? 'العروض اليومية' : 'Daily Offers'}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { discount: 25, title: isRTL ? 'شاليهات الرياض' : 'Riyadh Chalets', subtitle: isRTL ? 'خصم على الحجوزات اليومية' : 'Discount on daily bookings', img: 'https://images.unsplash.com/photo-1544592732-4ef6a2617ab5?auto=format&fit=crop&w=600&q=80' },
              { discount: 30, title: isRTL ? 'منتجعات جدة' : 'Jeddah Resorts', subtitle: isRTL ? 'عروض نهاية الأسبوع' : 'Weekend deals', img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=600&q=80' },
              { discount: 15, title: isRTL ? 'شاليهات أبها' : 'Abha Chalets', subtitle: isRTL ? 'أسعار خاصة للعائلات' : 'Special family prices', img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80' },
            ].map((offer, i) => (
              <div
                key={i}
                className="relative rounded-2xl overflow-hidden text-white cursor-pointer hover:shadow-xl transition-shadow min-h-[220px] flex flex-col justify-between group"
              >
                <img
                  src={offer.img}
                  alt={offer.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10" />
                <div className="relative z-10 p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-bold mb-3">
                      %{offer.discount} {isRTL ? 'خصم' : 'OFF'}
                    </div>
                    <h4 className="text-xl font-bold mb-1 drop-shadow-lg">{offer.title}</h4>
                    <p className="text-white/90 text-sm drop-shadow">{offer.subtitle}</p>
                  </div>
                  <div className="mt-4">
                    <Button variant="secondary" size="sm" className="bg-white/90 text-gray-900 hover:bg-white">
                      {isRTL ? 'احجز الآن' : 'Book Now'}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chalets Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>
                {isRTL ? 'الشاليهات المتاحة' : 'Available Chalets'}
              </h3>
              <p className="text-gray-500 mt-2">
                {isRTL ? `${mockChalets.length} شاليه متوفر` : `${mockChalets.length} chalets available`}
              </p>
            </div>
            <Button variant="outline" className="border-gray-200 hover:border-teal-200 hover:text-teal-700">
              {isRTL ? 'تصفية النتائج' : 'Filter Results'}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockChalets.map((chalet) => (
              <Card 
                key={chalet.id} 
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group border-0 shadow-md rounded-2xl"
                onClick={() => handleChaletClick(chalet)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={chalet.image}
                    alt={isRTL ? chalet.name : chalet.nameEn}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 bg-white/90 hover:bg-white"
                  >
                    <Heart className="w-5 h-5" />
                  </Button>
                  <Badge className="absolute bottom-3 left-3 bg-teal-600">
                    {isRTL ? chalet.city : chalet.cityEn}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h4 className="font-bold text-lg mb-2 line-clamp-1">
                    {isRTL ? chalet.name : chalet.nameEn}
                  </h4>
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{chalet.rating}</span>
                    <span className="text-gray-500 text-sm">
                      ({chalet.reviews} {isRTL ? 'تقييم' : 'reviews'})
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span>{chalet.bedrooms} {isRTL ? 'غرف' : 'bedrooms'}</span>
                    <span>•</span>
                    <span>{isRTL ? 'يستوعب' : 'Capacity'} {chalet.capacity}</span>
                  </div>
                  <div className="border-t pt-3 flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-500">{isRTL ? 'من' : 'From'}</div>
                      <div className="font-bold text-lg text-teal-600">
                        {chalet.pricePerHour} {isRTL ? 'ر.س/ساعة' : 'SAR/hour'}
                      </div>
                    </div>
                    <Button size="sm">
                      {isRTL ? 'عرض التفاصيل' : 'View Details'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Show More Button */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="px-10 rounded-xl border-gray-200 hover:border-teal-200 hover:text-teal-700 hover:bg-teal-50 text-base">
              {isRTL ? 'عرض المزيد من الوحدات' : 'Show More Units'}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-14" style={{ fontFamily: 'var(--font-heading)' }}>
            {isRTL ? 'لماذا تختارنا؟' : 'Why Choose Us?'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center group">
              <div className="w-18 h-18 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-teal-100 transition-colors">
                <Search className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                {isRTL ? 'سهولة البحث' : 'Easy Search'}
              </h4>
              <p className="text-gray-500 leading-relaxed">
                {isRTL ? 'ابحث واحجز في دقائق معدودة' : 'Search and book in minutes'}
              </p>
            </div>
            <div className="text-center group">
              <div className="w-18 h-18 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-teal-100 transition-colors">
                <Star className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                {isRTL ? 'جودة مضمونة' : 'Quality Guaranteed'}
              </h4>
              <p className="text-gray-500 leading-relaxed">
                {isRTL ? 'شاليهات مفحوصة ومعتمدة' : 'Verified and approved chalets'}
              </p>
            </div>
            <div className="text-center group">
              <div className="w-18 h-18 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-teal-100 transition-colors">
                <Phone className="w-8 h-8 text-teal-600" />
              </div>
              <h4 className="font-bold text-lg mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                {isRTL ? 'دعم 24/7' : '24/7 Support'}
              </h4>
              <p className="text-gray-500 leading-relaxed">
                {isRTL ? 'فريق دعم جاهز دائماً لمساعدتك' : 'Support team always ready to help'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-teal-400 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>ش</span>
                </div>
                <h5 className="font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>{isRTL ? 'منصة الشاليهات' : 'Chalet Platform'}</h5>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {isRTL 
                  ? 'منصة رائدة لحجز الشاليهات في المملكة العربية السعودية'
                  : 'Leading platform for chalet booking in Saudi Arabia'}
              </p>
            </div>
            <div>
              <h5 className="font-bold text-base mb-5" style={{ fontFamily: 'var(--font-heading)' }}>{isRTL ? 'روابط سريعة' : 'Quick Links'}</h5>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">{isRTL ? 'عن المنصة' : 'About Us'}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{isRTL ? 'الشروط والأحكام' : 'Terms & Conditions'}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-base mb-5" style={{ fontFamily: 'var(--font-heading)' }}>{isRTL ? 'للملاك' : 'For Owners'}</h5>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">{isRTL ? 'سجل شاليهك' : 'List Your Chalet'}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{isRTL ? 'لوحة التحكم' : 'Dashboard'}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{isRTL ? 'الدعم الفني' : 'Support'}</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-base mb-5" style={{ fontFamily: 'var(--font-heading)' }}>{isRTL ? 'تواصل معنا' : 'Contact Us'}</h5>
              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-teal-400" />
                  <span>+966 50 123 4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-teal-400" />
                  <span>info@chalets.sa</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
            <p>© 2026 {isRTL ? 'منصة الشاليهات. جميع الحقوق محفوظة.' : 'Chalet Platform. All rights reserved.'}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
