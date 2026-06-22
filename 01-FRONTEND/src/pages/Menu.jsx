import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addToCartAndSync } from '../features/cart/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';
import api from '../utils/api';
import ReviewModal from '../components/ReviewModal';

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeReviewId, setActiveReviewId] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await api.get('/food');
        setFoods(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const handleAddToCart = (food) => {
    dispatch(addToCartAndSync(food));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Menu</h1>
        <div className="w-24 h-1 bg-primary mx-auto"></div>
      </div>

      {loading ? (
        <div className="text-center"><p className="text-xl text-gray-600">Loading menu...</p></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {foods.map(food => (
            <div key={food._id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition flex flex-col justify-between border border-gray-100">
              {food.images && food.images.length > 0 ? (
                <img src={food.images[0]} alt={food.name} className="w-full h-48 object-cover rounded-t-xl" />
              ) : (
                <div className="w-full h-48 bg-gray-200 rounded-t-xl flex items-center justify-center text-gray-500">No Image</div>
              )}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{food.name}</h3>
                  <span className="text-lg font-bold text-primary">{formatCurrency(food.price)}</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{food.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <button 
                    onClick={() => setActiveReviewId(food._id)} 
                    className="text-sm text-yellow-600 font-semibold hover:underline">
                    Reviews ({food.rating ? food.rating.toFixed(1) : 'New'})
                  </button>
                  <button 
                    onClick={() => handleAddToCart(food)}
                    className="bg-gray-900 text-white px-4 py-2 rounded font-semibold hover:bg-primary transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeReviewId && <ReviewModal foodId={activeReviewId} onClose={() => setActiveReviewId(null)} />}
    </div>
  );
};

export default Menu;
