import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Imported so Vite fingerprints and emits the file; a raw /src/assets path
// resolves in dev but 404s in the production build.
import zhangMingyuanAvatar from '../assets/zhang-mingyuan.jpg';

const stories = [
  {
    id: 1,
    title: '8分钟的永恒',
    author: '张明远',
    role: '企业家',
    avatar: zhangMingyuanAvatar,
    experience: 'suborbital',
    date: '2026年4月',
    readTime: '8分钟',
    cover: 'https://images.unsplash.com/photo-1516849841032-87cbac4d85f3?w=800&q=80',
    excerpt: '当火箭引擎点火的那一刻，我感觉整个世界都安静了。8分钟的失重体验，彻底改变了我对生命的认知。',
    tags: ['失重体验', '航天', '人生感悟'],
    content: `火箭发射的那天，酒泉的清晨还带着几分寒意。我站在发射平台上，抬头看着即将搭载我的航天器，心中涌动着难以言喻的情绪。

"10、9、8..."倒计时开始了。我的心跳加速，但奇怪的是，并不恐惧。

"3、2、1，发射！"

巨大的推力将我压在座椅上。那种感觉，就像被一只无形的巨手猛然推向天空。窗外的景色飞速变化，云层在几秒钟内就被抛在身后。

12分钟后，我们抵达了110公里的高空。当失重状态来临的那一刻，一切都变了。

我松开安全带，身体轻轻飘了起来。透过舷窗，我第一次亲眼看到了地球的弧度——那种蓝色，那种美丽，让我想起了所有关于故乡的思念。

8分钟。在地面上，这只是喝一杯咖啡的时间。但在太空中，这8分钟成为了我生命中最漫长的时刻。

返回地球后，很多事情都变得不同了。那些曾经困扰我的烦恼，在浩瀚宇宙面前，显得如此渺小。`
  },
  {
    id: 2,
    title: '在星空中国家',
    author: '李星辰',
    role: '天体物理学家',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    experience: 'orbital',
    date: '2026年3月',
    readTime: '12分钟',
    cover: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    excerpt: '在ISS的5天里，我每天能看到16次日出日落。每一次日出，都是对生命的一次礼赞。',
    tags: ['国际空间站', '科研', '日出'],
    content: `作为一名天体物理学家，我研究宇宙已经二十多年。但直到真正进入太空，我才真正理解了什么是"仰望星空"。

在国际空间站的5天里，我每天看到16次日出日落。最初，我还会每次都拍照记录。但很快，我学会了静静地观看。

第一次太空漫步是我此行最难忘的经历。当我打开舱门，踏入真空的那一刻，整个宇宙在我面前展开。没有大气层的阻隔，星星比任何天文望远镜拍摄的都要明亮。

我甚至能看到地球大气层边缘那层薄薄的蓝色光晕——正是这层薄薄的"毯子"，保护着地球上的所有生命。

在国际空间站上，我完成了几项微重力物理实验。但更重要的是，我完成了一次心灵的旅程。

回来后，我给学生们上课时说："你们知道吗，在太空中，时间变慢了。不是因为相对论效应，而是因为我们开始真正珍惜每一秒钟。"`

},
  {
    id: 3,
    title: '蓝色星球',
    author: '陈雅琳',
    role: '艺术家',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    experience: 'orbital',
    date: '2026年1月',
    readTime: '10分钟',
    cover: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80',
    excerpt: '从太空看地球，她不是一张蓝色的图片，而是一个活生生的、会呼吸的生命体。',
    tags: ['艺术创作', '地球', '环保'],
    content: `我的太空之旅创作灵感始于一个简单的问题：艺术家能在太空中创作吗？

答案是肯定的。在国际空间站的5天里，我用随身携带的水彩和特制画布，创作了系列作品《蓝色星球》。

从太空看地球，她不是一张蓝色的图片，而是一个活生生的、会呼吸的生命体。我能看到云层的移动，能看到海洋的波光，能看到夜晚城市散发的温暖灯光。

最让我震撼的是非洲上空看到的撒哈拉沙漠。那些金色的沙丘，在阳光下闪闪发光，就像大地的指纹。

我的作品在回国后的展览上引起了巨大反响。很多人告诉我，看了这些画，他们第一次真正理解了为什么要保护地球。

是的，这就是太空旅行的意义之一：它让我们从更高的视角看待我们的家园，看待我们自己。`
  },
  {
    id: 4,
    title: '超越恐惧',
    author: '王海涛',
    role: '探险家',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    experience: 'suborbital',
    date: '2026年2月',
    readTime: '7分钟',
    cover: 'https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=800&q=80',
    excerpt: '我征服过珠穆朗玛，潜过马里亚纳海沟，但太空让我明白：真正的探险，是超越自我。',
    tags: ['探险', '挑战', '成长'],
    content: `作为一名职业探险家，我攀登过世界最高的山峰，潜入过最深的海洋。但太空，一直是我最大的梦想。

亚轨道飞行虽然只有3小时，但准备工作却持续了整整一周。失重适应训练、应急演练、舱内设备操作……每一项都让我更接近成为一名合格的"乘客"。

发射前夜，我失眠了。不是恐惧，而是一种难以抑制的兴奋。

失重状态下，我第一次真正理解了"自由"的含义。当身体不再受重力束缚，心灵也随之飘浮。我想起了一句话："真正的自由，不是想做什么就做什么，而是不想做什么就可以不做什么。"

回到地球后，我完成了人生第一次完全不带任何目的的休假。不是为了探险，不是为了挑战，只是静静地享受生活。

太空教会我的，是放慢脚步，是活在当下。`
  }
];

const experienceLabels = {
  suborbital: { name: '亚轨道探险', color: '#4a90d9' },
  orbital: { name: '轨道漫步', color: '#d4af37' },
  deepspace: { name: '深空探索', color: '#9333ea' }
};

function StoryCard({ story, onClick }) {
  const exp = experienceLabels[story.experience];

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="group relative bg-gradient-to-b from-cosmic-blue/60 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:border-white/30"
    >
      {/* Cover Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={story.cover}
          alt={story.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-deep-space/40 to-transparent" />

        {/* Experience Badge */}
        <div
          className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono backdrop-blur-sm"
          style={{
            backgroundColor: `${exp.color}30`,
            borderColor: exp.color,
            color: exp.color,
            border: '1px solid'
          }}
        >
          {exp.name}
        </div>

        {/* Read Time */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2 text-white/60 text-xs font-mono">
          <span>📖</span>
          <span>{story.readTime}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-orbitron text-xl text-white mb-3 group-hover:text-stellar-gold transition-colors">
          {story.title}
        </h3>

        <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-2">
          {story.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {story.tags.map((tag, i) => (
            <span key={i} className="px-2 py-1 bg-white/5 rounded text-xs text-white/40 font-mono">
              {tag}
            </span>
          ))}
        </div>

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/10">
          <img
            src={story.avatar}
            alt={story.author}
            className="w-10 h-10 rounded-full object-cover border border-white/20"
          />
          <div>
            <div className="text-white text-sm font-medium">{story.author}</div>
            <div className="text-white/40 text-xs">{story.role} · {story.date}</div>
          </div>
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-stellar-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.article>
  );
}

function StoryModal({ story, onClose }) {
  if (!story) return null;
  const exp = experienceLabels[story.experience];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] bg-gradient-to-b from-cosmic-blue to-deep-space border border-white/20 rounded-3xl overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header Image */}
        <div className="relative h-64 md:h-80">
          <img
            src={story.cover}
            alt={story.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-deep-space/50 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-8">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-mono mb-4"
              style={{
                backgroundColor: `${exp.color}30`,
                color: exp.color
              }}
            >
              {exp.name}
            </span>
            <h2 className="font-orbitron text-3xl md:text-4xl text-white">{story.title}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-320px)]">
          {/* Author Info */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
            <img
              src={story.avatar}
              alt={story.author}
              className="w-14 h-14 rounded-full object-cover border-2 border-stellar-gold/30"
            />
            <div>
              <div className="font-orbitron text-lg text-white">{story.author}</div>
              <div className="text-white/40 text-sm">{story.role}</div>
            </div>
            <div className="ml-auto text-right">
              <div className="text-white/40 text-sm">{story.date}</div>
              <div className="text-white/40 text-sm">阅读 {story.readTime}</div>
            </div>
          </div>

          {/* Story Content */}
          <div className="prose prose-invert max-w-none">
            {story.content.split('\n\n').map((paragraph, i) => (
              <p key={i} className="text-white/70 leading-relaxed mb-6 whitespace-pre-wrap">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-white/10">
            {story.tags.map((tag, i) => (
              <span key={i} className="px-4 py-2 bg-white/5 rounded-full text-xs text-white/60 font-mono">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function TravelStories({ t }) {
  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-stellar-gold/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-earth-blue/5 rounded-full blur-[120px]" />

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
            Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
          >
            {t?.stories?.title || '旅客故事'}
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
            {t?.stories?.subtitle || '聆听那些已经完成星际旅程的旅客，分享他们的真实体验'}
          </motion.p>
        </motion.div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {stories.map((story) => (
            <StoryCard
              key={story.id}
              story={story}
              onClick={() => setSelectedStory(story)}
            />
          ))}
        </div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-xl border border-white/20 text-white/60 font-mono text-sm hover:border-stellar-gold hover:text-stellar-gold transition-all duration-300 cursor-pointer bg-transparent"
          >
            加载更多故事
          </motion.button>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedStory && (
          <StoryModal
            story={selectedStory}
            onClose={() => setSelectedStory(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
