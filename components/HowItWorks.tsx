import React from 'react';
import { CowIcon, MilkBottleIcon, TruckIcon } from './icons';


export default function HowItWorks() {
  return (
    <section id="process" className="py-20 bg-[#F8F7F2]">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#225740] mb-12">From Our Farm to Your Doorstep</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
          <div className="flex flex-col items-center">
            <div className="bg-[#A37E62] p-5 rounded-full mb-4 text-white">
              <CowIcon className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">1. Ethical Milking</h3>
            <p className="text-gray-600">Our day begins with respectfully milking our healthy, happy cows that roam freely on organic pastures.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-[#A37E62] p-5 rounded-full mb-4 text-white">
              <MilkBottleIcon className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">2. Chilled & Bottled</h3>
            <p className="text-gray-600">The milk is immediately chilled and bottled in sanitized glass to preserve its natural freshness and nutrients.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-[#A37E62] p-5 rounded-full mb-4 text-white">
              <TruckIcon className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">3. Morning Delivery</h3>
            <p className="text-gray-600">We deliver the fresh milk to your home every morning, ensuring you start your day with pure goodness.</p>
          </div>
        </div>
      </div>
    </section>
  );
}