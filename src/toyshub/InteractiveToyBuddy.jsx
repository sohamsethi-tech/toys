import { useRef, useState } from 'react';
import { Send, PartyPopper, Gift, Hand, Sparkles } from 'lucide-react';
import { emitSparkles, WHATSAPP_URL } from './christmasData';
import { SHOP_URL } from './config';
import { resolveToyAiIntent } from './toyAiBrain';
import { playBellNote, playGiftPop, playSquish, playSwitchClick } from './festiveAudio';

const POKE_LINES = [
  'Bolo partner! Main ToysHub AI hoon — "how are you", "under 99" ya "3d" try karo!',
  'Confetti, melody, scroll, ya age-based gift — jo bolega wahi karunga!',
  'ToysHub Panipat — har box pe Free Gift Wrap! 🎁',
];

const AI_QUICK_COMMANDS = [
  { label: '🎵 Play Melody', cmd: 'play melody' },
  { label: '🎉 Confetti', cmd: 'pop confetti' },
  { label: '🧸 3D Viewer', cmd: 'show 3d viewer' },
  { label: '💸 Under ₹99', cmd: 'show under 99 toys' },
  { label: '⬇️ Showcases', cmd: 'go to showcases' },
];

export default function InteractiveToyBuddy({ onCommandAction }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [bouncing, setBouncing] = useState(false);
  const [pokeCount, setPokeCount] = useState(0);
  const [bubble, setBubble] = useState('Hey! Kuch bhi pucho — "how r u", "gift for 5 year old", ya "3d"! ✨');
  const [suggestedGift, setSuggestedGift] = useState(null);
  const [waPrompt, setWaPrompt] = useState(null);
  const [userInput, setUserInput] = useState('');

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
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
      emitSparkles(r.left + r.width / 2, r.top + r.height * 0.42, 20);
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
    window.setTimeout(() => setBouncing(false), 360);
  };

  const runAICommand = (rawText, e = null) => {
    const result = resolveToyAiIntent(rawText);
    setSuggestedGift(result.gift || null);
    setWaPrompt(result.waPrompt || null);

    if (result.action) {
      if (result.action === 'replay') {
        triggerBounce(e, result.reply, result.sound || 'gift');
        window.setTimeout(() => onCommandAction?.('replay'), 420);
        return;
      }
      onCommandAction?.(result.action, result.arg || e);
    }

    triggerBounce(e, result.reply, result.sound || 'bell');
  };

  const handleChat = (e) => {
    e.preventDefault();
    const raw = userInput.trim();
    setUserInput('');
    runAICommand(raw, e);
  };

  return (
    <div className="toy-buddy-wrap">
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
          setWaPrompt(null);
          triggerBounce(e);
        }}
        role="button"
        tabIndex={0}
        aria-label="Interactive AI ToysHub mascot. Move pointer to tilt or tap to interact."
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerBounce(e);
          }
        }}
      >
        <img
          src="/images/newyear-hero.jpg"
          alt="Interactive ToysHub 2027 AI Toy Mascot"
          draggable={false}
        />
        <div
          className="buddy-glare"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.3), transparent 55%)`,
          }}
          aria-hidden="true"
        />
        <div className="buddy-bubble" role="status" aria-live="polite">
          <span className="buddy-ai-tag">
            <Sparkles size={11} /> ToysHub AI Assistant
          </span>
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
              Open {suggestedGift.label} ({suggestedGift.price}) ↗
            </a>
          )}
          {waPrompt && (
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hi ToysHub! Looking for: ${waPrompt}`)}`}
              className="buddy-gift-link"
              style={{ marginLeft: suggestedGift ? '10px' : '0' }}
              onClick={(e) => e.stopPropagation()}
            >
              Ask on WhatsApp ↗
            </a>
          )}
        </div>
        <span className="ny-stage-photo-pill">
          {pokeCount > 0 ? `Interactions: ${pokeCount}` : 'Tap or Chat!'}
        </span>
      </div>

      <div className="buddy-controls">
        <div className="buddy-quick-row">
          <button type="button" onClick={(e) => runAICommand('how are you', e)}>
            <Hand size={14} /> How r u?
          </button>
          <button type="button" onClick={(e) => runAICommand('under 99', e)}>
            <Gift size={14} /> ₹99 Toys
          </button>
          <button type="button" onClick={(e) => runAICommand('confetti', e)}>
            <PartyPopper size={14} /> Confetti
          </button>
        </div>

        <div className="buddy-ai-chips">
          {AI_QUICK_COMMANDS.map((item) => (
            <button
              key={item.cmd}
              type="button"
              onClick={(e) => runAICommand(item.cmd, e)}
            >
              {item.label}
            </button>
          ))}
          <a href={SHOP_URL}>🛍️ Store ↗</a>
        </div>

        <form className="buddy-chat-form" onSubmit={handleChat}>
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Try: 'how r u', 'gift for 5 year old', '3d'…"
            aria-label="Chat with ToysHub AI assistant"
            maxLength={52}
          />
          <button type="submit" aria-label="Send message">
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
