import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const launchSites = [
  { name: '酒泉卫星中心', lon: 100.5, lat: 40.9, country: '中国' },
  { name: '文昌发射场', lon: 110.9, lat: 19.6, country: '中国' },
  { name: '西昌发射场', lon: 102.2, lat: 28.2, country: '中国' },
  { name: '太原卫星中心', lon: 112.5, lat: 37.9, country: '中国' },
  { name: '卡纳维拉尔角', lon: -80.6, lat: 28.5, country: '美国' },
  { name: '范登堡基地', lon: -120.6, lat: 34.8, country: '美国' },
  { name: '拜科努尔发射场', lon: 63.3, lat: 45.9, country: '哈萨克斯坦' },
  { name: '库鲁航天中心', lon: -52.8, lat: 5.2, country: '法属圭亚那' },
  { name: '种子岛航天中心', lon: 131.0, lat: 30.4, country: '日本' },
  { name: '萨迪什·达万', lon: 80.2, lat: 13.7, country: '印度' },
];

function latLonToVec3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.15, 'rgba(255,255,200,0.8)');
  gradient.addColorStop(0.4, 'rgba(255,200,100,0.3)');
  gradient.addColorStop(0.7, 'rgba(255,100,50,0.05)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

function addStarfield(scene) {
  const starsGeometry = new THREE.BufferGeometry();
  const starsCount = 2000;
  const positions = new Float32Array(starsCount * 3);
  for (let i = 0; i < starsCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 200;
    positions[i + 1] = (Math.random() - 0.5) * 200;
    positions[i + 2] = (Math.random() - 0.5) * 200;
  }
  starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.1,
    transparent: true,
    opacity: 0.8
  });
  const stars = new THREE.Points(starsGeometry, starsMaterial);
  scene.add(stars);
  return stars;
}

export default function InteractiveGlobe({ t }) {
  const containerRef = useRef(null);
  const [selectedSite, setSelectedSite] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510);

    const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 200);
    camera.position.set(0, 2.5, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const controlsState = { target: new THREE.Vector3(0, 0, 0), distance: 5.5, theta: 0, phi: Math.PI / 2.5 };
    const controls = {
      update: () => {
        const { target, distance, theta, phi } = controlsState;
        camera.position.x = target.x + distance * Math.sin(phi) * Math.cos(theta);
        camera.position.y = target.y + distance * Math.cos(phi);
        camera.position.z = target.z + distance * Math.sin(phi) * Math.sin(theta);
        camera.lookAt(target);
      }
    };
    controls.update();

    let isDragging = false, prevX = 0, prevY = 0;

    const onMouseDown = (e) => { isDragging = true; prevX = e.clientX; prevY = e.clientY; };
    const onMouseUp = () => { isDragging = false; };
    const onMouseMove = (e) => {
      if (!isDragging) return;
      controlsState.theta -= (e.clientX - prevX) * 0.005;
      controlsState.phi -= (e.clientY - prevY) * 0.005;
      controlsState.phi = Math.max(0.2, Math.min(Math.PI - 0.2, controlsState.phi));
      prevX = e.clientX;
      prevY = e.clientY;
      controls.update();
    };
    const onWheel = (e) => {
      e.preventDefault();
      controlsState.distance += e.deltaY * 0.005;
      controlsState.distance = Math.max(3.5, Math.min(14, controlsState.distance));
      controls.update();
    };

    renderer.domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const ambientLight = new THREE.AmbientLight(0x334466, 0.8);
    scene.add(ambientLight);
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
    sunLight.position.set(10, 5, 8);
    scene.add(sunLight);
    const fillLight = new THREE.DirectionalLight(0x4488cc, 0.4);
    fillLight.position.set(-5, -2, -5);
    scene.add(fillLight);

    addStarfield(scene);

    const loader = new THREE.TextureLoader();

    const earthGeo = new THREE.SphereGeometry(2, 72, 72);
    const earthTex = loader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg');
    const bumpMap = loader.load('https://unpkg.com/three-globe/example/img/earth-topology.png');
    const specularMap = loader.load('https://unpkg.com/three-globe/example/img/earth-water.png');

    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      bumpMap: bumpMap,
      bumpScale: 0.04,
      specularMap: specularMap,
      specular: new THREE.Color(0x444444),
      roughness: 0.9,
      metalness: 0.05,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    scene.add(earth);

    const cloudGeo = new THREE.SphereGeometry(2.02, 72, 72);
    const cloudTex = loader.load('https://unpkg.com/three-globe/example/img/earth-clouds.png');
    const cloudMat = new THREE.MeshStandardMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      roughness: 1,
    });
    const clouds = new THREE.Mesh(cloudGeo, cloudMat);
    scene.add(clouds);

    const atmoGeo = new THREE.SphereGeometry(2.18, 72, 72);
    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      uniforms: {},
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vPosition = worldPos.xyz;
          vNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vec3 viewDir = normalize(cameraPosition - vPosition);
          float fresnel = 1.0 - abs(dot(viewDir, vNormal));
          fresnel = pow(fresnel, 3.0);
          gl_FragColor = vec4(0.35, 0.6, 1.0, 1.0) * fresnel * 0.5;
        }
      `
    });
    const atmo = new THREE.Mesh(atmoGeo, atmoMat);
    scene.add(atmo);

    const markersGroup = new THREE.Group();
    const glowTex = createGlowTexture();
    launchSites.forEach((site) => {
      const color = site.country === '中国' ? 0xff3333 : 0x00cccc;
      const pos = latLonToVec3(site.lat, site.lon, 2.04);

      const dotGeo = new THREE.SphereGeometry(0.025, 12, 12);
      const dotMat = new THREE.MeshBasicMaterial({ color });
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pos);
      dot.userData = { site };
      markersGroup.add(dot);

      const spriteMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        opacity: 0.8,
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.set(0.15, 0.15, 1);
      sprite.position.copy(pos);
      markersGroup.add(sprite);
    });
    scene.add(markersGroup);

    const issGroup = new THREE.Group();
    const issBodyGeo = new THREE.BoxGeometry(0.1, 0.012, 0.035);
    const issBody = new THREE.Mesh(issBodyGeo, new THREE.MeshStandardMaterial({ color: 0xeeeedd, metalness: 0.9, roughness: 0.1 }));
    issGroup.add(issBody);

    const panelGeo = new THREE.BoxGeometry(0.14, 0.001, 0.035);
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x224466, metalness: 0.7, roughness: 0.3 });
    const p1 = new THREE.Mesh(panelGeo, panelMat); p1.position.z = 0.04; issGroup.add(p1);
    const p2 = new THREE.Mesh(panelGeo, panelMat); p2.position.z = -0.04; issGroup.add(p2);

    const issGlowGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const issGlowMat = new THREE.MeshBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.5 });
    const issGlow = new THREE.Mesh(issGlowGeo, issGlowMat);
    issGroup.add(issGlow);
    scene.add(issGroup);

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onCanvasClick = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(markersGroup.children.filter(c => c.isMesh));
      if (intersects.length > 0) {
        const site = intersects[0].object.userData.site;
        if (site) {
          setSelectedSite(site.name);
          flyTo(site);
        }
      }
    };
    renderer.domElement.addEventListener('click', onCanvasClick);

    let flyTarget = null;
    let flyStart = null;
    let flyDuration = 1500;

    function flyTo(site) {
      flyStart = {
        target: controlsState.target.clone(),
        distance: controlsState.distance,
        theta: controlsState.theta,
        phi: controlsState.phi,
      };
      flyTarget = {
        target: latLonToVec3(site.lat, site.lon, 1).multiplyScalar(2.04),
        distance: 3.8,
        time: performance.now(),
      };
      flyDuration = 1500;
    }

    const onResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const animate = (now) => {
      animId = requestAnimationFrame(animate);

      earth.rotation.y += 0.0004;
      clouds.rotation.y += 0.0006;

      const t = now * 0.0001;
      const issLat = Math.sin(t * 0.6) * 51.6;
      const issLon = ((t * 45) % 360) - 180;
      issGroup.position.copy(latLonToVec3(issLat, issLon, 2.07));
      issGroup.rotation.y += 0.03;

      if (flyTarget) {
        const elapsed = now - flyTarget.time;
        const pct = Math.min(1, elapsed / flyDuration);
        const ease = 1 - Math.pow(1 - pct, 3);

        controlsState.target.lerpVectors(flyStart.target, flyTarget.target, ease);
        controlsState.distance = flyStart.distance + (flyTarget.distance - flyStart.distance) * ease;
        controlsState.theta += (pct === 1 ? 0 : 0.001);

        controls.update();
        if (pct >= 1) {
          flyTarget = null;
          flyStart = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    // Capture the first frame's id too: if cleanup runs before that frame ever
    // executes (StrictMode's double mount), an uncancelled loop is left behind.
    animId = requestAnimationFrame(animate);

    const flyToSiteFn = (siteName) => {
      const site = launchSites.find(s => s.name === siteName);
      if (site) {
        setSelectedSite(siteName);
        flyTo(site);
      }
    };

    window.__orbitFlyTo = flyToSiteFn;

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      renderer.domElement.removeEventListener('click', onCanvasClick);
      renderer.domElement.removeEventListener('wheel', onWheel);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  const handleSiteClick = (siteName) => {
    setSelectedSite(siteName);
    const flyFn = window.__orbitFlyTo;
    if (flyFn) flyFn(siteName);
  };

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-deep-space via-cosmic-blue/10 to-deep-space" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-stellar-gold text-xs tracking-[0.4em] mb-4 uppercase"
          >
            3D Earth
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6"
          >
            真实3D地球
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/50 text-lg"
          >
            拖拽旋转 · 滚轮缩放 · 点击右侧列表飞至发射场
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div
              ref={containerRef}
              className="relative rounded-3xl overflow-hidden border border-white/10 bg-deep-space/80"
              style={{ height: '550px' }}
            />
            <div className="absolute top-4 left-4 bg-deep-space/80 backdrop-blur-sm border border-stellar-gold/30 rounded-xl px-4 py-3">
              <div className="flex items-center gap-2 mb-1">
                <div className="relative">
                  <div className="w-3 h-3 bg-stellar-gold rounded-full" />
                  <span className="absolute inset-0 rounded-full bg-stellar-gold animate-ping opacity-50" />
                </div>
                <span className="text-stellar-gold text-xs font-mono font-bold">ISS 实时追踪</span>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 bg-deep-space/80 backdrop-blur-sm border border-white/10 rounded-xl px-3 py-2">
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500" /><span className="text-white/50">中国</span></div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-cyan-500" /><span className="text-white/50">其他</span></div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-stellar-gold" /><span className="text-white/50">ISS</span></div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="bg-gradient-to-br from-cosmic-blue/80 to-deep-space/90 backdrop-blur-xl border border-stellar-gold/30 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-stellar-gold/20 flex items-center justify-center">
                  <span className="text-2xl">🛰️</span>
                </div>
                <div>
                  <h3 className="font-orbitron text-white font-bold">国际空间站</h3>
                  <p className="text-white/40 text-xs">实时运行中</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-white/40 text-xs mb-1">轨道高度</div>
                  <div className="text-stellar-gold font-mono">420 km</div>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="text-white/40 text-xs mb-1">飞行速度</div>
                  <div className="text-stellar-gold font-mono">7.66 km/s</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cosmic-blue/60 to-deep-space/90 backdrop-blur-xl border border-white/10 rounded-2xl p-5">
              <h3 className="font-orbitron text-white font-bold mb-4 flex items-center gap-2">
                <span>🚀</span>
                <span>全球发射中心</span>
              </h3>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
                {launchSites.map((site, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ x: 5, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSiteClick(site.name)}
                    className={`w-full p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      selectedSite === site.name
                        ? 'bg-stellar-gold/15 border-stellar-gold/50'
                        : 'bg-white/5 border-white/10 hover:border-white/30'
                    }`}
                    style={{ background: selectedSite === site.name ? 'rgba(212,175,55,0.15)' : undefined }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-sm text-white">{site.name}</span>
                      <div className={`w-2 h-2 rounded-full ${site.country === '中国' ? 'bg-red-500' : 'bg-cyan-500'}`} />
                    </div>
                    <div className="text-white/40 text-xs">{site.country}</div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); border-radius: 2px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(212,175,55,0.3); border-radius: 2px; }
      `}</style>
    </section>
  );
}
