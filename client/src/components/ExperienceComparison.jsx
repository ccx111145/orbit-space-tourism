import React, { useState } from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    id: 'suborbital',
    name: '亚轨道探险',
    subtitle: 'Suborbital',
    price: 150000,
    duration: '3小时',
    height: '110km',
    type: 'suborbital',
    accentColor: '#4a90d9',
    features: {
      altitude: { value: '110km', label: '飞行高度', highlight: false },
      duration: { value: '3小时', label: '任务时长', highlight: false },
      weightless: { value: '8分钟', label: '失重时间', highlight: true },
      training: { value: '3天', label: '培训时长', highlight: false },
      meals: { value: '1餐', label: '太空餐食', highlight: false },
      photo: { value: '10张', label: '纪念照片', highlight: false },
      certificate: { value: '✓', label: '太空证书', highlight: true },
      spacewalk: { value: '✗', label: '太空漫步', highlight: false },
      issStay: { value: '✗', label: '空间站入住', highlight: false },
      returnView: { value: '✓', label: '地球弧度', highlight: true },
    }
  },
  {
    id: 'orbital',
    name: '轨道漫步',
    subtitle: 'Orbital',
    price: 580000,
    duration: '5天',
    height: '400km',
    type: 'orbital',
    accentColor: '#d4af37',
    features: {
      altitude: { value: '400km', label: '飞行高度', highlight: true },
      duration: { value: '5天', label: '任务时长', highlight: true },
      weightless: { value: '全程', label: '失重时间', highlight: true },
      training: { value: '7天', label: '培训时长', highlight: false },
      meals: { value: '15餐', label: '太空餐食', highlight: true },
      photo: { value: '100张', label: '纪念照片', highlight: true },
      certificate: { value: '✓', label: '太空证书', highlight: true },
      spacewalk: { value: '✓', label: '太空漫步', highlight: true },
      issStay: { value: '✓', label: '空间站入住', highlight: true },
      returnView: { value: '✓', label: '地球弧度', highlight: true },
    }
  },
  {
    id: 'deepspace',
    name: '深空探索',
    subtitle: 'Deep Space',
    price: 2500000,
    duration: '14天',
    height: '384,400km',
    type: 'deepspace',
    accentColor: '#9333ea',
    features: {
      altitude: { value: '38.4万km', label: '飞行高度', highlight: true },
      duration: { value: '14天', label: '任务时长', highlight: true },
      weightless: { value: '全程', label: '失重时间', highlight: true },
      training: { value: '14天', label: '培训时长', highlight: true },
      meals: { value: '42餐', label: '太空餐食', highlight: true },
      photo: { value: '500张', label: '纪念照片', highlight: true },
      certificate: { value: '✓', label: '太空证书', highlight: true },
      spacewalk: { value: '✓', label: '太空漫步', highlight: true },
      issStay: { value: '✓', label: '空间站入住', highlight: true },
      returnView: { value: '✓', label: '地球全景', highlight: true },
    }
  }
];

const featureLabels = [
  { key: 'altitude', label: '飞行高度' },
  { key: 'duration', label: '任务时长' },
  { key: 'weightless', label: '失重时间' },
  { key: 'training', label: '培训时长' },
  { key: 'meals', label: '太空餐食' },
  { key: 'photo', label: '纪念照片' },
  { key: 'certificate', label: '太空证书' },
  { key: 'spacewalk', label: '太空漫步' },
  { key: 'issStay', label: '空间站入住' },
  { key: 'returnView', label: '地球视角' },
];

export default function ExperienceComparison({ t }) {
  const [hoveredExp, setHoveredExp] = useState(null);
  const [selectedExp, setSelectedExp] = useState(null);

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-earth-blue/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-stellar-gold/5 rounded-full blur-[120px]" />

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
            Compare
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
          >
            {t?.compare?.title || '体验对比'}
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
            {t?.compare?.subtitle || '选择最适合您的太空之旅'}
          </motion.p>
        </motion.div>

        {/* Experience Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredExp(exp.id)}
              onHoverEnd={() => setHoveredExp(null)}
              onClick={() => setSelectedExp(selectedExp === exp.id ? null : exp.id)}
              className={`relative cursor-pointer transition-all duration-500 ${
                selectedExp === exp.id ? 'scale-105' : hoveredExp === exp.id ? 'scale-102' : ''
              }`}
            >
              {/* Glow Effect */}
              <div
                className="absolute -inset-1 rounded-2xl blur-xl opacity-0 transition-opacity duration-500"
                style={{
                  background: exp.accentColor,
                  opacity: hoveredExp === exp.id || selectedExp === exp.id ? 0.2 : 0
                }}
              />

              {/* Card */}
              <div
                className="relative h-full bg-gradient-to-b from-cosmic-blue/80 to-deep-space/90 backdrop-blur-xl border rounded-2xl overflow-hidden transition-all duration-500"
                style={{
                  borderColor: hoveredExp === exp.id || selectedExp === exp.id ? exp.accentColor : 'rgba(255,255,255,0.1)'
                }}
              >
                {/* Header */}
                <div
                  className="p-6 text-center relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${exp.accentColor}20, transparent)`
                  }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{ background: exp.accentColor }}
                  />

                  <h3 className="font-orbitron text-2xl font-bold text-white mb-1">{exp.name}</h3>
                  <p className="text-white/40 text-xs font-mono mb-4">{exp.subtitle}</p>

                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-white/60">¥</span>
                    <span
                      className="font-orbitron text-4xl font-bold"
                      style={{ color: exp.accentColor }}
                    >
                      {(exp.price / 10000).toFixed(0)}
                    </span>
                    <span className="text-white/60">万</span>
                  </div>

                  {exp.type === 'orbital' && (
                    <div className="absolute top-4 right-4 px-2 py-1 rounded-full bg-stellar-gold/20 border border-stellar-gold/50">
                      <span className="text-stellar-gold text-xs font-mono">推荐</span>
                    </div>
                  )}
                </div>

                {/* Quick Stats */}
                <div className="p-6 space-y-3 border-t border-white/10">
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-sm">飞行高度</span>
                    <span className="font-mono text-white">{exp.height}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-sm">任务时长</span>
                    <span className="font-mono text-white">{exp.duration}</span>
                  </div>
                </div>

                {/* CTA */}
                <div className="p-6 pt-0">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-xl font-orbitron text-sm tracking-wider transition-all duration-300 cursor-pointer border-none"
                    style={{
                      backgroundColor: exp.accentColor,
                      color: '#0a0a0f'
                    }}
                  >
                    选择此体验
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-b from-cosmic-blue/60 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
        >
          {/* Table Header */}
          <div className="grid grid-cols-[200px_1fr_1fr_1fr] border-b border-white/10">
            <div className="p-4 bg-white/5">
              <span className="text-white/60 text-sm font-mono">对比项目</span>
            </div>
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                className="p-4 text-center"
              >
                <span
                  className="font-orbitron text-sm font-bold"
                  style={{ color: exp.accentColor }}
                >
                  {exp.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Table Rows */}
          {featureLabels.map((feature, index) => (
            <motion.div
              key={feature.key}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`grid grid-cols-[200px_1fr_1fr_1fr] border-b border-white/5 ${
                index % 2 === 0 ? 'bg-white/[0.02]' : ''
              }`}
            >
              <div className="p-4 flex items-center">
                <span className="text-white/60 text-sm">{feature.label}</span>
              </div>
              {experiences.map((exp) => {
                const featureData = exp.features[feature.key];
                const isHighlight = featureData.highlight;
                return (
                  <div
                    key={exp.id}
                    className="p-4 text-center flex items-center justify-center"
                  >
                    <span
                      className={`font-mono text-sm ${
                        isHighlight
                          ? 'text-white font-semibold'
                          : featureData.value === '✗'
                          ? 'text-red-400/60'
                          : 'text-white/60'
                      }`}
                    >
                      {featureData.value}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          ))}
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex justify-center items-center gap-6"
        >
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-white/60" />
            <span className="text-white/40 text-xs">标准配置</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-stellar-gold" />
            <span className="text-white/40 text-xs">特色/升级</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
