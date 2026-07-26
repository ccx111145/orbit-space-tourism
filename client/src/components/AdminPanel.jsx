import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function StatCard({ icon, label, value, color }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="bg-white/5 border border-white/10 rounded-xl p-5"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl" style={{ backgroundColor: `${color}20` }}>
          {icon}
        </div>
        <span className="text-white/40 text-xs font-mono">{label}</span>
      </div>
      <div className="font-orbitron text-2xl font-bold" style={{ color }}>{value}</div>
    </motion.div>
  );
}

function BookingRow({ booking, onStatusChange }) {
  const [expanded, setExpanded] = useState(false);
  const expNames = { suborbital: '亚轨道', orbital: '轨道', deepspace: '深空' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-white/5"
    >
      <div className="grid grid-cols-[1fr_1fr_100px_100px_80px] gap-4 p-4 items-center hover:bg-white/[0.02] transition-colors">
        <div>
          <div className="text-white text-sm font-medium">{booking.guestName}</div>
          <div className="text-white/40 text-xs font-mono">{booking.email}</div>
        </div>
        <div>
          <span className="text-white/70 text-sm">{expNames[booking.experienceId] || booking.experienceId}</span>
          <div className="text-white/30 text-xs font-mono">{booking.date}</div>
        </div>
        <div>
          <span className="text-stellar-gold font-mono text-sm">{booking.guests}人</span>
        </div>
        <div>
          <button
            onClick={() => onStatusChange(booking.id, booking.status === 'confirmed' ? 'pending' : 'confirmed')}
            className={`px-3 py-1 rounded-full text-xs font-mono cursor-pointer border transition-colors ${
              booking.status === 'confirmed'
                ? 'bg-green-500/20 border-green-500/50 text-green-400'
                : 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400'
            }`}
          >
            {booking.status === 'confirmed' ? '已确认' : '待处理'}
          </button>
        </div>
        <div className="text-right text-white/30 text-xs font-mono">
          {new Date(booking.createdAt).toLocaleDateString('zh-CN')}
        </div>
      </div>
    </motion.div>
  );
}

export default function AdminPanel({ defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) fetchBookings();
  }, [isOpen]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/bookings');
      if (!res.ok) throw new Error(`/api/bookings returned ${res.status}`);
      const data = await res.json();
      // An error body is valid JSON but not an array — reversing/mapping it
      // would blank the panel with no explanation.
      setBookings(Array.isArray(data) ? [...data].reverse() : []);
    } catch (e) {
      console.warn('Admin fetch failed:', e.message);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (bookingId, newStatus) => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (!res.ok) throw new Error(`status update returned ${res.status}`);
      await fetchBookings();
    } catch (e) {
      console.warn('Status update failed:', e.message);
      // Re-sync so the UI shows the server's actual state rather than a
      // change that never landed.
      await fetchBookings();
    }
  };

  const filtered = bookings.filter(b => {
    if (filter === 'confirmed') return b.status === 'confirmed';
    if (filter === 'pending') return b.status === 'pending';
    return true;
  });

  const totalRevenue = filtered.reduce((sum, b) => {
    const prices = { suborbital: 150000, orbital: 580000, deepspace: 2500000 };
    return sum + (prices[b.experienceId] || 0);
  }, 0);

  const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;
  const pendingCount = bookings.filter(b => b.status === 'pending').length;

  if (!isOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-20 z-50 w-14 h-14 bg-gradient-to-br from-stellar-gold to-earth-blue rounded-full shadow-lg flex items-center justify-center cursor-pointer border-none"
      >
        <span className="text-2xl">⚙️</span>
        {pendingCount > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {pendingCount}
          </span>
        )}
      </motion.button>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-5xl max-h-[90vh] bg-gradient-to-b from-cosmic-blue/98 to-deep-space/98 border border-white/10 rounded-3xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🚀</span>
              <h2 className="font-orbitron text-xl text-white">管理面板</h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchBookings}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/60 text-xs hover:text-stellar-gold transition-colors cursor-pointer"
              >
                🔄 刷新
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-red-500 cursor-pointer bg-transparent"
              >
                <span className="text-white/60">✕</span>
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="p-6 grid grid-cols-4 gap-4">
            <StatCard icon="📋" label="总订单" value={bookings.length} color="#d4af37" />
            <StatCard icon="✅" label="已确认" value={confirmedCount} color="#22c55e" />
            <StatCard icon="⏳" label="待处理" value={pendingCount} color="#f59e0b" />
            <StatCard icon="💰" label="潜在营收" value={`¥${(totalRevenue / 10000).toFixed(0)}万`} color="#4a90d9" />
          </div>

          {/* Filters */}
          <div className="px-6 pb-4 flex gap-2">
            {[
              { id: 'all', label: '全部' },
              { id: 'pending', label: '待处理' },
              { id: 'confirmed', label: '已确认' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono cursor-pointer transition-colors border ${
                  filter === f.id
                    ? 'bg-stellar-gold/20 border-stellar-gold/50 text-stellar-gold'
                    : 'bg-white/5 border-white/10 text-white/50 hover:border-white/30'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Table Header */}
          <div className="px-6 pb-2 grid grid-cols-[1fr_1fr_100px_100px_80px] gap-4 text-white/30 text-xs font-mono uppercase tracking-wider">
            <span>客户</span>
            <span>体验/日期</span>
            <span>人数</span>
            <span>状态</span>
            <span className="text-right">创建</span>
          </div>

          {/* Bookings List */}
          <div className="flex-1 overflow-y-auto px-6 pb-6 scrollbar-thin">
            {loading ? (
              <div className="flex justify-center py-12">
                <motion.div
                  className="w-8 h-8 border-2 border-stellar-gold/30 border-t-stellar-gold rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-12 text-white/40 text-sm">暂无数据</div>
            ) : (
              filtered.map(b => (
                <BookingRow key={b.id} booking={b} onStatusChange={changeStatus} />
              ))
            )}
          </div>
        </motion.div>
      </motion.div>
      <style>{`
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); border-radius: 2px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(212,175,55,0.3); border-radius: 2px; }
      `}</style>
    </AnimatePresence>
  );
}
