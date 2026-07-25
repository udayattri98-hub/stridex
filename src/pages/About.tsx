import { motion } from 'motion/react';
import { Target, Heart, Zap, Shield, Sparkles } from 'lucide-react';

const VALUES = [
  { icon: Zap, text: "Innovation" },
  { icon: Shield, text: "Quality Craftsmanship" },
  { icon: Heart, text: "Sustainability" },
  { icon: Target, text: "Customer Focus" },
  { icon: Sparkles, text: "Continuous Improvement" }
];

export function About() {
  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="bg-gray-50 py-24 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6"
          >
            About <span className="text-orange-600">StrideX</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            Moving confidently every day. Designed for performance, crafted for everyone.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 text-lg text-gray-600"
            >
              <h2 className="text-3xl font-bold text-gray-900 font-display mb-8">Our Story</h2>
              <p>
                StrideX was founded in 2022 with a simple vision: create footwear that empowers people to move confidently every day.
              </p>
              <p>
                Our team of designers, engineers, and athletes collaborates to develop shoes that deliver exceptional comfort, durability, and performance. Whether you're training for a marathon or walking through the city, StrideX supports every step.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="aspect-square bg-orange-50 rounded-3xl p-8 flex items-center justify-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-orange-200/50 via-transparent to-transparent" />
              <div className="text-center z-10 space-y-4">
                 <div className="text-6xl font-display font-bold text-orange-600">2022</div>
                 <div className="text-xl font-medium text-gray-800">Founded</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="bg-white/5 p-12 rounded-3xl border border-white/10"
            >
              <h2 className="text-3xl font-bold font-display mb-6 text-orange-500">Our Mission</h2>
              <p className="text-xl text-gray-300 leading-relaxed text-balance">
                To inspire active lifestyles through innovative and reliable footwear.
              </p>
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.1 }}
               className="bg-white/5 p-12 rounded-3xl border border-white/10"
            >
              <h2 className="text-3xl font-bold font-display mb-6 text-orange-500">Our Vision</h2>
              <p className="text-xl text-gray-300 leading-relaxed text-balance">
                To become a globally recognized footwear brand known for quality, sustainability, and customer satisfaction.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 font-display">Our Core Values</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {VALUES.map((val, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 border border-gray-100 px-8 py-6 rounded-2xl flex items-center justify-center gap-4 flex-grow md:flex-grow-0"
              >
                <val.icon className="w-6 h-6 text-orange-600" />
                <span className="font-semibold text-lg text-gray-900">{val.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
