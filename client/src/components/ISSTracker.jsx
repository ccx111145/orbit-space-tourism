import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/* ── 简化世界地图轮廓 ── */
const CONTINENTS = [
  // 北美洲
  [[-168,64],[-162,54],[-148,60],[-140,60],[-130,55],[-124,50],[-122,46],[-124,42],[-120,34],[-117,32],[-106,32],[-100,28],[-96,18],[-88,20],[-82,24],[-80,26],[-80,30],[-74,40],[-70,42],[-66,44],[-64,46],[-60,48],[-56,50],[-54,52],[-58,54],[-64,56],[-68,58],[-74,58],[-80,60],[-86,64],[-96,68],[-108,68],[-130,64],[-148,64],[-168,64]],
  // 南美洲
  [[-80,8],[-75,6],[-72,10],[-70,12],[-66,18],[-60,8],[-56,4],[-50,-2],[-42,-2],[-36,-4],[-34,-8],[-36,-14],[-38,-18],[-40,-22],[-44,-24],[-50,-28],[-54,-30],[-58,-34],[-64,-38],[-68,-46],[-70,-50],[-72,-52],[-74,-44],[-76,-34],[-78,-24],[-78,-16],[-80,-4],[-80,0],[-80,8]],
  // 欧洲
  [[-10,36],[0,38],[4,42],[8,44],[10,46],[12,48],[14,50],[16,52],[18,54],[20,56],[24,58],[30,60],[40,70],[42,68],[48,64],[52,58],[52,54],[48,54],[44,56],[38,56],[28,56],[22,54],[18,52],[14,48],[12,44],[8,40],[2,38],[-4,36],[-8,38],[-10,36]],
  // 非洲
  [[-16,14],[-12,8],[-8,4],[-4,6],[4,6],[8,4],[12,4],[16,2],[20,-4],[24,-8],[28,-12],[32,-18],[36,-22],[36,-28],[30,-32],[28,-34],[24,-34],[18,-34],[14,-32],[12,-28],[10,-22],[8,-16],[6,-10],[4,-4],[2,0],[-2,2],[-6,6],[-10,8],[-14,12],[-16,14]],
  // 亚洲
  [[40,70],[54,72],[70,72],[90,72],[110,72],[130,68],[142,64],[148,58],[150,52],[148,44],[144,42],[136,40],[130,36],[128,34],[130,30],[128,26],[124,24],[120,22],[116,20],[110,18],[106,20],[100,16],[94,14],[88,14],[84,20],[80,22],[76,24],[72,22],[68,26],[64,24],[56,26],[50,28],[46,30],[44,34],[40,38],[36,42],[34,46],[36,50],[40,54],[40,58],[40,70]],
  // 东南亚群岛
  [[96,6],[100,2],[104,-2],[106,-4],[108,-6],[112,-8],[116,-8],[120,-6],[124,-4],[126,-2],[128,0],[130,2],[128,4],[124,6],[120,8],[116,6],[112,4],[108,4],[104,4],[100,6],[96,6]],
  // 澳大利亚
  [[114,-14],[118,-16],[122,-16],[128,-14],[136,-12],[144,-14],[148,-18],[150,-22],[150,-28],[148,-32],[144,-36],[140,-36],[136,-34],[130,-32],[126,-28],[120,-24],[116,-20],[114,-18],[114,-14]],
  // 东亚群岛（日本等）
  [[130,32],[132,34],[134,36],[136,38],[138,40],[140,42],[142,42],[144,40],[144,38],[142,36],[140,34],[136,32],[132,30],[130,32]],
  // 格陵兰
  [[-52,60],[-48,64],[-44,68],[-36,72],[-28,76],[-18,78],[-14,76],[-18,72],[-24,68],[-32,64],[-40,62],[-48,60],[-52,60]],
  // 马达加斯加
  [[44,-14],[46,-16],[48,-20],[50,-24],[48,-26],[46,-24],[44,-22],[44,-18],[44,-14]],
  // 新西兰
  [[166,-36],[168,-38],[172,-40],[174,-42],[174,-44],[172,-46],[170,-44],[168,-42],[166,-38],[166,-36]],
];

/* ── 将经纬度映射到 Canvas ── */
function lonLatToXY(lon, lat, w, h, pad = 30) {
  const x = pad + ((lon + 180) / 360) * (w - pad * 2);
  const y = pad + ((90 - lat) / 180) * (h - pad * 2);
  return { x, y };
}

/* ── 计算太阳直射点（近似） ── */
function getSolarPosition() {
  const now = new Date();
  const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60;
  const dayOfYear = Math.floor((now - new Date(now.getUTCFullYear(), 0, 0)) / 86400000);
  const declination = 23.44 * Math.sin((2 * Math.PI / 365) * (dayOfYear - 81));
  const lon = (utcHours / 24) * 360 - 180;
  return { lon, lat: declination };
}

/* ── 主组件 ── */
export default function ISSTracker({ t }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  const [issData, setIssData] = useState(null);
  const trailRef = useRef([]);

  /* 获取 ISS 数据 */
  useEffect(() => {
    const fetchISS = async () => {
      try {
        const res = await fetch('/api/iss/position');
        if (!res.ok) throw new Error('API error');
        const data = await res.json();
        setIssData(data);

        const pos = { lat: data.latitude, lon: data.longitude, time: Date.now() };
        trailRef.current = [...trailRef.current.slice(-120), pos];
      } catch (e) {
        console.warn('ISS fetch failed:', e.message);
      }
    };

    // 10s rather than 4s: the shared /api limiter allows ~13 req/min, and a 4s
    // poll alone exceeded that and started 429-ing the whole page. Polling also
    // pauses while the tab is hidden.
    let interval = null;

    const start = () => {
      if (interval) return;
      fetchISS();
      interval = setInterval(fetchISS, 10000);
    };

    const stop = () => {
      clearInterval(interval);
      interval = null;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    if (!document.hidden) start();
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  /* Canvas 绘制 */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) { animRef.current = requestAnimationFrame(draw); return; }

      // Assigning canvas.width/height reallocates the backing store and clears
      // it, so only do it when the size actually changed.
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const pad = 20;
      // 背景
      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, w, h);

      // ── 经纬网 ──
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 0.5;
      for (let lat = -60; lat <= 60; lat += 30) {
        const y = pad + ((90 - lat) / 180) * (h - pad * 2);
        ctx.beginPath();
        ctx.moveTo(pad, y);
        ctx.lineTo(w - pad, y);
        ctx.stroke();
      }
      for (let lon = -150; lon <= 150; lon += 30) {
        const x = pad + ((lon + 180) / 360) * (w - pad * 2);
        ctx.beginPath();
        ctx.moveTo(x, pad);
        ctx.lineTo(x, h - pad);
        ctx.stroke();
      }

      // ── 日照区域 ──
      const sun = getSolarPosition();
      const sunXY = lonLatToXY(sun.lon, sun.lat, w, h, pad);

      // 夜半球渐变
      const nightGrad = ctx.createRadialGradient(
        sunXY.x, sunXY.y, Math.min(w, h) * 0.15,
        sunXY.x, sunXY.y, Math.max(w, h) * 1.2
      );
      nightGrad.addColorStop(0, 'rgba(10,10,15,0)');
      nightGrad.addColorStop(0.35, 'rgba(10,10,15,0.05)');
      nightGrad.addColorStop(0.55, 'rgba(5,5,10,0.15)');
      nightGrad.addColorStop(0.75, 'rgba(5,5,10,0.45)');
      nightGrad.addColorStop(0.9, 'rgba(3,3,8,0.7)');
      nightGrad.addColorStop(1, 'rgba(3,3,8,0.85)');
      ctx.fillStyle = nightGrad;
      ctx.fillRect(0, 0, w, h);

      // 日照侧光晕
      const dayGlow = ctx.createRadialGradient(sunXY.x, sunXY.y, 0, sunXY.x, sunXY.y, Math.min(w, h) * 0.4);
      dayGlow.addColorStop(0, 'rgba(74,144,217,0.12)');
      dayGlow.addColorStop(0.5, 'rgba(74,144,217,0.04)');
      dayGlow.addColorStop(1, 'rgba(74,144,217,0)');
      ctx.fillStyle = dayGlow;
      ctx.fillRect(0, 0, w, h);

      // ── 大陆轮廓 ──
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 0.7;
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      CONTINENTS.forEach(polygon => {
        ctx.beginPath();
        const start = lonLatToXY(polygon[0][0], polygon[0][1], w, h, pad);
        ctx.moveTo(start.x, start.y);
        for (let i = 1; i < polygon.length; i++) {
          const pt = lonLatToXY(polygon[i][0], polygon[i][1], w, h, pad);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // ── 赤道高亮 ──
      const eqY = pad + ((90 - 0) / 180) * (h - pad * 2);
      ctx.strokeStyle = 'rgba(212,175,55,0.1)';
      ctx.lineWidth = 0.5;
      ctx.setLineDash([8, 16]);
      ctx.beginPath();
      ctx.moveTo(pad, eqY);
      ctx.lineTo(w - pad, eqY);
      ctx.stroke();
      ctx.setLineDash([]);

      // ── ISS 轨道轨迹 ──
      const trailPts = trailRef.current;
      if (trailPts.length > 1) {
        // 绘制轨迹线
        ctx.strokeStyle = 'rgba(212,175,55,0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        const first = lonLatToXY(trailPts[0].lon, trailPts[0].lat, w, h, pad);
        ctx.moveTo(first.x, first.y);
        for (let i = 1; i < trailPts.length; i++) {
          const pt = lonLatToXY(trailPts[i].lon, trailPts[i].lat, w, h, pad);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();

        // 渐变轨迹末端
        const recent = trailPts.slice(-8);
        if (recent.length > 1) {
          ctx.strokeStyle = 'rgba(212,175,55,0.5)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          const rFirst = lonLatToXY(recent[0].lon, recent[0].lat, w, h, pad);
          ctx.moveTo(rFirst.x, rFirst.y);
          for (let i = 1; i < recent.length; i++) {
            const pt = lonLatToXY(recent[i].lon, recent[i].lat, w, h, pad);
            ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        }
      }

      // ── ISS 当前位置标记 ──
      if (issData) {
        const issXY = lonLatToXY(issData.longitude, issData.latitude, w, h, pad);

        // 外层光晕
        const glowGrad = ctx.createRadialGradient(issXY.x, issXY.y, 2, issXY.x, issXY.y, 22);
        glowGrad.addColorStop(0, 'rgba(212,175,55,0.7)');
        glowGrad.addColorStop(0.3, 'rgba(212,175,55,0.25)');
        glowGrad.addColorStop(0.6, 'rgba(212,175,55,0.06)');
        glowGrad.addColorStop(1, 'rgba(212,175,55,0)');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(issXY.x, issXY.y, 22, 0, Math.PI * 2);
        ctx.fill();

        // 中层辉光
        const midGlow = ctx.createRadialGradient(issXY.x, issXY.y, 0, issXY.x, issXY.y, 8);
        midGlow.addColorStop(0, 'rgba(255,255,255,1)');
        midGlow.addColorStop(0.15, 'rgba(244,228,188,0.95)');
        midGlow.addColorStop(0.5, 'rgba(212,175,55,0.5)');
        midGlow.addColorStop(1, 'rgba(212,175,55,0)');
        ctx.fillStyle = midGlow;
        ctx.beginPath();
        ctx.arc(issXY.x, issXY.y, 8, 0, Math.PI * 2);
        ctx.fill();

        // 核心亮点
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(issXY.x, issXY.y, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f4e4bc';
        ctx.beginPath();
        ctx.arc(issXY.x, issXY.y, 2, 0, Math.PI * 2);
        ctx.fill();

        // 十字准星
        const cs = 6;
        ctx.strokeStyle = 'rgba(212,175,55,0.4)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(issXY.x - cs, issXY.y);
        ctx.lineTo(issXY.x - 1.5, issXY.y);
        ctx.moveTo(issXY.x + 1.5, issXY.y);
        ctx.lineTo(issXY.x + cs, issXY.y);
        ctx.moveTo(issXY.x, issXY.y - cs);
        ctx.lineTo(issXY.x, issXY.y - 1.5);
        ctx.moveTo(issXY.x, issXY.y + 1.5);
        ctx.lineTo(issXY.x, issXY.y + cs);
        ctx.stroke();
      }

      // ── 太阳直射点 ──
      const sunSize = 5;
      const sunGlow = ctx.createRadialGradient(sunXY.x, sunXY.y, 0, sunXY.x, sunXY.y, sunSize * 3);
      sunGlow.addColorStop(0, 'rgba(255,200,100,0.6)');
      sunGlow.addColorStop(0.5, 'rgba(255,200,100,0.15)');
      sunGlow.addColorStop(1, 'rgba(255,200,100,0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunXY.x, sunXY.y, sunSize * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffc864';
      ctx.beginPath();
      ctx.arc(sunXY.x, sunXY.y, sunSize, 0, Math.PI * 2);
      ctx.fill();

      // ── 刷新动画帧 ──
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [issData]);

  /* 格式化坐标 */
  const formatLat = (lat) => `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}`;
  const formatLon = (lon) => `${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;

  return (
    <section id="轨道追踪" className="py-32 px-4 relative overflow-hidden">
      {/* 背景 */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/5 to-deep-space" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-earth-blue/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-stellar-gold/3 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto">
        {/* 标题 */}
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
            Real-Time Orbit Tracking
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6 tracking-wide"
          >
            {t?.iss?.title || '实时轨道追踪'}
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
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            {t?.iss?.subtitle || '国际空间站当前位置，每4秒自动更新 · 金色轨迹线展示近期飞行路径'}
          </motion.p>
        </motion.div>

        {/* 地图 + 数据面板 */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Canvas 地图 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative rounded-xl overflow-hidden border border-white/10 bg-deep-space/60 backdrop-blur-sm shadow-2xl shadow-black/30"
            style={{ aspectRatio: '2 / 1' }}
          >
            <canvas
              ref={canvasRef}
              className="w-full h-full block"
            />

            {/* 更新指示器 */}
            <div className="absolute top-3 right-3 flex items-center gap-2 bg-deep-space/80 backdrop-blur-sm rounded-full px-3 py-1.5 border border-white/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="font-mono text-[10px] text-white/50 tracking-wider uppercase">{t?.iss?.live || 'Live'}</span>
            </div>
          </motion.div>

          {/* 数据面板 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="flex flex-col gap-4"
          >
            {/* 位置卡片 */}
            <div className="bg-cosmic-blue/60 backdrop-blur-sm border border-white/10 rounded-xl p-5">
              <h3 className="font-orbitron text-xs text-stellar-gold tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1 h-3 bg-stellar-gold rounded-full" />
                {t?.iss?.position || '当前位置'}
              </h3>
              {issData ? (
                <div className="space-y-3">
                  <div>
                    <span className="text-white/40 text-xs font-mono">{t?.iss?.lat || '纬度'} Latitude</span>
                    <div className="font-mono text-lg text-white mt-0.5">{formatLat(issData.latitude)}</div>
                  </div>
                  <div>
                    <span className="text-white/40 text-xs font-mono">{t?.iss?.lon || '经度'} Longitude</span>
                    <div className="font-mono text-lg text-white mt-0.5">{formatLon(issData.longitude)}</div>
                  </div>
                </div>
              ) : (
                <div className="text-white/30 font-mono text-sm py-4">{t?.iss?.loading || '获取数据中...'}</div>
              )}
            </div>

            {/* 飞行参数卡片 */}
            <div className="bg-cosmic-blue/60 backdrop-blur-sm border border-white/10 rounded-xl p-5 flex-1">
              <h3 className="font-orbitron text-xs text-stellar-gold tracking-wider mb-4 flex items-center gap-2">
                <span className="w-1 h-3 bg-stellar-gold rounded-full" />
                {t?.iss?.flight || '飞行参数'}
              </h3>
              {issData ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-xs font-mono">{t?.iss?.altitude || '轨道高度'}</span>
                    <span className="font-mono text-sm text-white">{issData.altitude.toFixed(1)} km</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-xs font-mono">{t?.iss?.velocity || '飞行速度'}</span>
                    <span className="font-mono text-sm text-white">{(issData.velocity / 1000).toFixed(2)} km/s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-xs font-mono">{t?.iss?.visibility || '可视状态'}</span>
                    <span className={`font-mono text-sm ${issData.visibility === 'daylight' ? 'text-yellow-400' : 'text-earth-blue'}`}>
                      {issData.visibility === 'daylight' ? '☀ ' + (t?.iss?.daylight || '日照区') : '🌙 ' + (t?.iss?.night || '阴影区')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-xs font-mono">{t?.iss?.period || '轨道周期'}</span>
                    <span className="font-mono text-sm text-white">~92.7 min</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-xs font-mono">{t?.iss?.orbits || '日均绕地'}</span>
                    <span className="font-mono text-sm text-white">~15.5 {t?.iss?.orbitsUnit || '圈'}</span>
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <div className="flex justify-between items-center">
                      <span className="text-white/40 text-xs font-mono">{t?.iss?.updated || '数据更新'}</span>
                      <span className="font-mono text-xs text-stellar-gold">
                        {new Date(issData.timestamp * 1000).toLocaleTimeString('zh-CN', { hour12: false })}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 animate-pulse">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <div className="h-3 w-16 bg-white/10 rounded" />
                      <div className="h-3 w-20 bg-white/10 rounded" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 小提示 */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-white/25 text-xs text-center font-mono"
            >
              {t?.iss?.note || '国际空间站以每秒约7.66公里的速度绕地球飞行'}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
