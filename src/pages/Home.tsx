import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

const REASONS = [
  { icon: ShieldCheck, text: "Advanced cushioning technology" },
  { icon: RefreshCw, text: "Lightweight and breathable materials" },
  { icon: ShieldCheck, text: "Durable performance outsole" },
  { icon: RefreshCw, text: "30-Day Easy Returns" },
  { icon: Truck, text: "Free Shipping on Orders Over ₹8,000" }
];

const TESTIMONIALS = [
  {
    name: "Emma Rodriguez",
    text: "StrideX shoes transformed my running experience. Comfortable from day one.",
    rating: 5
  },
  {
    name: "Michael Chen",
    text: "Excellent quality and stylish design. Worth every penny.",
    rating: 5
  }
];

export function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-24 md:py-32 lg:py-48 overflow-hidden">
        <div className="absolute inset-0 max-w-7xl mx-auto overflow-hidden">
           <div className="w-full h-full opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-orange-500 via-gray-900 to-gray-900 absolute" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center md:text-left flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold leading-tight text-white"
            >
              Move Beyond Limits with <span className="text-orange-500">StrideX</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-gray-300 max-w-xl mx-auto md:mx-0"
            >
              Discover premium footwear crafted for runners, athletes, and everyday explorers. Experience unmatched comfort, performance, and style.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <Link to="/products" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-medium transition-all transform hover:scale-105 flex items-center justify-center">
                Shop Now <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/products" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center justify-center">
                View Collection
              </Link>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="md:w-1/2 mt-12 md:mt-0 relative"
          >
            <div className="aspect-square max-w-md mx-auto relative rounded-full bg-gradient-to-tr from-orange-500/20 to-transparent flex items-center justify-center">
                {/* Fallback geometric illustration for a shoe */}
                <div className="w-64 h-32 bg-gradient-to-r from-orange-400 to-orange-600 rounded-3xl transform -rotate-12 shadow-2xl relative">
                   <div className="absolute top-4 left-4 w-12 h-12 bg-white/20 rounded-full blur-md" />
                   <div className="absolute bottom-0 w-full h-8 bg-gray-900 rounded-b-3xl opacity-50" />
                </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Featured Collections</h2>
            <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Running Shoes",
                desc: "Engineered for speed, stability, and endurance.",
                color: "bg-orange-50"
              },
              {
                title: "Training Shoes",
                desc: "Designed to support every workout and fitness goal.",
                color: "bg-blue-50"
              },
              {
                title: "Lifestyle Sneakers",
                desc: "Modern designs that combine fashion and comfort.",
                color: "bg-green-50"
              }
            ].map((collection, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${collection.color} p-10 rounded-3xl flex flex-col items-start transition-transform hover:-translate-y-2 group`}
              >
                <h3 className="text-2xl font-bold mb-4 font-display text-gray-900">{collection.title}</h3>
                <p className="text-gray-600 mb-8 flex-grow">{collection.desc}</p>
                <Link to="/products" className="text-gray-900 font-semibold group-hover:text-orange-600 flex items-center gap-2">
                  Explore <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose StrideX */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Why Choose StrideX?</h2>
              <p className="text-lg text-gray-600 mb-10">We believe that right footwear can change how you perform. That's why we pour our expertise into every stitch and sole.</p>
              
              <div className="space-y-6">
                {REASONS.map((reason, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 text-orange-600">
                      <reason.icon className="w-6 h-6" />
                    </div>
                    <span className="text-gray-900 font-medium text-lg">{reason.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl flex gap-6 flex-col justify-center border border-gray-100 relative overflow-hidden">
               <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-50 rounded-full blur-3xl opacity-50" />
               <div className="z-10 text-center mb-8">
                  <h3 className="text-2xl font-bold font-display text-gray-900">Customer Testimonials</h3>
               </div>
               {TESTIMONIALS.map((test, i) => (
                  <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 z-10">
                    <div className="flex gap-1 mb-3 text-orange-500">
                      {[...Array(test.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-gray-700 italic mb-4">"{test.text}"</p>
                    <p className="font-semibold text-gray-900">— {test.name}</p>
                  </div>
               ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
