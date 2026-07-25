import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-[#0a0a0a] pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 text-center lg:text-left mb-12 lg:mb-0"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-white text-xs font-semibold tracking-wider uppercase mb-6">
              New Collection 2026
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              Step Into <br className="hidden sm:block"/>
              <span className="italic text-gray-400 font-serif">the Future.</span>
            </h1>
            <p className="mt-4 text-lg text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0">
              Experience the perfect blend of style, comfort, and performance. 
              Our new season footwear is designed to elevate your every stride.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a
                href="#shop"
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-black bg-white hover:bg-gray-200 transition-colors duration-200"
              >
                Shop Men <ArrowRight className="ml-2" size={18} />
              </a>
              <a
                href="#women"
                className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-base font-medium rounded-full text-white bg-transparent hover:bg-white/10 transition-colors duration-200"
              >
                Shop Women
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-square bg-white/5 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200"
                alt="Premium red running shoe floating in studio lighting"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            
            {/* Floating badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 sm:bottom-10 sm:-left-10 bg-[#1a1a1a] p-4 rounded-xl shadow-xl border border-white/10 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold">✨</span>
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">Top Rated</p>
                <p className="text-lg font-bold text-white">AeroGlide Pro</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-white/5 to-transparent opacity-50 blur-3xl pointer-events-none"></div>
    </div>
  );
}
