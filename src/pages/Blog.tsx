import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BLOG_POSTS = [
  {
    id: "1",
    title: "Finding the Perfect Running Shoe",
    excerpt: "Choosing the right running shoe depends on your gait, foot shape, and training goals. Learn how to identify the perfect fit for maximum comfort and performance.",
    publishedDate: "June 5, 2026",
    category: "Guides"
  },
  {
    id: "2",
    title: "Top 7 Running Tips for Beginners",
    excerpt: "Starting your running journey? These practical tips will help you build endurance, avoid injuries, and stay motivated.",
    publishedDate: "May 20, 2026",
    category: "Training"
  },
  {
    id: "3",
    title: "How to Keep Your Sneakers Looking New",
    excerpt: "Simple cleaning and maintenance habits can significantly extend the lifespan of your footwear.",
    publishedDate: "May 2, 2026",
    category: "Care"
  },
  {
    id: "4",
    title: "Why Recovery Matters for Athletes",
    excerpt: "Recovery is just as important as training. Discover techniques to improve performance and prevent burnout.",
    publishedDate: "April 18, 2026",
    category: "Health"
  }
];

export function Blog() {
  return (
    <div className="w-full bg-white">
      <section className="bg-gray-50 py-24 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6"
          >
            StrideX <span className="text-orange-600">Journal</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto"
          >
            Dive into our latest articles, training tips, and stories designed to keep you moving forward.
          </motion.p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col items-start bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 relative"
            >
              <div className="w-full h-64 bg-gray-100 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-200 via-gray-100 to-gray-200 opacity-50" />
                <span className="text-gray-400 font-display text-4xl font-bold opacity-30 select-none">StrideX</span>
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-900 tracking-wider uppercase">
                  {post.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center text-sm text-gray-500 mb-4 font-medium gap-2">
                  <Calendar className="w-4 h-4" />
                  {post.publishedDate}
                </div>
                <h2 className="text-2xl font-bold font-display text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
                  <a href="#">{post.title}</a>
                </h2>
                <p className="text-gray-600 mb-8 flex-grow">
                  {post.excerpt}
                </p>
                <a href="#" className="flex items-center text-orange-600 font-semibold group-hover:gap-2 transition-all">
                  Read Article <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
