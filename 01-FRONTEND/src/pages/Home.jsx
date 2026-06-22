import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCartAndSync } from '../features/cart/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';
import api from '../utils/api';

const Home = () => {
  const [specials, setSpecials] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchSpecials = async () => {
      try {
        const res = await api.get('/food?limit=3');
        // fallback to top 3 items if no specific filtering logic
        setSpecials(res.data.data.slice(0, 3));
      } catch (err) {
        console.error(err);
      }
    };
    fetchSpecials();
  }, []);

  const handleAddToCart = (food) => {
    dispatch(addToCartAndSync(food));
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Where Taste Meets Tradition
          </h1>
          <p className="text-xl mb-8 max-w-2xl text-gray-100">
            Experience the finest culinary journey with SFC Family Restaurant. Authentic flavors, premium ingredients, and unforgettable memories.
          </p>
          <div className="space-x-4">
            <Link to="/menu" className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-lg">
              Order Now
            </Link>
            <Link to="/book-table" className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-primary transition shadow-lg">
              Book Table
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Today's Specials</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specials.map((food) => (
            <div key={food._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group">
              <div className="h-48 relative overflow-hidden bg-gray-200">
                {food.images && food.images.length > 0 ? (
                  <img src={food.images[0]} alt={food.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">No Image</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white font-bold text-xl">{food.name}</h3>
                </div>
              </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{food.name}</h3>
                    <span className="text-primary font-bold text-xl">{formatCurrency(food.price)}</span>
                  </div>
                  <p className="text-gray-600 mb-4 h-12 overflow-hidden">{food.description}</p>
                  <button onClick={() => handleAddToCart(food)} className="bg-primary text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
                  >
                    Add to Cart
                  </button>
                </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
