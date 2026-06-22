import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Link } from 'react-router-dom';

const AdminOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await api.get('/offers');
      setOffers(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure?')){
      try {
        await api.delete(`/offers/${id}`);
        fetchOffers();
      } catch (err) {
        console.error(err);
      }
    }
  }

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
            <Link to="/admin/customers" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Customers</Link>
            <Link to="/admin/reservations" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Reservations</Link>
            <Link to="/admin/offers" className="block px-4 py-2 bg-red-50 text-primary font-semibold rounded-md">Offers</Link>
          </nav>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage Offers</h1>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="px-6 py-3 font-medium">Title</th>
                <th className="px-6 py-3 font-medium">Discount Type</th>
                <th className="px-6 py-3 font-medium">Code</th>
                <th className="px-6 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {offers.map((o) => (
                <tr key={o._id} className="text-sm">
                  <td className="px-6 py-4 font-medium text-gray-900">{o.title}</td>
                  <td className="px-6 py-4 text-gray-600">{o.discountType}</td>
                  <td className="px-6 py-4 text-gray-600 font-mono">{o.couponCode || '-'}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => handleDelete(o._id)} className="text-red-500 hover:underline">Delete</button>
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

export default AdminOffers;
