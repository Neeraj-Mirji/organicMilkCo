
import React from 'react';
import { LeafIcon, CowIcon, ScienceIcon, TruckIcon, UserIcon, StarIcon, ShoppingCartIcon } from '../components/icons.tsx';
import { useCart } from '../context/CartContext.tsx';
import type { Product } from '../types.ts';
import OurStory from '../components/OurStory.tsx';
import HowItWorks from '../components/HowItWorks.tsx';
import gheeImage from '../images/ghee.png';
import paneerImage from '../images/panner.jpg';
import cow from '../images/cow.jpg';
import milk from '../images/rusticMilk.jpg';
import dairyProducts from '../images/dairyProducts.jpg';
import curd from '../images/curd.png';
import skimMilk from '../images/skimMilk.png';
import chocolateMilk from '../images/chocolateMilk.png';
import lassi from '../images/lassi.png';


const Hero = () => (
  <section className="bg-white">
    <div className="container mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center">
      <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
        <h1 className="text-4xl md:text-6xl font-bold text-[#225740] leading-tight mb-4">
          Pure, Fresh, Organic.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Experience the wholesome goodness of nature, delivered straight from our farm to your family's table.
        </p>
        <a href="#products" className="bg-[#A37E62] text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition duration-300 text-lg shadow-lg">
          Shop Now
        </a>
      </div>
      <div className="md:w-1/2 flex justify-center">
        <img 
          src={dairyProducts} 
          alt="A collection of fresh dairy products including milk, cheese, and butter" 
          className="w-full"
          style={{ maskImage: 'radial-gradient(ellipse at center, black 50%, transparent 100%)' }}
        />
      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="about" className="py-20 bg-[#F8F7F2]">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-[#225740] mb-12">Why Choose Our Milk?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col items-center">
          <div className="bg-[#225740] p-4 rounded-full mb-4"><LeafIcon className="w-8 h-8 text-white" /></div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">100% Organic</h3>
          <p className="text-gray-600">Our cows graze on lush, organic pastures, free from pesticides and synthetic fertilizers.</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-[#225740] p-4 rounded-full mb-4"><CowIcon className="w-8 h-8 text-white" /></div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Pasture-Raised</h3>
          <p className="text-gray-600">Happy cows make better milk. Ours enjoy open fields and fresh air year-round.</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-[#225740] p-4 rounded-full mb-4"><ScienceIcon className="w-8 h-8 text-white" /></div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No Added Hormones</h3>
          <p className="text-gray-600">We believe in natural growth, which means no artificial hormones or antibiotics, ever.</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-[#225740] p-4 rounded-full mb-4"><TruckIcon className="w-8 h-8 text-white" /></div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Farm to Doorstep</h3>
          <p className="text-gray-600">Freshness guaranteed with our refrigerated delivery service, right to your home.</p>
        </div>
      </div>
    </div>
  </section>
);

const Products = () => {
  const { addToCart } = useCart();
  const products: Product[] = [
    { id: 1, name: 'Organic Whole Milk', price: 70, image: 'https://images.unsplash.com/photo-1620189507195-68309c04c4d0?q=80&w=1887&auto=format&fit=crop' },
    { id: 2, name: 'Artisanal Ghee', price: 450, image: gheeImage },
    { id: 3, name: 'Fresh Paneer (200g)', price: 150, image: paneerImage },
    { id: 4, name: 'Creamy Dahi (Curd)', price: 50, image: curd },
    { id: 5, name: 'Organic 2% Milk', price: 65, image: milk },
    { id: 6, name: 'Classic Lassi', price: 80, image: lassi},
    { id: 7, name: 'Organic Skim Milk', price: 60, image: skimMilk },
    { id: 8, name: 'Organic Chocolate Milk', price: 90, image: chocolateMilk },
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#225740] text-center mb-12">Our Fresh Products</h2>
        <div className="flex overflow-x-auto space-x-8 pb-4 scrollbar-hide"> {/* Changed to flex for horizontal scroll, added space-x for gap */}
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col flex-shrink-0 w-72"> {/* Added flex-shrink-0 and fixed width */}
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover" /> {/* Adjusted image height */}
              <div className="p-6 text-center flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-lg font-bold text-[#A37E62] mb-4">₹{product.price.toFixed(2)}</p>
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full mt-auto flex items-center justify-center bg-[#225740] text-white font-bold py-2 px-4 rounded-full hover:bg-opacity-90 transition duration-300"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <ShoppingCartIcon className="w-5 h-5 mr-2" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Custom CSS to hide scrollbar for a cleaner look. In a larger project, this would typically be in a global CSS file. */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { name: 'Sarah L.', quote: "The freshest milk I've ever tasted! My kids love it, and I love knowing it's organic and healthy for them." },
    { name: 'Mike R.', quote: "Organic Milk Co.'s delivery service is a game-changer. Waking up to fresh milk on my doorstep is fantastic." },
    { name: 'Jessica P.', quote: "I use their whole milk for my lattes, and the quality is unmatched. The taste is so rich and creamy. Highly recommend!" },
  ];

  return (
    <section id="testimonials" className="py-20 bg-[#F8F7F2]">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#225740] text-center mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-gray-200 p-3 rounded-full mr-4"><UserIcon className="w-6 h-6 text-gray-500" /></div>
                <div>
                  <p className="font-bold text-lg text-gray-800">{testimonial.name}</p>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-5 h-5" />)}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Products />
      <OurStory />
      <HowItWorks />
      <Testimonials />
    </>
  );
}
