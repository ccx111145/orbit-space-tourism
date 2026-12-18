import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    id: 1,
    question: '太空旅行需要什么资格？',
    answer: '我们的太空旅行面向18-75岁的健康人士。您需要通过我们的专业体检，确保没有心血管、呼吸系统等不适合太空旅行的疾病。此外，亚轨道飞行需要通过简单的体能测试，轨道旅行需要更详细的健康评估。',
    icon: '🏥'
  },
  {
    id: 2,
    question: '太空旅行安全吗？',
    answer: '安全是我们的首要考量。Space Drift采用最先进的航天器，配备多重冗余系统。我们的航天员团队拥有丰富的太空任务经验，每次飞行都遵循严格的航天标准。自成立以来，我们保持着100%的安全记录。',
    icon: '🛡️'
  },
  {
    id: 3,
    question: '需要提前多久预订？',
    answer: '建议提前3-6个月预订。亚轨道飞行通常需要2-3个月准备（包括体检和培训），轨道旅行需要4-6个月，深空探索则需要6个月以上的准备时间。热门时段请尽早预订。',
    icon: '📅'
  },
  {
    id: 4,
    question: '太空旅行前需要做什么准备？',
    answer: '预订后，您将参加为期数天的专业培训，包括失重适应训练、舱内设备操作、应急演练等。我们会提供全套培训材料，并在发射前72小时入住发射中心进行最后准备。',
    icon: '🎓'
  },
  {
    id: 5,
    question: '如果身体不适合太空旅行会怎样？',
    answer: '出发前会进行最终体检。如因健康原因无法成行，您可以免费改期至身体状况允许的日期，或选择全额退款。我们始终把您的安全放在第一位。',
    icon: '💊'
  },
  {
    id: 6,
    question: '可以带个人物品上太空吗？',
    answer: '可以携带少量个人物品（如家人照片、小型纪念品），但需符合航天器的重量和尺寸限制。易燃易爆物品、电子设备干扰器等禁止携带。具体清单将在培训时提供。',
    icon: '🎒'
  },
  {
    id: 7,
    question: '太空旅行的价格包含哪些服务？',
    answer: '价格包含：专业培训、往返发射场的交通、发射场住宿、航天服装、全程医疗保障、太空食品、纪念照片和视频。如选择轨道或深空旅行，还包含空间站/航天器的食宿。',
    icon: '💎'
  },
  {
    id: 8,
    question: '如何支付？支持分期吗？',
    answer: '我们支持一次性支付和分期付款。分期付款最长可达24期，首付30%。接受银行转账、信用卡支付。部分合作银行提供专属分期优惠。',
    icon: '💳'
  }
];

function FAQItem({ faq, isOpen, onClick, t }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="border-b border-white/10 last:border-b-0"
    >
      <motion.button
        onClick={onClick}
        whileHover={{ x: 4 }}
        className="w-full py-6 flex items-center justify-between text-left cursor-pointer bg-transparent border-none"
      >
        <div className="flex items-center gap-4">
          <span className="text-2xl">{faq.icon}</span>
          <span className="font-orbitron text-lg text-white group-hover:text-stellar-gold transition-colors">
            {faq.question}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-8 h-8 flex items-center justify-center border border-white/20 rounded-full"
        >
          <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12M6 12h12" />
          </svg>
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-6 pl-16">
              <p className="text-white/60 leading-relaxed">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ({ t }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-40 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-earth-blue/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-stellar-gold/5 rounded-full blur-[120px]" />

      <div className="relative max-w-4xl mx-auto">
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
            FAQ
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6 tracking-wide"
          >
            {t ? t.faq.title : '常见问题'}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-16 h-[2px] bg-gradient-to-r from-stellar-gold via-stellar-gold/50 to-transparent mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-white/50 text-lg"
          >
            {t ? t.faq.subtitle : '关于太空旅行的常见疑问'}
          </motion.p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-b from-cosmic-blue/40 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-2xl px-8"
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              t={t}
            />
          ))}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-white/40 mb-4">{t ? t.faq.moreQuestions : '还有其他问题？'}</p>
          <motion.a
            href="mailto:support@orbit-space.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-stellar-gold/20 border border-stellar-gold/40 text-stellar-gold font-orbitron text-sm tracking-wider rounded-full hover:bg-stellar-gold hover:text-deep-space transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {t ? t.faq.contact : '联系我们'}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
