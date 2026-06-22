import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Link } from 'react-router-dom';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await api.get('/users');
      setCustomers(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <aside className="w-64 bg-white shadow-md border-r border-gray-200 hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Admin Panel</h2>
          <nav className="space-y-2">
            <Link to="/admin" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Dashboard</Link>
            <Link to="/admin/orders" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Orders</Link>
            <Link to="/admin/menu" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Menu Items</Link>
            <Link to="/admin/customers" className="block px-4 py-2 bg-red-50 text-primary font-semibold rounded-md">Customers</Link>
            <Link to="/admin/reservations" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Reservations</Link>
            <Link to="/admin/offers" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Offers</Link>
          </nav>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage Customers</h1>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Email</th>
                <th className="px-6 py-3 font-medium">Phone</th>
                <th className="px-6 py-3 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((c) => (
                <tr key={c._id} className="text-sm">
                  <td className="px-6 py-4 font-medium text-gray-900">{c.name}</td>
                  <td className="px-6 py-4 text-gray-600">{c.email}</td>
                  <td className="px-6 py-4 text-gray-600">{c.phone || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${c.role === 'admin' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-800'}`}>{c.role}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminCustomers;
