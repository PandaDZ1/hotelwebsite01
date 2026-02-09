import { useState } from 'react';
import { ArrowLeft, CreditCard, Shield, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

interface CheckoutPageProps {
  chalet: {
    name: string;
    nameEn: string;
    city: string;
    cityEn: string;
    pricePerHour: number;
    pricePerDay: number;
  };
  onBack: () => void;
  language: 'ar' | 'en';
}

export default function CheckoutPage({ chalet, onBack, language }: CheckoutPageProps) {
  const [bookingType] = useState<'hour' | 'day'>('day');
  const [paymentMethod, setPaymentMethod] = useState('mada');
  const [showSuccess, setShowSuccess] = useState(false);
  const isRTL = language === 'ar';

  const price = bookingType === 'hour' ? chalet.pricePerHour : chalet.pricePerDay;
  const serviceFee = price * 0.1;
  const total = price + serviceFee;

  const handlePayment = () => {
    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <div className={`min-h-screen bg-gray-50 flex items-center justify-center p-4 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">
              {isRTL ? 'تم الحجز بنجاح!' : 'Booking Successful!'}
            </h2>
            <p className="text-gray-600 mb-6">
              {isRTL 
                ? 'تم إرسال تفاصيل الحجز إلى بريدك الإلكتروني'
                : 'Booking details have been sent to your email'}
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-6 text-right">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">{isRTL ? 'رقم الحجز:' : 'Booking ID:'}</span>
                <span className="font-bold">#CH2026-001234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">{isRTL ? 'المبلغ المدفوع:' : 'Amount Paid:'}</span>
                <span className="font-bold">{total} {isRTL ? 'ر.س' : 'SAR'}</span>
              </div>
            </div>
            <Button className="w-full" onClick={onBack}>
              {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
              {isRTL ? 'رجوع' : 'Back'}
            </Button>
            <h1 className="font-bold text-lg">{isRTL ? 'إتمام الحجز' : 'Complete Booking'}</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      {/* Content */}
      <section className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Guest Information */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">
                  {isRTL ? 'معلومات المستأجر' : 'Guest Information'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>{isRTL ? 'الاسم الأول' : 'First Name'}</Label>
                    <Input placeholder={isRTL ? 'أحمد' : 'Ahmed'} />
                  </div>
                  <div className="space-y-2">
                    <Label>{isRTL ? 'اسم العائلة' : 'Last Name'}</Label>
                    <Input placeholder={isRTL ? 'محمد' : 'Mohammed'} />
                  </div>
                  <div className="space-y-2">
                    <Label>{isRTL ? 'البريد الإلكتروني' : 'Email'}</Label>
                    <Input type="email" placeholder="ahmed@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>{isRTL ? 'رقم الجوال' : 'Phone Number'}</Label>
                    <Input placeholder="+966 50 123 4567" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking Details */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">
                  {isRTL ? 'تفاصيل الحجز' : 'Booking Details'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>{isRTL ? 'تاريخ الوصول' : 'Check-in Date'}</Label>
                    <Input type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label>{isRTL ? 'وقت الوصول' : 'Check-in Time'}</Label>
                    <Input type="time" />
                  </div>
                  <div className="space-y-2">
                    <Label>{isRTL ? 'تاريخ المغادرة' : 'Check-out Date'}</Label>
                    <Input type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label>{isRTL ? 'وقت المغادرة' : 'Check-out Time'}</Label>
                    <Input type="time" />
                  </div>
                  <div className="space-y-2">
                    <Label>{isRTL ? 'عدد الضيوف' : 'Number of Guests'}</Label>
                    <Input type="number" min="1" defaultValue="2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">
                  {isRTL ? 'طريقة الدفع' : 'Payment Method'}
                </h3>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 space-x-reverse p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <RadioGroupItem value="mada" id="mada" />
                      <Label htmlFor="mada" className="flex-1 cursor-pointer flex items-center gap-3">
                        <div className="w-12 h-8 bg-gradient-to-r from-green-600 to-green-400 rounded flex items-center justify-center text-white text-xs font-bold">
                          مدى
                        </div>
                        <span>{isRTL ? 'بطاقة مدى' : 'Mada Card'}</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <RadioGroupItem value="visa" id="visa" />
                      <Label htmlFor="visa" className="flex-1 cursor-pointer flex items-center gap-3">
                        <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                          VISA
                        </div>
                        <span>{isRTL ? 'بطاقة فيزا' : 'Visa Card'}</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <RadioGroupItem value="paypal" id="paypal" />
                      <Label htmlFor="paypal" className="flex-1 cursor-pointer flex items-center gap-3">
                        <div className="w-12 h-8 bg-blue-500 rounded flex items-center justify-center text-white text-xs font-bold">
                          PP
                        </div>
                        <span>PayPal</span>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                {/* Card Details */}
                <div className="mt-6 space-y-4 p-4 bg-gray-50 rounded-lg">
                  <div className="space-y-2">
                    <Label>{isRTL ? 'رقم البطاقة' : 'Card Number'}</Label>
                    <Input placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>{isRTL ? 'تاريخ الانتهاء' : 'Expiry Date'}</Label>
                      <Input placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label>CVV</Label>
                      <Input placeholder="123" maxLength={3} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>{isRTL ? 'اسم حامل البطاقة' : 'Cardholder Name'}</Label>
                    <Input placeholder={isRTL ? 'كما هو موضح على البطاقة' : 'As shown on card'} />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security Notice */}
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-900 mb-1">
                  {isRTL ? 'دفع آمن ومشفر' : 'Secure and Encrypted Payment'}
                </p>
                <p className="text-blue-700">
                  {isRTL 
                    ? 'جميع معلومات الدفع محمية بأعلى معايير الأمان العالمية'
                    : 'All payment information is protected with the highest global security standards'}
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4">
                  {isRTL ? 'ملخص الطلب' : 'Order Summary'}
                </h3>

                {/* Chalet Info */}
                <div className="mb-6 pb-6 border-b">
                  <h4 className="font-semibold mb-1">{isRTL ? chalet.name : chalet.nameEn}</h4>
                  <p className="text-sm text-gray-600">{isRTL ? chalet.city : chalet.cityEn}</p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      {isRTL ? 'سعر الإيجار' : 'Rental Price'}
                    </span>
                    <span className="font-semibold">{price} {isRTL ? 'ر.س' : 'SAR'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">
                      {isRTL ? 'رسوم الخدمة (10%)' : 'Service Fee (10%)'}
                    </span>
                    <span className="font-semibold">{serviceFee} {isRTL ? 'ر.س' : 'SAR'}</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="font-bold text-lg">
                      {isRTL ? 'المجموع' : 'Total'}
                    </span>
                    <span className="font-bold text-lg text-blue-600">
                      {total} {isRTL ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                </div>

                <Button className="w-full h-12 text-lg" onClick={handlePayment}>
                  <CreditCard className="w-5 h-5 mr-2" />
                  {isRTL ? 'إتمام الدفع' : 'Complete Payment'}
                </Button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  {isRTL 
                    ? 'بالمتابعة، أنت توافق على الشروط والأحكام'
                    : 'By proceeding, you agree to the terms and conditions'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
