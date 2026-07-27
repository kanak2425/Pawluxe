import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShieldCheck, Plus, X, Heart, PawPrint } from 'lucide-react';
import { REVIEWS_DATA } from '../data/mockData';
import { Review } from '../types';

export const ReviewsSection: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS_DATA);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newReview, setNewReview] = useState({
    ownerName: '',
    petName: '',
    petBreed: '',
    rating: 5,
    comment: '',
    serviceUsed: 'Full Grooming'
  });

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.ownerName || !newReview.comment) return;

    const createdReview: Review = {
      id: `rev-${Date.now()}`,
      ownerName: newReview.ownerName,
      petName: newReview.petName || 'Fluffy',
      petBreed: newReview.petBreed || 'Mixed Breed',
      petPhoto: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200',
      rating: newReview.rating,
      date: 'Just now',
      comment: newReview.comment,
      serviceUsed: newReview.serviceUsed,
      verified: true
    };

    setReviewsList([createdReview, ...reviewsList]);
    setShowAddModal(false);
    setNewReview({
      ownerName: '',
      petName: '',
      petBreed: '',
      rating: 5,
      comment: '',
      serviceUsed: 'Full Grooming'
    });
  };

  return (
    <section id="reviews" className="py-24 bg-[#FAFAF8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div>
            <span className="px-4 py-1.5 rounded-full bg-coral-100 text-[#FF9E80] text-xs font-bold uppercase tracking-wider">
              Loved by Pets & Owners
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2C2C2C] mt-3">
              Pet Tag Reviews
            </h2>
            <p className="text-gray-600 mt-2 text-base">
              Real stories from our happy furry clients and their loving parents.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 rounded-full bg-white border border-gray-200 hover:border-sky-300 text-gray-800 text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
          >
            <Plus size={16} className="text-[#5AB8FF]" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Floating Pet Tag Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviewsList.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 0.5,
                y: { duration: 4 + (idx % 3), repeat: Infinity, ease: 'easeInOut' }
              }}
              className="relative p-6 rounded-[28px] bg-white/80 border border-white backdrop-blur-xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all flex flex-col justify-between"
            >
              {/* Pet Tag Hole Loop Accent at Top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-tr from-[#5AB8FF] to-[#63D8B4] p-[2px] shadow-sm">
                <div className="w-full h-full bg-[#FAFAF8] rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-gray-300" />
                </div>
              </div>

              <div>
                {/* Header: Pet Photo & Name */}
                <div className="flex items-center gap-3 mb-4 pt-1">
                  <img
                    src={rev.petPhoto}
                    alt={rev.petName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#5AB8FF]/30"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-bold text-sm text-[#2C2C2C]">
                      {rev.petName} &bull; <span className="text-gray-500 font-normal">{rev.petBreed}</span>
                    </h3>
                    <p className="text-[11px] font-semibold text-gray-500">
                      Parent: {rev.ownerName}
                    </p>
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(rev.rating)].map((_, s) => (
                    <Star key={s} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                  <span className="text-[10px] text-gray-400 font-medium ml-1">
                    {rev.date}
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs text-gray-600 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Service Tag Footer */}
              <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-semibold text-gray-500">
                <span className="px-2.5 py-1 rounded-full bg-sky-50 text-[#5AB8FF]">
                  {rev.serviceUsed}
                </span>
                {rev.verified && (
                  <span className="flex items-center gap-1 text-[#63D8B4]">
                    <ShieldCheck size={13} />
                    <span>Verified</span>
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Review Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md rounded-[28px] p-6 bg-white border border-gray-100 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-lg text-[#2C2C2C]">Share Your Spa Review</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-gray-400 hover:text-gray-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddReviewSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={newReview.ownerName}
                  onChange={e => setNewReview({ ...newReview, ownerName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200"
                  placeholder="e.g. Sarah Jenkins"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Pet Name</label>
                  <input
                    type="text"
                    value={newReview.petName}
                    onChange={e => setNewReview({ ...newReview, petName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200"
                    placeholder="e.g. Waffles"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Breed</label>
                  <input
                    type="text"
                    value={newReview.petBreed}
                    onChange={e => setNewReview({ ...newReview, petBreed: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200"
                    placeholder="e.g. Goldendoodle"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Your Review</label>
                <textarea
                  required
                  rows={3}
                  value={newReview.comment}
                  onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200"
                  placeholder="Tell us about your pet's experience!"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white font-bold cursor-pointer shadow-md"
              >
                Post Review
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </section>
  );
};
