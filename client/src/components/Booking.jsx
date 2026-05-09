import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SeatSelection from './SeatSelection';

const experienceOptions = [
  { id: 'suborbital', name: '亚轨道', price: '¥15万', classes: 'bg-earth-blue/20 border-earth-blue/60 ring-earth-blue/40' },
  { id: 'orbital', name: '轨道漫步', price: '¥58万', classes: 'bg-stellar-gold/20 border-stellar-gold/60 ring-stellar-gold/40' },
  { id: 'deepspace', name: '深空探索', price: '¥250万', classes: 'bg-purple-600/20 border-purple-500/60 ring-purple-500/40' }
];

export default function Booking({ onSubmit, t }) {
  const [formData, setFormData] = useState({
    experienceId: 'suborbital',
    guestName: '',
    email: '',
    phone: '',
    guests: 1,
    date: '',
    seat: null
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (status.type === 'error') setStatus({ type: '', message: '' });
  };

  const validateForm = () => {
    if (!formData.guestName.trim()) return t?.booking?.name ? 'Please enter your name' : '请输入您的姓名';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return t?.booking?.email ? 'Please enter a valid email' : '请输入有效的邮箱地址';
    if (!formData.date) return t?.booking?.date ? 'Please select a date' : '请选择期望日期';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: 'error', message: validationError });
      return;
    }
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const result = await onSubmit(formData);
      if (result.success) {
        setStatus({ type: 'success', message: t?.booking?.success || '✓ 预订成功！确认邮件已发送至您的邮箱' });
        setFormData({ experienceId: 'suborbital', guestName: '', email: '', phone: '', guests: 1, date: '' });
      } else {
        throw new Error(result.error || (t?.booking?.submit ? 'Booking failed' : '预订失败'));
      }
    } catch (error) {
      setStatus({ type: 'error', message: error.message || (t?.booking?.submit ? 'Booking failed, please try again' : '预订失败，请稍后重试') });
    }
    setIsSubmitting(false);
  };

  const inputClasses = (fieldName) =>
    `w-full bg-cosmic-blue/50 border rounded-lg px-4 py-3.5 text-white
    placeholder-white/30 font-mono text-sm
    focus:outline-none transition-all duration-300
    ${focusedField === fieldName
      ? 'border-stellar-gold bg-cosmic-blue/80 ring-1 ring-stellar-gold/50'
      : 'border-white/10 hover:border-white/20'}`;

  return (
    <section id="预订" className="py-40 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cosmic-blue/20 via-deep-space to-deep-space" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-stellar-gold/5 rounded-full blur-[150px]" />

      <div className="relative max-w-2xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p
            className="font-mono text-stellar-gold text-xs tracking-[0.4em] mb-4 uppercase"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {t?.booking?.title ? 'Reservation' : 'Reservation'}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6 tracking-wide"
          >
            {t?.booking?.title || '预订您的星际旅程'}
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
            {t?.booking?.subtitle || '我们将在24小时内与您确认'}
          </motion.p>
        </motion.div>

        {/* Booking Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          onSubmit={handleSubmit}
          className="bg-gradient-to-b from-cosmic-blue/40 to-cosmic-blue/20 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl shadow-stellar-gold/5"
        >
          {/* Experience Selection */}
          <div className="mb-8">
            <label className="block text-white/70 text-xs font-mono tracking-wider mb-3 uppercase">
              {t?.booking?.select || '选择体验'}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {experienceOptions.map((option) => (
                <motion.button
                  key={option.id}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, experienceId: option.id }))}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-4 rounded-xl border text-center transition-all duration-300 ${
                    formData.experienceId === option.id
                      ? `${option.classes} ring-1`
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className={`font-orbitron text-sm mb-1 ${
                    formData.experienceId === option.id ? 'text-stellar-gold' : 'text-white/80'
                  }`}>
                    {option.name}
                  </div>
                  <div className="font-mono text-xs text-white/40">{option.price}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Seat Selection */}
          <div className="mb-8 hidden md:block">
            <SeatSelection 
              selectedSeat={formData.seat} 
              onSelect={(seat) => setFormData(prev => ({ ...prev, seat }))} 
            />
          </div>

          {/* Name & Guests */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-white/70 text-xs font-mono tracking-wider mb-3 uppercase">
                {t?.booking?.name || '姓名'} <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="guestName"
                value={formData.guestName}
                onChange={handleChange}
                onFocus={() => setFocusedField('guestName')}
                onBlur={() => setFocusedField(null)}
                placeholder={t?.booking?.name ? 'Your name' : '请输入姓名'}
                className={inputClasses('guestName')}
              />
            </div>
            <div>
              <label className="block text-white/70 text-xs font-mono tracking-wider mb-3 uppercase">
                {t?.booking?.guests || '人数'}
              </label>
              <input
                type="number"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                onFocus={() => setFocusedField('guests')}
                onBlur={() => setFocusedField(null)}
                min="1"
                max="10"
                className={inputClasses('guests')}
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-6">
            <label className="block text-white/70 text-xs font-mono tracking-wider mb-3 uppercase">
              {t?.booking?.email || '邮箱'} <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
              placeholder="your@email.com"
              className={inputClasses('email')}
            />
          </div>

          {/* Phone */}
          <div className="mb-6">
            <label className="block text-white/70 text-xs font-mono tracking-wider mb-3 uppercase">
              {t?.booking?.phone || '电话（选填）'}
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onFocus={() => setFocusedField('phone')}
              onBlur={() => setFocusedField(null)}
              placeholder="+86 138 0000 0000"
              className={inputClasses('phone')}
            />
          </div>

          {/* Date */}
          <div className="mb-8">
            <label className="block text-white/70 text-xs font-mono tracking-wider mb-3 uppercase">
              {t?.booking?.date || '期望日期'} <span className="text-red-400">*</span>
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              onFocus={() => setFocusedField('date')}
              onBlur={() => setFocusedField(null)}
              min={new Date().toISOString().split('T')[0]}
              className={`${inputClasses('date')} [color-scheme:dark]`}
            />
          </div>

          {/* Status Message */}
          <AnimatePresence>
            {status.message && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`mb-6 p-4 rounded-lg border ${
                  status.type === 'success'
                    ? 'bg-green-900/30 border-green-500/50 text-green-400'
                    : 'bg-red-900/30 border-red-500/50 text-red-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  {status.type === 'success' ? (
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  <span className="font-mono text-sm">{status.message}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={!isSubmitting ? { scale: 1.02 } : {}}
            whileTap={!isSubmitting ? { scale: 0.98 } : {}}
            className="relative w-full py-4 bg-stellar-gold text-deep-space font-orbitron font-bold text-sm tracking-[0.2em] rounded-xl overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed glow-pulse border-none cursor-pointer"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-3">
                <motion.div
                  className="w-5 h-5 border-2 border-deep-space/30 border-t-deep-space rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <span>{t?.booking?.submitting || '处理中...'}</span>
              </div>
            ) : (
              <span className="relative z-10">{t?.booking?.submit || '确认预订'}</span>
            )}
          </motion.button>

          <p className="text-white/30 text-xs text-center mt-6 font-mono">
            {t?.booking?.terms || '预订表示您同意我们的服务条款和隐私政策'}
          </p>
        </motion.form>
      </div>
    </section>
  );
}
