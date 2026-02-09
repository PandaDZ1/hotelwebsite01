import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Shield, Users, Building2, DollarSign, TrendingUp, Calendar, MessageSquare, CheckCircle, XCircle, Search, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import AdminWithdrawals from './AdminWithdrawals';
import AdminWhatsApp from './AdminWhatsApp';
import AdminUsers from './AdminUsers';

const revenueData = [
  { month: 'يناير', revenue: 125000, bookings: 342 },
  { month: 'فبراير', revenue: 145000, bookings: 389 },
  { month: 'مارس', revenue: 132000, bookings: 356 },
  { month: 'أبريل', revenue: 168000, bookings: 423 },
  { month: 'مايو', revenue: 189000, bookings: 478 },
  { month: 'يونيو', revenue: 210000, bookings: 534 },
];

const categoryData = [
  { name: 'الرياض', value: 35, color: '#3B82F6' },
  { name: 'جدة', value: 28, color: '#10B981' },
  { name: 'الدمام', value: 18, color: '#F59E0B' },
  { name: 'أبها', value: 12, color: '#8B5CF6' },
  { name: 'أخرى', value: 7, color: '#6B7280' },
];

export default function AdminDashboard() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const stats = [
    { 
      label: 'إجمالي الإيرادات', 
      value: '1,245,680 ر.س', 
      change: '+12.5%',
      icon: DollarSign, 
      color: 'bg-green-100 text-green-600',
      trend: 'up'
    },
    { 
      label: 'العملاء المسجلين', 
      value: '8,547', 
      change: '+23.1%',
      icon: Users, 
      color: 'bg-blue-100 text-blue-600',
      trend: 'up'
    },
    { 
      label: 'الملاك النشطين', 
      value: '523', 
      change: '+8.3%',
      icon: Building2, 
      color: 'bg-purple-100 text-purple-600',
      trend: 'up'
    },
    { 
      label: 'إجمالي الحجوزات', 
      value: '2,522', 
      change: '+15.7%',
      icon: Calendar, 
      color: 'bg-orange-100 text-orange-600',
      trend: 'up'
    },
  ];

  const topOwners = [
    { id: 1, name: 'محمد الأحمد', chalets: 5, revenue: 45280, bookings: 127 },
    { id: 2, name: 'سعد العتيبي', chalets: 4, revenue: 38950, bookings: 104 },
    { id: 3, name: 'فهد المطيري', chalets: 3, revenue: 32140, bookings: 89 },
    { id: 4, name: 'عبدالله القحطاني', chalets: 3, revenue: 28560, bookings: 76 },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-900 to-gray-800 text-white border-b shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-400 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">لوحة تحكم الأدمن</h1>
                <p className="text-xs text-gray-300">إدارة المنصة بالكامل</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-700 rounded-lg">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">
                  أ
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-sm font-semibold">أحمد المدير</p>
                  <p className="text-xs text-gray-300">مدير النظام</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6">
          {/* Navigation Tabs */}
          <TabsList className="grid grid-cols-5 w-full max-w-3xl">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden md:inline">التحليلات</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden md:inline">المستخدمين</span>
            </TabsTrigger>
            <TabsTrigger value="withdrawals" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              <span className="hidden md:inline">السحوبات</span>
            </TabsTrigger>
            <TabsTrigger value="whatsapp" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              <span className="hidden md:inline">واتساب</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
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
                        <Badge className="bg-green-100 text-green-700">
                          {stat.change}
                        </Badge>
                      </div>
                      <div className="text-3xl font-bold mb-1">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>الإيرادات الشهرية</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#3B82F6" 
                        strokeWidth={2}
                        name="الإيرادات"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Bookings Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>عدد الحجوزات الشهرية</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="bookings" fill="#10B981" name="الحجوزات" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* City Distribution & Top Owners */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* City Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>توزيع الشاليهات حسب المدينة</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Top Owners */}
              <Card>
                <CardHeader>
                  <CardTitle>أكثر الملاك نشاطاً</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topOwners.map((owner, index) => (
                      <div key={owner.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-semibold">{owner.name}</p>
                            <p className="text-sm text-gray-600">
                              {owner.chalets} شاليه • {owner.bookings} حجز
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">
                            {owner.revenue.toLocaleString()} ر.س
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>النشاط الأخير</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                    <div className="flex-1">
                      <p className="font-semibold">حجز جديد</p>
                      <p className="text-sm text-gray-600">أحمد محمد حجز شاليه الريف الفاخر</p>
                    </div>
                    <span className="text-sm text-gray-500">منذ 5 دقائق</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div className="flex-1">
                      <p className="font-semibold">مالك جديد</p>
                      <p className="text-sm text-gray-600">سعد العتيبي انضم للمنصة</p>
                    </div>
                    <span className="text-sm text-gray-500">منذ 15 دقيقة</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-purple-50 rounded-lg">
                    <Building2 className="w-5 h-5 text-purple-600" />
                    <div className="flex-1">
                      <p className="font-semibold">شالية جديد</p>
                      <p className="text-sm text-gray-600">تم إضافة منتجع الواحة إلى المنصة</p>
                    </div>
                    <span className="text-sm text-gray-500">منذ 30 دقيقة</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Management Tab */}
          <TabsContent value="users">
            <AdminUsers />
          </TabsContent>

          {/* Withdrawals Tab */}
          <TabsContent value="withdrawals">
            <AdminWithdrawals />
          </TabsContent>

          {/* WhatsApp Tab */}
          <TabsContent value="whatsapp">
            <AdminWhatsApp />
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات النظام</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-4">العمولة والرسوم</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">نسبة عمولة المنصة (%)</label>
                      <Input type="number" defaultValue="10" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">الحد الأدنى للسحب (ر.س)</label>
                      <Input type="number" defaultValue="500" className="mt-1" />
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h4 className="font-semibold mb-4">إعدادات الإشعارات</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span>إشعارات الحجوزات الجديدة</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span>إشعارات طلبات السحب</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span>إشعارات المستخدمين الجدد</span>
                    </label>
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
