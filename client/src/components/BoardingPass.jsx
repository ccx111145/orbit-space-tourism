import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BoardingPass({ isOpen, onClose, bookingData }) {
  if (!isOpen || !bookingData) return null;

  // 生成一些随机但看起来很真实的航班信息
  const flightNo = `ORB-${Math.floor(Math.random() * 900) + 100}`;
  const seatNo = `${String.fromCharCode(65 + Math.floor(Math.random() * 6))}-${Math.floor(Math.random() * 20) + 1}`;
  const gate = `G-${Math.floor(Math.random() * 9) + 1}`;

  const getExperienceDetails = (type) => {
    switch(type) {
      case 'suborbital': return { name: '亚轨道边缘', dest: 'KARMAN LINE', altitude: '100 KM' };
      case 'orbital': return { name: '地球低轨道', dest: 'LEO ORBIT', altitude: '400 KM' };
      case 'deepspace': return { name: '深空巡游', dest: 'LUNAR ORBIT', altitude: '384,400 KM' };
      default: return { name: '未知区域', dest: 'UNKNOWN', altitude: '---' };
    }
  };

  const expDetails = getExperienceDetails(bookingData.experienceId);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 50, opacity: 0, rotateX: 20 }}
          animate={{ y: 0, opacity: 1, rotateX: 0 }}
          exit={{ y: 50, opacity: 0, rotateX: -20 }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl perspective-[1000px]"
        >
          {/* 金色光晕背景 */}
          <div className="absolute -inset-1 bg-gradient-to-r from-stellar-gold/0 via-stellar-gold/20 to-stellar-gold/0 rounded-[32px] blur-xl" />

          {/* 船票主体 */}
          <div className="relative flex flex-col md:flex-row bg-[#0a0a0f] border border-white/10 rounded-[24px] overflow-hidden shadow-2xl">

            {/* 左侧主区块 */}
            <div className="relative flex-1 p-8 md:p-10 bg-gradient-to-br from-[#1a1a2e] to-[#0a0a0f] border-r border-dashed border-white/20">

              {/* 顶部 Logo 与 状态 */}
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border border-stellar-gold flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-stellar-gold animate-pulse" />
                  </div>
                  <span className="font-orbitron text-2xl font-bold tracking-widest text-white">SPACE DRIFT</span>
                </div>
                <div className="px-3 py-1 bg-stellar-gold/10 border border-stellar-gold/30 rounded-full">
                  <span className="font-mono text-xs text-stellar-gold tracking-widest">CONFIRMED</span>
                </div>
              </div>

              {/* 乘客名 */}
              <div className="mb-10">
                <div className="text-white/40 text-xs tracking-widest mb-1.5 uppercase">PASSENGER NAME</div>
                <div className="font-orbitron text-4xl text-white tracking-widest uppercase">
                  {bookingData.guestName || "GUEST"}
                </div>
              </div>

              {/* 航班详情网格 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                <div>
                  <div className="text-white/40 text-[10px] tracking-widest mb-1 uppercase">CLASS</div>
                  <div className="font-mono text-lg text-stellar-gold font-bold">FIRST</div>
                </div>
                <div>
                  <div className="text-white/40 text-[10px] tracking-widest mb-1 uppercase">FLIGHT</div>
                  <div className="font-mono text-lg text-white font-bold">{flightNo}</div>
                </div>
                <div>
                  <div className="text-white/40 text-[10px] tracking-widest mb-1 uppercase">DATE</div>
                  <div className="font-mono text-lg text-white font-bold">{bookingData.date || "TBD"}</div>
                </div>
                <div>
                  <div className="text-white/40 text-[10px] tracking-widest mb-1 uppercase">SEAT</div>
                  <div className="font-mono text-lg text-white font-bold">{seatNo}</div>
                </div>
              </div>

              {/* 目的地 */}
              <div className="flex items-center justify-between border-t border-white/10 pt-8">
                <div>
                  <div className="text-white/40 text-[10px] tracking-widest mb-1 uppercase">FROM</div>
                  <div className="font-orbitron tracking-widest text-[#4a90d9]">EARTH</div>
                  <div className="font-mono text-[10px] text-white/30 mt-1">SPACEPORT ALPHA</div>
                </div>

                {/* 连接线 */}
                <div className="flex-1 flex items-center justify-center px-4">
                  <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-stellar-gold to-transparent relative">
                    <motion.div
                      className="absolute -top-1 w-2 h-2 bg-stellar-gold rounded-full"
                      animate={{ left: ["0%", "100%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-white/40 text-[10px] tracking-widest mb-1 uppercase">DESTINATION</div>
                  <div className="font-orbitron tracking-widest text-[#4a90d9]">{expDetails.dest}</div>
                  <div className="font-mono text-[10px] text-white/30 mt-1">ALT: {expDetails.altitude}</div>
                </div>
              </div>
            </div>

            {/* 右侧副区块 (撕页处) */}
            <div className="w-full md:w-64 bg-[#0a0a0f] p-8 flex flex-col justify-between items-center relative overflow-hidden">
              {/* 装饰性半圆镂空 (模拟打孔) */}
              <div className="hidden md:block absolute -left-4 top-[-20px] w-8 h-8 rounded-full bg-black/80" />
              <div className="hidden md:block absolute -left-4 bottom-[-20px] w-8 h-8 rounded-full bg-black/80" />

              <div className="w-full">
                <div className="text-white/40 text-[10px] tracking-widest mb-1 text-center uppercase">BOARDING GATE</div>
                <div className="font-orbitron tracking-widest text-4xl text-stellar-gold text-center mb-8">{gate}</div>

                <div className="space-y-4">
                  <div>
                    <div className="text-white/40 text-[10px] tracking-widest mb-1 uppercase">MISSION</div>
                    <div className="font-mono text-sm text-white">{expDetails.name}</div>
                  </div>
                  <div>
                    <div className="text-white/40 text-[10px] tracking-widest mb-1 uppercase">PASSENGERS</div>
                    <div className="font-mono text-sm text-white">{bookingData.guests || 1} ADULT</div>
                  </div>
                </div>
              </div>

              {/* 模拟条形码 */}
              <div className="mt-8 flex w-full h-16 opacity-70">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-full bg-white"
                    style={{
                      width: `${Math.random() * 4 + 1}px`,
                      marginRight: `${Math.random() * 3}px`
                    }}
                  />
                ))}
              </div>
              <div className="font-mono text-[8px] text-white/30 tracking-[0.5em] mt-2">
                {Math.random().toString(36).substring(2, 15).toUpperCase()}
              </div>
            </div>

          </div>

          {/* 操作按钮 */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => window.print()}
              className="px-6 py-2 bg-white/5 border border-white/20 text-white font-mono text-xs tracking-widest rounded-full hover:bg-white/10 transition-colors"
            >
              打印留念 [PRINT]
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-stellar-gold/20 border border-stellar-gold/40 text-stellar-gold font-mono text-xs tracking-widest rounded-full hover:bg-stellar-gold/30 transition-colors"
            >
              关闭 [CLOSE]
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}