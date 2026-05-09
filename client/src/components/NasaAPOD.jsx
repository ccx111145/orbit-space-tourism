import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NasaAPOD({ t }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/nasa/apod');
        if (!res.ok) throw new Error('Failed');
        const json = await res.json();
        setData(json);
      } catch (e) {
        console.warn('NASA APOD fetch failed:', e.message);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-4">
        <div className="flex flex-col items-center gap-4">
          <motion.div
            className="w-12 h-12 border-2 border-stellar-gold/30 border-t-stellar-gold rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-white/30 text-sm font-mono">加载NASA每日天文图...</p>
        </div>
      </section>
    );
  }

  if (!data) return null;

  const isVideo = data.media_type === 'video';

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/5 to-deep-space" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-earth-blue/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto">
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
            NASA · Astronomy Picture of the Day
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
          >
            {t?.nasa?.title || '每日天文图'}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="w-16 h-[2px] bg-gradient-to-r from-stellar-gold via-stellar-gold/50 to-transparent mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/50 text-lg max-w-2xl mx-auto"
          >
            来自NASA的每日宇宙影像，探索宇宙的壮丽与奥秘
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Image/Video */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-deep-space/50 group">
              {isVideo ? (
                <div className="aspect-video">
                  <iframe
                    src={data.url}
                    title={data.title}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              ) : (
                <>
                  <motion.img
                    src={data.url}
                    alt={data.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ maxHeight: '60vh', objectFit: 'cover' }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-space/80 via-transparent to-transparent" />

                  {data.hdurl && (
                    <motion.a
                      href={data.hdurl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="absolute bottom-4 right-4 px-4 py-2 bg-deep-space/80 backdrop-blur-sm border border-white/20 rounded-full text-white/70 text-xs font-mono hover:border-stellar-gold hover:text-stellar-gold transition-all"
                    >
                      🔍 查看高清原图
                    </motion.a>
                  )}
                </>
              )}

              {/* Date badge */}
              <div className="absolute top-4 left-4 px-4 py-2 bg-deep-space/80 backdrop-blur-sm border border-stellar-gold/30 rounded-full">
                <span className="text-stellar-gold text-xs font-mono">{data.date}</span>
              </div>
            </div>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-gradient-to-br from-cosmic-blue/60 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              {/* Title */}
              <div className="flex items-start gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-stellar-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🔭</span>
                </div>
                <div>
                  <h3 className="font-orbitron text-xl text-white mb-1">{data.title}</h3>
                  {data.copyright && (
                    <p className="text-white/40 text-xs font-mono">© {data.copyright}</p>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="relative">
                <motion.div
                  initial={false}
                  animate={{ maxHeight: expanded ? '2000px' : '200px' }}
                  className="overflow-hidden relative"
                >
                  <p className="text-white/60 text-sm leading-relaxed">
                    {data.explanation}
                  </p>
                  {!expanded && (
                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-cosmic-blue/90 to-transparent" />
                  )}
                </motion.div>
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="mt-2 text-stellar-gold text-xs font-mono hover:underline cursor-pointer bg-transparent border-none"
                >
                  {expanded ? '收起' : '展开阅读全文'}
                </button>
              </div>

              {/* Quick Facts */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-xl p-3">
                    <div className="text-white/40 text-xs mb-1">媒体类型</div>
                    <div className="text-white/80 text-sm font-mono">
                      {isVideo ? '🎬 视频' : '📷 图片'}
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3">
                    <div className="text-white/40 text-xs mb-1">日期</div>
                    <div className="text-white/80 text-sm font-mono">{data.date}</div>
                  </div>
                </div>
              </div>

              {/* Service Info */}
              <div className="mt-4 p-4 bg-white/5 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs">🚀</span>
                  <span className="text-white/40 text-xs font-mono">数据来源</span>
                </div>
                <div className="text-white/60 text-xs">
                  NASA Astronomy Picture of the Day (APOD)
                </div>
                <a
                  href="https://apod.nasa.gov/apod/astropix.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-earth-blue text-xs hover:underline"
                >
                  访问NASA官网 →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
