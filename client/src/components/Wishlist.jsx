import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const experiences = [
  {
    id: 'suborbital',
    name: '亚轨道探险',
    price: '15万',
    image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d85f3?w=400&q=80',
    icon: '🚀'
  },
  {
    id: 'orbital',
    name: '轨道漫步',
    price: '58万',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80',
    icon: '🌍'
  },
  {
    id: 'deepspace',
    name: '深空探索',
    price: '250万',
    image: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400&q=80',
    icon: '🌌'
  }
];

export default function Wishlist({ onAddToBooking }) {
  const [wishlist, setWishlist] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('orbit-wishlist');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Corrupt or hand-edited storage must not take the page down.
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
    } catch (e) {
      console.warn('Discarding unreadable wishlist from localStorage:', e.message);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('orbit-wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist, isLoaded]);

  const addToWishlist = (exp) => {
    if (!wishlist.find(item => item.id === exp.id)) {
      setWishlist([...wishlist, { ...exp, addedAt: new Date().toISOString() }]);
    }
  };

  const removeFromWishlist = (expId) => {
    setWishlist(wishlist.filter(item => item.id !== expId));
  };

  const isInWishlist = (expId) => wishlist.some(item => item.id === expId);

  const handleBook = (exp) => {
    onAddToBooking && onAddToBooking(exp.id);
    setShowModal(true);
  };

  return (
    <>
      {/* Wishlist Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-stellar-gold text-deep-space rounded-full shadow-lg shadow-stellar-gold/30 flex items-center justify-center cursor-pointer border-none"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        {wishlist.length > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {wishlist.length}
          </span>
        )}
      </motion.button>

      {/* Wishlist Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl max-h-[80vh] overflow-hidden"
            >
              <div className="bg-gradient-to-b from-cosmic-blue to-deep-space border border-white/10 rounded-2xl overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💫</span>
                    <h3 className="font-orbitron text-xl text-white">{wishlist.length > 0 ? '愿望清单' : '探索体验'}</h3>
                  </div>
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-stellar-gold hover:text-stellar-gold transition-colors cursor-pointer bg-transparent"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[60vh]">
                  {wishlist.length > 0 ? (
                    <div className="space-y-4">
                      {wishlist.map((item) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10"
                        >
                          <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{item.icon}</span>
                              <span className="font-orbitron text-white">{item.name}</span>
                            </div>
                            <div className="text-stellar-gold font-mono text-sm">¥{item.price}</div>
                          </div>
                          <div className="flex gap-2">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => { handleBook(item); }}
                              className="px-4 py-2 bg-stellar-gold text-deep-space font-mono text-xs rounded-lg hover:bg-stellar-gold/80 transition-colors cursor-pointer border-none"
                            >
                              立即预订
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => removeFromWishlist(item.id)}
                              className="w-10 h-10 rounded-lg border border-red-500/30 text-red-500 flex items-center justify-center hover:bg-red-500/10 transition-colors cursor-pointer bg-transparent"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </motion.button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="text-5xl mb-4">✨</div>
                      <p className="text-white/60 mb-6">还没有添加任何体验到愿望清单</p>
                      <p className="text-white/40 text-sm">点击下面的按钮添加感兴趣的太空体验</p>
                    </div>
                  )}
                </div>

                {/* All Experiences */}
                <div className="p-6 border-t border-white/10">
                  <h4 className="font-orbitron text-sm text-white/60 mb-4">所有体验</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {experiences.map((exp) => (
                      <motion.div
                        key={exp.id}
                        whileHover={{ scale: 1.02 }}
                        className="relative rounded-xl overflow-hidden border border-white/10 bg-white/5 cursor-pointer group"
                        onClick={() => isInWishlist(exp.id) ? removeFromWishlist(exp.id) : addToWishlist(exp)}
                      >
                        <img src={exp.image} alt={exp.name} className="w-full h-20 object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-2xl mb-1">{exp.icon}</span>
                          <span className="font-mono text-xs text-white">{exp.name}</span>
                        </div>
                        <div className="absolute top-2 right-2">
                          {isInWishlist(exp.id) ? (
                            <div className="w-6 h-6 bg-stellar-gold rounded-full flex items-center justify-center">
                              <svg className="w-4 h-4 text-deep-space" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          ) : (
                            <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                              <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v12m0 0l-4-4m4 4l4-4" />
                              </svg>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export { experiences };
