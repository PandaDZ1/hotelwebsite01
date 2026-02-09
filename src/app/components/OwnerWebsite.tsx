import { useState } from 'react';
import { Building2, Plus, DollarSign, Calendar, Settings, LogOut, Bell, TrendingUp, Users, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import OwnerLogin from './OwnerLogin';
import ManageChalets from './ManageChalets';
import OwnerWallet from './OwnerWallet';

export default function OwnerWebsite() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentTab, setCurrentTab] = useState('dashboard');

  if (!isLoggedIn) {
    return <OwnerLogin onLogin={() => setIsLoggedIn(true)} />;
  }

  const stats = [
    { label: 'إجمالي الحجوزات', labelEn: 'Total Bookings', value: '127', icon: Calendar, color: 'bg-blue-100 text-blue-600' },
    { label: 'الإيرادات الكلية', labelEn: 'Total Revenue', value: '45,280 ر.س', icon: DollarSign, color: 'bg-green-100 text-green-600' },
    { label: 'متوسط التقييم', labelEn: 'Avg Rating', value: '4.8', icon: Star, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'الشاليهات النشطة', labelEn: 'Active Chalets', value: '3', icon: Building2, color: 'bg-purple-100 text-purple-600' },
  ];

  const recentBookings = [
    { id: 1, guest: 'أحمد محمد', chalet: 'شاليه الريف الفاخر', date: '2026-02-15', amount: 2500, status: 'confirmed' },
    { id: 2, guest: 'سارة علي', chalet: 'منتجع المسبح الحديث', date: '2026-02-18', amount: 3000, status: 'confirmed' },
    { id: 3, guest: 'خالد عبدالله', chalet: 'شاليه الريف الفاخر', date: '2026-02-20', amount: 2500, status: 'pending' },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-400 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">لوحة تحكم الملاك</h1>
                <p className="text-xs text-gray-500">إدارة شاليهاتك بسهولة</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  م
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-sm font-semibold">محمد الأحمد</p>
                  <p className="text-xs text-gray-500">مالك</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsLoggedIn(false)}>
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6">
          {/* Navigation Tabs */}
          <TabsList className="grid grid-cols-4 w-full max-w-2xl">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden md:inline">لوحة المعلومات</span>
            </TabsTrigger>
            <TabsTrigger value="chalets" className="flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              <span className="hidden md:inline">إدارة الوحدات</span>
            </TabsTrigger>
            <TabsTrigger value="wallet" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              <span className="hidden md:inline">المحفظة</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              <span className="hidden md:inline">الإعدادات</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="w-6 h-6" />
                        </div>
                      </div>
                      <div className="text-3xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Recent Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>الحجوزات الأخيرة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-semibold">{booking.guest}</p>
                          <p className="text-sm text-gray-600">{booking.chalet}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{booking.amount} ر.س</p>
                        <p className="text-sm text-gray-600">{booking.date}</p>
                      </div>
                      <div>
                        {booking.status === 'confirmed' ? (
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                            مؤكد
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
                            قيد الانتظار
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setCurrentTab('chalets')}>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Plus className="w-7 h-7 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">إضافة شالية جديد</h4>
                    <p className="text-sm text-gray-600">أضف وحدة سكنية جديدة للمنصة</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setCurrentTab('wallet')}>
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-7 h-7 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">طلب سحب</h4>
                    <p className="text-sm text-gray-600">اسحب أرباحك إلى حسابك البنكي</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Chalets Management Tab */}
          <TabsContent value="chalets">
            <ManageChalets />
          </TabsContent>

          {/* Wallet Tab */}
          <TabsContent value="wallet">
            <OwnerWallet />
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>الإعدادات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-4">معلومات الحساب</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">الاسم الكامل</label>
                      <input 
                        type="text" 
                        className="mt-1 w-full px-4 py-2 border rounded-lg" 
                        defaultValue="محمد الأحمد"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">البريد الإلكتروني</label>
                      <input 
                        type="email" 
                        className="mt-1 w-full px-4 py-2 border rounded-lg" 
                        defaultValue="mohammed@example.com"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">رقم الجوال</label>
                      <input 
                        type="tel" 
                        className="mt-1 w-full px-4 py-2 border rounded-lg" 
                        defaultValue="+966 50 123 4567"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">رقم الهوية الوطنية</label>
                      <input 
                        type="text" 
                        className="mt-1 w-full px-4 py-2 border rounded-lg" 
                        defaultValue="1234567890"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h4 className="font-semibold mb-4">معلومات البنك</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">اسم البنك</label>
                      <input 
                        type="text" 
                        className="mt-1 w-full px-4 py-2 border rounded-lg" 
                        placeholder="البنك الأهلي السعودي"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">رقم الحساب البنكي (IBAN)</label>
                      <input 
                        type="text" 
                        className="mt-1 w-full px-4 py-2 border rounded-lg" 
                        placeholder="SA00 0000 0000 0000 0000 0000"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <Button className="w-full md:w-auto">حفظ التغييرات</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
