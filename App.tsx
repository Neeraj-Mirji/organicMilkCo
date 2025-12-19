
import React, { useState } from 'react';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import HomePage from './pages/HomePage.tsx';
import { CartProvider } from './context/CartContext.tsx';
import Cart from './components/Cart.tsx';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-[#F8F7F2]">
        <Header onCartClick={() => setIsCartOpen(true)} />
        <main className="flex-grow">
          <HomePage />
        </main>
        <Footer />
        <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </CartProvider>
  );
}
