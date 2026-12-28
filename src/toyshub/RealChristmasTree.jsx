import { useState } from 'react';
import {
  Snowflake,
  Music,
  Camera,
  Gift,
  Heart,
  Zap,
  Radio,
  TrainFront,
  MessageCircle,
  Dices,
  Trash2,
} from 'lucide-react';
import {
  BELL_ORNAMENTS,
  DECORATE_PALETTE,
  GIFT_FINDER_MOODS,
  LIGHT_PALETTES,
  SANTA_QUOTES,
  STOCKING_SPOTS,
  TREE_LEDS,
  TREE_TOY_ITEMS,
  WHATSAPP_URL,
  emitSparkles,
} from './christmasData';
import { LINKS, SHOP_URL } from './config';
import ChristmasCountdown from './ChristmasCountdown';
import {
  playBellNote,
  playGiftPop,
  playSantaChime,
  playSquish,
  playSwitchClick,
  playTrainWhistle,
} from './festiveAudio';

const TAG_PRESETS = ['Merry Christmas! 🎄', 'With Love from Santa 🎅', 'Unwrap Big Smiles ✨'];

export default function RealChristmasTree({
  lightMode,
  onCycleLightMode,
  onSetLightMode,
  onShakeTree,
  treeShaking,
  activeBell,
  carolPlaying,
  onTapBell,
  onPlayCarol,
  onUnlockWonder,
}) {
  const [selectedToy, setSelectedToy] = useState('reindeer');

  // Interactive Decorate Tree mode
  const [decorateBrush, setDecorateBrush] = useState(null);
  const [placedOrnaments, setPlacedOrnaments] = useState([
    { id: 'preset-1', x: 50, y: 23, emoji: '🎀' },
    { id: 'preset-2', x: 64, y: 61, emoji: '🍭' },
    { id: 'preset-3', x: 46, y: 74, emoji: '🧸' },
  ]);

  // Reindeer squish
  const [squishCount, setSquishCount] = useState(0);
  const [isSquished, setIsSquished] = useState(false);
  const [squishPop, setSquishPop] = useState(null);

  // Pug dress-up
  const [pugAcc, setPugAcc] = useState('hat');
  const [pugWrapped, setPugWrapped] = useState(false);

  // Kids Gadgets & Camera
  const [cameraFlash, setCameraFlash] = useState(false);
  const [polaroidSaved, setPolaroidSaved] = useState(false);
  const [gadgetModes, setGadgetModes] = useState({ lights: true, radar: false, turbo: false });

  // Stockings
  const [activeStocking, setActiveStocking] = useState(1);

  // Santa + Gift Finder
  const [santaQuoteIdx, setSantaQuoteIdx] = useState(0);
  const [santaHop, setSantaHop] = useState(false);
  const [finderIdx, setFinderIdx] = useState(0);
  const [spinning, setSpinning] = useState(false);

  // Under-tree Gift Box
  const [giftUnwrapped, setGiftUnwrapped] = useState(false);
  const [giftShaking, setGiftShaking] = useState(false);
  const [giftTag, setGiftTag] = useState(TAG_PRESETS[0]);
  const [giftName, setGiftName] = useState('');

  // Toy Express Train
  const [trainBoost, setTrainBoost] = useState(false);

  const palette = LIGHT_PALETTES[lightMode] || LIGHT_PALETTES.gold;

  const handleTreeBackgroundClick = (e) => {
    if (!decorateBrush) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(18, Math.min(82, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(14, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100));
    emitSparkles(e.clientX, e.clientY, 18);
    playBellNote(placedOrnaments.length);
    setPlacedOrnaments((prev) => [
      ...prev.slice(-17),
      { id: `${Date.now()}-${prev.length}`, x: xPct, y: yPct, emoji: decorateBrush },
    ]);
  };

  const handleStarClick = (e) => {
    e.stopPropagation();
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 26);
    onCycleLightMode();
  };

  const handleSquishReindeer = (e) => {
    e?.stopPropagation?.();
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 20);
    }
    playSquish();
    onUnlockWonder('reindeer');
    setSelectedToy('reindeer');
    setIsSquished(true);
    setSquishCount((c) => {
      const next = c + 1;
      const words = ['Squish! ✨', 'So Soft! 🦌', 'Boing! ❤️', 'Rudolph Glows! 🔴'];
      setSquishPop({ id: next, label: words[next % words.length] });
      return next;
    });
    window.setTimeout(() => setIsSquished(false), 360);
  };

  const handleSelectPug = (e) => {
    e?.stopPropagation?.();
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 16);
    }
    playBellNote(2);
    setSelectedToy('pug');
  };

  const handleSnapCamera = (e) => {
    e?.stopPropagation?.();
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 24);
    }
    playSantaChime();
    setSelectedToy('gadgets');
    setCameraFlash(true);
    setPolaroidSaved(true);
    window.setTimeout(() => setCameraFlash(false), 360);
  };

  const toggleGadgetSwitch = (key, e) => {
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 12);
    }
    playSwitchClick();
    onUnlockWonder('santa');
    setGadgetModes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleTapStocking = (spotId, e) => {
    e?.stopPropagation?.();
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 16);
    }
    playBellNote(spotId + 1);
    setSelectedToy('stockings');
    setActiveStocking(spotId);
  };

  const handleTapSanta = (e) => {
    e?.stopPropagation?.();
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 24);
    }
    playSantaChime();
    onUnlockWonder('santa');
    setSelectedToy('santa');
    setSantaHop(true);
    setSantaQuoteIdx((i) => (i + 1) % SANTA_QUOTES.length);
    window.setTimeout(() => setSantaHop(false), 500);
  };

  const spinGiftWheel = (e) => {
    if (spinning) return;
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top, 18);
    setSpinning(true);
    playSwitchClick();
    let step = 0;
    const tick = () => {
      step += 1;
      setFinderIdx((prev) => (prev + 1) % GIFT_FINDER_MOODS.length);
      playBellNote(step % 6);
      if (step < 8) {
        window.setTimeout(tick, 90 + step * 24);
      } else {
        setSpinning(false);
        playGiftPop();
      }
    };
    window.setTimeout(tick, 80);
  };

  const handleUnwrapGift = (e) => {
    e?.stopPropagation?.();
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 30);
    }
    setSelectedToy('gift');
    setGiftShaking(true);
    playGiftPop();
    onUnlockWonder('giftbox');
    window.setTimeout(() => {
      setGiftShaking(false);
      setGiftUnwrapped((u) => !u);
    }, 320);
  };

  const handleTrainTap = (e) => {
    e?.stopPropagation?.();
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 24);
    }
    playTrainWhistle();
    setSelectedToy('train');
    setTrainBoost(true);
    window.setTimeout(() => setTrainBoost(false), 2600);
  };

  const currentStocking = STOCKING_SPOTS.find((s) => s.id === activeStocking) || STOCKING_SPOTS[0];
  const currentMood = GIFT_FINDER_MOODS[finderIdx];

  return (
    <div className="real-tree-studio">
      {/* ===================================================
          LEFT/CENTER: THE REAL CHRISTMAS TREE WITH EVERYTHING ON IT
      ==================================================== */}
      <div className="real-tree-col">
        <div
          className={`real-tree-canvas shop-window-arch${treeShaking ? ' is-shaking' : ''}${
            decorateBrush ? ' is-decorating' : ''
          }`}
          onClick={handleTreeBackgroundClick}
        >
          <div className="fireplace-flicker" aria-hidden="true" />
          <img
            className="real-tree-photo"
            src="/images/real-christmas-tree.jpg"
            alt="Real Nordmann fir Christmas tree decorated with interactive ToysHub toys"
          />
          <div className="window-mullion-frame" aria-hidden="true" />

          {/* Camera shutter flash over tree */}
          {cameraFlash && <div className="camera-flash-overlay" aria-hidden="true" />}

          {/* Elf Radar pulse across pine branches */}
          {gadgetModes.radar && <div className="tree-radar-pulse" aria-hidden="true" />}

          {/* 1. Interactive Golden Star Topper on Tree Tip */}
          <button
            type="button"
            className={`tree-star-topper mode-${lightMode}`}
            onClick={handleStarClick}
            aria-label="Click tree star topper to change Christmas lights"
            title="Tap Star to Switch Tree Lights"
          >
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <polygon
                points="32,4 39,23 59,24 43,36 49,56 32,44 15,56 21,36 5,24 25,23"
                fill="#ffe066"
                stroke="#fff7d6"
                strokeWidth="2"
              />
            </svg>
          </button>

          {/* 2. Twinkling Interactive LED Bulbs along real branches */}
          {gadgetModes.lights &&
            TREE_LEDS.map((led, idx) => {
              const color = palette[idx % palette.length];
              return (
                <span
                  key={idx}
                  className="tree-led-dot"
                  style={{
                    left: led.x,
                    top: led.y,
                    '--led': color,
                    animationDelay: `${(idx % 7) * 0.28}s`,
                  }}
                  aria-hidden="true"
                />
              );
            })}

          {/* 3. 7 Hanging Musical Glass Ornaments on the Tree */}
          {BELL_ORNAMENTS.map((b, idx) => (
            <button
              key={b.note}
              type="button"
              className={`tree-bauble${activeBell === idx ? ' ringing' : ''}`}
              style={{ left: b.x, top: b.y, '--bauble': b.color }}
              onClick={(e) => {
                e.stopPropagation();
                onTapBell(idx, e);
              }}
              aria-label={`Ring ornament bell ${b.label} on tree`}
            >
              <span className="bauble-string" aria-hidden="true" />
              <span className="bauble-cap" aria-hidden="true" />
              <span className="bauble-ball">{b.label}</span>
            </button>
          ))}

          {/* 4. REAL SQUISHY REINDEER ORNAMENT ON MID-LEFT BRANCH */}
          <button
            type="button"
            className={`tree-toy-ornament orn-reindeer${selectedToy === 'reindeer' ? ' selected' : ''}${
              isSquished ? ' is-squished' : ''
            }`}
            onClick={handleSquishReindeer}
            aria-label="Squeeze the Squishy Reindeer on the tree"
          >
            <span className="orn-hook" aria-hidden="true" />
            <span className="orn-medallion">
              <img src="/images/squishy.jpg" alt="Squishy Reindeer Toy" />
              <span className={`orn-rudolph-nose${squishCount > 0 ? ' lit' : ''}`} aria-hidden="true" />
            </span>
            <span className="orn-caption">🦌 Squish Me!</span>
            {squishPop && (
              <span key={squishPop.id} className="tree-float-pop">
                {squishPop.label}
              </span>
            )}
          </button>

          {/* 5. REAL DRESS-UP PUG ORNAMENT ON MID-RIGHT BRANCH */}
          <button
            type="button"
            className={`tree-toy-ornament orn-pug${selectedToy === 'pug' ? ' selected' : ''}`}
            onClick={handleSelectPug}
            aria-label="Dress up the Sweater Pug ornament on the tree"
          >
            <span className="orn-hook" aria-hidden="true" />
            <span className="orn-medallion pug-medallion">
              <img src="/images/lunch.jpg" alt="Winter Sweater Pug" />
              {pugAcc === 'hat' && (
                <svg className="mini-pug-acc mini-hat" viewBox="0 0 180 120" aria-hidden="true">
                  <path d="M35 88 Q75 10 148 52 Q125 65 130 88 Z" fill="#c9212f" />
                  <ellipse cx="148" cy="54" rx="14" ry="14" fill="#ffffff" />
                  <rect x="26" y="80" width="112" height="22" rx="11" fill="#ffffff" />
                </svg>
              )}
              {pugAcc === 'antlers' && (
                <svg className="mini-pug-acc mini-antlers" viewBox="0 0 220 110" aria-hidden="true">
                  <path d="M62 96 C55 56 30 42 22 18 M46 56 L22 50 M54 40 L68 20" stroke="#7c471f" strokeWidth="12" strokeLinecap="round" fill="none" />
                  <path d="M158 96 C165 56 190 42 198 18 M174 56 L198 50 M166 40 L152 20" stroke="#7c471f" strokeWidth="12" strokeLinecap="round" fill="none" />
                </svg>
              )}
              {pugAcc === 'shades' && (
                <svg className="mini-pug-acc mini-shades" viewBox="0 0 200 70" aria-hidden="true">
                  <rect x="20" y="16" width="66" height="36" rx="10" fill="#10111a" stroke="#ffd166" strokeWidth="5" />
                  <rect x="114" y="16" width="66" height="36" rx="10" fill="#10111a" stroke="#ffd166" strokeWidth="5" />
                  <line x1="86" y1="30" x2="114" y2="30" stroke="#ffd166" strokeWidth="6" />
                </svg>
              )}
              {pugWrapped && <span className="mini-wrap-ribbon" aria-hidden="true" />}
            </span>
            <span className="orn-caption">🐶 Dress Pug</span>
          </button>

          {/* 6. REAL KIDS CAMERA / GADGET ORNAMENT ON CENTER BOUGH */}
          <button
            type="button"
            className={`tree-toy-ornament orn-gadgets${selectedToy === 'gadgets' ? ' selected' : ''}${
              gadgetModes.turbo ? ' turbo' : ''
            }`}
            onClick={handleSnapCamera}
            aria-label="Snap holiday camera gadget on the tree"
          >
            <span className="orn-hook" aria-hidden="true" />
            <span className="orn-medallion">
              <img src="/images/hero.jpg" alt="Kids toy camera gadget" />
            </span>
            <span className="orn-caption">📸 Snap Toy</span>
          </button>

          {/* 7. 4 REAL HANGING CHRISTMAS STOCKINGS ON LOWER BOUGHS */}
          {STOCKING_SPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              className={`tree-stocking-charm${
                selectedToy === 'stockings' && activeStocking === spot.id ? ' active' : ''
              }`}
              style={{ left: spot.x, top: spot.y }}
              onClick={(e) => handleTapStocking(spot.id, e)}
              aria-label={`Peek inside ${spot.title}`}
            >
              <svg viewBox="0 0 48 62" aria-hidden="true">
                <path
                  d="M15 10 H35 V32 C35 42 42 46 40 53 C38 58 29 58 21 54 C14 50 11 43 15 34 Z"
                  fill="#c9212f"
                  stroke="#ffd166"
                  strokeWidth="1.5"
                />
                <rect x="12" y="4" width="26" height="10" rx="5" fill="#fff7e6" />
              </svg>
              <span>{spot.id}</span>
            </button>
          ))}

          {/* 8. REAL WAVING SANTA CLAUS RIGHT BESIDE THE TREE */}
          <button
            type="button"
            className={`tree-toy-ornament orn-santa${selectedToy === 'santa' ? ' selected' : ''}${
              santaHop ? ' hopping' : ''
            }`}
            onClick={handleTapSanta}
            aria-label="Tap Santa beside the tree for a Christmas greeting"
          >
            <span className="orn-medallion santa-ring">
              <img src="/images/santa-hello.jpg" alt="Smiling Santa Claus" />
            </span>
            <span className="orn-caption">
              🎅 {SANTA_QUOTES[santaQuoteIdx].slice(0, 18)}…
            </span>
          </button>

          {/* 9. REAL WRAPPED GIFT BOX ON THE RED VELVET TREE SKIRT */}
          <button
            type="button"
            className={`tree-skirt-gift${selectedToy === 'gift' ? ' selected' : ''}${
              giftShaking ? ' shaking' : ''
            }${giftUnwrapped ? ' unwrapped' : ''}`}
            onClick={handleUnwrapGift}
            aria-label="Unwrap the Christmas gift box under the tree"
          >
            {giftUnwrapped ? (
              <div className="skirt-gift-revealed">
                <img src="/images/gifts.jpg" alt="Unwrapped plush puppy toy" />
                <span>🎁 To: {giftName.trim() || 'You'}</span>
              </div>
            ) : (
              <div className="skirt-gift-wrapped">
                <div className="sg-lid" />
                <div className="sg-box">
                  <span className="sg-label">🎁 Unwrap!</span>
                </div>
              </div>
            )}
          </button>

          {/* 10. REAL TOY EXPRESS TRAIN CHUGGING AROUND THE TREE BASE */}
          <button
            type="button"
            className={`tree-base-train${trainBoost ? ' boost' : ''}${selectedToy === 'train' ? ' selected' : ''}`}
            onClick={handleTrainTap}
            aria-label="Tap the toy train circling under the Christmas tree"
          >
            <svg viewBox="0 0 210 68" aria-hidden="true">
              <rect x="6" y="24" width="42" height="26" rx="5" fill="#0f5c43" />
              <rect x="19" y="12" width="14" height="12" rx="3" fill="#ffd166" />
              <rect x="54" y="21" width="44" height="29" rx="5" fill="#e09f1f" />
              <rect x="104" y="18" width="48" height="32" rx="5" fill="#c9212f" />
              <path d="M152 26 h32 a8 8 0 0 1 8 8 v16 h-40 z" fill="#b51725" />
              <rect x="169" y="8" width="12" height="18" rx="2" fill="#18202c" />
              <circle className="steam-puff p1" cx="175" cy="3" r="5" fill="#ffffff" />
              <circle className="steam-puff p2" cx="165" cy="-2" r="7" fill="#ffe7a3" />
              {[20, 38, 66, 86, 118, 140, 172].map((cx) => (
                <circle key={cx} cx={cx} cy="54" r="7.5" fill="#18202c" stroke="#ffd166" strokeWidth="2.5" />
              ))}
            </svg>
            <span className="train-tag">🚂 Choo-Choo!</span>
          </button>

          {/* 11. USER-PLACED EXTRA ORNAMENTS ON THE REAL TREE */}
          {placedOrnaments.map((o) => (
            <button
              key={o.id}
              type="button"
              className="user-tree-ornament"
              style={{ left: `${o.x}%`, top: `${o.y}%` }}
              onClick={(e) => {
                e.stopPropagation();
                playBellNote(3);
                emitSparkles(e.clientX, e.clientY, 12);
                if (decorateBrush) {
                  setPlacedOrnaments((prev) => prev.filter((item) => item.id !== o.id));
                }
              }}
              aria-label={`Tree ornament ${o.emoji}`}
            >
              {o.emoji}
            </button>
          ))}

          {decorateBrush && (
            <div className="decorate-mode-banner" role="status">
              ✨ Click anywhere on the pine tree to hang <strong>{decorateBrush}</strong>! (Tap placed ornament to remove)
            </div>
          )}
        </div>
      </div>

      {/* ===================================================
          RIGHT: LIVE TREE STUDIO & INTERACTIVE TOY DOCK
      ==================================================== */}
      <aside className="tree-studio-dock" aria-label="Interactive Christmas Tree Controls">
        <div className="dock-header">
          <span className="christmas-kicker">
            <i aria-hidden="true">✦</i> ToysHub New Year 2027 Edition <i aria-hidden="true">✦</i>
          </span>
          <h1>
            Happy New Year <em>2027</em>
          </h1>
          <p className="dock-sub">
            Tap any real toy, stocking, light, or gift right ON the tree—or play with it here.
          </p>
          <ChristmasCountdown />
        </div>

        {/* Tree Lighting, Snow Shake, Carol & Decorate Controls */}
        <div className="dock-control-box">
          <div className="dock-btn-row">
            <button type="button" className="dock-action primary" onClick={onShakeTree}>
              <Snowflake size={15} /> Shake Tree Snow
            </button>
            <button
              type="button"
              className={`dock-action carol${carolPlaying ? ' playing' : ''}`}
              onClick={onPlayCarol}
            >
              <Music size={15} /> {carolPlaying ? 'Playing Carol…' : 'Play Jingle Bells'}
            </button>
          </div>

          <div className="dock-light-row" role="group" aria-label="Tree lighting modes">
            {[
              ['gold', '✨ Gold'],
              ['candy', '🍭 Candy'],
              ['aurora', '🌌 Aurora'],
              ['party', '🎉 Party'],
            ].map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                className={lightMode === mode ? 'active' : ''}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  emitSparkles(r.left + r.width / 2, r.top, 12);
                  onSetLightMode(mode);
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Hang Extra Ornaments Onto the Real Tree */}
          <div className="decorate-tray">
            <span className="tray-label">🎨 Hang on Tree:</span>
            <div className="tray-chips">
              {DECORATE_PALETTE.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={decorateBrush === item.emoji ? 'active' : ''}
                  onClick={() => {
                    playSwitchClick();
                    setDecorateBrush((curr) => (curr === item.emoji ? null : item.emoji));
                  }}
                  title={`Hang ${item.label} on tree`}
                >
                  {item.emoji}
                </button>
              ))}
              {placedOrnaments.length > 0 && (
                <button
                  type="button"
                  className="tray-clear"
                  onClick={() => {
                    playSwitchClick();
                    setPlacedOrnaments([]);
                    setDecorateBrush(null);
                  }}
                  title="Clear added ornaments"
                  aria-label="Clear added ornaments"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Selector Tabs for all 7 Real Items ON the Tree */}
        <div className="tree-item-tabs" role="tablist" aria-label="Toys on the Christmas tree">
          {TREE_TOY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedToy === item.id}
              className={selectedToy === item.id ? 'active' : ''}
              onClick={() => {
                playSwitchClick();
                setSelectedToy(item.id);
              }}
            >
              <span>{item.emoji}</span> {item.label}
            </button>
          ))}
        </div>

        {/* Contextual Live Toy Card synced with the Real Tree */}
        <div className="dock-inspector-card">
          {selectedToy === 'reindeer' && (
            <div className="inspector-body">
              <div className="inspector-top">
                <img
                  src="/images/squishy.jpg"
                  alt="Squishy Reindeer"
                  className={isSquished ? 'squish-preview' : ''}
                />
                <div>
                  <span className="inspector-badge">On Left Branch • 01</span>
                  <h3>Squishy Reindeer Plush</h3>
                  <p>Squeeze it on the tree to glow Rudolph&apos;s red nose! Squishes: {squishCount}</p>
                </div>
              </div>
              <div className="inspector-actions">
                <button type="button" className="btn yellow" onClick={handleSquishReindeer}>
                  <Heart size={15} /> Squeeze Rudolph ({squishCount})
                </button>
                <a className="dock-link" href={LINKS.squishy}>
                  Shop Squishy Toys ↗
                </a>
              </div>
            </div>
          )}

          {selectedToy === 'pug' && (
            <div className="inspector-body">
              <div className="inspector-top">
                <img src="/images/lunch.jpg" alt="Winter Sweater Pug" />
                <div>
                  <span className="inspector-badge">On Right Branch • 02</span>
                  <h3>Festive Pug &amp; Lunchboxes</h3>
                  <p>Dress up the pug ornament right on the tree &amp; try free gift wrapping!</p>
                </div>
              </div>
              <div className="dock-pill-controls">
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
                    onClick={() => {
                      playBellNote(key.length);
                      setPugAcc(key);
                    }}
                  >
                    {label}
                  </button>
                ))}
                <button
                  type="button"
                  className={pugWrapped ? 'on wrap' : 'wrap'}
                  onClick={() => {
                    playGiftPop();
                    setPugWrapped((w) => !w);
                  }}
                >
                  🎀 {pugWrapped ? 'Unwrap Pug' : 'Gift-Wrap Pug'}
                </button>
              </div>
              <div className="inspector-actions">
                <a className="btn yellow" href={LINKS.lunch}>
                  Shop Lunchboxes &amp; Sippers ↗
                </a>
              </div>
            </div>
          )}

          {selectedToy === 'gadgets' && (
            <div className="inspector-body">
              <div className="inspector-top">
                <img src="/images/hero.jpg" alt="Kids Camera Gadget" />
                <div>
                  <span className="inspector-badge">Center Bough • 03</span>
                  <h3>Kids Gadgets &amp; Toy Camera</h3>
                  <p>
                    {polaroidSaved
                      ? '✨ Holiday tree snapshot captured! Toggle the tree lab switches below:'
                      : 'Snap a Christmas tree photo or toggle the Santa Gadget Lab switches!'}
                  </p>
                </div>
              </div>
              <div className="dock-pill-controls">
                <button type="button" className="on" onClick={handleSnapCamera}>
                  <Camera size={14} /> {polaroidSaved ? 'Snap Again 📸' : 'Snap Tree Photo'}
                </button>
                <button
                  type="button"
                  className={gadgetModes.lights ? 'on' : ''}
                  onClick={(e) => toggleGadgetSwitch('lights', e)}
                >
                  <Zap size={14} /> Tree Glow
                </button>
                <button
                  type="button"
                  className={gadgetModes.radar ? 'on' : ''}
                  onClick={(e) => toggleGadgetSwitch('radar', e)}
                >
                  <Radio size={14} /> Elf Radar
                </button>
              </div>
              <div className="inspector-actions">
                <a className="btn yellow" href={LINKS.gadgets}>
                  Shop Kids Gadgets ↗
                </a>
              </div>
            </div>
          )}

          {selectedToy === 'stockings' && (
            <div className="inspector-body">
              <div className="inspector-top">
                <img src="/images/christmas-stockings.jpg" alt="Hanging Christmas Stockings" />
                <div>
                  <span className="inspector-badge">{currentStocking.tag}</span>
                  <h3>{currentStocking.title}</h3>
                  <p>{currentStocking.desc}</p>
                </div>
              </div>
              <div className="dock-pill-controls">
                {STOCKING_SPOTS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={activeStocking === s.id ? 'on' : ''}
                    onClick={(e) => handleTapStocking(s.id, e)}
                  >
                    🧦 #{s.id}
                  </button>
                ))}
              </div>
              <div className="inspector-actions">
                <a className="btn yellow" href="#imported">
                  Open Full Stockings Gallery →
                </a>
                <a className="dock-link" href={SHOP_URL}>
                  Shop Imported ↗
                </a>
              </div>
            </div>
          )}

          {selectedToy === 'santa' && (
            <div className="inspector-body">
              <div className="inspector-top">
                <img src="/images/santa-hello.jpg" alt="Smiling Santa" />
                <div>
                  <span className="inspector-badge">Beside Tree • 05</span>
                  <h3>Santa&apos;s Gift Finder</h3>
                  <p>“{SANTA_QUOTES[santaQuoteIdx]}”</p>
                </div>
              </div>
              <div className="dock-finder-box">
                <div className="dock-finder-row">
                  <span>
                    {currentMood.emoji} <strong>{currentMood.pick}</strong> ({currentMood.price})
                  </span>
                </div>
                <div className="inspector-actions">
                  <button type="button" className="btn yellow" onClick={spinGiftWheel}>
                    <Dices size={15} /> {spinning ? 'Spinning…' : 'Spin Santa’s Wheel'}
                  </button>
                  <button type="button" className="dock-link" onClick={handleTapSanta}>
                    🎅 Next Greeting
                  </button>
                </div>
              </div>
            </div>
          )}

          {selectedToy === 'gift' && (
            <div className="inspector-body">
              <div className="inspector-top">
                <img src="/images/gifts.jpg" alt="Christmas Gift Hamper" />
                <div>
                  <span className="inspector-badge">Under The Tree • 06</span>
                  <h3>Custom Christmas Gift Box</h3>
                  <p>
                    {giftUnwrapped
                      ? `Unwrapped for ${giftName.trim() || 'Someone Special'}: "${giftTag}"`
                      : 'Tap the crimson gift box under the tree to unwrap & customize the tag!'}
                  </p>
                </div>
              </div>
              <div className="dock-pill-controls">
                {TAG_PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={giftTag === p ? 'on' : ''}
                    onClick={() => {
                      playSwitchClick();
                      setGiftTag(p);
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <input
                type="text"
                className="dock-tag-input"
                maxLength={24}
                value={giftName}
                onChange={(e) => setGiftName(e.target.value)}
                placeholder="Write recipient name for the gift under tree…"
                aria-label="Recipient name for gift tag"
              />
              <div className="inspector-actions">
                <button type="button" className="btn yellow" onClick={handleUnwrapGift}>
                  <Gift size={15} /> {giftUnwrapped ? 'Re-Wrap Box' : 'Unwrap Box'}
                </button>
                <a
                  className="dock-link"
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                    `Hi ToysHub! I want a Christmas Gift Hamper for "${giftName.trim() || 'a special kid'}" with note: "${giftTag}"`
                  )}`}
                >
                  <MessageCircle size={14} /> Order on WhatsApp ↗
                </a>
              </div>
            </div>
          )}

          {selectedToy === 'train' && (
            <div className="inspector-body">
              <div className="inspector-top">
                <div className="train-preview-icon">🚂</div>
                <div>
                  <span className="inspector-badge">Around Tree Skirt • 07</span>
                  <h3>Christmas Toy Express</h3>
                  <p>
                    {trainBoost
                      ? 'Choo-choo! Express delivery zooming around the tree! ✨'
                      : 'Free Wednesday Route Shipping across Panipat — tap to blow the whistle!'}
                  </p>
                </div>
              </div>
              <div className="inspector-actions">
                <button type="button" className="btn yellow" onClick={handleTrainTap}>
                  <TrainFront size={15} /> Blow Whistle &amp; Boost
                </button>
                <a className="dock-link" href={SHOP_URL}>
                  Explore Store ↗
                </a>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
