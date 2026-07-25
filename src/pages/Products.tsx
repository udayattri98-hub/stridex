import { motion } from 'motion/react';
import { ShoppingCart, Check } from 'lucide-react';
import { Product } from '../types';

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "StrideX Velocity Pro",
    price: 11599,
    description: "A high-performance running shoe built for speed and long-distance comfort.",
    features: [
      "Responsive foam cushioning",
      "Breathable mesh upper",
      "Lightweight construction",
      "High-traction outsole"
    ],
    image: "velocity"
  },
  {
    id: "2",
    name: "StrideX PowerFit Trainer",
    price: 9099,
    description: "Versatile training shoes designed for gym workouts and cross-training.",
    features: [
      "Stable midsole support",
      "Flexible forefoot design",
      "Enhanced grip technology",
      "Durable rubber sole"
    ],
    image: "powerfit"
  },
  {
    id: "3",
    name: "StrideX Urban Flow",
    price: 7499,
    description: "Stylish everyday sneakers combining comfort with modern aesthetics.",
    features: [
      "Memory foam insole",
      "Minimalist design",
      "Soft interior lining",
      "Lightweight sole"
    ],
    image: "urban"
  },
  {
    id: "4",
    name: "StrideX Trail Force",
    price: 13299,
    description: "Rugged trail-running shoes built for outdoor adventures and challenging terrain.",
    features: [
      "Water-resistant upper",
      "Reinforced toe protection",
      "Deep traction lugs",
      "Shock-absorbing midsole"
    ],
    image: "trail"
  }
];

export function Products() {
  return (
    <div className="w-full bg-white">
      <section className="bg-gray-50 py-24 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6"
          >
            Featured <span className="text-orange-600">Collection</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto"
          >
            Discover the perfect pair for your journey. Built for performance, designed for life.
          </motion.p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {PRODUCTS.map((product, i) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row gap-8 bg-white border border-gray-200 rounded-3xl p-6 md:p-8 hover:shadow-2xl transition-all duration-300"
            >
              {/* Image Placeholder */}
              <div className="w-full md:w-2/5 aspect-square bg-gray-100 rounded-2xl flex-shrink-0 flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-100 to-transparent mix-blend-multiply opacity-50 group-hover:opacity-100 transition-opacity" />
                <span className="font-display font-bold text-2xl text-gray-300 select-none transform -rotate-12 group-hover:scale-110 transition-transform">
                  {product.image.toUpperCase()}
                </span>
              </div>
              
              <div className="flex flex-col flex-grow justify-center">
                <div className="mb-4">
                  <h2 className="text-2xl font-bold font-display text-gray-900 mb-2">{product.name}</h2>
                  <div className="text-2xl font-semibold text-orange-600">₹{product.price.toLocaleString('en-IN')}</div>
                </div>
                
                <p className="text-gray-600 mb-6 text-sm md:text-base leading-relaxed">
                  {product.description}
                </p>
                
                <div className="mb-8 flex-grow">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, j) => (
                      <li key={j} className="flex items-start text-sm text-gray-600">
                        <Check className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button className="w-full bg-gray-900 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-full transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
