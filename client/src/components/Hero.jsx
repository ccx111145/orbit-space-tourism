import React, { useEffect, useState, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero({ t }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacityFade = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-deep-space">
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 scale-[1.15]"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=2560&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          x: mousePos.x * 0.5,
          y: mousePos.y * 0.5,
          y: yParallax
        }}
      />

      {/* Luxury Cinematic Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/40 via-[#050508]/60 to-[#050508] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#050508]/80 to-[#050508] pointer-events-none" />

      {/* Main Content Container - Glassmorphism */}
      <motion.div
        style={{ opacity: opacityFade }}
        className="relative z-10 flex flex-col items-center w-full px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative max-w-5xl mx-auto p-12 md:p-20 rounded-[40px] bg-glass-gradient backdrop-blur-glass border-t border-l border-glass-border shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
        >
          {/* Subtle inner glow */}
          <div className="absolute inset-0 rounded-[40px] shadow-[inset_0_0_80px_rgba(229,211,179,0.03)] pointer-events-none" />

          <motion.div className="text-center relative z-10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 1.5, ease: "easeInOut" }}
              className="w-12 h-[1px] bg-stellar-gold mx-auto mb-6 opacity-60"
            />

            <p className="text-stellar-gold font-mono text-[10px] md:text-xs tracking-[0.5em] mb-8 uppercase opacity-80 font-light">
              {t?.hero?.subtitle || 'Dawn of Interstellar Luxury'}
            </p>

            <h1 className="font-orbitron font-black text-6xl md:text-8xl lg:text-9xl tracking-[0.15em] mb-8 leading-tight">
              <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">OR</span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-stellar-gold via-[#FFF2D8] to-stellar-gold-dark drop-shadow-[0_0_30px_rgba(229,211,179,0.2)]">BIT</span>
            </h1>

            <p className="text-white/60 font-inter font-light text-lg md:text-xl max-w-2xl mx-auto mb-12 tracking-wide leading-relaxed">
              {t?.hero?.title || '极致奢华的平流层之旅，开启属于你的星尘盛宴。'}
            </p>

            {/* Premium CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.a
                href="#预订"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative overflow-hidden px-12 py-5 bg-stellar-gold/10 border border-stellar-gold/40 text-stellar-gold font-mono text-xs tracking-[0.3em] uppercase rounded-full backdrop-blur-md group transition-all duration-500 hover:bg-stellar-gold hover:text-deep-space"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] skew-x-[-45deg] group-hover:animate-[shine_1.5s_ease]" />
                <span className="relative z-10">{t?.hero?.cta1 || '预约启程'}</span>
              </motion.a>

              <motion.a
                href="#体验"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-12 py-5 bg-glass border border-glass-border text-white/70 font-mono text-xs tracking-[0.3em] uppercase rounded-full backdrop-blur-md transition-all duration-500 hover:text-white hover:border-white/30"
              >
                {t?.hero?.cta2 || '探索星舰'}
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-stellar-gold/50 to-transparent" />
        <span className="text-stellar-gold/40 text-[9px] font-mono tracking-[0.4em] uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}