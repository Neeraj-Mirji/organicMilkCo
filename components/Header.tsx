
import React, { useState } from 'react';
import { MilkBottleIcon, ShoppingCartIcon } from './icons.tsx';
import { useCart } from '../context/CartContext.tsx';

interface HeaderProps {
  onCartClick: () => void;
}

export default function Header({ onCartClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { getCartItemCount } = useCart();
  const itemCount = getCartItemCount();

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center space-x-2">
            <MilkBottleIcon className="w-8 h-8 text-[#225740]" />
            <span className="text-2xl font-bold text-[#225740] font-['Playfair_Display']">Organic Milk Co.</span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-gray-600 hover:text-[#225740] transition duration-300 font-medium">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center">
            <button onClick={onCartClick} className="relative text-gray-600 hover:text-[#225740] transition-colors duration-300 mr-6" aria-label="Open shopping cart">
              <ShoppingCartIcon className="w-7 h-7" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-600 hover:text-[#225740] focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden mt-4 ${isOpen ? 'block' : 'hidden'}`}>
          <nav className="flex flex-col space-y-4">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-[#225740] transition duration-300 font-medium text-center py-2 rounded-md bg-gray-50">
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
