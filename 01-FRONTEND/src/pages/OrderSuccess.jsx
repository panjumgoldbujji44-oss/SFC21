import { Link, useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccess = () => {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <CheckCircle size={80} className="text-green-500 mb-6" />
      <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">Order Placed Successfully!</h1>
      <p className="text-lg text-gray-600 mb-2 text-center">Thank you for ordering with SFC Family Restaurant.</p>
      {orderId && <p className="text-md text-gray-500 mb-8">Your Order ID is: <span className="font-bold text-gray-900">#{orderId.slice(-6).toUpperCase()}</span></p>}
      
      <div className="flex space-x-4">
        <Link to="/orders" className="bg-primary text-white px-6 py-3 rounded-md hover:bg-red-700 transition font-bold">
          View Orders
        </Link>
        <Link to="/" className="bg-gray-200 text-gray-800 px-6 py-3 rounded-md hover:bg-gray-300 transition font-bold">
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
