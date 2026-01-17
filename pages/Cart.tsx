import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingCart, ArrowRight, Tag, CreditCard, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/Store';
import { COURSES } from '../services/mockData';
import { Button } from '../components/Common';

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useApp();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [couponMessage, setCouponMessage] = useState({ type: '', text: '' });

  const cartItems = COURSES.filter(c => cart.includes(c.id));
  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const total = subtotal - (subtotal * discount);

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'REACT2024') {
      setDiscount(0.2); // 20%
      setCouponMessage({ type: 'success', text: 'Coupon applied: 20% OFF!' });
    } else {
      setDiscount(0);
      setCouponMessage({ type: 'error', text: 'Invalid coupon code.' });
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      clearCart();
      setIsCheckingOut(false);
      navigate('/student/dashboard');
      alert('Payment Successful! Courses added to your library.');
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6 text-gray-400">
          <ShoppingCart size={48} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any courses yet.</p>
        <Button onClick={() => navigate('/')}>Browse Courses</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Shopping Cart ({cart.length})</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 flex gap-4 items-center shadow-sm">
                <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.instructor}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-primary">${item.price}</p>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-red-500 hover:underline flex items-center justify-end gap-1 mt-1"
                  >
                    <Trash2 size={12} /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Box */}
          <div className="w-full lg:w-96">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm sticky top-24">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount (20%)</span>
                    <span>-${(subtotal * discount).toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-gray-100 dark:border-gray-700 pt-3 flex justify-between font-bold text-xl text-gray-900 dark:text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="mb-6">
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Coupon Code</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={16} className="absolute left-3 top-3 text-gray-400" />
                    <input 
                      type="text" 
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Enter code"
                      className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:border-primary"
                    />
                  </div>
                  <Button variant="outline" onClick={applyCoupon} className="px-3">Apply</Button>
                </div>
                {couponMessage.text && (
                  <p className={`text-xs mt-2 ${couponMessage.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>
                    {couponMessage.text}
                  </p>
                )}
              </div>

              <Button onClick={handleCheckout} disabled={isCheckingOut} className="w-full py-3 mb-4">
                {isCheckingOut ? 'Processing...' : 'Checkout Now'} <ArrowRight size={18} />
              </Button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={14} /> Secure Payment with Stripe
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;