import { useState } from 'react';
import { MessageSquare, Send, Users, CheckCircle, Clock, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';

const campaigns = [
  {
    id: 1,
    title: 'عرض نهاية الأسبوع',
    message: 'عروض خاصة على جميع الشاليهات! خصم 20% على الحجوزات هذا الأسبوع.',
    recipients: 8547,
    sent: '2026-02-08',
    status: 'sent'
  },
  {
    id: 2,
    title: 'شاليهات جديدة',
    message: 'اكتشف شاليهات جديدة في الرياض وجدة! احجز الآن واستمتع بتجربة فريدة.',
    recipients: 8547,
    sent: '2026-02-05',
    status: 'sent'
  },
  {
    id: 3,
    title: 'تذكير بالحجز',
    message: 'لا تنسى! حجزك غداً في شاليه الريف الفاخر. نتمنى لك إقامة سعيدة.',
    recipients: 234,
    sent: '2026-02-09',
    status: 'scheduled'
  },
];

export default function AdminWhatsApp() {
  const [message, setMessage] = useState('');
  const [title, setTitle] = useState('');

  const handleSend = () => {
    // Simulate sending
    alert('تم إرسال الرسالة بنجاح!');
    setMessage('');
    setTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">نظام WhatsApp للتسويق</h2>
        <p className="text-gray-600">إرسال رسائل جماعية للعملاء المسجلين</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">8,547</div>
            <div className="text-sm text-gray-600">إجمالي المشتركين</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">15</div>
            <div className="text-sm text-gray-600">رسائل مرسلة هذا الشهر</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">95.2%</div>
            <div className="text-sm text-gray-600">نسبة التوصيل</div>
          </CardContent>
        </Card>
      </div>

      {/* New Message */}
      <Card>
        <CardHeader>
          <CardTitle>إنشاء رسالة جديدة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">عنوان الحملة</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: عرض نهاية الأسبوع"
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">نص الرسالة</label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اكتب رسالتك هنا..."
              rows={6}
            />
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">
                {message.length} / 500 حرف
              </span>
              <span className="text-gray-500">
                سيتم إرسالها إلى 8,547 عميل
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">المستهدفون</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <label className="flex items-center gap-2 cursor-pointer p-3 border rounded-lg hover:bg-gray-50">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">جميع العملاء</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-3 border rounded-lg hover:bg-gray-50">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">عملاء نشطين</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-3 border rounded-lg hover:bg-gray-50">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">عملاء جدد</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-3 border rounded-lg hover:bg-gray-50">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">VIP</span>
              </label>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-900 mb-1">معاينة الرسالة</p>
                <div className="bg-white p-3 rounded-lg border">
                  <p className="text-gray-700">{message || 'اكتب رسالتك لمعاينتها هنا...'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleSend} className="flex-1 md:flex-initial">
              <Send className="w-4 h-4 ml-2" />
              إرسال الآن
            </Button>
            <Button variant="outline" className="flex-1 md:flex-initial">
              <Clock className="w-4 h-4 ml-2" />
              جدولة الإرسال
            </Button>
            <Button variant="outline" className="flex-1 md:flex-initial">
              <FileText className="w-4 h-4 ml-2" />
              حفظ كمسودة
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Campaign History */}
      <Card>
        <CardHeader>
          <CardTitle>سجل الحملات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {campaigns.map((campaign) => (
              <div 
                key={campaign.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    campaign.status === 'sent' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    {campaign.status === 'sent' ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : (
                      <Clock className="w-6 h-6 text-yellow-600" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <p className="font-semibold mb-1">{campaign.title}</p>
                    <p className="text-sm text-gray-600 mb-2">{campaign.message}</p>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <span>{campaign.recipients.toLocaleString()} مستلم</span>
                      <span>•</span>
                      <span>{campaign.sent}</span>
                    </div>
                  </div>
                </div>

                <div>
                  {campaign.status === 'sent' ? (
                    <Badge className="bg-green-600">تم الإرسال</Badge>
                  ) : (
                    <Badge className="bg-yellow-600">مجدول</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Templates */}
      <Card>
        <CardHeader>
          <CardTitle>قوالب الرسائل</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <h4 className="font-semibold mb-2">🎉 عرض خاص</h4>
              <p className="text-sm text-gray-600 mb-3">
                عروض خاصة على جميع الشاليهات! خصم 20% على الحجوزات هذا الأسبوع.
              </p>
              <Button variant="outline" size="sm">استخدام القالب</Button>
            </div>

            <div className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <h4 className="font-semibold mb-2">🏡 شاليهات جديدة</h4>
              <p className="text-sm text-gray-600 mb-3">
                اكتشف شاليهات جديدة في مدينتك! احجز الآن واستمتع بتجربة فريدة.
              </p>
              <Button variant="outline" size="sm">استخدام القالب</Button>
            </div>

            <div className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <h4 className="font-semibold mb-2">⏰ تذكير بالحجز</h4>
              <p className="text-sm text-gray-600 mb-3">
                لا تنسى! حجزك غداً في [اسم الشالية]. نتمنى لك إقامة سعيدة.
              </p>
              <Button variant="outline" size="sm">استخدام القالب</Button>
            </div>

            <div className="p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <h4 className="font-semibold mb-2">⭐ طلب تقييم</h4>
              <p className="text-sm text-gray-600 mb-3">
                نأمل أن تكون قد استمتعت بإقامتك! شاركنا تجربتك وقيّم الشالية.
              </p>
              <Button variant="outline" size="sm">استخدام القالب</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
