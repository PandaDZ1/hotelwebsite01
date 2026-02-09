import { useState } from 'react';
import { Plus, Edit, Trash2, Eye, MapPin, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

const mockChalets = [
  {
    id: 1,
    name: 'شاليه الريف الفاخر',
    city: 'الرياض',
    image: 'https://images.unsplash.com/photo-1544592732-4ef6a2617ab5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjaGFsZXQlMjB2aWxsYXxlbnwxfHx8fDE3NzA2NjI5Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 250,
    pricePerDay: 2500,
    rating: 4.8,
    reviews: 127,
    bookings: 45,
    status: 'active'
  },
  {
    id: 2,
    name: 'منتجع المسبح الحديث',
    city: 'جدة',
    image: 'https://images.unsplash.com/photo-1766302524641-0961724b1781?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZXNvcnQlMjBwb29sfGVufDF8fHx8MTc3MDY2Mjk3OXww&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 300,
    pricePerDay: 3000,
    rating: 4.9,
    reviews: 89,
    bookings: 38,
    status: 'active'
  },
  {
    id: 3,
    name: 'شاليه الجبل الهادئ',
    city: 'أبها',
    image: 'https://images.unsplash.com/photo-1632930051187-e73977ae0898?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGNoYWxldCUyMGludGVyaW9yfGVufDF8fHx8MTc3MDY2Mjk4MHww&ixlib=rb-4.1.0&q=80&w=1080',
    pricePerHour: 200,
    pricePerDay: 2000,
    rating: 4.9,
    reviews: 93,
    bookings: 44,
    status: 'inactive'
  }
];

export default function ManageChalets() {
  const [chalets] = useState(mockChalets);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">إدارة الشاليهات</h2>
          <p className="text-gray-600">إدارة وحداتك السكنية والأسعار</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 ml-2" />
              إضافة شالية جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
            <DialogHeader>
              <DialogTitle>إضافة شالية جديد</DialogTitle>
            </DialogHeader>
            <form className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>اسم الشالية</Label>
                  <Input placeholder="شاليه الريف الفاخر" />
                </div>
                <div className="space-y-2">
                  <Label>المدينة</Label>
                  <Input placeholder="الرياض" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>الوصف</Label>
                <Textarea 
                  placeholder="وصف تفصيلي للشالية والمرافق المتوفرة..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>عدد الغرف</Label>
                  <Input type="number" placeholder="4" />
                </div>
                <div className="space-y-2">
                  <Label>السعة</Label>
                  <Input type="number" placeholder="10" />
                </div>
                <div className="space-y-2">
                  <Label>عدد الحمامات</Label>
                  <Input type="number" placeholder="3" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>السعر بالساعة (ر.س)</Label>
                  <Input type="number" placeholder="250" />
                </div>
                <div className="space-y-2">
                  <Label>السعر باليوم (ر.س)</Label>
                  <Input type="number" placeholder="2500" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>المرافق</Label>
                <div className="grid grid-cols-2 gap-3">
                  {['واي فاي', 'موقف سيارات', 'مسبح', 'مطبخ', 'تكييف', 'صالة عائلية'].map((facility) => (
                    <label key={facility} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">{facility}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>صور الشالية</Label>
                <div className="border-2 border-dashed rounded-lg p-8 text-center">
                  <p className="text-gray-500">اضغط أو اسحب الصور هنا</p>
                  <p className="text-sm text-gray-400 mt-1">JPG, PNG (حد أقصى 5 صور)</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>الموقع (خريطة)</Label>
                <div className="border rounded-lg p-8 bg-gray-50 text-center">
                  <MapPin className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-500">حدد موقع الشالية على الخريطة</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">إضافة الشالية</Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Chalets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {chalets.map((chalet) => (
          <Card key={chalet.id} className="overflow-hidden">
            <div className="relative h-48">
              <img 
                src={chalet.image} 
                alt={chalet.name}
                className="w-full h-full object-cover"
              />
              <Badge 
                className={`absolute top-3 right-3 ${
                  chalet.status === 'active' 
                    ? 'bg-green-600' 
                    : 'bg-gray-600'
                }`}
              >
                {chalet.status === 'active' ? 'نشط' : 'غير نشط'}
              </Badge>
            </div>
            <CardContent className="p-4">
              <h4 className="font-bold text-lg mb-2">{chalet.name}</h4>
              <div className="flex items-center gap-2 text-gray-600 text-sm mb-3">
                <MapPin className="w-4 h-4" />
                <span>{chalet.city}</span>
              </div>
              
              <div className="flex items-center gap-1 mb-3">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{chalet.rating}</span>
                <span className="text-gray-500 text-sm">({chalet.reviews} تقييم)</span>
              </div>

              <div className="flex justify-between items-center mb-4 text-sm">
                <div>
                  <span className="text-gray-600">السعر/ساعة:</span>
                  <p className="font-bold text-blue-600">{chalet.pricePerHour} ر.س</p>
                </div>
                <div>
                  <span className="text-gray-600">السعر/يوم:</span>
                  <p className="font-bold text-blue-600">{chalet.pricePerDay} ر.س</p>
                </div>
              </div>

              <div className="bg-gray-50 p-2 rounded mb-4 text-center">
                <span className="text-sm text-gray-600">إجمالي الحجوزات: </span>
                <span className="font-bold">{chalet.bookings}</span>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="w-4 h-4 ml-1" />
                  عرض
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="w-4 h-4 ml-1" />
                  تعديل
                </Button>
                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pricing Settings */}
      <Card>
        <CardHeader>
          <CardTitle>إدارة الأسعار</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-gray-600">
              يمكنك تعديل الأسعار للمواسم والعطلات الرسمية
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h4 className="font-semibold mb-2">سعر الموسم العادي</h4>
                <p className="text-sm text-gray-600 mb-3">الأسعار العادية طوال العام</p>
                <Button variant="outline" size="sm">تعديل الأسعار</Button>
              </div>
              
              <div className="p-4 border rounded-lg bg-orange-50">
                <h4 className="font-semibold mb-2">سعر موسم الذروة</h4>
                <p className="text-sm text-gray-600 mb-3">الأسعار أثناء العطلات والمواسم</p>
                <Button variant="outline" size="sm">تعديل الأسعار</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
