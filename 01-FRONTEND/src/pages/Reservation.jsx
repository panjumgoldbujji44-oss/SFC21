import { useState } from 'react';
import api from '../utils/api';
import { useSelector } from 'react-redux';

const Reservation = () => {
  const { isAuthenticated } = useSelector(state => state.auth);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 2,
    notes: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setStatus({ type: 'error', message: 'Please login to book a table.' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      await api.post('/reservations', formData);
      setStatus({ type: 'success', message: 'Table reservation request sent successfully! We will confirm shortly.' });
      setFormData({ date: '', time: '', guests: 2, notes: '' });
    } catch (error) {
      setStatus({ type: 'error', message: error.response?.data?.message || 'Failed to book table. Try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Book a Table</h1>
        <p className="text-gray-600">Reserve your spot and enjoy an unforgettable dining experience.</p>
      </div>

      {status.message && (
        <div className={`px-4 py-3 rounded mb-6 ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {status.message}
        </div>
      )}

      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input 
                type="date" 
                name="date" 
                required 
                value={formData.date} 
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input 
                type="time" 
                name="time" 
                required 
                value={formData.time} 
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Number of Guests</label>
            <select 
              name="guests" 
              value={formData.guests} 
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, '10+'].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Special Notes (Optional)</label>
            <textarea 
              name="notes" 
              rows="3" 
              value={formData.notes} 
              onChange={handleChange}
              placeholder="E.g., Anniversary, Allergy info..."
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-md font-bold hover:bg-red-700 transition disabled:opacity-50"
          >
            {loading ? 'Booking...' : 'Confirm Reservation'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reservation;
