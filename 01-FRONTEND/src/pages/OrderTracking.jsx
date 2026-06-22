import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, Clock, CheckCircle, Truck, Info } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import api from '../utils/api';

const OrderTracking = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/myorders`);
        const found = res.data.data.find(o => o._id === id);
        setOrder(found);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <div className="p-12 text-center">Loading Tracking...</div>;
  if (!order) return <div className="p-12 text-center">Order not found. <Link to="/orders" className="text-primary underline">Go back</Link></div>;

  const steps = ['Pending', 'Confirmed', 'Preparing', 'Out For Delivery', 'Delivered'];
  const currentStep = steps.indexOf(order.status);
  const isCancelled = order.status === 'Cancelled';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Order Tracking</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <div>
            <h2 className="text-xl font-bold">Order #{order._id.slice(-6).toUpperCase()}</h2>
            <p className="text-gray-500">Placed on {new Date(order.createdAt).toLocaleString()}</p>
          </div>
          <span className={`px-4 py-2 rounded-full font-bold text-sm ${isCancelled ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
            {order.status}
          </span>
        </div>

        {!isCancelled ? (
          <div className="relative pt-8 pb-12">
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-200">
              <div style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary transition-all duration-500"></div>
            </div>
            <div className="flex justify-between w-full text-xs sm:text-sm font-medium text-gray-500">
              {steps.map((step, idx) => (
                <div key={step} className={`flex flex-col items-center ${idx <= currentStep ? 'text-primary' : ''}`}>
                  <span className="mt-2 text-center">{step}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-8 text-red-600 font-bold">This order has been cancelled.</div>
        )}

        <div className="mt-8 bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-lg mb-4">Order Items</h3>
          <div className="space-y-2">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between">
                <span>{item.quantity}x {item.foodItem?.name || 'Item'}</span>
                <span>{formatCurrency(item.price)}</span>
              </div>
            ))}
            <div className="border-t pt-2 mt-4 flex justify-between font-bold text-lg">
              <span>Total Paid</span>
              <span>{formatCurrency(order.totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
