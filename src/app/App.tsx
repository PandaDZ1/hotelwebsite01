import { useState } from 'react';
import CustomerWebsite from './components/CustomerWebsite';
import OwnerWebsite from './components/OwnerWebsite';
import AdminDashboard from './components/AdminDashboard';
import { Button } from './components/ui/button';

type ViewMode = 'customer' | 'owner' | 'admin';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('customer');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Demo Switcher - للتنقل بين الواجهات */}
      <div className="fixed top-20 right-4 z-50 bg-white rounded-lg shadow-lg p-4 border-2 border-blue-500">
        <p className="text-xs mb-2 text-gray-600">التبديل بين الواجهات (للعرض فقط):</p>
        <div className="flex gap-2">
          <Button
            onClick={() => setViewMode('customer')}
            variant={viewMode === 'customer' ? 'default' : 'outline'}
            size="sm"
          >
            العملاء
          </Button>
          <Button
            onClick={() => setViewMode('owner')}
            variant={viewMode === 'owner' ? 'default' : 'outline'}
            size="sm"
          >
            الملاك
          </Button>
          <Button
            onClick={() => setViewMode('admin')}
            variant={viewMode === 'admin' ? 'default' : 'outline'}
            size="sm"
          >
            الأدمن
          </Button>
        </div>
      </div>

      {/* Render the appropriate view */}
      {viewMode === 'customer' && <CustomerWebsite />}
      {viewMode === 'owner' && <OwnerWebsite />}
      {viewMode === 'admin' && <AdminDashboard />}
    </div>
  );
}
