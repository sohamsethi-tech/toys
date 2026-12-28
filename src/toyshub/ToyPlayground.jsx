import { useState } from 'react';
import { Camera, Gift, RotateCw, Hand, MessageCircle } from 'lucide-react';
import { WHATSAPP_URL, emitSparkles } from './christmasData';
import { SHOP_URL } from './config';
import { playBellNote, playGiftPop, playSquish, playSwitchClick } from './festiveAudio';

const FLIP_TOYS = [
  {
    id: 'gadgets',
    title: 'Kids Gadgets',
    price: 'From ₹699',
    tag: 'Trending 2027',
    desc: 'Interactive cameras, LED toys & smart play picks kids cannot put down.',
    img: '/images/gadgets.jpg',
  },
  {
    id: 'imported',
    title: 'Imported Finds',
    price: 'From ₹549',
    tag: 'Limited Stock',
    desc: 'Cute Korean-inspired bags, collectibles & global toy ideas.',
    img: '/images/imported.jpg',
  },
  {
    id: 'lunch',
    title: 'Cute Essentials',
    price: 'From ₹399',
    tag: 'School Ready',
    desc: 'Lunchboxes, sippers & adorable everyday pals for kids.',
    img: '/images/lunch.jpg',
  },
];

export default function ToyPlayground() {
  // 1. Real Squeeze Plush (press & hold + tap)
  const [squishing, setSquishing] = useState(false);
  const [squeezeTotal, setSqueezeTotal] = useState(0);

  // 2. Real Toy Camera Polaroid
  const [flash, setFlash] = useState(false);
  const [snaps, setSnaps] = useState(0);

  // 3. Real Surprise Gift Shaker
  const [shakes, setShakes] = useState(0);
  const [giftOpen, setGiftOpen] = useState(false);
  const [shaking, setShaking] = useState(false);

  // 4. Real 3D Flip Card Inspector
  const [flipIdx, setFlipIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const startSquish = (e) => {
    setSquishing(true);
    playSquish();
    setSqueezeTotal((n) => n + 1);
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height * 0.45, 14);
    }
  };

  const endSquish = () => {
    setSquishing(false);
  };

  const handleShutter = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 20);
    playBellNote(6);
    setFlash(true);
    setSnaps((s) => s + 1);
    window.setTimeout(() => setFlash(false), 320);
  };

  const handleShakeGift = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top + r.height / 2, giftOpen ? 16 : 26);
    playGiftPop();
    setShaking(true);
    window.setTimeout(() => setShaking(false), 340);

    if (giftOpen) {
      setGiftOpen(false);
      setShakes(0);
      return;
    }

    setShakes((s) => {
      const next = s + 1;
      if (next >= 2) {
        setGiftOpen(true);
      }
      return next;
    });
  };

  const currentFlip = FLIP_TOYS[flipIdx];

  return (
    <section className="playground-section" id="playground" aria-label="Interactive Real Toy Playground">
      <div className="pg-header">
        <span className="gf-kicker">Hands-On Toy Shelf</span>
        <h2>Play With Real Toys Right Here</h2>
        <p>Press, hold, shake, snap &amp; flip actual ToysHub picks before you order.</p>
      </div>

      <div className="pg-grid">
        {/* 1. PRESS & HOLD SQUISHY PLUSH */}
        <article className="pg-card">
          <button
            type="button"
            className={`pg-stage pg-squish-stage${squishing ? ' is-pressed' : ''}`}
            onPointerDown={startSquish}
            onPointerUp={endSquish}
            onPointerLeave={endSquish}
            onPointerCancel={endSquish}
            aria-label="Press and hold to squeeze the real plush toy"
          >
            <img src="/images/squishy.jpg" alt="Real squishy plush toy" draggable={false} />
            <span className="pg-pill">
              <Hand size={13} /> {squishing ? 'Squeezing…' : 'Hold to Squeeze'}
            </span>
          </button>
          <div className="pg-body">
            <h3>Squishy Plush</h3>
            <p>Hold down to squish it flat, release to watch it slow-rise back!</p>
            <div className="pg-meta">
              <span className="pg-stat">Squeezes: {squeezeTotal}</span>
              <a href={SHOP_URL}>Shop Plush ↗</a>
            </div>
          </div>
        </article>

        {/* 2. REAL TOY CAMERA SNAPSHOT */}
        <article className="pg-card">
          <div className="pg-stage pg-camera-stage">
            <img src="/images/hero.jpg" alt="Real kids toy camera" />
            {flash && <div className="camera-flash-overlay" aria-hidden="true" />}
            {snaps > 0 && (
              <div className="pg-polaroid" key={snaps}>
                <img src="/images/hero.jpg" alt="" />
                <span>Snap #{snaps} · 2027</span>
              </div>
            )}
          </div>
          <div className="pg-body">
            <h3>Kids Toy Camera</h3>
            <p>Tap the shutter to fire a real flash &amp; print an instant Polaroid!</p>
            <div className="pg-meta">
              <button type="button" className="pg-btn" onClick={handleShutter}>
                <Camera size={14} /> {snaps > 0 ? 'Snap Again' : 'Take Photo'}
              </button>
              <a href={SHOP_URL}>Shop Gadgets ↗</a>
            </div>
          </div>
        </article>

        {/* 3. SHAKE & POP GIFT BOX */}
        <article className="pg-card">
          <button
            type="button"
            className={`pg-stage pg-gift-stage${shaking ? ' is-shaking' : ''}`}
            onClick={handleShakeGift}
            aria-label="Tap twice to shake and open the real gift box"
          >
            <img src="/images/gifts.jpg" alt="Real gift box toy" />
            {!giftOpen && (
              <div className="pg-gift-cover">
                <Gift size={26} />
                <strong>{shakes === 0 ? 'Tap to Shake (1/2)' : 'One More Shake! (2/2)'}</strong>
              </div>
            )}
            {giftOpen && (
              <span className="pg-pill success">🎉 Free Gift Wrap Inside!</span>
            )}
          </button>
          <div className="pg-body">
            <h3>Surprise Gift Box</h3>
            <p>{giftOpen ? 'Unlocked! Mention TOYSHUB 2027 for free gift wrapping.' : 'Shake the box twice to pop it open & reveal what is inside!'}</p>
            <div className="pg-meta">
              <button type="button" className="pg-btn" onClick={handleShakeGift}>
                <Gift size={14} /> {giftOpen ? 'Wrap Again' : 'Shake Box'}
              </button>
              <a href={`${WHATSAPP_URL}?text=${encodeURIComponent('Hi ToysHub! I popped the 2027 Surprise Gift Box — please share gift hamper options!')}`}>
                <MessageCircle size={13} /> Order ↗
              </a>
            </div>
          </div>
        </article>

        {/* 4. 3D FLIP TOY INSPECTOR */}
        <article className="pg-card">
          <div
            className={`pg-flip-wrap${flipped ? ' is-flipped' : ''}`}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 12);
              playSwitchClick();
              setFlipped((f) => !f);
            }}
            role="button"
            tabIndex={0}
            aria-label="Tap to flip toy card and inspect details"
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setFlipped((f) => !f))}
          >
            <div className="pg-flip-inner">
              <div className="pg-flip-front">
                <img src={currentFlip.img} alt={currentFlip.title} />
                <span className="pg-pill">
                  <RotateCw size={13} /> Tap to Flip
                </span>
              </div>
              <div className="pg-flip-back">
                <span className="pg-back-tag">{currentFlip.tag}</span>
                <h4>{currentFlip.title}</h4>
                <p>{currentFlip.desc}</p>
                <strong>{currentFlip.price}</strong>
              </div>
            </div>
          </div>
          <div className="pg-body">
            <h3>{currentFlip.title}</h3>
            <p>Tap the photo to flip in 3D &amp; peek price + details.</p>
            <div className="pg-meta">
              <button
                type="button"
                className="pg-btn"
                onClick={() => {
                  playBellNote(flipIdx + 2);
                  setFlipped(false);
                  setFlipIdx((i) => (i + 1) % FLIP_TOYS.length);
                }}
              >
                Next Toy →
              </button>
              <a href={SHOP_URL}>Explore ↗</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
