import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AINavigator() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '您好，探险家。我是 Orbit 的 AI 领航员。关于亚轨道、轨道飞行或是深空旅行的任何问题，我都随时为您解答。' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const sessionIdRef = useRef(`orbit-${Math.random().toString(36).slice(2)}`);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // 本地兜底应答：后端未配置 MINIMAX_API_KEY 或接口不可用时使用
  const localReply = (userMessage) => {
    if (userMessage.includes("晕") || userMessage.includes("身体") || userMessage.includes("体检")) {
      return "不用担心。Orbit 的所有航天器均配备了先进的重力补偿系统和医疗级减震座椅。我们的亚轨道旅行仅需简单的常规体检，而在您出发前的一周，还会进行专业的失重适应性训练。";
    }
    if (userMessage.includes("价格") || userMessage.includes("钱")) {
      return "我们的探索之旅分为三个梯队：亚轨道探险起始于 150万人民币，轨道漫步起始于 580万人民币，而最顶级的深空探索则是 2500万人民币起。每个席位都包含尊享的行前训练和VIP保险。";
    }
    if (userMessage.includes("张明远")) {
      return "张明远先生是我们的首批亚轨道旅客之一。正如他所说，8分钟的失重让他看到了不一样的世界。他的随行影像和旅行日记您可以在我们的【旅客故事】板块详细了解。";
    }
    return `这是一个极其富有探索精神的问题！关于 "${userMessage}" ，我们 Orbit 使用了最前沿的航天科技和深空维生系统来保障每位旅客的绝对安全。如果您需要深入了解，我可以为您预约一位高级航天顾问。`;
  };

  const handleSend = async () => {
    if (!inputVal.trim() || isTyping) return;

    const userMessage = inputVal;
    const history = [...messages, { role: 'user', content: userMessage }];

    setInputVal('');
    setMessages(history);
    setIsTyping(true);

    let reply;
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history, sessionId: sessionIdRef.current }),
      });
      if (!res.ok) throw new Error(`AI endpoint returned ${res.status}`);
      const data = await res.json();
      reply = data.reply;
      if (!reply) throw new Error('AI endpoint returned no reply');
    } catch (e) {
      console.warn('AI navigator falling back to local replies:', e.message);
      reply = localReply(userMessage);
    }

    setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    setIsTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* 右下角悬浮入口按钮 */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-[100] w-14 h-14 rounded-full flex items-center justify-center border border-stellar-gold/30 backdrop-blur-md bg-[#050508]/80 shadow-[0_0_20px_rgba(229,211,179,0.2)] hover:shadow-[0_0_30px_rgba(229,211,179,0.4)] transition-all duration-500 cursor-pointer ${isOpen ? 'hidden' : 'flex'}`}
      >
        <div className="absolute inset-0 rounded-full border border-stellar-gold/10 animate-[spin_4s_linear_infinite]" />
        <svg className="w-6 h-6 text-stellar-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      </motion.button>

      {/* AI 对话框弹窗 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-[110] w-[380px] h-[600px] flex flex-col bg-glass-gradient backdrop-blur-glass border border-glass-border rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#050508]/60">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-8 h-8 rounded-full border border-stellar-gold/30 bg-stellar-gold/10">
                  <div className="w-2 h-2 rounded-full bg-stellar-gold animate-pulse" />
                </div>
                <div>
                  <h3 className="font-orbitron text-sm font-bold tracking-widest text-stellar-gold uppercase">ORBIT AI</h3>
                  <p className="font-mono text-[9px] text-white/40 tracking-widest uppercase">Intelligent Navigator</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-stellar-gold/20">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-5 py-3.5 ${
                    msg.role === 'user'
                      ? 'bg-stellar-gold/10 border border-stellar-gold/20 text-white rounded-br-none'
                      : 'bg-white/5 border border-white/10 text-white/80 rounded-bl-none'
                  }`}>
                    <p className="font-inter text-[13px] leading-relaxed font-light">{msg.content}</p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-none px-5 py-4 flex items-center gap-1.5">
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-stellar-gold/60" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-stellar-gold/60" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-stellar-gold/60" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-[#050508]/80">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="向星际领航员发送指令..."
                  className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3.5 pr-12 text-white text-[13px] font-light placeholder-white/30 focus:outline-none focus:border-stellar-gold/50 transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputVal.trim() || isTyping}
                  className="absolute right-2 w-9 h-9 flex items-center justify-center rounded-full bg-stellar-gold/10 text-stellar-gold hover:bg-stellar-gold hover:text-[#050508] disabled:opacity-30 disabled:hover:bg-stellar-gold/10 disabled:hover:text-stellar-gold transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
              <div className="text-center mt-3">
                <span className="font-mono text-[9px] text-white/20 tracking-widest uppercase">Orbit Intelligent Navigator</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}