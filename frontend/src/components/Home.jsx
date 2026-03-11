import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, Heart, Search, Star, ArrowRight } from 'lucide-react';

const Home = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-500"></div>
    </div>
  );

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-blue-600 p-8 md:p-16 shadow-xl text-white">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Style the Future Today.
          </h1>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Discover our collection of premium apparel. Experience unparalleled comfort and timeless elegance.
          </p>
          <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl transition-all hover:bg-blue-50 flex items-center gap-2 group">
            Explore Collection
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Product Section */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <h2 className="text-3xl font-bold text-gray-900">New Arrivals</h2>
          <div className="flex w-full md:w-96 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
            <input 
              type="text" 
              placeholder="Search items..." 
              className="w-full bg-transparent px-5 py-3 outline-none text-gray-900 text-sm"
            />
            <button className="bg-blue-600 px-5 text-white hover:bg-blue-700 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product._id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="mb-4">
                   <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-xs font-medium uppercase">
                    Premium Quality
                  </p>
                </div>
                
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{product.price ? product.price.toLocaleString('en-IN') : '0'}
                  </span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-all active:scale-95"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
