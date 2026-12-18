import React, { useEffect, useState, useMemo, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';

const experienceData = {
  suborbital: {
    id: 'suborbital',
    name: '亚轨道探险',
    subtitle: 'Suborbital Adventure',
    price: 150000,
    duration: '3小时',
    height: '110km',
    type: 'suborbital',
    tagline: '踏入太空的第一步',
    description: '搭载先进航天器穿越大气层，体验8分钟失重状态，俯瞰地球弧形轮廓。包含专业航天员培训和全程VIP服务。',
    longDescription: '亚轨道飞行是人类进入太空的最梦幻起点。当火箭引擎点火，您将在12分钟内穿越大气层，抵达距地球110公里的高空。在这片从未有人类踏足的领域，您将体验真正的失重，感受宇宙的浩瀚与地球的脆弱。8分钟的完全失重状态，将是您人生中最难忘的体验。',
    features: [
      { icon: '🚀', title: '火箭发射', desc: '亲自体验SpaceX载人舱发射' },
      { icon: '⚓', title: '失重体验', desc: '8分钟完全失重状态' },
      { icon: '🌍', title: '地球弧度', desc: '肉眼可见地球曲面' },
      { icon: '👨‍🚀', title: '航天员培训', desc: '专业航天员全程指导' },
      { icon: '🍽️', title: '太空美食', desc: '特制太空食品体验' },
      { icon: '📸', title: '太空摄影', desc: '珍贵太空影像记录' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1516849841032-87cbac4d85f3?w=800&q=80',
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80',
      'https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d85f3?w=1200&q=80',
    bgImage: 'https://images.unsplash.com/photo-1516849841032-87cbac4d85f3?w=1920&q=80',
    accentColor: '#4a90d9'
  },
  orbital: {
    id: 'orbital',
    name: '轨道漫步',
    subtitle: 'Orbital Journey',
    price: 580000,
    duration: '5天',
    height: '400km',
    type: 'orbital',
    tagline: '在星空中生活',
    description: '入住国际空间站，在400公里高度俯瞰地球。参与太空漫步，体验完整的宇航员生活。包含太空食品和居住舱。',
    longDescription: '在距地面400公里的轨道上，国际空间站以每小时28000公里的速度环绕地球。在这里，您每天可以看到16次日出日落，俯瞰地球上最壮丽的景色。参与真正的太空漫步，在星空中系着安全绳自由漂浮。这不仅是一次旅行，更是一次对人类极限的挑战和突破。',
    features: [
      { icon: '🏠', title: '空间站入住', desc: '国际空间站标准舱位' },
      { icon: '🚶', title: '太空漫步', desc: '真实太空行走体验' },
      { icon: '🌅', title: '16次日出', desc: '每日欣赏16次日出日落' },
      { icon: '🔬', title: '科学实验', desc: '参与太空微重力实验' },
      { icon: '🍜', title: '太空食品', desc: '多样化太空食品' },
      { icon: '📡', title: '地空通讯', desc: '与地面实时视频连线' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80',
      'https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80',
    bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80',
    accentColor: '#d4af37'
  },
  deepspace: {
    id: 'deepspace',
    name: '深空探索',
    subtitle: 'Deep Space Exploration',
    price: 2500000,
    duration: '14天',
    height: '384,400km',
    type: 'deepspace',
    tagline: '超越文明的边界',
    description: '超越月球轨道，抵达引力平衡点。体验真正的深空寂静，欣赏地球微小的蓝点。终极奢华的太空探索体验。',
    longDescription: '这是人类文明最远的足迹。超越月球轨道，抵达地球与太阳引力的平衡点——拉格朗日点。在这里，地球只是一个微小的蓝点，太阳系在您周围缓缓展开。没有大气层的阻隔，没有地球磁场的保护，只有无尽的宇宙和深邃的寂静。这是最极致的奢华，最纯粹的探索。',
    features: [
      { icon: '🌌', title: '深空飞行', desc: '超越月球轨道距离' },
      { icon: '📍', title: '拉格朗日点', desc: '引力平衡点停留' },
      { icon: '🪐', title: '地球全景', desc: '从深空回望地球' },
      { icon: '🔇', title: '宇宙寂静', desc: '体验真正的寂静' },
      { icon: '✨', title: '星空观测', desc: '无大气干扰星空' },
      { icon: '👽', title: '未来视角', desc: '重新审视人类文明' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&q=80',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1200&q=80',
    bgImage: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=1920&q=80',
    accentColor: '#9333ea'
  }
};

// 粒子背景组件
function ParticleField({ count = 50 }) {
  const particles = useMemo(() =>
    [...Array(count)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: 3 + Math.random() * 5,
      delay: Math.random() * 3
    })), []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size
          }}
          animate={{
            opacity: [0.1, 0.5, 0.1],
            scale: [1, 1.5, 1],
            y: [0, -30, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}

// 3D 悬浮卡片
function FloatCard({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 图片画廊
function Gallery({ images, accentColor }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative">
      <motion.div
        key={activeIndex}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative aspect-[16/10] rounded-2xl overflow-hidden"
      >
        <img
          src={images[activeIndex]}
          alt="Gallery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-space/60 via-transparent to-transparent" />
      </motion.div>

      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => setActiveIndex(i)}
            whileHover={{ scale: 1.2 }}
            className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
              activeIndex === i ? 'bg-white w-6' : 'bg-white/30 hover:bg-white/50'
            }`}
            style={activeIndex === i ? { backgroundColor: accentColor } : {}}
          />
        ))}
      </div>

      <div className="absolute -top-4 -right-4 w-24 h-24 border border-white/10 rounded-2xl rotate-6" />
      <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-white/10 rounded-2xl -rotate-6" />
    </div>
  );
}

// 统计数据卡片
function StatCard({ value, label, accentColor }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-center">
        <div
          className="font-orbitron text-3xl md:text-4xl font-bold mb-2"
          style={{ color: accentColor }}
        >
          {value}
        </div>
        <div className="text-white/50 text-xs font-mono uppercase tracking-wider">{label}</div>
        <div
          className="absolute bottom-0 left-0 right-0 h-[2px] opacity-50"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`
          }}
        />
      </div>
    </motion.div>
  );
}

// 特性卡片
function FeatureCard({ feature, index, accentColor }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{
        scale: 1.02,
        borderColor: accentColor,
        boxShadow: `0 0 40px ${accentColor}20`
      }}
      className="relative group p-6 bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-sm border border-white/10 rounded-2xl transition-all duration-500 overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at top left, ${accentColor}10, transparent 50%)`
        }}
      />

      <div className="relative">
        <motion.div
          whileHover={{ rotate: 360, scale: 1.2 }}
          transition={{ duration: 0.6 }}
          className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4"
        >
          <span className="text-2xl">{feature.icon}</span>
        </motion.div>

        <h3 className="font-orbitron text-lg font-semibold text-white mb-2 group-hover:text-white transition-colors">
          {feature.title}
        </h3>
        <p className="text-white/40 text-sm leading-relaxed">
          {feature.desc}
        </p>
      </div>

      <div
        className="absolute bottom-0 left-0 w-full h-[1px] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`
        }}
      />
    </motion.div>
  );
}

// 流程步骤
function ProcessStep({ step, title, desc, isLast, accentColor }) {
  return (
    <div className="flex gap-6 relative">
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex items-center justify-center relative z-10"
          style={{
            boxShadow: `0 0 30px ${accentColor}30`
          }}
        >
          <span className="font-orbitron text-lg font-bold" style={{ color: accentColor }}>
            {step}
          </span>
        </motion.div>

        {!isLast && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[2px] h-full -mt-4">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="w-full h-full"
              style={{
                background: `linear-gradient(to bottom, ${accentColor}50, ${accentColor}10)`
              }}
            />
          </div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="flex-1 pb-12"
      >
        <h3 className="font-orbitron text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-white/50 leading-relaxed">{desc}</p>
      </motion.div>
    </div>
  );
}

// 价格卡片
function PriceCard({ price, accentColor }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`
        }}
      />

      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-10 blur-3xl" style={{ background: accentColor }} />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full opacity-10 blur-3xl" style={{ background: accentColor }} />

      <div className="relative text-center">
        <div className="text-white/40 font-mono text-sm mb-2">起步价格</div>
        <div className="flex items-baseline justify-center gap-1 mb-2">
          <span className="text-white/60">¥</span>
          <span className="font-orbitron text-5xl md:text-6xl font-bold" style={{ color: accentColor }}>
            {(price / 10000).toFixed(0)}
          </span>
          <span className="text-white/60 text-xl">万</span>
        </div>
        <div className="text-white/30 text-xs">每人一价 · 全包服务</div>
      </div>
    </motion.div>
  );
}

export default function ExperienceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const experience = experienceData[id];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    if (!experience) {
      navigate('/', { replace: true });
      return;
    }
    window.scrollTo(0, 0);
  }, [id, experience, navigate]);

  if (!experience) return null;

  const handleBack = () => navigate('/');
  const handleBook = () => {
    navigate('/');
    setTimeout(() => {
      const el = document.getElementById('预订');
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-deep-space overflow-x-hidden">
      {/* Hero Section */}
      <motion.section
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative h-[100vh] overflow-hidden"
      >
        {/* Background Image with Parallax */}
        <motion.div
          className="absolute inset-0 scale-110"
          style={{
            backgroundImage: `url(${experience.bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        {/* Gradient Overlays */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-deep-space/30 via-deep-space/50 to-deep-space" />
          <div className="absolute inset-0 bg-gradient-to-r from-deep-space/80 via-transparent to-deep-space/80" />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 50% 0%, ${experience.accentColor}15 0%, transparent 50%)`
            }}
          />
        </div>

        {/* Particles */}
        <ParticleField count={80} />

        {/* Navigation */}
        <nav className="relative z-50 flex justify-between items-center px-8 py-6">
          <motion.button
            onClick={handleBack}
            whileHover={{ x: -5 }}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-colors backdrop-blur-sm">
              <svg className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <span className="font-mono text-sm text-white/60 group-hover:text-white transition-colors">返回</span>
          </motion.button>

          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-orbitron text-2xl font-bold tracking-[0.3em] text-stellar-gold"
          >
            SPACE DRIFT
          </motion.span>

          <motion.button
            onClick={handleBook}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 rounded-full border backdrop-blur-sm transition-all duration-300"
            style={{
              backgroundColor: `${experience.accentColor}20`,
              borderColor: `${experience.accentColor}50`
            }}
          >
            <span className="font-mono text-sm" style={{ color: experience.accentColor }}>立即预订</span>
          </motion.button>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 h-[calc(100vh-100px)] flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-4"
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider border"
              style={{
                backgroundColor: `${experience.accentColor}15`,
                borderColor: `${experience.accentColor}40`,
                color: experience.accentColor
              }}
            >
              {experience.subtitle}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-orbitron text-6xl md:text-8xl font-black text-white mb-6 tracking-wider"
          >
            {experience.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-mono text-xl md:text-2xl mb-12"
            style={{ color: experience.accentColor }}
          >
            {experience.tagline}
          </motion.p>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 md:gap-12"
          >
            {[
              { value: experience.height, label: '飞行高度' },
              { value: experience.duration, label: '任务时长' },
              { value: `¥${(experience.price / 10000).toFixed(0)}万`, label: '起步价' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="text-center group"
              >
                <div
                  className="font-mono text-2xl md:text-3xl font-bold mb-1 transition-all duration-300"
                  style={{ color: experience.accentColor }}
                >
                  {stat.value}
                </div>
                <div className="text-white/40 text-xs font-mono uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-white/30 text-xs font-mono tracking-wider uppercase">Scroll</span>
              <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center pt-2">
                <motion.div
                  animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1 h-2 rounded-full"
                  style={{ backgroundColor: experience.accentColor }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Introduction Section */}
      <section className="relative py-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/5 to-deep-space" />

        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <FloatCard className="order-2 lg:order-1">
              <div className="space-y-8">
                <div>
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="inline-block font-mono text-xs tracking-[0.3em] mb-4"
                    style={{ color: experience.accentColor }}
                  >
                    EXPERIENCE
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
                  >
                    体验简介
                  </motion.h2>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-white/60 text-lg leading-relaxed"
                >
                  {experience.longDescription}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl"
                >
                  <div className="text-white/40 text-sm mb-2">价格包含</div>
                  <div className="flex flex-wrap gap-2">
                    {['专业培训', '全程VIP服务', '航天服装', '保险保障', '纪念影像'].map((item, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/60 font-mono"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <motion.button
                  onClick={handleBook}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-orbitron text-sm tracking-wider transition-all duration-300"
                  style={{
                    backgroundColor: experience.accentColor,
                    color: '#0a0a0f'
                  }}
                >
                  立即预订
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.button>
              </div>
            </FloatCard>

            {/* Gallery */}
            <FloatCard className="order-1 lg:order-2" delay={0.2}>
              <Gallery images={experience.gallery} accentColor={experience.accentColor} />
            </FloatCard>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-4">
        <div className="absolute inset-0">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-20 blur-[150px]"
            style={{ backgroundColor: experience.accentColor }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span
              className="inline-block font-mono text-xs tracking-[0.3em] mb-4"
              style={{ color: experience.accentColor }}
            >
              WHAT'S INCLUDED
            </span>
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white">
              独特体验
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experience.features.map((feature, i) => (
              <FeatureCard
                key={i}
                feature={feature}
                index={i}
                accentColor={experience.accentColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative py-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span
              className="inline-block font-mono text-xs tracking-[0.3em] mb-4"
              style={{ color: experience.accentColor }}
            >
              JOURNEY
            </span>
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white">
              任务流程
            </h2>
          </motion.div>

          <div className="pl-4">
            {[
              { step: '01', title: '专业培训', desc: '为期一周的专业航天培训，包括失重适应、应急演练与舱内设备操作。' },
              { step: '02', title: '发射升空', desc: '搭载最先进的载人航天器，感受超越音速的极致加速度。' },
              { step: '03', title: '太空体验', desc: '抵达目标高度，展开一系列太空活动：失重漂移、地球观测、太空摄影。' },
              { step: '04', title: '返航着陆', desc: '安全返回地球，穿越大气层的壮观景象将成为永久的记忆。' }
            ].map((item, i) => (
              <ProcessStep
                key={item.step}
                {...item}
                isLast={i === 3}
                accentColor={experience.accentColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 px-4">
        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '12+', label: '成功任务' },
              { value: '100%', label: '安全记录' },
              { value: '500+', label: '旅客体验' },
              { value: '400km', label: '最高轨道' }
            ].map((stat, i) => (
              <FloatCard key={i} delay={i * 0.1}>
                <div className="text-center p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
                  <div
                    className="font-orbitron text-3xl font-bold mb-2"
                    style={{ color: experience.accentColor }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-white/40 text-xs font-mono uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </FloatCard>
            ))}
          </div>
        </div>
      </section>

      {/* Price Section */}
      <section className="relative py-32 px-4">
        <div className="absolute inset-0">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-[150px]"
            style={{ backgroundColor: experience.accentColor }}
          />
        </div>

        <div className="relative max-w-lg mx-auto">
          <PriceCard price={experience.price} accentColor={experience.accentColor} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-center"
          >
            <motion.button
              onClick={handleBook}
              whileHover={{ scale: 1.05, boxShadow: `0 0 60px ${experience.accentColor}40` }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 rounded-2xl font-orbitron text-lg font-bold tracking-wider transition-all duration-300"
              style={{
                backgroundColor: experience.accentColor,
                color: '#0a0a0f',
                boxShadow: `0 0 40px ${experience.accentColor}30`
              }}
            >
              立即预订 · 开启星际之旅
            </motion.button>

            <p className="mt-4 text-white/30 text-sm font-mono">
              24小时内专属客服联系您确认细节
            </p>
          </motion.div>
        </div>
      </section>

      {/* Related Experiences */}
      <section className="relative py-20 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-orbitron text-2xl font-bold text-white">
              更多体验
            </h2>
          </motion.div>

          <div className="flex justify-center gap-6 flex-wrap">
            {Object.values(experienceData)
              .filter(exp => exp.id !== id)
              .map((exp) => (
                <motion.button
                  key={exp.id}
                  onClick={() => navigate(`/experience/${exp.id}`)}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group relative w-64 overflow-hidden rounded-2xl"
                >
                  <img
                    src={exp.image}
                    alt={exp.name}
                    className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-deep-space/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="font-orbitron text-lg text-white mb-1">{exp.name}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 text-sm font-mono">¥{(exp.price / 10000).toFixed(0)}万起</span>
                      <span
                        className="text-xs px-2 py-1 rounded-full"
                        style={{
                          backgroundColor: `${exp.accentColor}20`,
                          color: exp.accentColor
                        }}
                      >
                        查看详情
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10 text-center">
        <p className="text-white/30 font-mono text-sm">
          © 2026 Space Drift Space Tourism · 超越地球 · 触及星辰
        </p>
      </footer>

      {/* Floating CTA */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      >
        <motion.button
          onClick={handleBook}
          whileHover={{ scale: 1.05, boxShadow: `0 0 60px ${experience.accentColor}50` }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 rounded-full font-orbitron text-sm tracking-wider backdrop-blur-xl transition-all duration-300"
          style={{
            backgroundColor: experience.accentColor,
            color: '#0a0a0f',
            boxShadow: `0 0 40px ${experience.accentColor}40`
          }}
        >
          立即预订
        </motion.button>
      </motion.div>
    </div>
  );
}
