import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const missions = [
  { name: '神舟-22 载人发射', date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), type: '载人有舱' },
  { name: '嫦娥七号 登月任务', date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), type: '探月工程' },
  { name: '天宫空间站 物资补给', date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), type: '空间站补给' },
];

function padZero(num) {
  return String(num).padStart(2, '0');
}

export default function LaunchCountdown({ t }) {
  const [currentMission, setCurrentMission] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const mission = missions[currentMission];

    const updateCountdown = () => {
      const now = new Date();
      const diff = mission.date - now;

      if (diff <= 0) {
        // Only advance if some mission is still ahead, otherwise the effect
        // re-runs on every state change and spins forever.
        const hasUpcoming = missions.some((m) => m.date - now > 0);
        if (hasUpcoming) {
          setCurrentMission((prev) => (prev + 1) % missions.length);
        } else {
          setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        }
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [currentMission]);

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-stellar-gold/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-earth-blue/5 rounded-full blur-[120px]" />

      <div className="relative max-w-5xl mx-auto">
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
            Upcoming Launch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6 tracking-wide"
          >
            {t ? t.countdown.title : '发射倒计时'}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-stellar-gold via-stellar-gold/50 to-transparent mx-auto"
          />
        </motion.div>

        {/* Mission Selector */}
        <div className="flex justify-center gap-4 mb-12">
          {missions.map((mission, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentMission(index)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`px-6 py-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                currentMission === index
                  ? 'bg-stellar-gold/20 border-stellar-gold/50 text-stellar-gold'
                  : 'bg-white/5 border-white/10 text-white/50 hover:border-white/30 hover:text-white/70'
              }`}
            >
              <div className="font-mono text-xs">{mission.type}</div>
            </motion.button>
          ))}
        </div>

        {/* Mission Info */}
        <motion.div
          key={currentMission}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h3 className="font-orbitron text-2xl text-white mb-2">{missions[currentMission].name}</h3>
          <p className="text-white/40 font-mono text-sm">
            {missions[currentMission].date.toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 md:gap-10"
        >
          {[
            { value: timeLeft.days, label: t ? t.countdown.days : '天' },
            { value: timeLeft.hours, label: t ? t.countdown.hours : '时' },
            { value: timeLeft.minutes, label: t ? t.countdown.minutes : '分' },
            { value: timeLeft.seconds, label: t ? t.countdown.seconds : '秒' },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="relative">
                <div className="w-20 h-24 md:w-28 md:h-32 bg-gradient-to-b from-cosmic-blue/80 to-deep-space/90 border border-white/10 rounded-xl flex items-center justify-center overflow-hidden">
                  <motion.span
                    key={item.value}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="font-mono text-4xl md:text-5xl font-bold text-stellar-gold"
                  >
                    {padZero(item.value)}
                  </motion.span>
                  <div className="absolute inset-x-0 top-1/2 h-[1px] bg-white/5" />
                </div>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 bg-deep-space">
                  <span className="font-mono text-xs text-white/40">{item.label}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Live Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <span className="font-mono text-xs text-red-400">{t ? t.countdown.live : '实时追踪中'}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
