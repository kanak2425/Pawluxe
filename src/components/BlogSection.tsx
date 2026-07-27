import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, User, ArrowRight, X, Sparkles } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { BlogPost } from '../types';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 bg-[#FAFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-4 py-1.5 rounded-full bg-sky-100 text-[#5AB8FF] text-xs font-bold uppercase tracking-wider">
            Groomer Secrets & Care Advice
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C2C2C] mt-3">
            Pet Care & Wellness Journal
          </h2>
          <p className="text-gray-600 mt-3 text-base">
            Expert guidance on coat maintenance, dental hygiene, nutrition, and home spa tips straight from our master stylists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-[28px] overflow-hidden bg-white/80 border border-white backdrop-blur-xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all flex flex-col justify-between"
            >
              <div>
                {/* Article Image Header */}
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-extrabold text-gray-800 shadow-md">
                    {post.category}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-gray-500 font-semibold mb-3">
                    <span className="flex items-center gap-1">
                      <Clock size={13} className="text-[#5AB8FF]" />
                      <span>{post.readTime}</span>
                    </span>
                    <span>&bull;</span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#2C2C2C] group-hover:text-[#5AB8FF] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-gray-600 mt-2.5 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read Article Action */}
              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => setSelectedPost(post)}
                  className="w-full py-3 rounded-2xl bg-gray-50 border border-gray-200 hover:bg-gradient-to-r hover:from-[#5AB8FF] hover:to-[#63D8B4] hover:text-white hover:border-transparent text-gray-800 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Article Reader Modal */}
      {selectedPost && (
        <AnimatePresence>
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl max-h-[85vh] rounded-[32px] bg-white border border-gray-100 shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Header Image */}
              <div className="relative h-64 w-full shrink-0">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 backdrop-blur-md text-gray-800 shadow-lg hover:bg-white cursor-pointer"
                >
                  <X size={18} />
                </button>
                <div className="absolute bottom-4 left-6 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-extrabold text-gray-800">
                  {selectedPost.category}
                </div>
              </div>

              {/* Article Content */}
              <div className="p-8 overflow-y-auto space-y-4 text-gray-700">
                <div className="flex items-center gap-3 text-xs text-gray-500 font-semibold">
                  <span>Written by {selectedPost.author}</span>
                  <span>&bull;</span>
                  <span>{selectedPost.date}</span>
                  <span>&bull;</span>
                  <span>{selectedPost.readTime}</span>
                </div>

                <h2 className="text-2xl font-extrabold text-[#2C2C2C]">
                  {selectedPost.title}
                </h2>

                <div className="text-sm leading-relaxed whitespace-pre-line text-gray-600 pt-2 border-t border-gray-100">
                  {selectedPost.content}
                </div>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
      )}
    </section>
  );
};
