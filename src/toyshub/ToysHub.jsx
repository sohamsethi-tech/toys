import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Gift,
  Music,
  Camera,
  Dices,
  MessageCircle,
  ArrowUpRight,
  TrainFront,
  Heart,
  Zap,
  Radio,
} from 'lucide-react';
import { LINKS, HERO, SHOWCASES, SHOP_URL } from './config';
import {
  ADVENT_BOXES,
  BELL_ORNAMENTS,
  GIFT_FINDER_MOODS,
  SANTA_QUOTES,
  STOCKING_SPOTS,
  WHATSAPP_URL,
  WONDERS,
  emitSparkles,
} from './christmasData';
import SnowMagicCanvas from './SnowMagicCanvas';
import SnowDriftDivider from './SnowDriftDivider';
import RealChristmasTree from './RealChristmasTree';
import ChristmasHud from './ChristmasHud';
import ImportedToysPage from './ImportedToys';
import {
  isSoundOn,
  playBellNote,
  playGiftPop,
  playJingleCarol,
  playSantaChime,
  playSquish,
  playSwitchClick,
  playTrainWhistle,
  setSoundOn,
} from './festiveAudio';
import './toyshub.css';

const Photo = ({ src, focus, className = '', alt = '' }) => (
  <img
    src={src}
    alt={alt}
    className={className}
    style={{ objectPosition: focus }}
    loading="eager"
    onError={(e) => {
      e.currentTarget.hidden = true;
    }}
  />
);

const HERO_STICKERS = [
  { id: 'plush', emoji: '🧸', label: 'Soft Plush', msg: 'Extra squishy winter pals!' },
  { id: 'gadgets', emoji: '🎮', label: 'Kids Gadgets', msg: 'Lights, buttons & big smiles!' },
  { id: 'wrap', emoji: '🎀', label: 'Free Gift Wrap', msg: 'Every gift dressed with love!' },
  { id: 'budget', emoji: '💸', label: '₹99 Store', msg: 'Pocket-friendly stocking fillers!' },
  { id: 'route', emoji: '🚚', label: 'Free Wed Route', msg: 'Panipat route free delivery!' },
];

const TAG_PRESETS = [
  'Merry Christmas! 🎄',
  'With Love from Santa 🎅',
  'Unwrap Big Smiles ✨',
];

const WISH_CHIPS = [
  '🧸 Cozy Reindeer Plush',
  '🎮 Kids Gadget Surprise',
  '🎁 Custom Gift Hamper',
  '💸 ₹99 Stocking Pack',
];

const LIGHT_MODES = ['gold', 'candy', 'aurora', 'party'];

export default function ToysHub() {
  const root = useRef(null);
  const menu = useRef(null);
  const timersRef = useRef([]);

  const [isImportedPage, setIsImportedPage] = useState(() => window.location.hash === '#imported');
  const [soundEnabled, setSoundEnabled] = useState(() => isSoundOn());
  const [blizzard, setBlizzard] = useState(false);
  const [burstTick, setBurstTick] = useState(0);

  // Christmas Magic Meter (5 wonders)
  const [unlocked, setUnlocked] = useState([]);
  const [showRewardBanner, setShowRewardBanner] = useState(false);

  // Scene 1: Real Interactive Christmas Tree & Musical Bells
  const [lightMode, setLightMode] = useState('gold');
  const [treeShaking, setTreeShaking] = useState(false);
  const [activeBell, setActiveBell] = useState(null);
  const [carolPlaying, setCarolPlaying] = useState(false);

  // Scene 2: Hero Studio + Gift Finder
  const [cameraFlash, setCameraFlash] = useState(false);
  const [polaroidSaved, setPolaroidSaved] = useState(false);
  const [stickerNote, setStickerNote] = useState(null);
  const [finderIdx, setFinderIdx] = useState(0);
  const [spinning, setSpinning] = useState(false);

  // Scene 3: 5 Interactive Showcases
  const [squishCount, setSquishCount] = useState(0);
  const [isSquished, setIsSquished] = useState(false);
  const [squishPop, setSquishPop] = useState(null);

  const [gadgetModes, setGadgetModes] = useState({ lights: true, radar: false, turbo: false });
  const [santaQuoteIdx, setSantaQuoteIdx] = useState(0);
  const [santaHop, setSantaHop] = useState(false);

  const [activeStocking, setActiveStocking] = useState(1);

  const [pugAcc, setPugAcc] = useState('hat');
  const [pugWrapped, setPugWrapped] = useState(false);

  const [giftUnwrapped, setGiftUnwrapped] = useState(false);
  const [giftShaking, setGiftShaking] = useState(false);
  const [giftTag, setGiftTag] = useState(TAG_PRESETS[0]);
  const [giftName, setGiftName] = useState('');

  // Scene 4: Advent Gift Boxes & Toy Express
  const [openedBoxes, setOpenedBoxes] = useState(['01']);
  const [trainBoost, setTrainBoost] = useState(false);
  const [trainMsg, setTrainMsg] = useState('All aboard! Tap the train for a holiday whistle');

  // Footer Santa Wish
  const [wishText, setWishText] = useState('');
  const [wishSent, setWishSent] = useState('');

  const scheduleTimer = useCallback((fn, ms) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const updatePage = () => setIsImportedPage(window.location.hash === '#imported');
    window.addEventListener('hashchange', updatePage);
    return () => window.removeEventListener('hashchange', updatePage);
  }, []);

  useEffect(() => {
    if (isImportedPage || !root.current) {
      if (isImportedPage) window.scrollTo(0, 0);
      return;
    }

    const io = new IntersectionObserver(
      (list) =>
        list.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.01, rootMargin: '220px 0px' }
    );
    root.current.querySelectorAll('.show').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isImportedPage]);

  const unlockWonder = useCallback(
    (id) => {
      setUnlocked((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        if (next.length === WONDERS.length) {
          setShowRewardBanner(true);
          setBurstTick((t) => t + 1);
          setBlizzard(true);
          playJingleCarol();
          scheduleTimer(() => setBlizzard(false), 4500);
        }
        return next;
      });
    },
    [scheduleTimer]
  );

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setSoundOn(next);
  };

  const handleCycleLightMode = () => {
    setLightMode((curr) => LIGHT_MODES[(LIGHT_MODES.indexOf(curr) + 1) % LIGHT_MODES.length]);
    playBellNote(4);
    unlockWonder('lights');
  };

  const handleSetLightMode = (mode) => {
    setLightMode(mode);
    playBellNote(mode.length);
    unlockWonder('lights');
  };

  const handleShakeTree = (e) => {
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 26);
    }
    setTreeShaking(true);
    setBlizzard(true);
    playGiftPop();
    unlockWonder('lights');
    scheduleTimer(() => setTreeShaking(false), 620);
    scheduleTimer(() => setBlizzard(false), 3200);
  };

  const tapBell = (idx, e) => {
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 14);
    }
    setActiveBell(idx);
    playBellNote(idx);
    unlockWonder('bells');
    scheduleTimer(() => setActiveBell((curr) => (curr === idx ? null : curr)), 420);
  };

  const handlePlayCarol = (e) => {
    if (carolPlaying) return;
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top, 26);
    }
    setCarolPlaying(true);
    playJingleCarol();
    unlockWonder('bells');
    const seq = [
      [2, 0],
      [2, 190],
      [2, 380],
      [2, 740],
      [2, 930],
      [2, 1120],
      [2, 1480],
      [4, 1670],
      [0, 1860],
      [1, 2080],
      [2, 2260],
    ];
    seq.forEach(([bellIdx, delay]) => {
      scheduleTimer(() => setActiveBell(bellIdx), delay);
    });
    scheduleTimer(() => {
      setActiveBell(null);
      setCarolPlaying(false);
    }, 2800);
  };

  const moveParallax = (e) => {
    if (e.pointerType !== 'mouse') return;
    e.currentTarget.style.setProperty('--x', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--y', (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };

  const snapHeroCamera = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 26);
    playSantaChime();
    setCameraFlash(true);
    setPolaroidSaved(true);
    scheduleTimer(() => setCameraFlash(false), 380);
  };

  const tapHeroSticker = (s, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 16);
    playBellNote(HERO_STICKERS.indexOf(s) + 1);
    setStickerNote({ id: s.id, text: `${s.emoji} ${s.msg}` });
  };

  const spinGiftWheel = (e) => {
    if (spinning) return;
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top, 20);
    setSpinning(true);
    playSwitchClick();
    let step = 0;
    const total = 8;
    const tick = () => {
      step += 1;
      setFinderIdx((prev) => (prev + 1) % GIFT_FINDER_MOODS.length);
      playBellNote(step % 6);
      if (step < total) {
        scheduleTimer(tick, 90 + step * 25);
      } else {
        setSpinning(false);
        playGiftPop();
      }
    };
    scheduleTimer(tick, 80);
  };

  const handleSquishReindeer = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width * 0.5, r.top + r.height * 0.42, 20);
    playSquish();
    unlockWonder('reindeer');
    setIsSquished(true);
    setSquishCount((c) => {
      const next = c + 1;
      const words = ['Squish! ✨', 'So Soft! 🦌', 'Boing! ❤️', 'Rudolph Glows! 🔴'];
      setSquishPop({ id: next, label: words[next % words.length] });
      return next;
    });
    scheduleTimer(() => setIsSquished(false), 360);
  };

  const handleSantaTap = (e) => {
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + 10, 22);
    }
    playSantaChime();
    unlockWonder('santa');
    setSantaHop(true);
    setSantaQuoteIdx((i) => (i + 1) % SANTA_QUOTES.length);
    scheduleTimer(() => setSantaHop(false), 500);
  };

  const toggleGadgetSwitch = (key, e) => {
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 12);
    }
    playSwitchClick();
    unlockWonder('santa');
    setGadgetModes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleUnwrapShowcaseGift = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 32);
    setGiftShaking(true);
    playGiftPop();
    unlockWonder('giftbox');
    scheduleTimer(() => {
      setGiftShaking(false);
      setGiftUnwrapped((u) => !u);
    }, 340);
  };

  const toggleAdventBox = (day, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 22);
    playGiftPop();
    setOpenedBoxes((prev) => (prev.includes(day) ? prev : [...prev, day]));
  };

  const handleTrainTap = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top, 24);
    playTrainWhistle();
    setTrainBoost(true);
    setTrainMsg('Choo-choo! Express delivery to Panipat! 🚂✨');
    scheduleTimer(() => {
      setTrainBoost(false);
      setTrainMsg('All aboard! Tap the train for a holiday whistle');
    }, 2600);
  };

  const sendWish = (e) => {
    e.preventDefault();
    const cleaned = wishText.trim() || WISH_CHIPS[0];
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top, 26);
    playGiftPop();
    setWishSent(`Wish dispatched to Santa & ToysHub Elves: "${cleaned}" 🎄`);
  };

  const closeMenu = () => menu.current?.close();

  if (isImportedPage) {
    return (
      <>
        <SnowMagicCanvas blizzard={blizzard} burstTick={burstTick} />
        <ImportedToysPage soundEnabled={soundEnabled} onToggleSound={toggleSound} />
      </>
    );
  }

  const activeMood = GIFT_FINDER_MOODS[finderIdx];
  const activeStockingData = STOCKING_SPOTS.find((s) => s.id === activeStocking) || STOCKING_SPOTS[0];
  const squishyShowcase = SHOWCASES.find((s) => s.key === 'squishy');
  const gadgetsShowcase = SHOWCASES.find((s) => s.key === 'gadgets');
  const importedShowcase = SHOWCASES.find((s) => s.key === 'imported');
  const lunchShowcase = SHOWCASES.find((s) => s.key === 'lunch');
  const giftsShowcase = SHOWCASES.find((s) => s.key === 'gifts');

  return (
    <div className="th" ref={root}>
      <SnowMagicCanvas blizzard={blizzard} burstTick={burstTick} />

      <ChristmasHud
        soundOn={soundEnabled}
        onToggleSound={toggleSound}
        blizzard={blizzard}
        onToggleBlizzard={() => setBlizzard((b) => !b)}
        unlocked={unlocked}
        onOpenMenu={() => menu.current?.showModal()}
        showRewardBanner={showRewardBanner}
        onDismissReward={() => setShowRewardBanner(false)}
      />

      {/* ===================================================
          SCENE 1: REAL INTERACTIVE CHRISTMAS TREE STUDIO
      ==================================================== */}
      <section className="christmas-tree-hero" id="christmas">
        <RealChristmasTree
          lightMode={lightMode}
          onCycleLightMode={handleCycleLightMode}
          onSetLightMode={handleSetLightMode}
          onShakeTree={handleShakeTree}
          treeShaking={treeShaking}
          activeBell={activeBell}
          carolPlaying={carolPlaying}
          onTapBell={tapBell}
          onPlayCarol={handlePlayCarol}
          onUnlockWonder={unlockWonder}
        />

        {/* Musical Bell Xylophone Bar */}
        <div className="bell-garland-bar" style={{ marginTop: '1.4rem' }}>
          <div className="bell-garland-label">
            <Music size={15} />
            <span>Tap ornaments to play:</span>
          </div>
          <div className="bell-ornaments">
            {BELL_ORNAMENTS.map((b, idx) => (
              <button
                key={b.note}
                type="button"
                className={`bell-ornament${activeBell === idx ? ' ringing' : ''}`}
                style={{ '--bell': b.color }}
                onClick={(e) => tapBell(idx, e)}
                aria-label={`Play Christmas bell note ${b.note}`}
              >
                <span>{b.label}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className={`carol-btn${carolPlaying ? ' playing' : ''}`}
            onClick={handlePlayCarol}
          >
            🎵 {carolPlaying ? 'Playing Jingle Bells…' : 'Play Carol'}
          </button>
          <a className="christmas-enter" href="#home" onClick={() => playSwitchClick()}>
            <span>Explore Full Store</span>
            <b aria-hidden="true">↓</b>
          </a>
        </div>
      </section>

      {/* ===================================================
          SCENE 2: INTERACTIVE HERO + SANTA'S GIFT FINDER
      ==================================================== */}
      <header className="hero" id="home" onPointerMove={moveParallax}>
        <div className="fill media">
          <Photo src={HERO.img} focus={HERO.focus} />
          {cameraFlash && <div className="camera-flash-overlay" aria-hidden="true" />}
        </div>

        {/* Interactive Floating Toy Stickers */}
        <div className="hero-stickers" aria-label="Interactive toy highlights">
          {HERO_STICKERS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`hero-sticker${stickerNote?.id === s.id ? ' active' : ''}`}
              onClick={(e) => tapHeroSticker(s, e)}
            >
              <span>{s.emoji}</span>
              <b>{s.label}</b>
            </button>
          ))}
        </div>

        {stickerNote && (
          <div className="sticker-toast" role="status">
            {stickerNote.text}
          </div>
        )}

        <div className="copy">
          <div className="hero-snapshot-row">
            <button type="button" className="camera-snap-btn" onClick={snapHeroCamera}>
              <Camera size={16} />
              <span>{polaroidSaved ? 'Snap Again! 📸' : 'Snap Holiday Photo'}</span>
            </button>
            {polaroidSaved && (
              <span className="polaroid-badge">✨ Captured at ToysHub Studio!</span>
            )}
          </div>

          <h1>TOYSHUB</h1>
          <p>A world of toys, wrapped in Christmas magic &amp; made for play.</p>
          <div className="hero-actions">
            <a className="btn yellow" href={SHOP_URL}>
              Explore Toys ↗
            </a>
            <a className="btn frost" href="#gift-finder" onClick={() => playSwitchClick()}>
              Spin Gift Finder 🎲
            </a>
            <a className="scroll" href="#showcases">
              Scroll ↓
            </a>
          </div>
        </div>
      </header>

      {/* Santa's Interactive Gift Finder */}
      <SnowDriftDivider fill="#fcf6ea" />
      <section className="gift-finder-band" id="gift-finder" aria-label="Santa's Gift Finder">
        <div className="gf-container">
          <div className="gf-left">
            <span className="gf-kicker">🎅 Santa&apos;s Gift-O-Meter</span>
            <h2>Find the Perfect Christmas Surprise</h2>
            <p>Pick a mood or spin the holiday wheel to match your kid&apos;s smile.</p>

            <div className="gf-moods" role="tablist" aria-label="Gift mood categories">
              {GIFT_FINDER_MOODS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={finderIdx === idx}
                  className={`gf-mood-btn${finderIdx === idx ? ' active' : ''}`}
                  onClick={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    emitSparkles(r.left + r.width / 2, r.top, 12);
                    playBellNote(idx);
                    setFinderIdx(idx);
                  }}
                >
                  <span>{m.emoji}</span> {m.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`gf-spin-btn${spinning ? ' spinning' : ''}`}
              onClick={spinGiftWheel}
            >
              <Dices size={18} />
              <span>{spinning ? 'Spinning Santa’s Wheel…' : 'Surprise Me! Spin Wheel'}</span>
            </button>
          </div>

          <article className={`gf-card${spinning ? ' is-spinning' : ''}`}>
            <div className="gf-card-photo">
              <img src={activeMood.img} alt={activeMood.pick} />
              <span className="gf-card-badge">{activeMood.badge}</span>
            </div>
            <div className="gf-card-body">
              <span className="gf-card-price">{activeMood.price}</span>
              <h3>{activeMood.pick}</h3>
              <p>{activeMood.why}</p>
              <div className="gf-card-actions">
                <a className="btn yellow" href={activeMood.href}>
                  Explore Pick ↗
                </a>
                <a
                  className="gf-wa-btn"
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                    `Hi ToysHub! Santa's Gift Finder recommended "${activeMood.pick}". Please share options!`
                  )}`}
                >
                  <MessageCircle size={16} /> Ask Elves
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Menu Dialog */}
      <dialog ref={menu} className="menu" aria-label="Menu">
        <button type="button" onClick={closeMenu}>
          Close ✕
        </button>
        <nav>
          <a href="#christmas" onClick={closeMenu}>
            🎄 Real Christmas Tree
          </a>
          <a href="#home" onClick={closeMenu}>
            📸 ToysHub Studio
          </a>
          <a href="#gift-finder" onClick={closeMenu}>
            🎅 Gift Finder
          </a>
          <a href="#showcases" onClick={closeMenu}>
            🦌 Interactive Showcases
          </a>
          <a href="#advent" onClick={closeMenu}>
            🎁 Mystery Advent Boxes
          </a>
          <a href="#imported" onClick={closeMenu}>
            🧦 Imported Stockings
          </a>
          <a href={LINKS.store}>🛍️ Visit ToysHub Store ↗</a>
        </nav>
      </dialog>

      {/* ===================================================
          SCENE 3: 5 HANDS-ON INTERACTIVE SHOWCASES
      ==================================================== */}
      <main id="showcases">
        {/* 01 · SQUISHY TOYS — SQUEEZE RUDOLPH PHYSICS */}
        <article className="show v0 is-festive-squish" style={{ '--c': '#9e1c26' }}>
          <div
            className={`media interactive-stage${isSquished ? ' is-squished' : ''}`}
            onClick={handleSquishReindeer}
            role="button"
            tabIndex={0}
            aria-label="Squeeze the squishy reindeer toy"
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), handleSquishReindeer(e))}
          >
            <div className="square-photo-frame">
              <Photo src={squishyShowcase.img} focus="50% 45%" alt="Squishy reindeer plush toy" />
              <span className={`rudolph-nose${squishCount > 0 ? ' lit' : ''}`} aria-hidden="true" />
            </div>
            {squishPop && (
              <span key={squishPop.id} className="squish-pop-bubble">
                {squishPop.label}
              </span>
            )}
            <span className="stage-tap-pill">
              <Heart size={14} /> Tap to Squeeze Rudolph!
            </span>
          </div>

          <div className="info">
            <span className="num">01</span>
            <span className="showcase-tag">Interactive Squeeze Toy</span>
            <h2>{squishyShowcase.title}</h2>
            <span>{squishyShowcase.text}</span>

            <div className="showcase-controls">
              <button type="button" className="toy-action-btn" onClick={handleSquishReindeer}>
                🦌 Squeeze Reindeer ({squishCount})
              </button>
              <a className="go-link" href={LINKS.squishy}>
                Explore Toys <b>↗</b>
              </a>
            </div>
          </div>
        </article>

        {/* 02 · KIDS GADGETS — SANTA'S GADGET CONSOLE */}
        <article
          className={`show v1 is-festive-gadgets${gadgetModes.lights ? ' lights-on' : ''}${
            gadgetModes.turbo ? ' turbo-on' : ''
          }`}
          style={{ '--c': '#0d2b52' }}
        >
          <div className="media gadget-santa-media">
            <Photo src={gadgetsShowcase.img} focus={gadgetsShowcase.focus} alt="Festive kids gadgets & builds" />

            {gadgetModes.radar && <div className="elf-radar-ring" aria-hidden="true" />}

            {gadgetModes.lights && (
              <div className="gadget-neon-strip" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            )}

            <button
              type="button"
              className={`gadget-santa-greeting${santaHop ? ' hopping' : ''}`}
              onClick={handleSantaTap}
              aria-label="Tap Santa for a Christmas greeting"
            >
              <span>
                {SANTA_QUOTES[santaQuoteIdx]} <span className="santa-wave" aria-hidden="true">👋</span>
              </span>
              <img src="/images/santa-hello.jpg" alt="Smiling Santa Claus" />
            </button>
          </div>

          <div className="info">
            <span className="num">02</span>
            <span className="showcase-tag">Santa&apos;s Gadget Lab</span>
            <h2>{gadgetsShowcase.title}</h2>
            <span>{gadgetsShowcase.text}</span>

            <div className="console-switches" role="group" aria-label="Gadget lab mode switches">
              <button
                type="button"
                className={gadgetModes.lights ? 'on' : ''}
                onClick={(e) => toggleGadgetSwitch('lights', e)}
              >
                <Zap size={14} /> Festive Glow
              </button>
              <button
                type="button"
                className={gadgetModes.radar ? 'on' : ''}
                onClick={(e) => toggleGadgetSwitch('radar', e)}
              >
                <Radio size={14} /> Elf Radar
              </button>
              <button
                type="button"
                className={gadgetModes.turbo ? 'on' : ''}
                onClick={(e) => toggleGadgetSwitch('turbo', e)}
              >
                🎅 Turbo Ho-Ho
              </button>
            </div>

            <div className="showcase-controls">
              <button type="button" className="toy-action-btn" onClick={handleSantaTap}>
                🎅 Talk to Santa
              </button>
              <a className="go-link" href={LINKS.gadgets}>
                Explore Toys <b>↗</b>
              </a>
            </div>
          </div>
        </article>

        {/* 03 · IMPORTED ITEMS — 4 INTERACTIVE CHRISTMAS STOCKINGS */}
        <article className="show v2 is-festive-stockings" style={{ '--c': '#0c241c' }}>
          <div className="media stocking-stage">
            <Photo
              src="/images/christmas-stockings.jpg"
              focus={importedShowcase.focus}
              alt="Four red Christmas stockings hanging beside a Christmas tree"
            />
            {STOCKING_SPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                className={`stocking-pin${activeStocking === spot.id ? ' active' : ''}`}
                style={{ left: spot.x, top: spot.y }}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 16);
                  playBellNote(spot.id + 1);
                  setActiveStocking(spot.id);
                }}
                aria-label={`Peek inside ${spot.title}`}
              >
                <span>{spot.id}</span>
              </button>
            ))}

            <div className="stocking-peek-card" role="status">
              <span className="stocking-peek-tag">{activeStockingData.tag}</span>
              <strong>{activeStockingData.title}</strong>
              <p>{activeStockingData.desc}</p>
            </div>
          </div>

          <div className="info">
            <span className="num">03</span>
            <span className="showcase-tag">Tap Any Stocking Above To Peek Inside</span>
            <h2>{importedShowcase.title}</h2>
            <span>{importedShowcase.text}</span>

            <div className="showcase-controls">
              <a className="toy-action-btn gold-btn" href="#imported">
                🧦 Open Stockings Gallery →
              </a>
              <a className="go-link" href={SHOP_URL}>
                Explore Store <b>↗</b>
              </a>
            </div>
          </div>
        </article>

        {/* 04 · LUNCHBOXES & SIPPERS — PUG HOLIDAY DRESS-UP + GIFT WRAP */}
        <article className="show v0 is-festive-lunch" style={{ '--c': '#d99b00' }}>
          <div className="media pug-stage">
            <div className="pug-portrait-box">
              <Photo src={lunchShowcase.img} focus="50% 45%" alt="Cute pug wearing a cosy knitted winter sweater" />

              {pugAcc === 'hat' && (
                <svg className="pug-overlay pug-hat" viewBox="0 0 180 120" aria-hidden="true">
                  <path d="M35 88 Q75 10 148 52 Q125 65 130 88 Z" fill="#c9212f" />
                  <ellipse cx="148" cy="54" rx="14" ry="14" fill="#ffffff" />
                  <rect x="26" y="80" width="112" height="22" rx="11" fill="#ffffff" />
                </svg>
              )}
              {pugAcc === 'antlers' && (
                <svg className="pug-overlay pug-antlers" viewBox="0 0 220 110" aria-hidden="true">
                  <path d="M62 96 C55 56 30 42 22 18 M46 56 L22 50 M54 40 L68 20" stroke="#7c471f" strokeWidth="10" strokeLinecap="round" fill="none" />
                  <path d="M158 96 C165 56 190 42 198 18 M174 56 L198 50 M166 40 L152 20" stroke="#7c471f" strokeWidth="10" strokeLinecap="round" fill="none" />
                </svg>
              )}
              {pugAcc === 'shades' && (
                <svg className="pug-overlay pug-shades" viewBox="0 0 200 70" aria-hidden="true">
                  <rect x="20" y="16" width="66" height="36" rx="10" fill="#10111a" stroke="#ffd166" strokeWidth="4" />
                  <rect x="114" y="16" width="66" height="36" rx="10" fill="#10111a" stroke="#ffd166" strokeWidth="4" />
                  <line x1="86" y1="30" x2="114" y2="30" stroke="#ffd166" strokeWidth="5" />
                  <line x1="30" y1="26" x2="48" y2="42" stroke="#ffffff" strokeWidth="3" strokeOpacity="0.6" />
                  <line x1="124" y1="26" x2="142" y2="42" stroke="#ffffff" strokeWidth="3" strokeOpacity="0.6" />
                </svg>
              )}
            </div>

            {pugWrapped && (
              <div className="ribbon-wrap-overlay" aria-hidden="true">
                <div className="ribbon-v" />
                <div className="ribbon-h" />
                <div className="ribbon-bow">🎀 Free Gift Wrap!</div>
              </div>
            )}
          </div>

          <div className="info">
            <span className="num">04</span>
            <span className="showcase-tag">Dress Up &amp; Gift-Wrap Studio</span>
            <h2>{lunchShowcase.title}</h2>
            <span>{lunchShowcase.text}</span>

            <div className="console-switches dark-ink" role="group" aria-label="Festive pug dress-up controls">
              {[
                ['hat', '🎅 Santa Hat'],
                ['antlers', '🦌 Antlers'],
                ['shades', '😎 Cool Shades'],
                ['none', 'Clear'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={pugAcc === key ? 'on' : ''}
                  onClick={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    emitSparkles(r.left + r.width / 2, r.top, 12);
                    playBellNote(key.length);
                    setPugAcc(key);
                  }}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                className={pugWrapped ? 'on wrap-btn' : 'wrap-btn'}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  emitSparkles(r.left + r.width / 2, r.top, 20);
                  playGiftPop();
                  setPugWrapped((w) => !w);
                }}
              >
                🎀 {pugWrapped ? 'Unwrap Card' : 'Gift-Wrap It!'}
              </button>
            </div>

            <div className="showcase-controls">
              <a className="go-link" href={LINKS.lunch}>
                Explore Toys <b>↗</b>
              </a>
            </div>
          </div>
        </article>

        {/* 05 · GIFT COLLECTION — UNWRAP & CUSTOM GIFT TAG */}
        <article className="show v1 is-festive-gifts" style={{ '--c': '#8f1422' }}>
          <div className={`media gift-unwrap-stage${giftShaking ? ' shaking' : ''}`}>
            <Photo src={giftsShowcase.img} focus={giftsShowcase.focus} alt="Plush puppy inside a gift box" />

            <div className={`mystery-wrap-curtain${giftUnwrapped ? ' is-unwrapped' : ''}`} aria-hidden={giftUnwrapped}>
              <button
                type="button"
                className="mystery-wrap-hit"
                onClick={handleUnwrapShowcaseGift}
                tabIndex={giftUnwrapped ? -1 : 0}
                aria-label="Tap to shake and unwrap the Christmas gift box"
              >
                <span className="mystery-ribbon-v" aria-hidden="true" />
                <span className="mystery-ribbon-h" aria-hidden="true" />
                <span className="mystery-seal">
                  <Gift size={26} />
                  <strong>Tap to Unwrap</strong>
                  <small>Holiday Surprise Box</small>
                </span>
              </button>
            </div>

            <div className="live-gift-tag handwritten-card">
              <span>🎄 To: {giftName.trim() || 'Someone Special'}</span>
              <strong>{giftTag}</strong>
            </div>
          </div>

          <div className="info">
            <span className="num">05</span>
            <span className="showcase-tag">Custom Gift Tag Studio</span>
            <h2>{giftsShowcase.title}</h2>
            <span>{giftsShowcase.text}</span>

            <div className="gift-tag-studio">
              <div className="tag-preset-row">
                {TAG_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={giftTag === preset ? 'on' : ''}
                    onClick={() => {
                      playSwitchClick();
                      setGiftTag(preset);
                    }}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <input
                type="text"
                maxLength={24}
                value={giftName}
                onChange={(e) => setGiftName(e.target.value)}
                placeholder="Write a name for the gift tag…"
                aria-label="Recipient name for gift tag"
              />
            </div>

            <div className="showcase-controls">
              <button type="button" className="toy-action-btn" onClick={handleUnwrapShowcaseGift}>
                🎁 {giftUnwrapped ? 'Re-Wrap Surprise' : 'Shake & Unwrap'}
              </button>
              <a
                className="go-link"
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  `Hi ToysHub! I want a Christmas Gift Hamper for "${giftName.trim() || 'a special kid'}" with card note: "${giftTag}"`
                )}`}
              >
                Send Hamper Idea <b>↗</b>
              </a>
            </div>
          </div>
        </article>
      </main>

      {/* ===================================================
          SCENE 4: SANTA'S 6 MYSTERY ADVENT GIFT BOXES
      ==================================================== */}
      <SnowDriftDivider fill="#fcf6ea" />
      <section className="advent-section" id="advent" aria-label="Santa's Mystery Gift Boxes">
        <div className="advent-head">
          <span className="gf-kicker">🎁 Tap Each Wrapped Box To Open</span>
          <h2>Santa&apos;s Holiday Perks</h2>
          <p>Six Christmas surprises waiting inside the ToysHub Panipat workshop.</p>
        </div>

        <div className="advent-grid">
          {ADVENT_BOXES.map((box) => {
            const isOpen = openedBoxes.includes(box.day);
            return (
              <button
                key={box.day}
                type="button"
                className={`advent-box${isOpen ? ' is-open' : ''}`}
                style={{ '--box': box.color, '--ribbon': box.ribbon }}
                onClick={(e) => toggleAdventBox(box.day, e)}
                aria-expanded={isOpen}
              >
                <div className="advent-lid">
                  <span className="advent-day">Box {box.day}</span>
                  <span className="advent-bow">🎀</span>
                </div>
                <div className="advent-body">
                  <span className="advent-badge">{box.badge}</span>
                  <h3>{box.title}</h3>
                  <p>{box.text}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===================================================
          SCENE 5: FESTIVE COLLECTIONS STRIP
      ==================================================== */}
      <section id="collections">
        <div className="collections-head">
          <div>
            <span className="gf-kicker">✨ Holiday Spotlight</span>
            <h2>Collections</h2>
          </div>
          <a className="btn yellow" href={SHOP_URL}>
            Full Store Catalog ↗
          </a>
        </div>
        <div className="strip">
          {['gifts', 'squishy', 'gadgets'].map((k) => {
            const s = SHOWCASES.find((x) => x.key === k);
            return (
              <a key={k} className="collection-card" href={LINKS[k]} style={{ '--c': s.colour }}>
                <span className="media">
                  <Photo src={s.img} focus={s.focus} />
                  <span className="collection-shimmer" aria-hidden="true">🎄 Festive Pick</span>
                </span>
                <span className="collection-title">
                  <span>{s.title}</span>
                  <b>↗</b>
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Interactive Chugging Toy Express Train */}
      <section className="toy-express-band" aria-label="Interactive Christmas Toy Train">
        <div className="express-info">
          <TrainFront size={18} />
          <span>{trainMsg}</span>
        </div>
        <div className="express-track">
          <button
            type="button"
            className={`express-train${trainBoost ? ' boost' : ''}`}
            onClick={handleTrainTap}
            aria-label="Blow the Christmas toy train whistle"
          >
            <svg viewBox="0 0 260 80" className="express-svg">
              <rect x="8" y="30" width="52" height="32" rx="6" fill="#0f5c43" />
              <rect x="26" y="14" width="16" height="16" rx="3" fill="#ffd166" />
              <rect x="68" y="26" width="54" height="36" rx="6" fill="#d99b00" />
              <circle cx="95" cy="18" r="8" fill="#ff4d5a" />
              <rect x="130" y="22" width="58" height="40" rx="6" fill="#c9212f" />
              <path d="M188 32 h38 a10 10 0 0 1 10 10 v20 h-48 z" fill="#b51725" />
              <rect x="208" y="10" width="14" height="22" rx="3" fill="#18202c" />
              <circle className="steam-puff p1" cx="215" cy="4" r="6" fill="#ffffff" />
              <circle className="steam-puff p2" cx="204" cy="-2" r="8" fill="#ffe7a3" />
              {[24, 46, 82, 108, 146, 174, 212].map((cx) => (
                <circle key={cx} cx={cx} cy="66" r="9" fill="#18202c" stroke="#ffd166" strokeWidth="3" />
              ))}
            </svg>
          </button>
        </div>
      </section>

      {/* ===================================================
          FESTIVE FOOTER + SANTA WISH POSTCARD
      ==================================================== */}
      <footer className="festive-footer">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <span className="gf-kicker">🎄 Panipat, Haryana • Call 74191-74197</span>
            <a className="big" href={LINKS.store}>
              Visit ToysHub <ArrowUpRight className="inline-arrow" />
            </a>
            <div className="footer-links">
              <a href={LINKS.store}>Shop Toys ↗</a>
              <a href={`${WHATSAPP_URL}?text=${encodeURIComponent('Hi ToysHub! Merry Christmas!')}`}>
                WhatsApp Elves ↗
              </a>
              <a href="#christmas">Back to Christmas Tree ↑</a>
            </div>
          </div>

          <form className="santa-postcard" onSubmit={sendWish}>
            <h3>✉️ Send a Christmas Toy Wish</h3>
            <p>Pick a quick wish or type what you want under the tree:</p>
            <div className="wish-chips">
              {WISH_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className={wishText === chip ? 'active' : ''}
                  onClick={() => {
                    playSwitchClick();
                    setWishText(chip);
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>
            <div className="wish-input-row">
              <input
                type="text"
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="e.g. RC Stunt Car for Christmas…"
                aria-label="Write your Christmas toy wish"
              />
              <button type="submit" className="btn yellow">
                Send Wish ✨
              </button>
            </div>
            {wishSent && (
              <p className="wish-status" role="status">
                {wishSent}{' '}
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                    `Merry Christmas ToysHub! My toy wish: ${wishText.trim() || WISH_CHIPS[0]}`
                  )}`}
                >
                  Send to Store WhatsApp ↗
                </a>
              </p>
            )}
          </form>
        </div>
      </footer>
    </div>
  );
}
