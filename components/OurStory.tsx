import React from 'react';
import farm from '../images/farm.png';

export default function OurStory() {
  return (
    <section id="story" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img src={farm} alt="A serene Indian dairy farm with a cow" className="rounded-lg shadow-xl w-full" />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-[#225740] mb-4">A Tradition of Purity, From Our Village to Your Home</h2>
            <p className="text-lg text-gray-600 mb-4">
              Nestled in the green heartlands of rural India, our family has been dedicated to dairy farming for generations. We believe in the timeless wisdom of nature and the sanctity of the bond we share with our cows, whom we consider part of our family.
            </p>
            <p className="text-lg text-gray-600">
              Our promise is simple: to bring you milk that is as pure and wholesome as nature intended. We combine age-old traditions with modern, ethical practices to ensure every bottle is filled with goodness.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}