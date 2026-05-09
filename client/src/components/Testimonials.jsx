import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: '张明远',
    title: '企业家',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    rating: 5,
    date: '2026年4月',
    experience: '轨道漫步',
    content: '从400公里的高空俯瞰地球，那种震撼无法用言语形容。当空间站划过北京上空时，我能看到城市的灯光，这种视角彻底改变了我对世界的认知。',
    highlight: '改变人生的体验'
  },
  {
    id: 2,
    name: '李星辰',
    title: '天体物理学家',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    rating: 5,
    date: '2026年3月',
    experience: '深空探索',
    content: '作为科学家，我本以为自己已经足够了解宇宙。但在拉格朗日点看到的星空，没有任何大气折射的纯净星空，让我重新找回了童年仰望星空时的感动。',
    highlight: '最纯净的星空'
  },
  {
    id: 3,
    name: '王海涛',
    title: '探险家',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    rating: 5,
    date: '2026年2月',
    experience: '亚轨道飞行',
    content: '8分钟的失重体验是我这辈子最接近鸟儿飞翔的时刻。教练员的专业指导让整个过程既安全又充满刺激。回来后我立刻预约了下一次。',
    highlight: '最刺激的失重体验'
  },
  {
    id: 4,
    name: '陈雅琳',
    title: '艺术家',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    rating: 5,
    date: '2026年1月',
    experience: '轨道漫步',
    content: '在太空的5天里，我创作了系列作品《蓝色星球》。从太空看地球，那种脆弱又美丽的感觉深深震撼了我。希望每个人都能亲眼看到这幅景象。',
    highlight: '艺术创作的灵感'
  }
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-stellar-gold' : 'text-white/20'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials({ t }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-40 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/5 to-deep-space" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-stellar-gold/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-earth-blue/5 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-stellar-gold text-xs tracking-[0.4em] mb-4 uppercase"
          >
            Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6 tracking-wide"
          >
            {t ? t.testimonials.title : '旅客评价'}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-stellar-gold via-stellar-gold/50 to-transparent mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            {t ? t.testimonials.subtitle : '来自真实旅客的星际旅程分享'}
          </motion.p>
        </motion.div>

        {/* Testimonial Card */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-gradient-to-b from-cosmic-blue/60 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row gap-8">
                {/* Avatar Section */}
                <div className="flex flex-col items-center md:items-start gap-4">
                  <div className="relative">
                    <img
                      src={testimonials[activeIndex].avatar}
                      alt={testimonials[activeIndex].name}
                      className="w-24 h-24 rounded-full object-cover border-2 border-stellar-gold/30"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-stellar-gold text-deep-space font-mono text-xs px-2 py-1 rounded">
                      {testimonials[activeIndex].experience}
                    </div>
                  </div>
                  <div className="text-center md:text-left">
                    <div className="font-orbitron text-lg text-white">{testimonials[activeIndex].name}</div>
                    <div className="text-white/40 text-sm font-mono">{testimonials[activeIndex].title}</div>
                    <div className="text-white/30 text-xs font-mono mt-1">{testimonials[activeIndex].date}</div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-1">
                  <StarRating rating={testimonials[activeIndex].rating} />
                  <p className="text-white/70 text-lg leading-relaxed mt-4 mb-6">
                    "{testimonials[activeIndex].content}"
                  </p>
                  <div className="inline-flex items-center gap-2 bg-stellar-gold/10 border border-stellar-gold/30 rounded-full px-4 py-2">
                    <svg className="w-4 h-4 text-stellar-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-stellar-gold text-sm font-mono">{testimonials[activeIndex].highlight}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-8">
            <motion.button
              onClick={prev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:border-stellar-gold hover:text-stellar-gold transition-colors cursor-pointer bg-transparent"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  whileHover={{ scale: 1.2 }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === index
                      ? 'bg-stellar-gold w-6'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:border-stellar-gold hover:text-stellar-gold transition-colors cursor-pointer bg-transparent"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10"
        >
          {[
            { value: '4.9', label: t ? t.testimonials.rating : '平均评分' },
            { value: '500+', label: t ? t.testimonials.experience : '旅客体验' },
            { value: '98%', label: t ? t.testimonials.recommend : '推荐率' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-orbitron text-3xl md:text-4xl font-bold text-stellar-gold">{stat.value}</div>
              <div className="text-white/40 font-mono text-xs mt-2 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
