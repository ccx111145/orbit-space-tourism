import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header({ t, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: '体验', label: t?.header?.nav?.[0] || '体验' },
    { id: '预订', label: t?.header?.nav?.[1] || '预订' },
    { id: '关于', label: t?.header?.nav?.[2] || '关于' }
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-deep-space/95 backdrop-blur-xl border-b border-white/10 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <span className="font-orbitron text-2xl font-bold tracking-[0.3em] text-stellar-gold">
                {t?.header?.brand || 'SPACE DRIFT'}
              </span>
              <div className="absolute -inset-2 bg-stellar-gold/20 rounded blur-lg group-hover:bg-stellar-gold/40 transition-colors" />
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item, i) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative font-mono text-sm tracking-wider text-white/60 hover:text-stellar-gold transition-colors py-2 group"
                whileHover={{ y: -2 }}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-stellar-gold group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}

            {/* CTA Button */}
            <motion.a
              href="#预订"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-stellar-gold/20 border border-stellar-gold/50 text-stellar-gold font-mono text-xs tracking-wider rounded-full hover:bg-stellar-gold hover:text-deep-space transition-all duration-300"
            >
              {t?.header?.cta || '立即预订'}
            </motion.a>

            {/* Language Switcher */}
            <div className="relative">
              <motion.button
                onClick={() => setLangOpen(!langOpen)}
                whileHover={{ scale: 1.05 }}
                className="px-3 py-2 border border-white/20 text-white/60 font-mono text-xs tracking-wider rounded hover:border-stellar-gold hover:text-stellar-gold transition-all cursor-pointer bg-transparent"
              >
                {lang === 'zh' ? '中文' : 'EN'}
              </motion.button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-2 bg-deep-space/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-xl"
                  >
                    <button
                      onClick={() => { setLang('zh'); setLangOpen(false); }}
                      className={`block w-full px-4 py-2 text-left font-mono text-sm hover:bg-white/10 transition-colors cursor-pointer bg-transparent border-none ${
                        lang === 'zh' ? 'text-stellar-gold' : 'text-white/60'
                      }`}
                    >
                      中文
                    </button>
                    <button
                      onClick={() => { setLang('en'); setLangOpen(false); }}
                      className={`block w-full px-4 py-2 text-left font-mono text-sm hover:bg-white/10 transition-colors cursor-pointer bg-transparent border-none ${
                        lang === 'en' ? 'text-stellar-gold' : 'text-white/60'
                      }`}
                    >
                      English
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: menuOpen ? 'auto' : 0,
          opacity: menuOpen ? 1 : 0
        }}
        className="md:hidden overflow-hidden bg-deep-space/95 backdrop-blur-xl border-t border-white/10"
      >
        <nav className="flex flex-col p-6 gap-4">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-sm tracking-wider text-white/70 hover:text-stellar-gold transition-colors py-2"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#预订"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-6 py-3 bg-stellar-gold text-deep-space font-mono text-sm tracking-wider rounded-full text-center"
          >
            {t?.header?.cta || '立即预订'}
          </a>

          {/* Mobile Language Switcher */}
          <div className="flex gap-2 mt-4 pt-4 border-t border-white/10">
            <button
              onClick={() => { setLang('zh'); setMenuOpen(false); }}
              className={`flex-1 px-4 py-2 font-mono text-sm rounded border cursor-pointer bg-transparent ${
                lang === 'zh'
                  ? 'border-stellar-gold text-stellar-gold bg-stellar-gold/10'
                  : 'border-white/20 text-white/60 hover:border-white/40'
              }`}
            >
              中文
            </button>
            <button
              onClick={() => { setLang('en'); setMenuOpen(false); }}
              className={`flex-1 px-4 py-2 font-mono text-sm rounded border cursor-pointer bg-transparent ${
                lang === 'en'
                  ? 'border-stellar-gold text-stellar-gold bg-stellar-gold/10'
                  : 'border-white/20 text-white/60 hover:border-white/40'
              }`}
            >
              English
            </button>
          </div>
        </nav>
      </motion.div>
    </motion.header>
  );
}