import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Link } from 'react-router-dom';

const AdminReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {
      const res = await api.get('/reservations');
      setReservations(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/reservations/${id}`, { status });
      fetchReservations();
    } catch (error) {
      console.error(error);
      alert('Failed to update status');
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
            <Link to="/admin/customers" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Customers</Link>
            <Link to="/admin/reservations" className="block px-4 py-2 bg-red-50 text-primary font-semibold rounded-md">Reservations</Link>
            <Link to="/admin/offers" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Offers</Link>
          </nav>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage Reservations</h1>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Date & Time</th>
                <th className="px-6 py-3 font-medium">Guests</th>
                <th className="px-6 py-3 font-medium">Notes</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reservations.map((r) => (
                <tr key={r._id} className="text-sm">
                  <td className="px-6 py-4 font-medium text-gray-900">{r.user?.name}</td>
                  <td className="px-6 py-4 text-gray-600">{new Date(r.date).toLocaleDateString()} at {r.time}</td>
                  <td className="px-6 py-4 text-gray-600">{r.guests}</td>
                  <td className="px-6 py-4 text-gray-500 truncate max-w-xs">{r.notes}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      r.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      r.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>{r.status}</span>
                  </td>
                  <td className="px-6 py-4 space-x-2">
                    {r.status === 'Pending' && (
                      <>
                        <button onClick={() => handleStatusChange(r._id, 'Approved')} className="text-green-600 hover:underline">Approve</button>
                        <button onClick={() => handleStatusChange(r._id, 'Rejected')} className="text-red-600 hover:underline">Reject</button>
                      </>
                    )}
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

export default AdminReservations;
