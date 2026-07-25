/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Footer from './components/Footer';
import SchemaMarkup from './components/SchemaMarkup';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans text-white selection:bg-white selection:text-black">
      <SchemaMarkup />
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
      </main>
      <Footer />
    </div>
  );
}
