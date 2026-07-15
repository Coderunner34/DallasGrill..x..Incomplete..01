import { useCart } from '../../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router';

export function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
        <ShoppingBag className="w-24 h-24 text-gray-300 dark:text-gray-700 mb-6" />
        <h2 className="font-['Poppins'] font-bold text-3xl text-[#212121] dark:text-[#F5F5F5] mb-3">
          Your Cart is Empty
        </h2>
        <p className="font-['Inter'] text-gray-600 dark:text-gray-400 mb-8">
          Start adding some delicious items!
        </p>
        <Link
          to="/menu"
          className="bg-[#FF6B35] text-white px-8 py-4 rounded-xl hover:bg-[#E55A2B] transition-colors font-['Poppins'] font-bold"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#1A1A1A] py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-['Poppins'] font-bold text-4xl text-[#212121] dark:text-[#F5F5F5] mb-8">
          Your Cart
        </h1>

        <div className="bg-white dark:bg-[#2A2A2A] rounded-xl shadow-lg p-6 mb-6">
          {cart.map((item) => (
            <div 
              key={item.id}
              className="flex gap-4 py-6 border-b border-gray-200 dark:border-gray-700 last:border-0"
            >
              <img 
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
              />
              
              <div className="flex-1">
                <h3 className="font-['Poppins'] font-bold text-lg text-[#212121] dark:text-[#F5F5F5] mb-1">
                  {item.name}
                </h3>
                <p className="font-['Inter'] text-sm text-gray-600 dark:text-gray-400 mb-3">
                  KES {item.price} each
                </p>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-['Poppins'] font-semibold text-lg w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-auto p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="text-right">
                <p className="font-['Poppins'] font-bold text-xl text-[#FF6B35]">
                  KES {item.price * item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-[#2A2A2A] rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
            <span className="font-['Poppins'] font-bold text-2xl text-[#212121] dark:text-[#F5F5F5]">
              Total
            </span>
            <span className="font-['Poppins'] font-bold text-3xl text-[#FF6B35]">
              KES {total}
            </span>
          </div>
          
          <Link
            to="/checkout"
            className="w-full block text-center bg-[#FF6B35] text-white px-8 py-4 rounded-xl hover:bg-[#E55A2B] transition-colors font-['Poppins'] font-bold text-lg"
          >
            Proceed to Checkout
          </Link>
          
          <Link
            to="/menu"
            className="w-full block text-center mt-3 text-[#FF6B35] hover:text-[#E55A2B] transition-colors font-['Poppins'] font-semibold"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
