import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Star } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Velocity Boost 3.0',
    category: 'Men\'s Running',
    price: 159.99,
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800',
    tag: 'Bestseller'
  },
  {
    id: 2,
    name: 'CloudStrider LX',
    category: 'Women\'s Lifestyle',
    price: 129.99,
    rating: 4.9,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    tag: 'New'
  },
  {
    id: 3,
    name: 'Urban Trail GTX',
    category: 'Unisex Outdoor',
    price: 189.99,
    rating: 4.7,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800',
    tag: ''
  },
  {
    id: 4,
    name: 'Classic Court Premium',
    category: 'Men\'s Casual',
    price: 110.00,
    rating: 4.6,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800',
    tag: ''
  }
];

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-[#0a0a0a]" id="shop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Trending Now</h2>
            <p className="text-gray-300 text-lg">
              Discover our most sought-after styles. Engineered for comfort, designed to turn heads.
            </p>
          </div>
          <a href="#all" className="inline-block text-white font-medium border-b border-white pb-1 hover:text-gray-300 hover:border-gray-300 transition-colors whitespace-nowrap">
            View All Products
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/5] bg-white/5 rounded-2xl overflow-hidden mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                
                {product.tag && (
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm text-black">
                    {product.tag}
                  </div>
                )}

                <button className="absolute bottom-4 left-4 right-4 bg-white text-black py-3 rounded-xl font-medium opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2 hover:bg-gray-200">
                  <ShoppingBag size={18} /> Add to Cart
                </button>
              </div>

              <div className="flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-bold text-white leading-tight">
                    <a href={`#product-${product.id}`} className="hover:underline">
                      {product.name}
                    </a>
                  </h3>
                  <span className="font-medium text-white">${product.price}</span>
                </div>
                <p className="text-sm text-gray-400 mb-2">{product.category}</p>
                <div className="mt-auto flex items-center text-sm text-gray-400">
                  <Star size={14} className="text-yellow-500 fill-yellow-500 mr-1" />
                  <span className="font-medium text-white mr-1">{product.rating}</span>
                  <span>({product.reviews})</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
