import { useState, useEffect } from 'react';
import { DollarSign, ShoppingBag, Users, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { formatCurrency } from '../../utils/formatCurrency';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalReservations: 0
  });
  const [unreadCount, setUnreadCount] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/analytics');
        setStats(res.data.data);
      } catch (error) {
        console.error('Failed to fetch stats', error);
      }
    };
    fetchStats();
    
    const fetchRecentOrders = async () => {
      try {
        const res = await api.get('/orders?limit=5');
        setRecentOrders(res.data.data.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch orders', error);
      }
    };
    fetchRecentOrders();
    
    // Polling for notifications
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/notifications');
        setUnreadCount(res.data.unreadCount);
      } catch(e) {}
    };
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const statCards = [
    { title: 'Total Revenue', value: formatCurrency(stats.totalRevenue), icon: <DollarSign size={24} className="text-green-500" /> },
    { title: 'Total Orders', value: stats.totalOrders, icon: <ShoppingBag size={24} className="text-blue-500" /> },
    { title: 'Total Customers', value: stats.totalCustomers, icon: <Users size={24} className="text-purple-500" /> },
    { title: 'Reservations', value: stats.totalReservations, icon: <Calendar size={24} className="text-yellow-500" /> },
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white shadow-md border-r border-gray-200 hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Admin Panel</h2>
          <nav className="space-y-2">
            <Link to="/admin" className="block px-4 py-2 bg-red-50 text-primary font-semibold rounded-md">Dashboard</Link>
            <Link to="/admin/orders" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Orders</Link>
            <Link to="/admin/menu" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Menu Items</Link>
            <Link to="/admin/customers" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Customers</Link>
            <Link to="/admin/reservations" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Reservations</Link>
            <Link to="/admin/offers" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Offers</Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <div className="flex items-center space-x-4">
            <div className="relative cursor-pointer hover:bg-gray-100 p-2 rounded-full transition">
              <span className="text-2xl">🔔</span>
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">{unreadCount}</span>
              )}
            </div>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
            <Link to="/admin/orders" className="text-primary text-sm font-semibold hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-sm">
                <tr>
                  <th className="px-6 py-3 font-medium">Order ID</th>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Amount</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.length === 0 ? (
                   <tr><td colSpan="5" className="px-6 py-4 text-center text-gray-500">No orders found.</td></tr>
                ) : (
                  recentOrders.map((order) => (
                  <tr key={order._id} className="text-sm">
                    <td className="px-6 py-4 font-medium text-gray-900">#{order._id.slice(-6).toUpperCase()}</td>
                    <td className="px-6 py-4 text-gray-600">{order.user?.name || 'Guest'}</td>
                    <td className="px-6 py-4 text-gray-500">{new Date(order.createdAt).toLocaleString()}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{formatCurrency(order.totalAmount)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                        order.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        {/* Export Actions */}
        <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold mb-4">Reports & Exports</h2>
          <div className="flex space-x-4">
            <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/reports/revenue/pdf`} target="_blank" rel="noreferrer" className="bg-red-50 text-primary px-4 py-2 rounded font-semibold hover:bg-red-100">Export Revenue PDF</a>
            <a href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/reports/orders/excel`} target="_blank" rel="noreferrer" className="bg-green-50 text-green-700 px-4 py-2 rounded font-semibold hover:bg-green-100">Export Orders Excel</a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
