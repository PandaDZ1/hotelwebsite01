import { useState } from 'react';
import { Users, Building2, Search, Ban, CheckCircle, XCircle, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const mockCustomers = [
  { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', phone: '+966 50 123 4567', bookings: 12, spent: 28500, joined: '2025-10-15', status: 'active' },
  { id: 2, name: 'سارة علي', email: 'sarah@example.com', phone: '+966 55 234 5678', bookings: 8, spent: 19200, joined: '2025-11-20', status: 'active' },
  { id: 3, name: 'خالد عبدالله', email: 'khaled@example.com', phone: '+966 50 345 6789', bookings: 5, spent: 12500, joined: '2025-12-10', status: 'active' },
  { id: 4, name: 'فاطمة حسن', email: 'fatima@example.com', phone: '+966 55 456 7890', bookings: 15, spent: 35000, joined: '2025-09-05', status: 'blocked' },
];

const mockOwners = [
  { id: 1, name: 'محمد الأحمد', email: 'mohammed@example.com', phone: '+966 50 111 2222', chalets: 5, revenue: 145280, joined: '2025-08-01', status: 'active' },
  { id: 2, name: 'سعد العتيبي', email: 'saad@example.com', phone: '+966 55 222 3333', chalets: 4, revenue: 98950, joined: '2025-09-15', status: 'active' },
  { id: 3, name: 'فهد المطيري', email: 'fahad@example.com', phone: '+966 50 333 4444', chalets: 3, revenue: 72140, joined: '2025-10-20', status: 'active' },
  { id: 4, name: 'عبدالله القحطاني', email: 'abdullah@example.com', phone: '+966 55 444 5555', chalets: 3, revenue: 58560, joined: '2025-11-05', status: 'blocked' },
];

export default function AdminUsers() {
  const [customers, setCustomers] = useState(mockCustomers);
  const [owners, setOwners] = useState(mockOwners);

  const toggleCustomerStatus = (id: number) => {
    setCustomers(prev =>
      prev.map(c => c.id === id ? { ...c, status: c.status === 'active' ? 'blocked' : 'active' } : c)
    );
  };

  const toggleOwnerStatus = (id: number) => {
    setOwners(prev =>
      prev.map(o => o.id === id ? { ...o, status: o.status === 'active' ? 'blocked' : 'active' } : o)
    );
  };

  const activeCustomers = customers.filter(c => c.status === 'active').length;
  const blockedCustomers = customers.filter(c => c.status === 'blocked').length;
  const activeOwners = owners.filter(o => o.status === 'active').length;
  const blockedOwners = owners.filter(o => o.status === 'blocked').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">إدارة المستخدمين</h2>
          <p className="text-gray-600">إدارة العملاء والملاك</p>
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
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{activeCustomers}</div>
            <div className="text-sm text-gray-600">عملاء نشطين</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <Ban className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{blockedCustomers}</div>
            <div className="text-sm text-gray-600">عملاء محظورين</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{activeOwners}</div>
            <div className="text-sm text-gray-600">ملاك نشطين</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{blockedOwners}</div>
            <div className="text-sm text-gray-600">ملاك محظورين</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="customers" className="space-y-6">
        <TabsList className="grid grid-cols-2 w-full max-w-md">
          <TabsTrigger value="customers">
            <Users className="w-4 h-4 ml-2" />
            العملاء
          </TabsTrigger>
          <TabsTrigger value="owners">
            <Building2 className="w-4 h-4 ml-2" />
            الملاك
          </TabsTrigger>
        </TabsList>

        {/* Customers Tab */}
        <TabsContent value="customers">
          <Card>
            <CardHeader>
              <CardTitle>قائمة العملاء</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customers.map((customer) => (
                  <div
                    key={customer.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                        {customer.name.charAt(0)}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold">{customer.name}</p>
                          {customer.status === 'active' ? (
                            <Badge className="bg-green-600">نشط</Badge>
                          ) : (
                            <Badge className="bg-red-600">محظور</Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>{customer.email} • {customer.phone}</p>
                          <p>
                            {customer.bookings} حجوزات • 
                            <span className="text-green-600 font-semibold"> {customer.spent.toLocaleString()} ر.س</span> • 
                            انضم {customer.joined}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={customer.status === 'active' ? 'text-red-600 hover:text-red-700' : 'text-green-600 hover:text-green-700'}
                        onClick={() => toggleCustomerStatus(customer.id)}
                      >
                        {customer.status === 'active' ? (
                          <>
                            <Ban className="w-4 h-4 ml-1" />
                            حظر
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4 ml-1" />
                            تفعيل
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Owners Tab */}
        <TabsContent value="owners">
          <Card>
            <CardHeader>
              <CardTitle>قائمة الملاك</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {owners.map((owner) => (
                  <div
                    key={owner.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                        {owner.name.charAt(0)}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold">{owner.name}</p>
                          {owner.status === 'active' ? (
                            <Badge className="bg-green-600">نشط</Badge>
                          ) : (
                            <Badge className="bg-red-600">محظور</Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>{owner.email} • {owner.phone}</p>
                          <p>
                            {owner.chalets} شاليهات • 
                            <span className="text-green-600 font-semibold"> {owner.revenue.toLocaleString()} ر.س</span> إيرادات • 
                            انضم {owner.joined}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={owner.status === 'active' ? 'text-red-600 hover:text-red-700' : 'text-green-600 hover:text-green-700'}
                        onClick={() => toggleOwnerStatus(owner.id)}
                      >
                        {owner.status === 'active' ? (
                          <>
                            <Ban className="w-4 h-4 ml-1" />
                            حظر
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4 ml-1" />
                            تفعيل
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
