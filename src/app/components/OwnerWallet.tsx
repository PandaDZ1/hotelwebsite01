import { useState } from 'react';
import { DollarSign, Download, TrendingUp, Calendar, CheckCircle, Clock, X } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';

const mockTransactions = [
  { id: 1, date: '2026-02-05', type: 'حجز', chalet: 'شاليه الريف الفاخر', amount: 2500, status: 'completed', guest: 'أحمد محمد' },
  { id: 2, date: '2026-02-08', type: 'سحب', chalet: '-', amount: -5000, status: 'completed', guest: '-' },
  { id: 3, date: '2026-02-10', type: 'حجز', chalet: 'منتجع المسبح الحديث', amount: 3000, status: 'completed', guest: 'سارة علي' },
  { id: 4, date: '2026-02-12', type: 'حجز', chalet: 'شاليه الريف الفاخر', amount: 2500, status: 'pending', guest: 'خالد عبدالله' },
  { id: 5, date: '2026-02-14', type: 'حجز', chalet: 'شاليه الجبل الهادئ', amount: 2000, status: 'completed', guest: 'فاطمة حسن' },
];

const mockWithdrawals = [
  { id: 1, date: '2026-02-08', amount: 5000, status: 'completed', method: 'تحويل بنكي' },
  { id: 2, date: '2026-01-28', amount: 8500, status: 'completed', method: 'تحويل بنكي' },
  { id: 3, date: '2026-01-15', amount: 6200, status: 'completed', method: 'PayPal' },
];

export default function OwnerWallet() {
  const [isWithdrawDialogOpen, setIsWithdrawDialogOpen] = useState(false);

  const totalBalance = 15280;
  const availableBalance = 12780;
  const pendingBalance = 2500;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">المحفظة المالية</h2>
        <p className="text-gray-600">إدارة أرباحك وطلبات السحب</p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{totalBalance.toLocaleString()} ر.س</div>
            <div className="text-sm text-gray-600">الرصيد الإجمالي</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1 text-green-600">
              {availableBalance.toLocaleString()} ر.س
            </div>
            <div className="text-sm text-gray-600">الرصيد القابل للسحب</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1 text-yellow-600">
              {pendingBalance.toLocaleString()} ر.س
            </div>
            <div className="text-sm text-gray-600">رصيد قيد الانتظار</div>
          </CardContent>
        </Card>
      </div>

      {/* Withdraw Button */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg mb-1">اسحب أرباحك</h3>
              <p className="text-sm text-gray-600">
                يمكنك سحب {availableBalance.toLocaleString()} ر.س الآن
              </p>
            </div>
            <Dialog open={isWithdrawDialogOpen} onOpenChange={setIsWithdrawDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg">
                  <Download className="w-5 h-5 ml-2" />
                  طلب سحب
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md" dir="rtl">
                <DialogHeader>
                  <DialogTitle>طلب سحب جديد</DialogTitle>
                </DialogHeader>
                <form className="space-y-4 mt-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">الرصيد المتاح للسحب</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {availableBalance.toLocaleString()} ر.س
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>المبلغ المراد سحبه (ر.س)</Label>
                    <Input 
                      type="number" 
                      placeholder="5000"
                      max={availableBalance}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>طريقة السحب</Label>
                    <select className="w-full px-4 py-2 border rounded-lg">
                      <option>تحويل بنكي (IBAN)</option>
                      <option>PayPal</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label>رقم الحساب البنكي (IBAN)</Label>
                    <Input placeholder="SA00 0000 0000 0000 0000 0000" />
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg text-sm">
                    <p className="text-gray-600">
                      <strong>ملاحظة:</strong> سيتم مراجعة الطلب خلال 1-3 أيام عمل. 
                      سيتم تحويل المبلغ إلى حسابك البنكي بعد الموافقة.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="flex-1">
                      إرسال الطلب
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setIsWithdrawDialogOpen(false)}
                    >
                      إلغاء
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle>سجل العمليات المالية</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTransactions.map((transaction) => (
              <div 
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    transaction.type === 'حجز' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'حجز' ? (
                      <TrendingUp className={`w-5 h-5 ${
                        transaction.type === 'حجز' ? 'text-green-600' : 'text-red-600'
                      }`} />
                    ) : (
                      <Download className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">
                      {transaction.type === 'حجز' ? transaction.chalet : 'طلب سحب'}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-3 h-3" />
                      <span>{transaction.date}</span>
                      {transaction.guest !== '-' && (
                        <>
                          <span>•</span>
                          <span>{transaction.guest}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold text-lg ${
                    transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}{transaction.amount.toLocaleString()} ر.س
                  </p>
                  {transaction.status === 'completed' ? (
                    <Badge className="bg-green-600">مكتمل</Badge>
                  ) : (
                    <Badge className="bg-yellow-600">قيد الانتظار</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Withdrawal History */}
      <Card>
        <CardHeader>
          <CardTitle>سجل طلبات السحب</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockWithdrawals.map((withdrawal) => (
              <div 
                key={withdrawal.id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Download className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold">{withdrawal.method}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-3 h-3" />
                      <span>{withdrawal.date}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">
                    {withdrawal.amount.toLocaleString()} ر.س
                  </p>
                  <Badge className="bg-green-600">
                    <CheckCircle className="w-3 h-3 ml-1" />
                    تم التحويل
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
