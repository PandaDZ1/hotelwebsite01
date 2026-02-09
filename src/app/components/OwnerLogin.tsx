import { useState } from 'react';
import { Building2, Mail, Lock, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface OwnerLoginProps {
  onLogin: () => void;
}

export default function OwnerLogin({ onLogin }: OwnerLoginProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const benefits = [
    'إدارة شاليهاتك بسهولة من مكان واحد',
    'متابعة الحجوزات والإيرادات لحظياً',
    'سحب أرباحك بأمان وسرعة',
    'التواصل مع عملائك ومعرفة تقييماتهم',
    'تحكم كامل في الأسعار والتوفر',
    'دعم فني متاح 24/7'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50" dir="rtl">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-purple-400 rounded-lg flex items-center justify-center">
              <Building2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">منصة الملاك</h1>
          <p className="text-gray-600">ابدأ في تحقيق الأرباح من شاليهاتك اليوم</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Login/Register Form */}
          <div>
            <Card>
              <CardContent className="p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-2">
                    {isSignUp ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}
                  </h2>
                  <p className="text-gray-600">
                    {isSignUp 
                      ? 'املأ البيانات أدناه للبدء في تأجير شاليهاتك'
                      : 'مرحباً بعودتك! سجل دخولك للمتابعة'}
                  </p>
                </div>

                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                  {isSignUp && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>الاسم الأول</Label>
                          <Input placeholder="أحمد" required />
                        </div>
                        <div className="space-y-2">
                          <Label>اسم العائلة</Label>
                          <Input placeholder="محمد" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>رقم الجوال</Label>
                        <Input placeholder="+966 50 123 4567" required />
                      </div>
                      <div className="space-y-2">
                        <Label>رقم الهوية الوطنية</Label>
                        <Input placeholder="1234567890" required />
                      </div>
                    </>
                  )}

                  <div className="space-y-2">
                    <Label>البريد الإلكتروني</Label>
                    <div className="relative">
                      <Mail className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                      <Input 
                        type="email" 
                        placeholder="example@email.com" 
                        className="pr-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>كلمة المرور</Label>
                    <div className="relative">
                      <Lock className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                      <Input 
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••" 
                        className="pr-10 pl-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-3 top-3 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {isSignUp && (
                    <div className="space-y-2">
                      <Label>تأكيد كلمة المرور</Label>
                      <div className="relative">
                        <Lock className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                        <Input 
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••" 
                          className="pr-10"
                          required
                        />
                      </div>
                    </div>
                  )}

                  {!isSignUp && (
                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded" />
                        <span>تذكرني</span>
                      </label>
                      <a href="#" className="text-purple-600 hover:underline">نسيت كلمة المرور؟</a>
                    </div>
                  )}

                  {isSignUp && (
                    <div className="flex items-start gap-2 text-sm">
                      <input type="checkbox" className="mt-1 rounded" required />
                      <span className="text-gray-600">
                        أوافق على <a href="#" className="text-purple-600 hover:underline">الشروط والأحكام</a> و
                        <a href="#" className="text-purple-600 hover:underline"> سياسة الخصوصية</a>
                      </span>
                    </div>
                  )}

                  <Button type="submit" className="w-full h-12 text-lg">
                    {isSignUp ? 'إنشاء الحساب' : 'تسجيل الدخول'}
                  </Button>
                </form>

                <div className="mt-6 text-center text-sm">
                  <span className="text-gray-600">
                    {isSignUp ? 'لديك حساب بالفعل؟' : 'ليس لديك حساب؟'}
                  </span>
                  {' '}
                  <button
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="text-purple-600 font-semibold hover:underline"
                  >
                    {isSignUp ? 'تسجيل الدخول' : 'سجل الآن'}
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Benefits Section */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-purple-600 to-purple-500 text-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">لماذا تنضم إلينا؟</h3>
                <p className="text-purple-100 mb-6">
                  انضم إلى أكبر منصة لتأجير الشاليهات في المملكة العربية السعودية
                </p>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-purple-200 flex-shrink-0 mt-0.5" />
                      <p className="text-purple-50">{benefit}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center">
                <div className="mb-4">
                  <div className="text-4xl font-bold text-purple-600 mb-2">+500</div>
                  <p className="text-gray-600">مالك نشط على المنصة</p>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">45K+</div>
                    <p className="text-sm text-gray-600">حجز شهرياً</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">98%</div>
                    <p className="text-sm text-gray-600">نسبة الرضا</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
