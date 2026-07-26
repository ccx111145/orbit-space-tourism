import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function matchMedia(method) {
  return method === 'wechat' ? '微信' : '支付宝';
}

const paymentMethods = [
  { id: 'wechat', name: '微信支付', icon: '💚', color: '#07c160' },
  { id: 'alipay', name: '支付宝', icon: '💙', color: '#1677ff' },
  { id: 'bank', name: '银行转账', icon: '🏦', color: '#d4af37' },
];

export default function PaymentModal({ isOpen, onClose, onSuccess, bookingData }) {
  const [method, setMethod] = useState('wechat');
  const [paid, setPaid] = useState(false);
  const [refNo, setRefNo] = useState('');

  if (!isOpen) return null;

  const amounts = {
    suborbital: 150000,
    orbital: 580000,
    deepspace: 2500000,
  };

  const amount = amounts[bookingData?.experienceId] || 150000;
  const deposit = Math.round(amount * 0.3);

  const handleConfirmPayment = () => {
    if (!refNo.trim()) return;
    setPaid(true);
    setTimeout(() => {
      // onSuccess first: onClose() clears the parent's booking state, which the
      // success handler needs to read.
      if (onSuccess) onSuccess();
      onClose();
      setPaid(false);
      setRefNo('');
    }, 3000);
  };

  const formatMoney = (n) => (n / 10000).toFixed(0) + '万';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg bg-gradient-to-b from-cosmic-blue/95 to-deep-space/95 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10 text-center">
            {paid ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center"
              >
                <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
            ) : (
              <h2 className="font-orbitron text-2xl text-white">确认支付</h2>
            )}
          </div>

          {paid ? (
            <div className="p-10 text-center">
              <h3 className="font-orbitron text-xl text-green-400 mb-2">支付凭证已提交</h3>
              <p className="text-white/50 text-sm">我们将在24小时内确认，请留意邮箱</p>
            </div>
          ) : (
            <div className="p-6">
              {/* Amount */}
              <div className="text-center mb-6">
                <div className="text-white/40 text-sm mb-1">需支付定金（30%）</div>
                <div className="font-orbitron text-4xl font-bold text-stellar-gold">
                  ¥{(deposit / 10000).toFixed(1)}万
                </div>
                <div className="text-white/30 text-xs mt-1">总价 ¥{formatMoney(amount)}</div>
              </div>

              {/* Payment Method Tabs */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                {paymentMethods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id)}
                    className="py-3 rounded-xl text-center transition-colors border bg-transparent cursor-pointer"
                    style={{
                      borderColor: method === m.id ? m.color : 'rgba(255,255,255,0.1)',
                      backgroundColor: method === m.id ? `${m.color}15` : 'rgba(255,255,255,0.03)'
                    }}
                  >
                    <div className="text-xl mb-1">{m.icon}</div>
                    <div className="text-white/80 text-xs">{m.name}</div>
                  </button>
                ))}
              </div>

              {/* QR Code */}
              {(method === 'wechat' || method === 'alipay') && (
                <div className="text-center mb-6">
                  <div className="bg-white rounded-2xl p-4 w-56 mx-auto mb-3">
                    <div className="text-gray-400 text-sm mb-3">
                      {method === 'wechat' ? '微信扫码支付' : '支付宝扫码支付'}
                    </div>
                    <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                      <img
                        src={`/qr/${method}.png`}
                        alt={`${method === 'wechat' ? '微信' : '支付宝'}收款码`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = `
                            <div class="text-center">
                              <div class="text-5xl mb-2">${method === 'wechat' ? '💚' : '💙'}</div>
                              <div class="text-gray-400 text-xs">请将${method === 'wechat' ? '微信' : '支付宝'}收款码图片放到</div>
                              <div class="text-gray-400 text-xs">public/qr/${method}.png</div>
                            </div>
                          `;
                        }}
                      />
                    </div>
                  </div>
                  <p className="text-white/40 text-xs">
                    请使用{matchMedia(method)}扫描二维码支付
                  </p>
                </div>
              )}

              {method === 'bank' && (
                <div className="mb-6 bg-white/5 rounded-xl p-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/40">开户行</span>
                      <span className="text-white/70">中国工商银行北京航天城支行</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">账户名</span>
                      <span className="text-white/70">ORBIT 太空旅游有限公司</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">账号</span>
                      <span className="text-white/70 font-mono">6222 0002 0001 8888 888</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Reference */}
              <div className="mb-4">
                <label className="block text-white/40 text-xs mb-2">付款凭证（转账单号/截图编号）</label>
                <input
                  type="text"
                  value={refNo}
                  onChange={(e) => setRefNo(e.target.value)}
                  placeholder="输入付款凭证号..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-stellar-gold"
                />
              </div>

              {/* Submit */}
              <button
                onClick={handleConfirmPayment}
                disabled={!refNo.trim()}
                className="w-full py-4 bg-stellar-gold text-deep-space font-orbitron font-bold text-sm tracking-wider rounded-xl disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer border-none"
              >
                确认已付款
              </button>

              <p className="text-white/30 text-xs text-center mt-4">
                付款后将有客服在24小时内联系确认
              </p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
