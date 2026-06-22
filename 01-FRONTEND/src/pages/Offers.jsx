import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Tag } from 'lucide-react';

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const res = await api.get('/offers');
        setOffers(res.data.data);
      } catch (error) {
        console.error('Failed to fetch offers', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOffers();
  }, []);

  if (loading) return <div className="text-center py-12">Loading offers...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Exclusive Offers</h1>
        <div className="w-24 h-1 bg-primary mx-auto"></div>
      </div>

      {offers.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <Tag size={48} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold text-gray-900">No active offers right now</h2>
          <p className="text-gray-500">Check back later for amazing deals!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map(offer => (
            <div key={offer._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition border border-red-100">
              <div className="bg-primary text-white p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                <p className="text-red-100">{offer.discountType} Discount</p>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-6">{offer.description}</p>
                {offer.couponCode && (
                  <div className="bg-red-50 border border-dashed border-primary rounded p-4 text-center mb-4">
                    <span className="text-sm text-gray-500 block mb-1">Use Code</span>
                    <span className="font-mono text-xl font-bold text-primary tracking-wider">{offer.couponCode}</span>
                  </div>
                )}
                {offer.validUntil && (
                  <p className="text-xs text-center text-gray-400">Valid until {new Date(offer.validUntil).toLocaleDateString()}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Offers;
