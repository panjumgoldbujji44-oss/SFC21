import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';

const AdminMenu = () => {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]); // would fetch from /api/categories normally
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '', price: '', category: '65f1a2b3c4d5e6f7a8b9c0d1', availability: true });
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const res = await api.get('/food');
      setFoods(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setUploading(true);
      let imageUrl = 'default.jpg';
      
      // Upload image to Cloudinary via backend
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('image', imageFile);
        const uploadRes = await api.post('/upload', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        imageUrl = uploadRes.data.data.url;
      }

      // Create Food Item
      await api.post('/food', { ...formData, images: [imageUrl] });
      fetchFoods();
      setShowForm(false);
      setFormData({ name: '', description: '', price: '', category: '65f1a2b3c4d5e6f7a8b9c0d1', availability: true });
      setImageFile(null);
    } catch (error) {
      console.error(error);
      alert('Failed to add food item');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure?')){
      try {
        await api.delete(`/food/${id}`);
        fetchFoods();
      } catch (err) {
        console.error(err);
      }
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md border-r border-gray-200 hidden md:block">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Admin Panel</h2>
          <nav className="space-y-2">
            <Link to="/admin" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Dashboard</Link>
            <Link to="/admin/orders" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Orders</Link>
            <Link to="/admin/menu" className="block px-4 py-2 bg-red-50 text-primary font-semibold rounded-md">Menu Items</Link>
            <Link to="/admin/customers" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Customers</Link>
            <Link to="/admin/reservations" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Reservations</Link>
            <Link to="/admin/offers" className="block px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-md transition">Offers</Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Manage Menu</h1>
          <button onClick={() => setShowForm(!showForm)} className="bg-primary text-white px-4 py-2 rounded font-bold hover:bg-red-700">
            {showForm ? 'Cancel' : 'Add Food Item'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border rounded p-2"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Price</label>
                <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full border rounded p-2" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category ID (Mock)</label>
                <input required type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full border rounded p-2 text-gray-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Image Upload</label>
                <input type="file" onChange={handleImageChange} accept="image/*" className="w-full border rounded p-2" />
              </div>
              <button disabled={uploading} type="submit" className="bg-primary text-white px-4 py-2 rounded font-bold">
                {uploading ? 'Uploading & Saving...' : 'Save Item'}
              </button>
            </form>
          </div>
        )}
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-sm">
                <tr>
                  <th className="px-6 py-3 font-medium">Image</th>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Price</th>
                  <th className="px-6 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {foods.map((food) => (
                  <tr key={food._id} className="text-sm">
                    <td className="px-6 py-4">
                      {food.images && food.images[0] && <img src={food.images[0]} alt="food" className="h-10 w-10 object-cover rounded" />}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">{food.name}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{formatCurrency(food.price)}</td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleDelete(food._id)} className="text-red-500 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminMenu;
