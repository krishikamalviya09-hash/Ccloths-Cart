import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, LogOut, LogIn, Store, User, Zap } from 'lucide-react';

const Navbar = ({ user, onLogout, cartCount }) => {
  const location = useLocation();

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-[100] px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-blue-600 fill-blue-600" />
          <span className="text-xl font-bold text-gray-900 tracking-tight">SAMPRAKSHI</span>
        </Link>

        {/* Navigation Actions */}
        <div className="flex items-center gap-6">
          {/* Cart Icon */}
          <Link to="/cart" className="relative p-2 text-gray-500 hover:text-blue-600 transition-colors">
            <ShoppingCart className={`w-6 h-6 ${location.pathname === '/cart' ? 'text-blue-600' : ''}`} />
            {cartCount > 0 && (
              <span className="absolute -top-0 -right-0 bg-blue-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Auth */}
          {user ? (
            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-sm font-medium text-gray-600 capitalize">{user.email.split('@')[0]}</span>
              <button 
                onClick={onLogout} 
                className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors font-semibold text-sm"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-all font-bold text-sm shadow-sm"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
