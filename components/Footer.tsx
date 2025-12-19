
import React from 'react';
import { MilkBottleIcon, TwitterIcon, FacebookIcon, InstagramIcon } from './icons.tsx';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#225740] text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <a href="#" className="flex items-center space-x-2 mb-4">
              <MilkBottleIcon className="w-8 h-8 text-white" />
              <span className="text-2xl font-bold font-['Playfair_Display']">Organic Milk Co.</span>
            </a>
            <p className="text-gray-300">Delivering nature's best, one bottle at a time.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:underline text-gray-300">About Us</a></li>
              <li><a href="#products" className="hover:underline text-gray-300">Products</a></li>
              <li><a href="#" className="hover:underline text-gray-300">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Email: contact@organicmilk.co</li>
              <li>Phone: (123) 456-7890</li>
              <li>Address: 123 Pasture Lane, Greenfield</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-white"><TwitterIcon className="w-6 h-6" /></a>
              <a href="#" aria-label="Facebook" className="text-gray-300 hover:text-white"><FacebookIcon className="w-6 h-6" /></a>
              <a href="#" aria-label="Instagram" className="text-gray-300 hover:text-white"><InstagramIcon className="w-6 h-6" /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Organic Milk Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
