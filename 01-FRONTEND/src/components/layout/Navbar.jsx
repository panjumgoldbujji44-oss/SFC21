import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User, LogOut, Menu as MenuIcon } from 'lucide-react';
import { logout } from '../../features/auth/authSlice';
import { useState } from 'react';

const Navbar = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { totalQuantity } = useSelector((state) => state.cart);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="bg-white shadow-md fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-primary">SFC</span>
              <span className="text-sm font-semibold ml-2 hidden sm:block">Family Restaurant</span>
            </Link>
          </div>

          <div className="hidden sm:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary transition">Home</Link>
            <Link to="/menu" className="text-gray-700 hover:text-primary transition">Menu</Link>
            <Link to="/offers" className="text-gray-700 hover:text-primary transition">Offers</Link>
            <Link to="/book-table" className="text-gray-700 hover:text-primary transition">Book Table</Link>
            
            <Link to="/cart" className="relative text-gray-700 hover:text-primary transition">
              <ShoppingCart size={24} />
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalQuantity}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-primary transition">
                  <User size={24} />
                  <span>{user?.name}</span>
                </button>
                <div className="absolute right-0 w-48 mt-2 bg-white rounded-md shadow-lg py-1 hidden group-hover:block">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</Link>
                  <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Orders</Link>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Admin Dashboard</Link>
                  )}
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center">
                    <LogOut size={16} className="mr-2" /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-red-700 transition">
                Login
              </Link>
            )}
          </div>

          <div className="flex items-center sm:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 hover:text-primary">
              <MenuIcon size={28} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-white border-t border-gray-200 px-4 py-2 space-y-2">
          <Link to="/" className="block text-gray-700 py-2 hover:text-primary">Home</Link>
          <Link to="/menu" className="block text-gray-700 py-2 hover:text-primary">Menu</Link>
          <Link to="/cart" className="block text-gray-700 py-2 hover:text-primary">Cart ({totalQuantity})</Link>
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="block text-gray-700 py-2 hover:text-primary">Profile</Link>
              <button onClick={handleLogout} className="block w-full text-left text-gray-700 py-2 hover:text-primary">Logout</button>
            </>
          ) : (
            <Link to="/login" className="block text-primary font-bold py-2">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
