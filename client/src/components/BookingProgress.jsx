import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const defaultProgress = {
  bookingId: 'ORB-2026-0528',
  experience: '亚轨道探险',
  status: 'preparing',
  steps: [
    { id: 'booking', name: '预订确认', completed: true, completedAt: '2026-05-01', icon: '📋' },
    { id: 'payment', name: '支付定金', completed: true, completedAt: '2026-05-02', icon: '💳' },
    { id: 'health', name: '体检评估', completed: true, completedAt: '2026-05-05', icon: '🏥' },
    { id: 'training', name: '行前培训', completed: false, inProgress: true, scheduled: '2026-05-20', icon: '🎓' },
    { id: 'equipment', name: '装备领取', completed: false, scheduled: '2026-05-27', icon: '🚀' },
    { id: 'launch', name: '发射日', completed: false, scheduled: '2026-05-28', icon: '🌟' },
  ],
  countdown: {
    days: 20,
    hours: 14,
    minutes: 32
  }
};

const progressSteps = [
  {
    id: 'booking',
    title: '预订确认',
    description: '您的预订已成功提交，客服将在24小时内与您联系确认',
    details: [
      '预订编号：ORB-2026-0528',
      '体验类型：亚轨道探险',
      '出发日期：2026年5月28日',
      '预订人数：1人'
    ],
    cta: '查看预订详情'
  },
  {
    id: 'payment',
    title: '支付定金',
    description: '为确保您的席位，需要支付30%定金',
    details: [
      '应付金额：¥45,000',
      '已付金额：¥45,000',
      '剩余金额：¥105,000',
      '需在发射前30天付清'
    ],
    cta: '立即支付'
  },
  {
    id: 'health',
    title: '体检评估',
    description: '通过专业体检，确保您的身体状况适合太空旅行',
    details: [
      '体检日期：2026年5月5日',
      '体检机构：航天医学中心',
      '体检结果：合格 ✓',
      '有效期至：2026年6月5日'
    ],
    cta: '下载体检报告'
  },
  {
    id: 'training',
    title: '行前培训',
    description: '参加专业航天培训，为太空之旅做好准备',
    details: [
      '培训时间：2026年5月20日-22日',
      '培训地点：酒泉航天中心',
      '培训内容：失重适应、应急演练、设备操作',
      '培训时长：3天'
    ],
    cta: '查看培训大纲'
  },
  {
    id: 'equipment',
    title: '装备领取',
    description: '在发射前领取专属航天装备',
    details: [
      '领取时间：2026年5月27日',
      '领取地点：航天员公寓',
      '装备清单：航天服、头盔、手套',
      '请携带身份证件'
    ],
    cta: '装备清单'
  },
  {
    id: 'launch',
    title: '发射日',
    description: '激动人心的时刻即将来临！',
    details: [
      '发射时间：2026年5月28日 09:00',
      '发射地点：酒泉卫星发射中心',
      '任务代号：神舟-22',
      '祝您旅途愉快！'
    ],
    cta: '添加日历提醒'
  }
];

function StepCard({ step, index, isActive, onClick }) {
  const isCompleted = step.completed;
  const isInProgress = step.inProgress;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className={`relative cursor-pointer group`}
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="relative flex flex-col items-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300 ${
              isCompleted
                ? 'bg-green-500/20 text-green-400'
                : isInProgress
                ? 'bg-stellar-gold/20 text-stellar-gold'
                : 'bg-white/5 text-white/40'
            }`}
          >
            {isCompleted ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : isInProgress ? (
              <span className="animate-pulse">{step.icon}</span>
            ) : (
              step.icon
            )}
          </motion.div>

          {/* Connector Line */}
          {index < progressSteps.length - 1 && (
            <div
              className={`w-[2px] h-16 mt-2 rounded-full transition-colors duration-500 ${
                isCompleted ? 'bg-green-500' : 'bg-white/10'
              }`}
            />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 pb-8">
          <div className="flex items-center gap-2 mb-1">
            <h4
              className={`font-orbitron text-sm font-bold transition-colors ${
                isCompleted || isInProgress ? 'text-white' : 'text-white/40'
              }`}
            >
              {step.name}
            </h4>
            {isInProgress && (
              <span className="px-2 py-0.5 bg-stellar-gold/20 border border-stellar-gold/50 rounded text-stellar-gold text-xs font-mono">
                进行中
              </span>
            )}
          </div>

          {isCompleted && step.completedAt && (
            <p className="text-green-400/60 text-xs font-mono">{step.completedAt} 已完成</p>
          )}

          {isInProgress && step.scheduled && (
            <p className="text-stellar-gold/60 text-xs font-mono">{step.scheduled} 计划</p>
          )}

          {!isCompleted && !isInProgress && step.scheduled && (
            <p className="text-white/30 text-xs font-mono">预计 {step.scheduled}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function StepDetail({ step }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-orbitron text-xl text-white mb-1">{step.title}</h3>
          <p className="text-white/50 text-sm">{step.description}</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="px-4 py-2 bg-stellar-gold/20 border border-stellar-gold/50 rounded-xl text-stellar-gold text-sm font-mono cursor-pointer bg-transparent"
        >
          {step.cta}
        </motion.button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {step.details.map((detail, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-stellar-gold/50" />
            <span className="text-white/60 text-sm">{detail}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function BookingProgress({ t }) {
  const [progress] = useState(defaultProgress);
  const [activeStep, setActiveStep] = useState(null);

  // Find the in-progress step
  useEffect(() => {
    const inProgressStep = progress.steps.find(s => s.inProgress);
    if (inProgressStep) {
      setActiveStep(inProgressStep.id);
    }
  }, [progress]);

  const currentStepIndex = progress.steps.findIndex(s => s.inProgress);
  const totalProgress = ((currentStepIndex) / progress.steps.length) * 100;

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-stellar-gold/5 rounded-full blur-[150px]" />

      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-stellar-gold text-xs tracking-[0.4em] mb-4 uppercase"
          >
            Booking Tracker
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
          >
            {t?.progress?.title || '预订进度追踪'}
          </motion.h2>
        </motion.div>

        {/* Booking Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-cosmic-blue/80 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden mb-12"
        >
          <div className="p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-stellar-gold/20 border border-stellar-gold/50 rounded-full text-stellar-gold text-xs font-mono">
                    {progress.bookingId}
                  </span>
                  <span className="px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-full text-green-400 text-xs font-mono">
                    预订成功
                  </span>
                </div>
                <h3 className="font-orbitron text-2xl text-white mb-1">{progress.experience}</h3>
                <p className="text-white/50 text-sm">发射倒计时：{progress.countdown.days}天 {progress.countdown.hours}小时</p>
              </div>

              {/* Progress Ring */}
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="#d4af37"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${totalProgress * 3.52} 352`}
                    initial={{ strokeDasharray: "0 352" }}
                    animate={{ strokeDasharray: `${totalProgress * 3.52} 352` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-orbitron text-2xl font-bold text-stellar-gold">
                    {Math.round(totalProgress)}%
                  </span>
                  <span className="text-white/40 text-xs">完成度</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="px-8 pb-8">
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${totalProgress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-stellar-gold to-green-500 rounded-full"
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-white/40 font-mono">
              <span>预订确认</span>
              <span>发射日</span>
            </div>
          </div>
        </motion.div>

        {/* Steps Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-[1fr_300px] gap-8"
        >
          {/* Left: Steps List */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            {progress.steps.map((step, index) => (
              <div key={step.id}>
                <StepCard
                  step={step}
                  index={index}
                  isActive={activeStep === step.id}
                  onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                />
              </div>
            ))}
          </div>

          {/* Right: Active Step Detail */}
          <div>
            <AnimatePresence mode="wait">
              {activeStep && (
                <StepDetail
                  key={activeStep}
                  step={progressSteps.find(s => s.id === activeStep)}
                />
              )}
            </AnimatePresence>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-3"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm font-mono hover:bg-white/10 transition-colors cursor-pointer bg-transparent"
              >
                📞 联系专属客服
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm font-mono hover:bg-white/10 transition-colors cursor-pointer bg-transparent"
              >
                📋 下载行程单
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm font-mono hover:bg-white/10 transition-colors cursor-pointer bg-transparent"
              >
                📱 下载APP追踪进度
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
