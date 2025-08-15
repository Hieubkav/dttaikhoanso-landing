'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check authentication
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    } else {
      router.push('/dashboard/login');
    }
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    router.push('/dashboard/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-foreground/70">Đang tải...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  // Mock data
  const stats = {
    totalOrders: 156,
    totalRevenue: 45600000,
    totalProducts: 6,
    totalCustomers: 142
  };

  const recentOrders = [
    { id: '001', customer: 'Nguyễn Văn A', product: 'ChatGPT Plus', amount: 299000, status: 'completed', date: '2024-08-15' },
    { id: '002', customer: 'Trần Thị B', product: 'Canva Pro', amount: 199000, status: 'pending', date: '2024-08-15' },
    { id: '003', customer: 'Lê Văn C', product: 'All-in-One Combo', amount: 999000, status: 'completed', date: '2024-08-14' },
    { id: '004', customer: 'Phạm Thị D', product: 'CapCut Pro', amount: 149000, status: 'completed', date: '2024-08-14' },
    { id: '005', customer: 'Hoàng Văn E', product: 'Grok Premium', amount: 399000, status: 'pending', date: '2024-08-14' },
  ];

  const products = [
    { id: 1, name: 'ChatGPT Plus', price: 299000, stock: 'Unlimited', status: 'active', sales: 45 },
    { id: 2, name: 'Grok Premium', price: 399000, stock: 'Unlimited', status: 'active', sales: 32 },
    { id: 3, name: 'Canva Pro', price: 199000, stock: 'Unlimited', status: 'active', sales: 38 },
    { id: 4, name: 'CapCut Pro', price: 149000, stock: 'Unlimited', status: 'active', sales: 28 },
    { id: 5, name: 'Veo3 Premium', price: 499000, stock: 'Unlimited', status: 'active', sales: 15 },
    { id: 6, name: 'All-in-One Combo', price: 999000, stock: 'Unlimited', status: 'active', sales: 8 },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-accent border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3">
                <span className="text-accent font-bold text-xl">DT</span>
              </div>
              <h1 className="text-2xl font-bold text-primary">Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-foreground hover:text-primary transition-colors">
                <span className="text-xl">🔔</span>
              </button>
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-accent font-bold text-sm">A</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-foreground hover:text-red-500 transition-colors"
                title="Đăng xuất"
              >
                <span className="text-xl">🚪</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Tổng quan', icon: '📊' },
              { id: 'orders', label: 'Đơn hàng', icon: '📦' },
              { id: 'products', label: 'Sản phẩm', icon: '💎' },
              { id: 'customers', label: 'Khách hàng', icon: '👥' },
              { id: 'settings', label: 'Cài đặt', icon: '⚙️' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-accent'
                    : 'text-foreground hover:text-primary hover:bg-primary/10'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-accent rounded-2xl p-6 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-foreground/70 text-sm">Tổng đơn hàng</p>
                    <p className="text-3xl font-bold text-foreground">{stats.totalOrders}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📦</span>
                  </div>
                </div>
              </div>

              <div className="bg-accent rounded-2xl p-6 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-foreground/70 text-sm">Doanh thu</p>
                    <p className="text-3xl font-bold text-foreground">{formatCurrency(stats.totalRevenue)}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">💰</span>
                  </div>
                </div>
              </div>

              <div className="bg-accent rounded-2xl p-6 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-foreground/70 text-sm">Sản phẩm</p>
                    <p className="text-3xl font-bold text-foreground">{stats.totalProducts}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">💎</span>
                  </div>
                </div>
              </div>

              <div className="bg-accent rounded-2xl p-6 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-foreground/70 text-sm">Khách hàng</p>
                    <p className="text-3xl font-bold text-foreground">{stats.totalCustomers}</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">👥</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-accent rounded-2xl border border-border">
              <div className="p-6 border-b border-border">
                <h3 className="text-xl font-bold text-foreground">Đơn hàng gần đây</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Khách hàng</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Sản phẩm</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Số tiền</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Trạng thái</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Ngày</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-muted/30">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">#{order.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{order.customer}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{order.product}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">{formatCurrency(order.amount)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                            {order.status === 'completed' ? 'Hoàn thành' : order.status === 'pending' ? 'Đang xử lý' : 'Thất bại'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{order.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Quản lý sản phẩm</h2>
              <button className="bg-primary text-accent px-4 py-2 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                ➕ Thêm sản phẩm
              </button>
            </div>

            <div className="bg-accent rounded-2xl border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Sản phẩm</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Giá</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Kho</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Đã bán</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Trạng thái</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-muted/30">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
                              <span className="text-primary font-bold">
                                {product.name.includes('GPT') ? '🤖' : 
                                 product.name.includes('Grok') ? '🚀' :
                                 product.name.includes('Canva') ? '🎨' :
                                 product.name.includes('CapCut') ? '🎬' :
                                 product.name.includes('Veo3') ? '🎥' : '💎'}
                              </span>
                            </div>
                            <div>
                              <div className="text-sm font-medium text-foreground">{product.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">{formatCurrency(product.price)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{product.stock}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{product.sales}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            Hoạt động
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button className="text-primary hover:text-primary-light">✏️</button>
                            <button className="text-red-500 hover:text-red-700">🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Quản lý đơn hàng</h2>
              <div className="flex space-x-2">
                <select className="px-4 py-2 border border-border rounded-lg bg-accent text-foreground">
                  <option>Tất cả trạng thái</option>
                  <option>Hoàn thành</option>
                  <option>Đang xử lý</option>
                  <option>Thất bại</option>
                </select>
                <button className="bg-primary text-accent px-4 py-2 rounded-lg font-semibold hover:bg-primary-light transition-colors">
                  📊 Xuất báo cáo
                </button>
              </div>
            </div>

            <div className="bg-accent rounded-2xl border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Khách hàng</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Sản phẩm</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Số tiền</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Trạng thái</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Ngày</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-muted/30">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">#{order.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{order.customer}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{order.product}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">{formatCurrency(order.amount)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                            {order.status === 'completed' ? 'Hoàn thành' : order.status === 'pending' ? 'Đang xử lý' : 'Thất bại'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{order.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button className="text-primary hover:text-primary-light">👁️</button>
                            <button className="text-green-500 hover:text-green-700">✅</button>
                            <button className="text-red-500 hover:text-red-700">❌</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs placeholder */}
        {(activeTab === 'customers' || activeTab === 'settings') && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🚧</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Đang phát triển</h3>
            <p className="text-foreground/70">Tính năng này sẽ được cập nhật trong phiên bản tiếp theo.</p>
          </div>
        )}
      </div>
    </div>
  );
}
