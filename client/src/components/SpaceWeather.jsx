import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function generateSimulatedWeather() {
  const kpIndex = (Math.random() * 7).toFixed(1);
  const solarWindSpeed = (300 + Math.random() * 500).toFixed(0);
  const solarWindDensity = (1 + Math.random() * 15).toFixed(1);
  const bzComponent = ((Math.random() - 0.5) * 20).toFixed(1);
  const xRayFlare = ['A', 'B', 'C', 'M', 'X'][Math.floor(Math.random() * 5)];
  const xRayValue = (Math.random() * 9 + 1).toFixed(1);
  const protonFlux = (Math.random() * 50).toFixed(1);
  const electronFlux = (Math.random() * 1000).toFixed(0);

  let stormLevel = '平静';
  if (kpIndex > 6) stormLevel = '强地磁暴';
  else if (kpIndex > 4) stormLevel = '中等地磁活动';
  else if (kpIndex > 2) stormLevel = '轻微扰动';

  return {
    timestamp: new Date().toISOString(),
    kpIndex,
    stormLevel,
    solarWind: {
      speed: solarWindSpeed,
      density: solarWindDensity,
      bz: bzComponent,
    },
    xRay: {
      class: xRayFlare,
      flux: xRayValue,
    },
    protonFlux,
    electronFlux,
    auroraProbability: kpIndex > 4 ? '高' : kpIndex > 2 ? '中等' : '低',
  };
}

function ProgressBar({ value, max, color = '#d4af37', label, unit }) {
  const pct = Math.min(100, (value / max) * 100);

  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-white/40 text-xs">{label}</span>
        <span className="text-white/70 text-xs font-mono">{value} {unit}</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5 }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
        />
      </div>
    </div>
  );
}

function DataCard({ title, children, accentColor = '#d4af37' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-cosmic-blue/60 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-2xl p-5"
    >
      <h4
        className="font-orbitron text-sm font-bold mb-4 flex items-center gap-2"
        style={{ color: accentColor }}
      >
        <span className="w-1.5 h-4 rounded-full" style={{ backgroundColor: accentColor }} />
        {title}
      </h4>
      {children}
    </motion.div>
  );
}

export default function SpaceWeather({ t }) {
  const [weather, setWeather] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchWeather = () => {
    setWeather(generateSimulatedWeather());
    setLastUpdate(new Date());
  };

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!weather) {
    return (
      <section className="py-32 px-4 relative">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-stellar-gold/30 border-t-stellar-gold rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/40 text-sm">获取太空天气数据...</p>
        </div>
      </section>
    );
  }

  const kpColor =
    weather.kpIndex > 6 ? '#ef4444' :
    weather.kpIndex > 4 ? '#f59e0b' :
    weather.kpIndex > 2 ? '#22c55e' : '#4a90d9';

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-stellar-gold/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[120px]" />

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
            Space Weather
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
          >
            {t?.weather?.title || '实时太空天气'}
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
            className="text-white/50 text-lg"
          >
            太阳活动 · 地磁指数 · 极光概率
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Kp Index */}
          <DataCard title="地磁活动指数 Kp" accentColor={kpColor}>
            <div className="text-center mb-4">
              <div
                className="font-orbitron text-5xl font-bold mb-2"
                style={{ color: kpColor }}
              >
                {weather.kpIndex}
              </div>
              <div className="text-white/50 text-sm">{weather.stormLevel}</div>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(weather.kpIndex / 9) * 100}%` }}
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, #22c55e 0%, #f59e0b 50%, #ef4444 100%)`
                }}
              />
            </div>
            <div className="flex justify-between mt-1 text-[10px] text-white/30">
              <span>平静</span>
              <span>活跃</span>
              <span>风暴</span>
            </div>
          </DataCard>

          {/* Solar Wind */}
          <DataCard title="太阳风参数" accentColor="#f59e0b">
            <ProgressBar
              label="风速"
              value={weather.solarWind.speed}
              max={800}
              color="#f59e0b"
              unit="km/s"
            />
            <ProgressBar
              label="粒子密度"
              value={weather.solarWind.density}
              max={20}
              color="#ff9500"
              unit="p/cm³"
            />
            <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/10">
              <span className="text-white/40 text-xs">Bz 分量</span>
              <span className="font-mono text-sm" style={{ color: parseFloat(weather.solarWind.bz) < 0 ? '#ef4444' : '#22c55e' }}>
                {weather.solarWind.bz} nT
              </span>
            </div>
          </DataCard>

          {/* X-Ray Flare */}
          <DataCard title="太阳X射线耀斑" accentColor="#ff4444">
            <div className="flex items-end gap-2 mb-4 justify-center">
              <div className="text-center">
                <div className="font-orbitron text-4xl font-bold text-white">
                  {weather.xRay.class}
                </div>
                <div className="text-white/40 text-xs mt-1">级别</div>
              </div>
              <div className="text-white/30 text-xl mb-2">·</div>
              <div className="text-center">
                <div className="font-mono text-2xl font-bold text-white/80">
                  {weather.xRay.flux}
                </div>
                <div className="text-white/40 text-xs mt-1">x10⁻⁷ W/m²</div>
              </div>
            </div>
          </DataCard>

          {/* Particle Flux */}
          <DataCard title="高能粒子通量" accentColor="#a855f7">
            <ProgressBar
              label="质子通量 (>10MeV)"
              value={weather.protonFlux}
              max={100}
              color="#a855f7"
              unit="pfu"
            />
            <ProgressBar
              label="电子通量 (>2MeV)"
              value={weather.electronFlux}
              max={2000}
              color="#c084fc"
              unit="pfu"
            />
          </DataCard>

          {/* Aurora Forecast */}
          <DataCard title="极光预报" accentColor="#22c55e">
            <div className="text-center">
              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-5xl mb-3"
              >
                🌌
              </motion.div>
              <div
                className="font-orbitron text-2xl font-bold mb-2"
                style={{
                  color: weather.auroraProbability === '高' ? '#22c55e' :
                         weather.auroraProbability === '中等' ? '#f59e0b' : '#ef4444'
                }}
              >
                {weather.auroraProbability}
              </div>
              <div className="text-white/40 text-sm">极光可见概率</div>
            </div>
          </DataCard>

          {/* Update Info */}
          <DataCard title="数据源" accentColor="#4a90d9">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-white/40">数据来源</span>
                <span className="text-white/70 font-mono text-xs">NOAA SWPC 模拟</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">更新时间</span>
                <span className="text-white/70 font-mono text-xs">
                  {lastUpdate?.toLocaleTimeString('zh-CN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">更新频率</span>
                <span className="text-white/70 font-mono text-xs">每30秒</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={fetchWeather}
                className="w-full mt-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white/60 text-xs hover:border-stellar-gold/50 hover:text-stellar-gold transition-all cursor-pointer"
              >
                🔄 刷新数据
              </motion.button>
            </div>
          </DataCard>
        </div>

        {/* Warning Banner */}
        {parseFloat(weather.kpIndex) > 5 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <div className="text-red-400 font-orbitron text-sm">地磁暴警报</div>
                <div className="text-red-400/60 text-sm">
                  当前Kp={weather.kpIndex}，可能影响卫星通信和GPS定位
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
