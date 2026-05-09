import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const upcomingLaunches = [
  { name: '神舟-22', date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), location: '酒泉卫星中心', type: '载人航天' },
  { name: '天舟-8号', date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), location: '文昌发射场', type: '物资补给' },
  { name: '嫦娥七号', date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), location: '文昌发射场', type: '探月工程' },
  { name: '巡天望远镜', date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), location: '西昌发射场', type: '空间科学' },
];

function padZero(num) {
  return String(num).padStart(2, '0');
}

function LaunchCard({ launch, isActive, onClick, accentColor }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = launch.date - new Date();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [launch.date]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      onClick={onClick}
      className={`relative p-6 rounded-2xl border cursor-pointer transition-all duration-500 ${
        isActive
          ? 'bg-white/10 border-stellar-gold/50'
          : 'bg-white/5 border-white/10 hover:border-white/30'
      }`}
    >
      {isActive && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-12 rounded-r-full"
          style={{ backgroundColor: accentColor }}
        />
      )}

      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-orbitron text-lg text-white mb-1">{launch.name}</h3>
          <p className="text-white/40 text-xs font-mono">{launch.location}</p>
        </div>
        <span
          className="px-3 py-1 rounded-full text-xs font-mono"
          style={{
            backgroundColor: `${accentColor}20`,
            color: accentColor
          }}
        >
          {launch.type}
        </span>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-white/10">
              {[
                { value: timeLeft.days, label: '天' },
                { value: timeLeft.hours, label: '时' },
                { value: timeLeft.minutes, label: '分' },
                { value: timeLeft.seconds, label: '秒' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div
                    className="font-mono text-2xl font-bold"
                    style={{ color: accentColor }}
                  >
                    {padZero(item.value)}
                  </div>
                  <div className="text-white/40 text-xs">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function LaunchCountdownWidget({ t }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative">
      {/* Main Widget */}
      <motion.div
        layout
        className="relative bg-gradient-to-br from-cosmic-blue/80 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden"
      >
        {/* Header */}
        <div
          className="p-6 border-b border-white/10 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1), transparent)'
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-stellar-gold/20 flex items-center justify-center">
                  <span className="text-xl">🚀</span>
                </div>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-deep-space">
                  <span className="absolute inset-0 rounded-full bg-green-500 animate-ping" />
                </span>
              </div>
              <div>
                <h3 className="font-orbitron text-white">发射倒计时</h3>
                <p className="text-white/40 text-xs font-mono">实时更新</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center cursor-pointer bg-transparent"
            >
              <motion.svg
                animate={{ rotate: isExpanded ? 180 : 0 }}
                className="w-4 h-4 text-white/60"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </motion.svg>
            </motion.button>
          </div>
        </div>

        {/* Current Launch Countdown */}
        <div className="p-6">
          <div className="text-center mb-6">
            <p className="text-white/40 text-sm mb-2">{upcomingLaunches[activeIndex].location}</p>
            <h4 className="font-orbitron text-2xl text-white mb-2">{upcomingLaunches[activeIndex].name}</h4>
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-mono"
              style={{
                backgroundColor: 'rgba(212, 175, 55, 0.2)',
                color: '#d4af37'
              }}
            >
              {upcomingLaunches[activeIndex].type}
            </span>
          </div>

          <CountdownTimer targetDate={upcomingLaunches[activeIndex].date} />

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-xs text-white/40 mb-2">
              <span>今日发射预告</span>
              <span>{activeIndex + 1}/{upcomingLaunches.length}</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                layout
                className="h-full bg-stellar-gold rounded-full"
                style={{ width: `${((activeIndex + 1) / upcomingLaunches.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Expanded List */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10"
            >
              <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
                {upcomingLaunches.map((launch, i) => (
                  <LaunchCard
                    key={i}
                    launch={launch}
                    isActive={activeIndex === i}
                    onClick={() => setActiveIndex(i)}
                    accentColor="#d4af37"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Floating Badge */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute -top-2 -right-2 px-3 py-1 bg-red-500 text-white text-xs font-mono rounded-full shadow-lg"
      >
        LIVE
      </motion.div>
    </div>
  );
}

function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = targetDate - new Date();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="grid grid-cols-4 gap-3">
      {[
        { value: timeLeft.days, label: '天' },
        { value: timeLeft.hours, label: '时' },
        { value: timeLeft.minutes, label: '分' },
        { value: timeLeft.seconds, label: '秒' },
      ].map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="relative"
        >
          <div className="bg-white/5 rounded-xl p-3 text-center border border-white/10">
            <motion.span
              key={item.value}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="font-orbitron text-3xl md:text-4xl font-bold text-stellar-gold block"
            >
              {padZero(item.value)}
            </motion.span>
            <span className="text-white/40 text-xs font-mono">{item.label}</span>
          </div>
          {i < 3 && (
            <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 text-stellar-gold/50 text-xl">:</span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export { LaunchCountdownWidget };
