import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  gravity: number;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

export interface MelaFireworksHandle {
  launchSalvo: () => void;
  burstAtClientPoint: (clientX: number, clientY: number) => void;
  trailAtClientPoint: (clientX: number, clientY: number) => void;
}

const SPARK_COLORS = ['#FFD15C', '#FFE9A8', '#FF9F43', '#FFF8E7', '#FF6B6B'];

export const MelaVibesBackdrop = forwardRef<MelaFireworksHandle, { fastWheel: boolean }>(
  function MelaVibesBackdrop({ fastWheel }, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const rocketsRef = useRef<Rocket[]>([]);
    const reducedMotionRef = useRef(false);
    const lastTrailRef = useRef(0);

    const getVisibleSkyHeight = (fullHeight: number) => Math.min(fullHeight, 560);

    const spawnBurst = (x: number, y: number, count = 38) => {
      const baseColor = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.6 + Math.random() * 3.8;
        const color =
          Math.random() < 0.65
            ? baseColor
            : SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 44 + Math.random() * 30,
          size: 1.5 + Math.random() * 2.4,
          color,
          gravity: 0.048,
        });
      }
      // Bright white-gold core flash
      for (let i = 0; i < 12; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 1.5;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 24 + Math.random() * 12,
          size: 2 + Math.random() * 1.6,
          color: '#FFFBEB',
          gravity: 0.02,
        });
      }
    };

    const spawnSparkler = (x: number, y: number) => {
      for (let i = 0; i < 3; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 1.4;
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 4,
          y: y + (Math.random() - 0.5) * 4,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3,
          life: 0,
          maxLife: 18 + Math.random() * 16,
          size: 1.2 + Math.random() * 1.6,
          color: SPARK_COLORS[Math.floor(Math.random() * 3)],
          gravity: 0.035,
        });
      }
    };

    const launchRocket = (xRatio?: number, skyYRatio?: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const width = canvas.clientWidth || 360;
      const skyH = getVisibleSkyHeight(canvas.clientHeight || 520);
      const x = width * (xRatio ?? 0.18 + Math.random() * 0.72);
      const targetY = skyH * (skyYRatio ?? 0.18 + Math.random() * 0.34);
      rocketsRef.current.push({
        x,
        y: skyH * 0.92,
        vy: -(5.8 + Math.random() * 1.8),
        targetY,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
      });
    };

    useImperativeHandle(ref, () => ({
      launchSalvo: () => {
        if (reducedMotionRef.current) return;
        const canvas = canvasRef.current;
        const w = canvas?.clientWidth || 360;
        const skyH = getVisibleSkyHeight(canvas?.clientHeight || 520);
        // Immediate visible burst in upper-right + staggered rockets across the first screen
        spawnBurst(w * 0.76, skyH * 0.32, 42);
        window.setTimeout(() => launchRocket(0.24, 0.25), 120);
        window.setTimeout(() => spawnBurst(w * 0.52, skyH * 0.2, 36), 340);
      },
      burstAtClientPoint: (clientX: number, clientY: number) => {
        if (reducedMotionRef.current) return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
          spawnBurst(x, y, 40);
        }
      },
      trailAtClientPoint: (clientX: number, clientY: number) => {
        if (reducedMotionRef.current) return;
        const now = performance.now();
        if (now - lastTrailRef.current < 28) return;
        lastTrailRef.current = now;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
          if (particlesRef.current.length < 240) {
            spawnSparkler(x, y);
          }
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      reducedMotionRef.current =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotionRef.current) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = container.clientWidth;
        const h = container.clientHeight;
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize, { passive: true });

      // Instant welcome cracker burst right in the visible opening sky
      const initBurst1 = window.setTimeout(() => {
        const w = container.clientWidth;
        const skyH = getVisibleSkyHeight(container.clientHeight);
        spawnBurst(w * 0.8, skyH * 0.28, 34);
      }, 380);
      const initBurst2 = window.setTimeout(() => {
        launchRocket(0.62, 0.22);
      }, 1150);

      // Periodic ambient crackers in the visible sky area
      const intervalId = window.setInterval(() => {
        if (document.hidden) return;
        if (particlesRef.current.length < 180) {
          launchRocket(0.45 + Math.random() * 0.45, 0.16 + Math.random() * 0.28);
        }
      }, 3000);

      let rafId = 0;

      const tick = () => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        ctx.clearRect(0, 0, w, h);

        // Update rockets
        const nextRockets: Rocket[] = [];
        for (const r of rocketsRef.current) {
          r.y += r.vy;
          r.vy *= 0.985;

          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF8E1';
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(r.x, r.y + 20);
          ctx.strokeStyle = 'rgba(255, 209, 92, 0.65)';
          ctx.lineWidth = 1.8;
          ctx.stroke();

          if (r.y <= r.targetY || r.vy > -1.2) {
            spawnBurst(r.x, r.y, 34);
          } else {
            nextRockets.push(r);
          }
        }
        rocketsRef.current = nextRockets;

        // Update particles
        const nextParticles: Particle[] = [];
        for (const p of particlesRef.current) {
          p.life += 1;
          if (p.life >= p.maxLife) continue;

          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.966;
          p.vy = p.vy * 0.966 + p.gravity;

          const alpha = 1 - p.life / p.maxLife;
          ctx.globalAlpha = Math.max(0, alpha * 0.95);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.45 + 0.55 * alpha), 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 2.1, p.y - p.vy * 2.1);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(0.7, p.size * 0.58);
          ctx.stroke();

          nextParticles.push(p);
        }
        ctx.globalAlpha = 1;
        particlesRef.current = nextParticles;

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);

      return () => {
        window.clearTimeout(initBurst1);
        window.clearTimeout(initBurst2);
        window.clearInterval(intervalId);
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      >
        {/* Warm Festive Bokeh Night Glows Positioned in First Viewport */}
        <div className="absolute top-6 right-[-30px] w-72 h-72 sm:w-[400px] sm:h-[400px] rounded-full bg-gold/[0.18] blur-[80px]" />
        <div className="absolute top-[220px] left-[-40px] w-56 h-56 rounded-full bg-[#FF8C32]/[0.14] blur-[75px]" />

        {/* Festive Triangular Carnival Bunting (झंडियाँ) across top corners */}
        <svg
          viewBox="0 0 1200 44"
          preserveAspectRatio="xMidYMin slice"
          className="absolute top-0 inset-x-0 w-full h-10 sm:h-12 opacity-90"
          fill="none"
        >
          <path
            d="M0 4 Q150 38 300 4 Q450 38 600 4 Q750 38 900 4 Q1050 38 1200 4"
            stroke="rgba(255,214,102,0.75)"
            strokeWidth="1.5"
          />
          {Array.from({ length: 24 }).map((_, i) => {
            const x = i * 50;
            const seg = (i % 6) / 6;
            const yOffset = Math.sin(seg * Math.PI) * 17 + 6;
            const fill =
              i % 3 === 0 ? '#F2B73C' : i % 3 === 1 ? '#FF7A2F' : '#FFE7A3';
            return (
              <polygon
                key={i}
                points={`${x + 4},${yOffset} ${x + 26},${yOffset + 1} ${x + 15},${yOffset + 16}`}
                fill={fill}
                fillOpacity="0.62"
              />
            );
          })}
        </svg>

        {/* Draped Glowing Fair String Lights (झालर) */}
        <svg
          viewBox="0 0 1200 72"
          preserveAspectRatio="xMidYMin slice"
          className="absolute top-0 inset-x-0 w-full h-16 sm:h-20"
          fill="none"
        >
          <path
            d="M0 14 Q150 64 300 14 Q450 64 600 14 Q750 64 900 14 Q1050 64 1200 14"
            stroke="rgba(255,215,100,0.6)"
            strokeWidth="1.5"
          />
          {[
            [42, 29], [96, 38], [150, 40], [204, 38], [258, 29],
            [342, 29], [396, 38], [450, 40], [504, 38], [558, 29],
            [642, 29], [696, 38], [750, 40], [804, 38], [858, 29],
            [942, 29], [996, 38], [1050, 40], [1104, 38], [1158, 29],
          ].map(([cx, cy], idx) => (
            <g key={idx} className={idx % 2 === 0 ? 'mela-bulb-a' : 'mela-bulb-b'}>
              <circle cx={cx} cy={cy} r="10" fill="rgba(255, 209, 92, 0.25)" />
              <circle
                cx={cx}
                cy={cy}
                r="3.8"
                fill={idx % 3 === 0 ? '#FFF2BD' : idx % 3 === 1 ? '#F2B73C' : '#FF9E57'}
              />
            </g>
          ))}
        </svg>

        {/* Visible Floating Golden Sky Lanterns (कंदील) right in first screen */}
        <svg
          viewBox="0 0 28 36"
          className="mela-lantern-1 absolute top-[148px] right-[26%] sm:right-[42%] w-6 h-8 opacity-80"
        >
          <path d="M7 6 Q14 1 21 6 L18 28 Q14 31 10 28 Z" fill="#F2B73C" fillOpacity="0.8" stroke="#FFF2BD" strokeWidth="1.2" />
          <ellipse cx="14" cy="26" rx="4.5" ry="2.4" fill="#FFFBEB" />
        </svg>
        <svg
          viewBox="0 0 28 36"
          className="mela-lantern-2 absolute top-[265px] right-[12%] sm:left-[26%] w-5 h-7 opacity-70"
        >
          <path d="M7 6 Q14 1 21 6 L18 28 Q14 31 10 28 Z" fill="#FF9E57" fillOpacity="0.8" stroke="#FFF2BD" strokeWidth="1.2" />
          <ellipse cx="14" cy="26" rx="4" ry="2.2" fill="#FFFBEB" />
        </svg>
        <svg
          viewBox="0 0 28 36"
          className="mela-lantern-3 absolute top-[95px] left-[52%] sm:right-[14%] sm:left-auto w-5 h-7 opacity-65"
        >
          <path d="M7 6 Q14 1 21 6 L18 28 Q14 31 10 28 Z" fill="#FFD15C" fillOpacity="0.75" stroke="#FFF2BD" strokeWidth="1.2" />
          <ellipse cx="14" cy="26" rx="4" ry="2.2" fill="#FFFBEB" />
        </svg>

        {/* Iconic Rotating Giant Wheel (बड़ा झूला) — Positioned VISIBLE in First Mobile Screen */}
        <svg
          viewBox="0 0 280 300"
          className={`absolute top-[42px] -right-[62px] w-[235px] sm:top-[56px] sm:-right-[28px] sm:w-[300px] lg:top-auto lg:bottom-0 lg:right-[36%] lg:w-[340px] h-auto transition-opacity duration-500 ${
            fastWheel ? 'opacity-[0.72]' : 'opacity-[0.44] sm:opacity-[0.58]'
          }`}
          fill="none"
        >
          {/* Warm wheel halo glow */}
          <circle cx="140" cy="132" r="108" fill="rgba(242,183,60,0.08)" />

          {/* A-frame support tower */}
          <path
            d="M88 295 L140 132 L192 295"
            stroke="#FFD15C"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <path
            d="M105 242 L175 242 M116 206 L164 206 M96 295 L184 295"
            stroke="#F2B73C"
            strokeWidth="2.2"
            strokeOpacity="0.65"
          />

          {/* Rotating Wheel Assembly */}
          <g
            className={`mela-wheel ${fastWheel ? 'mela-wheel-fast' : ''}`}
            style={{ transformOrigin: '140px 132px' }}
          >
            <circle cx="140" cy="132" r="98" stroke="#FFD15C" strokeWidth="3.2" strokeOpacity="0.95" />
            <circle cx="140" cy="132" r="82" stroke="#FFF2BD" strokeWidth="1.6" strokeOpacity="0.72" />
            <circle cx="140" cy="132" r="24" stroke="#FFD15C" strokeWidth="2.6" strokeOpacity="0.9" />

            {Array.from({ length: 12 }).map((_, i) => {
              const deg = i * 30;
              const rad = (deg * Math.PI) / 180;
              const gx = 140 + 98 * Math.cos(rad);
              const gy = 132 + 98 * Math.sin(rad);
              const bx = 140 + 82 * Math.cos(rad);
              const by = 132 + 82 * Math.sin(rad);
              return (
                <g key={i}>
                  <line
                    x1="140"
                    y1="132"
                    x2={gx}
                    y2={gy}
                    stroke="#F2B73C"
                    strokeWidth="1.4"
                    strokeOpacity="0.72"
                  />
                  {/* Glowing Rim Bulb */}
                  <circle cx={bx} cy={by} r="5.5" fill="rgba(255,214,102,0.28)" />
                  <circle
                    cx={bx}
                    cy={by}
                    r="3.2"
                    fill={i % 2 === 0 ? '#FFF2BD' : '#FF9F43'}
                  />
                  {/* Upright Counter-Rotating Gondola Basket */}
                  <g
                    className={`mela-gondola ${fastWheel ? 'mela-wheel-fast' : ''}`}
                    style={{ transformOrigin: `${gx}px ${gy}px` }}
                  >
                    <line x1={gx} y1={gy} x2={gx} y2={gy + 9} stroke="#FFD15C" strokeWidth="1.4" />
                    <path
                      d={`M${gx - 7.5} ${gy + 9} L${gx + 7.5} ${gy + 9} L${gx + 5.5} ${gy + 19} L${gx - 5.5} ${gy + 19} Z`}
                      fill={i % 3 === 0 ? '#F2B73C' : i % 3 === 1 ? '#FF8C42' : '#FFE7A3'}
                      stroke="#4A0D0E"
                      strokeWidth="1.1"
                    />
                  </g>
                </g>
              );
            })}

            <circle cx="140" cy="132" r="10" fill="#5A1010" stroke="#FFF2BD" strokeWidth="2.8" />
          </g>
        </svg>

        {/* Bottom Fairground Skyline Silhouette (Desktop & lower hero frame) */}
        <svg
          viewBox="0 0 1200 72"
          preserveAspectRatio="xMidYMax slice"
          className="absolute bottom-0 inset-x-0 w-full h-14 sm:h-16 opacity-[0.35]"
          fill="#2D0505"
        >
          <path d="M0 72 L0 50 L50 32 L100 50 L150 36 L200 50 L250 50 L265 26 Q280 12 295 26 L310 50 L410 50 L440 34 L470 50 L620 50 L660 28 L700 50 L760 50 L775 24 Q795 6 815 24 L830 50 L960 50 L995 30 L1030 50 L1090 36 L1145 50 L1200 42 L1200 72 Z" />
          <path
            d="M100 50 L114 60 L128 50 L142 60 L156 50 L170 60 L184 50"
            stroke="#FFD15C"
            strokeWidth="1.4"
            fill="none"
            opacity="0.75"
          />
          <path
            d="M470 50 L488 62 L506 50 L524 62 L542 50 L560 62 L578 50"
            stroke="#FFD15C"
            strokeWidth="1.4"
            fill="none"
            opacity="0.75"
          />
        </svg>

        {/* Live Interactive Crackers & Touch-Drag Sparkler Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      </div>
    );
  }
);
