import React from 'react';
import { ShoppingCart, ShoppingBag, Trash2, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = ({ cartItems, removeFromCart, clearCart }) => {
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cartItems.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 bg-white rounded-3xl border border-gray-100 p-12 shadow-sm">
      <div className="bg-gray-50 p-8 rounded-full">
        <ShoppingCart className="w-16 h-16 text-gray-300" />
      </div>
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-gray-900">Your Cart is Empty</h2>
        <p className="text-gray-500 max-w-sm mx-auto">
          Looks like you haven't added any premium apparel yet.
        </p>
      </div>
      <Link 
        to="/" 
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md"
      >
        Start Shopping
      </Link>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Shopping Cart</h2>
        <button 
          onClick={clearCart}
          className="text-gray-400 hover:text-red-600 font-semibold text-sm transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item._id} className="bg-white border border-gray-100 rounded-2xl p-4 flex flex-col md:flex-row items-center gap-6 shadow-sm">
              <div className="w-full md:w-40 aspect-video rounded-xl overflow-hidden bg-gray-50">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow w-full">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {item.name}
                    </h3>
                    <p className="text-gray-500 text-xs italic">Premium Quality</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item._id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">Qty: {item.quantity}</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-100 rounded-2xl p-8 space-y-6 shadow-sm sticky top-28">
            <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
            
            <div className="space-y-4">
               <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">₹{total.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <div className="flex justify-between items-end mb-8">
                  <span className="text-gray-900 font-bold">Total</span>
                  <span className="text-3xl font-bold text-blue-600">₹{total.toLocaleString('en-IN')}</span>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-500/20">
                  Checkout Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
