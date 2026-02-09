import { useState } from 'react';
import { ArrowLeft, MapPin, Star, Users, Bed, Wifi, Car, Waves, Utensils, Wind, Check, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback } from './ui/avatar';

interface ChaletDetailsProps {
  chalet: {
    id: number;
    name: string;
    nameEn: string;
    city: string;
    cityEn: string;
    image: string;
    pricePerHour: number;
    pricePerDay: number;
    rating: number;
    reviews: number;
    bedrooms: number;
    capacity: number;
  };
  onBack: () => void;
  onBookNow: () => void;
  language: 'ar' | 'en';
}

const mockImages = [
  'https://images.unsplash.com/photo-1544592732-4ef6a2617ab5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjaGFsZXQlMjB2aWxsYXxlbnwxfHx8fDE3NzA2NjI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1632930051187-e73977ae0898?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGNoYWxldCUyMGludGVyaW9yfGVufDF8fHx8MTc3MDY2Mjk4MHww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1601221998768-c0cdf463a393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGJlZHJvb218ZW58MXx8fHwxNzcwNjUwOTUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1722409195473-d322e99621e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNvcnQlMjBzd2ltbWluZyUyMHBvb2x8ZW58MXx8fHwxNzcwNjQ3OTYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
];

const mockReviews = [
  {
    id: 1,
    name: 'أحمد محمد',
    nameEn: 'Ahmed Mohammed',
    rating: 5,
    date: '2026-01-15',
    comment: 'تجربة رائعة! الشالية نظيف جداً والموقع ممتاز. ننصح به بشدة.',
    commentEn: 'Amazing experience! Very clean chalet and excellent location. Highly recommended.'
  },
  {
    id: 2,
    name: 'سارة علي',
    nameEn: 'Sarah Ali',
    rating: 4,
    date: '2026-01-10',
    comment: 'شالية جميل ومرافق كاملة. فقط نتمنى تحسين خدمة الواي فاي.',
    commentEn: 'Beautiful chalet with complete facilities. Just wish the WiFi was better.'
  },
  {
    id: 3,
    name: 'خالد عبدالله',
    nameEn: 'Khalid Abdullah',
    rating: 5,
    date: '2026-01-05',
    comment: 'مكان هادئ ومناسب للعائلات. المسبح نظيف والاستقبال ممتاز.',
    commentEn: 'Quiet place suitable for families. Clean pool and excellent reception.'
  }
];

export default function ChaletDetails({ chalet, onBack, onBookNow, language }: ChaletDetailsProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [bookingType, setBookingType] = useState<'hour' | 'day'>('hour');
  const isRTL = language === 'ar';

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % mockImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + mockImages.length) % mockImages.length);
  };

  const facilities = [
    { icon: Wifi, label: isRTL ? 'واي فاي' : 'WiFi' },
    { icon: Car, label: isRTL ? 'موقف سيارات' : 'Parking' },
    { icon: Waves, label: isRTL ? 'مسبح' : 'Pool' },
    { icon: Utensils, label: isRTL ? 'مطبخ كامل' : 'Full Kitchen' },
    { icon: Wind, label: isRTL ? 'تكييف' : 'AC' },
    { icon: Users, label: isRTL ? 'صالة عائلية' : 'Family Hall' },
  ];

  return (
    <div className={`min-h-screen bg-white ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
              {isRTL ? 'رجوع' : 'Back'}
            </Button>
            <h1 className="font-bold text-lg">{isRTL ? 'تفاصيل الشالية' : 'Chalet Details'}</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      {/* Image Gallery */}
      <section className="relative">
        <div className="relative h-[500px] bg-gray-900">
          <img
            src={mockImages[currentImageIndex]}
            alt={isRTL ? chalet.name : chalet.nameEn}
            className="w-full h-full object-cover"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
            onClick={prevImage}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
            onClick={nextImage}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {mockImages.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        </div>
        
        {/* Thumbnail Strip */}
        <div className="container mx-auto px-4 -mt-8 relative z-10">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {mockImages.map((img, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 ${
                  index === currentImageIndex ? 'border-blue-600' : 'border-white'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title & Location */}
            <div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h2 className="text-3xl font-bold">{isRTL ? chalet.name : chalet.nameEn}</h2>
                  <div className="flex items-center gap-2 text-gray-600 mt-2">
                    <MapPin className="w-4 h-4" />
                    <span>{isRTL ? chalet.city : chalet.cityEn}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-xl">{chalet.rating}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {chalet.reviews} {isRTL ? 'تقييم' : 'reviews'}
                  </div>
                </div>
              </div>
              <div className="flex gap-4 text-sm text-gray-600 mt-4">
                <span className="flex items-center gap-1">
                  <Bed className="w-4 h-4" />
                  {chalet.bedrooms} {isRTL ? 'غرف نوم' : 'bedrooms'}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {isRTL ? 'يستوعب' : 'Capacity'} {chalet.capacity} {isRTL ? 'أشخاص' : 'guests'}
                </span>
              </div>
            </div>

            {/* Description */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">{isRTL ? 'عن هذا الشالية' : 'About This Chalet'}</h3>
                <p className="text-gray-700 leading-relaxed">
                  {isRTL 
                    ? 'شالية فاخر يتميز بموقع استراتيجي وتصميم عصري. يحتوي على جميع وسائل الراحة والترفيه للعائلات. المكان مجهز بأحدث التقنيات ويوفر تجربة إقامة لا تُنسى. الشالية محاط بالمساحات الخضراء ويوفر خصوصية تامة.'
                    : 'Luxurious chalet featuring a strategic location and modern design. Contains all comfort and entertainment amenities for families. The place is equipped with the latest technologies and provides an unforgettable stay experience. The chalet is surrounded by green spaces and offers complete privacy.'}
                </p>
              </CardContent>
            </Card>

            {/* Facilities */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">{isRTL ? 'المرافق والخدمات' : 'Facilities & Services'}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {facilities.map((facility, index) => {
                    const Icon = facility.icon;
                    return (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-600" />
                        </div>
                        <span className="font-medium">{facility.label}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">{isRTL ? 'الموقع على الخريطة' : 'Location on Map'}</h3>
                <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                    <p>{isRTL ? 'خريطة تفاعلية' : 'Interactive Map'}</p>
                    <p className="text-sm">{isRTL ? chalet.city : chalet.cityEn}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">{isRTL ? 'التقييمات والمراجعات' : 'Reviews & Ratings'}</h3>
                <div className="space-y-4">
                  {mockReviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-b-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>
                              <User className="w-5 h-5" />
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{isRTL ? review.name : review.nameEn}</p>
                            <p className="text-sm text-gray-500">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700">
                        {isRTL ? review.comment : review.commentEn}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">{isRTL ? 'احجز الآن' : 'Book Now'}</h3>
                
                {/* Booking Type Selection */}
                <div className="flex gap-2 mb-4">
                  <Button
                    variant={bookingType === 'hour' ? 'default' : 'outline'}
                    className="flex-1"
                    onClick={() => setBookingType('hour')}
                  >
                    {isRTL ? 'بالساعة' : 'By Hour'}
                  </Button>
                  <Button
                    variant={bookingType === 'day' ? 'default' : 'outline'}
                    className="flex-1"
                    onClick={() => setBookingType('day')}
                  >
                    {isRTL ? 'باليوم' : 'By Day'}
                  </Button>
                </div>

                {/* Price Display */}
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <div className="text-sm text-gray-600 mb-1">{isRTL ? 'السعر' : 'Price'}</div>
                  <div className="text-3xl font-bold text-blue-600">
                    {bookingType === 'hour' ? chalet.pricePerHour : chalet.pricePerDay}
                    <span className="text-lg mr-1">
                      {isRTL ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {bookingType === 'hour' 
                      ? (isRTL ? 'للساعة الواحدة' : 'per hour')
                      : (isRTL ? 'لليوم الواحد' : 'per day')}
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>{isRTL ? 'إلغاء مجاني' : 'Free cancellation'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>{isRTL ? 'تأكيد فوري' : 'Instant confirmation'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>{isRTL ? 'دفع آمن' : 'Secure payment'}</span>
                  </div>
                </div>

                <Button className="w-full h-12 text-lg" onClick={onBookNow}>
                  {isRTL ? 'متابعة الحجز' : 'Continue Booking'}
                </Button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  {isRTL 
                    ? 'لن يتم الخصم إلا بعد تأكيد الحجز'
                    : 'You won\'t be charged until confirmation'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
