import { useState, useEffect } from 'react';

const translations = {
  zh: {
    header: {
      brand: 'ORBIT',
      nav: ['体验', '预订', '关于'],
      cta: '立即预订'
    },
    hero: {
      subtitle: '超越地球 · 触及星辰',
      title: '奢华太空旅游体验',
      stats: ['已执行任务', '安全记录', '最高轨道'],
      cta1: '开始预订',
      cta2: '探索体验',
      scroll: '滚动探索'
    },
    iss: {
      title: '实时轨道追踪',
      subtitle: '国际空间站当前位置',
      live: '实时追踪中',
      position: '当前位置',
      lat: '纬度',
      lon: '经度',
      altitude: '轨道高度',
      velocity: '飞行速度',
      visibility: '可视状态',
      period: '轨道周期',
      orbits: '日均绕地'
    },
    panorama: {
      intro: '移动光标探索 · 点击光点查看细节',
      gotIt: '知道了',
      modes: ['俯瞰地球', '深空星野', '轨道日出'],
      location: '穹顶舱 · 海拔 400 km'
    },
    experiences: {
      title: '太空探索体验',
      subtitle: '从亚轨道到深空，每一段旅程都是人类文明的里程碑',
      loading: '正在获取体验数据...',
      cta: '查看详情',
      seats: '剩余舱位',
      more: '更多定制方案即将推出',
      consult: '咨询专属定制旅程'
    },
    countdown: {
      title: '发射倒计时',
      days: '天',
      hours: '时',
      minutes: '分',
      seconds: '秒',
      live: '实时追踪中'
    },
    testimonials: {
      title: '旅客评价',
      subtitle: '来自真实旅客的星际旅程分享',
      rating: '平均评分',
      experience: '旅客体验',
      recommend: '推荐率'
    },
    booking: {
      title: '预订您的星际旅程',
      subtitle: '我们将在24小时内与您确认',
      select: '选择体验',
      name: '姓名',
      guests: '人数',
      email: '邮箱',
      phone: '电话（选填）',
      date: '期望日期',
      submit: '确认预订',
      submitting: '处理中...',
      success: '预订成功！确认邮件已发送至您的邮箱',
      terms: '预订表示您同意我们的服务条款和隐私政策',
      namePlaceholder: '请输入姓名',
      errName: '请输入您的姓名',
      errEmail: '请输入有效的邮箱地址',
      errDate: '请选择期望日期',
      errSubmit: '预订失败',
      errRetry: '预订失败，请稍后重试'
    },
    faq: {
      title: '常见问题',
      subtitle: '关于太空旅行的常见疑问',
      moreQuestions: '还有其他问题？',
      contact: '联系我们'
    },
    footer: {
      tagline: '超越地球，触及星辰',
      slogan: '人类一小步，文明一大步',
      contact: '联系方式',
      partners: '合作伙伴',
      copyright: 'All rights reserved.'
    }
  },
  en: {
    header: {
      brand: 'ORBIT',
      nav: ['Experience', 'Booking', 'About'],
      cta: 'Book Now'
    },
    hero: {
      subtitle: 'Beyond Earth · Touch the Stars',
      title: 'Luxury Space Tourism',
      stats: ['Missions', 'Safety Record', 'Max Altitude'],
      cta1: 'Start Booking',
      cta2: 'Explore',
      scroll: 'Scroll'
    },
    iss: {
      title: 'Real-Time Orbit Tracking',
      subtitle: 'Live ISS Position',
      live: 'Live Tracking',
      position: 'Position',
      lat: 'Latitude',
      lon: 'Longitude',
      altitude: 'Altitude',
      velocity: 'Velocity',
      visibility: 'Visibility',
      period: 'Orbit Period',
      orbits: 'Daily Orbits'
    },
    panorama: {
      intro: 'Move cursor to explore · Click dots for details',
      gotIt: 'Got it',
      modes: ['Earth View', 'Deep Space', 'Orbit Dawn'],
      location: 'Cupola · 400 km Altitude'
    },
    experiences: {
      title: 'Space Experiences',
      subtitle: 'From suborbital to deep space, every journey is a milestone of civilization',
      loading: 'Loading experiences...',
      cta: 'View Details',
      seats: 'Available',
      more: 'More custom packages coming soon',
      consult: 'Consult Custom Journey'
    },
    countdown: {
      title: 'Launch Countdown',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Mins',
      seconds: 'Secs',
      live: 'Live Tracking'
    },
    testimonials: {
      title: 'Testimonials',
      subtitle: 'Real testimonials from space travelers',
      rating: 'Rating',
      experience: 'Experiences',
      recommend: 'Recommend'
    },
    booking: {
      title: 'Book Your Space Journey',
      subtitle: 'We will confirm within 24 hours',
      select: 'Select Experience',
      name: 'Name',
      guests: 'Guests',
      email: 'Email',
      phone: 'Phone (Optional)',
      date: 'Preferred Date',
      submit: 'Confirm Booking',
      submitting: 'Processing...',
      success: 'Booking successful! Confirmation email sent.',
      terms: 'Booking means you agree to our terms and privacy policy',
      namePlaceholder: 'Your name',
      errName: 'Please enter your name',
      errEmail: 'Please enter a valid email',
      errDate: 'Please select a date',
      errSubmit: 'Booking failed',
      errRetry: 'Booking failed, please try again'
    },
    faq: {
      title: 'FAQ',
      subtitle: 'Common questions about space travel',
      moreQuestions: 'Have more questions?',
      contact: 'Contact Us'
    },
    footer: {
      tagline: 'Beyond Earth · Touch the Stars',
      slogan: 'One small step for man, one giant leap for mankind',
      contact: 'Contact',
      partners: 'Partners',
      copyright: 'All rights reserved.'
    }
  }
};

// A hook, not a component: it returns a plain object rather than JSX. Naming it
// `use*` keeps the rules of hooks enforceable — calling it `LanguageSwitcher()`
// registered its hooks on the caller's fiber and tripped react-refresh.
export function useLanguage() {
  const [lang, setLang] = useState('zh');

  useEffect(() => {
    const saved = localStorage.getItem('orbit-lang');
    if (saved && translations[saved]) {
      setLang(saved);
    }
  }, []);

  const changeLang = (newLang) => {
    if (!translations[newLang]) return;
    setLang(newLang);
    localStorage.setItem('orbit-lang', newLang);
  };

  return { t: translations[lang], lang, setLang: changeLang };
}

export { translations };
