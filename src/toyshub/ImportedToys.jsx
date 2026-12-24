import { useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { SHOP_URL } from './config';
import { STOCKING_SPOTS, WHATSAPP_URL, emitSparkles } from './christmasData';
import { playBellNote, playGiftPop } from './festiveAudio';

export default function ImportedToysPage({ soundEnabled, onToggleSound }) {
  const [activeId, setActiveId] = useState(1);
  const current = STOCKING_SPOTS.find((s) => s.id === activeId) || STOCKING_SPOTS[0];

  const selectStocking = (spot, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    emitSparkles(r.left + r.width / 2, r.top + r.height / 2, 18);
    playBellNote(spot.id + 1);
    setActiveId(spot.id);
  };

  return (
    <main className="th imported-page">
      <div className="imported-topbar">
        <a className="imported-back" href="#showcases">
          ← Back to ToysHub
        </a>
        {onToggleSound && (
          <button
            type="button"
            className="th-pill-btn"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
          </button>
        )}
      </div>

      <div className="imported-detail">
        <div className="imported-detail-photo">
          <img
            src="/images/christmas-stockings.jpg"
            alt="Christmas stockings hanging beside a decorated tree"
          />
          {STOCKING_SPOTS.map((spot) => (
            <button
              key={spot.id}
              type="button"
              className={`stocking-pin${activeId === spot.id ? ' active' : ''}`}
              style={{ left: spot.x, top: spot.y }}
              onClick={(e) => selectStocking(spot, e)}
              aria-label={`Inspect ${spot.title}`}
            >
              <span>{spot.id}</span>
            </button>
          ))}
        </div>

        <div className="imported-detail-copy">
          <span className="imported-edition">
            <Sparkles size={14} /> 03 · Interactive Christmas Stockings
          </span>
          <h1>Imported Items</h1>
          <p>Tap any hanging stocking on the fireplace to peek inside ToysHub&apos;s global treasures.</p>

          <div className="imported-stocking-tabs" role="tablist" aria-label="Christmas stockings">
            {STOCKING_SPOTS.map((spot) => (
              <button
                key={spot.id}
                type="button"
                role="tab"
                aria-selected={activeId === spot.id}
                className={activeId === spot.id ? 'active' : ''}
                onClick={(e) => selectStocking(spot, e)}
              >
                🧦 #{spot.id}
              </button>
            ))}
          </div>

          <div className="imported-spotlight-card" key={current.id}>
            <span className="stocking-peek-tag">{current.tag}</span>
            <h2>{current.title}</h2>
            <p>{current.desc}</p>
            <div className="imported-actions">
              <a
                className="btn yellow"
                href={current.href}
                onClick={() => playGiftPop()}
              >
                {current.cta} ↗
              </a>
              <a
                className="imported-wa-btn"
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  `Hi ToysHub! Show me items from "${current.title}"!`
                )}`}
              >
                Ask on WhatsApp ↗
              </a>
            </div>
          </div>

          <a className="imported-store-all" href={SHOP_URL}>
            Browse All Imported Toys on ToysHub ↗
          </a>
        </div>
      </div>
    </main>
  );
}
