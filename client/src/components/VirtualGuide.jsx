import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const quickActions = [
  { icon: '🚀', label: '预订咨询', message: '我想预订一次太空旅行' },
  { icon: '💰', label: '价格咨询', message: '请告诉我各体验的价格' },
  { icon: '📅', label: '时间安排', message: '需要提前多久预订？' },
  { icon: '🏥', label: '身体要求', message: '对身体有什么要求？' },
  { icon: '🎒', label: '准备物品', message: '需要准备什么？' },
  { icon: '💳', label: '支付方式', message: '支持哪些支付方式？' },
];

const responses = {
  default: [
    '您好！我是Space Drift太空旅游的虚拟向导，很高兴为您服务！请问有什么可以帮助您的？',
    '欢迎来到Space Drift！作为您的专属向导，我可以解答关于太空旅行的任何问题。'
  ],
  booking: [
    '我们提供三种太空体验：\n\n🚀 亚轨道探险（15万起）\n🌍 轨道漫步（58万起）\n🌌 深空探索（250万起）\n\n请问您对哪种体验感兴趣？',
    '预订前您需要：\n1. 联系我们确定日期\n2. 完成体检评估\n3. 参加行前培训\n\n整个流程大约需要2-6个月。'
  ],
  price: [
    '我们的太空体验定价如下：\n\n• 亚轨道探险：15万人民币\n  - 飞行高度110km\n  - 8分钟失重体验\n  - 3天行前培训\n\n• 轨道漫步：58万人民币\n  - 国际空间站5天\n  - 包含太空漫步\n  - 7天行前培训\n\n• 深空探索：250万人民币\n  - 拉格朗日点14天\n  - 全程VIP服务\n  - 14天行前培训',
    '价格包含：培训、交通、住宿、航天服装、膳食、保险和纪念品。'
  ],
  health: [
    '太空旅行对健康有一定要求：\n\n✅ 年龄：18-75岁\n✅ 无严重心血管疾病\n✅ 无呼吸系统疾病\n✅ 无恐高或幽闭恐惧\n✅ 身体状况良好\n\n建议在预订前咨询医生。'
  ],
  preparation: [
    '行前准备清单：\n\n📦 必需物品：\n• 有效身份证件\n• 个人常用药物\n• 舒适的内衣裤\n• 喜欢的音乐/书籍\n\n🚫 禁止携带：\n• 易燃易爆物品\n• 大型电子设备\n• 酒精饮料\n\n我们提供专业的航天服装！'
  ],
  payment: [
    '我们支持以下支付方式：\n\n💳 信用卡（Visa/Mastercard）\n🏦 银行转账\n📱 支付宝/微信支付\n💰 分期付款（最长24期）\n\n首付30%即可锁定您的席位！'
  ]
};

function ChatMessage({ message, isBot }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex gap-3 ${isBot ? '' : 'flex-row-reverse'}`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isBot ? 'bg-stellar-gold/20' : 'bg-earth-blue/20'
        }`}
      >
        {isBot ? '🤖' : '👤'}
      </div>
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl ${
          isBot
            ? 'bg-white/5 border border-white/10 rounded-tl-sm'
            : 'bg-stellar-gold/20 border border-stellar-gold/30 rounded-tr-sm'
        }`}
      >
        <p className="text-white/90 text-sm whitespace-pre-wrap leading-relaxed">
          {message}
        </p>
      </div>
    </motion.div>
  );
}

export default function VirtualGuide({ t }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { text: responses.default[0], isBot: true }
      ]);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();

    if (msg.includes('预订') || msg.includes('预定') || msg.includes('book')) {
      return responses.booking[Math.floor(Math.random() * responses.booking.length)];
    }
    if (msg.includes('价格') || msg.includes('费用') || msg.includes('price') || msg.includes('cost')) {
      return responses.price[Math.floor(Math.random() * responses.price.length)];
    }
    if (msg.includes('健康') || msg.includes('身体') || msg.includes('要求') || msg.includes('health')) {
      return responses.health[Math.floor(Math.random() * responses.health.length)];
    }
    if (msg.includes('准备') || msg.includes('物品') || msg.includes('清单') || msg.includes('prepare')) {
      return responses.preparation[Math.floor(Math.random() * responses.preparation.length)];
    }
    if (msg.includes('支付') || msg.includes('付款') || msg.includes('pay') || msg.includes('钱')) {
      return responses.payment[Math.floor(Math.random() * responses.payment.length)];
    }

    return `感谢您的提问！\n\n作为您的专属向导，我可以帮您解答：\n\n🚀 关于预订流程\n💰 价格和包含服务\n🏥 健康要求\n🎒 行前准备\n💳 支付方式\n\n请告诉我您想了解的内容！`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, isBot: false }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(userMessage);
      setMessages(prev => [...prev, { text: response, isBot: true }]);
      setIsTyping(false);
    }, 800 + Math.random() * 500);
  };

  const handleQuickAction = (action) => {
    setMessages(prev => [...prev, { text: action.message, isBot: false }]);
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(action.message);
      setMessages(prev => [...prev, { text: response, isBot: true }]);
      setIsTyping(false);
    }, 800 + Math.random() * 500);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          setIsOpen(true);
          setIsMinimized(false);
        }}
        className="fixed bottom-6 left-6 z-50 w-16 h-16 bg-gradient-to-br from-stellar-gold to-earth-blue rounded-full shadow-lg shadow-stellar-gold/30 flex items-center justify-center cursor-pointer border-none"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 3 }}
        >
          <span className="text-2xl">🤖</span>
        </motion.div>

        {/* Notification Dot */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-deep-space">
            <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" />
          </span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-24 left-6 z-50 w-[380px] h-[550px] bg-gradient-to-b from-cosmic-blue to-deep-space border border-white/20 rounded-3xl overflow-hidden shadow-2xl shadow-black/50"
          >
            {/* Header */}
            <div className="relative p-4 border-b border-white/10 bg-gradient-to-r from-stellar-gold/10 to-transparent">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-stellar-gold/20 flex items-center justify-center">
                    <span className="text-2xl">🤖</span>
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-deep-space">
                    <span className="absolute inset-0 rounded-full bg-green-500 animate-pulse" />
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-orbitron text-white font-bold">Space Drift 虚拟向导</h3>
                  <p className="text-green-400 text-xs">在线 · 随时为您服务</p>
                </div>
              </div>

              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsMinimized(true)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer bg-transparent border-none"
                >
                  <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-500/50 cursor-pointer bg-transparent border-none"
                >
                  <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 h-[calc(100%-180px)] overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <ChatMessage key={i} message={msg.text} isBot={msg.isBot} />
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-stellar-gold/20 flex items-center justify-center">
                    🤖
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="p-3 border-t border-white/10 bg-white/5">
              <div className="flex flex-wrap gap-2 mb-3">
                {quickActions.slice(0, 4).map((action, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleQuickAction(action)}
                    className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-white/60 hover:text-white hover:border-stellar-gold/50 transition-all cursor-pointer bg-transparent"
                  >
                    {action.icon} {action.label}
                  </motion.button>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="输入您的问题..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-stellar-gold/50 transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="w-10 h-10 bg-stellar-gold rounded-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border-none"
                >
                  <svg className="w-5 h-5 text-deep-space" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized State */}
      <AnimatePresence>
        {isOpen && isMinimized && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsMinimized(false)}
            className="fixed bottom-24 left-6 z-50 w-64 p-4 bg-gradient-to-r from-cosmic-blue to-deep-space border border-white/20 rounded-2xl shadow-xl cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🤖</span>
              <div className="flex-1">
                <div className="font-orbitron text-sm text-white">Space Drift 向导</div>
                <div className="text-green-400 text-xs">在线</div>
              </div>
              <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
