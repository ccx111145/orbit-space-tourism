import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function ExperienceCard({ experience, index }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      whileHover={{ y: -12, transition: { duration: 0.4, ease: "easeOut" } }}
      className="group relative cursor-pointer w-full h-full"
      onClick={() => navigate(`/experience/${experience.id}`)}
    >
      {/* Dynamic Glow Behind Card */}
      <div className="absolute -inset-0.5 bg-gradient-to-b from-stellar-gold/0 via-stellar-gold/10 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* Glassmorphism Card Body */}
      <div className="relative h-full flex flex-col bg-glass-gradient backdrop-blur-glass border-t border-l border-glass-border rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.6)] group-hover:border-stellar-gold/30 group-hover:shadow-[0_30px_60px_rgba(0,0,0,0.8)] transition-all duration-700">

        {/* Top Image Section with Sleek Overlay */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <motion.img
            src={experience.image}
            alt={experience.name}
            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.15]"
            loading="lazy"
          />
          {/* Obsidian Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/40 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-700" />

          {/* Minimalist Badge */}
          <div className="absolute top-6 left-6">
            <div className="backdrop-blur-md bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-stellar-gold">
                {experience.type === 'suborbital' ? 'Sub-Orbital' : experience.type === 'orbital' ? 'Orbital' : 'Deep Space'}
              </span>
            </div>
          </div>
        </div>

        {/* Content Section - Luxury Formatting */}
        <div className="flex flex-col flex-grow p-8 -mt-16 z-10">

          {/* Price Tag positioned over the image/content edge */}
          <div className="flex justify-between items-end mb-6">
            <h3 className="font-orbitron tracking-wider text-2xl font-bold text-white group-hover:text-stellar-gold transition-colors duration-500 drop-shadow-md">
              {experience.name}
            </h3>
            <div className="text-right">
              <div className="font-mono text-xs text-white/40 tracking-widest uppercase mb-1">Starting at</div>
              <div className="font-inter text-xl text-stellar-gold font-light">
                ¥{(experience.price / 10000).toFixed(0)}w
              </div>
            </div>
          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-white/10 to-transparent mb-6" />

          <p className="text-white/50 text-sm font-light leading-relaxed mb-8 flex-grow line-clamp-3">
            {experience.description}
          </p>

          {/* Footer Metrics & CTA */}
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-white/5 group-hover:border-stellar-gold/40 transition-colors">
                <svg className="w-3.5 h-3.5 text-stellar-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="font-mono text-[11px] text-white/50 tracking-widest">{experience.duration}</span>
            </div>

            <div className="flex items-center gap-2 overflow-hidden group/btn">
              <span className="font-mono text-[11px] text-stellar-gold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 uppercase tracking-widest">
                Discover
              </span>
              <div className="w-10 h-[1px] bg-stellar-gold/30 group-hover:bg-stellar-gold group-hover:w-16 transition-all duration-500" />
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default function Experiences({ experiences, loading, t }) {
  return (
    <section id="体验" className="bg-[#050508] py-32 px-4 relative overflow-hidden">

      {/* Minimalist Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40" />

      <div className="relative max-w-7xl mx-auto z-10">

        {/* Luxury Headers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-stellar-gold" />
              <p className="font-mono text-stellar-gold text-[10px] tracking-[0.5em] uppercase">
                {t?.experiences?.title ? 'Curated Voyages' : 'Curated Voyages'}
              </p>
            </div>
            <h2 className="font-orbitron font-bold text-4xl md:text-5xl lg:text-6xl text-white tracking-wide leading-tight">
              {t?.experiences?.title || '尊耀航线'}
            </h2>
          </div>

          <div className="text-right pb-2">
            <p className="text-white/40 font-inter font-light text-sm max-w-xs md:max-w-sm tracking-wide leading-relaxed">
              {t?.experiences?.subtitle || '每一条轨道都经过精密计算，每一次眺望都是人类对于未知边界的礼赞。'}
            </p>
          </div>
        </motion.div>

        {/* Loading State or Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border border-stellar-gold/20" />
              <motion.div
                className="absolute inset-0 rounded-full border-t border-r border-stellar-gold"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <p className="text-stellar-gold/60 font-mono text-xs tracking-[0.3em] uppercase">Initializing Routes</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16">
            {experiences.map((exp, index) => (
              <ExperienceCard key={exp.id} experience={exp} index={index} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}