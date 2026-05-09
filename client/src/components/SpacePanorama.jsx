import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ── 视点模式 ── */
const VIEW_MODES = [
  { id: 'earth', label: '俯瞰地球', icon: '🌍', desc: '从穹顶舱直视地球表面' },
  { id: 'stars', label: '深空星野', icon: '✨', desc: '望向无尽的宇宙深处' },
  { id: 'dawn', label: '轨道日出', icon: '🌅', desc: '每90分钟一次的日出' },
];

/* ── 热点标注 ── */
const HOTSPOTS = {
  earth: [
    { id: 'ocean', x: 35, y: 55, label: '太平洋', detail: '此刻穹顶舱正掠过太平洋上空，下方是地球上最浩瀚的水域。' },
    { id: 'cloud', x: 65, y: 30, label: '云层系统', detail: '从400公里高空看，云层如同白色大理石纹理铺展在大气中。' },
    { id: 'atmosphere', x: 50, y: 15, label: '大气辉光', detail: '地平线上那层薄薄的蓝色光晕，是保护所有生命的大气层边缘。' },
  ],
  stars: [
    { id: 'milkyway', x: 40, y: 40, label: '银河带', detail: '没有大气干扰，银河呈现出你从未见过的清晰与壮丽。' },
    { id: 'satellite', x: 70, y: 25, label: '过境卫星', detail: '在轨道上，你会频繁看到其他航天器从头顶划过。' },
  ],
  dawn: [
    { id: 'sunrise', x: 15, y: 40, label: '日出线', detail: '空间站每90分钟绕地球一圈，这意味着每天能看到16次日出。' },
    { id: 'terminator', x: 50, y: 50, label: '晨昏线', detail: '这条明暗交界线以每小时1600公里的速度扫过地球表面。' },
  ],
};

export default function SpacePanorama({ t }) {
  const [viewMode, setViewMode] = useState('earth');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [showIntro, setShowIntro] = useState(true);
  const [hoveredHotspot, setHoveredHotspot] = useState(null);
  const containerRef = useRef(null);

  /* ── 鼠标视差 ── */
  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  }, []);

  /* ── 自动切回地球视角 ── */
  useEffect(() => {
    if (viewMode === 'earth') return;
    const timer = setTimeout(() => setViewMode('earth'), 25000);
    return () => clearTimeout(timer);
  }, [viewMode]);

  /* ── 星空粒子 ── */
  const stars = useRef(
    [...Array(200)].map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      twinkle: 3 + Math.random() * 5,
      delay: Math.random() * 3,
    }))
  ).current;

  /* ── 计算各图层视差偏移 ── */
  const parallax = (depth) => ({
    x: mousePos.x * depth * 30,
    y: mousePos.y * depth * 20,
  });

  return (
    <section
      id="虚拟导览"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen flex items-center justify-center overflow-hidden cursor-crosshair select-none"
    >
      {/* ═══ 第0层：深空背景 ═══ */}
      <div className="absolute inset-0 bg-deep-space" />

      {/* 星空粒子 */}
      {stars.map((star, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: 0,
            animation: `twinkle ${star.twinkle}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}

      {/* ═══ 第1层：地球（中心窗） ═══ */}

      {/* 地球视图 */}
      <AnimatePresence>
        {viewMode === 'earth' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center"
            style={{
              transform: `translate(${parallax(1).x}px, ${parallax(1).y}px)`,
            }}
          >
            {/* 地球影像 */}
            <div
              className="absolute"
              style={{
                width: '120vmin',
                height: '120vmin',
                borderRadius: '50%',
                backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80)',
                backgroundSize: '200% 100%',
                backgroundPosition: 'center',
                animation: 'earthRotate 60s linear infinite',
                boxShadow: `
                  inset 0 0 120px rgba(10,10,15,0.6),
                  0 0 80px rgba(74,144,217,0.15),
                  0 0 200px rgba(74,144,217,0.08)
                `,
              }}
            />

            {/* 大气辉光 */}
            <div
              className="absolute rounded-full"
              style={{
                width: '122vmin',
                height: '122vmin',
                background: 'radial-gradient(circle, transparent 47%, rgba(74,144,217,0.12) 48%, rgba(74,144,217,0.25) 49%, transparent 51%)',
                filter: 'blur(8px)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 星空视图 */}
      <AnimatePresence>
        {viewMode === 'stars' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 flex items-center justify-center"
            style={{ transform: `translate(${parallax(0.5).x}px, ${parallax(0.5).y}px)` }}
          >
            {/* 银河带渐变 */}
            <div
              className="absolute w-[200%] h-[60%]"
              style={{
                background: 'linear-gradient(150deg, transparent 20%, rgba(100,120,200,0.06) 30%, rgba(180,160,220,0.04) 45%, transparent 60%, rgba(120,140,200,0.05) 70%, transparent 80%)',
                transform: 'rotate(-25deg)',
                filter: 'blur(40px)',
              }}
            />
            {/* 亮星 */}
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${20 + (i * 67) % 80}%`,
                  top: `${15 + (i * 43) % 70}%`,
                  width: 2 + (i % 3),
                  height: 2 + (i % 3),
                  background: i % 4 === 0 ? '#d4af37' : i % 3 === 0 ? '#ffffff' : '#aaccff',
                  boxShadow: `0 0 ${4 + i % 6}px currentColor`,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 日出视图 */}
      <AnimatePresence>
        {viewMode === 'dawn' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
            style={{ transform: `translate(${parallax(0.7).x}px, ${parallax(0.7).y}px)` }}
          >
            {/* 日出弧光 */}
            <div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse 80% 60% at 25% 55%, rgba(255,180,60,0.35) 0%, rgba(255,120,30,0.12) 20%, rgba(255,80,20,0.04) 40%, transparent 60%)',
              }}
            />
            {/* 地球暗面 */}
            <div
              className="absolute"
              style={{
                width: '100vmin',
                height: '100vmin',
                borderRadius: '50%',
                left: '15%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle at 70% 50%, #0a1520 0%, #060d14 40%, #030810 100%)',
                boxShadow: 'inset 0 0 100px rgba(0,0,0,0.8)',
              }}
            />
            {/* 太阳光点 */}
            <div
              className="absolute rounded-full"
              style={{
                left: '14%',
                top: '48%',
                width: '12vmin',
                height: '12vmin',
                background: 'white',
                boxShadow: '0 0 60px rgba(255,200,100,0.9), 0 0 150px rgba(255,150,50,0.5), 0 0 300px rgba(255,100,30,0.25)',
              }}
            />
            {/* 城市灯光 */}
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${18 + Math.random() * 30}%`,
                  top: `${45 + Math.random() * 20}%`,
                  width: 1 + Math.random(),
                  height: 1 + Math.random(),
                  background: '#ffcc80',
                  opacity: 0.3 + Math.random() * 0.5,
                  animation: `twinkle ${2 + Math.random() * 3}s ease-in-out ${Math.random() * 2}s infinite`,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ 第2层：穹顶舷窗框架 ═══ */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <radialGradient id="frameGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(30,35,45,0.1)" />
              <stop offset="42%" stopColor="rgba(30,35,45,0.15)" />
              <stop offset="43%" stopColor="rgba(40,45,55,0.95)" />
              <stop offset="44%" stopColor="rgba(60,65,75,0.98)" />
              <stop offset="45%" stopColor="rgba(40,45,55,0.9)" />
              <stop offset="100%" stopColor="rgba(20,22,30,0.98)" />
            </radialGradient>
            <filter id="frameShadow">
              <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor="rgba(0,0,0,0.5)" />
            </filter>
          </defs>

          {/* 中央大圆窗 */}
          <circle cx="50" cy="50" r="28" fill="none" stroke="rgba(60,65,75,0.9)" strokeWidth="0.8" filter="url(#frameShadow)" />
          <circle cx="50" cy="50" r="27.2" fill="none" stroke="rgba(80,85,95,0.4)" strokeWidth="0.15" />

          {/* 周围6个梯形舷窗 */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 50 + Math.cos(rad) * 36;
            const cy = 50 + Math.sin(rad) * 36;
            const size = 8;
            const w = size * 0.85;
            const h = size * 1.15;

            return (
              <g key={i} transform={`translate(${cx},${cy}) rotate(${angle})`}>
                {/* 外层框 */}
                <rect
                  x={-w / 2 - 0.6}
                  y={-h / 2 - 0.6}
                  width={w + 1.2}
                  height={h + 1.2}
                  rx={1}
                  fill="none"
                  stroke="rgba(60,65,75,0.85)"
                  strokeWidth="0.6"
                />
                {/* 内层窗 */}
                <rect
                  x={-w / 2}
                  y={-h / 2}
                  width={w}
                  height={h}
                  rx={0.8}
                  fill="rgba(20,25,35,0.3)"
                  stroke="rgba(80,85,95,0.35)"
                  strokeWidth="0.15"
                />
                {/* 十字框架 */}
                <line x1={0} y1={-h / 2} x2={0} y2={h / 2} stroke="rgba(60,65,75,0.5)" strokeWidth="0.2" />
                <line x1={-w / 2} y1={0} x2={w / 2} y2={0} stroke="rgba(60,65,75,0.5)" strokeWidth="0.2" />
              </g>
            );
          })}

          {/* 结构连接肋 */}
          {[30, 90, 150, 210, 270, 330].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 50 + Math.cos(rad) * 27.5;
            const y1 = 50 + Math.sin(rad) * 27.5;
            const x2 = 50 + Math.cos(rad) * 33.5;
            const y2 = 50 + Math.sin(rad) * 33.5;
            return (
              <line
                key={i}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgba(50,55,65,0.7)"
                strokeWidth="0.4"
              />
            );
          })}

          {/* 铆钉细节 */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const cx = 50 + Math.cos(rad) * 27.6;
            const cy = 50 + Math.sin(rad) * 27.6;
            return (
              <circle key={i} cx={cx} cy={cy} r="0.25" fill="rgba(100,105,115,0.6)" />
            );
          })}

          {/* 外圈遮罩 - 把非窗户区域变暗 */}
          <rect x="0" y="0" width="100" height="100" fill="url(#frameGrad)" />
        </svg>
      </div>

      {/* ═══ 第3层：舱内氛围 ═══ */}
      <div className="absolute inset-0 pointer-events-none z-5">
        {/* 四角暗角 */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 40%, rgba(10,10,15,0.5) 70%, rgba(10,10,15,0.85) 100%)',
          }}
        />
        {/* 舱内微弱的环境光反射 */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[30%]"
          style={{
            background: 'linear-gradient(to top, rgba(30,35,50,0.3) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ═══ 热点标注 ═══ */}
      {HOTSPOTS[viewMode]?.map((spot) => (
        <div
          key={spot.id}
          className="absolute z-20"
          style={{
            left: `${spot.x}%`,
            top: `${spot.y}%`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          {/* 标注点 */}
          <motion.button
            className="relative w-5 h-5 rounded-full border border-stellar-gold/50 bg-stellar-gold/10 backdrop-blur-sm cursor-pointer pointer-events-auto"
            whileHover={{ scale: 1.4, backgroundColor: 'rgba(212,175,55,0.3)' }}
            onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
            onMouseEnter={() => setHoveredHotspot(spot.id)}
            onMouseLeave={() => setHoveredHotspot(null)}
          >
            <motion.span
              className="absolute inset-0 rounded-full border border-stellar-gold/30"
              animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.button>

          {/* 悬停标签 */}
          <AnimatePresence>
            {(hoveredHotspot === spot.id || activeHotspot === spot.id) && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="absolute left-1/2 -translate-x-1/2 mt-3 whitespace-nowrap pointer-events-none"
              >
                <span className="font-mono text-xs text-stellar-gold bg-deep-space/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-stellar-gold/30">
                  {activeHotspot === spot.id ? spot.detail : spot.label}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}

      {/* ═══ UI 覆盖层 ═══ */}

      {/* 首次提示 */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ delay: 1 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 text-center"
          >
            <p className="font-orbitron text-white/60 text-sm tracking-wider mb-3">{t?.panorama?.intro || '移动光标探索 · 点击光点查看细节'}</p>
            <motion.button
              onClick={() => setShowIntro(false)}
              className="font-mono text-xs text-stellar-gold/70 hover:text-stellar-gold transition-colors bg-transparent border-none cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              [ {t?.panorama?.gotIt || '知道了'} ]
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 视点切换器 */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2"
      >
        {VIEW_MODES.map((mode) => (
          <motion.button
            key={mode.id}
            onClick={() => { setViewMode(mode.id); setActiveHotspot(null); }}
            whileHover={{ scale: 1.08, x: -3 }}
            whileTap={{ scale: 0.95 }}
            className={`group flex items-center gap-3 px-4 py-2.5 rounded-full border backdrop-blur-sm transition-all duration-300 bg-transparent cursor-pointer ${
              viewMode === mode.id
                ? 'border-stellar-gold/60 bg-stellar-gold/15 text-stellar-gold'
                : 'border-white/10 bg-deep-space/60 text-white/40 hover:border-white/25 hover:text-white/70'
            }`}
          >
            <span className="text-lg">{mode.icon}</span>
            <span className="font-orbitron text-xs tracking-wider whitespace-nowrap">
              {t?.panorama?.modes?.[VIEW_MODES.findIndex(m => m.id === mode.id)] || mode.label}
            </span>
            {viewMode === mode.id && (
              <motion.span layoutId="activeView" className="w-1.5 h-1.5 rounded-full bg-stellar-gold" />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* 位置信息条 */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute top-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-deep-space/70 backdrop-blur-md border border-white/10 rounded-full px-5 py-2"
      >
        <span className="font-mono text-[10px] text-white/40 tracking-wider uppercase">{t?.panorama?.location || 'ISS Cupola · 穹顶舱'}</span>
        <span className="w-[1px] h-3 bg-white/20" />
        <span className="font-mono text-[10px] text-stellar-gold tracking-wider">海拔 400 km</span>
        <span className="w-[1px] h-3 bg-white/20" />
        <span className="font-mono text-[10px] text-white/40 tracking-wider">
          {viewMode === 'earth' ? (t?.panorama?.modes?.[0] || '对地观测') : viewMode === 'stars' ? (t?.panorama?.modes?.[1] || '深空指向') : (t?.panorama?.modes?.[2] || '轨道黎明')}
        </span>
      </motion.div>

      {/* 详情浮层 */}
      <AnimatePresence>
        {activeHotspot && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 max-w-md"
          >
            <div className="bg-deep-space/90 backdrop-blur-xl border border-stellar-gold/30 rounded-2xl px-6 py-5 shadow-2xl shadow-stellar-gold/5">
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-0.5">
                  {HOTSPOTS[viewMode]?.find(s => s.id === activeHotspot)?.icon || '📍'}
                </span>
                <div>
                  <h3 className="font-orbitron text-sm text-stellar-gold mb-1.5 tracking-wider">
                    {HOTSPOTS[viewMode]?.find(s => s.id === activeHotspot)?.label}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {HOTSPOTS[viewMode]?.find(s => s.id === activeHotspot)?.detail}
                  </p>
                </div>
              </div>
              <motion.button
                onClick={() => setActiveHotspot(null)}
                className="absolute top-3 right-3 w-6 h-6 rounded-full border border-white/20 text-white/50 hover:text-stellar-gold hover:border-stellar-gold/50 transition-colors flex items-center justify-center bg-transparent cursor-pointer font-mono text-xs"
              >
                ✕
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CSS 动画注入 */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 1; }
        }
        @keyframes earthRotate {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
      `}</style>
    </section>
  );
}
