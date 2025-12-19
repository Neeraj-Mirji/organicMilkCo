
import React, { useState } from 'react';
import { useCart } from '../context/CartContext.tsx';
import { XIcon, PlusIcon, MinusIcon, TrashIcon, ShoppingCartIcon } from './icons.tsx';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { cartItems, addToCart, decrementItem, removeFromCart, getCartTotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      clearCart();
      setTimeout(() => {
        onClose();
        setCheckoutSuccess(false);
      }, 3000);
    }, 2000);
  };

  if (!isOpen) return null;

  const total = getCartTotal();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end" aria-modal="true" role="dialog">
      <div className="w-full max-w-md h-full bg-[#F8F7F2] shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out" style={{ transform: isOpen ? 'translateX(0)' : 'translateX(100%)' }}>
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-[#225740]">Your Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 transition-colors" aria-label="Close cart">
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        {checkoutSuccess ? (
          <div className="flex flex-col items-center justify-center text-center p-8 flex-grow">
            <h3 className="text-2xl font-bold text-[#225740] mb-4">Thank You!</h3>
            <p className="text-gray-600">Your order has been placed successfully.</p>
            <p className="text-gray-600">Fresh milk is on its way!</p>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-8 flex-grow">
            <ShoppingCartIcon className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700">Your cart is empty</h3>
            <p className="text-gray-500 mt-2">Add some fresh milk to get started!</p>
          </div>
        ) : (
          <>
            <div className="flex-grow overflow-y-auto p-6 space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center bg-white p-4 rounded-lg shadow-sm">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md mr-4" />
                  <div className="flex-grow">
                    <h4 className="font-semibold text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-500">₹{item.price.toFixed(2)}</p>
                    <div className="flex items-center mt-2">
                      <button onClick={() => decrementItem(item.id)} className="p-1 rounded-full border border-gray-300 hover:bg-gray-100" aria-label={`Decrease quantity of ${item.name}`}>
                        <MinusIcon className="w-4 h-4 text-gray-600" />
                      </button>
                      <span className="px-3 font-semibold">{item.quantity}</span>
                      <button onClick={() => addToCart(item)} className="p-1 rounded-full border border-gray-300 hover:bg-gray-100" aria-label={`Increase quantity of ${item.name}`}>
                        <PlusIcon className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg text-[#225740]">₹{(item.price * item.quantity).toFixed(2)}</p>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 mt-2" aria-label={`Remove ${item.name} from cart`}>
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 border-t border-gray-200 bg-white">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-700">Subtotal</span>
                <span className="text-2xl font-bold text-[#225740]">₹{total.toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-[#A37E62] text-white font-bold py-3 px-6 rounded-full hover:bg-opacity-90 transition duration-300 shadow-lg disabled:bg-gray-400 disabled:cursor-wait"
              >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
