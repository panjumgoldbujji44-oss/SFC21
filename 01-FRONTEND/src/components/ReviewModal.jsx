import { useState, useEffect } from 'react';
import api from '../utils/api';

const ReviewModal = ({ foodId, onClose }) => {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, [foodId]);

  const fetchReviews = async () => {
    try {
      const res = await api.get(`/food/${foodId}/reviews`);
      setReviews(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post(`/food/${foodId}/reviews`, { rating, comment });
      setComment('');
      fetchReviews();
    } catch (error) {
      alert('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">Reviews & Ratings</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black font-bold text-xl">&times;</button>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSubmit} className="mb-8 bg-gray-50 p-4 rounded-lg">
            <h3 className="font-bold mb-2">Leave a Review</h3>
            <div className="mb-4">
              <label className="block text-sm mb-1">Rating</label>
              <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="w-full border rounded p-2">
                <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                <option value="4">⭐⭐⭐⭐ (4/5)</option>
                <option value="3">⭐⭐⭐ (3/5)</option>
                <option value="2">⭐⭐ (2/5)</option>
                <option value="1">⭐ (1/5)</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm mb-1">Comment</label>
              <textarea required value={comment} onChange={(e) => setComment(e.target.value)} className="w-full border rounded p-2" rows="3"></textarea>
            </div>
            <button disabled={submitting} type="submit" className="bg-primary text-white px-4 py-2 rounded font-bold w-full">
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>

          <div>
            <h3 className="font-bold mb-4 border-b pb-2">Customer Reviews ({reviews.length})</h3>
            {reviews.length === 0 ? (
              <p className="text-gray-500 text-sm">No reviews yet. Be the first!</p>
            ) : (
              <div className="space-y-4">
                {reviews.map(rev => (
                  <div key={rev._id} className="bg-white border rounded p-4 shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold">{rev.user?.name || 'Customer'}</span>
                      <span className="text-yellow-500">{'⭐'.repeat(rev.rating)}</span>
                    </div>
                    <p className="text-gray-600 text-sm">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
