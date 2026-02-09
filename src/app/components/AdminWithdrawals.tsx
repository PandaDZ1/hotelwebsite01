import { useState } from 'react';
import { Download, CheckCircle, XCircle, Clock, Search, Calendar, User } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

const mockWithdrawals = [
  {
    id: 1,
    owner: 'محمد الأحمد',
    amount: 5000,
    date: '2026-02-08',
    method: 'تحويل بنكي',
    iban: 'SA12 3456 7890 1234 5678 9012',
    status: 'pending',
    requestDate: '2026-02-07'
  },
  {
    id: 2,
    owner: 'سعد العتيبي',
    amount: 8500,
    date: '2026-02-06',
    method: 'تحويل بنكي',
    iban: 'SA98 7654 3210 9876 5432 1098',
    status: 'pending',
    requestDate: '2026-02-05'
  },
  {
    id: 3,
    owner: 'فهد المطيري',
    amount: 6200,
    date: '2026-02-05',
    method: 'PayPal',
    iban: 'fahad.almotairi@paypal.com',
    status: 'approved',
    requestDate: '2026-02-03'
  },
  {
    id: 4,
    owner: 'عبدالله القحطاني',
    amount: 4800,
    date: '2026-02-03',
    method: 'تحويل بنكي',
    iban: 'SA11 2222 3333 4444 5555 6666',
    status: 'rejected',
    requestDate: '2026-02-02',
    rejectionReason: 'رقم الحساب البنكي غير صحيح'
  },
];

export default function AdminWithdrawals() {
  const [withdrawals, setWithdrawals] = useState(mockWithdrawals);
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<typeof mockWithdrawals[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleApprove = (id: number) => {
    setWithdrawals(prev => 
      prev.map(w => w.id === id ? { ...w, status: 'approved' } : w)
    );
    setIsDialogOpen(false);
  };

  const handleReject = (id: number) => {
    setWithdrawals(prev => 
      prev.map(w => w.id === id ? { ...w, status: 'rejected', rejectionReason: 'تم الرفض من قبل الأدمن' } : w)
    );
    setIsDialogOpen(false);
  };

  const pendingCount = withdrawals.filter(w => w.status === 'pending').length;
  const approvedCount = withdrawals.filter(w => w.status === 'approved').length;
  const rejectedCount = withdrawals.filter(w => w.status === 'rejected').length;
  const totalPending = withdrawals.filter(w => w.status === 'pending').reduce((sum, w) => sum + w.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">إدارة طلبات السحب</h2>
          <p className="text-gray-600">مراجعة والموافقة على طلبات السحب</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
            <Input placeholder="بحث..." className="pr-10 w-64" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{pendingCount}</div>
            <div className="text-sm text-gray-600">طلبات قيد الانتظار</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Download className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{totalPending.toLocaleString()} ر.س</div>
            <div className="text-sm text-gray-600">مبالغ قيد الانتظار</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{approvedCount}</div>
            <div className="text-sm text-gray-600">طلبات مقبولة</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{rejectedCount}</div>
            <div className="text-sm text-gray-600">طلبات مرفوضة</div>
          </CardContent>
        </Card>
      </div>

      {/* Withdrawals List */}
      <Card>
        <CardHeader>
          <CardTitle>طلبات السحب</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {withdrawals.map((withdrawal) => (
              <div 
                key={withdrawal.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    withdrawal.status === 'pending' ? 'bg-yellow-100' :
                    withdrawal.status === 'approved' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {withdrawal.status === 'pending' && <Clock className="w-6 h-6 text-yellow-600" />}
                    {withdrawal.status === 'approved' && <CheckCircle className="w-6 h-6 text-green-600" />}
                    {withdrawal.status === 'rejected' && <XCircle className="w-6 h-6 text-red-600" />}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <User className="w-4 h-4 text-gray-400" />
                      <p className="font-semibold">{withdrawal.owner}</p>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{withdrawal.requestDate}</span>
                      </div>
                      <span>•</span>
                      <span>{withdrawal.method}</span>
                      <span>•</span>
                      <span className="font-mono text-xs">{withdrawal.iban}</span>
                    </div>
                    {withdrawal.status === 'rejected' && withdrawal.rejectionReason && (
                      <p className="text-sm text-red-600 mt-1">
                        السبب: {withdrawal.rejectionReason}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold text-xl">{withdrawal.amount.toLocaleString()} ر.س</p>
                    {withdrawal.status === 'pending' && (
                      <Badge className="bg-yellow-600 mt-1">قيد المراجعة</Badge>
                    )}
                    {withdrawal.status === 'approved' && (
                      <Badge className="bg-green-600 mt-1">تم القبول</Badge>
                    )}
                    {withdrawal.status === 'rejected' && (
                      <Badge className="bg-red-600 mt-1">مرفوض</Badge>
                    )}
                  </div>

                  {withdrawal.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button 
                        size="sm"
                        onClick={() => {
                          setSelectedWithdrawal(withdrawal);
                          setIsDialogOpen(true);
                        }}
                      >
                        مراجعة
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Review Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle>مراجعة طلب السحب</DialogTitle>
          </DialogHeader>
          {selectedWithdrawal && (
            <div className="space-y-4 mt-4">
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">المالك:</span>
                  <span className="font-semibold">{selectedWithdrawal.owner}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">المبلغ:</span>
                  <span className="font-bold text-lg">{selectedWithdrawal.amount.toLocaleString()} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">طريقة السحب:</span>
                  <span className="font-semibold">{selectedWithdrawal.method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الحساب البنكي:</span>
                  <span className="font-mono text-sm">{selectedWithdrawal.iban}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">تاريخ الطلب:</span>
                  <span>{selectedWithdrawal.requestDate}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-4">
                  تأكد من صحة المعلومات قبل الموافقة على الطلب
                </p>
                <div className="flex gap-3">
                  <Button 
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => handleApprove(selectedWithdrawal.id)}
                  >
                    <CheckCircle className="w-4 h-4 ml-2" />
                    قبول
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 border-red-600 text-red-600 hover:bg-red-50"
                    onClick={() => handleReject(selectedWithdrawal.id)}
                  >
                    <XCircle className="w-4 h-4 ml-2" />
                    رفض
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
