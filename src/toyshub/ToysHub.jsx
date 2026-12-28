import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Gift, MessageCircle, Send } from 'lucide-react';
import { LINKS, SHOP_URL } from './config';
import { IMPORTED_SPOTS, WHATSAPP_URL } from './christmasData';
import { resolveToyAiIntent } from './toyAiBrain';
import NewYearIntro from './NewYearIntro';
import ImportedToysPage from './ImportedToys';
import './toyshub.css';

const HeroToy3D = lazy(() => import('./HeroToy3D'));
const CowToy3D = lazy(() => import('./CowToy3D'));
gsap.registerPlugin(ScrollTrigger);

const COLLECTIONS = [
  {
    num: '01',
    key: 'squishy',
    title: 'Squishy Toys',
    desc: 'Cloud-soft, slow-rise plushies made for everyday comfort and play.',
    img: '/images/squishy.jpg',
    href: LINKS.squishy,
  },
  {
    num: '02',
    key: 'gadgets',
    title: 'Kids Gadgets',
    desc: 'Thoughtfully picked cameras, lights and interactive tech toys.',
    img: '/images/gadgets.jpg',
    href: LINKS.gadgets,
  },
  {
    num: '03',
    key: 'imported',
    title: 'Imported Items',
    desc: 'Curated Korean stationery, bags and global finds you rarely see locally.',
    img: '/images/imported.jpg',
    href: '#imported',
  },
  {
    num: '04',
    key: 'gifts',
    title: 'Gift Hampers',
    desc: 'Tailored gift boxes with complimentary wrapping and handwritten notes.',
    img: '/images/gifts.jpg',
    href: LINKS.gifts,
  },
];

export default function ToysHub() {
  const rootRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isImportedPage, setIsImportedPage] = useState(() => window.location.hash === '#imported');
  const [showIntro, setShowIntro] = useState(() => window.location.hash !== '#imported');
  const [toyMode, setToyMode] = useState('orbit');
  const [toyTaps, setToyTaps] = useState(0);

  // Clean showcase interactions
  const [catSquish, setCatSquish] = useState(0);
  const [cowSquish, setCowSquish] = useState(0);
  const [activeSpot, setActiveSpot] = useState(1);
  const [unwrapped, setUnwrapped] = useState(false);

  // Clean single-line AI concierge
  const [aiQuery, setAiQuery] = useState('');
  const [aiReply, setAiReply] = useState('');
  const [aiGift, setAiGift] = useState(null);

  useEffect(() => {
    const onHash = () => setIsImportedPage(window.location.hash === '#imported');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (isImportedPage || !rootRef.current) {
      if (isImportedPage) window.scrollTo(0, 0);
      return;
    }

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.from('.lux-hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        delay: showIntro ? 2.8 : 0.1,
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray('.lux-showcase-row').forEach((row) => {
        gsap.from(row, {
          y: 26,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [isImportedPage, showIntro]);

  const handleAiSubmit = (e) => {
    e.preventDefault();
    const raw = aiQuery.trim();
    if (!raw) return;
    setAiQuery('');
    const res = resolveToyAiIntent(raw);
    setAiReply(res.reply);
    setAiGift(res.gift || null);
    if (res.action === 'scroll' && res.arg) {
      document.querySelector(res.arg)?.scrollIntoView({ behavior: 'smooth' });
    } else if (res.action === 'replay') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setShowIntro(true);
    }
  };

  if (isImportedPage) {
    return <ImportedToysPage />;
  }

  const currentSpot = IMPORTED_SPOTS.find((s) => s.id === activeSpot) || IMPORTED_SPOTS[0];

  return (
    <div className="th lux-sky" ref={rootRef}>
      {showIntro && <NewYearIntro onComplete={() => setShowIntro(false)} />}

      {/* 1. CLEAN MINIMAL HEADER */}
      <header className="lux-nav">
        <div className="lux-nav-inner">
          <a className="lux-logo" href="#welcome">
            ToysHub
          </a>
          <nav className="lux-links" aria-label="Primary">
            <a href="#showcases">Collection</a>
            <a href="#concierge">Ask AI</a>
            <a href="#imported">Imported</a>
          </nav>
          <a className="lux-nav-btn" href={SHOP_URL}>
            Shop Toys <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      {/* 2. HERO CENTERPIECE (Procksy 3D) */}
      <section
        className="lux-hero lux-hero-full3d"
        id="welcome"
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return;
          pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
          pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
        }}
      >
        <Suspense fallback={null}>
          <HeroToy3D
            pointerRef={pointerRef}
            mode={toyMode}
            onTap={() => setToyTaps((c) => c + 1)}
          />
        </Suspense>

        <div className="lux-hero-grid lux-hero-overlay">
          <div className="lux-hero-copy">
            <span className="lux-eyebrow lux-hero-stagger">ToysHub Panipat · 2027</span>
            <h1 className="lux-hero-stagger">
              Play Begins
              <br />
              <em>Here.</em>
            </h1>
            <p className="lux-hero-stagger">
              Curated plushies, kids gadgets, and gift-wrapped surprises crafted for a bright New Year.
            </p>
            <div className="lux-hero-actions lux-hero-stagger">
              <a className="lux-cta-primary" href="#showcases">
                <span>Explore Collection</span>
                <ArrowRight size={16} />
              </a>
              <div className="lux-3d-modes" role="group" aria-label="3D toy animation mode">
                {[
                  ['orbit', 'Orbit'],
                  ['turbo', 'Turbo Spin'],
                  ['party', 'Bounce'],
                ].map(([m, label]) => (
                  <button
                    key={m}
                    type="button"
                    className={toyMode === m ? 'active' : ''}
                    onClick={() => setToyMode(m)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {toyTaps > 0 && <span className="lux-tap-echo">3D Boosts: {toyTaps} ✨</span>}
          </div>
        </div>
      </section>

      {/* 3. FOUR CRISP PRODUCT SHOWCASES */}
      <main className="lux-showcases" id="showcases">
        <div className="lux-section-head">
          <span className="lux-eyebrow">Curated Categories</span>
          <h2>Made for Everyday Wonder</h2>
        </div>

        <div className="lux-showcase-list">
          {COLLECTIONS.map((item, idx) => {
            const isSquish = item.key === 'squishy';
            const isImported = item.key === 'imported';
            const isGift = item.key === 'gifts';

            return (
              <article
                key={item.key}
                className={`lux-showcase-row${idx % 2 === 1 ? ' is-reversed' : ''}`}
              >
                <div className="lux-row-media">
                  {isSquish ? (
                    <div className="lux-photo-card lux-cow-card">
                      <Suspense fallback={<img src={item.img} alt={item.title} />}>
                        <CowToy3D
                          petType="cat"
                          squishSignal={catSquish}
                          onSquish={() => setCatSquish((c) => c + 1)}
                        />
                      </Suspense>
                    </div>
                  ) : isGift ? (
                    <div className="lux-photo-card lux-cow-card">
                      <Suspense fallback={<img src={item.img} alt={item.title} />}>
                        <CowToy3D
                          petType="cow"
                          squishSignal={cowSquish}
                          onSquish={() => setCowSquish((c) => c + 1)}
                        />
                      </Suspense>
                      <div className={`lux-gift-veil${unwrapped ? ' open' : ''}`}>
                        <button
                          type="button"
                          onClick={() => {
                            setUnwrapped(true);
                            setCowSquish((c) => c + 1);
                          }}
                          aria-label="Unwrap gift box to reveal 3D Cow"
                        >
                          <Gift size={20} />
                          <span>Tap to Unwrap Surprise</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="lux-photo-card">
                      <img src={item.img} alt={item.title} loading="eager" />
                      {isImported &&
                        IMPORTED_SPOTS.map((spot) => (
                          <button
                            key={spot.id}
                            type="button"
                            className={`lux-pin${activeSpot === spot.id ? ' active' : ''}`}
                            style={{ left: spot.x, top: spot.y }}
                            onClick={() => setActiveSpot(spot.id)}
                            aria-label={`Inspect ${spot.title}`}
                          >
                            {spot.id}
                          </button>
                        ))}
                    </div>
                  )}
                </div>

                <div className="lux-row-copy">
                  <span className="lux-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{isImported ? `${currentSpot.title} — ${currentSpot.desc}` : item.desc}</p>

                  <div className="lux-row-actions">
                    <a className="lux-cta-outline" href={item.href}>
                      {isImported ? 'Open Imported Gallery' : 'Explore Category'}{' '}
                      <ArrowUpRight size={15} />
                    </a>
                    {isSquish && (
                      <button
                        type="button"
                        className="lux-text-action"
                        onClick={() => setCatSquish((c) => c + 1)}
                      >
                        Pet &amp; Squish Kitty {catSquish > 0 ? `(${catSquish})` : ''}
                      </button>
                    )}
                    {isGift && (
                      <button
                        type="button"
                        className="lux-text-action"
                        onClick={() => {
                          setUnwrapped((u) => {
                            if (!u) setCowSquish((c) => c + 1);
                            return !u;
                          });
                        }}
                      >
                        {unwrapped ? 'Re-wrap Box' : 'Unwrap 3D Gift'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      {/* 4. AI ASSISTANT + STUDIO PHOTO (right after Gift Hampers) */}
      <section className="lux-concierge-section" id="concierge" aria-label="ToysHub AI Assistant">
        <div className="lux-concierge-grid">
          <div className="lux-concierge-photo">
            <img
              src="/images/toyshub-studio-hero.jpg"
              alt="ToysHub sunlit studio toy collection"
              loading="lazy"
            />
          </div>

          <div className="lux-concierge">
            <div>
              <span className="lux-eyebrow">ToysHub Assistant</span>
              <h2>Looking for the right toy?</h2>
              <p className="lux-concierge-sub">
                Tell me an age, budget, or toy style — I&apos;ll help you pick the best match in seconds.
              </p>
            </div>

            <form className="lux-ai-bar" onSubmit={handleAiSubmit}>
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Ask anything — e.g. 'how are you', 'under ₹99', 'gift for 5 year old'…"
                aria-label="Ask ToysHub AI"
              />
              <button type="submit" aria-label="Send">
                <Send size={16} />
              </button>
            </form>

            {aiReply && (
              <div className="lux-ai-reply" role="status">
                <p>{aiReply}</p>
                {aiGift && (
                  <a href={aiGift.href}>
                    View {aiGift.label} ({aiGift.price}) ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. MINIMAL FOOTER */}
      <footer className="lux-footer">
        <div className="lux-footer-inner">
          <div className="lux-footer-bar">
            <div className="lux-footer-brand">
              <strong>ToysHub</strong>
              <span>Panipat, Haryana · Call 74191-74197</span>
            </div>

            <div className="lux-footer-links">
              <a
                className="lux-wa-pill"
                href={`${WHATSAPP_URL}?text=${encodeURIComponent('Hi ToysHub! Happy New Year 2027!')}`}
              >
                <MessageCircle size={15} /> WhatsApp Store
              </a>
              <a href={SHOP_URL}>Full Catalog ↗</a>
              <button
                type="button"
                className="lux-replay"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setShowIntro(true);
                }}
              >
                Replay Intro
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
