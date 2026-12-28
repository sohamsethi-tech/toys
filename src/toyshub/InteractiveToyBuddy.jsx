import { useRef, useState } from 'react';
import { Send, PartyPopper, Gift, Hand } from 'lucide-react';
import { emitSparkles, GIFT_FINDER_MOODS } from './christmasData';
import { playBellNote, playGiftPop, playSquish, playSwitchClick } from './festiveAudio';

const POKE_LINES = [
  'Hey partner! Happy New Year 2027! 🎉',
  'High five! Ready to explore some cool toys?',
  'Ooh, that tickles! Scroll down for surprises!',
  'Need a gift idea? Ask me right here! 🎁',
  'ToysHub Panipat — free gift wrap on every box!',
];

export default function InteractiveToyBuddy() {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [bouncing, setBouncing] = useState(false);
  const [pokeCount, setPokeCount] = useState(0);
  const [bubble, setBubble] = useState('Move your mouse or tap me — I react! 👋');
  const [suggestedGift, setSuggestedGift] = useState(null);
  const [userInput, setUserInput] = useState('');

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const triggerBounce = (e, customMsg = null, sound = 'squish') => {
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top + r.height * 0.42, 22);
    }
    if (sound === 'squish') playSquish();
    if (sound === 'gift') playGiftPop();
    if (sound === 'bell') playBellNote(3);

    setBouncing(true);
    setPokeCount((c) => {
      const next = c + 1;
      setBubble(customMsg || POKE_LINES[next % POKE_LINES.length]);
      return next;
    });
    window.setTimeout(() => setBouncing(false), 380);
  };

  const handleWave = (e) => {
    setSuggestedGift(null);
    triggerBounce(e, 'Hello friend! Happy New Year 2027! 👋✨', 'bell');
  };

  const handleGiftIdea = (e) => {
    const pick = GIFT_FINDER_MOODS[pokeCount % GIFT_FINDER_MOODS.length];
    setSuggestedGift(pick);
    triggerBounce(e, `How about ${pick.pick} (${pick.price})?`, 'gift');
  };

  const handleConfetti = (e) => {
    setSuggestedGift(null);
    if (e?.currentTarget) {
      const r = e.currentTarget.getBoundingClientRect();
      emitSparkles(r.left + r.width / 2, r.top, 42);
    }
    playGiftPop();
    triggerBounce(null, 'Woohoo! 2027 party time! 🎉✨', 'bell');
  };

  const handleChat = (e) => {
    e.preventDefault();
    const raw = userInput.trim();
    if (!raw) {
      handleGiftIdea(e);
      return;
    }
    const lower = raw.toLowerCase();
    setUserInput('');

    if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
      setSuggestedGift(null);
      triggerBounce(e, `Hey there! Ready for a super playful 2027? 👋`, 'bell');
      return;
    }
    if (lower.includes('price') || lower.includes('99') || lower.includes('budget')) {
      const budget = GIFT_FINDER_MOODS.find((m) => m.id === 'budget');
      setSuggestedGift(budget);
      triggerBounce(e, `Check our ₹99 Store — super fun pocket toys! 💸`, 'gift');
      return;
    }
    if (lower.includes('car') || lower.includes('drone') || lower.includes('gadget')) {
      const gadget = GIFT_FINDER_MOODS.find((m) => m.id === 'gadgets');
      setSuggestedGift(gadget);
      triggerBounce(e, `Kids Gadgets are trending right now! 🎮`, 'gift');
      return;
    }
    if (lower.includes('soft') || lower.includes('plush') || lower.includes('teddy') || lower.includes('squish')) {
      const plush = GIFT_FINDER_MOODS.find((m) => m.id === 'plush');
      setSuggestedGift(plush);
      triggerBounce(e, `Our soft squishy plushies are cloud-soft! 🧸`, 'squish');
      return;
    }

    const randomPick = GIFT_FINDER_MOODS[raw.length % GIFT_FINDER_MOODS.length];
    setSuggestedGift(randomPick);
    triggerBounce(e, `Nice, "${raw}"! You'll love ${randomPick.pick}! ✨`, 'gift');
  };

  return (
    <div className="toy-buddy-wrap">
      {/* Live Interactive 3D-Tilt Real Toy Photo */}
      <div
        ref={cardRef}
        className={`ny-stage-photo-card buddy-card${bouncing ? ' is-bouncing' : ''}`}
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(${bouncing ? 0.96 : 1})`,
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={(e) => {
          setSuggestedGift(null);
          triggerBounce(e);
        }}
        role="button"
        tabIndex={0}
        aria-label="Interactive ToysHub mascot. Move pointer to tilt or click to interact."
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerBounce(e);
          }
        }}
      >
        <img
          src="/images/newyear-hero.jpg"
          alt="Interactive ToysHub 2027 Toy Mascot"
          draggable={false}
        />
        <div
          className="buddy-glare"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.34), transparent 55%)`,
          }}
          aria-hidden="true"
        />
        <div className="buddy-bubble" role="status" aria-live="polite">
          <p>{bubble}</p>
          {suggestedGift && (
            <a
              href={suggestedGift.href}
              className="buddy-gift-link"
              onClick={(e) => {
                e.stopPropagation();
                playSwitchClick();
              }}
            >
              View {suggestedGift.label} ↗
            </a>
          )}
        </div>
        <span className="ny-stage-photo-pill">
          {pokeCount > 0 ? `Interactions: ${pokeCount}` : 'Tap me!'}
        </span>
      </div>

      {/* Live Quick Interaction Buttons + Talk Input */}
      <div className="buddy-controls">
        <div className="buddy-quick-row">
          <button type="button" onClick={handleWave}>
            <Hand size={14} /> Hi!
          </button>
          <button type="button" onClick={handleGiftIdea}>
            <Gift size={14} /> Gift Idea
          </button>
          <button type="button" onClick={handleConfetti}>
            <PartyPopper size={14} /> Confetti
          </button>
        </div>

        <form className="buddy-chat-form" onSubmit={handleChat}>
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Say hi, your name, or toy type…"
            aria-label="Talk to the interactive toy"
            maxLength={32}
          />
          <button type="submit" aria-label="Send message to toy">
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
