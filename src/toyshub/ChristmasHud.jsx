import { useState } from 'react';
import { Volume2, VolumeX, Snowflake, Sparkles, Menu, X, Check } from 'lucide-react';
import { FAIRY_COLORS, WONDERS, WHATSAPP_URL, emitSparkles } from './christmasData';
import { SHOP_URL } from './config';
import { playBellNote, playJingleCarol, playSwitchClick } from './festiveAudio';

const BULBS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  color: FAIRY_COLORS[i % FAIRY_COLORS.length],
}));

export default function ChristmasHud({
  soundOn,
  onToggleSound,
  blizzard,
  onToggleBlizzard,
  unlocked,
  onOpenMenu,
  showRewardBanner,
  onDismissReward,
}) {
  const [swungId, setSwungId] = useState(null);
  const [checklistOpen, setChecklistOpen] = useState(false);

  const count = unlocked.length;

  const tapBulb = (e, id) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.bottom, 10);
    playBellNote(id);
    setSwungId(id);
    window.setTimeout(() => setSwungId((curr) => (curr === id ? null : curr)), 650);
  };

  return (
    <>
      {/* Top Interactive Fairy Lights String */}
      <div className="fairy-garland" aria-hidden="true">
        <div className="fairy-wire" />
        <div className="fairy-bulbs">
          {BULBS.map((b) => (
            <button
              key={b.id}
              type="button"
              tabIndex={-1}
              className={`fairy-bulb${swungId === b.id ? ' swung' : ''}`}
              style={{ '--bulb': b.color }}
              onMouseEnter={(e) => tapBulb(e, b.id)}
              onClick={(e) => tapBulb(e, b.id)}
            >
              <span className="fairy-cap" />
              <span className="fairy-glass" />
            </button>
          ))}
        </div>
      </div>

      {/* Floating Top Bar */}
      <div className="th-topbar">
        <div className="th-topbar-left">
          <button
            type="button"
            className="th-pill-btn"
            onClick={() => {
              playSwitchClick();
              onOpenMenu();
            }}
            aria-haspopup="dialog"
          >
            <Menu size={16} />
            <span>Menu</span>
          </button>

          <a className="th-brand-chip" href="#christmas" onClick={() => playSwitchClick()}>
            <span aria-hidden="true">🎄</span>
            <span>TOYSHUB</span>
          </a>
        </div>

        <div className="th-topbar-right">
          <button
            type="button"
            className={`th-pill-btn th-meter-btn${count === WONDERS.length ? ' is-complete' : ''}`}
            onClick={() => {
              playSwitchClick();
              setChecklistOpen((v) => !v);
            }}
            aria-expanded={checklistOpen}
            title="Christmas Wonders Discovered"
          >
            <Sparkles size={15} />
            <span>{count}/{WONDERS.length} Magic</span>
          </button>

          <button
            type="button"
            className={`th-pill-btn icon-label${soundOn ? ' is-on' : ''}`}
            onClick={onToggleSound}
            aria-label={soundOn ? 'Mute festive sounds' : 'Enable festive sounds'}
            title={soundOn ? 'Festive Sound On' : 'Festive Sound Off'}
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span className="hide-sm">{soundOn ? 'Sound' : 'Muted'}</span>
          </button>

          <button
            type="button"
            className={`th-pill-btn icon-label${blizzard ? ' is-blizzard' : ''}`}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              emitSparkles(r.left + r.width / 2, r.bottom + 10, 18);
              playSwitchClick();
              onToggleBlizzard();
            }}
            aria-label={blizzard ? 'Switch to gentle snow' : 'Switch to blizzard snow'}
            title="Toggle Snowstorm"
          >
            <Snowflake size={16} />
            <span className="hide-sm">{blizzard ? 'Blizzard' : 'Snow'}</span>
          </button>

          <a className="th-pill-btn th-shop-cta" href={SHOP_URL}>
            <span>Shop</span> <span className="hide-xs">Toys</span> <span>↗</span>
          </a>
        </div>
      </div>

      {/* Interactive Magic Meter Checklist Popover */}
      {checklistOpen && (
        <div className="wonder-popover" role="dialog" aria-label="Christmas wonders checklist">
          <div className="wonder-head">
            <div>
              <p className="wonder-eyebrow">Christmas Toyland Quest</p>
              <h3>{count === WONDERS.length ? 'All Wonders Unlocked!' : `${count} of ${WONDERS.length} Discovered`}</h3>
            </div>
            <button type="button" className="wonder-close" onClick={() => setChecklistOpen(false)} aria-label="Close checklist">
              <X size={16} />
            </button>
          </div>
          <ul className="wonder-list">
            {WONDERS.map((w) => {
              const done = unlocked.includes(w.id);
              return (
                <li key={w.id} className={done ? 'done' : ''}>
                  <span className="wonder-emoji">{w.emoji}</span>
                  <span>{w.label}</span>
                  <span className="wonder-check">{done ? <Check size={14} /> : '•'}</span>
                </li>
              );
            })}
          </ul>
          <p className="wonder-tip">
            {count === WONDERS.length
              ? 'You unlocked the ToysHub Holiday Pass — enjoy Free Gift Wrapping on every order!'
              : 'Play with the snowglobe, bells, reindeer, Santa & gift box below to unlock a holiday surprise!'}
          </p>
        </div>
      )}

      {/* Celebratory Banner when all 5 interactive wonders are triggered */}
      {showRewardBanner && (
        <div className="magic-reward-banner" role="status">
          <div className="magic-reward-inner">
            <span className="magic-reward-badge">🎉 5/5 Toyland Magic Unlocked!</span>
            <p>
              Santa&apos;s elves are cheering! Mention <strong>XMAS TOYSHUB</strong> for complimentary{' '}
              <strong>Christmas Gift Wrapping</strong> on your order.
            </p>
            <div className="magic-reward-actions">
              <button
                type="button"
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  emitSparkles(r.left + r.width / 2, r.top, 36);
                  playJingleCarol();
                }}
              >
                🎵 Replay Carol
              </button>
              <a href={`${WHATSAPP_URL}?text=${encodeURIComponent('Merry Christmas ToysHub! I unlocked all 5 Toyland wonders and want help picking a gift!')}`}>
                WhatsApp Elves ↗
              </a>
              <button type="button" className="ghost" onClick={onDismissReward} aria-label="Dismiss reward banner">
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
