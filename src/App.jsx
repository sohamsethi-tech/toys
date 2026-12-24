// import React, { useState, useEffect, useRef, useMemo } from 'react';
// import {
//   Sparkles,
//   ArrowDown,
//   ArrowRight,
//   RotateCcw,
//   Gift,
//   X,
//   ShoppingBag,
//   Search,
//   Plus,
//   Minus,
//   Trash2,
//   MapPin,
// } from 'lucide-react';

// // ==========================================
// // 1. CONFIG & DATE-BASED THEME (Asia/Kolkata)
// // ==========================================
// const FESTIVE_CONFIG = {
//   timezone: 'Asia/Kolkata',
//   sessionKey: 'toyshub_wonderland_intro_seen_v1',
//   copy: {
//     christmas: {
//       heading: 'Merry Christmas',
//       secondary: 'Welcome to ToysHub',
//       supporting: 'Step into a magical world of toys, gifts and surprises.',
//       workshopTitle: 'Every Gift Has a Story',
//       workshopSub: 'Warm ribbons, glowing lights and handcrafted wonder tucked inside every box.',
//       villageTitle: 'Your Toy Adventure Awaits',
//       villageSub: 'Follow the toy train through the snowy village and discover your next favourite gift.',
//       cta: 'Enter ToysHub',
//       finalCta: 'Enter the Toy World',
//       secondaryCta: 'Explore the Magic',
//       returnLabel: 'Christmas Wonderland',
//       badge: 'Holiday Edition',
//     },
//     newyear: {
//       heading: 'Welcome 2027',
//       secondary: 'A New Year of Play',
//       supporting: 'Celebrate midnight magic, sparkling skies and joyful surprises at ToysHub.',
//       workshopTitle: 'Unwrap a Brighter Year',
//       workshopSub: 'Thoughtfully chosen gifts ready to spark curiosity throughout 2027.',
//       villageTitle: 'The Midnight Toy Village',
//       villageSub: 'Fireworks glow above the village as the next chapter of play begins.',
//       cta: 'Enter ToysHub',
//       finalCta: 'Enter the Toy World',
//       secondaryCta: 'Explore the Magic',
//       returnLabel: '2027 Celebration',
//       badge: '2027 Special',
//     },
//   },
// };

// function getActiveFestiveTheme() {
//   try {
//     const parts = new Intl.DateTimeFormat('en-IN', {
//       timeZone: FESTIVE_CONFIG.timezone,
//       month: 'numeric',
//       day: 'numeric',
//     }).formatToParts(new Date());
//     const month = Number(parts.find((p) => p.type === 'month')?.value);
//     const day = Number(parts.find((p) => p.type === 'day')?.value);
//     if (month === 12 && day >= 20 && day <= 26) return 'christmas';
//     if ((month === 12 && day >= 27) || (month === 1 && day <= 3)) return 'newyear';
//     return 'normal';
//   } catch {
//     return 'christmas';
//   }
// }

// const PRODUCTS = [
//   { id: 'th-1', name: 'RC Drift Stunt Car 4WD', category: 'KIDS GADGETS', price: 1499, image: '/assets/products/rc-car.jpg', tag: 'Bestseller' },
//   { id: 'th-2', name: 'Cloud Squishy Plush Set', category: 'SQUISHY TOYS', price: 599, image: '/assets/products/squishy.jpg', tag: 'Gift Ready' },
//   { id: 'th-3', name: 'Magic Magnetic Tiles 64pc', category: 'IMPORTED ITEMS', price: 1999, image: '/assets/products/tiles.jpg', tag: 'Top Rated' },
//   { id: 'th-4', name: 'Mini Pocket Drone LED', category: 'KIDS GADGETS', price: 2299, image: '/assets/products/drone.jpg', tag: 'Trending' },
//   { id: 'th-5', name: 'Insulated Kids Bento Box', category: 'LUNCHBOXES & SIPPERS', price: 699, image: '/assets/products/lunchbox.jpg', tag: 'New' },
//   { id: 'th-6', name: '99/- Pocket Surprise Pack', category: '99/- STORE', price: 99, image: '/assets/products/surprise-99.jpg', tag: 'Value' },
//   { id: 'th-7', name: 'Galaxy Star Projector Lamp', category: 'IMPORTED ITEMS', price: 1199, image: '/assets/products/projector.jpg', tag: 'Festive Hit' },
//   { id: 'th-8', name: 'ToysHub Gift Card ₹1000', category: 'GIFT CARD', price: 1000, image: '/assets/products/gift-card.jpg', tag: 'Instant Gift' },
// ];

// const CATEGORIES = ['ALL', '99/- STORE', 'SQUISHY TOYS', 'KIDS GADGETS', 'IMPORTED ITEMS', 'LUNCHBOXES & SIPPERS', 'GIFT CARD'];

// const STYLES = `
// @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
// .th-display { font-family: 'Playfair Display', Georgia, serif; }
// .th-festive { font-family: 'Cinzel Decorative', 'Playfair Display', serif; }
// .th-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
// @keyframes th-snow { 0% { transform: translateY(-10vh) translateX(0); } 100% { transform: translateY(108vh) translateX(28px); } }
// @keyframes th-twinkle { 0%,100% { opacity: 0.4; transform: scale(0.85); } 50% { opacity: 1; transform: scale(1.25); } }
// @keyframes th-sleigh { 0% { transform: translate(-115%, 18px) rotate(-3deg); } 100% { transform: translate(115vw, -24px) rotate(2deg); } }
// @keyframes th-wave { 0%,100% { transform: rotate(0deg); } 25% { transform: rotate(-18deg); } 75% { transform: rotate(16deg); } }
// @keyframes th-shake { 0%,100% { transform: rotate(0deg); } 20% { transform: rotate(-6deg); } 40% { transform: rotate(6deg); } 60% { transform: rotate(-4deg); } 80% { transform: rotate(4deg); } }
// @keyframes th-train { 0% { transform: translateX(-22%); } 100% { transform: translateX(108vw); } }
// @keyframes th-confetti { 0% { transform: translate(0,0) scale(1); opacity: 1; } 100% { transform: translate(var(--dx), var(--dy)) rotate(320deg) scale(0.4); opacity: 0; } }
// @media (prefers-reduced-motion: reduce) {
//   .th-anim { animation: none !important; transition: none !important; }
// }
// `;

// // ==========================================
// // 2. ATMOSPHERE (Snowfall / New Year Fireworks)
// // ==========================================
// function AtmosphereCanvas({ theme }) {
//   const ref = useRef(null);

//   useEffect(() => {
//     const canvas = ref.current;
//     if (!canvas || theme !== 'newyear') return;
//     const ctx = canvas.getContext('2d');
//     let raf;
//     let paused = false;

//     const resize = () => {
//       canvas.width = window.innerWidth;
//       canvas.height = window.innerHeight;
//     };
//     resize();
//     window.addEventListener('resize', resize);

//     const onVis = () => { paused = document.hidden; };
//     document.addEventListener('visibilitychange', onVis);

//     const bursts = [];
//     const spawn = () => {
//       const cx = Math.random() * canvas.width;
//       const cy = canvas.height * (0.14 + Math.random() * 0.35);
//       const color = Math.random() > 0.4 ? '#f3d082' : '#e2e8f0';
//       for (let i = 0; i < 24; i++) {
//         const angle = (Math.PI * 2 * i) / 24;
//         const speed = 1.2 + Math.random() * 2.4;
//         bursts.push({ x: cx, y: cy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, color });
//       }
//     };
//     spawn();
//     const timer = setInterval(spawn, 1500);

//     const draw = () => {
//       if (!paused) {
//         ctx.clearRect(0, 0, canvas.width, canvas.height);
//         for (let i = bursts.length - 1; i >= 0; i--) {
//           const p = bursts[i];
//           p.x += p.vx;
//           p.y += p.vy;
//           p.vy += 0.03;
//           p.life -= 0.016;
//           if (p.life <= 0) { bursts.splice(i, 1); continue; }
//           ctx.globalAlpha = p.life;
//           ctx.fillStyle = p.color;
//           ctx.beginPath();
//           ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
//           ctx.fill();
//         }
//         ctx.globalAlpha = 1;
//       }
//       raf = requestAnimationFrame(draw);
//     };
//     raf = requestAnimationFrame(draw);

//     return () => {
//       cancelAnimationFrame(raf);
//       clearInterval(timer);
//       window.removeEventListener('resize', resize);
//       document.removeEventListener('visibilitychange', onVis);
//     };
//   }, [theme]);

//   const flakes = useMemo(
//     () =>
//       Array.from({ length: 32 }, (_, i) => ({
//         id: i,
//         left: `${(i * 3.15) % 100}%`,
//         size: 2 + (i % 4),
//         dur: 9 + (i % 7) * 1.5,
//         delay: -(i * 0.7),
//         opacity: 0.4 + (i % 5) * 0.12,
//       })),
//     []
//   );

//   if (theme === 'newyear') {
//     return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-10" aria-hidden="true" />;
//   }

//   return (
//     <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
//       {flakes.map((f) => (
//         <span
//           key={f.id}
//           className="th-anim absolute -top-4 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.75)]"
//           style={{
//             left: f.left,
//             width: `${f.size}px`,
//             height: `${f.size}px`,
//             opacity: f.opacity,
//             animation: `th-snow ${f.dur}s linear ${f.delay}s infinite`,
//           }}
//         />
//       ))}
//     </div>
//   );
// }

// // ==========================================
// // 3. INTERACTIVE TREE & GIFT BOX
// // ==========================================
// function ChristmasTree({ lit, onClick, isNewYear }) {
//   const leafDark = isNewYear ? '#0f2744' : '#0b3b2c';
//   const leafMid = isNewYear ? '#163861' : '#115e46';
//   const lights = [
//     [150, 95], [130, 145], [170, 145], [115, 200], [150, 195], [185, 200],
//     [95, 260], [135, 255], [165, 255], [205, 260], [85, 315], [125, 310], [175, 310], [215, 315],
//   ];

//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="group relative mx-auto block w-[260px] cursor-pointer focus:outline-none sm:w-[320px]"
//       aria-label="Interact with the Christmas tree"
//     >
//       <svg viewBox="0 0 300 390" className="w-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:scale-[1.02]">
//         <defs>
//           <radialGradient id="thStarGlow" cx="50%" cy="50%" r="50%">
//             <stop offset="0%" stopColor="#fde68a" stopOpacity={lit ? '1' : '0.75'} />
//             <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
//           </radialGradient>
//         </defs>
//         <circle cx="150" cy="36" r={lit ? '46' : '30'} fill="url(#thStarGlow)" className="transition-all duration-500" />
//         <rect x="132" y="325" width="36" height="44" rx="4" fill="#4a2c11" />
//         <polygon points="150,48 92,155 208,155" fill={leafDark} />
//         <polygon points="150,102 72,225 228,225" fill={leafMid} />
//         <polygon points="150,162 52,295 248,295" fill={leafDark} />
//         <polygon points="150,218 36,336 264,336" fill={leafMid} />
//         <path d="M92,155 Q120,142 150,152 Q180,142 208,155" stroke="#f8fafc" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.82" />
//         <path d="M72,225 Q110,210 150,222 Q190,210 228,225" stroke="#f8fafc" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.78" />
//         <path d="M52,295 Q100,278 150,292 Q200,278 248,295" stroke="#f8fafc" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.75" />
//         <polygon points="150,12 158,30 177,32 162,45 166,64 150,53 134,64 138,45 123,32 142,30" fill="#fbbf24" />
//         {lights.map(([cx, cy], idx) => (
//           <circle
//             key={idx}
//             cx={cx}
//             cy={cy}
//             r={lit ? 6.5 : 4.5}
//             fill={idx % 3 === 0 ? '#fde68a' : idx % 3 === 1 ? '#ef4444' : '#f8fafc'}
//             className="th-anim transition-all duration-300"
//             style={{
//               filter: lit ? 'drop-shadow(0 0 8px #fde68a)' : 'drop-shadow(0 0 3px #fbbf24)',
//               animation: `th-twinkle ${1.4 + (idx % 4) * 0.35}s ease-in-out ${idx * 0.12}s infinite`,
//             }}
//           />
//         ))}
//         <rect x="64" y="328" width="46" height="40" rx="4" fill="#991b1b" />
//         <rect x="84" y="328" width="7" height="40" fill="#fbbf24" />
//         <rect x="192" y="332" width="44" height="36" rx="4" fill="#b45309" />
//         <rect x="211" y="332" width="6" height="36" fill="#fef3c7" />
//       </svg>
//     </button>
//   );
// }

// function InteractiveGiftBox({ onDiscover }) {
//   const [opened, setOpened] = useState(false);

//   const particles = useMemo(
//     () =>
//       Array.from({ length: 14 }, (_, i) => ({
//         id: i,
//         dx: `${Math.cos((Math.PI * 2 * i) / 14) * (55 + (i % 3) * 28)}px`,
//         dy: `${Math.sin((Math.PI * 2 * i) / 14) * (55 + (i % 2) * 28) - 35}px`,
//         color: ['#fbbf24', '#ef4444', '#10b981', '#fef3c7'][i % 4],
//       })),
//     []
//   );

//   return (
//     <div className="relative flex flex-col items-center">
//       <button
//         type="button"
//         onClick={() => setOpened((o) => !o)}
//         className={`relative flex h-28 w-28 cursor-pointer items-center justify-center rounded-md border border-amber-300/60 bg-gradient-to-br from-red-700 to-red-900 shadow-2xl transition hover:scale-105 ${
//           opened ? '' : 'th-anim'
//         }`}
//         style={!opened ? { animation: 'th-shake 3.5s ease-in-out infinite' } : undefined}
//         aria-label="Open interactive gift box"
//       >
//         <div className="h-full w-4 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600" />
//         <div className="absolute h-4 w-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-200" />
//         <div
//           className={`absolute -top-3 h-7 w-[110%] rounded-sm border border-amber-300/70 bg-red-800 transition-all duration-500 ${
//             opened ? '-translate-y-12 -rotate-12 opacity-80' : ''
//           }`}
//         />
//         {opened && (
//           <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
//             {particles.map((p) => (
//               <span
//                 key={p.id}
//                 className="th-anim absolute h-2.5 w-2.5 rounded-full"
//                 style={{
//                   backgroundColor: p.color,
//                   '--dx': p.dx,
//                   '--dy': p.dy,
//                   animation: 'th-confetti 900ms ease-out forwards',
//                 }}
//               />
//             ))}
//           </div>
//         )}
//       </button>
//       {opened ? (
//         <button
//           onClick={onDiscover}
//           className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-4 py-1.5 text-xs font-bold text-slate-950 shadow-lg transition hover:bg-amber-200"
//         >
//           Discover Toys <ArrowRight className="h-3.5 w-3.5" />
//         </button>
//       ) : (
//         <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-amber-200/80">
//           Tap Gift Box
//         </span>
//       )}
//     </div>
//   );
// }

// // ==========================================
// // 4. CHRISTMAS / NEW YEAR ENTRY EXPERIENCE
// // ==========================================
// function ChristmasExperience({ theme = 'christmas', onEnterStore, onSwitchTheme }) {
//   const isNewYear = theme === 'newyear';
//   const copy = FESTIVE_CONFIG.copy[isNewYear ? 'newyear' : 'christmas'];

//   const [introActive, setIntroActive] = useState(() => {
//     try {
//       return !sessionStorage.getItem(FESTIVE_CONFIG.sessionKey);
//     } catch {
//       return true;
//     }
//   });
//   const [transitioning, setTransitioning] = useState(false);
//   const [treeLit, setTreeLit] = useState(false);
//   const [treeMsg, setTreeMsg] = useState('');
//   const [teddyWave, setTeddyWave] = useState(false);
//   const [parallax, setParallax] = useState({ x: 0, y: 0 });
//   const [sparkles, setSparkles] = useState([]);

//   const finishIntro = () => {
//     try {
//       sessionStorage.setItem(FESTIVE_CONFIG.sessionKey, '1');
//     } catch {
//       // ignore
//     }
//     setIntroActive(false);
//   };

//   useEffect(() => {
//     if (!introActive) return;
//     const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
//     const t = setTimeout(finishIntro, reduced ? 200 : 4600);
//     return () => clearTimeout(t);
//   }, [introActive]);

//   const handleEnterStore = () => {
//     setTransitioning(true);
//     setTimeout(onEnterStore, 900);
//   };

//   const handleTreeClick = () => {
//     setTreeLit((prev) => !prev);
//     setTreeMsg(isNewYear ? 'Midnight sparkle activated!' : 'The Christmas tree is glowing!');
//     setTimeout(() => setTreeMsg(''), 2600);
//   };

//   const handlePointerMove = (e) => {
//     if (window.innerWidth < 768) return;
//     const nx = (e.clientX / window.innerWidth - 0.5) * 18;
//     const ny = (e.clientY / window.innerHeight - 0.5) * 12;
//     setParallax({ x: nx, y: ny });

//     if (Math.random() > 0.72) {
//       const id = Date.now() + Math.random();
//       setSparkles((prev) => [...prev.slice(-10), { id, x: e.clientX, y: e.clientY }]);
//       setTimeout(() => setSparkles((prev) => prev.filter((s) => s.id !== id)), 500);
//     }
//   };

//   const bgGradient = isNewYear
//     ? 'radial-gradient(ellipse at 50% 20%, #1d2654 0%, #0b1024 58%, #040711 100%)'
//     : 'radial-gradient(ellipse at 50% 22%, #13382c 0%, #0c1d33 55%, #050b16 100%)';

//   return (
//     <div
//       onPointerMove={handlePointerMove}
//       className="th-body relative min-h-screen overflow-x-hidden text-[#fdf8ee]"
//       style={{ background: bgGradient }}
//     >
//       <AtmosphereCanvas theme={theme} />

//       {sparkles.map((s) => (
//         <span
//           key={s.id}
//           className="pointer-events-none fixed z-40 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-200 shadow-[0_0_8px_#fde68a]"
//           style={{ left: s.x, top: s.y }}
//           aria-hidden="true"
//         />
//       ))}

//       {/* Golden Portal Transition */}
//       <div
//         className={`pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-[radial-gradient(circle,#fde68a_0%,#d97706_45%,#050b16_100%)] transition-opacity duration-700 ${
//           transitioning ? 'opacity-100' : 'opacity-0'
//         }`}
//       >
//         <span className="th-festive text-3xl text-slate-950 sm:text-5xl">Entering ToysHub</span>
//       </div>

//       {/* 4.5s Cinematic Intro */}
//       {introActive && (
//         <div
//           className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden px-6 text-center"
//           style={{ background: bgGradient }}
//         >
//           <button
//             onClick={finishIntro}
//             className="absolute right-6 top-6 z-10 inline-flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-slate-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-100 backdrop-blur transition hover:bg-amber-300 hover:text-slate-950"
//           >
//             Skip Intro <X className="h-3.5 w-3.5" />
//           </button>

//           <div className="th-anim pointer-events-none absolute left-0 top-[22%] w-48" style={{ animation: 'th-sleigh 4.4s ease-in-out both' }}>
//             <svg viewBox="0 0 220 70" className="w-full drop-shadow-[0_0_16px_rgba(251,191,36,0.75)]">
//               <path d="M10,55 Q50,62 95,50 L85,32 L32,32 L25,48 Z" fill="#b91c1c" />
//               <circle cx="52" cy="24" r="9" fill="#fde68a" />
//               <path d="M10,58 L98,58" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
//               <line x1="95" y1="40" x2="145" y2="38" stroke="#fbbf24" strokeWidth="2" />
//               <ellipse cx="168" cy="40" rx="18" ry="10" fill="#d4a373" />
//               <circle cx="186" cy="29" r="7" fill="#d4a373" />
//               <circle cx="193" cy="29" r="3" fill="#ef4444" />
//             </svg>
//           </div>

//           <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
//             {isNewYear ? 'New Year 2027' : 'Christmas Wonderland'}
//           </p>
//           <h1 className="th-festive text-4xl text-amber-100 sm:text-6xl">{copy.heading}</h1>
//           <p className="mt-3 max-w-md text-sm text-slate-200">{copy.supporting}</p>
//         </div>
//       )}

//       {/* Top Navigation */}
//       <header className="fixed left-0 right-0 top-0 z-30 flex items-center justify-between px-6 py-5 sm:px-10">
//         <span className="th-festive text-lg tracking-widest text-amber-200 sm:text-xl">ToysHub</span>
//         <div className="flex items-center gap-3">
//           {onSwitchTheme && (
//             <button
//               onClick={() => onSwitchTheme(isNewYear ? 'christmas' : 'newyear')}
//               className="hidden rounded-full border border-amber-300/35 bg-slate-950/60 px-3 py-1 text-[11px] font-semibold text-amber-200 sm:inline"
//             >
//               Preview {isNewYear ? 'Christmas' : '2027'}
//             </button>
//           )}
//           <button
//             onClick={handleEnterStore}
//             className="rounded-full border border-amber-300/60 bg-amber-300 px-5 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 shadow-lg transition hover:bg-amber-200"
//           >
//             {copy.cta}
//           </button>
//         </div>
//       </header>

//       {/* SCENE A — CHRISTMAS WONDERLAND */}
//       <section className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6 pb-24 pt-28 text-center">
//         <div
//           className="transition-transform duration-300"
//           style={{ transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)` }}
//         >
//           <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-amber-400/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-200">
//             <Sparkles className="h-3.5 w-3.5" /> {copy.secondary}
//           </p>
//           <h1 className="th-festive mt-2 bg-gradient-to-b from-amber-50 via-amber-200 to-amber-400 bg-clip-text text-4xl font-bold text-transparent sm:text-7xl">
//             {copy.heading}
//           </h1>
//           <p className="mx-auto mt-3 max-w-xl text-sm text-slate-200 sm:text-base">{copy.supporting}</p>
//         </div>

//         <div className="relative mt-6">
//           <ChristmasTree lit={treeLit} onClick={handleTreeClick} isNewYear={isNewYear} />
//           {treeMsg && (
//             <div className="mt-2 inline-block rounded-full border border-amber-300/50 bg-slate-950/80 px-4 py-1 text-xs font-semibold text-amber-200">
//               {treeMsg}
//             </div>
//           )}
//         </div>

//         <div className="mt-6 flex flex-wrap justify-center gap-3">
//           <button
//             onClick={handleEnterStore}
//             className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 px-8 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(251,191,36,0.35)] transition hover:scale-105"
//           >
//             {copy.cta} <ArrowRight className="h-4 w-4" />
//           </button>
//           <a
//             href="#workshop"
//             className="inline-flex items-center gap-2 rounded-full border border-amber-200/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-amber-100 transition hover:bg-white/10"
//           >
//             {copy.secondaryCta} <ArrowDown className="h-4 w-4" />
//           </a>
//         </div>
//       </section>

//       {/* SCENE B — THE MAGICAL GIFT WORKSHOP */}
//       <section id="workshop" className="relative z-20 mx-auto max-w-6xl px-6 py-24">
//         <div className="grid grid-cols-1 items-center gap-12 rounded-3xl border border-amber-300/25 bg-[#121a2a]/80 p-8 shadow-2xl backdrop-blur-md md:grid-cols-2 md:p-14">
//           <div>
//             <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-300">
//               Scene B • Workshop
//             </span>
//             <h2 className="th-display mt-3 text-3xl font-bold text-amber-50 sm:text-5xl">
//               {copy.workshopTitle}
//             </h2>
//             <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{copy.workshopSub}</p>
//             <button
//               onClick={() => setTeddyWave((w) => !w)}
//               className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-white/5 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-white/10"
//             >
//               <Gift className="h-4 w-4" /> {teddyWave ? 'Teddy is waving!' : 'Say Hi to Workshop Teddy'}
//             </button>
//           </div>
//           <div className="flex flex-col items-center justify-center gap-8 sm:flex-row">
//             <InteractiveGiftBox onDiscover={handleEnterStore} />
//             <svg
//               viewBox="0 0 120 140"
//               onClick={() => setTeddyWave((w) => !w)}
//               className="h-32 w-28 cursor-pointer drop-shadow-xl"
//               aria-label="Interactive teddy bear"
//             >
//               <circle cx="38" cy="28" r="14" fill="#9c6644" />
//               <circle cx="82" cy="28" r="14" fill="#9c6644" />
//               <circle cx="60" cy="48" r="24" fill="#b07d52" />
//               <circle cx="52" cy="44" r="3" fill="#1e1b18" />
//               <circle cx="68" cy="44" r="3" fill="#1e1b18" />
//               <ellipse cx="60" cy="54" rx="7" ry="5" fill="#e6ccb2" />
//               <circle cx="60" cy="52" r="2.5" fill="#3a2314" />
//               <ellipse cx="60" cy="94" rx="28" ry="30" fill="#9c6644" />
//               <ellipse cx="60" cy="96" rx="16" ry="19" fill="#e6ccb2" />
//               <g style={{ transformOrigin: '86px 82px', animation: teddyWave ? 'th-wave 0.6s ease-in-out infinite' : 'none' }}>
//                 <rect x="82" y="72" width="18" height="36" rx="9" fill="#b07d52" />
//               </g>
//             </svg>
//           </div>
//         </div>
//       </section>

//       {/* SCENE C — THE TOY VILLAGE */}
//       <section className="relative z-20 overflow-hidden px-6 pb-28 pt-12 text-center">
//         <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-300">
//           Scene C • Toy Village
//         </span>
//         <h2 className="th-display mt-3 text-3xl font-bold text-amber-50 sm:text-5xl">{copy.villageTitle}</h2>
//         <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">{copy.villageSub}</p>

//         <div className="relative mx-auto my-12 h-24 max-w-5xl overflow-hidden border-b-2 border-dashed border-amber-300/40">
//           <button
//             type="button"
//             onClick={handleEnterStore}
//             className="th-anim absolute bottom-1 left-0 w-44 cursor-pointer focus:outline-none"
//             style={{ animation: 'th-train 12s linear infinite' }}
//             aria-label="Toy train — click to explore ToysHub"
//           >
//             <svg viewBox="0 0 180 65" className="w-full drop-shadow-lg">
//               <rect x="10" y="25" width="46" height="28" rx="4" fill="#991b1b" />
//               <rect x="64" y="18" width="54" height="35" rx="4" fill="#0f766e" />
//               <rect x="122" y="26" width="48" height="27" rx="4" fill="#b91c1c" />
//               <rect x="150" y="10" width="10" height="16" fill="#fbbf24" />
//               <circle cx="24" cy="56" r="6" fill="#fbbf24" />
//               <circle cx="44" cy="56" r="6" fill="#fbbf24" />
//               <circle cx="80" cy="56" r="6" fill="#fbbf24" />
//               <circle cx="104" cy="56" r="6" fill="#fbbf24" />
//               <circle cx="136" cy="56" r="6" fill="#fbbf24" />
//               <circle cx="158" cy="56" r="6" fill="#fbbf24" />
//             </svg>
//           </button>
//         </div>

//         <button
//           onClick={handleEnterStore}
//           className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 px-10 py-4 text-sm font-bold uppercase tracking-wider text-slate-950 shadow-[0_0_32px_rgba(251,191,36,0.35)] transition hover:scale-105"
//         >
//           {copy.finalCta} <ArrowRight className="h-4 w-4" />
//         </button>

//         <div className="mt-8">
//           <button
//             onClick={() => {
//               try { sessionStorage.removeItem(FESTIVE_CONFIG.sessionKey); } catch { /* ignore */ }
//               setIntroActive(true);
//             }}
//             className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200/80 underline"
//           >
//             <RotateCcw className="h-3.5 w-3.5" /> Reset & Replay Intro
//           </button>
//         </div>
//       </section>
//     </div>
//   );
// }

// // ==========================================
// // 5. MAIN APP (Entry Gate + Coordinated Store)
// // ==========================================
// export default function App() {
//   useEffect(() => {
//     if (!document.querySelector('script[src*="cdn.tailwindcss.com"]')) {
//       const s = document.createElement('script');
//       s.src = 'https://cdn.tailwindcss.com';
//       document.head.appendChild(s);
//     }
//   }, []);

//   const [devTheme, setDevTheme] = useState(null);
//   const activeTheme = devTheme || getActiveFestiveTheme();
//   const effectiveTheme = activeTheme === 'normal' ? 'christmas' : activeTheme;
//   const copy = FESTIVE_CONFIG.copy[effectiveTheme];

//   const [enteredStore, setEnteredStore] = useState(activeTheme === 'normal');
//   const [query, setQuery] = useState('');
//   const [category, setCategory] = useState('ALL');
//   const [cart, setCart] = useState([]);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [addedId, setAddedId] = useState(null);

//   const filtered = useMemo(
//     () =>
//       PRODUCTS.filter(
//         (p) => (category === 'ALL' || p.category === category) && p.name.toLowerCase().includes(query.trim().toLowerCase())
//       ),
//     [category, query]
//   );

//   const addToCart = (product) => {
//     setCart((prev) =>
//       prev.some((i) => i.id === product.id)
//         ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
//         : [...prev, { ...product, qty: 1 }]
//     );
//     setAddedId(product.id);
//     setTimeout(() => setAddedId(null), 650);
//   };

//   const updateQty = (id, delta) =>
//     setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));

//   const count = cart.reduce((a, i) => a + i.qty, 0);
//   const total = cart.reduce((a, i) => a + i.price * i.qty, 0);

//   return (
//     <>
//       <style>{STYLES}</style>

//       {!enteredStore && activeTheme !== 'normal' ? (
//         <ChristmasExperience
//           theme={activeTheme}
//           onEnterStore={() => setEnteredStore(true)}
//           onSwitchTheme={(t) => setDevTheme(t)}
//         />
//       ) : (
//         <div className="th-body min-h-screen bg-[#08111e] text-[#f6f1e6]">
//           <header className="sticky top-0 z-30 border-b border-amber-300/20 bg-[#08111e]/90 backdrop-blur-lg">
//             <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
//               <div className="flex items-center gap-4">
//                 <span className="th-festive text-xl tracking-[0.16em] text-amber-200">ToysHub</span>
//                 {activeTheme !== 'normal' && (
//                   <button
//                     onClick={() => setEnteredStore(false)}
//                     className="hidden items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-300 hover:underline sm:inline-flex"
//                   >
//                     <RotateCcw className="h-3 w-3" /> {copy.returnLabel}
//                   </button>
//                 )}
//               </div>

//               <div className="hidden max-w-sm flex-1 items-center rounded-full border border-amber-300/25 bg-white/5 px-4 py-2 sm:flex">
//                 <Search className="mr-2 h-4 w-4 text-amber-300" />
//                 <input
//                   value={query}
//                   onChange={(e) => setQuery(e.target.value)}
//                   placeholder="Search collection..."
//                   className="w-full bg-transparent text-xs text-[#f6f1e6] outline-none placeholder:text-[#f6f1e6]/40"
//                 />
//               </div>

//               <button
//                 onClick={() => setCartOpen(true)}
//                 className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#f6f1e6] transition hover:bg-amber-300 hover:text-slate-950"
//               >
//                 <ShoppingBag className="h-4 w-4" /> Bag ({count})
//               </button>
//             </div>
//           </header>

//           <main className="mx-auto max-w-7xl px-6 py-16">
//             <div className="mb-10 flex flex-col justify-between gap-6 border-b border-amber-300/20 pb-8 sm:flex-row sm:items-end">
//               <div>
//                 <p className="text-[10px] uppercase tracking-[0.3em] text-amber-300">{copy.badge}</p>
//                 <h1 className="th-display mt-2 text-4xl font-bold text-[#f6f1e6] sm:text-5xl">
//                   ToysHub India Collection
//                 </h1>
//               </div>
//               <div className="flex gap-2 overflow-x-auto pb-1">
//                 {CATEGORIES.map((c) => (
//                   <button
//                     key={c}
//                     onClick={() => setCategory(c)}
//                     className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition ${
//                       category === c
//                         ? 'border-amber-300 bg-amber-300 text-slate-950'
//                         : 'border-amber-300/25 text-[#f6f1e6]/80 hover:border-amber-300'
//                     }`}
//                   >
//                     {c}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
//               {filtered.map((p) => (
//                 <article key={p.id} className="group flex flex-col overflow-hidden rounded-2xl border border-amber-300/20 bg-[#0d1929]">
//                   <div className="relative aspect-square w-full overflow-hidden bg-[#101c2d]">
//                     <img
//                       src={p.image}
//                       alt={p.name}
//                       className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
//                       onError={(e) => { e.currentTarget.style.display = 'none'; }}
//                     />
//                   </div>
//                   <div className="flex flex-1 flex-col p-5">
//                     <span className="text-[10px] uppercase tracking-[0.2em] text-amber-300">{p.tag}</span>
//                     <h2 className="th-display mt-1 text-xl font-bold text-[#f6f1e6]">{p.name}</h2>
//                     <div className="mt-auto flex items-center justify-between pt-5">
//                       <span className="text-sm font-semibold text-amber-300">₹{p.price}</span>
//                       <button
//                         onClick={() => addToCart(p)}
//                         className="rounded-full border border-amber-300/50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#f6f1e6] transition hover:bg-amber-300 hover:text-slate-950"
//                       >
//                         {addedId === p.id ? 'Added' : 'Add to Bag'}
//                       </button>
//                     </div>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </main>

//           <footer className="border-t border-amber-300/20 py-10 text-center text-xs text-[#f6f1e6]/60">
//             <p className="inline-flex items-center gap-1.5 text-amber-300">
//               <MapPin className="h-3.5 w-3.5" /> ToysHub India • Panipat, Haryana
//             </p>
//             <p className="mt-2">© 2026 ToysHub India. All rights reserved.</p>
//           </footer>

//           {cartOpen && (
//             <div className="fixed inset-0 z-50 flex justify-end bg-black/70">
//               <aside className="flex h-full w-full max-w-sm flex-col border-l border-amber-300/30 bg-[#08111e] p-6">
//                 <div className="flex items-center justify-between border-b border-amber-300/20 pb-4">
//                   <h3 className="th-display text-2xl text-[#f6f1e6]">Your Bag ({count})</h3>
//                   <button onClick={() => setCartOpen(false)} className="text-amber-300">
//                     <X className="h-5 w-5" />
//                   </button>
//                 </div>
//                 <div className="flex-1 space-y-4 overflow-y-auto py-6">
//                   {cart.length === 0 && <p className="py-12 text-center text-xs text-[#f6f1e6]/50">Your bag is empty.</p>}
//                   {cart.map((i) => (
//                     <div key={i.id} className="flex items-center justify-between rounded-xl border border-amber-300/20 p-3">
//                       <div>
//                         <p className="th-display text-lg text-[#f6f1e6]">{i.name}</p>
//                         <p className="text-xs text-amber-300">₹{i.price}</p>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <button onClick={() => updateQty(i.id, -1)}><Minus className="h-3.5 w-3.5" /></button>
//                         <span className="w-4 text-center text-xs">{i.qty}</span>
//                         <button onClick={() => updateQty(i.id, 1)}><Plus className="h-3.5 w-3.5" /></button>
//                         <button onClick={() => updateQty(i.id, -i.qty)}><Trash2 className="h-3.5 w-3.5 text-red-400" /></button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//                 <div className="border-t border-amber-300/20 pt-4">
//                   <div className="mb-4 flex justify-between text-sm font-semibold">
//                     <span>Total</span>
//                     <span className="text-amber-300">₹{total}</span>
//                   </div>
//                   <button
//                     disabled={!cart.length}
//                     onClick={() => setCartOpen(false)}
//                     className="w-full rounded-full bg-amber-300 py-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-950 disabled:opacity-40"
//                   >
//                     Proceed to Checkout
//                   </button>
//                 </div>
//               </aside>
//             </div>
//           )}
//         </div>
//       )}
//     </>
//   );
// }

/////////////////\\\\\\\\\\\\\\\\\\claude ka codeee

// import React, { useEffect, useMemo, useRef, useState } from "react";
// import { X, ShoppingBag, Search, Plus, Minus, Trash2, MapPin } from "lucide-react";

// const PRODUCTS = [
//   ["th-1", "RC Drift Stunt Car 4WD", "KIDS GADGETS", 1499, "rc-car", "Bestseller"],
//   ["th-2", "Cloud Squishy Plush Set", "SQUISHY TOYS", 599, "squishy", "Gift Ready"],
//   ["th-3", "Magic Magnetic Tiles 64pc", "IMPORTED ITEMS", 1999, "tiles", "Top Rated"],
//   ["th-4", "Mini Pocket Drone LED", "KIDS GADGETS", 2299, "drone", "Trending"],
//   ["th-5", "Insulated Kids Bento Box", "LUNCHBOXES & SIPPERS", 699, "lunchbox", "New"],
//   ["th-6", "99/- Pocket Surprise Pack", "99/- STORE", 99, "surprise-99", "Value"],
//   ["th-7", "Galaxy Star Projector Lamp", "IMPORTED ITEMS", 1199, "projector", "Festive Hit"],
//   ["th-8", "ToysHub Gift Card ₹1000", "GIFT CARD", 1000, "gift-card", "Instant Gift"],
// ].map(([id, name, category, price, img, tag]) => ({ id, name, category, price, tag, image: `/assets/products/${img}.jpg` }));

// const CATEGORIES = ["ALL", "99/- STORE", "SQUISHY TOYS", "KIDS GADGETS", "IMPORTED ITEMS", "LUNCHBOXES & SIPPERS", "GIFT CARD"];

// const STORE_CSS = `
// @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
// .th-display{font-family:'Playfair Display',Georgia,serif}
// .th-festive{font-family:'Cinzel Decorative','Playfair Display',serif}
// .th-body{font-family:'Plus Jakarta Sans',system-ui,sans-serif}
// `;

// function Store({ theme }) {
//   const [query, setQuery] = useState("");
//   const [category, setCategory] = useState("ALL");
//   const [cart, setCart] = useState([]);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [addedId, setAddedId] = useState(null);

//   useEffect(() => {
//     if (!document.querySelector('script[src*="cdn.tailwindcss.com"]')) {
//       const s = document.createElement("script");
//       s.src = "https://cdn.tailwindcss.com";
//       document.head.appendChild(s);
//     }
//   }, []);

//   const filtered = useMemo(
//     () => PRODUCTS.filter((p) => (category === "ALL" || p.category === category) && p.name.toLowerCase().includes(query.trim().toLowerCase())),
//     [category, query]
//   );
//   const addToCart = (product) => {
//     setCart((prev) => prev.some((i) => i.id === product.id)
//       ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
//       : [...prev, { ...product, qty: 1 }]);
//     setAddedId(product.id);
//     setTimeout(() => setAddedId(null), 650);
//   };
//   const updateQty = (id, delta) => setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
//   const count = cart.reduce((a, i) => a + i.qty, 0);
//   const total = cart.reduce((a, i) => a + i.price * i.qty, 0);
//   const badge = theme?.name === "christmas" ? "Holiday Edition" : theme?.name === "newyear" ? "New Year Special" : "Our Collection";

//   return (
//     <div className="th-body min-h-screen bg-[#08111e] text-[#f6f1e6]">
//       <style>{STORE_CSS}</style>
//       <header className="sticky top-0 z-30 border-b border-amber-300/20 bg-[#08111e]/90 backdrop-blur-lg">
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
//           <span className="th-festive text-xl tracking-[0.16em] text-amber-200">ToysHub</span>
//           <div className="hidden max-w-sm flex-1 items-center rounded-full border border-amber-300/25 bg-white/5 px-4 py-2 sm:flex">
//             <Search className="mr-2 h-4 w-4 text-amber-300" />
//             <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search collection..." className="w-full bg-transparent text-xs text-[#f6f1e6] outline-none placeholder:text-[#f6f1e6]/40" />
//           </div>
//           <button onClick={() => setCartOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#f6f1e6] transition hover:bg-amber-300 hover:text-slate-950">
//             <ShoppingBag className="h-4 w-4" /> Bag ({count})
//           </button>
//         </div>
//       </header>

//       <main className="mx-auto max-w-7xl px-6 py-16">
//         <div className="mb-10 flex flex-col justify-between gap-6 border-b border-amber-300/20 pb-8 sm:flex-row sm:items-end">
//           <div>
//             <p className="text-[10px] uppercase tracking-[0.3em] text-amber-300">{badge}</p>
//             <h1 className="th-display mt-2 text-4xl font-bold text-[#f6f1e6] sm:text-5xl">ToysHub India Collection</h1>
//           </div>
//           <div className="flex gap-2 overflow-x-auto pb-1">
//             {CATEGORIES.map((c) => (
//               <button key={c} onClick={() => setCategory(c)} className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition ${category === c ? "border-amber-300 bg-amber-300 text-slate-950" : "border-amber-300/25 text-[#f6f1e6]/80 hover:border-amber-300"}`}>{c}</button>
//             ))}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
//           {filtered.map((p) => (
//             <article key={p.id} className="group flex flex-col overflow-hidden rounded-2xl border border-amber-300/20 bg-[#0d1929]">
//               <div className="relative aspect-square w-full overflow-hidden bg-[#101c2d]">
//                 <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" onError={(e) => { e.currentTarget.style.display = "none"; }} />
//               </div>
//               <div className="flex flex-1 flex-col p-5">
//                 <span className="text-[10px] uppercase tracking-[0.2em] text-amber-300">{p.tag}</span>
//                 <h2 className="th-display mt-1 text-xl font-bold text-[#f6f1e6]">{p.name}</h2>
//                 <div className="mt-auto flex items-center justify-between pt-5">
//                   <span className="text-sm font-semibold text-amber-300">₹{p.price}</span>
//                   <button onClick={() => addToCart(p)} className="rounded-full border border-amber-300/50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#f6f1e6] transition hover:bg-amber-300 hover:text-slate-950">{addedId === p.id ? "Added" : "Add to Bag"}</button>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       </main>

//       <footer className="border-t border-amber-300/20 py-10 text-center text-xs text-[#f6f1e6]/60">
//         <p className="inline-flex items-center gap-1.5 text-amber-300"><MapPin className="h-3.5 w-3.5" /> ToysHub India • Panipat, Haryana</p>
//         <p className="mt-2">© 2026 ToysHub India. All rights reserved.</p>
//       </footer>

//       {cartOpen && (
//         <div className="fixed inset-0 z-50 flex justify-end bg-black/70">
//           <aside className="flex h-full w-full max-w-sm flex-col border-l border-amber-300/30 bg-[#08111e] p-6">
//             <div className="flex items-center justify-between border-b border-amber-300/20 pb-4">
//               <h3 className="th-display text-2xl text-[#f6f1e6]">Your Bag ({count})</h3>
//               <button onClick={() => setCartOpen(false)} className="text-amber-300" aria-label="Close bag"><X className="h-5 w-5" /></button>
//             </div>
//             <div className="flex-1 space-y-4 overflow-y-auto py-6">
//               {cart.length === 0 && <p className="py-12 text-center text-xs text-[#f6f1e6]/50">Your bag is empty.</p>}
//               {cart.map((i) => (
//                 <div key={i.id} className="flex items-center justify-between rounded-xl border border-amber-300/20 p-3">
//                   <div>
//                     <p className="th-display text-lg text-[#f6f1e6]">{i.name}</p>
//                     <p className="text-xs text-amber-300">₹{i.price}</p>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <button onClick={() => updateQty(i.id, -1)}><Minus className="h-3.5 w-3.5" /></button>
//                     <span className="w-4 text-center text-xs">{i.qty}</span>
//                     <button onClick={() => updateQty(i.id, 1)}><Plus className="h-3.5 w-3.5" /></button>
//                     <button onClick={() => updateQty(i.id, -i.qty)}><Trash2 className="h-3.5 w-3.5 text-red-400" /></button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div className="border-t border-amber-300/20 pt-4">
//               <div className="mb-4 flex justify-between text-sm font-semibold"><span>Total</span><span className="text-amber-300">₹{total}</span></div>
//               <button disabled={!cart.length} onClick={() => setCartOpen(false)} className="w-full rounded-full bg-amber-300 py-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-950 disabled:opacity-40">Proceed to Checkout</button>
//             </div>
//           </aside>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ---------- theme (Asia/Kolkata) ---------- */
// function getTheme() {
//   const p = Object.fromEntries(
//     new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "numeric", day: "numeric" })
//       .formatToParts(new Date()).map((x) => [x.type, +x.value])
//   );
//   const year = p.month === 12 ? p.year + 1 : p.year;
//   if (import.meta.env.DEV) {
//     const q = new URLSearchParams(location.search).get("festive");
//     if (q === "reset") sessionStorage.removeItem("th-intro");
//     if (q === "christmas" || q === "newyear") return { name: q, year };
//     if (q === "off") return null;
//   }
//   if (p.month === 12 && p.day >= 20 && p.day <= 26) return { name: "christmas", year };
//   if ((p.month === 12 && p.day >= 27) || (p.month === 1 && p.day <= 3)) return { name: "newyear", year };
//   return null;
// }
// const seen = () => { try { return !!sessionStorage.getItem("th-intro"); } catch { return false; } };
// const markSeen = () => { try { sessionStorage.setItem("th-intro", "1"); } catch {} };
// const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// /* ---------- sparkles / confetti ---------- */
// function burst(x, y, n = 26, spread = 150) {
//   if (calm() || document.hidden) return;
//   const colors = ["#ffd978", "#e7343f", "#fff", "#35b56a", "#7fc8ff"];
//   for (let i = 0; i < n; i++) {
//     const s = document.createElement("i");
//     s.className = "th-bit";
//     s.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % 5]};--x:${(Math.random() - 0.5) * spread * 2}px;--y:${(Math.random() - 0.7) * spread * 1.6}px`;
//     document.body.appendChild(s);
//     setTimeout(() => s.remove(), 950);
//   }
// }

// /* ---------- artwork (original SVG) ---------- */
// function Tap({ label, onTap, className = "", children }) {
//   const [go, setGo] = useState(0);
//   const run = (e) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     burst(r.x + r.width / 2, r.y + r.height / 3);
//     setGo((g) => g + 1);
//     onTap?.();
//   };
//   return (
//     <g className={`tap ${className}`} role="button" tabIndex="0" aria-label={label} onClick={run}
//       onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), run(e))}>
//       <g key={go} className={go ? "go" : ""}>{children}</g>
//     </g>
//   );
// }

// const Pine = ({ x, y, s = 1, c = "#123f3a" }) => (
//   <g transform={`translate(${x} ${y}) scale(${s})`}>
//     <path d="M0-90 30-45H14L42-8H20L50 30H-50L-20-8H-42L-14-45H-30Z" fill={c} />
//     <path d="M0-90 17-64Q4-70-3-61L-17-64Z" fill="#eaf5ff" />
//   </g>
// );

// const House = ({ x, y, c, s = 1 }) => (
//   <g transform={`translate(${x} ${y}) scale(${s})`}>
//     <path d="M-36 0V-48H36V0Z" fill={c} />
//     <path d="M-48-44 0-86 48-44Q24-54 0-46Q-24-54-48-44Z" fill="#f4faff" />
//     <path className="glow" d="M-25-36h16v18h-16zM9-36h16v18H9z" fill="#ffc75a" />
//     <path d="M-8 0v-20a8 8 0 0116 0V0z" fill="#4a1e16" />
//   </g>
// );

// const Tree = ({ lit }) => (
//   <g className={lit ? "lit" : ""}>
//     <ellipse className="glow" cy="-170" rx="190" ry="210" fill="url(#halo)" />
//     <rect x="-20" y="-40" width="40" height="55" fill="#5a3218" />
//     {[[0, 175], [-75, 150], [-145, 122], [-212, 92], [-270, 65]].map(([y, w], i) => (
//       <g key={y}>
//         <path d={`M0 ${y - 110}Q${w * 0.35} ${y - 40} ${w} ${y}Q${w * 0.6} ${y - 6} ${w * 0.5} ${y + 16}Q${w * 0.25} ${y - 4} 0 ${y + 18}Q${-w * 0.25} ${y - 4} ${-w * 0.5} ${y + 16}Q${-w * 0.6} ${y - 6} ${-w} ${y}Q${-w * 0.35} ${y - 40} 0 ${y - 110}Z`} fill="url(#leaf)" />
//         <path d={`M${-w} ${y}q${w * 0.25}-3 ${w * 0.4}-18M${w} ${y}q${-w * 0.25}-3 ${-w * 0.4}-18`} stroke="#eef8ff" strokeWidth="7" strokeLinecap="round" fill="none" />
//         <path d={`M${-w * 0.65} ${y - 22}Q0 ${y + 20} ${w * 0.65} ${y - 32}`} stroke={i % 2 ? "#c8202f" : "#e9bd5b"} strokeWidth="6" fill="none" />
//         {[-0.5, -0.17, 0.2, 0.52].map((f, j) => (
//           <g key={f} className="orn" style={{ animationDelay: `${i * 0.1 + j * 0.05}s` }}>
//             <circle cx={w * f} cy={y - 14 - (j % 2) * 22} r="9" fill={(i + j) % 2 ? "url(#red)" : "url(#gold)"} />
//             <circle className="twinkle" style={{ animationDelay: `${(i + j) * 0.27}s` }} cx={w * f * 0.7} cy={y - 42 + (j % 2) * 14} r="3.5" fill="#fff3b0" />
//           </g>
//         ))}
//       </g>
//     ))}
//     <path className="glow" d="m0-415 11 26 29 3-22 19 7 29-25-15-25 15 7-29-22-19 29-3Z" fill="url(#gold)" />
//   </g>
// );

// const Gift = ({ c = "url(#red)", open }) => (
//   <g className={open ? "open" : ""}>
//     <ellipse className="beam" cy="-85" rx="55" ry="75" fill="url(#halo)" />
//     <rect x="-45" y="-70" width="90" height="70" rx="5" fill={c} />
//     <rect x="-8" y="-70" width="16" height="70" fill="url(#gold)" />
//     <g className="lid">
//       <rect x="-52" y="-86" width="104" height="22" rx="5" fill={c} />
//       <rect x="-9" y="-86" width="18" height="22" fill="url(#gold)" />
//       <path d="M0-86C-50-125-55-80 0-86C55-80 50-125 0-86Z" fill="none" stroke="url(#gold)" strokeWidth="9" />
//     </g>
//   </g>
// );

// const Teddy = () => (
//   <g fill="#b9783f">
//     <circle cx="-22" cy="-92" r="13" /><circle cx="22" cy="-92" r="13" />
//     <ellipse cy="-30" rx="34" ry="38" /><circle cy="-72" r="29" />
//     <ellipse cx="-27" cy="-4" rx="18" ry="14" /><ellipse cx="27" cy="-4" rx="18" ry="14" />
//     <ellipse className="arm" cx="38" cy="-45" rx="11" ry="23" transform="rotate(35 38 -45)" />
//     <ellipse cx="-34" cy="-34" rx="11" ry="23" />
//     <ellipse cy="-63" rx="15" ry="11" fill="#efcf9f" /><ellipse cy="-26" rx="19" ry="22" fill="#efcf9f" />
//     <path d="M-12-78h1M12-78h1M-4-66h8" stroke="#32190c" strokeWidth="7" strokeLinecap="round" />
//     <path d="m0-47-20-10v18zm0 0 20-10v18z" fill="#c8202f" />
//   </g>
// );

// const Robot = () => (
//   <g>
//     <path d="M0-92v-14" stroke="#cfd8e6" strokeWidth="4" /><circle className="twinkle" cy="-108" r="6" fill="#ffd978" />
//     <rect x="-24" y="-92" width="48" height="34" rx="8" fill="#7fb7d9" />
//     <circle cx="-10" cy="-76" r="6" fill="#fff" /><circle cx="10" cy="-76" r="6" fill="#fff" />
//     <rect x="-30" y="-55" width="60" height="42" rx="7" fill="#4d8fba" /><circle cy="-34" r="9" fill="#e7343f" />
//     <path d="M-30-48-44-22M30-48 44-22M-14-13V0M14-13V0" stroke="#cfd8e6" strokeWidth="9" strokeLinecap="round" />
//   </g>
// );

// const Extras = () => (
//   <g>
//     {[["#e7343f", 0, 0, "T"], ["#2f9e5b", 34, 0, "O"], ["#e9a53b", 17, -32, "Y"]].map(([c, x, y, l]) => (
//       <g key={l} transform={`translate(${x} ${y})`}>
//         <rect x="-16" y="-32" width="32" height="32" rx="4" fill={c} />
//         <text y="-9" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">{l}</text>
//       </g>
//     ))}
//     <path d="M72 0V-55a14 14 0 0128 0" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
//     <path d="M72 0V-55a14 14 0 0128 0" fill="none" stroke="#d7263d" strokeWidth="10" strokeDasharray="9 9" />
//   </g>
// );

// const TRACK = "M-200 545C100 480 300 600 520 555S850 500 1200 550";
// const Train = ({ onTap }) => (
//   <g>
//     <path d={TRACK} fill="none" stroke="#6c4a35" strokeWidth="7" strokeDasharray="3 9" />
//     <g transform={calm() ? "translate(400 560)" : undefined}>
//       {!calm() && <animateMotion dur="18s" repeatCount="indefinite" rotate="auto" path={TRACK} />}
//       <Tap label="Toy train" onTap={onTap} className="train">
//         {[["#2f9e5b", -100], ["#e9a53b", -55]].map(([c, x]) => <rect key={x} x={x} y="-30" width="40" height="24" rx="4" fill={c} />)}
//         <path d="M-8-44h24v14h26v24H-8z" fill="#d7263d" /><path d="M24-30v-18h12v18" fill="#241b2f" />
//         <circle className="puff" cx="30" cy="-58" r="9" fill="#fff" />
//         {[-90, -70, -45, -25, 2, 28].map((x) => <circle key={x} cx={x} cy="-4" r="8" fill="#241b2f" stroke="#e9bd5b" strokeWidth="3" />)}
//       </Tap>
//     </g>
//   </g>
// );

// const Santa = ({ x, y, w }) => {
//   const [ok, setOk] = useState(true);
//   return ok ? <image className="bob" href="/festive/santa.webp" x={x} y={y} width={w} height={w * 1.4} onError={() => setOk(false)} /> : null;
// };

// function Scene({ type, mobile, ny, onEnter }) {
//   const [msg, setMsg] = useState("");
//   const [open, setOpen] = useState(false);
//   const [lit, setLit] = useState(false);
//   const cx = mobile ? 500 : 620;
//   const at = (d, m, y, s = 1) => `translate(${mobile ? m : d} ${y}) scale(${mobile ? s * 0.7 : s})`;
//   const say = (t) => () => setMsg(t);
//   return (
//     <>
//       <svg className="art" viewBox={mobile ? "330 -160 340 760" : "0 0 1000 600"} preserveAspectRatio="xMidYMax slice">
//         {type === "work" ? (
//           <g className="mid">
//             <path d="M-300-400h1600v1100h-1600z" fill="#4b2118" />
//             {[180, 300, 420].map((y) => (
//               <g key={y}>
//                 <rect x="-100" y={y} width="1200" height="12" fill="#a8683a" />
//                 {[60, 200, 340, 480, 620, 760, 900].map((x, i) => (
//                   <g key={x} transform={`translate(${x} ${y}) scale(.65)`}>{[<Teddy />, <Gift c="#2f8a57" />, <Robot />, <Gift />][(i + y / 60) % 4]}</g>
//                 ))}
//               </g>
//             ))}
//             {[250, 500, 750].map((x) => <ellipse key={x} className="glow" cx={x} cy="110" rx="150" ry="130" fill="url(#halo)" />)}
//             <path d="M-300 530h1600v200h-1600z" fill="#7a4526" />
//           </g>
//         ) : (
//           <>
//             <g className="back">
//               <circle cx={mobile ? 615 : 850} cy={mobile ? -110 : 90} r="38" fill="#fff3cf" />
//               {Array.from({ length: 60 }, (_, i) => <circle key={i} className="twinkle" style={{ animationDelay: `${(i % 13) / 5}s` }} cx={(i * 173) % 1100 - 50} cy={(i * 97) % 440 - 150} r={(i % 3) * 0.6 + 0.8} fill="#fff" />)}
//               <path d="M-200 430 80 230 260 380 470 200 700 390 860 250 1200 440V600H-200Z" fill="#3c5688" />
//               <path d="m80 230 45 38-35-8-25 17-30-5zm390-30 55 46-42-10-25 18-33-6zm390 50 48 39-38-9-23 14-30-4z" fill="#dce9ff" />
//             </g>
//             <g className="mid">
//               <path d="M-200 450Q150 380 500 450T1200 420V700H-200Z" fill="#b9d2f2" />
//               {[40, 130, 300, 750, 920].map((x, i) => <Pine key={x} x={x} y={430} s={0.8 + (i % 2) * 0.4} />)}
//               {[[200, "#c43b43"], [370, "#2f7d62"], [690, "#d08a35"], [840, "#7750a0"]].map(([x, c]) => <House key={x} x={x} y={455} c={c} />)}
//               <path d="M-200 500Q250 450 550 505T1200 490V900H-200Z" fill="#eaf4ff" />
//               {type === "village" && [120, 420, 660, 930].map((x) => (
//                 <g key={x}><path d={`M${x} 520v-100`} stroke="#27233a" strokeWidth="7" /><circle className="glow" cx={x} cy="415" r="45" fill="url(#halo)" /><circle cx={x} cy="415" r="9" fill="#ffe6a3" /></g>
//               ))}
//             </g>
//           </>
//         )}
//         <g className="front">
//           {type === "home" && !ny && (
//             <g transform={`translate(${cx} 510) scale(${mobile ? 0.72 : 1})`}>
//               <Tap label="Light up the Christmas tree" onTap={() => { setLit(true); setMsg("Ho ho ho! The tree is glowing for you."); }}><Tree lit={lit} /></Tap>
//             </g>
//           )}
//           {type === "home" && !mobile && <Santa x={830} y={300} w={150} />}
//           {type === "home" && mobile && <Santa x={575} y={355} w={90} />}
//           <Train onTap={say("All aboard! Explore toys")} />
//           <g transform={at(440, 390, 575, type === "home" ? 1 : 1.3)}>
//             <Tap label="Open the gift box" onTap={() => { setOpen(true); setMsg("Surprise! Discover toys"); }}><Gift open={open} /></Tap>
//           </g>
//           <g transform={at(765, 600, 575)}><Tap label="Say hello to Teddy" className="teddy" onTap={say("Teddy says hello!")}><Teddy /></Tap></g>
//           <g transform={at(890, 650, 560)}><Robot /></g>
//           <g transform={at(290, 470, 585)}><Extras /></g>
//           <Pine x={mobile ? 320 : 30} y={590} s={1.6} c="#0d302d" />
//           <Pine x={mobile ? 690 : 985} y={590} s={1.5} c="#0d302d" />
//         </g>
//       </svg>
//       {msg && (
//         <p className="toast" role="status">
//           {msg} <button onClick={onEnter}>{msg.includes("Discover") ? "Discover Toys" : msg.includes("Explore") ? "Explore Toys" : "Visit the store"}</button>
//         </p>
//       )}
//     </>
//   );
// }

// /* ---------- experience ---------- */
// function Experience({ theme, onDone }) {
//   const ny = theme.name === "newyear";
//   const [intro, setIntro] = useState(() => !seen() && !calm());
//   const [leaving, setLeaving] = useState(false);
//   const [mobile, setMobile] = useState(() => innerWidth < 700);
//   const root = useRef(null);
//   const last = useRef(0);
//   const timer = useRef(0);

//   useEffect(() => {
//     const old = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     const size = () => setMobile(innerWidth < 700);
//     const hide = () => root.current?.classList.toggle("paused", document.hidden);
//     addEventListener("resize", size);
//     document.addEventListener("visibilitychange", hide);
//     const fw = ny && setInterval(() => burst(Math.random() * innerWidth, 60 + Math.random() * innerHeight * 0.3, 34, 120), 1100);
//     return () => {
//       document.body.style.overflow = old;
//       removeEventListener("resize", size);
//       document.removeEventListener("visibilitychange", hide);
//       clearInterval(fw);
//       clearTimeout(timer.current);
//     };
//   }, [ny]);

//   useEffect(() => {
//     if (!intro) return markSeen();
//     const t = setTimeout(() => setIntro(false), 5500);
//     return () => clearTimeout(t);
//   }, [intro]);

//   const enter = () => {
//     if (leaving) return;
//     markSeen();
//     if (calm()) return onDone();
//     setLeaving(true);
//     burst(innerWidth / 2, innerHeight / 2, 90, 500);
//     timer.current = setTimeout(onDone, 900);
//   };
//   const move = (e) => {
//     if (e.pointerType !== "mouse") return;
//     root.current.style.setProperty("--px", e.clientX / innerWidth - 0.5);
//     root.current.style.setProperty("--py", e.clientY / innerHeight - 0.5);
//     if (e.timeStamp - last.current > 90) { last.current = e.timeStamp; burst(e.clientX, e.clientY, 1, 20); }
//   };
//   const next = () => root.current.querySelector("section:nth-of-type(2)").scrollIntoView({ behavior: calm() ? "auto" : "smooth" });

//   const scenes = [
//     ["home", ny ? `Welcome ${theme.year}` : "Merry Christmas", ny ? "A New Year of Play" : "Welcome to ToysHub", "Enter ToysHub"],
//     ["work", ny ? "New Year, new favourites" : "Every Gift Has a Story", "Tap the big box and see what is inside.", "Enter ToysHub"],
//     ["village", "Your Toy Adventure Awaits", "Tap the train, say hello to Teddy.", "Enter the Toy World"],
//   ];

//   return (
//     <div ref={root} className={`th ${ny ? "ny" : ""}`} onPointerMove={move} role="dialog" aria-label="Festive welcome to ToysHub">
//       <button className="skip" onClick={enter}>Skip to store</button>
//       <main>
//         {scenes.map(([type, h, sub, cta], i) => (
//           <section key={type}>
//             <Scene type={type} mobile={mobile} ny={ny && i === 0} onEnter={enter} />
//             <header>
//               <h1>{h}</h1>
//               <h2>{sub}</h2>
//               {i === 0 && <p>Step into a magical world of toys, gifts and surprises.</p>}
//               <button className="cta" onClick={enter}>{cta}</button>
//               {i === 0 && <button className="ghost" onClick={next}>Explore the Magic</button>}
//             </header>
//           </section>
//         ))}
//       </main>
//       <div className="snow" aria-hidden="true">
//         {Array.from({ length: mobile ? 25 : 70 }, (_, i) => (
//           <i key={i} style={{ left: `${(i * 37) % 100}%`, width: 3 + (i % 4), height: 3 + (i % 4), animationDuration: `${7 + (i % 7)}s`, animationDelay: `-${i % 11}s` }} />
//         ))}
//       </div>
//       {intro && (
//         <div className="intro">
//           <button className="skip" onClick={() => setIntro(false)}>Skip Intro</button>
//           <svg viewBox="0 0 400 600">
//             <g className="fly">
//               <path d="M-200 0H0" stroke="#ffd978" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
//               <path d="M0-12q0 30 30 28h35l12-28-25 9H25ZM-5 24h80q14 0 14-12" fill="#b91f31" stroke="#e9bd5b" strokeWidth="4" />
//               <circle cx="38" cy="-15" r="14" fill="#d7263d" /><circle cx="40" cy="-30" r="9" fill="#fff" />
//               {[115, 170, 225].map((x) => (
//                 <path key={x} transform={`translate(${x} 0)`} d="M-20 0h30l8-16 12 4-10 8-5 14 6 16M-14 4l-10 22M4 4-2 26M20-16l-4-16M22-16l8-14" fill="none" stroke="#d9a066" strokeWidth="6" strokeLinecap="round" />
//               ))}
//             </g>
//             <g className="reveal" transform="translate(200 420) scale(1.4)"><Gift open /></g>
//             <text className="name" x="200" y="200" textAnchor="middle">ToysHub</text>
//           </svg>
//         </div>
//       )}
//       {leaving && <div className="flash" />}
//     </div>
//   );
// }

// class Safe extends React.Component {
//   state = { bad: false };
//   static getDerivedStateFromError() { return { bad: true }; }
//   componentDidCatch() { this.props.onError(); }
//   render() { return this.state.bad ? null : this.props.children; }
// }

// export default function App() {
//   const [theme] = useState(getTheme);
//   const [open, setOpen] = useState(() => !!theme && location.pathname === "/");
//   const store = useRef(null);
//   useEffect(() => { if (store.current) store.current.inert = open; }, [open]);
//   return (
//     <>
//       <style>{CSS}</style>
//       <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
//         <defs>
//           <radialGradient id="halo"><stop stopColor="#ffd978" stopOpacity=".65" /><stop offset="1" stopColor="#ffd978" stopOpacity="0" /></radialGradient>
//           <linearGradient id="leaf" x2="1" y2="1"><stop stopColor="#2c8c5b" /><stop offset="1" stopColor="#0b3f32" /></linearGradient>
//           <radialGradient id="red" cx=".3" cy=".25"><stop stopColor="#ff6b6b" /><stop offset="1" stopColor="#a30f28" /></radialGradient>
//           <linearGradient id="gold" x2="1" y2="1"><stop stopColor="#fff0b5" /><stop offset="1" stopColor="#c99532" /></linearGradient>
//         </defs>
//       </svg>
//       <div ref={store}><Store theme={theme} /></div>
//       {open && <Safe onError={() => setOpen(false)}><Experience theme={theme} onDone={() => setOpen(false)} /></Safe>}
//       {theme && !open && <button className="th-back" onClick={() => setOpen(true)}>{theme.name === "newyear" ? "New Year Wonderland" : "Christmas Wonderland"}</button>}
//     </>
//   );
// }

// const CSS = `
// @import url('https://fonts.googleapis.com/css2?family=Berkshire+Swash&family=Nunito:wght@500;800&display=swap');
// .th{position:fixed;inset:0;z-index:99999;font-family:Nunito,system-ui,sans-serif;color:#fffaf0;--px:0;--py:0}
// .th main{height:100%;overflow-y:auto;scroll-snap-type:y proximity}
// .th section{position:relative;height:100%;overflow:hidden;scroll-snap-align:start;background:linear-gradient(#07122f,#294577)}
// .th.ny section{background:linear-gradient(#03061a,#1d2458)}
// .th .art{position:absolute;inset:0;width:100%;height:100%}
// .th header{position:absolute;left:5%;top:14%;width:min(34%,460px);pointer-events:none;text-shadow:0 3px 18px #000a}
// .th h1{font:400 clamp(44px,6vw,92px)/1.02 'Berkshire Swash',cursive;margin:0;color:#ffe3a0}
// .th h2{font-size:clamp(18px,2vw,28px);margin:10px 0;color:#fff}
// .th button,.th-back,.th .toast button{font:800 16px Nunito,system-ui,sans-serif;border-radius:99px;padding:13px 24px;cursor:pointer;border:2px solid #e9bd5b;background:#07122fcc;color:#fff}
// .th header button{pointer-events:auto;margin:8px 10px 0 0}
// .th button.cta,.th .toast button{background:#c4182f;box-shadow:0 0 28px #ffd97877}
// .th button:focus-visible,.tap:focus-visible{outline:3px solid #fff;outline-offset:3px}
// .th .skip{position:absolute;right:16px;top:16px;z-index:5;padding:9px 16px;font-size:14px}
// .th .toast{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:max-content;max-width:92%;background:#07122fee;padding:10px 10px 10px 20px;border-radius:40px;margin:0;display:flex;gap:12px;align-items:center}
// .th-back{position:fixed;left:16px;bottom:16px;z-index:9999;background:#8f1224}
// .back{translate:calc(var(--px)*-8px) calc(var(--py)*-5px)}.mid{translate:calc(var(--px)*-18px) 0}.front{translate:calc(var(--px)*-28px) 0}
// .tap{cursor:pointer}.tap g,.lid,.arm,.orn{transform-box:fill-box;transform-origin:center bottom}
// .tap .go{animation:pop .6s}.tap:hover .arm,.teddy .go .arm{animation:wave .5s 3}
// .lit .orn{animation:pop .7s 2}.lit .twinkle{r:6px;filter:drop-shadow(0 0 6px #ffe680)}
// .lid{transition:translate .5s .25s,rotate .5s .25s}.open .lid{translate:35px -45px;rotate:22deg}
// .beam{opacity:0;transition:opacity .6s .3s}.open .beam{opacity:1}
// .twinkle{animation:tw 2s infinite alternate}.glow{animation:tw 3s infinite alternate}
// .bob{animation:bob 3s ease-in-out infinite}.puff{animation:puff 1.5s infinite}.train .go{animation:pop .3s 4}
// .snow{position:absolute;inset:0;pointer-events:none;overflow:hidden}
// .snow i{position:absolute;top:-10px;border-radius:50%;background:#fff;opacity:.8;animation:fall linear infinite}
// .ny .snow i{background:#f1d28a;border-radius:1px}
// .th-bit{position:fixed;z-index:100000;width:7px;height:7px;border-radius:2px;pointer-events:none;animation:bit .9s ease-out forwards}
// .intro{position:absolute;inset:0;z-index:4;background:radial-gradient(circle at 50% 70%,#294577,#050c22 70%);animation:out .6s 4.9s forwards}
// .intro svg{width:100%;height:100%}
// .fly{animation:fly 2.6s ease-in-out both}
// .reveal{opacity:0;animation:in .5s 2.4s forwards}
// .reveal rect,.reveal .lid{animation:shake .25s 2.9s 4}
// .reveal .lid{animation:lift .6s 3.9s both}.reveal .lid{translate:0 0}.reveal .beam{animation:in .5s 4s both}
// .name{font:54px 'Berkshire Swash',cursive;fill:#ffe3a0;opacity:0;animation:in .8s 4.1s forwards}
// .flash{position:absolute;inset:0;z-index:9;background:radial-gradient(circle,#fff,#ffd978 45%,#c4182f);animation:in .8s forwards}
// .paused *{animation-play-state:paused!important}
// @keyframes pop{35%{scale:1.08 .93}65%{scale:.96 1.05}}
// @keyframes wave{50%{rotate:35deg}}
// @keyframes tw{from{opacity:.4}to{opacity:1}}
// @keyframes bob{50%{translate:0 -8px}}
// @keyframes puff{from{opacity:.9}to{opacity:0;translate:-25px -30px}}
// @keyframes fall{to{translate:30px 105vh}}
// @keyframes bit{to{translate:var(--x) var(--y);opacity:0;rotate:200deg}}
// @keyframes fly{from{transform:translate(-280px,330px) scale(.6)}to{transform:translate(480px,80px) scale(1.1)}}
// @keyframes shake{25%{translate:-5px 0}75%{translate:5px 0}}
// @keyframes lift{to{translate:0 -70px}}
// @keyframes in{to{opacity:1}}
// @keyframes out{to{opacity:0;visibility:hidden}}
// @media(max-width:699px){.th header{left:5%;right:5%;width:auto;top:9%;text-align:center}.th header p{margin:4px 0}}
// @media(prefers-reduced-motion:reduce){.th *{animation:none!important;transition:none!important;translate:none}.th .snow{display:none}}
// `;







import React, { useEffect, useMemo, useRef, useState, useCallback, memo } from "react";
import { X, ShoppingBag, Search, Plus, Minus, Trash2, MapPin, Gift as GiftIcon } from "lucide-react";

const PRODUCTS = [
  ["th-1", "RC Drift Stunt Car 4WD", "KIDS GADGETS", 1499, "rc-car", "Bestseller"],
  ["th-2", "Cloud Squishy Plush Set", "SQUISHY TOYS", 599, "squishy", "Gift Ready"],
  ["th-3", "Magic Magnetic Tiles 64pc", "IMPORTED ITEMS", 1999, "tiles", "Top Rated"],
  ["th-4", "Mini Pocket Drone LED", "KIDS GADGETS", 2299, "drone", "Trending"],
  ["th-5", "Insulated Kids Bento Box", "LUNCHBOXES & SIPPERS", 699, "lunchbox", "New"],
  ["th-6", "99/- Pocket Surprise Pack", "99/- STORE", 99, "surprise-99", "Value"],
  ["th-7", "Galaxy Star Projector Lamp", "IMPORTED ITEMS", 1199, "projector", "Festive Hit"],
  ["th-8", "ToysHub Gift Card ₹1000", "GIFT CARD", 1000, "gift-card", "Instant Gift"],
].map(([id, name, category, price, img, tag]) => ({
  id,
  name,
  category,
  price,
  tag,
  image: `/assets/products/${img}.jpg`,
}));

const CATEGORIES = ["ALL", "99/- STORE", "SQUISHY TOYS", "KIDS GADGETS", "IMPORTED ITEMS", "LUNCHBOXES & SIPPERS", "GIFT CARD"];

const STORE_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
.th-display{font-family:'Playfair Display',Georgia,serif}
.th-festive{font-family:'Cinzel Decorative','Playfair Display',serif}
.th-body{font-family:'Plus Jakarta Sans',system-ui,sans-serif}
`;

// ==========================================
// 1. STORE (Lazy-mounted when user enters)
// ==========================================
const Store = memo(function Store({ theme }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ALL");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    if (!document.querySelector('script[src*="cdn.tailwindcss.com"]')) {
      const s = document.createElement("script");
      s.src = "https://cdn.tailwindcss.com";
      document.head.appendChild(s);
    }
  }, []);

  const filtered = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (category === "ALL" || p.category === category) &&
          p.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [category, query]
  );

  const addToCart = useCallback((product) => {
    setCart((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }]
    );
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 650);
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  }, []);

  const count = cart.reduce((a, i) => a + i.qty, 0);
  const total = cart.reduce((a, i) => a + i.price * i.qty, 0);
  const badge =
    theme?.name === "christmas" ? "Holiday Edition" : theme?.name === "newyear" ? "New Year Special" : "Our Collection";

  return (
    <div className="th-body min-h-screen bg-[#08111e] text-[#f6f1e6]">
      <style>{STORE_CSS}</style>
      <header className="sticky top-0 z-30 border-b border-amber-300/20 bg-[#08111e]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <span className="th-festive text-xl tracking-[0.16em] text-amber-200">ToysHub</span>
          <div className="hidden max-w-sm flex-1 items-center rounded-full border border-amber-300/25 bg-white/5 px-4 py-2 sm:flex">
            <Search className="mr-2 h-4 w-4 text-amber-300" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search collection..."
              className="w-full bg-transparent text-xs text-[#f6f1e6] outline-none placeholder:text-[#f6f1e6]/40"
            />
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#f6f1e6] transition hover:bg-amber-300 hover:text-slate-950"
          >
            <ShoppingBag className="h-4 w-4" /> Bag ({count})
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-amber-300/20 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-amber-300">{badge}</p>
            <h1 className="th-display mt-2 text-4xl font-bold text-[#f6f1e6] sm:text-5xl">ToysHub India Collection</h1>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition ${
                  category === c
                    ? "border-amber-300 bg-amber-300 text-slate-950"
                    : "border-amber-300/25 text-[#f6f1e6]/80 hover:border-amber-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-amber-300/20 bg-white/5 py-16 text-center text-sm text-[#f6f1e6]/70">
            No toys found for “{query}”. Try another search.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-amber-300/20 bg-[#0d1929] transition hover:-translate-y-1 hover:border-amber-300/50"
              >
                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#101c2d] to-[#1a2942]">
                  <GiftIcon className="h-10 w-10 text-amber-300/25" />
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-amber-300">{p.tag}</span>
                  <h2 className="th-display mt-1 text-xl font-bold text-[#f6f1e6]">{p.name}</h2>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <span className="text-sm font-semibold text-amber-300">₹{p.price}</span>
                    <button
                      onClick={() => addToCart(p)}
                      className={`rounded-full border px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider transition ${
                        addedId === p.id
                          ? "border-emerald-400 bg-emerald-400 text-slate-950"
                          : "border-amber-300/50 text-[#f6f1e6] hover:bg-amber-300 hover:text-slate-950"
                      }`}
                    >
                      {addedId === p.id ? "Added" : "Add to Bag"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-amber-300/20 py-10 text-center text-xs text-[#f6f1e6]/60">
        <p className="inline-flex items-center gap-1.5 text-amber-300">
          <MapPin className="h-3.5 w-3.5" /> ToysHub India • Panipat, Haryana
        </p>
        <p className="mt-2">© 2026 ToysHub India. All rights reserved.</p>
      </footer>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70" onClick={() => setCartOpen(false)}>
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-sm flex-col border-l border-amber-300/30 bg-[#08111e] p-6"
          >
            <div className="flex items-center justify-between border-b border-amber-300/20 pb-4">
              <h3 className="th-display text-2xl text-[#f6f1e6]">Your Bag ({count})</h3>
              <button onClick={() => setCartOpen(false)} className="text-amber-300" aria-label="Close bag">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto py-6">
              {cart.length === 0 && <p className="py-12 text-center text-xs text-[#f6f1e6]/50">Your bag is empty.</p>}
              {cart.map((i) => (
                <div key={i.id} className="flex items-center justify-between rounded-xl border border-amber-300/20 p-3">
                  <div>
                    <p className="th-display text-lg text-[#f6f1e6]">{i.name}</p>
                    <p className="text-xs text-amber-300">₹{i.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQty(i.id, -1)} aria-label="Decrease quantity"><Minus className="h-3.5 w-3.5" /></button>
                    <span className="w-4 text-center text-xs">{i.qty}</span>
                    <button onClick={() => updateQty(i.id, 1)} aria-label="Increase quantity"><Plus className="h-3.5 w-3.5" /></button>
                    <button onClick={() => updateQty(i.id, -i.qty)} aria-label="Remove item"><Trash2 className="h-3.5 w-3.5 text-red-400" /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-amber-300/20 pt-4">
              <div className="mb-4 flex justify-between text-sm font-semibold">
                <span>Total</span>
                <span className="text-amber-300">₹{total}</span>
              </div>
              <button
                disabled={!cart.length}
                onClick={() => setCartOpen(false)}
                className="w-full rounded-full bg-amber-300 py-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-950 disabled:opacity-40"
              >
                Proceed to Checkout
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
});

/* ---------- theme (Asia/Kolkata) ---------- */
function getTheme() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "numeric", day: "numeric" })
      .formatToParts(new Date())
      .map((x) => [x.type, +x.value])
  );
  const year = p.month === 12 ? p.year + 1 : p.year;
  if (import.meta.env?.DEV) {
    const q = new URLSearchParams(location.search).get("festive");
    if (q === "reset") sessionStorage.removeItem("th-intro");
    if (q === "christmas" || q === "newyear") return { name: q, year };
    if (q === "off") return null;
  }
  if (p.month === 12 && p.day >= 20 && p.day <= 26) return { name: "christmas", year };
  if ((p.month === 12 && p.day >= 27) || (p.month === 1 && p.day <= 3)) return { name: "newyear", year };
  return null;
}

const seen = () => { try { return !!sessionStorage.getItem("th-intro"); } catch { return false; } };
const markSeen = () => { try { sessionStorage.setItem("th-intro", "1"); } catch {} };
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- lightweight confetti (click only, capped) ---------- */
function burst(x, y, n = 16, spread = 120) {
  if (calm() || document.hidden) return;
  const colors = ["#ffd978", "#e7343f", "#fff", "#35b56a", "#7fc8ff"];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < n; i++) {
    const s = document.createElement("i");
    s.className = "th-bit";
    s.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % 5]};--x:${(Math.random() - 0.5) * spread * 2}px;--y:${(Math.random() - 0.7) * spread * 1.4}px`;
    frag.appendChild(s);
    setTimeout(() => s.remove(), 800);
  }
  document.body.appendChild(frag);
}

/* ---------- memoized artwork ---------- */
function Tap({ label, onTap, className = "", children }) {
  const [go, setGo] = useState(0);
  const run = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.x + r.width / 2, r.y + r.height / 3);
    setGo((g) => g + 1);
    onTap?.();
  };
  return (
    <g
      className={`tap ${className}`}
      role="button"
      tabIndex="0"
      aria-label={label}
      onClick={run}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), run(e))}
    >
      <g key={go} className={go ? "go" : ""}>{children}</g>
    </g>
  );
}

const Pine = memo(({ x, y, s = 1, c = "#123f3a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0-90 30-45H14L42-8H20L50 30H-50L-20-8H-42L-14-45H-30Z" fill={c} />
    <path d="M0-90 17-64Q4-70-3-61L-17-64Z" fill="#eaf5ff" />
  </g>
));

const House = memo(({ x, y, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-36 0V-48H36V0Z" fill={c} />
    <path d="M-48-44 0-86 48-44Q24-54 0-46Q-24-54-48-44Z" fill="#f4faff" />
    <path className="glow" d="M-25-36h16v18h-16zM9-36h16v18H9z" fill="#ffc75a" />
    <path d="M-8 0v-20a8 8 0 0116 0V0z" fill="#4a1e16" />
  </g>
));

const Tree = memo(({ lit }) => (
  <g className={lit ? "lit" : ""}>
    <ellipse className="glow" cy="-170" rx={lit ? 215 : 185} ry={lit ? 225 : 205} fill="url(#halo)" />
    <rect x="-20" y="-40" width="40" height="55" fill="#5a3218" />
    {[[0, 175], [-75, 150], [-145, 122], [-212, 92], [-270, 65]].map(([y, w], i) => (
      <g key={y}>
        <path
          d={`M0 ${y - 110}Q${w * 0.35} ${y - 40} ${w} ${y}Q${w * 0.6} ${y - 6} ${w * 0.5} ${y + 16}Q${w * 0.25} ${y - 4} 0 ${y + 18}Q${-w * 0.25} ${y - 4} ${-w * 0.5} ${y + 16}Q${-w * 0.6} ${y - 6} ${-w} ${y}Q${-w * 0.35} ${y - 40} 0 ${y - 110}Z`}
          fill="url(#leaf)"
        />
        <path d={`M${-w} ${y}q${w * 0.25}-3 ${w * 0.4}-18M${w} ${y}q${-w * 0.25}-3 ${-w * 0.4}-18`} stroke="#eef8ff" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d={`M${-w * 0.65} ${y - 22}Q0 ${y + 20} ${w * 0.65} ${y - 32}`} stroke={i % 2 ? "#c8202f" : "#e9bd5b"} strokeWidth="6" fill="none" />
        {[-0.48, 0, 0.48].map((f, j) => (
          <g key={f} className="orn" style={{ animationDelay: `${i * 0.1 + j * 0.08}s` }}>
            <circle cx={w * f} cy={y - 14 - (j % 2) * 20} r="9" fill={(i + j) % 2 ? "url(#red)" : "url(#gold)"} />
            <circle className="twinkle" style={{ animationDelay: `${(i + j) * 0.3}s` }} cx={w * f * 0.7} cy={y - 40 + (j % 2) * 14} r="3.5" fill="#fff3b0" />
          </g>
        ))}
      </g>
    ))}
    <path className="glow" d="m0-415 11 26 29 3-22 19 7 29-25-15-25 15 7-29-22-19 29-3Z" fill="url(#gold)" />
  </g>
));

const Gift = memo(({ c = "url(#red)", open }) => (
  <g className={open ? "open" : ""}>
    <ellipse className="beam" cy="-85" rx="60" ry="85" fill="url(#halo)" />
    {open && (
      <g className="pop-out">
        <path d="m-22-95 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" fill="#ffe380" />
        <rect x="6" y="-110" width="22" height="22" rx="4" fill="#3ec9a7" />
        <circle cx="0" cy="-126" r="6" fill="#ff7aa2" />
      </g>
    )}
    <rect x="-45" y="-70" width="90" height="70" rx="5" fill={c} />
    <rect x="-8" y="-70" width="16" height="70" fill="url(#gold)" />
    <g className="lid">
      <rect x="-52" y="-86" width="104" height="22" rx="5" fill={c} />
      <rect x="-9" y="-86" width="18" height="22" fill="url(#gold)" />
      <path d="M0-86C-50-125-55-80 0-86C55-80 50-125 0-86Z" fill="none" stroke="url(#gold)" strokeWidth="9" />
    </g>
  </g>
));

const Teddy = memo(() => (
  <g fill="#b9783f">
    <circle cx="-22" cy="-92" r="13" /><circle cx="22" cy="-92" r="13" />
    <ellipse cy="-30" rx="34" ry="38" /><circle cy="-72" r="29" />
    <ellipse cx="-27" cy="-4" rx="18" ry="14" /><ellipse cx="27" cy="-4" rx="18" ry="14" />
    <ellipse className="arm" cx="38" cy="-45" rx="11" ry="23" transform="rotate(35 38 -45)" />
    <ellipse cx="-34" cy="-34" rx="11" ry="23" />
    <ellipse cy="-63" rx="15" ry="11" fill="#efcf9f" /><ellipse cy="-26" rx="19" ry="22" fill="#efcf9f" />
    <path d="M-12-78h1M12-78h1M-4-66h8" stroke="#32190c" strokeWidth="7" strokeLinecap="round" />
    <path d="m0-47-20-10v18zm0 0 20-10v18z" fill="#c8202f" />
  </g>
));

const Robot = memo(() => (
  <g>
    <path d="M0-92v-14" stroke="#cfd8e6" strokeWidth="4" /><circle className="twinkle" cy="-108" r="6" fill="#ffd978" />
    <rect x="-24" y="-92" width="48" height="34" rx="8" fill="#7fb7d9" />
    <circle cx="-10" cy="-76" r="6" fill="#fff" /><circle cx="10" cy="-76" r="6" fill="#fff" />
    <rect x="-30" y="-55" width="60" height="42" rx="7" fill="#4d8fba" /><circle cy="-34" r="9" fill="#e7343f" />
    <path d="M-30-48-44-22M30-48 44-22M-14-13V0M14-13V0" stroke="#cfd8e6" strokeWidth="9" strokeLinecap="round" />
  </g>
));

const Extras = memo(() => (
  <g>
    {[["#e7343f", 0, 0, "T"], ["#2f9e5b", 34, 0, "O"], ["#e9a53b", 17, -32, "Y"]].map(([c, x, y, l]) => (
      <g key={l} transform={`translate(${x} ${y})`}>
        <rect x="-16" y="-32" width="32" height="32" rx="4" fill={c} />
        <text y="-9" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">{l}</text>
      </g>
    ))}
    <path d="M72 0V-55a14 14 0 0128 0" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
    <path d="M72 0V-55a14 14 0 0128 0" fill="none" stroke="#d7263d" strokeWidth="10" strokeDasharray="9 9" />
  </g>
));

const TRACK = "M-200 545C100 480 300 600 520 555S850 500 1200 550";
const Train = memo(({ onTap, active }) => (
  <g>
    <path d={TRACK} fill="none" stroke="#6c4a35" strokeWidth="7" strokeDasharray="3 9" />
    <g transform={calm() || !active ? "translate(400 560)" : undefined}>
      {!calm() && active && <animateMotion dur="20s" repeatCount="indefinite" rotate="auto" path={TRACK} />}
      <Tap label="Toy train" onTap={onTap} className="train">
        {[["#2f9e5b", -100], ["#e9a53b", -55]].map(([c, x]) => <rect key={x} x={x} y="-30" width="40" height="24" rx="4" fill={c} />)}
        <path d="M-8-44h24v14h26v24H-8z" fill="#d7263d" /><path d="M24-30v-18h12v18" fill="#241b2f" />
        <circle className="puff" cx="30" cy="-58" r="9" fill="#fff" />
        {[-90, -70, -45, -25, 2, 28].map((x) => <circle key={x} cx={x} cy="-4" r="8" fill="#241b2f" stroke="#e9bd5b" strokeWidth="3" />)}
      </Tap>
    </g>
  </g>
));

const Santa = memo(({ x, y, w }) => {
  const [ok, setOk] = useState(true);
  if (ok) {
    return <image className="bob" href="/festive/santa.webp" x={x} y={y} width={w} height={w * 1.4} onError={() => setOk(false)} />;
  }
  return (
    <g className="bob" transform={`translate(${x + w / 2} ${y + w * 1.18}) scale(${w / 140})`}>
      <rect x="-28" y="-12" width="22" height="14" rx="6" fill="#231815" />
      <rect x="6" y="-12" width="22" height="14" rx="6" fill="#231815" />
      <ellipse cx="0" cy="-58" rx="44" ry="50" fill="#c8202f" />
      <rect x="-44" y="-62" width="88" height="12" rx="4" fill="#231815" />
      <rect x="-12" y="-64" width="24" height="16" rx="3" fill="#e9bd5b" />
      <rect x="-6" y="-102" width="12" height="90" fill="#fff" />
      <g className="arm" style={{ transformOrigin: "36px -88px", animation: "wave 1.8s ease-in-out infinite" }}>
        <rect x="34" y="-126" width="20" height="44" rx="10" fill="#c8202f" />
        <circle cx="44" cy="-130" r="10" fill="#ffdfc4" />
      </g>
      <rect x="-54" y="-92" width="20" height="42" rx="10" fill="#c8202f" transform="rotate(14 -44 -70)" />
      <circle cx="0" cy="-118" r="24" fill="#ffdfc4" />
      <path d="M-24-112Q0-62 24-112Q12-104 0-108Q-12-104-24-112Z" fill="#fff" />
      <circle cx="-8" cy="-124" r="3" fill="#231815" />
      <circle cx="8" cy="-124" r="3" fill="#231815" />
      <circle cx="0" cy="-117" r="4" fill="#f08080" />
      <path d="M-24-130Q0-175 34-142Q14-138 24-130Z" fill="#c8202f" />
      <rect x="-26" y="-134" width="52" height="10" rx="5" fill="#fff" />
      <circle cx="34" cy="-140" r="8" fill="#fff" />
    </g>
  );
});

/* ---------- lazy-mounted scene wrapper ---------- */
const LazyScene = memo(function LazyScene({ type, mobile, ny, onEnter, isVisible }) {
  const [msg, setMsg] = useState("");
  const [open, setOpen] = useState(false);
  const [lit, setLit] = useState(false);
  const cx = mobile ? 500 : 620;
  const at = (d, m, y, s = 1) => `translate(${mobile ? m : d} ${y}) scale(${mobile ? s * 0.7 : s})`;
  const say = (t) => () => setMsg(t);

  if (!isVisible) {
    return <div className="art skeleton" aria-hidden="true" />;
  }

  return (
    <>
      <svg className="art" viewBox={mobile ? "330 -160 340 760" : "0 0 1000 600"} preserveAspectRatio="xMidYMax slice">
        {type === "work" ? (
          <g className="mid">
            <path d="M-300-400h1600v1100h-1600z" fill="#4b2118" />
            {[180, 300, 420].map((y) => (
              <g key={y}>
                <rect x="-100" y={y} width="1200" height="12" fill="#a8683a" />
                {[100, 320, 540, 760].map((x, i) => (
                  <g key={x} transform={`translate(${x} ${y}) scale(.65)`}>
                    {[<Teddy />, <Gift c="#2f8a57" />, <Robot />, <Gift />][(i + y / 60) % 4]}
                  </g>
                ))}
              </g>
            ))}
            {[250, 750].map((x) => <ellipse key={x} className="glow" cx={x} cy="110" rx="150" ry="130" fill="url(#halo)" />)}
            <path d="M-300 530h1600v200h-1600z" fill="#7a4526" />
          </g>
        ) : (
          <>
            <g className="back">
              <circle cx={mobile ? 615 : 850} cy={mobile ? -110 : 90} r="38" fill="#fff3cf" />
              {Array.from({ length: 28 }, (_, i) => (
                <circle key={i} className="twinkle" style={{ animationDelay: `${(i % 9) / 3}s` }} cx={(i * 197) % 1080 - 40} cy={(i * 113) % 400 - 120} r={(i % 3) * 0.6 + 0.9} fill="#fff" />
              ))}
              <path d="M-200 430 80 230 260 380 470 200 700 390 860 250 1200 440V600H-200Z" fill="#3c5688" />
              <path d="m80 230 45 38-35-8-25 17-30-5zm390-30 55 46-42-10-25 18-33-6zm390 50 48 39-38-9-23 14-30-4z" fill="#dce9ff" />
            </g>
            <g className="mid">
              <path d="M-200 450Q150 380 500 450T1200 420V700H-200Z" fill="#b9d2f2" />
              {[40, 140, 310, 760, 920].map((x, i) => <Pine key={x} x={x} y={430} s={0.8 + (i % 2) * 0.4} />)}
              {[[200, "#c43b43"], [370, "#2f7d62"], [690, "#d08a35"], [840, "#7750a0"]].map(([x, c]) => <House key={x} x={x} y={455} c={c} />)}
              <path d="M-200 500Q250 450 550 505T1200 490V900H-200Z" fill="#eaf4ff" />
              {type === "village" && [120, 420, 660, 930].map((x) => (
                <g key={x}>
                  <path d={`M${x} 520v-100`} stroke="#27233a" strokeWidth="7" />
                  <circle className="glow" cx={x} cy="415" r="45" fill="url(#halo)" />
                  <circle cx={x} cy="415" r="9" fill="#ffe6a3" />
                </g>
              ))}
            </g>
          </>
        )}
        <g className="front">
          {type === "home" && !ny && (
            <g transform={`translate(${cx} 510) scale(${mobile ? 0.72 : 1})`}>
              <Tap label="Light up the Christmas tree" onTap={() => { setLit(true); setMsg("Ho ho ho! The tree is glowing for you."); }}>
                <Tree lit={lit} />
              </Tap>
            </g>
          )}
          {type === "home" && !mobile && <Santa x={830} y={345} w={135} />}
          {type === "home" && mobile && <Santa x={565} y={390} w={82} />}
          <Train onTap={say("All aboard! Explore toys")} active={isVisible} />
          <g transform={at(440, 390, 575, type === "home" ? 1 : 1.3)}>
            <Tap label="Open the gift box" onTap={() => { setOpen(true); setMsg("Surprise! Discover toys"); }}>
              <Gift open={open} />
            </Tap>
          </g>
          <g transform={at(765, 600, 575)}>
            <Tap label="Say hello to Teddy" className="teddy" onTap={say("Teddy says hello!")}>
              <Teddy />
            </Tap>
          </g>
          <g transform={at(890, 650, 560)}><Robot /></g>
          <g transform={at(290, 470, 585)}><Extras /></g>
          <Pine x={mobile ? 320 : 30} y={590} s={1.6} c="#0d302d" />
          <Pine x={mobile ? 690 : 985} y={590} s={1.5} c="#0d302d" />
        </g>
      </svg>
      {msg && (
        <p className="toast" role="status">
          {msg}{" "}
          <button onClick={onEnter}>
            {msg.includes("Discover") ? "Discover Toys" : msg.includes("Explore") ? "Explore Toys" : "Visit the store"}
          </button>
        </p>
      )}
    </>
  );
});

/* ---------- experience ---------- */
function Experience({ theme, onDone, onSwitchTheme }) {
  const ny = theme.name === "newyear";
  const [intro, setIntro] = useState(() => !seen() && !calm());
  const [leaving, setLeaving] = useState(false);
  const [mobile, setMobile] = useState(() => innerWidth < 700);
  const [activeScene, setActiveScene] = useState(0);
  const [mounted, setMounted] = useState(() => new Set([0])); // Lazy mount only Scene 0 first
  const root = useRef(null);
  const mainRef = useRef(null);
  const rafMove = useRef(0);
  const timer = useRef(0);

  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const size = () => setMobile(innerWidth < 700);
    const hide = () => root.current?.classList.toggle("paused", document.hidden);
    addEventListener("resize", size);
    document.addEventListener("visibilitychange", hide);
    const fw = ny && setInterval(() => burst(Math.random() * innerWidth, 60 + Math.random() * innerHeight * 0.28, 22, 110), 1600);
    return () => {
      document.body.style.overflow = old;
      removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", hide);
      cancelAnimationFrame(rafMove.current);
      clearInterval(fw);
      clearTimeout(timer.current);
    };
  }, [ny]);

  // Lazy mount scenes via IntersectionObserver
  useEffect(() => {
    const container = mainRef.current;
    if (!container) return;
    const sections = container.querySelectorAll("section");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.dataset.idx);
          if (entry.isIntersecting) {
            setActiveScene(idx);
            setMounted((prev) => (prev.has(idx) ? prev : new Set(prev).add(idx)));
          }
        });
      },
      { root: container, threshold: 0.25 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!intro) return markSeen();
    const t = setTimeout(() => setIntro(false), 4800);
    return () => clearTimeout(t);
  }, [intro]);

  const enter = useCallback(() => {
    if (leaving) return;
    markSeen();
    if (calm()) return onDone();
    setLeaving(true);
    burst(innerWidth / 2, innerHeight / 2, 42, 340);
    timer.current = setTimeout(onDone, 750);
  }, [leaving, onDone]);

  // Throttled rAF parallax (no DOM spam on mouse move)
  const move = useCallback((e) => {
    if (e.pointerType !== "mouse" || rafMove.current) return;
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    rafMove.current = requestAnimationFrame(() => {
      root.current?.style.setProperty("--px", x);
      root.current?.style.setProperty("--py", y);
      rafMove.current = 0;
    });
  }, []);

  const scrollToScene = (idx) => {
    setMounted((prev) => (prev.has(idx) ? prev : new Set(prev).add(idx)));
    const target = mainRef.current?.querySelector(`section[data-idx="${idx}"]`);
    target?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" });
  };

  const scenes = [
    ["home", ny ? `Welcome ${theme.year}` : "Merry Christmas", ny ? "A New Year of Play" : "Welcome to ToysHub", "Enter ToysHub"],
    ["work", ny ? "New Year, new favourites" : "Every Gift Has a Story", "Tap the big box and see what is inside.", "Enter ToysHub"],
    ["village", "Your Toy Adventure Awaits", "Tap the train, say hello to Teddy.", "Enter the Toy World"],
  ];

  const snowCount = mobile ? 14 : 26;

  return (
    <div ref={root} className={`th ${ny ? "ny" : ""}`} onPointerMove={move} role="dialog" aria-label="Festive welcome to ToysHub">
      <nav className="dots" aria-label="Scene navigation">
        {["Wonderland", "Workshop", "Village"].map((label, i) => (
          <button
            key={label}
            title={label}
            aria-label={label}
            className={activeScene === i ? "active" : ""}
            onClick={() => scrollToScene(i)}
          />
        ))}
      </nav>

      <button className="skip" onClick={enter}>Skip to store</button>

      {import.meta.env?.DEV && (
        <div className="dev-pill">
          <button onClick={() => onSwitchTheme({ name: "christmas", year: theme.year })}>Xmas</button>
          <button onClick={() => onSwitchTheme({ name: "newyear", year: theme.year })}>2027</button>
          <button onClick={() => { sessionStorage.removeItem("th-intro"); setIntro(true); }}>Replay</button>
        </div>
      )}

      <main ref={mainRef}>
        {scenes.map(([type, h, sub, cta], i) => (
          <section key={type} data-idx={i} className={activeScene === i ? "is-active" : "is-idle"}>
            <LazyScene type={type} mobile={mobile} ny={ny && i === 0} onEnter={enter} isVisible={mounted.has(i)} />
            <header>
              <h1>{h}</h1>
              <h2>{sub}</h2>
              {i === 0 && <p>Step into a magical world of toys, gifts and surprises.</p>}
              <button className="cta" onClick={enter}>{cta}</button>
              {i === 0 && <button className="ghost" onClick={() => scrollToScene(1)}>Explore the Magic</button>}
            </header>
          </section>
        ))}
      </main>

      <div className="snow" aria-hidden="true">
        {Array.from({ length: snowCount }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, width: 3 + (i % 3), height: 3 + (i % 3), animationDuration: `${8 + (i % 6)}s`, animationDelay: `-${i % 10}s` }} />
        ))}
      </div>

      {intro && (
        <div className="intro">
          <button className="skip" onClick={() => setIntro(false)}>Skip Intro</button>
          <svg viewBox="0 0 400 600">
            <g className="fly">
              <path d="M-200 0H0" stroke="#ffd978" strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
              <path d="M0-12q0 30 30 28h35l12-28-25 9H25ZM-5 24h80q14 0 14-12" fill="#b91f31" stroke="#e9bd5b" strokeWidth="4" />
              <circle cx="38" cy="-15" r="14" fill="#d7263d" /><circle cx="40" cy="-30" r="9" fill="#fff" />
              {[115, 170, 225].map((x) => (
                <path key={x} transform={`translate(${x} 0)`} d="M-20 0h30l8-16 12 4-10 8-5 14 6 16M-14 4l-10 22M4 4-2 26M20-16l-4-16M22-16l8-14" fill="none" stroke="#d9a066" strokeWidth="6" strokeLinecap="round" />
              ))}
            </g>
            <g className="reveal" transform="translate(200 420) scale(1.4)"><Gift open /></g>
            <text className="name" x="200" y="200" textAnchor="middle">ToysHub</text>
          </svg>
        </div>
      )}
      {leaving && <div className="flash" />}
    </div>
  );
}

class Safe extends React.Component {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.bad ? null : this.props.children; }
}

export default function App() {
  const [theme, setTheme] = useState(getTheme);
  const [open, setOpen] = useState(() => !!theme && location.pathname === "/");
  // Lazy-mount Store only after user enters it (or on non-festive dates)
  const [storeMounted, setStoreMounted] = useState(() => !open);

  const handleEnterStore = useCallback(() => {
    setStoreMounted(true);
    setOpen(false);
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <radialGradient id="halo"><stop stopColor="#ffd978" stopOpacity=".65" /><stop offset="1" stopColor="#ffd978" stopOpacity="0" /></radialGradient>
          <linearGradient id="leaf" x2="1" y2="1"><stop stopColor="#2c8c5b" /><stop offset="1" stopColor="#0b3f32" /></linearGradient>
          <radialGradient id="red" cx=".3" cy=".25"><stop stopColor="#ff6b6b" /><stop offset="1" stopColor="#a30f28" /></radialGradient>
          <linearGradient id="gold" x2="1" y2="1"><stop stopColor="#fff0b5" /><stop offset="1" stopColor="#c99532" /></linearGradient>
        </defs>
      </svg>

      {storeMounted && <Store theme={theme} />}

      {open && (
        <Safe onError={handleEnterStore}>
          <Experience theme={theme} onDone={handleEnterStore} onSwitchTheme={setTheme} />
        </Safe>
      )}
      {theme && !open && (
        <button className="th-back" onClick={() => setOpen(true)}>
          {theme.name === "newyear" ? "New Year Wonderland" : "Christmas Wonderland"}
        </button>
      )}
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Berkshire+Swash&family=Nunito:wght@500;800&display=swap');
.th{position:fixed;inset:0;z-index:99999;font-family:Nunito,system-ui,sans-serif;color:#fffaf0;--px:0;--py:0;contain:strict}
.th main{height:100%;overflow-y:auto;scroll-snap-type:y proximity}
.th section{position:relative;height:100%;overflow:hidden;scroll-snap-align:start;background:linear-gradient(#07122f,#294577);contain:layout paint}
.th section.is-idle *{animation-play-state:paused!important}
.th.ny section{background:linear-gradient(#03061a,#1d2458)}
.th .art{position:absolute;inset:0;width:100%;height:100%}
.th .skeleton{background:linear-gradient(#07122f,#1b3159)}
.th header{position:absolute;left:5%;top:14%;width:min(34%,460px);pointer-events:none;text-shadow:0 3px 18px #000a}
.th h1{font:400 clamp(44px,6vw,92px)/1.02 'Berkshire Swash',cursive;margin:0;color:#ffe3a0}
.th h2{font-size:clamp(18px,2vw,28px);margin:10px 0;color:#fff}
.th button,.th-back,.th .toast button{font:800 16px Nunito,system-ui,sans-serif;border-radius:99px;padding:13px 24px;cursor:pointer;border:2px solid #e9bd5b;background:#07122fcc;color:#fff;transition:transform .2s,background .2s}
.th button:hover{transform:translateY(-2px)}
.th header button{pointer-events:auto;margin:8px 10px 0 0}
.th button.cta,.th .toast button{background:#c4182f;box-shadow:0 0 24px #ffd97866}
.th button:focus-visible,.tap:focus-visible{outline:3px solid #fff;outline-offset:3px}
.th .skip{position:absolute;right:16px;top:16px;z-index:5;padding:9px 16px;font-size:14px}
.th .toast{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:max-content;max-width:92%;background:#07122fee;padding:10px 10px 10px 20px;border-radius:40px;margin:0;display:flex;gap:12px;align-items:center;border:1px solid #e9bd5b66}
.th-back{position:fixed;left:16px;bottom:16px;z-index:9999;background:#8f1224;padding:10px 18px;font-size:13px}
.dots{position:fixed;right:18px;top:50%;transform:translateY(-50%);z-index:6;display:flex;flex-direction:column;gap:12px}
.dots button{width:12px;height:12px;padding:0;border-radius:50%;border:2px solid #ffe3a0;background:transparent}
.dots button.active{background:#ffe3a0;transform:scale(1.25)}
.dev-pill{position:fixed;left:16px;bottom:16px;z-index:6;display:flex;gap:6px}
.dev-pill button{padding:6px 12px;font-size:11px;border-width:1px}
.back,.mid,.front{will-change:transform}
.back{transform:translate3d(calc(var(--px)*-8px),calc(var(--py)*-5px),0)}
.mid{transform:translate3d(calc(var(--px)*-16px),0,0)}
.front{transform:translate3d(calc(var(--px)*-24px),0,0)}
.tap{cursor:pointer}.tap g,.lid,.arm,.orn{transform-box:fill-box;transform-origin:center bottom}
.tap .go{animation:pop .6s}.tap:hover .arm,.teddy .go .arm{animation:wave .5s 3}
.lit .orn{animation:pop .7s 2}.lit .twinkle{r:6px}
.lid{transition:translate .45s .2s,rotate .45s .2s}.open .lid{translate:35px -45px;rotate:22deg}
.pop-out{animation:popOut .6s cubic-bezier(.22,1,.36,1) both}
.beam{opacity:0;transition:opacity .5s .2s}.open .beam{opacity:1}
.twinkle{animation:tw 2.2s infinite alternate}.glow{animation:tw 3.2s infinite alternate}
.bob{animation:bob 3s ease-in-out infinite}.puff{animation:puff 1.6s infinite}.train .go{animation:pop .3s 4}
.snow{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.snow i{position:absolute;top:-10px;border-radius:50%;background:#fff;opacity:.75;will-change:transform;animation:fall linear infinite}
.ny .snow i{background:#f1d28a;border-radius:1px}
.th-bit{position:fixed;z-index:100000;width:7px;height:7px;border-radius:2px;pointer-events:none;will-change:transform,opacity;animation:bit .8s ease-out forwards}
.intro{position:absolute;inset:0;z-index:4;background:radial-gradient(circle at 50% 70%,#294577,#050c22 70%);animation:out .5s 4.3s forwards}
.intro svg{width:100%;height:100%}
.fly{animation:fly 2.4s ease-in-out both}
.reveal{opacity:0;animation:in .45s 2.2s forwards}
.reveal rect,.reveal .lid{animation:shake .22s 2.6s 3}
.reveal .lid{animation:lift .5s 3.4s both}.reveal .beam{animation:in .45s 3.5s both}
.name{font:54px 'Berkshire Swash',cursive;fill:#ffe3a0;opacity:0;animation:in .7s 3.6s forwards}
.flash{position:absolute;inset:0;z-index:9;background:radial-gradient(circle,#fff,#ffd978 45%,#c4182f);animation:in .7s forwards}
.paused *{animation-play-state:paused!important}
@keyframes pop{35%{scale:1.08 .93}65%{scale:.96 1.05}}
@keyframes popOut{from{opacity:0;translate:0 28px;scale:.4}to{opacity:1;translate:0 -18px;scale:1}}
@keyframes wave{50%{rotate:35deg}}
@keyframes tw{from{opacity:.4}to{opacity:1}}
@keyframes bob{50%{translate:0 -8px}}
@keyframes puff{from{opacity:.85}to{opacity:0;translate:-25px -30px}}
@keyframes fall{to{transform:translate3d(28px,105vh,0)}}
@keyframes bit{to{transform:translate3d(var(--x),var(--y),0) rotate(200deg);opacity:0}}
@keyframes fly{from{transform:translate(-280px,330px) scale(.6)}to{transform:translate(480px,80px) scale(1.1)}}
@keyframes shake{25%{translate:-5px 0}75%{translate:5px 0}}
@keyframes lift{to{translate:0 -70px}}
@keyframes in{to{opacity:1}}
@keyframes out{to{opacity:0;visibility:hidden}}
@media(max-width:699px){.th header{left:5%;right:5%;width:auto;top:9%;text-align:center}.th header p{margin:4px 0}.dots{right:8px}}
@media(prefers-reduced-motion:reduce){.th *{animation:none!important;transition:none!important;transform:none}.th .snow{display:none}}
`;