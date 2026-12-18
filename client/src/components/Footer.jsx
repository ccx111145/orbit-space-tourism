import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Footer({ t }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );

    const footer = document.querySelector('footer');
    if (footer) observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return (
    <footer id="关于" className="relative py-32 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-stellar-gold/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="grid md:grid-cols-3 gap-16 mb-20">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="font-orbitron text-3xl font-bold text-stellar-gold tracking-[0.3em]">SPACE DRIFT</span>
              <div className="w-2 h-2 rounded-full bg-stellar-gold animate-pulse" />
            </div>
            <p className="text-white/50 leading-relaxed mb-6">
              {t?.footer?.tagline || '超越地球，触及星辰。Space Drift为您提供最奢华、最安全的太空旅游体验，让人类成为真正的星际物种。'}
            </p>
            <div className="flex items-center gap-2">
              <span className="w-8 h-[1px] bg-stellar-gold/50" />
              <span className="text-stellar-gold/60 font-mono text-xs tracking-wider">{t?.footer?.slogan || '人类一小步，文明一大步'}</span>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-orbitron text-sm font-semibold text-white mb-6 tracking-wider flex items-center gap-3">
              <span className="w-1 h-4 bg-stellar-gold" />
              {t?.footer?.contact || '联系方式'}
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-stellar-gold mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-white/50">中国北京市朝阳区望京街道太空探索中心</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-stellar-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:orbit@spaceexploration.com" className="text-white/50 hover:text-stellar-gold transition-colors">
                  orbit@spaceexploration.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-stellar-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-white/50">+86 10 8888 8888</span>
              </div>
            </div>
          </motion.div>

          {/* Partners */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-orbitron text-sm font-semibold text-white mb-6 tracking-wider flex items-center gap-3">
              <span className="w-1 h-4 bg-stellar-gold" />
              {t?.footer?.partners || '合作伙伴'}
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {['SpaceX', 'Blue Origin', 'NASA', 'ESA'].map((partner, i) => (
                <motion.div
                  key={partner}
                  initial={{ opacity: 0 }}
                  animate={visible ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-2 text-white/40 hover:text-stellar-gold transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <span className="font-mono text-xs">{partner}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-white/10 mb-12"
        >
          {[
            { value: '128', label: '成功任务' },
            { value: '100%', label: '安全记录' },
            { value: '500+', label: '旅客体验' },
            { value: '400km', label: '飞行高度' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <motion.div
                className="font-orbitron text-3xl md:text-4xl font-bold text-stellar-gold mb-2"
                initial={{ scale: 0 }}
                animate={visible ? { scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
              >
                {stat.value}
              </motion.div>
              <div className="text-white/40 font-mono text-xs tracking-wider uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-white/30 font-mono text-xs">
            © 2026 Space Drift Space Tourism. {t?.footer?.copyright || 'All rights reserved.'}
          </p>
          <div className="flex items-center gap-6">
            {['隐私政策', '服务条款', 'Cookie设置'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-white/30 font-mono text-xs hover:text-stellar-gold transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}