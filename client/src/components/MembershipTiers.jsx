import React, { useState } from 'react';
import { motion } from 'framer-motion';

const tiers = [
  {
    id: 'bronze',
    name: '青铜会员',
    subtitle: 'Bronze Member',
    price: 0,
    color: '#cd7f32',
    gradient: 'from-[#cd7f32]/20 to-[#8b5a2b]/10',
    borderColor: '#cd7f32',
    icon: '🥉',
    benefits: [
      { text: '优先获取最新活动信息', included: true },
      { text: '会员专属折扣码', included: true },
      { text: '不定期会员活动邀请', included: true },
      { text: '专属客服服务', included: false },
      { text: '免费升级机会', included: false },
      { text: '私人定制服务', included: false },
    ],
    cta: '免费加入'
  },
  {
    id: 'silver',
    name: '白银会员',
    subtitle: 'Silver Member',
    price: 58800,
    color: '#c0c0c0',
    gradient: 'from-[#c0c0c0]/20 to-[#808080]/10',
    borderColor: '#c0c0c0',
    icon: '🥈',
    popular: true,
    benefits: [
      { text: '优先获取最新活动信息', included: true },
      { text: '会员专属折扣码', included: true },
      { text: '不定期会员活动邀请', included: true },
      { text: '专属客服服务', included: true },
      { text: '10%行程费用抵扣', included: true },
      { text: '免费升级机会', included: false },
    ],
    cta: '立即升级',
    originalPrice: 88800
  },
  {
    id: 'gold',
    name: '黄金会员',
    subtitle: 'Gold Member',
    price: 158800,
    color: '#ffd700',
    gradient: 'from-[#ffd700]/20 to-[#daa520]/10',
    borderColor: '#ffd700',
    icon: '🥇',
    benefits: [
      { text: '优先获取最新活动信息', included: true },
      { text: '会员专属折扣码', included: true },
      { text: '不定期会员活动邀请', included: true },
      { text: '专属客服服务', included: true },
      { text: '20%行程费用抵扣', included: true },
      { text: '优先升级舱位', included: true },
    ],
    cta: '成为黄金会员',
    originalPrice: 198800
  },
  {
    id: 'diamond',
    name: '钻石会员',
    subtitle: 'Diamond Member',
    price: 588800,
    color: '#b9f2ff',
    gradient: 'from-[#b9f2ff]/20 to-[#87ceeb]/10',
    borderColor: '#b9f2ff',
    icon: '💎',
    badge: '尊享',
    benefits: [
      { text: '全部黄金会员权益', included: true },
      { text: '30%行程费用抵扣', included: true },
      { text: '全免费用升级机会', included: true },
      { text: '私人定制服务', included: true },
      { text: '太空摄影套餐', included: true },
      { text: '终身会员资格', included: true },
    ],
    cta: '尊享体验'
  }
];

function BenefitItem({ text, included, tierColor }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <div
        className={`w-5 h-5 rounded-full flex items-center justify-center ${
          included ? 'bg-green-500/20' : 'bg-white/5'
        }`}
      >
        {included ? (
          <svg className="w-3 h-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="w-3 h-3 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
      </div>
      <span className={`text-sm ${included ? 'text-white/80' : 'text-white/30 line-through'}`}>
        {text}
      </span>
    </div>
  );
}

export default function MembershipTiers({ t }) {
  const [hoveredTier, setHoveredTier] = useState(null);

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-stellar-gold/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-earth-blue/5 rounded-full blur-[120px]" />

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
            Membership
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
          >
            {t?.membership?.title || '会员等级'}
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
            {t?.membership?.subtitle || '加入Space Drift会员体系，享受专属权益与特权'}
          </motion.p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onHoverStart={() => setHoveredTier(tier.id)}
              onHoverEnd={() => setHoveredTier(null)}
              className="relative"
            >
              {/* Glow Effect */}
              <div
                className="absolute -inset-1 rounded-3xl blur-xl opacity-0 transition-opacity duration-500"
                style={{
                  background: tier.color,
                  opacity: hoveredTier === tier.id ? 0.15 : 0
                }}
              />

              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1 bg-stellar-gold rounded-full">
                  <span className="font-mono text-xs text-deep-space font-bold">最受欢迎</span>
                </div>
              )}

              {/* Card */}
              <div
                className={`relative h-full bg-gradient-to-b ${tier.gradient} backdrop-blur-xl border-2 rounded-3xl overflow-hidden transition-all duration-500 ${
                  tier.popular ? 'border-stellar-gold/50 scale-105' : 'border-white/10'
                }`}
                style={{
                  borderColor: tier.popular ? tier.color : hoveredTier === tier.id ? tier.color : undefined
                }}
              >
                {/* Header */}
                <div className="relative p-6 text-center border-b border-white/10">
                  {/* Badge for Diamond */}
                  {tier.badge && (
                    <div className="absolute top-4 right-4 px-2 py-1 bg-gradient-to-r from-[#b9f2ff] to-[#87ceeb] rounded text-xs font-mono text-deep-space">
                      {tier.badge}
                    </div>
                  )}

                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-4xl"
                    style={{ backgroundColor: `${tier.color}20` }}
                  >
                    {tier.icon}
                  </motion.div>

                  <h3
                    className="font-orbitron text-xl font-bold mb-1"
                    style={{ color: tier.color }}
                  >
                    {tier.name}
                  </h3>
                  <p className="text-white/40 text-xs font-mono">{tier.subtitle}</p>

                  <div className="mt-4">
                    {tier.price === 0 ? (
                      <div className="font-orbitron text-3xl font-bold text-white">免费</div>
                    ) : (
                      <>
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-white/60">¥</span>
                          <span
                            className="font-orbitron text-3xl font-bold"
                            style={{ color: tier.color }}
                          >
                            {(tier.price / 10000).toFixed(0)}
                          </span>
                          <span className="text-white/60">万</span>
                        </div>
                        {tier.originalPrice && (
                          <div className="text-white/30 text-sm line-through mt-1">
                            ¥{(tier.originalPrice / 10000).toFixed(0)}万
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Benefits */}
                <div className="p-6">
                  <div className="space-y-1">
                    {tier.benefits.map((benefit, i) => (
                      <BenefitItem
                        key={i}
                        text={benefit.text}
                        included={benefit.included}
                        tierColor={tier.color}
                      />
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="p-6 pt-0">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 rounded-xl font-orbitron text-sm font-bold tracking-wider transition-all duration-300 cursor-pointer border-none"
                    style={{
                      backgroundColor: tier.popular ? tier.color : `${tier.color}20`,
                      color: tier.popular ? '#0a0a0f' : tier.color
                    }}
                  >
                    {tier.cta}
                  </motion.button>
                </div>

                {/* Decorative Lines */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${tier.color}, transparent)`
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-white/40 text-sm mb-4">
            所有会员等级均可享受Space Drift基础服务保障
          </p>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {[
              { icon: '🛡️', text: '安全保障' },
              { icon: '💯', text: '品质承诺' },
              { icon: '🎁', text: '专属礼品' },
              { icon: '📞', text: '24/7客服' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-white/50">
                <span>{item.icon}</span>
                <span className="text-sm font-mono">{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
