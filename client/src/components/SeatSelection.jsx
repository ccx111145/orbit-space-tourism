import React, { useState } from 'react';
import { motion } from 'framer-motion';

const cabins = [
  { id: 'c1', name: '穹顶全景舱 (Cupola Suite)', type: 'luxury', price: 500000, status: 'available', x: 50, y: 15 },
  { id: 'c2', name: '零重力套房 A (Zero-G Suite A)', type: 'premium', price: 250000, status: 'booked', x: 30, y: 40 },
  { id: 'c3', name: '零重力套房 B (Zero-G Suite B)', type: 'premium', price: 250000, status: 'available', x: 70, y: 40 },
  { id: 'c4', name: '标准观测舱 01 (Standard 01)', type: 'standard', price: 100000, status: 'available', x: 35, y: 70 },
  { id: 'c5', name: '标准观测舱 02 (Standard 02)', type: 'standard', price: 100000, status: 'available', x: 65, y: 70 },
  { id: 'c6', name: '机组控制区 (Crew Only)', type: 'crew', price: 0, status: 'locked', x: 50, y: 90 },
];

export default function SeatSelection({ onSelect, selectedSeat }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="w-full max-w-4xl mx-auto my-12 p-8 bg-deep-space/80 backdrop-blur-md border border-white/10 rounded-3xl">
      <div className="text-center mb-10">
        <h3 className="font-orbitron text-3xl font-bold text-white mb-2">选择您的专属舱位</h3>
        <p className="text-white/50 text-sm font-mono">INTERACTIVE SPACECRAFT DECK PLAN</p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 items-center">
        {/* Left: The Map */}
        <div className="relative w-full md:w-1/2 aspect-[1/1.5] bg-cosmic-blue/30 rounded-full border-2 border-white/5 flex items-center justify-center p-4">
          <div className="absolute inset-0 border border-stellar-gold/20 rounded-full scale-[0.95]" />
          <div className="absolute inset-0 border border-stellar-gold/10 rounded-full scale-[0.9]" />
          
          {/* Spacecraft outline placeholder */}
          <svg viewBox="0 0 100 150" className="w-full h-full drop-shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <path 
              d="M50 5 C20 30, 10 70, 10 120 L90 120 C90 70, 80 30, 50 5 Z" 
              fill="none" 
              stroke="rgba(255,255,255,0.1)" 
              strokeWidth="1"
            />
            <path 
              d="M50 5 L50 120" 
              fill="none" 
              stroke="rgba(255,255,255,0.05)" 
              strokeWidth="0.5" 
              strokeDasharray="2 2"
            />
          </svg>

          {/* Seats */}
          {cabins.map((cabin) => {
            const isSelected = selectedSeat?.id === cabin.id;
            const isHovered = hovered === cabin.id;
            const isAvailable = cabin.status === 'available';

            let bgColor = 'bg-white/10';
            let borderColor = 'border-white/20';
            if (cabin.type === 'luxury') { borderColor = 'border-stellar-gold/50'; }
            if (cabin.type === 'premium') { borderColor = 'border-earth-blue/50'; }
            
            if (!isAvailable) {
              bgColor = 'bg-red-500/20';
              borderColor = 'border-red-500/30';
            } else if (isSelected) {
              bgColor = 'bg-stellar-gold/40';
              borderColor = 'border-stellar-gold';
            } else if (isHovered) {
              bgColor = 'bg-white/30';
            }

            return (
              <motion.button
                key={cabin.id}
                className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-lg border-2 flex items-center justify-center transition-colors ${bgColor} ${borderColor}`}
                style={{ left: `${cabin.x}%`, top: `${cabin.y}%` }}
                whileHover={isAvailable ? { scale: 1.1 } : {}}
                whileTap={isAvailable ? { scale: 0.9 } : {}}
                onClick={() => isAvailable && onSelect(cabin)}
                onMouseEnter={() => setHovered(cabin.id)}
                onMouseLeave={() => setHovered(null)}
                disabled={!isAvailable}
              >
                {isSelected && (
                  <motion.div 
                    layoutId="seat-selection-glow"
                    className="absolute inset-0 bg-stellar-gold rounded-lg blur-md opacity-50 z-[-1]"
                  />
                )}
                <span className="text-xs font-mono text-white/80">{cabin.id.toUpperCase()}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Right: Info Panel */}
        <div className="w-full md:w-1/2 space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[200px]">
            {selectedSeat ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={selectedSeat.id}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="inline-block px-2 py-1 bg-stellar-gold/20 text-stellar-gold text-[10px] font-mono rounded mb-2">
                      {selectedSeat.type.toUpperCase()}
                    </span>
                    <h4 className="font-orbitron text-xl text-white">{selectedSeat.name}</h4>
                  </div>
                  <div className="text-right">
                    <span className="block text-white/40 text-xs mb-1">升级附加费</span>
                    <span className="font-mono text-stellar-gold">+\${selectedSeat.price.toLocaleString()}</span>
                  </div>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  {selectedSeat.type === 'luxury' && "享受空间站最顶级的视野。360度全透明穹顶，让您在绝对私密的环境中将地球美景尽收眼底。"}
                  {selectedSeat.type === 'premium' && "宽敞舒适的零重力体验空间，配备私人观测窗和高级宇航服，适合追求平衡的旅行者。"}
                  {selectedSeat.type === 'standard' && "经典的太空航行体验，与其他旅客共享观测大厅，性价比之选。"}
                </p>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-white/30">
                <span className="text-4xl mb-4">💺</span>
                <p className="font-mono text-sm">请在左侧图纸中点击选择舱位</p>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-stellar-gold/50 bg-white/10 rounded" />
              <span className="text-xs text-white/60">奢华全景舱</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-earth-blue/50 bg-white/10 rounded" />
              <span className="text-xs text-white/60">高级套房</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-red-500/30 bg-red-500/20 rounded" />
              <span className="text-xs text-white/60">已被预订</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-stellar-gold bg-stellar-gold/40 rounded" />
              <span className="text-xs text-white/60">当前选择</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
